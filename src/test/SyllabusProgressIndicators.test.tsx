import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { MemoryProgressAdapter } from '../storage/memoryAdapter'
import {
  resetDefaultProgressRepository,
  setDefaultProgressRepositoryForTesting,
} from '../storage/progressRepository'
import { PathSyllabus } from '../components/paths/PathSyllabus'
import { getResolvedLearningPathById } from '../data/curriculum/learningPaths'
import { LessonReader } from '../components/lesson/LessonReader'
import { LESSON_CM001_L01 } from '../data/lessons/cm001L01'

describe('M3 Task 03: Honest Syllabus Progress Indicators & Visit Integrity', () => {
  let memoryRepo: MemoryProgressAdapter

  beforeEach(() => {
    localStorage.clear()
    memoryRepo = new MemoryProgressAdapter()
    setDefaultProgressRepositoryForTesting(memoryRepo)
    window.location.hash = '#/paths/cs-foundations'
  })

  afterEach(async () => {
    localStorage.clear()
    if (memoryRepo) {
      await memoryRepo.clearAllLearnerData()
    }
    resetDefaultProgressRepository()
  })

  it('1. PathSyllabus displays explicit denominator and no fake percentages', async () => {
    const csPath = getResolvedLearningPathById('cs-foundations')!

    render(<PathSyllabus path={csPath} />)

    // Should indicate "0 of 160 published lessons completed"
    expect(await screen.findByText(/0 of 160 published lessons completed \(self-reported\)/i)).toBeInTheDocument()
    expect(screen.getByText(/No lessons visited yet in this path/i)).toBeInTheDocument()

    // Must NEVER claim 100% or fake completion ratios
    expect(screen.queryByText(/100%/)).not.toBeInTheDocument()
  })

  it('2. displays honest status indicators on published lessons (clean borders, no visited badge, green on completion)', async () => {
    const user = userEvent.setup()
    const csPath = getResolvedLearningPathById('cs-foundations')!

    // Initial state: Unvisited published lesson has neutral border and no noisy "Available" badge
    const { unmount } = render(<PathSyllabus path={csPath} />)
    const expandAllBtn = await screen.findByRole('button', { name: /Expand all syllabus sections/i })
    await user.click(expandAllBtn)
    expect(screen.queryByText('Available')).not.toBeInTheDocument()
    expect(screen.queryByText('Visited')).not.toBeInTheDocument()
    const initialRow = document.querySelector('[data-leaf-id="CM-001-L01"]')
    expect(initialRow).toHaveClass('leaf-neutral')
    unmount()

    // After visit: Merely visited has neutral border, NO visited badge (owner rule)
    await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')
    const { unmount: unmount2 } = render(<PathSyllabus path={csPath} />)
    const expandAllBtn2 = await screen.findByRole('button', { name: /Expand all syllabus sections/i })
    await user.click(expandAllBtn2)
    expect(screen.queryByText('Visited')).not.toBeInTheDocument()
    const visitedRow = document.querySelector('[data-leaf-id="CM-001-L01"]')
    expect(visitedRow).toHaveClass('leaf-neutral')
    expect(visitedRow).not.toHaveClass('leaf-completed')
    expect(screen.getByText(/1 of 160 published lessons visited/i)).toBeInTheDocument()
    unmount2()

    // After completion mark: GREEN completion border (.leaf-completed)
    await memoryRepo.setLearnerReportedCompletion('CM-001-L01', true)
    render(<PathSyllabus path={csPath} />)
    const expandAllBtn3 = await screen.findByRole('button', { name: /Expand all syllabus sections/i })
    await user.click(expandAllBtn3)
    const completedRow = document.querySelector('[data-leaf-id="CM-001-L01"]')
    expect(completedRow).toHaveClass('leaf-completed')
    expect(screen.getByText(/1 of 160 published lessons completed \(self-reported\)/i)).toBeInTheDocument()
  }, 15000)

  it('3. planned lessons remain clearly marked (Planned) and cannot be marked completed', async () => {
    const user = userEvent.setup()
    const csPath = getResolvedLearningPathById('cs-foundations')!

    render(<PathSyllabus path={csPath} />)
    const expandAllBtn = await screen.findByRole('button', { name: /Expand all syllabus sections/i })
    await user.click(expandAllBtn)

    const plannedBadges = await screen.findAllByText('(Planned)')
    expect(plannedBadges.length).toBeGreaterThan(5)

    // Planned lessons are not links
    const firstPlannedTitle = csPath.sections[0].leaves.find(l => !l.isPublished)?.learningObjective
    if (firstPlannedTitle) {
      const plannedEl = screen.getByText(firstPlannedTitle)
      expect(plannedEl.closest('a')).toBeNull()
    }
  })

  it('4. multiple component rerenders and theme toggles do not inflate visit count', async () => {
    const { rerender } = render(<LessonReader lesson={LESSON_CM001_L01} />)

    // Wait for initial visit write
    const titleElements = await screen.findAllByText(/Files, Folders, and Project Organization/i)
    expect(titleElements.length).toBeGreaterThan(0)

    const initialActivity = await memoryRepo.getLessonActivity('CM-001-L01')
    expect(initialActivity?.visitCount).toBe(1)

    // Re-render component multiple times (simulating theme switches or prop updates)
    rerender(<LessonReader lesson={LESSON_CM001_L01} />)
    rerender(<LessonReader lesson={LESSON_CM001_L01} />)
    rerender(<LessonReader lesson={LESSON_CM001_L01} />)

    const postActivity = await memoryRepo.getLessonActivity('CM-001-L01')
    expect(postActivity?.visitCount).toBe(1)
  })

  it('5. failed write correctly downgrades durable persistence indicator without false claims', async () => {
    // Force recordLessonVisit to fail
    vi.spyOn(memoryRepo, 'recordLessonVisit').mockRejectedValueOnce(new Error('QuotaExceededError'))

    render(<LessonReader lesson={LESSON_CM001_L01} />)

    // Header notice should report Formative / Session-only mode rather than claiming durable storage
    expect(await screen.findByText(/Formative Learning Mode/i)).toBeInTheDocument()
  })
})
