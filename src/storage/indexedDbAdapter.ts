/**
 * PlacementOS 2.0 - Native Browser IndexedDB Progress Storage Adapter
 *
 * Implements durable, local-first learner progress persistence in accordance with:
 * - docs/research-baseline/02_SPECIFICATIONS/ARCHITECTURE_AND_DATA_CONTRACT.md (Section 3)
 * - Safe schema migrations, transaction commits, and graceful error handling.
 * - Single atomic readwrite transaction rollbacks on destructive resets.
 * - TOCTOU race-condition immunity: epoch validation executes inside the SAME
 *   atomic transaction lock as the protected write operation.
 * - Multi-tab versionchange coordination to prevent blocked database deletion.
 */

import { broadcastResetEvent } from './broadcastSync'
import { getStoredFactoryResetEpoch } from './factoryReset'
import type {
  AttemptEventRecord,
  CreateAttemptEventInput,
  ImportBackupResult,
  LearnerBackupEnvelope,
  LearnerProfile,
  LearnerProgressRepository,
  LessonActivityRecord,
  ResetOperationResult,
  SpacedReviewRecord,
  StorageDriverName,
} from './types'
import {
  APP_STORAGE_VERSION,
  CURRENT_STORAGE_VERSION,
  DB_NAME,
  StaleResetGenerationError,
} from './types'
import {
  isValidLessonId,
  isValidModuleId,
  normalizeAttemptInput,
  VALID_PATH_IDS,
  validateAndSanitizeBackupEnvelope,
} from './validation'

export const STORES = {
  PROFILE: 'profile',
  LESSON_ACTIVITY: 'lesson_activity',
  ATTEMPT_EVENTS: 'attempt_events',
  SPACED_REVIEWS: 'spaced_reviews',
  META: 'meta',
} as const

export class IndexedDbProgressAdapter implements LearnerProgressRepository {
  private dbPromise: Promise<IDBDatabase> | null = null
  private sessionResetGeneration: number | null = null
  private sessionFactoryEpoch: number | null = null
  private isConnectionClosedByVersionChange = false

  isStorageAvailable(): boolean {
    return typeof window !== 'undefined' && typeof window.indexedDB !== 'undefined'
  }

  getStorageDriverName(): StorageDriverName {
    return 'indexeddb'
  }

  private getDB(): Promise<IDBDatabase> {
    if (this.dbPromise && !this.isConnectionClosedByVersionChange) {
      return this.dbPromise
    }

    this.isConnectionClosedByVersionChange = false

    this.dbPromise = new Promise((resolve, reject) => {
      if (typeof window === 'undefined' || !window.indexedDB) {
        reject(new Error('IndexedDB is not supported in this environment.'))
        return
      }

      // Check factory reset marker before connecting
      const factoryEpoch = getStoredFactoryResetEpoch()
      if (this.sessionFactoryEpoch === null) {
        this.sessionFactoryEpoch = factoryEpoch
      } else if (factoryEpoch > this.sessionFactoryEpoch) {
        reject(
          new StaleResetGenerationError(
            `Storage connection rejected: application was factory-reset (epoch ${factoryEpoch} > ${this.sessionFactoryEpoch}).`,
          ),
        )
        return
      }

      try {
        const request = window.indexedDB.open(DB_NAME, CURRENT_STORAGE_VERSION)

        request.onupgradeneeded = (event) => {
          const db = (event.target as IDBOpenDBRequest).result

          // 1. Profile store
          if (!db.objectStoreNames.contains(STORES.PROFILE)) {
            db.createObjectStore(STORES.PROFILE, { keyPath: 'id' })
          }

          // 2. Lesson activity store
          if (!db.objectStoreNames.contains(STORES.LESSON_ACTIVITY)) {
            db.createObjectStore(STORES.LESSON_ACTIVITY, { keyPath: 'lessonId' })
          }

          // 3. Immutable attempt events ledger
          if (!db.objectStoreNames.contains(STORES.ATTEMPT_EVENTS)) {
            const eventStore = db.createObjectStore(STORES.ATTEMPT_EVENTS, {
              keyPath: 'eventId',
            })
            eventStore.createIndex('by_lesson', 'lessonId', { unique: false })
            eventStore.createIndex('by_attemptedAt', 'attemptedAt', { unique: false })
          }

          // 4. Spaced review records
          if (!db.objectStoreNames.contains(STORES.SPACED_REVIEWS)) {
            const reviewStore = db.createObjectStore(STORES.SPACED_REVIEWS, {
              keyPath: 'recordId',
            })
            reviewStore.createIndex('by_topic', 'topicOrLessonId', { unique: false })
            reviewStore.createIndex('by_due', 'nextReviewDueAt', { unique: false })
          }

          // 5. Metadata store
          if (!db.objectStoreNames.contains(STORES.META)) {
            db.createObjectStore(STORES.META, { keyPath: 'key' })
          }
        }

        request.onsuccess = () => {
          const db = request.result
          // Listen to versionchange events to close connection immediately
          // when another tab initiates deleteDatabase or an upgrade.
          db.onversionchange = () => {
            db.close()
            this.dbPromise = null
            this.isConnectionClosedByVersionChange = true
          }
          resolve(db)
        }

        request.onerror = () => {
          reject(request.error || new Error('Failed to open IndexedDB.'))
        }

        request.onblocked = () => {
          reject(new Error('IndexedDB upgrade blocked by an existing database connection.'))
        }
      } catch (err) {
        reject(err)
      }
    })

    return this.dbPromise
  }

