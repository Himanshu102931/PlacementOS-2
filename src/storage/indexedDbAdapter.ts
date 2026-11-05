/**
 * PlacementOS 2.0 - Native Browser IndexedDB Progress Storage Adapter
 *
 * Implements durable, local-first learner progress persistence in accordance with:
 * - docs/research-baseline/02_SPECIFICATIONS/ARCHITECTURE_AND_DATA_CONTRACT.md (Section 3)
 * - Safe schema migrations, transaction commits, and graceful error handling.
 */

import type {
  AttemptEventRecord,
  CreateAttemptEventInput,
  ImportBackupResult,
  LearnerBackupEnvelope,
  LearnerProfile,
  LearnerProgressRepository,
  LessonActivityRecord,
  SpacedReviewRecord,
  StorageDriverName,
} from './types'
import {
  APP_STORAGE_VERSION,
  CURRENT_STORAGE_VERSION,
  DB_NAME,
} from './types'
import { normalizeAttemptInput, validateAndSanitizeBackupEnvelope } from './validation'

const STORES = {
  PROFILE: 'profile',
  LESSON_ACTIVITY: 'lesson_activity',
  ATTEMPT_EVENTS: 'attempt_events',
  SPACED_REVIEWS: 'spaced_reviews',
  META: 'meta',
} as const

export class IndexedDbProgressAdapter implements LearnerProgressRepository {
  private dbPromise: Promise<IDBDatabase> | null = null

  isStorageAvailable(): boolean {
    return typeof window !== 'undefined' && typeof window.indexedDB !== 'undefined'
  }

  getStorageDriverName(): StorageDriverName {
    return 'indexeddb'
  }

  private getDB(): Promise<IDBDatabase> {
    if (this.dbPromise) return this.dbPromise

    this.dbPromise = new Promise((resolve, reject) => {
      if (typeof window === 'undefined' || !window.indexedDB) {
        reject(new Error('IndexedDB is not supported in this environment.'))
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
          resolve(request.result)
        }

        request.onerror = () => {
          reject(request.error || new Error('Failed to open IndexedDB.'))
        }

        request.onblocked = () => {
          // Database upgrade blocked by another open tab
          reject(new Error('IndexedDB upgrade blocked by an existing database connection.'))
        }
      } catch (err) {
        reject(err)
      }
    })

