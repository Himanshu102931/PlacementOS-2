import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ThemeProvider } from '../context/ThemeContext'
import type { ThemePresetId } from '../types/theme'
import { SubjectsView } from '../views/SubjectsView'

function renderSubjectsView(preset?: ThemePresetId) {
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
      <SubjectsView />
    </ThemeProvider>,
  )
}

describe('SubjectsView & Browse Topics Catalog (M2 Task 04B: Unified Module Accordions)', () => {
  it('1. all divisions and modules start collapsed by default', () => {
    renderSubjectsView()

    // Division headers are visible
    expect(screen.getByRole('heading', { level: 2, name: 'Foundations & Programming' })).toBeInTheDocument()

    // Division toggle is collapsed by default
    const foundationsToggle = document.getElementById('division-heading-foundations-programming') as HTMLButtonElement
    expect(foundationsToggle).toBeInTheDocument()
    expect(foundationsToggle).toHaveAttribute('aria-expanded', 'false')

    // Module cards inside are not rendered while division is collapsed
    expect(screen.queryByRole('heading', { level: 3, name: 'File and device literacy' })).not.toBeInTheDocument()
    expect(document.getElementById('module-btn-CM-001')).not.toBeInTheDocument()
  })

  it('2. expanding a division reveals compact module headings; clicking a module heading reveals lessons without separate View Topics buttons (M2 Task 04B)', () => {
    renderSubjectsView()

    const foundationsToggle = document.getElementById('division-heading-foundations-programming') as HTMLButtonElement

    // 1. Expand the division
    fireEvent.click(foundationsToggle)
    expect(foundationsToggle).toHaveAttribute('aria-expanded', 'true')

    // Now module heading button is visible, collapsed by default
    const cm001Btn = screen.getByRole('button', { name: /File and device literacy/i })
    expect(cm001Btn).toBeInTheDocument()
    expect(cm001Btn).toHaveAttribute('aria-expanded', 'false')

    // Separate "View Topics" or "Hide Topics" buttons MUST NOT exist
    expect(screen.queryByText(/View Topics/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/Hide Topics/i)).not.toBeInTheDocument()

    // Module panel is not rendered yet
    expect(document.getElementById('module-panel-CM-001')).not.toBeInTheDocument()

    // 2. Expand module CM-001 by clicking its heading
    fireEvent.click(cm001Btn)
    expect(cm001Btn).toHaveAttribute('aria-expanded', 'true')

    // Panel is now rendered with lesson rows
    const cm001Panel = document.getElementById('module-panel-CM-001')
    expect(cm001Panel).toBeInTheDocument()

    // Published lesson link is accessible inside expanded panel
    const lessonLink = screen.getByRole('link', { name: /Files, Folders, and Project Organization/i })
    expect(lessonLink).toHaveAttribute('href', '#/lesson/CM-001-L01')

    // 3. Collapse module CM-001 again
    fireEvent.click(cm001Btn)
    expect(cm001Btn).toHaveAttribute('aria-expanded', 'false')
    expect(document.getElementById('module-panel-CM-001')).not.toBeInTheDocument()
  })

  it('3. two independent modules can be expanded and collapsed independently', () => {
    renderSubjectsView()

    // Expand Foundations division
    const foundationsToggle = document.getElementById('division-heading-foundations-programming') as HTMLButtonElement
    fireEvent.click(foundationsToggle)

    const cm001Btn = screen.getByRole('button', { name: /File and device literacy/i })
    const cm002Btn = screen.getByRole('button', { name: /Editor, terminal and browser orientation/i })

    // Open CM-001
    fireEvent.click(cm001Btn)
    expect(cm001Btn).toHaveAttribute('aria-expanded', 'true')
    expect(document.getElementById('module-panel-CM-001')).toBeInTheDocument()

    // Open CM-002
    fireEvent.click(cm002Btn)
    expect(cm002Btn).toHaveAttribute('aria-expanded', 'true')
    expect(document.getElementById('module-panel-CM-002')).toBeInTheDocument()

    // Both remain open simultaneously
    expect(document.getElementById('module-panel-CM-001')).toBeInTheDocument()
    expect(document.getElementById('module-panel-CM-002')).toBeInTheDocument()

    // Close CM-001: CM-002 stays open
    fireEvent.click(cm001Btn)
    expect(document.getElementById('module-panel-CM-001')).not.toBeInTheDocument()
    expect(document.getElementById('module-panel-CM-002')).toBeInTheDocument()
  })

  it('4. Expand All opens all divisions and visible modules, and Collapse All closes them', () => {
    renderSubjectsView()

    const toggleAllBtn = screen.getByRole('button', { name: /Expand all topics/i })
    expect(toggleAllBtn).toBeInTheDocument()

    // Expand all
    fireEvent.click(toggleAllBtn)
    expect(toggleAllBtn).toHaveTextContent('Collapse All')
    expect(document.getElementById('module-panel-CM-001')).toBeInTheDocument()
    expect(document.getElementById('module-panel-CM-002')).toBeInTheDocument()

    // Collapse all
    fireEvent.click(toggleAllBtn)
    expect(toggleAllBtn).toHaveTextContent('Expand All')
    // All modules collapsed and divisions collapsed
    expect(document.getElementById('module-panel-CM-001')).not.toBeInTheDocument()
    expect(document.getElementById('module-panel-CM-002')).not.toBeInTheDocument()
  })

  it('5. search auto-expands matching leaf outcomes without overriding manual collapse', () => {
    renderSubjectsView()

    const searchInput = screen.getByPlaceholderText(/Search subjects, topics, and learning outcomes/i)
    fireEvent.change(searchInput, { target: { value: 'monotonic stack' } })

    // Module CG-07 is surfaced and its division & module are auto-expanded
    expect(screen.getAllByText(/Use monotonic stack and interval patterns on unfamiliar problems/i).length).toBeGreaterThan(0)
    const cg07Panel = document.getElementById('module-panel-CG-07')
    expect(cg07Panel).toBeInTheDocument()

    // User explicitly collapses the auto-expanded module
    const cg07Btn = document.getElementById('module-btn-CG-07') as HTMLButtonElement
    fireEvent.click(cg07Btn)

    // Manual collapse MUST take precedence and stay collapsed
    expect(cg07Btn).toHaveAttribute('aria-expanded', 'false')
    expect(document.getElementById('module-panel-CG-07')).not.toBeInTheDocument()
  })

  it('6. filters by curriculum division and resets properly', () => {
    renderSubjectsView()

    const divisionSelect = screen.getByLabelText(/Category:/i)
    fireEvent.change(divisionSelect, { target: { value: 'dsa' } })

    // Only DSA division is rendered (14 modules)
    expect(screen.getByRole('heading', { level: 2, name: 'Data Structures & Algorithms' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { level: 2, name: 'Core Computer Science' })).not.toBeInTheDocument()

    const statusCounts = document.getElementById('search-results-count')
    expect(statusCounts).toHaveTextContent(/Showing 14 modules/i)

    // Reset filters
    const resetBtn = screen.getByRole('button', { name: /Reset Filters/i })
    fireEvent.click(resetBtn)

    // Full catalog restored
    expect(screen.getByRole('heading', { level: 2, name: 'Core Computer Science' })).toBeInTheDocument()
    expect(statusCounts).toHaveTextContent(/Showing 127 modules \+ 30 supplemental groups/i)
  })

  it('7. accurately distinguishes 127 primary modules from 30 supplemental groups and displays curriculum stats', () => {
    renderSubjectsView()

    // 127 Core Modules counter
    expect(screen.getAllByText('127').length).toBeGreaterThan(0)
    expect(screen.getByText('Core Modules')).toBeInTheDocument()

    // 30 Supplemental Groups counter
    expect(screen.getAllByText('30').length).toBeGreaterThan(0)
    expect(screen.getByText('Supplemental Groups')).toBeInTheDocument()

    // 427 Outcomes counter
    expect(screen.getAllByText('427').length).toBeGreaterThan(0)
    expect(screen.getByText('Learning Outcomes')).toBeInTheDocument()

    // 160 Published Lessons live counter with dynamic grammar and neutral subtitle
    expect(screen.getAllByText('160').length).toBeGreaterThan(0)
    expect(screen.getByText('Published Lessons')).toBeInTheDocument()
    expect(screen.getByText('Available now across the curriculum')).toBeInTheDocument()

    // Free & Open Access policy banner
    expect(screen.getByText(/Free & Open Access Policy/i)).toBeInTheDocument()
    expect(screen.getByText(/Any published lesson in PlacementOS 2.0 can be opened at any time/i)).toBeInTheDocument()
  })

  it('8. does not display raw administrative IDs in learner-facing headers', () => {
    renderSubjectsView()

    // No raw division range codes like "CM-001 – CM-038"
    expect(screen.queryByText(/CM-001 – CM-038/i)).not.toBeInTheDocument()

    // Expand foundations
    const foundationsToggle = document.getElementById('division-heading-foundations-programming') as HTMLButtonElement
    fireEvent.click(foundationsToggle)

    // Module card has data-module-id attribute internally, but does not display "CM-001" as a visible tag
    const moduleCard = document.querySelector('[data-module-id="CM-001"]')
    expect(moduleCard).toBeInTheDocument()
    expect(moduleCard?.querySelector('.module-accordion-title')).toHaveTextContent('File and device literacy')
    expect(moduleCard?.querySelector('.module-id-badge')).toBeNull()
  })

  it('9. guarantees identical catalog structure across all four approved theme presets', () => {
    const presets: ThemePresetId[] = [
      'obsidian-dark',
      'technical-light',
      'editorial-parchment',
      'editorial-night',
    ]

    presets.forEach(preset => {
      const { unmount } = renderSubjectsView(preset)

      // 1. Heading parity
      expect(screen.getByRole('heading', { level: 1, name: /Curriculum Catalog & Knowledge Register/i })).toBeInTheDocument()

      // 2. Division parity (all 6 divisions present)
      expect(screen.getByRole('heading', { level: 2, name: 'Foundations & Programming' })).toBeInTheDocument()
      expect(screen.getByRole('heading', { level: 2, name: 'Core Computer Science' })).toBeInTheDocument()
      expect(screen.getByRole('heading', { level: 2, name: 'Data Structures & Algorithms' })).toBeInTheDocument()
      expect(screen.getByRole('heading', { level: 2, name: 'Campus Placement Core' })).toBeInTheDocument()
      expect(screen.getByRole('heading', { level: 2, name: 'Role-Specific Tracks & Exploration' })).toBeInTheDocument()
      expect(screen.getByRole('heading', { level: 2, name: 'Curriculum Gap Supplements' })).toBeInTheDocument()

      // 3. Stats parity
      expect(screen.getAllByText('127').length).toBeGreaterThan(0)
      expect(screen.getAllByText('30').length).toBeGreaterThan(0)
      expect(screen.getAllByText('427').length).toBeGreaterThan(0)

      unmount()
    })
  }, 15000)
})