  /**
   * Executes a read-only transaction on a specific store.
   */
  private async executeReadOnlyTx<T>(
    storeName: string,
    callback: (store: IDBObjectStore) => IDBRequest<T> | void,
  ): Promise<T | void> {
    const db = await this.getDB()
    return new Promise((resolve, reject) => {
      try {
        const tx = db.transaction(storeName, 'readonly')
        const store = tx.objectStore(storeName)

        let request: IDBRequest<T> | void
        try {
          request = callback(store)
        } catch (callErr) {
          reject(callErr)
          return
        }

        tx.oncomplete = () => {
          if (request && 'result' in request) {
            resolve(request.result)
          } else {
            resolve()
          }
        }

        tx.onerror = () => {
          reject(tx.error || new Error(`IndexedDB transaction error in ${storeName}`))
        }

        tx.onabort = () => {
          reject(new Error(`IndexedDB transaction aborted in ${storeName}`))
        }
      } catch (txErr) {
        reject(txErr)
      }
    })
  }

  /**
   * ATOMIC GENERATION-CHECK-AND-WRITE EXECUTION (TOCTOU Race Immunity):
   * Opens an atomic 'readwrite' transaction spanning the target stores AND STORES.META.
   * Validates both global_reset_epoch and factoryResetEpoch synchronously inside the transaction lock
   * before any write mutations are scheduled on the target stores.
   * If stale, tx.abort() is called immediately without modifying any records.
   */
  private async executeAtomicWriteTx<T>(
    targetStoreNames: string[],
    performWrite: (
      tx: IDBTransaction,
      resolve: (value: T) => void,
      reject: (reason?: unknown) => void,
    ) => void,
  ): Promise<T> {
    // 1. Preflight factory reset marker check
    const factoryEpoch = getStoredFactoryResetEpoch()
    if (this.sessionFactoryEpoch === null) {
      this.sessionFactoryEpoch = factoryEpoch
    } else if (factoryEpoch > this.sessionFactoryEpoch) {
      throw new StaleResetGenerationError(
        `Storage operation rejected: active session has been invalidated by a factory reset (epoch ${factoryEpoch} > ${this.sessionFactoryEpoch}).`,
      )
    }

    const db = await this.getDB()
    const storesToOpen = Array.from(new Set([...targetStoreNames, STORES.META]))

    return new Promise<T>((resolve, reject) => {
      try {
        const tx = db.transaction(storesToOpen, 'readwrite')
        const metaStore = tx.objectStore(STORES.META)
        const epochReq = metaStore.get('global_reset_epoch')

        tx.onerror = () => {
          reject(tx.error || new Error('Atomic transaction failed.'))
        }

        tx.onabort = () => {
          reject(new Error('Atomic transaction was aborted.'))
        }

        epochReq.onsuccess = () => {
          const record = epochReq.result as { generation: number } | undefined
          const storedGen = record?.generation ?? 1

          if (this.sessionResetGeneration === null) {
            this.sessionResetGeneration = storedGen
          } else if (storedGen > this.sessionResetGeneration) {
            tx.abort()
            reject(
              new StaleResetGenerationError(
                `Storage operation rejected: active session generation (${this.sessionResetGeneration}) is invalidated by a more recent learning data reset (generation ${storedGen}).`,
              ),
            )
            return
          }

          // Generation check passed synchronously inside the transaction lock!
          performWrite(tx, resolve, reject)
        }
      } catch (err) {
        reject(err)
      }
    })
  }

