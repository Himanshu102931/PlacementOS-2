import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { MemoryProgressAdapter } from '../storage/memoryAdapter'
import {
  resetDefaultProgressRepository,
  setDefaultProgressRepositoryForTesting,
} from '../storage/progressRepository'
import { ContinueLearningCard } from '../components/home/ContinueLearningCard'
import { ProgressView } from '../views/ProgressView'
import { PathSyllabus } from '../components/paths/PathSyllabus'
import { getResolvedLearningPathById } from '../data/curriculum/learningPaths'
import { ThemeProvider } from '../context/ThemeContext'
import type { DesignFamily, ThemeMode } from '../types/theme'

describe('M3 Task 03: Continue Learning & Real Progress Dashboard', () => {
  let memoryRepo: MemoryProgressAdapter

  beforeEach(async () => {
    localStorage.clear()
    memoryRepo = new MemoryProgressAdapter()
    setDefaultProgressRepositoryForTesting(memoryRepo)
    window.location.hash = '#/'
  })

  afterEach(async () => {
    localStorage.clear()
    if (memoryRepo) {
      await memoryRepo.clearAllLearnerData()
    }
    resetDefaultProgressRepository()
  })

  it('1. first-time learner on Home sees Start Learning entry point with introductory lesson', async () => {
    render(<ContinueLearningCard family="studio" />)

    // Wait for async load
    expect(await screen.findByRole('region', { name: /Start Learning/i })).toBeInTheDocument()
    expect(screen.getByText('Files, Folders, and Project Organization')).toBeInTheDocument()

    const startBtns = screen.getAllByRole('link', { name: /Start First Lesson/i })
    expect(startBtns.length).toBeGreaterThanOrEqual(1)
    expect(startBtns[0]).toHaveAttribute('href', '#/lesson/CM-001-L01')

    const pathsBtn = screen.getByRole('link', { name: /Explore Paths/i })
    expect(pathsBtn).toHaveAttribute('href', '#/paths')
  })

  it('2. returning learner on Home sees genuine last visited lesson and resume link', async () => {
    // Record a genuine visit
    await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')
    await memoryRepo.recordAttempt({
      lessonId: 'CM-001-L01',
      moduleId: 'CM-001',
      exerciseId: 'CM-001-L01-CHK01',
      exerciseType: 'guided-check',
      isCorrect: true,
      hintsUsed: 0,
    })

    render(<ContinueLearningCard family="editorial" />)

    expect(await screen.findByRole('region', { name: /Continue Learning/i })).toBeInTheDocument()
    expect(screen.getByText('Files, Folders, and Project Organization')).toBeInTheDocument()
    expect(screen.getByText(/Not yet marked as studied/i)).toBeInTheDocument()
    expect(screen.getByText(/1 check attempted/i)).toBeInTheDocument()

    const continueBtn = screen.getByRole('link', { name: /Continue Lesson/i })
    expect(continueBtn).toHaveAttribute('href', '#/lesson/CM-001-L01')
  })

  it('3. invalid or unpublished stored lesson ID falls back safely to introductory lesson', async () => {
    // Record visit with an unlisted/unpublished lesson ID
    await memoryRepo.recordLessonVisit('CM-999-L99', 'CM-999')

    render(<ContinueLearningCard family="studio" />)

    expect(await screen.findByRole('region', { name: /Continue Learning/i })).toBeInTheDocument()
    expect(screen.getByText(/Continue Your Studies/i)).toBeInTheDocument()
    expect(screen.getByText(/previously viewed topic is currently scheduled/i)).toBeInTheDocument()

    const fallbackBtn = screen.getByRole('link', { name: /Start Introductory Lesson/i })
    expect(fallbackBtn).toHaveAttribute('href', '#/lesson/CM-001-L01')
  })

  it('4. ProgressView shows clean empty state when no activity has been recorded', async () => {
    render(<ProgressView />)

    expect(await screen.findByText(/No Activity Recorded Yet/i)).toBeInTheDocument()
    expect(screen.getByText(/Your genuine practice attempts/i)).toBeInTheDocument()
    expect(screen.getByText(/No Path Selected/i)).toBeInTheDocument()

    const startBtns = screen.getAllByRole('link', { name: /Start First Lesson/i })
    expect(startBtns.length).toBeGreaterThanOrEqual(1)
    expect(startBtns[0]).toHaveAttribute('href', '#/lesson/CM-001-L01')
  })

  it('5. ProgressView displays honest metrics and recent activity ledger with evidence tiers', async () => {
    // Record visit and attempts
    await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')
    await memoryRepo.setLearnerReportedCompletion('CM-001-L01', true)

    // Attempt 1: Independent self-check (Tier 2)
    await memoryRepo.recordAttempt({
      lessonId: 'CM-001-L01',
      moduleId: 'CM-001',
      exerciseId: 'CM-001-L01-CHK01',
      exerciseType: 'guided-check',
      isCorrect: true,
      hintsUsed: 0,
    })

    // Attempt 2: Assisted check (Tier 3)
    await memoryRepo.recordAttempt({
      lessonId: 'CM-001-L01',
      moduleId: 'CM-001',
      exerciseId: 'CM-001-L01-CHK02',
      exerciseType: 'guided-check',
      isCorrect: false,
      hintsUsed: 1,
    })

    render(<ProgressView />)

    const titleMatches = await screen.findAllByText('Files, Folders, and Project Organization')
    expect(titleMatches.length).toBeGreaterThan(0)

    // Metrics check
    expect(screen.getByText('Published Lessons Visited')).toBeInTheDocument()
    expect(screen.getByText('Practice Checks Attempted')).toBeInTheDocument()
    expect(screen.getByText('Completions (Self-Reported)')).toBeInTheDocument()

    // Recent activity check with evidence tiers
    expect(screen.getByText(/Tier 2: Self-Checked Practice/i)).toBeInTheDocument()
    expect(screen.getByText(/Tier 3: Assisted \(Hints Used\)/i)).toBeInTheDocument()
    expect(screen.getByText(/✓ Correct Answer/i)).toBeInTheDocument()
    expect(screen.getByText(/Incorrect Attempt/i)).toBeInTheDocument()
    expect(screen.getByText(/1 hint revealed/i)).toBeInTheDocument()

    // Non-mastery invariant disclaimer
    expect(screen.getAllByText(/distinct from proctored independent mastery/i).length).toBeGreaterThan(0)
  })

  it('6. path selection via PathSyllabus updates profile and switching paths preserves activity', async () => {
    const user = userEvent.setup()
    const csPath = getResolvedLearningPathById('cs-foundations')!

    // Record initial activity
    await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')
    await memoryRepo.recordAttempt({
      lessonId: 'CM-001-L01',
      moduleId: 'CM-001',
      exerciseId: 'CM-001-L01-CHK01',
      exerciseType: 'guided-check',
      isCorrect: true,
      hintsUsed: 0,
    })

    const { unmount } = render(<PathSyllabus path={csPath} />)

    const selectBtn = await screen.findByRole('button', { name: /Set Computer Science Foundations as your active path/i })
    await user.click(selectBtn)

    // Confirm active path status pill renders
    expect(await screen.findByText(/Active Learning Path/i)).toBeInTheDocument()

    const storedProfile = await memoryRepo.getProfile()
    expect(storedProfile.selectedPathId).toBe('cs-foundations')

    unmount()

    // Render ProgressView: Selected path is visible, activity is preserved
    render(<ProgressView />)
    expect(await screen.findByText('Computer Science Foundations')).toBeInTheDocument()
    expect(screen.getByText('Published Lessons Visited')).toBeInTheDocument()

    // Clear path selection from ProgressView
    const clearBtn = screen.getByRole('button', { name: /Remove as selected path/i })
    await user.click(clearBtn)

    await waitFor(async () => {
      const updatedProfile = await memoryRepo.getProfile()
      expect(updatedProfile.selectedPathId).toBeNull()
    })

    // Activity remains intact after clearing path
    const remainingAttempts = await memoryRepo.getAllAttempts()
    expect(remainingAttempts).toHaveLength(1)
  })

  it('7. renders identically across all four visual presets without layout breaks', async () => {
    const presets: Array<{ family: DesignFamily; mode: ThemeMode }> = [
      { family: 'studio', mode: 'dark' },
      { family: 'studio', mode: 'light' },
      { family: 'editorial', mode: 'light' },
      { family: 'editorial', mode: 'dark' },
    ]

    for (const preset of presets) {
      localStorage.setItem('placementos_design_family', preset.family)
      localStorage.setItem('placementos_theme', preset.mode)

      const { unmount } = render(
        <ThemeProvider>
          <ProgressView />
        </ThemeProvider>,
      )

      expect(await screen.findByRole('heading', { name: /Learning Progress & Evidence Tiers/i })).toBeInTheDocument()
      expect(screen.getByText(/The Four Non-Negotiable Evidence Tiers/i)).toBeInTheDocument()
      unmount()
    }
  })
})
