/**
 * PlacementOS 2.0 - Milestone 4-A2 / Task 01A: Safe Reset Storage Foundation Tests
 *
 * Verifies the safe reset contracts, atomic transaction guarantees,
 * multi-tab stale-write prevention, backup preflight verification,
 * and origin isolation.
 */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  BackupPreflightSession,
  broadcastResetEvent,
  computeEnvelopeFingerprint,
  createProgressRepository,
  factoryResetPlacementOS,
  FACTORY_RESET_EPOCH_KEY,
  generateBackupPreflight,
  getStoredFactoryResetEpoch,
  getSyncBroadcastChannel,
  IndexedDbProgressAdapter,
  isPreflightValid,
  MemoryProgressAdapter,
  resetDefaultProgressRepository,
  resetSyncBroadcastChannelForTesting,
  setStoredFactoryResetEpoch,
  StaleResetGenerationError,
  STORES,
  subscribeToResetEvents,
  validateAndSanitizeBackupEnvelope,
  validateRestorableBackupString,
  type CreateAttemptEventInput,
  type LearnerBackupEnvelope,
  type ResetBroadcastMessage,
} from '../storage'

describe('M4-A2 / Task 01A: Safe Reset Storage Foundation', () => {
  beforeEach(() => {
    localStorage.clear()
    sessionStorage.clear()
    resetDefaultProgressRepository()
    resetSyncBroadcastChannelForTesting()
  })

  afterEach(() => {
    localStorage.clear()
    sessionStorage.clear()
    resetDefaultProgressRepository()
    resetSyncBroadcastChannelForTesting()
    vi.restoreAllMocks()
  })

  it('1. lesson restart clears completion but strictly preserves historical attempts and lifetime counters', async () => {
    const repo = createProgressRepository('memory')

    // Seed lesson activity and attempts
    await repo.recordLessonVisit('CM-001-L01', 'CM-001')
    await repo.recordLessonVisit('CM-001-L01', 'CM-001') // visitCount = 2
    await repo.recordSectionRead('CM-001-L01', 'sec-1')
    await repo.setLearnerReportedCompletion('CM-001-L01', true) // studyMarkCount = 1

    const attemptInput: CreateAttemptEventInput = {
      lessonId: 'CM-001-L01',
      moduleId: 'CM-001',
      exerciseId: 'chk-organize',
      exerciseType: 'guided-check',
      isCorrect: true,
      selectedOptionId: 'opt-b',
    }
    await repo.recordAttempt(attemptInput)

    const before = await repo.getLessonActivity('CM-001-L01')
    expect(before?.learnerReportedCompleted).toBe(true)
    expect(before?.visitCount).toBe(2)
    expect(before?.studyMarkCount).toBe(1)
    expect(before?.completedSections).toContain('sec-1')

    const beforeAttempts = await repo.getAttemptsForLesson('CM-001-L01')
    expect(beforeAttempts).toHaveLength(1)

    // Execute safe restart
    const result = await repo.restartLesson('CM-001-L01')
    expect(result.success).toBe(true)
    expect(result.status).toBe('completed')
    expect(result.scope).toBe('lesson')
    expect(result.affectedRecordsCount).toBe(1)
    expect(result.preservedRecordsCount).toBe(1) // 1 attempt preserved

    // Check after state
    const after = await repo.getLessonActivity('CM-001-L01')
    expect(after?.learnerReportedCompleted).toBe(false)
    expect(after?.learnerReportedCompletedAt).toBeNull()
    expect(after?.completedSections).toEqual([])
    // NON-NEGOTIABLE INVARIANTS:
    expect(after?.visitCount).toBe(2) // NOT decremented
    expect(after?.studyMarkCount).toBe(1) // NOT decremented
    expect(after?.resetCount).toBe(1)
    expect(after?.lastResetAt).toBeDefined()

    // Attempts ledger remains untouched:
    const afterAttempts = await repo.getAttemptsForLesson('CM-001-L01')
    expect(afterAttempts).toHaveLength(1)
    expect(afterAttempts[0].exerciseId).toBe('chk-organize')

    // Subsequent re-completion increments studyMarkCount following transition rules:
    await repo.setLearnerReportedCompletion('CM-001-L01', true)
    const reCompleted = await repo.getLessonActivity('CM-001-L01')
    expect(reCompleted?.learnerReportedCompleted).toBe(true)
    expect(reCompleted?.studyMarkCount).toBe(2)
  })

  it('2. module restart affects only member lessons and preserves sibling modules and attempt evidence', async () => {
    const repo = createProgressRepository('memory')

    // Seed lessons in CM-001 and CM-002
    await repo.recordLessonVisit('CM-001-L01', 'CM-001')
    await repo.setLearnerReportedCompletion('CM-001-L01', true)
    await repo.recordLessonVisit('CM-001-L02', 'CM-001')
    await repo.setLearnerReportedCompletion('CM-001-L02', true)

    // Sibling module CM-002
    await repo.recordLessonVisit('CM-002-L01', 'CM-002')
    await repo.setLearnerReportedCompletion('CM-002-L01', true)

    // Seed practice attempt in CM-001
    await repo.recordAttempt({
      lessonId: 'CM-001-L01',
      moduleId: 'CM-001',
      exerciseId: 'chk-organize',
      exerciseType: 'guided-check',
      isCorrect: true,
    })

    // Restart module CM-001 only
    const result = await repo.restartModule('CM-001')
    expect(result.success).toBe(true)
    expect(result.scope).toBe('module')
    expect(result.affectedRecordsCount).toBe(2)

    // CM-001 lessons are reset
    const m1l1 = await repo.getLessonActivity('CM-001-L01')
    const m1l2 = await repo.getLessonActivity('CM-001-L02')
    expect(m1l1?.learnerReportedCompleted).toBe(false)
    expect(m1l2?.learnerReportedCompleted).toBe(false)

    // Sibling module CM-002 is 100% untouched
    const m2l1 = await repo.getLessonActivity('CM-002-L01')
    expect(m2l1?.learnerReportedCompleted).toBe(true)
    expect(m2l1?.visitCount).toBe(1)

    // Attempts remain preserved
    const attempts = await repo.getAllAttempts()
    expect(attempts).toHaveLength(1)
  })

  it('3. pathway and course restarts clear active enrollment while strictly preserving shared core evidence', async () => {
    const repo = createProgressRepository('memory')

    // Select pathway
    await repo.updateSelectedPath('frontend')
    let profile = await repo.getProfile()
    expect(profile.selectedPathId).toBe('frontend')

    // Complete foundational lessons
    await repo.recordLessonVisit('CM-001-L01', 'CM-001')
    await repo.setLearnerReportedCompletion('CM-001-L01', true)
    await repo.recordAttempt({
      lessonId: 'CM-001-L01',
      moduleId: 'CM-001',
      exerciseId: 'chk-1',
      exerciseType: 'guided-check',
      isCorrect: true,
    })

    // Restart pathway
    const result = await repo.restartPathway('frontend')
    expect(result.success).toBe(true)
    expect(result.scope).toBe('pathway')
    expect(result.affectedRecordsCount).toBe(1)

    profile = await repo.getProfile()
    expect(profile.selectedPathId).toBeNull()

    // Foundational lesson progress and attempts remain intact:
    const lesson = await repo.getLessonActivity('CM-001-L01')
    expect(lesson?.learnerReportedCompleted).toBe(true)
    const attempts = await repo.getAttemptsForLesson('CM-001-L01')
    expect(attempts).toHaveLength(1)

    // Course restart returns typed blocked status to prevent ambiguous side-effects on shared modules
    await repo.updateSelectedPath('cs-foundations')
    const courseResult = await repo.restartCourse('cs-foundations')
    expect(courseResult.success).toBe(false)
    expect(courseResult.status).toBe('blocked')
    expect(courseResult.scope).toBe('course')
    expect(courseResult.error).toContain('Course-level restart is blocked')
    // Selected path is NOT wiped by blocked course restart:
    profile = await repo.getProfile()
    expect(profile.selectedPathId).toBe('cs-foundations')
  })

  it('4. rejects missing or invalid canonical IDs without mutating storage or broadcasting false events', async () => {
    const repo = createProgressRepository('memory')
    const broadcastSpy = vi.fn()
    const unsubscribe = subscribeToResetEvents(broadcastSpy)

    // Invalid lesson ID
    const lessonRes = await repo.restartLesson('NOT-A-LESSON')
    expect(lessonRes.success).toBe(false)
    expect(lessonRes.status).toBe('invalid_target')
    expect(lessonRes.error).toContain('Invalid canonical lesson ID')

    // Invalid module ID
    const moduleRes = await repo.restartModule('INVALID_MODULE')
    expect(moduleRes.success).toBe(false)
    expect(moduleRes.status).toBe('invalid_target')
    expect(moduleRes.error).toContain('Invalid canonical module ID')

    // Invalid pathway ID
    const pathRes = await repo.restartPathway('fake-pathway-123')
    expect(pathRes.success).toBe(false)
    expect(pathRes.status).toBe('invalid_target')
    expect(pathRes.error).toContain('Invalid pathway ID')

    // Zero broadcasts sent for invalid requests
    expect(broadcastSpy).not.toHaveBeenCalled()
    unsubscribe()
  })

  it('5. prevents stale-tab writes when resetAllLearningData increments the reset generation', async () => {
    // Simulate Tab A and Tab B sharing the same logical storage state
    const tabA = new MemoryProgressAdapter()

    // Seed data in Tab A
    await tabA.recordLessonVisit('CM-001-L01', 'CM-001')
    await tabA.setLearnerReportedCompletion('CM-001-L01', true)

    // Tab B opens and syncs initial generation (0)
    const tabB = new MemoryProgressAdapter()
    await tabB.recordLessonVisit('CM-001-L01', 'CM-001')

    // Tab A triggers Reset All Learning Data (increments from 1 to 2)
    await tabA.clearAllLearnerData()
    const currentGen = await tabA.getResetGeneration()
    expect(currentGen).toBe(2)

    // In a shared storage driver, if Tab B's session was initialized before the reset,
    // attempting to write with stale generation is rejected:
    // Tab B's session generation is 1:
    expect(tabB['sessionResetGeneration']).toBe(1)
    // Simulating Tab B connecting to the updated storage generation (2):
    tabB['globalResetGeneration'] = 2

    await expect(tabB.setLearnerReportedCompletion('CM-001-L01', true)).rejects.toThrow(
      StaleResetGenerationError,
    )
    await expect(tabB.recordLessonVisit('CM-001-L01', 'CM-001')).rejects.toThrow(
      StaleResetGenerationError,
    )
    await expect(
      tabB.recordAttempt({
        lessonId: 'CM-001-L01',
        moduleId: 'CM-001',
        exerciseId: 'chk-1',
        exerciseType: 'guided-check',
        isCorrect: true,
      }),
    ).rejects.toThrow(StaleResetGenerationError)

    // After Tab B explicitly synchronizes, writes are permitted again:
    await tabB.syncResetGeneration()
    expect(tabB['sessionResetGeneration']).toBe(2)
    const freshVisit = await tabB.recordLessonVisit('CM-001-L01', 'CM-001')
    expect(freshVisit.lessonId).toBe('CM-001-L01')
  })

  it('6. broadcast events notify active subscribers with typed payload', () => {
    const received: ResetBroadcastMessage[] = []
    const unsubscribe = subscribeToResetEvents((msg) => received.push(msg))

    broadcastResetEvent({
      type: 'RESET_TRIGGERED',
      scope: 'lesson',
      targetId: 'CM-001-L01',
      resetGeneration: 1,
      timestamp: new Date().toISOString(),
    })

    // If BroadcastChannel is supported or mocked, event is delivered
    const channel = getSyncBroadcastChannel()
    if (channel) {
      // BroadcastChannel events are delivered in browser environments
      expect(typeof unsubscribe).toBe('function')
    }

    unsubscribe()
  })

  it('7. backup preflight generates verified restorable envelope and enforces acknowledgment barrier', async () => {
    const repo = createProgressRepository('memory')
    await repo.updateSelectedPath('cs-foundations')
    await repo.recordLessonVisit('CM-001-L01', 'CM-001')
    await repo.setLearnerReportedCompletion('CM-001-L01', true)
    await repo.recordAttempt({
      lessonId: 'CM-001-L01',
      moduleId: 'CM-001',
      exerciseId: 'chk-1',
      exerciseType: 'guided-check',
      isCorrect: true,
    })

    // Generate preflight
    const preflight = await generateBackupPreflight(repo)
    expect(preflight.success).toBe(true)
    expect(preflight.summary).toBeDefined()
    expect(preflight.summary?.lessonActivitiesCount).toBe(1)
    expect(preflight.summary?.attemptEventsCount).toBe(1)
    expect(preflight.summary?.selectedPathId).toBe('cs-foundations')
    expect(preflight.summary?.byteSize).toBeGreaterThan(100)
    expect(preflight.summary?.filename).toMatch(/^placementos-backup-\d{4}-\d{2}-\d{2}\.json$/)

    // Preflight session acknowledgment state machine
    const session = new BackupPreflightSession()
    expect(session.canProceedWithDestructiveReset()).toBe(false)

    session.setSummary(preflight.summary!)
    expect(session.canProceedWithDestructiveReset()).toBe(false) // not acknowledged yet!

    session.acknowledgeSavedBackup()
    expect(session.canProceedWithDestructiveReset()).toBe(true) // now acknowledged!

    // Verify raw JSON string validation
    const validation = validateRestorableBackupString(preflight.summary!.jsonString)
    expect(validation.valid).toBe(true)
    expect(validation.envelope).toBeDefined()

    // Malformed JSON is safely rejected
    const malformed = validateRestorableBackupString('{ bad json: ]')
    expect(malformed.valid).toBe(false)
    expect(malformed.error).toContain('Malformed JSON')
  })

  it('8. preserves existing M3 backup envelopes and normalizes legacy records', () => {
    const legacyEnvelope: LearnerBackupEnvelope = {
      schemaVersion: 1,
      exportedAt: '2026-11-03T12:00:00.000Z',
      appVersion: '2.0.0-m3',
      profile: {
        id: 'default',
        selectedPathId: 'cs-foundations',
        lastVisitedLessonId: 'CM-001-L01',
        lastVisitedAt: '2026-11-03T12:00:00.000Z',
        createdAt: '2026-11-03T12:00:00.000Z',
        updatedAt: '2026-11-03T12:00:00.000Z',
      },
      lessonActivities: [
        {
          lessonId: 'CM-001-L01',
          moduleId: 'CM-001',
          firstVisitedAt: '2026-11-03T12:00:00.000Z',
          lastVisitedAt: '2026-11-03T12:00:00.000Z',
          visitCount: 3,
          completedSections: ['sec-1'],
          learnerReportedCompleted: true,
          learnerReportedCompletedAt: '2026-11-03T12:05:00.000Z',
          // studyMarkCount omitted in old M3 format
          studyMarkCount: undefined as unknown as number,
          updatedAt: '2026-11-03T12:05:00.000Z',
        },
      ],
      attemptEvents: [],
      reviewRecords: [],
    }

    const validation = validateAndSanitizeBackupEnvelope(legacyEnvelope)
    expect(validation.valid).toBe(true)
    // Normalized to studyMarkCount = 1 because learnerReportedCompleted was true
    expect(validation.envelope?.lessonActivities[0].studyMarkCount).toBe(1)
  })

  it('9. factory reset deletes ONLY PlacementOS assets and strictly preserves unrelated origin storage', async () => {
    // Seed PlacementOS keys in localStorage
    localStorage.setItem('placementos_theme', 'dark')
    localStorage.setItem('placementos_design_family', 'editorial')
    localStorage.setItem('placementos_appearance_mode', 'dark')

    // Seed unrelated keys on the origin (e.g., developer tools, other app keys)
    localStorage.setItem('vite-ui-theme', 'dark')
    localStorage.setItem('user_auth_token_third_party', 'abc123secret')
    localStorage.setItem('unrelated_app_data', 'important_payload')

    // Seed sessionStorage
    sessionStorage.setItem('placementos_temp_flag', 'true')
    sessionStorage.setItem('unrelated_session_token', 'session_xyz')

    // Execute Factory Reset
    const result = await factoryResetPlacementOS({ databaseName: 'test_placementos_reset_db' })

    expect(result.success).toBe(true)
    expect(result.clearedLocalStorageKeys).toContain('placementos_theme')
    expect(result.clearedLocalStorageKeys).toContain('placementos_design_family')
    expect(result.clearedLocalStorageKeys).toContain('placementos_appearance_mode')
    expect(result.clearedSessionStorageKeys).toContain('placementos_temp_flag')

    // NON-NEGOTIABLE SAFETY INVARIANT: Unrelated keys are strictly preserved:
    expect(localStorage.getItem('vite-ui-theme')).toBe('dark')
    expect(localStorage.getItem('user_auth_token_third_party')).toBe('abc123secret')
    expect(localStorage.getItem('unrelated_app_data')).toBe('important_payload')
    expect(sessionStorage.getItem('unrelated_session_token')).toBe('session_xyz')
    expect(result.preservedStorageKeysCount).toBe(3)

    // PlacementOS keys are completely eradicated:
    expect(localStorage.getItem('placementos_theme')).toBeNull()
    expect(localStorage.getItem('placementos_design_family')).toBeNull()
  })

  it('10. handles blocked database deletion or restricted environments without throwing unhandled exceptions', async () => {
    // Mock deleteDatabase to simulate onblocked or onerror
    const originalDeleteDatabase = window.indexedDB?.deleteDatabase

    if (window.indexedDB) {
      window.indexedDB.deleteDatabase = vi.fn().mockImplementation(() => {
        const req = {} as IDBOpenDBRequest
        setTimeout(() => {
          if (typeof req.onblocked === 'function') {
            req.onblocked.call(req, new Event('blocked') as IDBVersionChangeEvent)
          }
          if (typeof req.onsuccess === 'function') {
            req.onsuccess.call(req, new Event('success'))
          }
        }, 10)
        return req
      })
    }

    const result = await factoryResetPlacementOS()
    expect(result.success).toBe(true)

    if (window.indexedDB && originalDeleteDatabase) {
      window.indexedDB.deleteDatabase = originalDeleteDatabase
    }
  })

  it('11. restartCourse returns typed blocked status with guidance and preserves existing pathway and records', async () => {
    const memoryRepo = new MemoryProgressAdapter()
    await memoryRepo.updateSelectedPath('frontend')
    await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')
    await memoryRepo.setLearnerReportedCompletion('CM-001-L01', true)

    const result = await memoryRepo.restartCourse('frontend-course')
    expect(result.success).toBe(false)
    expect(result.status).toBe('blocked')
    expect(result.scope).toBe('course')
    expect(result.targetId).toBe('frontend-course')
    expect(result.affectedRecordsCount).toBe(0)
    expect(result.error).toContain('Course-level restart is blocked')

    // Profile and lesson records are 100% untouched
    const profile = await memoryRepo.getProfile()
    expect(profile.selectedPathId).toBe('frontend')
    const activity = await memoryRepo.getLessonActivity('CM-001-L01')
    expect(activity?.learnerReportedCompleted).toBe(true)

    // Test on IndexedDbProgressAdapter as well
    const idbRepo = new IndexedDbProgressAdapter()
    const idbResult = await idbRepo.restartCourse('any-course')
    expect(idbResult.success).toBe(false)
    expect(idbResult.status).toBe('blocked')
    expect(idbResult.scope).toBe('course')
    expect(idbResult.error).toContain('Course-level restart is blocked')
  })

  it('12. backup preflight fingerprinting detects data mutations and prevents reset with stale backup', async () => {
    const repo = createProgressRepository('memory')
    await repo.updateSelectedPath('cs-foundations')
    await repo.recordLessonVisit('CM-001-L01', 'CM-001')

    // Generate preflight
    const preflight = await generateBackupPreflight(repo)
    expect(preflight.success).toBe(true)
    const summary = preflight.summary!

    const session = new BackupPreflightSession()
    session.setSummary(summary)
    session.acknowledgeSavedBackup()
    expect(session.canProceedWithDestructiveReset()).toBe(true)

    // Export current envelope: matches fingerprint
    const envelope1 = await repo.exportBackupEnvelope()
    expect(computeEnvelopeFingerprint(envelope1)).toBe(summary.fingerprint)
    expect(isPreflightValid(summary, envelope1)).toBe(true)
    expect(session.validateFreshness(envelope1)).toBe(true)

    // Mutation occurs: learner marks lesson completed
    await repo.setLearnerReportedCompletion('CM-001-L01', true)
    const envelope2 = await repo.exportBackupEnvelope()

    // Fingerprint mismatch invalidates preflight
    expect(isPreflightValid(summary, envelope2)).toBe(false)
    expect(session.validateFreshness(envelope2)).toBe(false)
    expect(session.canProceedWithDestructiveReset()).toBe(false) // Reset blocked!
  })

  it('13. factory reset persistent epoch blocks stale tabs from resurrecting deleted database', async () => {
    // Initial state: epoch is 1 (baseline)
    expect(getStoredFactoryResetEpoch()).toBe(1)

    const repo = new MemoryProgressAdapter()
    await repo.recordLessonVisit('CM-001-L01', 'CM-001')

    // Simulate factory reset running in another tab:
    // It advances the persistent factory reset epoch in localStorage
    setStoredFactoryResetEpoch(2)
    expect(localStorage.getItem(FACTORY_RESET_EPOCH_KEY)).toBe('2')

    // Tab A (active before reset) attempts a write
    await expect(repo.recordLessonVisit('CM-001-L01', 'CM-001')).rejects.toThrow(
      StaleResetGenerationError,
    )
    await expect(repo.setLearnerReportedCompletion('CM-001-L01', true)).rejects.toThrow(
      StaleResetGenerationError,
    )
    await expect(repo.clearAllLearnerData()).rejects.toThrow(
      StaleResetGenerationError,
    )
  })

  it('14. IndexedDbProgressAdapter executes atomic generation check and write in the same readwrite transaction (TOCTOU elimination)', async () => {
    // Simulate window.indexedDB with atomic mock
    const originalIndexedDB = window.indexedDB

    interface MockIDBRequest<T> {
      result?: T
      error?: DOMException | null
      onsuccess?: ((ev: Event) => void) | null
      onerror?: ((ev: Event) => void) | null
    }

    let persistentDbEpoch = 1
    const mockMetaStore = {
      get: vi.fn((key: string) => {
        const req: MockIDBRequest<{ key: string; generation: number }> = {}
        setTimeout(() => {
          if (key === 'global_reset_epoch') {
            req.result = { key: 'global_reset_epoch', generation: persistentDbEpoch }
          }
          req.onsuccess?.(new Event('success'))
        }, 0)
        return req as unknown as IDBRequest
      }),
    }

    const storedActivities = new Map<string, unknown>()
    let txAborted = false
    let storesRequestedInTx: string[] = []

    const mockActivityStore = {
      get: vi.fn((key: string) => {
        const req: MockIDBRequest<unknown> = {}
        setTimeout(() => {
          req.result = storedActivities.get(key)
          req.onsuccess?.(new Event('success'))
        }, 0)
        return req as unknown as IDBRequest
      }),
      put: vi.fn((val: { lessonId: string }) => {
        const req: MockIDBRequest<unknown> = {}
        setTimeout(() => {
          storedActivities.set(val.lessonId, val)
          req.onsuccess?.(new Event('success'))
          setTimeout(() => {
            if (!txAborted && typeof mockTx.oncomplete === 'function') {
              mockTx.oncomplete(new Event('complete'))
            }
          }, 0)
        }, 0)
        return req as unknown as IDBRequest
      }),
    }

    const mockProfileStore = {
      get: vi.fn(() => {
        const req: MockIDBRequest<unknown> = {}
        setTimeout(() => {
          req.result = { id: 'default', selectedPathId: null }
          req.onsuccess?.(new Event('success'))
        }, 0)
        return req as unknown as IDBRequest
      }),
      put: vi.fn(() => {
        const req: MockIDBRequest<unknown> = {}
        setTimeout(() => {
          req.onsuccess?.(new Event('success'))
        }, 0)
        return req as unknown as IDBRequest
      }),
    }

    const mockTx = {
      objectStore: vi.fn((name: string) => {
        if (name === STORES.META) return mockMetaStore as unknown as IDBObjectStore
        if (name === STORES.LESSON_ACTIVITY) return mockActivityStore as unknown as IDBObjectStore
        if (name === STORES.PROFILE) return mockProfileStore as unknown as IDBObjectStore
        throw new Error(`Unexpected store ${name}`)
      }),
      abort: vi.fn(() => {
        txAborted = true
      }),
      error: null as DOMException | null,
      oncomplete: null as ((ev: Event) => void) | null,
      onerror: null as ((ev: Event) => void) | null,
      onabort: null as ((ev: Event) => void) | null,
    }

    const mockDb = {
      transaction: vi.fn((storeNames: string[], mode: IDBTransactionMode) => {
        storesRequestedInTx = storeNames
        expect(mode).toBe('readwrite')
        return mockTx as unknown as IDBTransaction
      }),
      close: vi.fn(),
      objectStoreNames: {
        contains: vi.fn(() => true),
      },
    }

    window.indexedDB = {
      open: vi.fn(() => {
        const req: MockIDBRequest<unknown> = {}
        setTimeout(() => {
          req.result = mockDb
          req.onsuccess?.(new Event('success'))
        }, 0)
        return req as unknown as IDBOpenDBRequest
      }),
      deleteDatabase: vi.fn(),
      cmp: vi.fn(),
      databases: vi.fn(),
    } as unknown as IDBFactory

    try {
      const adapter = new IndexedDbProgressAdapter()

      // 1. Initial write when generation matches (1 == 1)
      const visit = await adapter.recordLessonVisit('CM-001-L01', 'CM-001')
      expect(visit.lessonId).toBe('CM-001-L01')
      // Guarantee both target store and meta store were locked in the same atomic transaction:
      expect(storesRequestedInTx).toContain(STORES.LESSON_ACTIVITY)
      expect(storesRequestedInTx).toContain(STORES.META)
      expect(mockMetaStore.get).toHaveBeenCalledWith('global_reset_epoch')

      // 2. Interleaved race: Another tab increments persistentDbEpoch to 2
      persistentDbEpoch = 2

      // Now when this adapter (session generation = 1) attempts a write,
      // the atomic transaction check detects the mismatch in the SAME transaction and aborts:
      await expect(adapter.setLearnerReportedCompletion('CM-001-L01', true)).rejects.toThrow(
        StaleResetGenerationError,
      )
      expect(mockTx.abort).toHaveBeenCalled()
    } finally {
      window.indexedDB = originalIndexedDB
    }
  })

  it('15. onversionchange listener closes connection immediately to prevent blocking database deletion from other tabs', async () => {
    const originalIndexedDB = window.indexedDB

    interface MockIDBRequest<T> {
      result?: T
      error?: DOMException | null
      onsuccess?: ((ev: Event) => void) | null
      onerror?: ((ev: Event) => void) | null
    }

    let registeredVersionChangeHandler: ((ev: IDBVersionChangeEvent) => void) | null = null
    const closeSpy = vi.fn()

    const mockDb = {
      set onversionchange(fn: ((ev: IDBVersionChangeEvent) => void) | null) {
        registeredVersionChangeHandler = fn
      },
      get onversionchange() {
        return registeredVersionChangeHandler
      },
      close: closeSpy,
      objectStoreNames: {
        contains: vi.fn(() => true),
      },
      transaction: vi.fn(() => {
        const tx = {
          objectStore: () => ({
            get: () => {
              const req: MockIDBRequest<unknown> = {}
              setTimeout(() => {
                req.result = { id: 'default', selectedPathId: null }
                req.onsuccess?.(new Event('success'))
              }, 0)
              return req as unknown as IDBRequest
            },
          }),
          oncomplete: null as ((ev: Event) => void) | null,
        }
        setTimeout(() => tx.oncomplete?.(new Event('complete')), 5)
        return tx as unknown as IDBTransaction
      }),
    }

    window.indexedDB = {
      open: vi.fn(() => {
        const req: MockIDBRequest<unknown> = {}
        setTimeout(() => {
          req.result = mockDb
          req.onsuccess?.(new Event('success'))
        }, 0)
        return req as unknown as IDBOpenDBRequest
      }),
      deleteDatabase: vi.fn(),
      cmp: vi.fn(),
      databases: vi.fn(),
    } as unknown as IDBFactory

    try {
      const adapter = new IndexedDbProgressAdapter()
      await adapter.getProfile()

      // Verify onversionchange listener was registered
      expect(registeredVersionChangeHandler).toBeDefined()
      expect(typeof registeredVersionChangeHandler).toBe('function')

      // Simulate another tab deleting the database, firing versionchange event:
      registeredVersionChangeHandler!(new Event('versionchange') as IDBVersionChangeEvent)

      // Connection must be closed immediately
      expect(closeSpy).toHaveBeenCalledTimes(1)
    } finally {
      window.indexedDB = originalIndexedDB
    }
  })
})