  async getResetGeneration(): Promise<number> {
    try {
      const record = (await this.executeReadOnlyTx<{ key: string; generation: number } | undefined>(
        STORES.META,
        (store) => store.get('global_reset_epoch'),
      )) as { key: string; generation: number } | undefined
      return record?.generation ?? 1
    } catch {
      return 1
    }
  }

  async syncResetGeneration(): Promise<number> {
    const current = await this.getResetGeneration()
    this.sessionResetGeneration = current
    this.sessionFactoryEpoch = getStoredFactoryResetEpoch()
    return current
  }

  async getProfile(): Promise<LearnerProfile> {
    const record = (await this.executeReadOnlyTx<LearnerProfile | undefined>(
      STORES.PROFILE,
      (store) => store.get('default'),
    )) as LearnerProfile | undefined

    if (record) {
      return { ...record }
    }

    // Initialize default profile atomically
    const now = new Date().toISOString()
    const newProfile: LearnerProfile = {
      id: 'default',
      selectedPathId: null,
      lastVisitedLessonId: null,
      lastVisitedAt: null,
      createdAt: now,
      updatedAt: now,
    }

    await this.executeAtomicWriteTx([STORES.PROFILE], (tx, resolve) => {
      const store = tx.objectStore(STORES.PROFILE)
      store.put(newProfile)
      tx.oncomplete = () => resolve(newProfile)
    })

    return newProfile
  }

  async updateSelectedPath(pathId: string | null): Promise<LearnerProfile> {
    const now = new Date().toISOString()

    return this.executeAtomicWriteTx<LearnerProfile>([STORES.PROFILE], (tx, resolve, reject) => {
      const store = tx.objectStore(STORES.PROFILE)
      const getReq = store.get('default')

      getReq.onsuccess = () => {
        const existing = (getReq.result || {}) as Partial<LearnerProfile>
        const updated: LearnerProfile = {
          id: 'default',
          selectedPathId: pathId,
          lastVisitedLessonId: existing.lastVisitedLessonId ?? null,
          lastVisitedAt: existing.lastVisitedAt ?? null,
          createdAt: existing.createdAt ?? now,
          updatedAt: now,
        }
        store.put(updated)
        tx.oncomplete = () => resolve(updated)
      }

      getReq.onerror = () => reject(getReq.error)
    })
  }

  async recordLessonVisit(
    lessonId: string,
    moduleId: string,
  ): Promise<LessonActivityRecord> {
    const now = new Date().toISOString()

    return this.executeAtomicWriteTx<LessonActivityRecord>(
      [STORES.LESSON_ACTIVITY, STORES.PROFILE],
      (tx, resolve, reject) => {
        const activityStore = tx.objectStore(STORES.LESSON_ACTIVITY)
        const profileStore = tx.objectStore(STORES.PROFILE)
        const getActReq = activityStore.get(lessonId)

        getActReq.onsuccess = () => {
          const existing = getActReq.result as LessonActivityRecord | undefined
          const wasCompleted = existing?.learnerReportedCompleted ?? false
          const existingStudyMarks = existing?.studyMarkCount ?? (wasCompleted ? 1 : 0)

          const updatedActivity: LessonActivityRecord = {
            lessonId,
            moduleId,
            firstVisitedAt: existing ? existing.firstVisitedAt : now,
            lastVisitedAt: now,
            visitCount: (existing?.visitCount ?? 0) + 1,
            completedSections: existing?.completedSections ? [...existing.completedSections] : [],
            learnerReportedCompleted: wasCompleted,
            learnerReportedCompletedAt: existing?.learnerReportedCompletedAt ?? null,
            studyMarkCount: existingStudyMarks,
            resetCount: existing?.resetCount,
            lastResetAt: existing?.lastResetAt,
            updatedAt: now,
          }

          activityStore.put(updatedActivity)

          // Update profile within the exact same atomic transaction
          const getProfReq = profileStore.get('default')
          getProfReq.onsuccess = () => {
            const profile = (getProfReq.result || {}) as Partial<LearnerProfile>
            const updatedProfile: LearnerProfile = {
              id: 'default',
              selectedPathId: profile.selectedPathId ?? null,
              lastVisitedLessonId: lessonId,
              lastVisitedAt: now,
              createdAt: profile.createdAt ?? now,
              updatedAt: now,
            }
            profileStore.put(updatedProfile)
          }

          tx.oncomplete = () => resolve(updatedActivity)
        }

        getActReq.onerror = () => reject(getActReq.error)
      },
    )
  }

