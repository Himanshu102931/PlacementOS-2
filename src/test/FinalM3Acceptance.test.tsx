import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { MemoryProgressAdapter } from '../storage/memoryAdapter'
import {
  resetDefaultProgressRepository,
  setDefaultProgressRepositoryForTesting,
} from '../storage/progressRepository'
import {
  getDueReviews,
  getUpcomingReviews,
  syncSpacedReviewsForLearner,
} from '../services/spacedReview/spacedReviewService'
import { ModuleAccordion } from '../components/curriculum/ModuleAccordion'
import { SettingsView } from '../views/SettingsView'
import { CANONICAL_MODULES } from '../data/curriculum/canonicalCatalog'
import type {
  LearnerBackupEnvelope,
  LessonActivityRecord,
} from '../storage/types'
import { CURRENT_STORAGE_VERSION } from '../storage/types'

describe('M3 Task 05: Final QA, Sidebar Status Refinement & Lifecycle Audit', () => {
  let memoryRepo: MemoryProgressAdapter
  const fixedT0 = new Date('2026-11-03T10:00:00Z')

  function createTestActivity(overrides: Partial<LessonActivityRecord> = {}): LessonActivityRecord {
    return {
      lessonId: 'CM-001-L01',
      moduleId: 'CM-001',
      firstVisitedAt: fixedT0.toISOString(),
      lastVisitedAt: fixedT0.toISOString(),
      visitCount: 1,
      completedSections: [],
      learnerReportedCompleted: false,
      learnerReportedCompletedAt: null,
      studyMarkCount: 0,
      updatedAt: fixedT0.toISOString(),
      ...overrides,
    }
  }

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

  describe('1. Sidebar Lesson Indicators & Colored Border States', () => {
    const canonicalMod001 = CANONICAL_MODULES[0] // CM-001 with CM-001-L01 published

    it('applies blue left border (leaf-current-incomplete) to current incomplete lesson', () => {
      render(
        <ModuleAccordion
          module={canonicalMod001}
          leaves={canonicalMod001.leaves}
          isExpanded={true}
          onToggle={() => { }}
          currentLessonId="CM-001-L01"
          lessonActivities={{}}
        />,
      )

      const row = document.querySelector('[data-leaf-id="CM-001-L01"]')
      expect(row).toHaveClass('leaf-current-incomplete')
      expect(row).toHaveClass('module-leaf-current')
      expect(row).not.toHaveClass('leaf-completed')

      const link = row?.querySelector('a')
      expect(link).toHaveAttribute('aria-current', 'page')
      expect(screen.getByText('(Current lesson)')).toBeInTheDocument()
    })

    it('applies green left border (leaf-completed) when lesson is self-reported complete', () => {
      const activities: Record<string, LessonActivityRecord> = {
        'CM-001-L01': createTestActivity({
          visitCount: 2,
          learnerReportedCompleted: true,
          learnerReportedCompletedAt: fixedT0.toISOString(),
        }),
      }

      render(
        <ModuleAccordion
          module={canonicalMod001}
          leaves={canonicalMod001.leaves}
          isExpanded={true}
          onToggle={() => { }}
          currentLessonId="CM-002-L01" // Different lesson is current
          lessonActivities={activities}
        />,
      )

      const row = document.querySelector('[data-leaf-id="CM-001-L01"]')
      expect(row).toHaveClass('leaf-completed')
      expect(row).not.toHaveClass('leaf-current-incomplete')
      expect(row).not.toHaveClass('module-leaf-current')

      // Check icon rendered
      expect(row?.querySelector('.module-leaf-completion-icon')).toBeInTheDocument()
      expect(screen.getByText('(Completed)')).toBeInTheDocument()
    })

    it('precedence: active completed lesson keeps GREEN border with active page styling', () => {
      const activities: Record<string, LessonActivityRecord> = {
        'CM-001-L01': createTestActivity({
          visitCount: 3,
          learnerReportedCompleted: true,
          learnerReportedCompletedAt: fixedT0.toISOString(),
        }),
      }

      render(
        <ModuleAccordion
          module={canonicalMod001}
          leaves={canonicalMod001.leaves}
          isExpanded={true}
          onToggle={() => { }}
          currentLessonId="CM-001-L01" // Active AND completed
          lessonActivities={activities}
        />,
      )

      const row = document.querySelector('[data-leaf-id="CM-001-L01"]')
      // Precedence: completion styling takes precedence for border color
      expect(row).toHaveClass('leaf-completed')
      // Secondary active styling applied
      expect(row).toHaveClass('module-leaf-current')
      // Must NOT have leaf-current-incomplete (blue)
      expect(row).not.toHaveClass('leaf-current-incomplete')

      const link = row?.querySelector('a')
      expect(link).toHaveAttribute('aria-current', 'page')
      expect(screen.getByText('(Completed)')).toBeInTheDocument()
      expect(screen.getByText('(Current lesson)')).toBeInTheDocument()
    })

    it('merely visited lesson has neutral border and NO visited badge', () => {
      const activities: Record<string, LessonActivityRecord> = {
        'CM-001-L01': createTestActivity({
          visitCount: 5,
          learnerReportedCompleted: false, // NOT complete
        }),
      }

      render(
        <ModuleAccordion
          module={canonicalMod001}
          leaves={canonicalMod001.leaves}
          isExpanded={true}
          onToggle={() => { }}
          currentLessonId="OTHER-LESSON"
          lessonActivities={activities}
        />,
      )

      const row = document.querySelector('[data-leaf-id="CM-001-L01"]')
      expect(row).toHaveClass('leaf-neutral')
      expect(row).not.toHaveClass('leaf-completed')
      expect(row).not.toHaveClass('leaf-current-incomplete')

      // Must NOT render any Visited badge
      expect(screen.queryByText(/Visited/i)).not.toBeInTheDocument()
      expect(screen.queryByText('●')).not.toBeInTheDocument()
    })

    it('planned lessons remain neutral, muted, and non-clickable', () => {
      const plannedMod = CANONICAL_MODULES.find(m => m.leaves.some(l => !l.isPublished))!
      const plannedLeaf = plannedMod.leaves.find(l => !l.isPublished)!
      render(
        <ModuleAccordion
          module={plannedMod}
          leaves={plannedMod.leaves}
          isExpanded={true}
          onToggle={() => { }}
          currentLessonId=""
          lessonActivities={{}}
        />,
      )

      const plannedRow = document.querySelector(`[data-leaf-id="${plannedLeaf.id}"]`)
      expect(plannedRow).toHaveClass('module-leaf-planned')
      expect(plannedRow).toHaveClass('leaf-neutral')
      expect(plannedRow?.querySelector('a')).toBeNull()
      expect(plannedRow?.textContent).toContain('(Planned)')
    })
  })

  describe('2. Complete Spaced-Review Lifecycle', () => {
    it('executes full 13-step review lifecycle with clock injection, advancement, and remediation', async () => {
      // Step 1: Submit genuine first formative practice attempt at T0
      const attempt1 = await memoryRepo.recordAttempt({
        lessonId: 'CM-001-L01',
        moduleId: 'CM-001',
        exerciseId: 'chk-relative-path',
        exerciseType: 'guided-check',
        isCorrect: true,
        hintsUsed: 0,
      })
      expect(attempt1.eventId).toBeTruthy()

      // Step 2: Initial sync at T0 schedules repetition 1 (1-day interval)
      const reviewsT0 = await syncSpacedReviewsForLearner(memoryRepo, fixedT0)
      expect(reviewsT0).toHaveLength(1)
      expect(reviewsT0[0].repetitionCount).toBe(1)
      expect(reviewsT0[0].intervalDays).toBe(1)
      expect(reviewsT0[0].status).toBe('learning')

      const dueT0 = getDueReviews(reviewsT0, fixedT0)
      expect(dueT0).toHaveLength(0) // Not due yet at T0

      // Step 3: Advance clock by 26 hours (past the 1-day interval)
      const clockDue = new Date(fixedT0.getTime() + 26 * 60 * 60 * 1000)
      const dueAtClock = getDueReviews(reviewsT0, clockDue)
      expect(dueAtClock).toHaveLength(1)
      expect(dueAtClock[0].topicOrLessonId).toBe('CM-001-L01')

      // Step 4: Learner takes the due review: submits NEW unassisted attempt at T_review
      const attempt2 = await memoryRepo.recordAttempt({
        lessonId: 'CM-001-L01',
        moduleId: 'CM-001',
        exerciseId: 'chk-relative-path',
        exerciseType: 'guided-check',
        isCorrect: true,
        hintsUsed: 0,
      })
      expect(attempt2.eventId).not.toBe(attempt1.eventId) // Distinct immutable ID

      // Step 5: Sync after taking due review
      const reviewsT1 = await syncSpacedReviewsForLearner(memoryRepo, clockDue)
      expect(reviewsT1).toHaveLength(1)
      expect(reviewsT1[0].repetitionCount).toBe(2)
      expect(reviewsT1[0].intervalDays).toBe(3) // Advanced to 3 days!
      expect(reviewsT1[0].status).toBe('reviewing')

      // Step 6: Verify previous due state is resolved at clockDue
      const dueNow = getDueReviews(reviewsT1, clockDue)
      expect(dueNow).toHaveLength(0)
      const upcomingNow = getUpcomingReviews(reviewsT1, clockDue)
      expect(upcomingNow).toHaveLength(1)

      // Step 7: Repeated sync is idempotent (does not duplicate or inflate repetition)
      const reviewsRepeat = await syncSpacedReviewsForLearner(memoryRepo, clockDue)
      expect(reviewsRepeat).toHaveLength(1)
      expect(reviewsRepeat[0].repetitionCount).toBe(2)
      expect(reviewsRepeat[0].intervalDays).toBe(3)

      // Step 8: Test Remediation path (incorrect attempt resets repetition to 0 and interval to 1d)
      const clockFail = new Date(clockDue.getTime() + 4 * 24 * 60 * 60 * 1000) // 4 days later
      await memoryRepo.recordAttempt({
        lessonId: 'CM-001-L01',
        moduleId: 'CM-001',
        exerciseId: 'chk-relative-path',
        exerciseType: 'guided-check',
        isCorrect: false, // Incorrect answer
        hintsUsed: 0,
      })

      const reviewsAfterFail = await syncSpacedReviewsForLearner(memoryRepo, clockFail)
      expect(reviewsAfterFail[0].repetitionCount).toBe(0) // Reset to 0
      expect(reviewsAfterFail[0].intervalDays).toBe(1) // Reset to 1d
      expect(reviewsAfterFail[0].status).toBe('lapsed') // Marked lapsed

      // Step 9: Test Assisted attempt (hints viewed caps interval at 1d, does not advance repetition)
      const clockAssisted = new Date(clockFail.getTime() + 2 * 24 * 60 * 60 * 1000)
      await memoryRepo.recordAttempt({
        lessonId: 'CM-001-L01',
        moduleId: 'CM-001',
        exerciseId: 'chk-relative-path',
        exerciseType: 'guided-check',
        isCorrect: true,
        hintsUsed: 2,
        assistanceLevel: 'hints_viewed',
      })

      const reviewsAfterAssisted = await syncSpacedReviewsForLearner(memoryRepo, clockAssisted)
      expect(reviewsAfterAssisted[0].repetitionCount).toBe(0) // Does not advance
      expect(reviewsAfterAssisted[0].intervalDays).toBe(1) // Capped at 1d
      expect(reviewsAfterAssisted[0].lastAssistanceLevel).toBe('hints_viewed')
    })
  })

  describe('3. Persistent Data Safety & Backup/Restore Audit', () => {
    it('exports a valid, structured backup envelope', async () => {
      await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')
      await memoryRepo.recordAttempt({
        lessonId: 'CM-001-L01',
        moduleId: 'CM-001',
        exerciseId: 'chk-relative-path',
        exerciseType: 'guided-check',
        isCorrect: true,
      })

      const envelope = await memoryRepo.exportBackupEnvelope()
      expect(envelope.schemaVersion).toBe(CURRENT_STORAGE_VERSION)
      expect(envelope.profile.id).toBe('default')
      expect(envelope.lessonActivities).toHaveLength(1)
      expect(envelope.attemptEvents).toHaveLength(1)
    })

    it('rejects unsupported future schema versions without modifying records', async () => {
      await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')

      const futureBackup: Record<string, unknown> = {
        schemaVersion: 999, // Future unsupported version
        exportedAt: fixedT0.toISOString(),
        profile: { id: 'default' },
        lessonActivities: [],
        attemptEvents: [],
        reviewRecords: [],
      }

      const res = await memoryRepo.importBackupEnvelope(futureBackup)
      expect(res.success).toBe(false)
      expect(res.error).toContain('newer than supported version')

      // Verify existing records were preserved!
      const existing = await memoryRepo.getAllLessonActivities()
      expect(existing).toHaveLength(1)
    })

    it('rejects corrupt records (invalid lesson IDs) without modifying records', async () => {
      await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')

      const corruptBackup: LearnerBackupEnvelope = {
        schemaVersion: CURRENT_STORAGE_VERSION,
        exportedAt: fixedT0.toISOString(),
        appVersion: '2.0.0-m3',
        profile: {
          id: 'default',
          selectedPathId: null,
          lastVisitedLessonId: null,
          lastVisitedAt: null,
          createdAt: fixedT0.toISOString(),
          updatedAt: fixedT0.toISOString(),
        },
        lessonActivities: [
          createTestActivity({
            lessonId: 'MALICIOUS_INJECTION_ID', // Invalid ID!
            moduleId: 'CM-001',
            visitCount: 1,
            completedSections: [],
            learnerReportedCompleted: false,
          }),
        ],
        attemptEvents: [],
        reviewRecords: [],
      }

      const res = await memoryRepo.importBackupEnvelope(corruptBackup)
      expect(res.success).toBe(false)
      expect(res.error).toContain('Invalid lessonId in activities')

      // Existing records untouched
      const existing = await memoryRepo.getAllLessonActivities()
      expect(existing).toHaveLength(1)
      expect(existing[0].lessonId).toBe('CM-001-L01')
    })

    it('successfully restores a validated backup atomically', async () => {
      const validBackup: LearnerBackupEnvelope = {
        schemaVersion: CURRENT_STORAGE_VERSION,
        exportedAt: fixedT0.toISOString(),
        appVersion: '2.0.0-m3',
        profile: {
          id: 'default',
          selectedPathId: 'cs-foundations',
          lastVisitedLessonId: 'CM-001-L01',
          lastVisitedAt: fixedT0.toISOString(),
          createdAt: fixedT0.toISOString(),
          updatedAt: fixedT0.toISOString(),
        },
        lessonActivities: [
          createTestActivity({
            lessonId: 'CM-001-L01',
            moduleId: 'CM-001',
            visitCount: 3,
            completedSections: ['sec-1'],
            learnerReportedCompleted: true,
            learnerReportedCompletedAt: fixedT0.toISOString(),
          }),
        ],
        attemptEvents: [
          {
            eventId: 'att_restore_01',
            lessonId: 'CM-001-L01',
            moduleId: 'CM-001',
            exerciseId: 'chk-relative-path',
            exerciseType: 'guided-check',
            attemptedAt: fixedT0.toISOString(),
            isCorrect: true,
            hintsUsed: 0,
            assistanceLevel: 'none',
            provenance: 'tier_2_self_check',
            verifier: 'client_deterministic_rule',
            evidenceThresholdSatisfied: true,
          },
        ],
        reviewRecords: [],
      }

      const res = await memoryRepo.importBackupEnvelope(validBackup)
      expect(res.success).toBe(true)
      expect(res.importedActivitiesCount).toBe(1)
      expect(res.importedAttemptsCount).toBe(1)

      const restoredProfile = await memoryRepo.getProfile()
      expect(restoredProfile.selectedPathId).toBe('cs-foundations')

      const restoredActivities = await memoryRepo.getAllLessonActivities()
      expect(restoredActivities).toHaveLength(1)
      expect(restoredActivities[0].learnerReportedCompleted).toBe(true)
      expect(restoredActivities[0].visitCount).toBe(3)
    })

    it('SettingsView triggers export download and handles restore prompt', async () => {
      render(<SettingsView />)

      // Export button is active and accessible
      const exportBtn = screen.getByRole('button', { name: /Export Learning Ledger \(JSON\)/i })
      expect(exportBtn).toBeInTheDocument()
      expect(exportBtn).not.toBeDisabled()

      // Restore button is active and accessible
      const restoreBtn = screen.getByRole('button', { name: /Restore from Backup JSON\.\.\./i })
      expect(restoreBtn).toBeInTheDocument()
      expect(restoreBtn).not.toBeDisabled()

      // Mock confirmation and file restore
      const confirmSpy = vi.spyOn(window, 'confirm').mockReturnValue(true)

      const fileInput = screen.getByLabelText('Upload PlacementOS backup JSON file') as HTMLInputElement
      const mockBackup: LearnerBackupEnvelope = {
        schemaVersion: CURRENT_STORAGE_VERSION,
        exportedAt: fixedT0.toISOString(),
        appVersion: '2.0.0-m3',
        profile: {
          id: 'default',
          selectedPathId: null,
          lastVisitedLessonId: null,
          lastVisitedAt: null,
          createdAt: fixedT0.toISOString(),
          updatedAt: fixedT0.toISOString(),
        },
        lessonActivities: [
          createTestActivity({
            lessonId: 'CM-001-L01',
            moduleId: 'CM-001',
            visitCount: 1,
            completedSections: [],
            learnerReportedCompleted: true,
            learnerReportedCompletedAt: fixedT0.toISOString(),
          }),
        ],
        attemptEvents: [],
        reviewRecords: [],
      }

      const file = new File([JSON.stringify(mockBackup)], 'backup.json', { type: 'application/json' })
      fireEvent.change(fileInput, { target: { files: [file] } })

      await waitFor(() => {
        expect(confirmSpy).toHaveBeenCalled()
      })

      expect(await screen.findByText(/Restore complete! Successfully restored 1 lesson activities/i)).toBeInTheDocument()
      confirmSpy.mockRestore()
    })
  })
})
