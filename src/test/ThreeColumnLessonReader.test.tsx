import { describe, expect, it } from 'vitest'
import { fireEvent, render, screen, within } from '@testing-library/react'
import { LessonView } from '../views/LessonView'
import { AppShell } from '../components/layout/AppShell'
import { ThemeProvider } from '../context/ThemeContext'
import type { ThemePresetId } from '../types/theme'
import { seedLessonCache } from '../data/lessons'
import { LESSON_CM001_L01 } from '../data/lessons/cm001L01'

function renderThreeColumnReader(preset?: ThemePresetId) {
  seedLessonCache(LESSON_CM001_L01)
  if (preset) {
    document.documentElement.setAttribute('data-preset', preset)
    if (preset === 'obsidian-dark') {
      document.documentElement.setAttribute('data-family', 'studio')
      document.documentElement.setAttribute('data-theme', 'dark')
    } else if (preset === 'technical-light') {
      document.documentElement.setAttribute('data-family', 'studio')
      document.documentElement.setAttribute('data-theme', 'light')
    } else if (preset === 'editorial-parchment') {
      document.documentElement.setAttribute('data-family', 'editorial')
      document.documentElement.setAttribute('data-theme', 'light')
    } else if (preset === 'editorial-night') {
      document.documentElement.setAttribute('data-family', 'editorial')
      document.documentElement.setAttribute('data-theme', 'dark')
    }
  }

  return render(
    <ThemeProvider>
      <LessonView lessonId="CM-001-L01" />
    </ThemeProvider>
  )
}