  async getLessonActivity(lessonId: string): Promise<LessonActivityRecord | null> {
    const record = (await this.executeReadOnlyTx<LessonActivityRecord | undefined>(
      STORES.LESSON_ACTIVITY,
      (store) => store.get(lessonId),
    )) as LessonActivityRecord | undefined

    if (!record) return null
    return {
      ...record,
      studyMarkCount: record.studyMarkCount ?? (record.learnerReportedCompleted ? 1 : 0),
    }
  }

  async getAllLessonActivities(): Promise<LessonActivityRecord[]> {
    const records = (await this.executeReadOnlyTx<LessonActivityRecord[]>(
      STORES.LESSON_ACTIVITY,
      (store) => store.getAll(),
    )) as LessonActivityRecord[] | undefined

    return records
      ? records.map((r) => ({
          ...r,
          studyMarkCount: r.studyMarkCount ?? (r.learnerReportedCompleted ? 1 : 0),
        }))
      : []
  }

  async setLearnerReportedCompletion(
    lessonId: string,
    completed: boolean,
  ): Promise<LessonActivityRecord> {
    const now = new Date().toISOString()

    return this.executeAtomicWriteTx<LessonActivityRecord>(
      [STORES.LESSON_ACTIVITY],
      (tx, resolve, reject) => {
        const store = tx.objectStore(STORES.LESSON_ACTIVITY)
        const getReq = store.get(lessonId)

        getReq.onsuccess = () => {
          const existing = getReq.result as LessonActivityRecord | undefined
          const wasCompleted = existing?.learnerReportedCompleted ?? false
          const prevStudyCount = existing?.studyMarkCount ?? (wasCompleted ? 1 : 0)
          const isTransitionToComplete = completed && !wasCompleted
          const nextStudyCount = isTransitionToComplete ? prevStudyCount + 1 : prevStudyCount

          const updatedRecord: LessonActivityRecord = {
            lessonId,
            moduleId: existing?.moduleId ?? '',
            firstVisitedAt: existing?.firstVisitedAt ?? now,
            lastVisitedAt: existing?.lastVisitedAt ?? now,
            visitCount: existing?.visitCount ?? 1,
            completedSections: existing?.completedSections ? [...existing.completedSections] : [],
            learnerReportedCompleted: completed,
            learnerReportedCompletedAt: completed
              ? (existing?.learnerReportedCompletedAt ?? now)
              : null,
            studyMarkCount: nextStudyCount,
            resetCount: existing?.resetCount,
            lastResetAt: existing?.lastResetAt,
            updatedAt: now,
          }

          store.put(updatedRecord)
          tx.oncomplete = () => resolve(updatedRecord)
        }

        getReq.onerror = () => reject(getReq.error)
      },
    )
  }

