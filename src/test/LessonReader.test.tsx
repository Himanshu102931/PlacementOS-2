import { describe, expect, it } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { LessonView } from '../views/LessonView'
import { ThemeProvider } from '../context/ThemeContext'
import { CANONICAL_FIRST_LESSON_ID, seedLessonCache } from '../data/lessons'
import { LESSON_CM001_L01 } from '../data/lessons/cm001L01'

function renderLessonView(lessonId: string = CANONICAL_FIRST_LESSON_ID) {
  seedLessonCache(LESSON_CM001_L01)
  return render(
    <ThemeProvider>
      <LessonView lessonId={lessonId} />
    </ThemeProvider>,
  )
}

describe('Lesson Reader Component & Educational Interaction', () => {
  it('renders all required instructional sections for the canonical first lesson', () => {
    renderLessonView()

    // 1. Breadcrumbs
    expect(screen.getByRole('navigation', { name: /breadcrumb/i })).toBeInTheDocument()

    // 2. Title & Module identity
    expect(screen.getAllByText(/File and device literacy/i).length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText(/CM-001-L01/i).length).toBeGreaterThanOrEqual(1)

    // 3. Why this topic matters
    expect(screen.getByRole('heading', { name: /Why This Topic Matters/i })).toBeInTheDocument()
    expect(screen.getByText(/What You Will Be Able to Do/i)).toBeInTheDocument()

    // 4. Before you begin
    expect(screen.getByRole('heading', { name: /Before You Begin/i })).toBeInTheDocument()
    expect(screen.getByText(/No programming language experience/i)).toBeInTheDocument()

    // 5. Definitions & Analogy with explicit limitation
    expect(screen.getAllByText(/Filesystem Tree/i).length).toBeGreaterThanOrEqual(1)
    expect(screen.getByText(/Analogy Limitation:/i)).toBeInTheDocument()

    // 6. Project structure diagram
    expect(screen.getByRole('img', { name: /Hierarchical tree diagram/i })).toBeInTheDocument()

    // 7. Worked Example
    expect(screen.getByText(/Worked Example: Resolving Paths Across Project Subfolders/i)).toBeInTheDocument()
    expect(screen.getByText(/Step 1/i)).toBeInTheDocument()
    expect(screen.getByText(/Step 2/i)).toBeInTheDocument()
    expect(screen.getByText(/Step 3/i)).toBeInTheDocument()

    // 8. Misconceptions
    expect(screen.getByText(/Common Novice Misconceptions/i)).toBeInTheDocument()
    expect(screen.getByText(/Saving all project files on the Desktop/i)).toBeInTheDocument()

    // 9. Guided check & Independent practice
    expect(screen.getByRole('heading', { name: /Guided Understanding Check/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Independent Practice/i })).toBeInTheDocument()

    // 10. Recap & deliberate practice
    expect(screen.getByText(/Lesson Summary & Deliberate Practice/i)).toBeInTheDocument()
    expect(screen.getByText(/Hands-On Practice Exercise/i)).toBeInTheDocument()
    expect(screen.getByText(/CM-001-L02/i)).toBeInTheDocument()
  })

  it('provides interactive guided check with immediate correct feedback', () => {
    renderLessonView()

    // Submit button is disabled before an option is selected
    const checkBtn = screen.getByRole('button', { name: /Check Answer/i })
    expect(checkBtn).toBeDisabled()

    // Select the correct option: ../data/config.json via testid
    const correctOptionLabel = screen.getByTestId('check-option-opt-b')
    fireEvent.click(correctOptionLabel)
    expect(checkBtn).toBeEnabled()

    // Submit answer
    fireEvent.click(checkBtn)

    // Displays positive feedback
    expect(screen.getByText(/✓ Correct Understanding/i)).toBeInTheDocument()
    expect(screen.getByText(/prefix instructs the filesystem to step up/i)).toBeInTheDocument()
  })

  it('provides interactive guided check with constructive incorrect feedback and reset recovery', () => {
    renderLessonView()

    // Select an incorrect option: data/config.json
    const incorrectOptionLabel = screen.getByTestId('check-option-opt-a')
    fireEvent.click(incorrectOptionLabel)

    const checkBtn = screen.getByRole('button', { name: /Check Answer/i })
    fireEvent.click(checkBtn)

    // Displays incorrect feedback with educational explanation
    expect(screen.getByText(/✗ Need to Re-evaluate/i)).toBeInTheDocument()
    expect(screen.getByText(/Incorrect: Because/i)).toBeInTheDocument()

    // Reset button appears
    const resetBtn = screen.getByRole('button', { name: /Reset & Try Again/i })
    expect(resetBtn).toBeInTheDocument()

    // Clicking reset clears feedback and selection
    fireEvent.click(resetBtn)
    expect(screen.queryByText(/✗ Need to Re-evaluate/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/Incorrect: Because/i)).not.toBeInTheDocument()
  })

  it('toggles staged hints without penalizing the learner', () => {
    renderLessonView()

    const hintToggle = screen.getByRole('button', { name: /Show Staged Hint/i })
    expect(screen.queryByText(/Ask yourself: What folder is main\.js currently sitting in\?/i)).not.toBeInTheDocument()

    fireEvent.click(hintToggle)
    expect(screen.getByText(/Ask yourself: What folder is main\.js currently sitting in\?/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Hide Staged Hint/i })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /Hide Staged Hint/i }))
    expect(screen.queryByText(/Ask yourself: What folder is main\.js currently sitting in\?/i)).not.toBeInTheDocument()
  })

  it('evaluates independent practice with rubric criteria and detailed reasoning feedback', () => {
    renderLessonView()

    // Rubric criteria are visible
    expect(screen.getByText(/Observable Evaluation Criteria/i)).toBeInTheDocument()
    expect(screen.getByText(/Accurately calculates directory nesting depth from a sub-subfolder/i)).toBeInTheDocument()

    // Submit button is disabled initially
    const submitBtn = screen.getByRole('button', { name: /Submit Independent Analysis/i })
    expect(submitBtn).toBeDisabled()

    // Select correct practice option via testid
    const correctOpt = screen.getByTestId('practice-option-p-opt-a')
    fireEvent.click(correctOpt)
    expect(submitBtn).toBeEnabled()

    fireEvent.click(submitBtn)

    // Positive analysis feedback
    expect(screen.getByText(/✓ Robust Architectural Reasoning/i)).toBeInTheDocument()
    expect(screen.getByText(/nested two levels deep/i)).toBeInTheDocument()
  })

  it('strictly maintains honest session-only evidence without claiming false persistent mastery', () => {
    renderLessonView()

    // Banner must state formative session-only mode
    expect(screen.getByText(/Session-Only Practice/i)).toBeInTheDocument()
    expect(screen.getAllByText(/evaluated in memory for immediate feedback/i).length).toBeGreaterThanOrEqual(1)
    expect(screen.getByText(/Refreshing this page resets in-memory answer selections/i)).toBeInTheDocument()

    // Negative assertions: must NOT claim stored progress, cloud sync, or permanent mastery
    expect(screen.queryByText(/Mastery permanently recorded/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/Saved to cloud/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/Verified independent certificate awarded/i)).not.toBeInTheDocument()
  })

  it('gracefully handles requests for unauthored curriculum units with honest recovery', () => {
    renderLessonView('CM-099-L01')

    expect(screen.getByText(/Lesson Not Yet Published/i)).toBeInTheDocument()
    expect(screen.getByText(/The requested unit identifier/i)).toBeInTheDocument()
    expect(screen.getByText('CM-099-L01')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Open Canonical First Lesson/i })).toHaveAttribute(
      'href',
      `#/lesson/${CANONICAL_FIRST_LESSON_ID}`,
    )
  })
})
