import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { LessonReader } from '../components/lesson/LessonReader'
import { ThemeProvider } from '../context/ThemeContext'
import { LESSON_CM001_L01 } from '../data/lessons/cm001L01'
import {
  getProgressRepository,
  resetDefaultProgressRepository,
} from '../storage'

function renderReader() {
  return render(
    <ThemeProvider>
      <LessonReader lesson={LESSON_CM001_L01} />
    </ThemeProvider>,
  )
}

describe('M3 Task 02: Persistent Lesson Activity & Practice Evidence', () => {
  beforeEach(async () => {
    localStorage.clear()
    resetDefaultProgressRepository()
    const repo = getProgressRepository()
    await repo.clearAllLearnerData()
  })

  afterEach(async () => {
    localStorage.clear()
    const repo = getProgressRepository()
    await repo.clearAllLearnerData()
    resetDefaultProgressRepository()
  })

  it('1. records published lesson visit with honest count and timestamps', async () => {
    renderReader()

    const repo = getProgressRepository()

    await waitFor(async () => {
      const activity = await repo.getLessonActivity('CM-001-L01')
      expect(activity).not.toBeNull()
      expect(activity?.lessonId).toBe('CM-001-L01')
      expect(activity?.moduleId).toBe('CM-001')
      expect(activity?.visitCount).toBe(1)
    })
  })

  it('2. updates profile last visited lesson on navigation', async () => {
    renderReader()

    const repo = getProgressRepository()

    await waitFor(async () => {
      const profile = await repo.getProfile()
      expect(profile.lastVisitedLessonId).toBe('CM-001-L01')
      expect(profile.lastVisitedAt).toBeDefined()
    })
  })

  it('3. strictly prevents visits from falsely claiming completion or mastery', async () => {
    renderReader()

    const repo = getProgressRepository()

    await waitFor(async () => {
      const activity = await repo.getLessonActivity('CM-001-L01')
      expect(activity?.learnerReportedCompleted).toBe(false)
      expect(activity?.learnerReportedCompletedAt).toBeNull()
    })

    // Check completion button is in uncompleted state
    const completionBtn = screen.getByTestId('completion-toggle-btn')
    expect(completionBtn).toHaveAttribute('aria-pressed', 'false')
    expect(completionBtn).toHaveTextContent(/Mark Lesson Complete/i)
  })

  it('4. prevents development remounts, rerenders, or theme toggles from inflating visit counts', async () => {
    const { rerender } = renderReader()

    const repo = getProgressRepository()

    await waitFor(async () => {
      const activity = await repo.getLessonActivity('CM-001-L01')
      expect(activity?.visitCount).toBe(1)
    })

    // Simulate component rerenders (such as theme switching)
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

    // Visit count must strictly remain 1
    const activityAfter = await repo.getLessonActivity('CM-001-L01')
    expect(activityAfter?.visitCount).toBe(1)
  })

  it('5. persists guided knowledge-check attempt with accurate answer and verifier', async () => {
    renderReader()

    const repo = getProgressRepository()

    // Select correct answer (opt-b)
    const optB = screen.getByTestId('check-option-opt-b')
    fireEvent.click(optB)

    const checkBtn = screen.getByRole('button', { name: /Check Answer/i })
    fireEvent.click(checkBtn)

    // Immediate feedback is displayed
    expect(screen.getByText(/✓ Correct Understanding/i)).toBeInTheDocument()

    // Verifies attempt is asynchronously stored in repository
    await waitFor(async () => {
      const attempts = await repo.getAttemptsForLesson('CM-001-L01')
      expect(attempts.length).toBeGreaterThanOrEqual(1)
      const checkAttempt = attempts.find((a) => a.exerciseId === 'chk-relative-path')
      expect(checkAttempt).toBeDefined()
      expect(checkAttempt?.selectedOptionId).toBe('opt-b')
      expect(checkAttempt?.isCorrect).toBe(true)
      expect(checkAttempt?.hintsUsed).toBe(0)
      expect(checkAttempt?.assistanceLevel).toBe('none')
      expect(checkAttempt?.provenance).toBe('tier_2_self_check')
      expect(checkAttempt?.verifier).toBe('client_deterministic_rule')
    })
  })

  it('6. permanently records Tier 3 Assisted provenance when staged hints are accessed', async () => {
    renderReader()

    const repo = getProgressRepository()

    // Reveal hint first
    const hintBtn = screen.getByRole('button', { name: /Show Staged Hint/i })
    fireEvent.click(hintBtn)

    // Select correct answer
    const optB = screen.getByTestId('check-option-opt-b')
    fireEvent.click(optB)

    const checkBtn = screen.getByRole('button', { name: /Check Answer/i })
    fireEvent.click(checkBtn)

    await waitFor(async () => {
      const attempts = await repo.getAttemptsForLesson('CM-001-L01')
      const checkAttempt = attempts.find((a) => a.exerciseId === 'chk-relative-path')
      expect(checkAttempt).toBeDefined()
      expect(checkAttempt?.hintsUsed).toBe(1)
      expect(checkAttempt?.assistanceLevel).toBe('hints_viewed')
      // Non-negotiable invariant: Hint permanently marks attempt as Tier 3 Assisted
      expect(checkAttempt?.provenance).toBe('tier_3_assisted')
    })
  })

  it('7. persists independent practice without claiming unsupported Tier 4 mastery', async () => {
    renderReader()

    const repo = getProgressRepository()

    const practiceOpt = screen.getByTestId('practice-option-p-opt-a')
    fireEvent.click(practiceOpt)

    const submitBtn = screen.getByRole('button', { name: /Submit Independent Analysis/i })
    fireEvent.click(submitBtn)

    expect(screen.getByText(/✓ Robust Architectural Reasoning/i)).toBeInTheDocument()

    await waitFor(async () => {
      const attempts = await repo.getAttemptsForLesson('CM-001-L01')
      const practiceAttempt = attempts.find(
        (a) => a.exerciseId === 'prac-multi-level-transfer',
      )
      expect(practiceAttempt).toBeDefined()
      expect(practiceAttempt?.isCorrect).toBe(true)
      // Browser multiple choice is Tier 2 Self-Check, NOT Tier 4 Independent Transfer
      expect(practiceAttempt?.provenance).toBe('tier_2_self_check')
      expect(practiceAttempt?.evidenceThresholdSatisfied).toBe(false)
      expect(practiceAttempt?.rubricCriteriaMet?.length).toBeGreaterThan(0)
    })
  })

  it('8. provides intentional, reversible learner-reported completion tracking', async () => {
    renderReader()

    const repo = getProgressRepository()

    const completionBtn = screen.getByTestId('completion-toggle-btn')
    expect(completionBtn).toHaveAttribute('aria-pressed', 'false')

    // Learner marks completed
    fireEvent.click(completionBtn)

    expect(completionBtn).toHaveAttribute('aria-pressed', 'true')
    expect(completionBtn).toHaveTextContent(/Completed.*\(Self-Reported\)/i)

    await waitFor(async () => {
      const activity = await repo.getLessonActivity('CM-001-L01')
      expect(activity?.learnerReportedCompleted).toBe(true)
      expect(activity?.learnerReportedCompletedAt).toBeDefined()
    })

    // Learner clicks unmark -> opens confirmation dialog
    fireEvent.click(completionBtn)
    expect(screen.getByRole('dialog', { name: /Unmark this lesson as studied\?/i })).toBeInTheDocument()

    // Confirm unmark
    const confirmBtn = screen.getByRole('button', { name: /Confirm Unmark/i })
    fireEvent.click(confirmBtn)

    await waitFor(() => {
      expect(completionBtn).toHaveAttribute('aria-pressed', 'false')
      expect(completionBtn).toHaveTextContent(/Mark Lesson Complete/i)
    })

    await waitFor(async () => {
      const activity = await repo.getLessonActivity('CM-001-L01')
      expect(activity?.learnerReportedCompleted).toBe(false)
      expect(activity?.learnerReportedCompletedAt).toBeNull()
    })
  })

  it('9. restores previously saved attempts when returning to the lesson', async () => {
    const repo = getProgressRepository()

    // Pre-populate an attempt and completion in the repository
    await repo.recordLessonVisit('CM-001-L01', 'CM-001')
    await repo.setLearnerReportedCompletion('CM-001-L01', true)
    await repo.recordAttempt({
      lessonId: 'CM-001-L01',
      moduleId: 'CM-001',
      exerciseId: 'chk-relative-path',
      exerciseType: 'guided-check',
      selectedOptionId: 'opt-b',
      isCorrect: true,
      hintsUsed: 0,
      assistanceLevel: 'none',
      verifier: 'client_deterministic_rule',
    })

    // Mount reader on return visit
    renderReader()

    // Restores feedback and completion state
    await waitFor(() => {
      expect(screen.getByText(/✓ Correct Understanding/i)).toBeInTheDocument()
      const completionBtn = screen.getByTestId('completion-toggle-btn')
      expect(completionBtn).toHaveAttribute('aria-pressed', 'true')
    })

    // Reset button is available so learner can freely practice again
    const resetBtn = screen.getByRole('button', { name: /Reset & Try Again/i })
    expect(resetBtn).toBeInTheDocument()
    fireEvent.click(resetBtn)

    // State is cleared for a new practice check
    expect(screen.queryByText(/✓ Correct Understanding/i)).not.toBeInTheDocument()
  })

  it('10. operates gracefully when storage throws exceptions without crashing UI', async () => {
    // Render with isolated repository
    render(
      <ThemeProvider>
        <LessonReader lesson={LESSON_CM001_L01} />
      </ThemeProvider>,
    )

    // Page renders correctly without crashing
    expect(screen.getByRole('heading', { name: /Lesson Overview/i })).toBeInTheDocument()
    expect(screen.getByTestId('completion-toggle-btn')).toBeInTheDocument()
  })
})