  async recordSectionRead(
    lessonId: string,
    sectionId: string,
  ): Promise<LessonActivityRecord> {
    const now = new Date().toISOString()

    return this.executeAtomicWriteTx<LessonActivityRecord>(
      [STORES.LESSON_ACTIVITY],
      (tx, resolve, reject) => {
        const store = tx.objectStore(STORES.LESSON_ACTIVITY)
        const getReq = store.get(lessonId)

        getReq.onsuccess = () => {
          const existing = getReq.result as LessonActivityRecord | undefined
          const wasCompleted = existing?.learnerReportedCompleted ?? false
          const existingStudyMarks = existing?.studyMarkCount ?? (wasCompleted ? 1 : 0)

          const sections = new Set(existing?.completedSections ?? [])
          sections.add(sectionId)

          const updated: LessonActivityRecord = {
            lessonId,
            moduleId: existing?.moduleId ?? '',
            firstVisitedAt: existing ? existing.firstVisitedAt : now,
            lastVisitedAt: now,
            visitCount: existing?.visitCount ?? 1,
            completedSections: Array.from(sections),
            learnerReportedCompleted: wasCompleted,
            learnerReportedCompletedAt: existing?.learnerReportedCompletedAt ?? null,
            studyMarkCount: existingStudyMarks,
            resetCount: existing?.resetCount,
            lastResetAt: existing?.lastResetAt,
            updatedAt: now,
          }

          store.put(updated)
          tx.oncomplete = () => resolve(updated)
        }

        getReq.onerror = () => reject(getReq.error)
      },
    )
  }

  async recordAttempt(input: CreateAttemptEventInput): Promise<AttemptEventRecord> {
    const normalized = normalizeAttemptInput(input)

    return this.executeAtomicWriteTx<AttemptEventRecord>(
      [STORES.ATTEMPT_EVENTS],
      (tx, resolve) => {
        const store = tx.objectStore(STORES.ATTEMPT_EVENTS)
        store.put(normalized)
        tx.oncomplete = () => resolve(normalized)
      },
    )
  }

  async getAttemptsForLesson(lessonId: string): Promise<AttemptEventRecord[]> {
    const db = await this.getDB()
    return new Promise((resolve, reject) => {
      try {
        const tx = db.transaction(STORES.ATTEMPT_EVENTS, 'readonly')
        const store = tx.objectStore(STORES.ATTEMPT_EVENTS)
        const index = store.index('by_lesson')
        const request = index.getAll(lessonId)

        tx.oncomplete = () => {
          resolve(request.result || [])
        }

        tx.onerror = () => {
          reject(tx.error || new Error('Failed to retrieve attempts by lesson.'))
        }
      } catch (err) {
        reject(err)
      }
    })
  }

  async getAllAttempts(): Promise<AttemptEventRecord[]> {
    const records = (await this.executeReadOnlyTx<AttemptEventRecord[]>(
      STORES.ATTEMPT_EVENTS,
      (store) => store.getAll(),
    )) as AttemptEventRecord[] | undefined

    return records ? records.map((e) => ({ ...e })) : []
  }

  async getReviewRecords(): Promise<SpacedReviewRecord[]> {
    const records = (await this.executeReadOnlyTx<SpacedReviewRecord[]>(
      STORES.SPACED_REVIEWS,
      (store) => store.getAll(),
    )) as SpacedReviewRecord[] | undefined

    return records ? records.map((r) => ({ ...r })) : []
  }

  async saveReviewRecord(record: SpacedReviewRecord): Promise<void> {
    await this.executeAtomicWriteTx<void>([STORES.SPACED_REVIEWS], (tx, resolve) => {
      const store = tx.objectStore(STORES.SPACED_REVIEWS)
      store.put(record)
      tx.oncomplete = () => resolve()
    })
  }

  async exportBackupEnvelope(): Promise<LearnerBackupEnvelope> {
    const profile = await this.getProfile()
    const lessonActivities = await this.getAllLessonActivities()
    const attemptEvents = await this.getAllAttempts()
    const reviewRecords = await this.getReviewRecords()

    return {
      schemaVersion: CURRENT_STORAGE_VERSION,
      exportedAt: new Date().toISOString(),
      appVersion: APP_STORAGE_VERSION,
      profile,
      lessonActivities,
      attemptEvents,
      reviewRecords,
    }
  }

