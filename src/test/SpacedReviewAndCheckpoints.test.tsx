import { render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { MemoryProgressAdapter } from '../storage/memoryAdapter'
import {
  resetDefaultProgressRepository,
  setDefaultProgressRepositoryForTesting,
} from '../storage/progressRepository'
import {
  calculateNextSpacedReview,
  CONSERVATIVE_INTERVALS_DAYS,
  getDueReviews,
  getUpcomingReviews,
  syncSpacedReviewsForLearner,
} from '../services/spacedReview/spacedReviewService'
import {
  evaluateModuleCheckpoint,
  evaluateTopicCheck,
  getActiveCurriculumCheckpoints,
} from '../services/assessment/checkpointService'
import { ProgressView } from '../views/ProgressView'
import { getExerciseDisplayTitle } from '../data/lessons'
import type { AttemptEventRecord, SpacedReviewRecord } from '../storage/types'

describe('M3 Task 04: Spaced Revision & Assessment Checkpoint Foundation', () => {
  const fixedBaseTime = new Date('2026-11-03T10:00:00Z')

  function createTestAttempt(overrides: Partial<AttemptEventRecord> = {}): AttemptEventRecord {
    return {
      eventId: 'att_test',
      lessonId: 'CM-001-L01',
      moduleId: 'CM-001',
      exerciseId: 'chk-relative-path',
      exerciseType: 'guided-check',
      isCorrect: true,
      hintsUsed: 0,
      assistanceLevel: 'none',
      provenance: 'tier_2_self_check',
      verifier: 'client_deterministic_rule',
      evidenceThresholdSatisfied: true,
      attemptedAt: fixedBaseTime.toISOString(),
      ...overrides,
    }
  }

  describe('1. Deterministic Spaced Review Scheduling (Pure Service)', () => {
    it('verifies conservative interval constants match research contract [1, 3, 7, 14, 30]', () => {
      expect(CONSERVATIVE_INTERVALS_DAYS).toEqual([1, 3, 7, 14, 30])
    })

    it('schedules 1-day interval on first correct unassisted attempt', () => {
      const attempt = createTestAttempt({
        eventId: 'att_01',
        attemptedAt: fixedBaseTime.toISOString(),
      })

      const review = calculateNextSpacedReview({
        attempt,
        existingRecord: null,
        now: fixedBaseTime,
      })

      expect(review.topicOrLessonId).toBe('CM-001-L01')
      expect(review.repetitionCount).toBe(1)
      expect(review.intervalDays).toBe(1)
      expect(review.status).toBe('learning')
      expect(review.schedulingPolicy).toBe('placementos-conservative-v1')
      expect(new Date(review.nextReviewDueAt!).getTime()).toBe(
        fixedBaseTime.getTime() + 1 * 24 * 60 * 60 * 1000,
      )
    })

    it('progressively advances intervals on consecutive unassisted recalls: 1d -> 3d -> 7d -> 14d -> 30d', () => {
      let currentReview: SpacedReviewRecord | null = null
      let currentTime = new Date(fixedBaseTime)

      const expectedIntervals = [1, 3, 7, 14, 30]

      for (let i = 0; i < expectedIntervals.length; i++) {
        const attempt = createTestAttempt({
          eventId: `att_step_${i}`,
          attemptedAt: currentTime.toISOString(),
        })

        currentReview = calculateNextSpacedReview({
          attempt,
          existingRecord: currentReview,
          now: currentTime,
        })

        expect(currentReview.repetitionCount).toBe(i + 1)
        expect(currentReview.intervalDays).toBe(expectedIntervals[i])

        if (i === 0) {
          expect(currentReview.status).toBe('learning')
        } else if (i < 4) {
          expect(currentReview.status).toBe('reviewing')
        } else {
          // 5th repetition achieves 'retained'
          expect(currentReview.status).toBe('retained')
        }

        // Advance time for next check
        currentTime = new Date(currentTime.getTime() + expectedIntervals[i] * 24 * 60 * 60 * 1000)
      }
    })

    it('partitions due and upcoming reviews correctly based on wall-clock time', () => {
      const pastDueRecord: SpacedReviewRecord = {
        recordId: 'rev_01',
        topicOrLessonId: 'CM-001-L01',
        status: 'learning',
        intervalDays: 1,
        repetitionCount: 1,
        easeFactor: 2.5,
        lastReviewedAt: fixedBaseTime.toISOString(),
        nextReviewDueAt: new Date(fixedBaseTime.getTime() - 3600000).toISOString(), // 1 hour ago
      }

      const futureRecord: SpacedReviewRecord = {
        recordId: 'rev_02',
        topicOrLessonId: 'CM-001-L02',
        status: 'learning',
        intervalDays: 3,
        repetitionCount: 2,
        easeFactor: 2.5,
        lastReviewedAt: fixedBaseTime.toISOString(),
        nextReviewDueAt: new Date(fixedBaseTime.getTime() + 86400000).toISOString(), // Tomorrow
      }

      const due = getDueReviews([pastDueRecord, futureRecord], fixedBaseTime)
      const upcoming = getUpcomingReviews([pastDueRecord, futureRecord], fixedBaseTime)

      expect(due).toEqual([pastDueRecord])
      expect(upcoming).toEqual([futureRecord])
    })

    it('resets repetition count to 0 and interval to 1d on incorrect attempt (remediation path)', () => {
      // First achieve 3 successful repetitions
      const baseReview: SpacedReviewRecord = {
        recordId: 'rev_CM-001-L01',
        topicOrLessonId: 'CM-001-L01',
        status: 'reviewing',
        intervalDays: 7,
        repetitionCount: 3,
        easeFactor: 2.5,
        lastReviewedAt: fixedBaseTime.toISOString(),
        nextReviewDueAt: fixedBaseTime.toISOString(),
        lastAssistanceLevel: 'none',
      }

      const failedAttempt = createTestAttempt({
        eventId: 'att_fail',
        isCorrect: false,
        attemptedAt: fixedBaseTime.toISOString(),
      })

      const nextReview = calculateNextSpacedReview({
        attempt: failedAttempt,
        existingRecord: baseReview,
        now: fixedBaseTime,
      })

      expect(nextReview.repetitionCount).toBe(0)
      expect(nextReview.intervalDays).toBe(1)
      expect(nextReview.status).toBe('lapsed')
      expect(new Date(nextReview.nextReviewDueAt!).getTime()).toBe(
        fixedBaseTime.getTime() + 1 * 24 * 60 * 60 * 1000,
      )
    })

    it('caps interval at 1d and does NOT advance repetition level when hints are used (Tier 3 Assisted)', () => {
      const priorReview: SpacedReviewRecord = {
        recordId: 'rev_CM-001-L01',
        topicOrLessonId: 'CM-001-L01',
        status: 'learning',
        intervalDays: 1,
        repetitionCount: 1,
        easeFactor: 2.5,
        lastReviewedAt: fixedBaseTime.toISOString(),
        nextReviewDueAt: fixedBaseTime.toISOString(),
        lastAssistanceLevel: 'none',
      }

      const assistedAttempt = createTestAttempt({
        eventId: 'att_assisted',
        hintsUsed: 2,
        assistanceLevel: 'hints_viewed',
        provenance: 'tier_3_assisted',
        attemptedAt: fixedBaseTime.toISOString(),
      })

      const nextReview = calculateNextSpacedReview({
        attempt: assistedAttempt,
        existingRecord: priorReview,
        now: fixedBaseTime,
      })

      // Repetition count should stay at 1 (not advanced)
      expect(nextReview.repetitionCount).toBe(1)
      expect(nextReview.intervalDays).toBe(1)
      expect(nextReview.status).toBe('learning')
      expect(nextReview.lastAssistanceLevel).toBe('hints_viewed')
    })
  })

  describe('2. Checkpoint Architecture & Content Availability Gates', () => {
    it('evaluates topic check accurately based on attempted and passed status', () => {
      // No attempts -> available
      const emptyGate = evaluateTopicCheck('CM-001-L01', [])
      expect(emptyGate.status).toBe('available')
      expect(emptyGate.route).toBe('#/lesson/CM-001-L01')

      // Failed attempt -> in_progress (remediation)
      const failedAttempt = createTestAttempt({
        eventId: 'att_f1',
        isCorrect: false,
      })
      const inProgressGate = evaluateTopicCheck('CM-001-L01', [failedAttempt])
      expect(inProgressGate.status).toBe('in_progress')

      // Passed attempt -> passed
      const passedAttempt = createTestAttempt({
        eventId: 'att_p1',
        isCorrect: true,
      })
      const passedGate = evaluateTopicCheck('CM-001-L01', [passedAttempt])
      expect(passedGate.status).toBe('passed')
    })

    it('module checkpoint CM-001 strictly enforces formative topic prerequisites and never auto-passes', () => {
      // 0 of 3 formative checks completed
      const gateEmpty = evaluateModuleCheckpoint('CM-001', [])
      expect(gateEmpty.status).toBe('blocked_prerequisites')
      expect(gateEmpty.tier).toBe('module_checkpoint')
      expect(gateEmpty.targetEntityId).toBe('CM-001')
      expect(gateEmpty.requiredCount).toBe(3)
      expect(gateEmpty.satisfiedCount).toBe(0)
      expect(gateEmpty.summary).toContain('Complete all 3 formative topic checks before attempting the module synthesis assessment')

      // All 3 formative checks completed: still does NOT auto-pass; requires dedicated authored assessment
      const allPassedAttempts = [
        createTestAttempt({ eventId: 'att_1', lessonId: 'CM-001-L01', isCorrect: true }),
        createTestAttempt({ eventId: 'att_2', lessonId: 'CM-001-L02', isCorrect: true }),
        createTestAttempt({ eventId: 'att_3', lessonId: 'CM-001-L03', isCorrect: true }),
      ]
      const gateAllDone = evaluateModuleCheckpoint('CM-001', allPassedAttempts)
      expect(gateAllDone.status).toBe('unavailable_pending_content')
      expect(gateAllDone.summary).toContain('Comprehensive module synthesis examination requires a dedicated authored assessment')
      expect(gateAllDone.summary).toContain('does not automatically award module mastery')
    })

    it('returns structured active checkpoints hierarchy without fabricated tests', () => {
      const activeGates = getActiveCurriculumCheckpoints([])
      expect(activeGates).toHaveLength(6)

      const [l01Gate, l02Gate, l03Gate, moduleGate, cumulGate, capstoneGate] = activeGates
      expect(l01Gate.tier).toBe('topic_check')
      expect(l01Gate.status).toBe('available')
      expect(l02Gate.tier).toBe('topic_check')
      expect(l02Gate.status).toBe('available')
      expect(l03Gate.tier).toBe('topic_check')
      expect(l03Gate.status).toBe('available')

      expect(moduleGate.tier).toBe('module_checkpoint')
      expect(moduleGate.status).toBe('blocked_prerequisites')

      expect(cumulGate.tier).toBe('cumulative_review')
      expect(cumulGate.status).toBe('unavailable_pending_content')

      expect(capstoneGate.tier).toBe('placement_readiness')
      expect(capstoneGate.status).toBe('future_milestone')
    })
  })

  describe('3. Integration with Local Storage Repository and ProgressView', () => {
    let memoryRepo: MemoryProgressAdapter

    beforeEach(() => {
      localStorage.clear()
      memoryRepo = new MemoryProgressAdapter()
      setDefaultProgressRepositoryForTesting(memoryRepo)
    })

    afterEach(async () => {
      localStorage.clear()
      if (memoryRepo) {
        await memoryRepo.clearAllLearnerData()
      }
      resetDefaultProgressRepository()
    })

    it('derives reviews only from real practice attempts, not reading visits alone', async () => {
      // 1. Visit only
      await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')
      const initialReviews = await syncSpacedReviewsForLearner(memoryRepo)
      expect(initialReviews).toHaveLength(0)

      // 2. Practice attempt submitted
      await memoryRepo.recordAttempt({
        lessonId: 'CM-001-L01',
        moduleId: 'CM-001',
        exerciseId: 'chk-relative-path',
        exerciseType: 'guided-check',
        isCorrect: true,
        hintsUsed: 0,
      })

      const syncedReviews = await syncSpacedReviewsForLearner(memoryRepo)
      expect(syncedReviews).toHaveLength(1)
      expect(syncedReviews[0].topicOrLessonId).toBe('CM-001-L01')
      expect(syncedReviews[0].repetitionCount).toBe(1)
    })

    it('renders Spaced Revision & Assessment Gates section in ProgressView with honest empty state', async () => {
      render(<ProgressView />)

      // Section title
      expect(await screen.findByText('Spaced Revision & Assessment Gates')).toBeInTheDocument()

      // Empty state explanation
      expect(
        screen.getByText(/No spaced retrieval reviews scheduled yet/i),
      ).toBeInTheDocument()

      // Checkpoint gates rendered honestly
      expect(screen.getByText('Assessment Checkpoint Hierarchy')).toBeInTheDocument()
      expect(screen.getByText('Topic Check: Files, Folders, and Project Organization')).toBeInTheDocument()
      expect(screen.getByText('Module Checkpoint: File and device literacy')).toBeInTheDocument()
      expect(screen.getAllByText('Waiting for Content').length).toBeGreaterThan(0)
      expect(screen.getByText('Future Milestone')).toBeInTheDocument()
    })

    it('displays scheduled review and human-readable exercise titles when practice attempts exist', async () => {
      await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')
      await memoryRepo.recordAttempt({
        lessonId: 'CM-001-L01',
        moduleId: 'CM-001',
        exerciseId: 'chk-relative-path',
        exerciseType: 'guided-check',
        isCorrect: true,
        hintsUsed: 0,
      })

      render(<ProgressView />)

      // Spaced review section header
      expect(await screen.findByText('Spaced Revision & Assessment Gates')).toBeInTheDocument()

      // Exercise display title (Issue C verification)
      expect(getExerciseDisplayTitle('CM-001-L01', 'chk-relative-path')).toBe(
        'Guided Understanding Check: Navigating Between Folders',
      )
      expect(
        await screen.findByText(/Files, Folders, and Project Organization • Guided Understanding Check: Navigating Between Folders/i),
      ).toBeInTheDocument()

      // Scheduled spaced review box visible
      expect(screen.getByText(/Scheduled Spaced Reviews \(1\)/i)).toBeInTheDocument()
    })
  })
})
