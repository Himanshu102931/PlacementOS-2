import { describe, expect, it, beforeEach } from 'vitest'
import { render, screen, act, fireEvent } from '@testing-library/react'
import { AppShell } from '../components/layout/AppShell'
import { THEME_PRESETS, type ThemePresetId } from '../types/theme'
import { seedLessonCache } from '../data/lessons'
import { LESSON_CM001_L01 } from '../data/lessons/cm001L01'

describe('Lesson Reader Presets, Navigation & Unified Layout Parity', () => {
  beforeEach(() => {
    seedLessonCache(LESSON_CM001_L01)
  })
  it('discovers and navigates to the first lesson from the Foundations view', () => {
    render(<AppShell />)

    // Navigate to Foundations
    act(() => {
      window.location.hash = '#/foundations'
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    })

    // Featured first lesson card is present
    expect(screen.getByText(/FIRST PRODUCTION LESSON READY/i)).toBeInTheDocument()
    expect(screen.getByText(/Files, Folders, and Project Organization/i)).toBeInTheDocument()

    const startLessonLink = screen.getByRole('link', { name: /Start First Lesson/i })
    expect(startLessonLink).toHaveAttribute('href', '#/lesson/CM-001-L01')

    // Navigate to lesson
    act(() => {
      window.location.hash = '#/lesson/CM-001-L01'
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    })

    // Lesson Reader view is rendered
    expect(screen.getByText(/Why This Topic Matters/i)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Guided Understanding Check/i })).toBeInTheDocument()

    // Can return to Foundations via action button
    const returnLink = screen.getByRole('link', { name: /Return to Foundations/i })
    expect(returnLink).toHaveAttribute('href', '#/foundations')
  })

  it('guarantees identical page structure, layout, and educational content across all four approved visual presets', () => {
    const presetIds: ThemePresetId[] = [
      'obsidian-dark',
      'technical-light',
      'editorial-parchment',
      'editorial-night',
    ]

    for (const presetId of presetIds) {
      const preset = THEME_PRESETS[presetId]

      // Set localStorage to preset
      window.localStorage.setItem('placementos_design_family', preset.family)
      window.localStorage.setItem('placementos_theme', preset.mode)

      const { container, unmount } = render(<AppShell />)

      // Open canonical lesson
      act(() => {
        window.location.hash = '#/lesson/CM-001-L01'
        window.dispatchEvent(new HashChangeEvent('hashchange'))
      })

      // 1. Unified layout container present across ALL presets
      const unifiedReader = container.querySelector('.unified-lesson-reader')
      expect(unifiedReader).not.toBeNull()

      // 2. Shared sidebar layout present across ALL presets
      const sidebar = container.querySelector('.reader-sidebar')
      expect(sidebar).not.toBeNull()
      expect(screen.getByLabelText(/Lesson outline navigation/i)).toBeInTheDocument()
      expect(screen.getByText(/LESSON OUTLINE/i)).toBeInTheDocument()
      expect(screen.getByText(/PREREQUISITE CHAIN/i)).toBeInTheDocument()

      // 3. Shared article layout present across ALL presets
      const article = container.querySelector('.reader-article')
      expect(article).not.toBeNull()

      // 4. Identical lesson title and objectives
      expect(
        screen.getAllByText(/File and device literacy/i).length,
      ).toBeGreaterThanOrEqual(1)

      // 5. Shared epigraph
      expect(
        screen.getByText(/A place for everything, and everything in its place/i),
      ).toBeInTheDocument()

      // 6. Shared session-only status notice
      expect(
        screen.getByText(/Formative Learning Mode:/i),
      ).toBeInTheDocument()

      // 7. Identical core conceptual explanations & definitions
      expect(
        screen.getByText(/The Mobile Office Box vs\. Fixed Room Addresses/i),
      ).toBeInTheDocument()
      expect(
        screen.getByText(/In a physical container, a human can notice a misplaced folder/i),
      ).toBeInTheDocument()

      // 8. Identical worked example
      expect(
        screen.getByText(/Worked Example: Resolving Paths Across Project Subfolders/i),
      ).toBeInTheDocument()
      expect(
        screen.getByText(/In `styles\/style\.css`, set `avatar\.png` as a background pattern\./i),
      ).toBeInTheDocument()

      // 9. Identical guided check question and options
      expect(
        screen.getByText(/Which relative path correctly points to the configuration file\?/i),
      ).toBeInTheDocument()
      expect(screen.getByTestId('check-option-opt-b')).toBeInTheDocument()

      // 10. Identical independent practice
      expect(
        screen.getByText(/Independent Practice: Multi-Level Directory Traversal/i),
      ).toBeInTheDocument()
      expect(
        screen.getByText(/Accurately calculates directory nesting depth from a sub-subfolder/i),
      ).toBeInTheDocument()

      // 11. Substantive architectural/system notes present in ALL presets
      expect(screen.getByText(/Multics Heritage/i)).toBeInTheDocument()
      expect(screen.getByText(/The Filesystem Root/i)).toBeInTheDocument()
      expect(screen.getByText(/Forward Slash Universality/i)).toBeInTheDocument()

      // 12. Structural schematic diagram present in ALL presets
      expect(screen.getByText(/Project Structure Schematic/i)).toBeInTheDocument()

      // 13. Audit colophon present in ALL presets
      expect(screen.getByLabelText(/Editorial and rights audit/i)).toBeInTheDocument()

      unmount()
    }
  })

  it('handles in-page section jumps smoothly without breaking SPA hash route', () => {
    render(<AppShell />)

    act(() => {
      window.location.hash = '#/lesson/CM-001-L01'
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    })

    // Click on summary link in outline
    const recapOutlineLink = screen.getByRole('link', { name: /10\. Summary & Next/i })
    expect(recapOutlineLink).toBeInTheDocument()

    fireEvent.click(recapOutlineLink)

    // Route remains on lesson without being mangled to an unhandled hash
    expect(window.location.hash).toMatch(/#\/lesson\/CM-001-L01/)
  })

  it('preserves skip-to-content focus management when on the lesson reader route', () => {
    render(<AppShell />)

    act(() => {
      window.location.hash = '#/lesson/CM-001-L01'
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    })

    const skipLink = screen.getByRole('link', { name: /Skip to main content/i })
    expect(skipLink).toBeInTheDocument()

    // Trigger skip link
    fireEvent.click(skipLink)

    // Main landmark should receive focus
    const mainContent = document.getElementById('main-content')
    expect(document.activeElement).toBe(mainContent)

    // Route remains intact
    expect(window.location.hash).toBe('#/lesson/CM-001-L01')
  })
})