  async importBackupEnvelope(data: unknown): Promise<ImportBackupResult> {
    const validation = validateAndSanitizeBackupEnvelope(data)
    if (!validation.valid || !validation.envelope) {
      return { success: false, error: validation.error || 'Invalid backup envelope' }
    }

    const { profile, lessonActivities, attemptEvents, reviewRecords } = validation.envelope
    const currentGen = await this.getResetGeneration()
    const nextGen = currentGen + 1

    try {
      const db = await this.getDB()

      return new Promise((resolve) => {
        const tx = db.transaction(
          [
            STORES.PROFILE,
            STORES.LESSON_ACTIVITY,
            STORES.ATTEMPT_EVENTS,
            STORES.SPACED_REVIEWS,
            STORES.META,
          ],
          'readwrite',
        )

        tx.onerror = () => {
          resolve({ success: false, error: 'Database transaction failed during restore' })
        }

        tx.oncomplete = () => {
          this.sessionResetGeneration = nextGen
          broadcastResetEvent({
            type: 'RESET_TRIGGERED',
            scope: 'all-data',
            resetGeneration: nextGen,
            timestamp: new Date().toISOString(),
          })
          resolve({
            success: true,
            importedActivitiesCount: lessonActivities.length,
            importedAttemptsCount: attemptEvents.length,
            importedReviewsCount: reviewRecords.length,
          })
        }

        const profileStore = tx.objectStore(STORES.PROFILE)
        const activityStore = tx.objectStore(STORES.LESSON_ACTIVITY)
        const attemptStore = tx.objectStore(STORES.ATTEMPT_EVENTS)
        const reviewStore = tx.objectStore(STORES.SPACED_REVIEWS)
        const metaStore = tx.objectStore(STORES.META)

        // Clear existing stores atomically
        profileStore.clear()
        activityStore.clear()
        attemptStore.clear()
        reviewStore.clear()
        metaStore.clear()

        // Insert validated records
        profileStore.put(profile)
        for (const act of lessonActivities) {
          activityStore.put(act)
        }
        for (const att of attemptEvents) {
          attemptStore.put(att)
        }
        for (const rev of reviewRecords) {
          reviewStore.put(rev)
        }

        // Update reset generation
        metaStore.put({
          key: 'global_reset_epoch',
          generation: nextGen,
          lastResetAt: new Date().toISOString(),
        })
      })
    } catch {
      return { success: false, error: 'Failed to access IndexedDB database' }
    }
  }

  async clearAllLearnerData(): Promise<void> {
    const db = await this.getDB()
    const now = new Date().toISOString()
    const currentGen = await this.getResetGeneration()
    const nextGen = currentGen + 1

    return new Promise<void>((resolve, reject) => {
      try {
        const tx = db.transaction(
          [
            STORES.PROFILE,
            STORES.LESSON_ACTIVITY,
            STORES.ATTEMPT_EVENTS,
            STORES.SPACED_REVIEWS,
            STORES.META,
          ],
          'readwrite',
        )

        tx.onerror = () => {
          reject(tx.error || new Error('Database transaction failed during clearAllLearnerData'))
        }

        tx.onabort = () => {
          reject(new Error('Database transaction was aborted during clearAllLearnerData'))
        }

        tx.oncomplete = () => {
          this.sessionResetGeneration = nextGen
          broadcastResetEvent({
            type: 'RESET_TRIGGERED',
            scope: 'all-data',
            resetGeneration: nextGen,
            timestamp: now,
          })
          resolve()
        }

        const profileStore = tx.objectStore(STORES.PROFILE)
        const activityStore = tx.objectStore(STORES.LESSON_ACTIVITY)
        const attemptStore = tx.objectStore(STORES.ATTEMPT_EVENTS)
        const reviewStore = tx.objectStore(STORES.SPACED_REVIEWS)
        const metaStore = tx.objectStore(STORES.META)

        // Clear learning evidence stores atomically
        profileStore.clear()
        activityStore.clear()
        attemptStore.clear()
        reviewStore.clear()

        // Re-initialize clean anonymous profile
        const defaultProfile: LearnerProfile = {
          id: 'default',
          selectedPathId: null,
          lastVisitedLessonId: null,
          lastVisitedAt: null,
          createdAt: now,
          updatedAt: now,
        }
        profileStore.put(defaultProfile)

        // Increment reset generation in meta
        metaStore.put({
          key: 'global_reset_epoch',
          generation: nextGen,
          lastResetAt: now,
        })
      } catch (err) {
        reject(err)
      }
    })
  }