    return this.dbPromise
  }

  private async executeTx<T>(
    storeName: string,
    mode: IDBTransactionMode,
    callback: (store: IDBObjectStore) => IDBRequest<T> | void,
  ): Promise<T | void> {
    const db = await this.getDB()
    return new Promise((resolve, reject) => {
      try {
        const tx = db.transaction(storeName, mode)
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

  async getProfile(): Promise<LearnerProfile> {
    const record = (await this.executeTx<LearnerProfile | undefined>(
      STORES.PROFILE,
      'readonly',
      (store) => store.get('default'),
    )) as LearnerProfile | undefined

    if (record) {
      return { ...record }
    }

    // Initialize default profile
    const now = new Date().toISOString()
    const newProfile: LearnerProfile = {
      id: 'default',
      selectedPathId: null,
      lastVisitedLessonId: null,
      lastVisitedAt: null,
      createdAt: now,
      updatedAt: now,
    }

    await this.executeTx(STORES.PROFILE, 'readwrite', (store) => {
      store.put(newProfile)
    })

    return newProfile
  }

  async updateSelectedPath(pathId: string | null): Promise<LearnerProfile> {
    const profile = await this.getProfile()
    const now = new Date().toISOString()
    const updated: LearnerProfile = {
      ...profile,
      selectedPathId: pathId,
      updatedAt: now,
    }

    await this.executeTx(STORES.PROFILE, 'readwrite', (store) => {
      store.put(updated)
    })

    return updated
  }

  async recordLessonVisit(
    lessonId: string,
    moduleId: string,
  ): Promise<LessonActivityRecord> {
    const now = new Date().toISOString()
    const existing = await this.getLessonActivity(lessonId)
    const wasCompleted = existing?.learnerReportedCompleted ?? false
    const existingStudyMarks = existing?.studyMarkCount ?? (wasCompleted ? 1 : 0)

    const updated: LessonActivityRecord = {
      lessonId,
      moduleId,
      firstVisitedAt: existing ? existing.firstVisitedAt : now,
      lastVisitedAt: now,
      visitCount: (existing?.visitCount ?? 0) + 1,
      completedSections: existing?.completedSections ? [...existing.completedSections] : [],
      learnerReportedCompleted: wasCompleted,
      learnerReportedCompletedAt: existing?.learnerReportedCompletedAt ?? null,
      studyMarkCount: existingStudyMarks,
      updatedAt: now,
    }

    await this.executeTx(STORES.LESSON_ACTIVITY, 'readwrite', (store) => {
      store.put(updated)
    })

    // Also update profile last visited lesson
    const profile = await this.getProfile()
    await this.executeTx(STORES.PROFILE, 'readwrite', (store) => {
      store.put({
        ...profile,
        lastVisitedLessonId: lessonId,
        lastVisitedAt: now,
        updatedAt: now,
      })
    })

    return updated
  }

  async getLessonActivity(lessonId: string): Promise<LessonActivityRecord | null> {
    const record = (await this.executeTx<LessonActivityRecord | undefined>(
      STORES.LESSON_ACTIVITY,
      'readonly',
      (store) => store.get(lessonId),
    )) as LessonActivityRecord | undefined

    if (!record) return null
    return {
      ...record,
      studyMarkCount: record.studyMarkCount ?? (record.learnerReportedCompleted ? 1 : 0),
    }
  }

  async getAllLessonActivities(): Promise<LessonActivityRecord[]> {
    const records = (await this.executeTx<LessonActivityRecord[]>(
      STORES.LESSON_ACTIVITY,
      'readonly',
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
    const db = await this.getDB()
    const now = new Date().toISOString()

    return new Promise((resolve, reject) => {
      try {
        const tx = db.transaction(STORES.LESSON_ACTIVITY, 'readwrite')
        const store = tx.objectStore(STORES.LESSON_ACTIVITY)
        const getReq = store.get(lessonId)

        let updatedRecord: LessonActivityRecord | null = null

        getReq.onsuccess = () => {
          const existing = getReq.result as LessonActivityRecord | undefined
          const wasCompleted = existing?.learnerReportedCompleted ?? false
          const prevStudyCount = existing?.studyMarkCount ?? (wasCompleted ? 1 : 0)
          const isTransitionToComplete = completed && !wasCompleted
          const nextStudyCount = isTransitionToComplete ? prevStudyCount + 1 : prevStudyCount

          updatedRecord = {
            lessonId,
            moduleId: existing?.moduleId ?? '',
            firstVisitedAt: existing?.firstVisitedAt ?? now,
            lastVisitedAt: existing?.lastVisitedAt ?? now,
            visitCount: existing?.visitCount ?? 1,
            completedSections: existing?.completedSections ? [...existing.completedSections] : [],
            learnerReportedCompleted: completed,
            learnerReportedCompletedAt: completed ? (existing?.learnerReportedCompletedAt ?? now) : null,
            studyMarkCount: nextStudyCount,
            updatedAt: now,
          }

          store.put(updatedRecord)
        }

        tx.oncomplete = () => {
          if (updatedRecord) {
            resolve(updatedRecord)
          } else {
            reject(new Error(`Failed to update completion state for ${lessonId}`))
          }
        }

        tx.onerror = () => {
          reject(tx.error || new Error(`IndexedDB transaction error in ${STORES.LESSON_ACTIVITY}`))
        }

        tx.onabort = () => {
          reject(new Error(`IndexedDB transaction aborted in ${STORES.LESSON_ACTIVITY}`))
        }
      } catch (err) {
        reject(err)
      }
    })
  }

  async recordSectionRead(
    lessonId: string,
    sectionId: string,
  ): Promise<LessonActivityRecord> {
    const existing = await this.getLessonActivity(lessonId)
    const now = new Date().toISOString()
    const wasCompleted = existing?.learnerReportedCompleted ?? false
    const existingStudyMarks = existing?.studyMarkCount ?? (wasCompleted ? 1 : 0)

    const sections = new Set(existing?.completedSections ?? [])
    sections.add(sectionId)

    const updated: LessonActivityRecord = {
      lessonId,
      moduleId: existing?.moduleId ?? '',
      firstVisitedAt: existing?.firstVisitedAt ?? now,
      lastVisitedAt: now,
      visitCount: existing?.visitCount ?? 1,
      completedSections: Array.from(sections),
      learnerReportedCompleted: wasCompleted,
      learnerReportedCompletedAt: existing?.learnerReportedCompletedAt ?? null,
      studyMarkCount: existingStudyMarks,
      updatedAt: now,
    }

    await this.executeTx(STORES.LESSON_ACTIVITY, 'readwrite', (store) => {
      store.put(updated)
    })

    return updated
  }

  async recordAttempt(input: CreateAttemptEventInput): Promise<AttemptEventRecord> {
    const normalized = normalizeAttemptInput(input)

    await this.executeTx(STORES.ATTEMPT_EVENTS, 'readwrite', (store) => {
      store.put(normalized)
    })

    return normalized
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
    const records = (await this.executeTx<AttemptEventRecord[]>(
      STORES.ATTEMPT_EVENTS,
      'readonly',
      (store) => store.getAll(),
    )) as AttemptEventRecord[] | undefined

    return records ? records.map((e) => ({ ...e })) : []
  }

  async getReviewRecords(): Promise<SpacedReviewRecord[]> {
    const records = (await this.executeTx<SpacedReviewRecord[]>(
      STORES.SPACED_REVIEWS,
      'readonly',
      (store) => store.getAll(),
    )) as SpacedReviewRecord[] | undefined

    return records ? records.map((r) => ({ ...r })) : []
  }

  async saveReviewRecord(record: SpacedReviewRecord): Promise<void> {
    await this.executeTx(STORES.SPACED_REVIEWS, 'readwrite', (store) => {
      store.put(record)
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

    try {
      const db = await this.getDB()

      return new Promise((resolve) => {
        const tx = db.transaction(
          [
            STORES.PROFILE,
            STORES.LESSON_ACTIVITY,
            STORES.ATTEMPT_EVENTS,
            STORES.SPACED_REVIEWS,
          ],
          'readwrite',
        )

        tx.onerror = () => {
          resolve({ success: false, error: 'Database transaction failed during restore' })
        }

        tx.oncomplete = () => {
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

        // Clear existing stores atomically
        profileStore.clear()
        activityStore.clear()
        attemptStore.clear()
        reviewStore.clear()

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
      })
    } catch {
      return { success: false, error: 'Failed to access IndexedDB database' }
    }
  }

  async clearAllLearnerData(): Promise<void> {
    await this.getDB()
    await Promise.all([
      this.executeTx(STORES.PROFILE, 'readwrite', (store) => store.clear()),
      this.executeTx(STORES.LESSON_ACTIVITY, 'readwrite', (store) => store.clear()),
      this.executeTx(STORES.ATTEMPT_EVENTS, 'readwrite', (store) => store.clear()),
      this.executeTx(STORES.SPACED_REVIEWS, 'readwrite', (store) => store.clear()),
    ])

    // Re-initialize clean default profile
    const now = new Date().toISOString()
    const newProfile: LearnerProfile = {
      id: 'default',
      selectedPathId: null,
      lastVisitedLessonId: null,
      lastVisitedAt: null,
      createdAt: now,
      updatedAt: now,
    }
    await this.executeTx(STORES.PROFILE, 'readwrite', (store) => {
      store.put(newProfile)
    })
  }
}
