import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { AppShell } from '../components/layout/AppShell'
import { LessonView } from '../views/LessonView'
import { LESSON_CM071_L02 } from '../data/lessons/cm071L02'
import { LESSON_CM070_L02 } from '../data/lessons/cm070L02'
import { LESSON_CM070_L03 } from '../data/lessons/cm070L03'
import { LESSON_CM071_L03 } from '../data/lessons/cm071L03'
import { LESSON_CM056_L03 } from '../data/lessons/cm056L03'

describe('M4-A1 Task 11.2: Lesson Scroll Navigation, Jump Controls & Math Feedback', () => {
  let scrollToSpy: ReturnType<typeof vi.fn>

  beforeEach(() => {
    scrollToSpy = vi.fn()
    window.scrollTo = scrollToSpy as unknown as typeof window.scrollTo
    window.location.hash = ''
  })

  afterEach(() => {
    vi.restoreAllMocks()
    window.location.hash = ''
  })

  describe('1. Centralized Scroll Restoration on Lesson Transition', () => {
    it('resets scroll to (0, 0) when switching between different lessons in AppShell', async () => {
      window.location.hash = '#/lesson/CM-001-L01'
      render(<AppShell />)

      // Initial mount scroll
      expect(scrollToSpy).toHaveBeenCalledWith(0, 0)
      scrollToSpy.mockClear()

      // Navigate to another lesson
      window.location.hash = '#/lesson/CM-001-L02'
      fireEvent(window, new HashChangeEvent('hashchange'))

      await waitFor(() => {
        expect(scrollToSpy).toHaveBeenCalledWith(0, 0)
      })
    })

    it('does not reset scroll when hashchange is an in-page section anchor (#sec-)', async () => {
      window.location.hash = '#/lesson/CM-001-L01'
      render(<AppShell />)

      scrollToSpy.mockClear()

      // Jump to an internal section anchor
      window.location.hash = '#sec-teach'
      fireEvent(window, new HashChangeEvent('hashchange'))

      // Scroll reset should NOT be called for internal section jump
      expect(scrollToSpy).not.toHaveBeenCalled()
    })

    it('focuses the lesson title heading without visual scroll hijacking when a new lesson loads in LessonView', async () => {
      const { rerender } = render(<LessonView lessonId="CM-001-L01" />)

      await waitFor(() => {
        const title = screen.getByRole('heading', { level: 1 })
        expect(title).toBeInTheDocument()
      })

      scrollToSpy.mockClear()

      // Change lessonId prop
      rerender(<LessonView lessonId="CM-001-L02" />)

      await waitFor(() => {
        expect(scrollToSpy).toHaveBeenCalledWith(0, 0)
      })
    })
  })

  describe('2. Compact Jump-to-Bottom and Jump-to-Top Controls', () => {
    it('renders the floating Jump to End button with proper accessibility semantics in the floating cluster', async () => {
      render(<LessonView lessonId="CM-001-L01" />)

      await waitFor(() => {
        const cluster = screen.getByTestId('lesson-floating-actions')
        expect(cluster).toBeInTheDocument()
        const jumpBtn = screen.getByTestId('jump-to-bottom-btn')
        expect(jumpBtn).toBeInTheDocument()
        expect(jumpBtn).toHaveAttribute('aria-label', 'Jump to end of lesson')
        expect(jumpBtn).toHaveAttribute('title', 'Jump to end of lesson')
      })
    })

    it('clicking Jump to End scrolls to the bottom navigation without completing the lesson', async () => {
      render(<LessonView lessonId="CM-001-L01" />)

      await waitFor(() => {
        expect(screen.getByTestId('jump-to-bottom-btn')).toBeInTheDocument()
      })

      const bottomNav = screen.getByTestId('lesson-bottom-nav')
      const scrollIntoViewSpy = vi.fn()
      bottomNav.scrollIntoView = scrollIntoViewSpy

      const jumpBtn = screen.getByTestId('jump-to-bottom-btn')
      fireEvent.click(jumpBtn)

      expect(scrollIntoViewSpy).toHaveBeenCalled()

      // Verify completion button has NOT been triggered
      const completionBtn = screen.getByTestId('completion-toggle-btn')
      expect(completionBtn).toHaveAttribute('aria-pressed', 'false')
    })

    it('renders the floating Jump to Top button when page is scrolled past threshold', async () => {
      render(<LessonView lessonId="CM-001-L01" />)

      await waitFor(() => {
        expect(screen.getByTestId('jump-to-bottom-btn')).toBeInTheDocument()
      })

      // Initially at 0 scroll -> Jump to top button is not visible
      expect(screen.queryByTestId('jump-to-top-btn')).toBeNull()

      // Simulate scrolling past 400px
      Object.defineProperty(window, 'scrollY', { value: 650, writable: true, configurable: true })
      fireEvent.scroll(window)

      await waitFor(() => {
        const topBtn = screen.getByTestId('jump-to-top-btn')
        expect(topBtn).toBeInTheDocument()
        expect(topBtn).toHaveAttribute('aria-label', 'Back to start of lesson')
      })

      // Clicking Jump to Top scrolls window back to top
      scrollToSpy.mockClear()
      fireEvent.click(screen.getByTestId('jump-to-top-btn'))

      expect(scrollToSpy).toHaveBeenCalledWith({ top: 0, left: 0, behavior: 'smooth' })
    })
  })

  describe('3. Formative Exercise Math Feedback Sanitization', () => {
    it('CM-071-L02 feedback has clean readable math without raw LaTeX syntax', () => {
      const correctOption = LESSON_CM071_L02.guidedCheck?.options.find((o) => o.isCorrect)
      expect(correctOption).toBeDefined()
      expect(correctOption!.explanation).toContain('Average speed = (2 × 30 × 20) / (30 + 20) = 1200 / 50 = 24 km/h')
      expect(correctOption!.explanation).not.toContain('\\frac')
      expect(correctOption!.explanation).not.toContain('\\text{')
      expect(correctOption!.explanation).not.toContain('$$')

      const ipCorrect = LESSON_CM071_L02.independentPractice?.options.find((o) => o.isCorrect)
      expect(ipCorrect).toBeDefined()
      expect(ipCorrect!.explanation).toContain('Total distance to clear = L_A + L_B = 200 + 160 = 360 meters')
      expect(ipCorrect!.explanation).not.toContain('\\frac')
      expect(ipCorrect!.explanation).not.toContain('\\text{')
    })

    it('CM-070-L02, CM-070-L03, CM-071-L03, and CM-056-L03 feedback explanations are sanitized', () => {
      // CM-070-L02
      const cm070l02Gc = LESSON_CM070_L02.guidedCheck?.options.find((o) => o.isCorrect)
      expect(cm070l02Gc!.explanation).not.toContain('\\frac')
      expect(cm070l02Gc!.explanation).toContain('d1 + d2 - (d1 × d2) / 100')

      // CM-070-L03
      const cm070l03Prac = LESSON_CM070_L03.independentPractice?.options.find((o) => o.isCorrect)
      expect(cm070l03Prac!.explanation).not.toContain('\\frac')
      expect(cm070l03Prac!.explanation).toContain('(2 × 12 × 24) / (12 + 24) = 576 / 36 = 16 km/h')

      // CM-071-L03
      const cm071l03Gc = LESSON_CM071_L03.guidedCheck?.options.find((o) => o.isCorrect)
      expect(cm071l03Gc!.explanation).not.toContain('\\frac')
      expect(cm071l03Gc!.explanation).toContain('Fraction = 48.0 / 120.0 = 4 / 10 = 40.0%')

      // CM-056-L03
      const cm056l03Prac = LESSON_CM056_L03.independentPractice?.options.find((o) => o.isCorrect)
      expect(cm056l03Prac!.explanation).not.toContain('\\text{')
      expect(cm056l03Prac!.explanation).toContain('5 seconds × 4 = 20 seconds')
    })

    it('all five updated lessons have bumped content revision v2', () => {
      expect(LESSON_CM071_L02.metadata.contentRevision).toBe('m4-a1-cm071l02-v2')
      expect(LESSON_CM070_L02.metadata.contentRevision).toBe('m4-a1-cm070l02-v2')
      expect(LESSON_CM070_L03.metadata.contentRevision).toBe('m4-a1-cm070l03-v2')
      expect(LESSON_CM071_L03.metadata.contentRevision).toBe('m4-a1-cm071l03-v2')
      expect(LESSON_CM056_L03.metadata.contentRevision).toBe('m4-a1-cm056l03-v2')
    })
  })
})