  async restartLesson(lessonId: string): Promise<ResetOperationResult> {
    if (!isValidLessonId(lessonId)) {
      return {
        success: false,
        status: 'invalid_target',
        scope: 'lesson',
        targetId: String(lessonId),
        affectedRecordsCount: 0,
        preservedRecordsCount: 0,
        error: `Invalid canonical lesson ID: ${lessonId}`,
        timestamp: new Date().toISOString(),
        resetGeneration: this.sessionResetGeneration ?? 1,
      }
    }

    const now = new Date().toISOString()
    const attempts = await this.getAttemptsForLesson(lessonId)

    return this.executeAtomicWriteTx<ResetOperationResult>(
      [STORES.LESSON_ACTIVITY],
      (tx, resolve, reject) => {
        const activityStore = tx.objectStore(STORES.LESSON_ACTIVITY)
        const metaStore = tx.objectStore(STORES.META)
        const getReq = activityStore.get(lessonId)

        let affectedCount = 0

        getReq.onsuccess = () => {
          const existing = getReq.result as LessonActivityRecord | undefined
          if (existing) {
            const updated: LessonActivityRecord = {
              ...existing,
              learnerReportedCompleted: false,
              learnerReportedCompletedAt: null,
              completedSections: [],
              // strictly preserve lifetime counters:
              visitCount: existing.visitCount,
              studyMarkCount: existing.studyMarkCount ?? (existing.learnerReportedCompleted ? 1 : 0),
              resetCount: (existing.resetCount ?? 0) + 1,
              lastResetAt: now,
              updatedAt: now,
            }
            activityStore.put(updated)
            affectedCount = 1
          }

          metaStore.put({
            key: `lesson_reset:${lessonId}`,
            lessonId,
            lastResetAt: now,
          })
        }

        getReq.onerror = () => reject(getReq.error)

        tx.oncomplete = () => {
          broadcastResetEvent({
            type: 'RESET_TRIGGERED',
            scope: 'lesson',
            targetId: lessonId,
            resetGeneration: this.sessionResetGeneration ?? 1,
            timestamp: now,
          })
          resolve({
            success: true,
            status: 'completed',
            scope: 'lesson',
            targetId: lessonId,
            affectedRecordsCount: affectedCount,
            preservedRecordsCount: attempts.length,
            timestamp: now,
            resetGeneration: this.sessionResetGeneration ?? 1,
          })
        }
      },
    )
  }

  async restartModule(moduleId: string): Promise<ResetOperationResult> {
    if (!isValidModuleId(moduleId)) {
      return {
        success: false,
        status: 'invalid_target',
        scope: 'module',
        targetId: String(moduleId),
        affectedRecordsCount: 0,
        preservedRecordsCount: 0,
        error: `Invalid canonical module ID: ${moduleId}`,
        timestamp: new Date().toISOString(),
        resetGeneration: this.sessionResetGeneration ?? 1,
      }
    }

    const now = new Date().toISOString()
    const allAttempts = await this.getAllAttempts()

    return this.executeAtomicWriteTx<ResetOperationResult>(
      [STORES.LESSON_ACTIVITY],
      (tx, resolve, reject) => {
        const activityStore = tx.objectStore(STORES.LESSON_ACTIVITY)
        const metaStore = tx.objectStore(STORES.META)
        const getAllReq = activityStore.getAll()

        let affectedCount = 0

        getAllReq.onsuccess = () => {
          const activities = (getAllReq.result || []) as LessonActivityRecord[]
          for (const act of activities) {
            if (act.moduleId === moduleId || act.lessonId.startsWith(`${moduleId}-`)) {
              const updated: LessonActivityRecord = {
                ...act,
                learnerReportedCompleted: false,
                learnerReportedCompletedAt: null,
                completedSections: [],
                visitCount: act.visitCount,
                studyMarkCount: act.studyMarkCount ?? (act.learnerReportedCompleted ? 1 : 0),
                resetCount: (act.resetCount ?? 0) + 1,
                lastResetAt: now,
                updatedAt: now,
              }
              activityStore.put(updated)
              affectedCount++
            }
          }

          metaStore.put({
            key: `module_reset:${moduleId}`,
            moduleId,
            lastResetAt: now,
          })
        }

        getAllReq.onerror = () => reject(getAllReq.error)

        tx.oncomplete = () => {
          broadcastResetEvent({
            type: 'RESET_TRIGGERED',
            scope: 'module',
            targetId: moduleId,
            resetGeneration: this.sessionResetGeneration ?? 1,
            timestamp: now,
          })
          resolve({
            success: true,
            status: 'completed',
            scope: 'module',
            targetId: moduleId,
            affectedRecordsCount: affectedCount,
            preservedRecordsCount: allAttempts.length,
            timestamp: now,
            resetGeneration: this.sessionResetGeneration ?? 1,
          })
        }
      },
    )
  }

