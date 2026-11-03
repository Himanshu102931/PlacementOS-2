import { describe, expect, it, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AppShell } from '../components/layout/AppShell'
import { THEME_PRESETS, type ThemePresetId } from '../types/theme'

describe('PathsView & TOP-Inspired Course Syllabus (M2 Task 04A)', () => {
  beforeEach(() => {
    localStorage.clear()
    window.location.hash = '#/'
  })

  it('1. renders All Paths screen with prominently recommended CS Foundations path and role tracks', () => {
    window.location.hash = '#/paths'
    render(<AppShell />)

    expect(
      screen.getByRole('heading', { name: /Explore Learning Paths/i, level: 1 })
    ).toBeInTheDocument()

    // Recommended CS Foundations card
    const recommendedBadge = screen.getByText(/Recommended Starting Point/i)
    expect(recommendedBadge).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /Computer Science Foundations/i, level: 2 })
    ).toBeInTheDocument()

    // Additional specialized role tracks
    expect(screen.getByRole('heading', { name: /Frontend Engineering Track/i, level: 2 })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Backend Engineering Track/i, level: 2 })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Full-Stack Engineering Track/i, level: 2 })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Data Analyst Track/i, level: 2 })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Applied Machine Learning Track/i, level: 2 })).toBeInTheDocument()

    // Explore buttons exist on every card
    const exploreButtons = screen.getAllByRole('link', { name: /Explore .* syllabus/i })
    expect(exploreButtons.length).toBeGreaterThanOrEqual(6)
  })

  it('2. navigates from All Paths to Course Syllabus when clicking Explore', async () => {
    window.location.hash = '#/paths'
    const user = userEvent.setup()
    render(<AppShell />)

    const csExploreLink = screen.getByRole('link', {
      name: /Explore Computer Science Foundations syllabus/i,
    })
    expect(csExploreLink).toHaveAttribute('href', '#/paths/cs-foundations')

    await user.click(csExploreLink)

    // Syllabus view rendered
    expect(
      screen.getByRole('heading', { name: /Computer Science Foundations/i, level: 1 })
    ).toBeInTheDocument()

    // Prior knowledge notice is present
    expect(screen.getByText(/Prior Knowledge & Universal Access/i)).toBeInTheDocument()
    expect(screen.getByText(/Built from scratch for beginners/i)).toBeInTheDocument()
    expect(screen.getByText(/Prerequisites are educational recommendations, not access restrictions/i)).toBeInTheDocument()
  })

  it('3. syllabus sections start expanded by default, displaying collapsed module headings (M2 Task 04B)', () => {
    window.location.hash = '#/paths/cs-foundations'
    render(<AppShell />)

    // Section headers are visible and expanded
    const section1Btn = screen.getByRole('button', { name: /Section 1: Digital Beginner & Device Literacy/i })
    expect(section1Btn).toHaveAttribute('aria-expanded', 'true')

    // Module headings inside Section 1 are visible, but start COLLAPSED by default
    const fileModBtn = screen.getByRole('button', { name: 'File and device literacy' })
    expect(fileModBtn).toBeInTheDocument()
    expect(fileModBtn).toHaveAttribute('aria-expanded', 'false')

    // Lesson row inside the collapsed module is NOT rendered yet
    expect(screen.queryByRole('link', { name: /Files, Folders, and Project Organization/i })).not.toBeInTheDocument()
  })

  it('4. clicking a module heading reveals its lessons; clicking again collapses them (M2 Task 04B)', async () => {
    window.location.hash = '#/paths/cs-foundations'
    const user = userEvent.setup()
    render(<AppShell />)

    const fileModBtn = screen.getByRole('button', { name: 'File and device literacy' })
    expect(fileModBtn).toHaveAttribute('aria-expanded', 'false')

    // Click 1: expands module and reveals its lessons
    await user.click(fileModBtn)
    expect(fileModBtn).toHaveAttribute('aria-expanded', 'true')

    const publishedLessonLink = screen.getByRole('link', {
      name: /Files, Folders, and Project Organization/i,
    })
    expect(publishedLessonLink).toBeInTheDocument()
    expect(publishedLessonLink).toHaveAttribute('href', '#/lesson/CM-001-L01')

    // Click 2: collapses module and hides lessons
    await user.click(fileModBtn)
    expect(fileModBtn).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('link', { name: /Files, Folders, and Project Organization/i })).not.toBeInTheDocument()
  })

  it('5. allows independent section expansion and collapsing without interfering with others', async () => {
    window.location.hash = '#/paths/cs-foundations'
    const user = userEvent.setup()
    render(<AppShell />)

    const section1Btn = screen.getByRole('button', { name: /Section 1: Digital Beginner & Device Literacy/i })
    const section2Btn = screen.getByRole('button', { name: /Section 2: Computational Thinking & State/i })

    // Both start expanded
    expect(section1Btn).toHaveAttribute('aria-expanded', 'true')
    expect(section2Btn).toHaveAttribute('aria-expanded', 'true')

    // Collapse section 1 only
    await user.click(section1Btn)
    expect(section1Btn).toHaveAttribute('aria-expanded', 'false')
    expect(section2Btn).toHaveAttribute('aria-expanded', 'true')
  })

  it('6. Expand All expands every section and module, and Collapse All collapses them', async () => {
    window.location.hash = '#/paths/cs-foundations'
    const user = userEvent.setup()
    render(<AppShell />)

    const collapseAllBtn = screen.getByRole('button', { name: /Collapse all syllabus sections/i })
    const expandAllBtn = screen.getByRole('button', { name: /Expand all syllabus sections/i })

    // Collapse All
    await user.click(collapseAllBtn)
    const sectionButtons = screen.getAllByRole('button', { name: /Section \d+:/i })
    sectionButtons.forEach(btn => {
      expect(btn).toHaveAttribute('aria-expanded', 'false')
    })

    // Expand All
    await user.click(expandAllBtn)
    sectionButtons.forEach(btn => {
      expect(btn).toHaveAttribute('aria-expanded', 'true')
    })
    // Module is also expanded
    const fileModBtn = screen.getByRole('button', { name: 'File and device literacy' })
    expect(fileModBtn).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('link', { name: /Files, Folders, and Project Organization/i })).toBeInTheDocument()
  })

  it('7. accurately differentiates published lessons from planned topics with minimal TOP-style links', async () => {
    window.location.hash = '#/paths/cs-foundations'
    const user = userEvent.setup()
    render(<AppShell />)

    // Expand module
    const fileModBtn = screen.getByRole('button', { name: 'File and device literacy' })
    await user.click(fileModBtn)

    // Published lesson has clean title link with book icon and direct reader route
    const publishedLessonLink = screen.getByRole('link', {
      name: /Files, Folders, and Project Organization/i,
    })
    expect(publishedLessonLink).toHaveAttribute('href', '#/lesson/CM-001-L01')

    // Planned topic has understated typography and (Planned) label without working link
    const plannedBadges = screen.getAllByText(/\(Planned\)/i)
    expect(plannedBadges.length).toBeGreaterThan(0)

    // No garish per-row status buttons like "Start Lesson" or "Active Lesson Live"
    expect(screen.queryByText(/Active Lesson Live/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/Planned Module/i)).not.toBeInTheDocument()
  })

  it('8. provides navigation back to All Paths and to Browse All Topics', () => {
    window.location.hash = '#/paths/cs-foundations'
    render(<AppShell />)

    const backToPathsLink = screen.getByRole('link', { name: /← All Paths/i })
    expect(backToPathsLink).toHaveAttribute('href', '#/paths')

    const browseTopicsLink = screen.getByRole('link', { name: /Browse All Topics/i })
    expect(browseTopicsLink).toHaveAttribute('href', '#/subjects')
  })

  it('9. guarantees strict four-theme structural parity for Paths and Syllabus views', () => {
    const presetIds: ThemePresetId[] = [
      'obsidian-dark',
      'technical-light',
      'editorial-parchment',
      'editorial-night',
    ]

    for (const presetId of presetIds) {
      const preset = THEME_PRESETS[presetId]
      window.localStorage.setItem('placementos_design_family', preset.family)
      window.localStorage.setItem('placementos_appearance_mode', preset.mode)
      window.localStorage.setItem('placementos_follow_os', 'false')

      window.location.hash = '#/paths/cs-foundations'
      const { unmount } = render(<AppShell />)

      // Identical headings, sections, buttons across all 4 presets
      expect(screen.getByRole('heading', { name: /Computer Science Foundations/i, level: 1 })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: /Section 1: Digital Beginner & Device Literacy/i })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: /Expand all syllabus sections/i })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: /Collapse all syllabus sections/i })).toBeInTheDocument()

      unmount()
    }
  })

  it('10. verifies that no prominent CM-xxx or DIG-xxx identifiers dominate learner-facing headings', () => {
    window.location.hash = '#/paths/cs-foundations'
    render(<AppShell />)

    // Verify course title and section titles are purely human-readable
    expect(screen.getByRole('heading', { name: /Computer Science Foundations/i, level: 1 })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Section 1: Digital Beginner & Device Literacy/i })).toBeInTheDocument()

    // No learner-facing headings containing "CM-001" or "DIG-01"
    const headings = screen.getAllByRole('heading')
    headings.forEach(heading => {
      expect(heading.textContent).not.toMatch(/\bCM-\d{3}\b/)
      expect(heading.textContent).not.toMatch(/\bDIG-\d{2}\b/)
    })
  })
})
