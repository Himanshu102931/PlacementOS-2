import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { LessonReader } from '../components/lesson/LessonReader'
import { ContinueLearningCard } from '../components/home/ContinueLearningCard'
import { ProgressView } from '../views/ProgressView'
import { LESSON_CM001_L01 } from '../data/lessons/cm001L01'
import { ThemeProvider } from '../context/ThemeContext'
import { MemoryProgressAdapter } from '../storage/memoryAdapter'
import {
  resetDefaultProgressRepository,
  setDefaultProgressRepositoryForTesting,
} from '../storage/progressRepository'
import { validateAndSanitizeBackupEnvelope } from '../storage/validation'

describe('M4-A1 Task 02: Study Mark Counts, Unmark Dialog & Local Evidence Safety', () => {
  let memoryRepo: MemoryProgressAdapter

  beforeEach(() => {
    localStorage.clear()
    memoryRepo = new MemoryProgressAdapter()
    setDefaultProgressRepositoryForTesting(memoryRepo)
    window.location.hash = '#/lesson/CM-001-L01'
  })

  afterEach(async () => {
    localStorage.clear()
    if (memoryRepo) {
      await memoryRepo.clearAllLearnerData()
    }
    resetDefaultProgressRepository()
  })

  it('1. first transition from incomplete to complete increments studyMarkCount from 0 to 1', async () => {
    const record = await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')
    expect(record.visitCount).toBe(1)
    expect(record.studyMarkCount).toBe(0)
    expect(record.learnerReportedCompleted).toBe(false)

    const updated = await memoryRepo.setLearnerReportedCompletion('CM-001-L01', true)
    expect(updated.studyMarkCount).toBe(1)
    expect(updated.learnerReportedCompleted).toBe(true)
    expect(updated.learnerReportedCompletedAt).toBeTruthy()
  })

  it('2. merely reopening and visiting a lesson does not increase studyMarkCount', async () => {
    await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')
    await memoryRepo.setLearnerReportedCompletion('CM-001-L01', true)

    // Revisit multiple times
    await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')
    const v3 = await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')

    expect(v3.visitCount).toBe(3)
    expect(v3.studyMarkCount).toBe(1)
    expect(v3.learnerReportedCompleted).toBe(true)
  })

  it('3. rerendering or theme switching does not increment studyMarkCount', async () => {
    const { rerender } = render(
      <ThemeProvider>
        <LessonReader lesson={LESSON_CM001_L01} />
      </ThemeProvider>,
    )

    const toggleBtn = await screen.findByTestId('completion-toggle-btn')
    fireEvent.click(toggleBtn)

    await waitFor(async () => {
      const act = await memoryRepo.getLessonActivity('CM-001-L01')
      expect(act?.studyMarkCount).toBe(1)
      expect(act?.learnerReportedCompleted).toBe(true)
    })

    // Rerender component (simulating theme/preset change)
    rerender(
      <ThemeProvider>
        <LessonReader lesson={LESSON_CM001_L01} />
      </ThemeProvider>,
    )

    rerender(
      <ThemeProvider>
        <LessonReader lesson={LESSON_CM001_L01} />
      </ThemeProvider>,
    )

    const actAfter = await memoryRepo.getLessonActivity('CM-001-L01')
    expect(actAfter?.studyMarkCount).toBe(1)
  })

  it('4. clicking to unmark an already-completed lesson opens confirmation dialog with proper accessibility semantics', async () => {
    await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')
    await memoryRepo.setLearnerReportedCompletion('CM-001-L01', true)

    render(
      <ThemeProvider>
        <LessonReader lesson={LESSON_CM001_L01} />
      </ThemeProvider>,
    )

    const toggleBtn = await screen.findByTestId('completion-toggle-btn')
    expect(toggleBtn).toHaveAttribute('aria-pressed', 'true')

    // Click to unmark
    fireEvent.click(toggleBtn)

    const dialog = screen.getByRole('dialog', { name: /Unmark this lesson as studied\?/i })
    expect(dialog).toBeInTheDocument()
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(dialog).toHaveAttribute('aria-describedby', 'unmark-dialog-desc')
    expect(screen.getByText(/This will remove the current completion checkmark/i)).toBeInTheDocument()
  })

  it('5. canceling the confirmation dialog closes the dialog and preserves completion state without mutation', async () => {
    await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')
    await memoryRepo.setLearnerReportedCompletion('CM-001-L01', true)

    render(
      <ThemeProvider>
        <LessonReader lesson={LESSON_CM001_L01} />
      </ThemeProvider>,
    )

    const toggleBtn = await screen.findByTestId('completion-toggle-btn')
    fireEvent.click(toggleBtn)

    const cancelBtn = screen.getByTestId('cancel-unmark-btn')
    fireEvent.click(cancelBtn)

    // Dialog closed
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    // Button and DB state remain completed
    expect(toggleBtn).toHaveAttribute('aria-pressed', 'true')
    const act = await memoryRepo.getLessonActivity('CM-001-L01')
    expect(act?.learnerReportedCompleted).toBe(true)
    expect(act?.studyMarkCount).toBe(1)
  })

  it('6. pressing Escape closes confirmation dialog without mutating completion state', async () => {
    await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')
    await memoryRepo.setLearnerReportedCompletion('CM-001-L01', true)

    render(
      <ThemeProvider>
        <LessonReader lesson={LESSON_CM001_L01} />
      </ThemeProvider>,
    )

    const toggleBtn = await screen.findByTestId('completion-toggle-btn')
    fireEvent.click(toggleBtn)

    expect(screen.getByRole('dialog')).toBeInTheDocument()

    // Press Escape
    fireEvent.keyDown(window, { key: 'Escape', code: 'Escape' })

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(toggleBtn).toHaveAttribute('aria-pressed', 'true')
    const act = await memoryRepo.getLessonActivity('CM-001-L01')
    expect(act?.learnerReportedCompleted).toBe(true)
    expect(act?.studyMarkCount).toBe(1)
  })

  it('7. clicking dialog backdrop closes dialog without mutating completion state', async () => {
    await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')
    await memoryRepo.setLearnerReportedCompletion('CM-001-L01', true)

    render(
      <ThemeProvider>
        <LessonReader lesson={LESSON_CM001_L01} />
      </ThemeProvider>,
    )

    const toggleBtn = await screen.findByTestId('completion-toggle-btn')
    fireEvent.click(toggleBtn)

    const backdrop = screen.getByTestId('unmark-dialog-backdrop')
    fireEvent.click(backdrop)

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(toggleBtn).toHaveAttribute('aria-pressed', 'true')
    const act = await memoryRepo.getLessonActivity('CM-001-L01')
    expect(act?.learnerReportedCompleted).toBe(true)
  })

  it('8. manages initial focus to Cancel and traps focus between Cancel and Confirm buttons', async () => {
    await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')
    await memoryRepo.setLearnerReportedCompletion('CM-001-L01', true)

    render(
      <ThemeProvider>
        <LessonReader lesson={LESSON_CM001_L01} />
      </ThemeProvider>,
    )

    const toggleBtn = await screen.findByTestId('completion-toggle-btn')
    fireEvent.click(toggleBtn)

    const cancelBtn = screen.getByTestId('cancel-unmark-btn')
    const confirmBtn = screen.getByTestId('confirm-unmark-btn')
    const dialog = screen.getByRole('dialog')

    // Initial focus on safe action (Cancel)
    expect(document.activeElement).toBe(cancelBtn)

    // Tab forward to Confirm
    confirmBtn.focus()
    expect(document.activeElement).toBe(confirmBtn)

    // Tab forward from last button wraps to first
    fireEvent.keyDown(dialog, { key: 'Tab', shiftKey: false })
    expect(document.activeElement).toBe(cancelBtn)

    // Shift-Tab backward from first button wraps to last
    fireEvent.keyDown(dialog, { key: 'Tab', shiftKey: true })
    expect(document.activeElement).toBe(confirmBtn)
  })

  it('9. confirming unmark sets learnerReportedCompleted to false while preserving studyMarkCount', async () => {
    await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')
    await memoryRepo.setLearnerReportedCompletion('CM-001-L01', true)

    render(
      <ThemeProvider>
        <LessonReader lesson={LESSON_CM001_L01} />
      </ThemeProvider>,
    )

    const toggleBtn = await screen.findByTestId('completion-toggle-btn')
    fireEvent.click(toggleBtn)

    const confirmBtn = screen.getByTestId('confirm-unmark-btn')
    fireEvent.click(confirmBtn)

    await waitFor(async () => {
      expect(toggleBtn).toHaveAttribute('aria-pressed', 'false')
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })

    const act = await memoryRepo.getLessonActivity('CM-001-L01')
    expect(act?.learnerReportedCompleted).toBe(false)
    expect(act?.learnerReportedCompletedAt).toBeNull()
    expect(act?.studyMarkCount).toBe(1) // PRESERVED! Not decremented!
  })

  it('10. second transition from incomplete to complete increments studyMarkCount again (1 -> 2)', async () => {
    await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')
    // Mark 1
    await memoryRepo.setLearnerReportedCompletion('CM-001-L01', true)
    // Unmark
    await memoryRepo.setLearnerReportedCompletion('CM-001-L01', false)

    const interim = await memoryRepo.getLessonActivity('CM-001-L01')
    expect(interim?.studyMarkCount).toBe(1)
    expect(interim?.learnerReportedCompleted).toBe(false)

    // Mark 2
    const remark = await memoryRepo.setLearnerReportedCompletion('CM-001-L01', true)
    expect(remark.studyMarkCount).toBe(2)
    expect(remark.learnerReportedCompleted).toBe(true)
  })

  it('11. repeated submission while already complete cannot increase count (idempotence)', async () => {
    await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')
    const first = await memoryRepo.setLearnerReportedCompletion('CM-001-L01', true)
    expect(first.studyMarkCount).toBe(1)

    // Repeated call while already complete
    const second = await memoryRepo.setLearnerReportedCompletion('CM-001-L01', true)
    const third = await memoryRepo.setLearnerReportedCompletion('CM-001-L01', true)

    expect(second.studyMarkCount).toBe(1)
    expect(third.studyMarkCount).toBe(1)
  })

  it('12. concurrent calls do not cause accidental double increments', async () => {
    await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')

    // Fire 3 simultaneous completion calls from incomplete state
    const [r1, r2, r3] = await Promise.all([
      memoryRepo.setLearnerReportedCompletion('CM-001-L01', true),
      memoryRepo.setLearnerReportedCompletion('CM-001-L01', true),
      memoryRepo.setLearnerReportedCompletion('CM-001-L01', true),
    ])

    const finalAct = await memoryRepo.getLessonActivity('CM-001-L01')
    expect(finalAct?.studyMarkCount).toBe(1)
    expect(r1.studyMarkCount).toBe(1)
    expect(r2.studyMarkCount).toBe(1)
    expect(r3.studyMarkCount).toBe(1)
  })

  it('13. all counts remain linked to immutable canonical lesson IDs', async () => {
    await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')
    await memoryRepo.setLearnerReportedCompletion('CM-001-L01', true)

    const act = await memoryRepo.getLessonActivity('CM-001-L01')
    expect(act?.lessonId).toBe('CM-001-L01')
    expect(act?.moduleId).toBe('CM-001')
  })

  it('14. normalizes legacy completed and incomplete records without studyMarkCount', async () => {
    // Simulate legacy records directly in map without studyMarkCount field
    const legacyCompleted = {
      lessonId: 'CM-001-L01',
      moduleId: 'CM-001',
      firstVisitedAt: '2026-11-01T10:00:00Z',
      lastVisitedAt: '2026-11-01T12:00:00Z',
      visitCount: 5,
      completedSections: ['sec-intro'],
      learnerReportedCompleted: true,
      learnerReportedCompletedAt: '2026-11-01T12:00:00Z',
      studyMarkCount: undefined as unknown as number,
      updatedAt: '2026-11-01T12:00:00Z',
    }

    const legacyIncomplete = {
      lessonId: 'CM-002-L01',
      moduleId: 'CM-002',
      firstVisitedAt: '2026-11-01T10:00:00Z',
      lastVisitedAt: '2026-11-01T12:00:00Z',
      visitCount: 3,
      completedSections: [],
      learnerReportedCompleted: false,
      learnerReportedCompletedAt: null,
      studyMarkCount: undefined as unknown as number,
      updatedAt: '2026-11-01T12:00:00Z',
    }

    // Inject directly into adapter
    const internalRepo = memoryRepo as unknown as {
      lessonActivities: Map<string, unknown>
    }
    internalRepo.lessonActivities.set('CM-001-L01', legacyCompleted)
    internalRepo.lessonActivities.set('CM-002-L01', legacyIncomplete)

    const retrievedCompleted = await memoryRepo.getLessonActivity('CM-001-L01')
    const retrievedIncomplete = await memoryRepo.getLessonActivity('CM-002-L01')

    // Normalized on access
    expect(retrievedCompleted?.studyMarkCount).toBe(1)
    expect(retrievedIncomplete?.studyMarkCount).toBe(0)

    const all = await memoryRepo.getAllLessonActivities()
    expect(all.find((a) => a.lessonId === 'CM-001-L01')?.studyMarkCount).toBe(1)
    expect(all.find((a) => a.lessonId === 'CM-002-L01')?.studyMarkCount).toBe(0)
  })

  it('15. backup validation normalizes legacy backup envelopes missing studyMarkCount', () => {
    const legacyBackup = {
      schemaVersion: 1,
      exportedAt: '2026-11-01T10:00:00Z',
      appVersion: '2.0.0-m3',
      profile: {
        id: 'default' as const,
        selectedPathId: null,
        lastVisitedLessonId: 'CM-001-L01',
        lastVisitedAt: '2026-11-01T10:00:00Z',
        createdAt: '2026-11-01T10:00:00Z',
        updatedAt: '2026-11-01T10:00:00Z',
      },
      lessonActivities: [
        {
          lessonId: 'CM-001-L01',
          moduleId: 'CM-001',
          firstVisitedAt: '2026-11-01T10:00:00Z',
          lastVisitedAt: '2026-11-01T10:00:00Z',
          visitCount: 4,
          completedSections: [],
          learnerReportedCompleted: true,
          learnerReportedCompletedAt: '2026-11-01T10:00:00Z',
          updatedAt: '2026-11-01T10:00:00Z',
          // studyMarkCount is intentionally omitted!
        },
        {
          lessonId: 'CM-002-L01',
          moduleId: 'CM-002',
          firstVisitedAt: '2026-11-01T10:00:00Z',
          lastVisitedAt: '2026-11-01T10:00:00Z',
          visitCount: 2,
          completedSections: [],
          learnerReportedCompleted: false,
          learnerReportedCompletedAt: null,
          updatedAt: '2026-11-01T10:00:00Z',
        },
      ],
      attemptEvents: [],
      reviewRecords: [],
    }

    const result = validateAndSanitizeBackupEnvelope(legacyBackup)
    expect(result.valid).toBe(true)
    expect(result.envelope?.lessonActivities[0].studyMarkCount).toBe(1)
    expect(result.envelope?.lessonActivities[1].studyMarkCount).toBe(0)
  })

  it('16. ContinueLearningCard displays honest studyMarkCount labels (0, 1, and N)', async () => {
    // Case 0: Visited 3 times, never marked studied
    await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')
    await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')
    await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')

    const view0 = render(<ContinueLearningCard family="editorial" />)
    expect(await screen.findByText('Not yet marked as studied')).toBeInTheDocument()
    view0.unmount()

    // Case 1: Marked studied once
    await memoryRepo.setLearnerReportedCompletion('CM-001-L01', true)
    const view1 = render(<ContinueLearningCard family="editorial" />)
    expect(await screen.findByText('Studied 1 time (self-reported)')).toBeInTheDocument()
    view1.unmount()

    // Case 2+: Unmarked and remarked (studyMarkCount = 2)
    await memoryRepo.setLearnerReportedCompletion('CM-001-L01', false)
    await memoryRepo.setLearnerReportedCompletion('CM-001-L01', true)

    render(<ContinueLearningCard family="editorial" />)
    expect(await screen.findByText('Studied 2 times (self-reported)')).toBeInTheDocument()
  })

  it('17. ProgressView reports all 5 distinct activity and completion metrics', async () => {
    // 2 visits, 2 study marks on CM-001-L01, currently incomplete
    await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')
    await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')
    await memoryRepo.setLearnerReportedCompletion('CM-001-L01', true)
    await memoryRepo.setLearnerReportedCompletion('CM-001-L01', false)
    await memoryRepo.setLearnerReportedCompletion('CM-001-L01', true)
    await memoryRepo.setLearnerReportedCompletion('CM-001-L01', false)

    // Practice attempt
    await memoryRepo.recordAttempt({
      lessonId: 'CM-001-L01',
      moduleId: 'CM-001',
      exerciseId: 'chk-1',
      exerciseType: 'guided-check',
      isCorrect: true,
      hintsUsed: 0,
    })

    render(<ProgressView />)

    // 1. Unique published lessons visited
    expect(await screen.findByText('Published Lessons Visited')).toBeInTheDocument()
    // 2. Total recorded visits
    expect(screen.getByText('Total Recorded Visits')).toBeInTheDocument()
    // 3. Total self-reported study marks
    expect(screen.getByText('Total Self-Reported Study Marks')).toBeInTheDocument()
    // 4. Completions (Self-Reported)
    expect(screen.getByText('Completions (Self-Reported)')).toBeInTheDocument()
    // 5. Practice Checks Attempted
    expect(screen.getByText('Practice Checks Attempted')).toBeInTheDocument()

    // Verify actual metric values
    const statCards = document.querySelectorAll('.progress-stat-card')
    expect(statCards.length).toBe(5)

    // Unique lessons visited = 1
    expect(statCards[0].querySelector('.progress-stat-number')?.textContent).toBe('1')
    // Total recorded visits = 2
    expect(statCards[1].querySelector('.progress-stat-number')?.textContent).toBe('2')
    // Total study marks = 2
    expect(statCards[2].querySelector('.progress-stat-number')?.textContent).toBe('2')
    // Current completed = 0 (because unmarked)
    expect(statCards[3].querySelector('.progress-stat-number')?.textContent).toBe('0')
    // Practice checks = 1
    expect(statCards[4].querySelector('.progress-stat-number')?.textContent).toBe('1')
  })

  it('18. displays studyMarkCount alongside visitCount in LessonReader learner-completion-box', async () => {
    await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')
    await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')
    await memoryRepo.setLearnerReportedCompletion('CM-001-L01', true)

    render(
      <ThemeProvider>
        <LessonReader lesson={LESSON_CM001_L01} />
      </ThemeProvider>,
    )

    // Initial 2 visits + 1 visit recorded by LessonReader on mount = 3 visits
    const visitCountEl = await screen.findByTestId('lesson-visit-count')
    const studyCountEl = screen.getByTestId('lesson-study-mark-count')

    expect(visitCountEl).toHaveTextContent('Study visits: 3')
    expect(studyCountEl).toHaveTextContent('Studied: 1 time (self-reported)')
  })
})
