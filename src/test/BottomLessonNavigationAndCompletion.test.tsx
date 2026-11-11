import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { LessonReader } from '../components/lesson/LessonReader'
import { ModuleAccordion } from '../components/curriculum/ModuleAccordion'
import { LESSON_CM001_L01 } from '../data/lessons/cm001L01'
import { LESSON_CM001_L02 } from '../data/lessons/cm001L02'
import { LESSON_CM001_L03 } from '../data/lessons/cm001L03'
import { LESSON_CM005_L01 } from '../data/lessons/cm005L01'
import { LESSON_CM065_L01 } from '../data/lessons/cm065L01'
import { getModuleById } from '../utils/curriculumCatalog'
import { ThemeProvider } from '../context/ThemeContext'
import { MemoryProgressAdapter } from '../storage/memoryAdapter'
import {
  resetDefaultProgressRepository,
  setDefaultProgressRepositoryForTesting,
} from '../storage/progressRepository'

describe('Bottom Lesson Navigation & Completion CTA (M4 Task 04)', () => {
  let memoryRepo: MemoryProgressAdapter

  beforeEach(() => {
    localStorage.clear()
    memoryRepo = new MemoryProgressAdapter()
    setDefaultProgressRepositoryForTesting(memoryRepo)
    window.location.hash = '#/lesson/CM-001-L02'
  })

  afterEach(async () => {
    localStorage.clear()
    if (memoryRepo) {
      await memoryRepo.clearAllLearnerData()
    }
    resetDefaultProgressRepository()
  })

  it('1. renders three-part bottom navigation on CM-001-L02 with active Previous and Next buttons', async () => {
    render(
      <ThemeProvider>
        <LessonReader lesson={LESSON_CM001_L02} />
      </ThemeProvider>,
    )

    const bottomNav = screen.getByTestId('lesson-bottom-nav')
    expect(bottomNav).toBeInTheDocument()

    // Previous button links to CM-001-L01
    const prevBtn = screen.getByTestId('bottom-prev-btn')
    expect(prevBtn).toHaveAttribute('href', '#/lesson/CM-001-L01')
    expect(prevBtn).toHaveTextContent(/Previous Lesson/i)

    // Center prominent CTA button
    const completionBtn = screen.getByTestId('completion-toggle-btn')
    expect(completionBtn).toHaveTextContent(/Mark Lesson Complete/i)
    expect(completionBtn).toHaveClass('completion-cta-prominent')

    // Next button links to CM-001-L03
    const nextBtn = screen.getByTestId('bottom-next-btn')
    expect(nextBtn).toHaveAttribute('href', '#/lesson/CM-001-L03')
    expect(nextBtn).toHaveTextContent(/Next Lesson/i)
  })

  it('2. first lesson boundary (CM-001-L01): Previous button is disabled, Next links to L02', async () => {
    window.location.hash = '#/lesson/CM-001-L01'
    render(
      <ThemeProvider>
        <LessonReader lesson={LESSON_CM001_L01} />
      </ThemeProvider>,
    )

    const prevBtn = screen.getByTestId('bottom-prev-btn')
    expect(prevBtn).toBeDisabled()
    expect(prevBtn).toHaveTextContent(/Previous/i)

    const nextBtn = screen.getByTestId('bottom-next-btn')
    expect(nextBtn).toHaveAttribute('href', '#/lesson/CM-001-L02')
  })

  it('3. sequential lesson boundary (CM-001-L03): Previous links to L02, Next transitions to CM-002-L01', async () => {
    window.location.hash = '#/lesson/CM-001-L03'
    render(
      <ThemeProvider>
        <LessonReader lesson={LESSON_CM001_L03} />
      </ThemeProvider>,
    )

    const prevBtn = screen.getByTestId('bottom-prev-btn')
    expect(prevBtn).toHaveAttribute('href', '#/lesson/CM-001-L02')

    const nextBtn = screen.getByTestId('bottom-next-btn')
    expect(nextBtn).toHaveAttribute('href', '#/lesson/CM-002-L01')
    expect(nextBtn).toHaveTextContent(/Next Lesson/i)
  })

  it('4. clicking completion CTA transitions to completed and increments studyMarkCount from 0 to 1', async () => {
    render(
      <ThemeProvider>
        <LessonReader lesson={LESSON_CM001_L02} />
      </ThemeProvider>,
    )

    const completionBtn = screen.getByTestId('completion-toggle-btn')
    expect(completionBtn).toHaveAttribute('aria-pressed', 'false')

    fireEvent.click(completionBtn)

    await waitFor(() => {
      expect(completionBtn).toHaveAttribute('aria-pressed', 'true')
      expect(completionBtn).toHaveTextContent(/Completed ✓ \(Self-Reported\)/i)
    })

    const activity = await memoryRepo.getLessonActivity('CM-001-L02')
    expect(activity?.studyMarkCount).toBe(1)
    expect(activity?.learnerReportedCompleted).toBe(true)
  })

  it('5. clicking completed CTA opens unmark dialog, and canceling leaves completed state intact', async () => {
    await memoryRepo.recordLessonVisit('CM-001-L02', 'CM-001')
    await memoryRepo.setLearnerReportedCompletion('CM-001-L02', true)

    render(
      <ThemeProvider>
        <LessonReader lesson={LESSON_CM001_L02} />
      </ThemeProvider>,
    )

    const completionBtn = screen.getByTestId('completion-toggle-btn')
    await waitFor(() => {
      expect(completionBtn).toHaveAttribute('aria-pressed', 'true')
    })

    fireEvent.click(completionBtn)

    // Unmark dialog opens
    const dialog = screen.getByRole('dialog', { name: /Unmark this lesson as studied\?/i })
    expect(dialog).toBeInTheDocument()

    // Click cancel
    const cancelBtn = screen.getByTestId('cancel-unmark-btn')
    fireEvent.click(cancelBtn)

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(completionBtn).toHaveAttribute('aria-pressed', 'true')

    const activity = await memoryRepo.getLessonActivity('CM-001-L02')
    expect(activity?.studyMarkCount).toBe(1)
    expect(activity?.learnerReportedCompleted).toBe(true)
  })

  it('6. confirming unmark dialog resets completion to false while preserving studyMarkCount', async () => {
    await memoryRepo.recordLessonVisit('CM-001-L02', 'CM-001')
    await memoryRepo.setLearnerReportedCompletion('CM-001-L02', true)

    render(
      <ThemeProvider>
        <LessonReader lesson={LESSON_CM001_L02} />
      </ThemeProvider>,
    )

    const completionBtn = screen.getByTestId('completion-toggle-btn')
    await waitFor(() => {
      expect(completionBtn).toHaveAttribute('aria-pressed', 'true')
    })

    fireEvent.click(completionBtn)

    const confirmBtn = await screen.findByTestId('confirm-unmark-btn')
    fireEvent.click(confirmBtn)

    await waitFor(() => {
      expect(completionBtn).toHaveAttribute('aria-pressed', 'false')
      expect(completionBtn).toHaveTextContent(/Mark Lesson Complete/i)
    })

    const activity = await memoryRepo.getLessonActivity('CM-001-L02')
    expect(activity?.studyMarkCount).toBe(1)
    expect(activity?.learnerReportedCompleted).toBe(false)
  })

  it('7. dynamically resolves next canonical topic card: published link on L01/L02, planned note on L03', () => {
    const { unmount } = render(
      <ThemeProvider>
        <LessonReader lesson={LESSON_CM001_L01} />
      </ThemeProvider>,
    )

    // On L01, next suggested outcome is L02 which is published!
    const nextTopicLinkL01 = screen.getByRole('link', { name: /Next topic: Recognize filenames/i })
    expect(nextTopicLinkL01).toBeInTheDocument()
    expect(nextTopicLinkL01).toHaveAttribute('href', '#/lesson/CM-001-L02')
    expect(nextTopicLinkL01).toHaveTextContent(/Published Lesson/i)

    unmount()

    // On CM-005-L01, next suggested outcome is CM-005-L02 which is published in A2!
    const { unmount: unmount005 } = render(
      <ThemeProvider>
        <LessonReader lesson={LESSON_CM005_L01} />
      </ThemeProvider>,
    )

    const nextTopicLinkL05 = screen.getByRole('link', { name: /Next topic: Predict outputs after arithmetic/i })
    expect(nextTopicLinkL05).toBeInTheDocument()
    expect(nextTopicLinkL05).toHaveAttribute('href', '#/lesson/CM-005-L02')
    expect(nextTopicLinkL05).toHaveTextContent(/Published Lesson/i)

    unmount005()

    // On CM-065-L01, next suggested outcome is CM-065-L02 which is planned
    const { unmount: unmount065 } = render(
      <ThemeProvider>
        <LessonReader lesson={LESSON_CM065_L01} />
      </ThemeProvider>,
    )

    expect(screen.getByText(/Planned Curriculum Outline/i)).toBeInTheDocument()
    expect(
      screen.getByText(/This topic outline is planned in the canonical curriculum catalog and has not been published yet/i),
    ).toBeInTheDocument()
    unmount065()
  })

  it('8. verifies compact sidebar presentation: screen reader descriptions are visually hidden in ModuleAccordion', () => {
    const cm001 = getModuleById('CM-001')
    expect(cm001).toBeDefined()

    render(
      <ModuleAccordion
        module={cm001!}
        isExpanded={true}
        onToggle={() => { }}
        currentLessonId="CM-001-L01"
        lessonActivities={{
          'CM-001-L01': {
            lessonId: 'CM-001-L01',
            moduleId: 'CM-001',
            visitCount: 2,
            studyMarkCount: 1,
            firstVisitedAt: '2026-11-03T20:00:00.000Z',
            lastVisitedAt: '2026-11-03T20:05:00.000Z',
            learnerReportedCompleted: true,
            learnerReportedCompletedAt: '2026-11-03T20:05:00.000Z',
            completedSections: [],
            updatedAt: '2026-11-03T20:05:00.000Z',
          },
        }}
      />,
    )

    // The screen-reader spans have class visually-hidden
    const hiddenCompleted = screen.getByText('(Completed)')
    expect(hiddenCompleted).toHaveClass('visually-hidden')

    const hiddenCurrent = screen.getByText('(Current lesson)')
    expect(hiddenCurrent).toHaveClass('visually-hidden')

    // The visual checkmark icon is present
    expect(screen.getByText('✓')).toBeInTheDocument()
  })
})