describe('TOP-Inspired Three-Column Lesson Reader (M2 Task 05 & 05A)', () => {
  it('1. renders all three structural columns: course syllabus (left), article (center), and table of contents (right) as direct grid children', () => {
    const { container } = renderThreeColumnReader()

    // Outer three-column grid container
    const readerContainer = container.querySelector('.unified-lesson-reader.three-column-reader')
    expect(readerContainer).toBeInTheDocument()

    // 1. LEFT: Course Navigation Sidebar
    const courseNav = screen.getByRole('complementary', { name: /Course syllabus navigation/i })
    expect(courseNav).toBeInTheDocument()
    expect(courseNav).toHaveClass('reader-course-nav')
    expect(courseNav.parentElement).toBe(readerContainer)

    // 2. CENTER: Main Instructional Article
    const article = screen.getByRole('article', { name: /Lesson instructional text/i })
    expect(article).toBeInTheDocument()
    expect(article).toHaveClass('reader-article')
    expect(article.parentElement).toBe(readerContainer)

    // 3. RIGHT: On This Page Table of Contents Sidebar (must NOT be inside left courseNav!)
    const tocSidebar = screen.getByRole('complementary', { name: /Lesson outline navigation/i })
    expect(tocSidebar).toBeInTheDocument()
    expect(tocSidebar).toHaveClass('reader-toc-sidebar')
    expect(tocSidebar.parentElement).toBe(readerContainer)
    expect(courseNav.contains(tocSidebar)).toBe(false)
  })

  it('2. left column displays course title, back link, and highlights active lesson subtly without cramped badge', () => {
    const { container } = renderThreeColumnReader()

    // Course navigation header
    expect(screen.getByRole('heading', { level: 2, name: /Computer Science Foundations/i })).toBeInTheDocument()
    const backToCourseLink = screen.getByRole('link', { name: '← Back to Course' })
    expect(backToCourseLink).toHaveAttribute('href', '#/paths/cs-foundations')

    // Parent Section 1 is automatically expanded
    const sec1Btn = screen.getByRole('button', { name: /Section 1: Digital Beginner & Device Literacy/i })
    expect(sec1Btn).toHaveAttribute('aria-expanded', 'true')

    // Parent Module CM-001 is automatically expanded
    const mod1Btn = screen.getByRole('button', { name: /File and device literacy/i })
    expect(mod1Btn).toHaveAttribute('aria-expanded', 'true')

    // Current lesson is highlighted via aria-current and class
    const currentLessonLinks = screen.getAllByRole('link', { name: /Files, Folders, and Project Organization/i })
    const activeSyllabusLink = currentLessonLinks.find(link => link.getAttribute('aria-current') === 'page')
    expect(activeSyllabusLink).toBeInTheDocument()
    expect(activeSyllabusLink).toHaveClass('module-lesson-link-current')

    // Regression: No oversized/cramped 'CURRENT' badge inside the syllabus link
    expect(container.querySelector('.module-current-badge')).toBeNull()
  })

  it('3. other modules in the course navigation start collapsed and can be expanded independently', () => {
    renderThreeColumnReader()

    // Module 2 inside Section 1 starts collapsed
    const mod2Btn = screen.getByRole('button', { name: /Editor, terminal and browser orientation/i })
    expect(mod2Btn).toHaveAttribute('aria-expanded', 'false')

    // Lessons inside Module 2 are not yet visible
    expect(screen.queryByText(/Distinguish editor, shell, runtime and browser/i)).not.toBeInTheDocument()

    // Click to expand Module 2
    fireEvent.click(mod2Btn)
    expect(mod2Btn).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText(/Distinguish editor, shell, runtime and browser/i)).toBeInTheDocument()

    // Module 1 remains open simultaneously
    const mod1Btn = screen.getByRole('button', { name: /File and device literacy/i })
    expect(mod1Btn).toHaveAttribute('aria-expanded', 'true')

    // Click to collapse Module 2 again
    fireEvent.click(mod2Btn)
    expect(mod2Btn).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByText(/Distinguish editor, shell, runtime and browser/i)).not.toBeInTheDocument()
  })

  it('4. right column lists ONLY the internal lesson headings and preserves SPA route on jump', () => {
    renderThreeColumnReader()

    // Right sidebar contains internal lesson headings
    expect(screen.getByText('IN THIS LESSON')).toBeInTheDocument()
    const overviewLink = screen.getByRole('link', { name: /01\. Lesson Overview/i })
    const checkLink = screen.getByRole('link', { name: /08\. Knowledge Check/i })
    const recapLink = screen.getByRole('link', { name: /10\. Summary & Next/i })

    expect(overviewLink).toBeInTheDocument()
    expect(checkLink).toBeInTheDocument()
    expect(recapLink).toBeInTheDocument()

    // Clicking a section link triggers smooth scroll without breaking SPA hash route
    fireEvent.click(recapLink)
    expect(recapLink).toHaveClass('active')
    expect(window.location.hash).not.toBe('#sec-recap')
  })

  it('5. provides accessible mobile toolbar with buttons to reveal course syllabus and table of contents', () => {
    renderThreeColumnReader()

    // Toolbar buttons exist for compact/mobile viewports
    const courseNavBtn = screen.getByRole('button', { name: /Course Syllabus/i })
    const tocBtn = screen.getByRole('button', { name: /On This Page/i })
    expect(courseNavBtn).toBeInTheDocument()
    expect(tocBtn).toBeInTheDocument()

    // Open mobile syllabus panel
    fireEvent.click(courseNavBtn)
    expect(courseNavBtn).toHaveAttribute('aria-expanded', 'true')
    const mobileSyllabusRegion = screen.getByRole('region', { name: /Mobile course syllabus/i })
    expect(mobileSyllabusRegion).toBeInTheDocument()

    // Close mobile syllabus panel
    const closeBtn = screen.getByRole('button', { name: /Close course syllabus/i })
    fireEvent.click(closeBtn)
    expect(screen.queryByRole('region', { name: /Mobile course syllabus/i })).not.toBeInTheDocument()
  })

  it('6. renders low-emphasis study session status note accurately describing in-memory evaluation', () => {
    renderThreeColumnReader()

    const sessionNote = screen.getByRole('status')
    expect(sessionNote).toBeInTheDocument()
    expect(sessionNote).toHaveClass('session-status-note')
    expect(sessionNote).toHaveTextContent(/Session-Only Practice/i)
    expect(sessionNote).toHaveTextContent(/evaluated in memory for immediate feedback/i)
    expect(sessionNote).toHaveTextContent(/Refreshing this page resets in-memory answer selections/i)
  })

  it('7. expands main-container to wide layout on lesson route in AppShell', () => {
    window.location.hash = '#/lesson/CM-001-L01'
    const { container } = render(
      <ThemeProvider>
        <AppShell />
      </ThemeProvider>
    )

    const mainContainer = container.querySelector('.main-container')
    expect(mainContainer).toHaveClass('main-container-wide')
  })

  it('8. guarantees strict structural and content parity across all four approved theme presets', () => {
    const presets: ThemePresetId[] = [
      'obsidian-dark',
      'technical-light',
      'editorial-parchment',
      'editorial-night',
    ]

    presets.forEach(preset => {
      const { unmount, container } = renderThreeColumnReader(preset)

      // Three-column container parity
      expect(container.querySelector('.unified-lesson-reader.three-column-reader')).not.toBeNull()
      expect(container.querySelector('.reader-course-nav')).not.toBeNull()
      expect(container.querySelector('.reader-article')).not.toBeNull()
      expect(container.querySelector('.reader-toc-sidebar')).not.toBeNull()

      // Header parity
      expect(screen.getByRole('heading', { level: 1, name: /Files, Folders, and Project Organization/i })).toBeInTheDocument()
      expect(screen.getByRole('heading', { level: 2, name: /Why This Topic Matters/i })).toBeInTheDocument()
      expect(screen.getByRole('heading', { level: 2, name: /Computer Science Foundations/i })).toBeInTheDocument()

      unmount()
    })
  })

  it('9. mobile panels start closed by default and can be dismissed via Escape key (M2 Task 05B)', () => {
    renderThreeColumnReader()

    // 1. Mobile panels closed by default
    expect(screen.queryByRole('region', { name: /Mobile course syllabus/i })).not.toBeInTheDocument()
    expect(screen.queryByRole('region', { name: /Mobile on this page table of contents/i })).not.toBeInTheDocument()

    // 2. Open On This Page panel
    const tocBtn = screen.getByRole('button', { name: /On This Page/i })
    fireEvent.click(tocBtn)
    expect(tocBtn).toHaveAttribute('aria-expanded', 'true')
    const mobileTocRegion = screen.getByRole('region', { name: /Mobile on this page table of contents/i })
    expect(mobileTocRegion).toBeInTheDocument()

    // 3. Press Escape key to dismiss
    fireEvent.keyDown(window, { key: 'Escape' })
    expect(screen.queryByRole('region', { name: /Mobile on this page table of contents/i })).not.toBeInTheDocument()
    expect(tocBtn).toHaveAttribute('aria-expanded', 'false')

    // 4. Open Course Syllabus panel
    const courseNavBtn = screen.getByRole('button', { name: /Course Syllabus/i })
    fireEvent.click(courseNavBtn)
    expect(courseNavBtn).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('region', { name: /Mobile course syllabus/i })).toBeInTheDocument()

    // 5. Press Escape key to dismiss Course Syllabus
    fireEvent.keyDown(window, { key: 'Escape' })
    expect(screen.queryByRole('region', { name: /Mobile course syllabus/i })).not.toBeInTheDocument()
    expect(courseNavBtn).toHaveAttribute('aria-expanded', 'false')
  })

  it('10. mobile Course Syllabus drawer renders genuine curriculum sections, collapsible modules, and active lesson link (M2 Task 05C)', () => {
    renderThreeColumnReader()

    const courseNavBtn = screen.getByRole('button', { name: /Course Syllabus/i })
    fireEvent.click(courseNavBtn)

    const mobileCourseRegion = screen.getByRole('region', { name: /Mobile course syllabus/i })
    expect(mobileCourseRegion).toBeInTheDocument()

    // Must contain actual CourseNavSidebar rendered inside
    const navInside = mobileCourseRegion.querySelector('.reader-course-nav')
    expect(navInside).toBeInTheDocument()

    // Real course title
    expect(within(mobileCourseRegion).getByRole('heading', { level: 2, name: /Computer Science Foundations/i })).toBeInTheDocument()

    // Real curriculum sections
    const sectionButtons = within(mobileCourseRegion).getAllByRole('button', { name: /Digital Beginner & Device Literacy|Part 1/i })
    expect(sectionButtons.length).toBeGreaterThan(0)

    // Active lesson identified
    const activeLesson = mobileCourseRegion.querySelector('.module-leaf-current')
    expect(activeLesson).toBeInTheDocument()
    expect(activeLesson).toHaveTextContent(/Files, Folders, and Project Organization/i)

    // Back to Course link
    const backLink = within(mobileCourseRegion).getByRole('link', { name: /Back to Course/i })
    expect(backLink).toBeInTheDocument()
    expect(backLink).toHaveAttribute('href', '#/paths/cs-foundations')
  })

  it('11. closing mobile drawer restores focus to the triggering toolbar button (M2 Task 05C)', () => {
    renderThreeColumnReader()

    const courseNavBtn = screen.getByRole('button', { name: /Course Syllabus/i })
    fireEvent.click(courseNavBtn)
    expect(screen.getByRole('region', { name: /Mobile course syllabus/i })).toBeInTheDocument()

    // Close via close button
    const closeBtn = screen.getByRole('button', { name: /Close course syllabus/i })
    fireEvent.click(closeBtn)

    expect(screen.queryByRole('region', { name: /Mobile course syllabus/i })).not.toBeInTheDocument()
    expect(document.activeElement).toBe(courseNavBtn)

    // Open TOC and close via close button
    const tocBtn = screen.getByRole('button', { name: /On This Page/i })
    fireEvent.click(tocBtn)
    expect(screen.getByRole('region', { name: /Mobile on this page table of contents/i })).toBeInTheDocument()

    const closeTocBtn = screen.getByRole('button', { name: /Close table of contents/i })
    fireEvent.click(closeTocBtn)

    expect(screen.queryByRole('region', { name: /Mobile on this page table of contents/i })).not.toBeInTheDocument()
    expect(document.activeElement).toBe(tocBtn)
  })
})