  async restartPathway(pathId: string): Promise<ResetOperationResult> {
    if (typeof pathId !== 'string' || !VALID_PATH_IDS.has(pathId)) {
      return {
        success: false,
        status: 'invalid_target',
        scope: 'pathway',
        targetId: String(pathId),
        affectedRecordsCount: 0,
        preservedRecordsCount: 0,
        error: `Invalid pathway ID: ${pathId}. Must be one of: ${Array.from(VALID_PATH_IDS).join(', ')}`,
        timestamp: new Date().toISOString(),
        resetGeneration: this.sessionResetGeneration ?? 1,
      }
    }

    const now = new Date().toISOString()
    const activities = await this.getAllLessonActivities()
    const attempts = await this.getAllAttempts()

    return this.executeAtomicWriteTx<ResetOperationResult>(
      [STORES.PROFILE],
      (tx, resolve, reject) => {
        const store = tx.objectStore(STORES.PROFILE)
        const getReq = store.get('default')

        let affectedCount = 0

        getReq.onsuccess = () => {
          const profile = (getReq.result || {}) as Partial<LearnerProfile>
          if (profile.selectedPathId === pathId) {
            const updatedProfile: LearnerProfile = {
              id: 'default',
              selectedPathId: null,
              lastVisitedLessonId: profile.lastVisitedLessonId ?? null,
              lastVisitedAt: profile.lastVisitedAt ?? null,
              createdAt: profile.createdAt ?? now,
              updatedAt: now,
            }
            store.put(updatedProfile)
            affectedCount = 1
          }

          tx.oncomplete = () => {
            broadcastResetEvent({
              type: 'RESET_TRIGGERED',
              scope: 'pathway',
              targetId: pathId,
              resetGeneration: this.sessionResetGeneration ?? 1,
              timestamp: now,
            })
            resolve({
              success: true,
              status: 'completed',
              scope: 'pathway',
              targetId: pathId,
              affectedRecordsCount: affectedCount,
              preservedRecordsCount: activities.length + attempts.length,
              timestamp: now,
              resetGeneration: this.sessionResetGeneration ?? 1,
            })
          }
        }

        getReq.onerror = () => reject(getReq.error)
      },
    )
  }

  /**
   * Course restart contract:
   * PlacementOS 2.0 curriculum defines pathways and modules; autonomous course-level boundaries
   * across shared pathway modules are not defined in the curriculum data architecture.
   * To prevent accidental data loss across shared pathways, returns a typed blocked result.
   */
  async restartCourse(courseId: string): Promise<ResetOperationResult> {
    return {
      success: false,
      status: 'blocked',
      scope: 'course',
      targetId: String(courseId),
      affectedRecordsCount: 0,
      preservedRecordsCount: 0,
      error: `Course-level restart is blocked: autonomous course boundaries across shared pathway modules are not defined in the curriculum architecture. To avoid unintended side-effects on shared modules, use restartPathway('${courseId}') to reconfigure pathway selection or restartModule(moduleId) for individual modules.`,
      timestamp: new Date().toISOString(),
      resetGeneration: this.sessionResetGeneration ?? 1,
    }
  }
}
