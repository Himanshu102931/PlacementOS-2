import { describe, expect, it } from 'vitest'
import {
  createProgressRepository,
  CURRENT_STORAGE_VERSION,
  deriveHonestProvenance,
  generateEventId,
  isIndexedDbAvailable,
  isValidLessonId,
  isValidModuleId,
  isValidPathId,
  normalizeAttemptInput,
  validateBackupEnvelope,
  type CreateAttemptEventInput,
  type SpacedReviewRecord,
} from '../storage'

describe('M3 Task 01: Local Progress Storage Foundation', () => {
  it('1. validates stable curriculum IDs, lesson IDs, and learning path identifiers', () => {
    // Valid module IDs
    expect(isValidModuleId('CM-001')).toBe(true)
    expect(isValidModuleId('CM-127')).toBe(true)
    expect(isValidModuleId('CG-01')).toBe(true)
    expect(isValidModuleId('CG-30')).toBe(true)
    expect(isValidModuleId('INVALID-1')).toBe(false)
    expect(isValidModuleId('')).toBe(false)
    expect(isValidModuleId(null)).toBe(false)

    // Valid lesson IDs
    expect(isValidLessonId('CM-001-L01')).toBe(true)
    expect(isValidLessonId('cm-001-l01')).toBe(true)
    expect(isValidLessonId('CM-127-L05')).toBe(true)
    expect(isValidLessonId('CG-01-S01')).toBe(true)
    expect(isValidLessonId('CG-30-S35')).toBe(true)
    expect(isValidLessonId('CM-001')).toBe(false)
    expect(isValidLessonId('random-id')).toBe(false)

    // Valid path IDs
    expect(isValidPathId('cs-foundations')).toBe(true)
    expect(isValidPathId('frontend')).toBe(true)
    expect(isValidPathId('backend')).toBe(true)
    expect(isValidPathId('fullstack')).toBe(true)
    expect(isValidPathId('data-analyst')).toBe(true)
    expect(isValidPathId('applied-ml')).toBe(true)
    expect(isValidPathId(null)).toBe(true) // voluntary path choice can be null
    expect(isValidPathId('artificial-path')).toBe(false)
  })

  it('2. initializes default anonymous profile with zero PII and allows voluntary path selection', async () => {
    const repo = createProgressRepository('memory')

    const initialProfile = await repo.getProfile()
    expect(initialProfile.id).toBe('default')
    expect(initialProfile.selectedPathId).toBeNull()
    expect(initialProfile.lastVisitedLessonId).toBeNull()
    expect(initialProfile.lastVisitedAt).toBeNull()
    expect(initialProfile.createdAt).toBeDefined()

    // Learner voluntarily selects Computer Science Foundations
    const updated = await repo.updateSelectedPath('cs-foundations')
    expect(updated.selectedPathId).toBe('cs-foundations')

    const refetched = await repo.getProfile()
    expect(refetched.selectedPathId).toBe('cs-foundations')

    // Learner can clear path selection without penalty
    const cleared = await repo.updateSelectedPath(null)
    expect(cleared.selectedPathId).toBeNull()
  })

  it('3. records lesson visits and reading activity without falsely claiming mastery', async () => {
    const repo = createProgressRepository('memory')

    // Visit canonical published lesson
    const activity1 = await repo.recordLessonVisit('CM-001-L01', 'CM-001')
    expect(activity1.lessonId).toBe('CM-001-L01')
    expect(activity1.moduleId).toBe('CM-001')
    expect(activity1.visitCount).toBe(1)
    expect(activity1.learnerReportedCompleted).toBe(false)
    expect(activity1.completedSections).toEqual([])

    // Profile lastVisited info is kept up-to-date
    const profile = await repo.getProfile()
    expect(profile.lastVisitedLessonId).toBe('CM-001-L01')
    expect(profile.lastVisitedAt).toBe(activity1.lastVisitedAt)

    // Second visit increments counter
    const activity2 = await repo.recordLessonVisit('CM-001-L01', 'CM-001')
    expect(activity2.visitCount).toBe(2)

    // Learner reads through sections
    await repo.recordSectionRead('CM-001-L01', 'sec-overview')
    await repo.recordSectionRead('CM-001-L01', 'sec-why')
    const withSections = await repo.getLessonActivity('CM-001-L01')
    expect(withSections?.completedSections).toEqual(['sec-overview', 'sec-why'])

    // INVARIANT CHECK: Reading 100 times does NOT set learnerReportedCompleted or verified mastery
    expect(withSections?.learnerReportedCompleted).toBe(false)
  })

  it('4. distinguishes voluntary learner-reported completion from verified competency', async () => {
    const repo = createProgressRepository('memory')

    await repo.recordLessonVisit('CM-001-L01', 'CM-001')

    // Learner clicks self-reported completion checkbox/button
    const reported = await repo.setLearnerReportedCompletion('CM-001-L01', true)
    expect(reported.learnerReportedCompleted).toBe(true)
    expect(reported.learnerReportedCompletedAt).toBeDefined()

    // Activity refetch confirms self-reported state
    const activity = await repo.getLessonActivity('CM-001-L01')
    expect(activity?.learnerReportedCompleted).toBe(true)

    // Can be un-checked if desired
    const uncompleted = await repo.setLearnerReportedCompletion('CM-001-L01', false)
    expect(uncompleted.learnerReportedCompleted).toBe(false)
    expect(uncompleted.learnerReportedCompletedAt).toBeNull()
  })

  it('5. enforces strict pedagogical provenance rules on practice attempts', () => {
    // Rule A: Using hints permanently downgrades evidence to Tier 3 Assisted, even if correct
    const guidedWithHints = deriveHonestProvenance('guided-check', 'hints_viewed', 1, true)
    expect(guidedWithHints).toBe('tier_3_assisted')

    // Rule B: Guided check without hints is Tier 2 Self-Check, NEVER Tier 4 Independent
    const guidedNoHints = deriveHonestProvenance('guided-check', 'none', 0, true)
    expect(guidedNoHints).toBe('tier_2_self_check')

    // Rule C: Independent practice with hints viewed is downgraded to Tier 3 Assisted
    const independentWithHints = deriveHonestProvenance('independent-practice', 'hints_viewed', 2, true)
    expect(independentWithHints).toBe('tier_3_assisted')

    // Rule D: Independent practice solved in browser defaults to Tier 2 Self-Check
    const independentClean = deriveHonestProvenance('independent-practice', 'none', 0, true)
    expect(independentClean).toBe('tier_2_self_check')

    // Rule D2: Tier 4 requires an authorized external verifier ('evaluator' or 'peer_reviewed')
    const independentEvaluated = deriveHonestProvenance(
      'independent-practice',
      'none',
      0,
      true,
      'tier_4_independent',
      'evaluator',
    )
    expect(independentEvaluated).toBe('tier_4_independent')

    // Rule E: Independent practice with incorrect answer is not Tier 4
    const independentFailed = deriveHonestProvenance('independent-practice', 'none', 0, false)
    expect(independentFailed).toBe('tier_2_self_check')
  })

  it('6. normalizes attempt inputs and prevents fraudulent promotion to Tier 4', () => {
    // Attempt trying to claim tier_4_independent while using hints
    const fraudulentAttempt: CreateAttemptEventInput = {
      lessonId: 'CM-001-L01',
      moduleId: 'CM-001',
      exerciseId: 'practice-01',
      exerciseType: 'independent-practice',
      isCorrect: true,
      hintsUsed: 3,
      assistanceLevel: 'hints_viewed',
      provenance: 'tier_4_independent', // fraudulent attempt
      evidenceThresholdSatisfied: true,
    }

    const normalized = normalizeAttemptInput(fraudulentAttempt)
    // Validator overrides and enforces Tier 3 Assisted
    expect(normalized.provenance).toBe('tier_3_assisted')
    expect(normalized.evidenceThresholdSatisfied).toBe(false)
    expect(normalized.hintsUsed).toBe(3)
    expect(normalized.eventId).toMatch(/^evt_/)
    expect(normalized.attemptedAt).toBeDefined()
  })

  it('7. appends immutable attempt events to repository and retrieves them per lesson', async () => {
    const repo = createProgressRepository('memory')

    const attempt1 = await repo.recordAttempt({
      lessonId: 'CM-001-L01',
      moduleId: 'CM-001',
      exerciseId: 'guided-check-01',
      exerciseType: 'guided-check',
      isCorrect: false,
      hintsUsed: 0,
      assistanceLevel: 'none',
      selectedOptionId: 'opt-b',
    })

    const attempt2 = await repo.recordAttempt({
      lessonId: 'CM-001-L01',
      moduleId: 'CM-001',
      exerciseId: 'guided-check-01',
      exerciseType: 'guided-check',
      isCorrect: true,
      hintsUsed: 1,
      assistanceLevel: 'hints_viewed',
      selectedOptionId: 'opt-c',
    })

    expect(attempt1.eventId).not.toBe(attempt2.eventId)
    expect(attempt1.isCorrect).toBe(false)
    expect(attempt2.isCorrect).toBe(true)
    expect(attempt2.provenance).toBe('tier_3_assisted')

    const lessonAttempts = await repo.getAttemptsForLesson('CM-001-L01')
    expect(lessonAttempts).toHaveLength(2)

    const allAttempts = await repo.getAllAttempts()
    expect(allAttempts).toHaveLength(2)
  })

  it('8. supports spaced-review records without prematurely generating notifications', async () => {
    const repo = createProgressRepository('memory')

    const reviewRecord: SpacedReviewRecord = {
      recordId: 'rev_cm001_l01',
      topicOrLessonId: 'CM-001-L01',
      competencyId: 'DIG-01',
      repetitionCount: 1,
      intervalDays: 1,
      easeFactor: 2.5,
      lastReviewedAt: new Date().toISOString(),
      nextReviewDueAt: null, // Zero premature notifications before real assessment history exists
      status: 'learning',
    }

    await repo.saveReviewRecord(reviewRecord)
    const records = await repo.getReviewRecords()
    expect(records).toHaveLength(1)
    expect(records[0].recordId).toBe('rev_cm001_l01')
    expect(records[0].status).toBe('learning')
    expect(records[0].nextReviewDueAt).toBeNull()
  })

  it('9. exports a versioned backup envelope and validates envelope integrity', async () => {
    const repo = createProgressRepository('memory')

    await repo.updateSelectedPath('cs-foundations')
    await repo.recordLessonVisit('CM-001-L01', 'CM-001')
    await repo.recordAttempt({
      lessonId: 'CM-001-L01',
      moduleId: 'CM-001',
      exerciseId: 'guided-check-01',
      exerciseType: 'guided-check',
      isCorrect: true,
      hintsUsed: 0,
    })

    const backup = await repo.exportBackupEnvelope()
    expect(backup.schemaVersion).toBe(CURRENT_STORAGE_VERSION)
    expect(backup.appVersion).toBe('2.0.0-m3')
    expect(backup.exportedAt).toBeDefined()
    expect(backup.profile.selectedPathId).toBe('cs-foundations')
    expect(backup.lessonActivities).toHaveLength(1)
    expect(backup.attemptEvents).toHaveLength(1)

    // Validation
    expect(validateBackupEnvelope(backup)).toBe(true)

    // Rejection of invalid envelopes
    expect(validateBackupEnvelope(null)).toBe(false)
    expect(validateBackupEnvelope({})).toBe(false)
    expect(validateBackupEnvelope({ schemaVersion: 999 })).toBe(false) // unsupported future version
    expect(validateBackupEnvelope({ ...backup, profile: { id: 'wrong' } })).toBe(false)
  })

  it('10. verifies fallback and graceful operation under unavailable storage', () => {
    // When indexedDB is unavailable (as in standard jsdom / node environment)
    const available = isIndexedDbAvailable()
    expect(typeof available).toBe('boolean')

    // createProgressRepository safely supplies memory adapter without crashing
    const repo = createProgressRepository()
    expect(repo).toBeDefined()
    expect(repo.getStorageDriverName()).toBe('memory')
    expect(repo.isStorageAvailable()).toBe(false)
  })

  it('11. safely supports clearing all learner data in destructive reset with clean re-initialization', async () => {
    const repo = createProgressRepository('memory')

    await repo.updateSelectedPath('frontend')
    await repo.recordLessonVisit('CM-001-L01', 'CM-001')
    await repo.recordAttempt({
      lessonId: 'CM-001-L01',
      moduleId: 'CM-001',
      exerciseId: 'guided-01',
      exerciseType: 'guided-check',
      isCorrect: true,
    })

    await repo.clearAllLearnerData()

    const clearedProfile = await repo.getProfile()
    expect(clearedProfile.selectedPathId).toBeNull()
    expect(clearedProfile.lastVisitedLessonId).toBeNull()

    const activities = await repo.getAllLessonActivities()
    expect(activities).toHaveLength(0)

    const attempts = await repo.getAllAttempts()
    expect(attempts).toHaveLength(0)
  })

  it('12. generates unique, collision-resistant event identifiers', () => {
    const ids = new Set<string>()
    for (let i = 0; i < 50; i++) {
      const id = generateEventId('evt')
      expect(id).toMatch(/^evt_/)
      expect(ids.has(id)).toBe(false)
      ids.add(id)
    }
  })
})
