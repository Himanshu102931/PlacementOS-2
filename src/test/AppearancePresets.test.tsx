import { render, screen, act, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { AppShell } from '../components/layout/AppShell'
import {
  FAMILY_STORAGE_KEY,
  THEME_STORAGE_KEY,
  getStoredThemeState,
  setStoredThemeState,
  resolveTheme,
} from '../types/theme'

describe('Appearance Presets & Multi-Design System (Task 01C)', () => {
  beforeEach(() => {
    localStorage.clear()
    window.location.hash = '#/'
    document.documentElement.removeAttribute('data-preset')
    document.documentElement.removeAttribute('data-family')
    document.documentElement.removeAttribute('data-theme')
    document.documentElement.removeAttribute('data-theme-preference')
  })

  afterEach(() => {
    localStorage.clear()
    window.location.hash = ''
    vi.restoreAllMocks()
  })

  it('1. verifies all four approved design presets are selectable and update root DOM attributes', async () => {
    const user = userEvent.setup()
    render(<AppShell />)

    const header = screen.getByRole('banner')
    const trigger = within(header).getByRole('button', { name: /Appearance:/i })

    // Open popover
    await user.click(trigger)
    const radiogroup = screen.getByRole('radiogroup', { name: 'Visual design presets' })
    expect(radiogroup).toBeInTheDocument()

    // 1. Select Obsidian Dark (Studio / Dark)
    const obsidianRadio = within(radiogroup).getByRole('radio', { name: /Obsidian Dark/i })
    await user.click(obsidianRadio)
    expect(document.documentElement.getAttribute('data-preset')).toBe('obsidian-dark')
    expect(document.documentElement.getAttribute('data-family')).toBe('studio')
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')

    // 2. Select Technical Light (Studio / Light)
    await user.click(trigger)
    const techLightRadio = screen.getByRole('radio', { name: /Technical Light/i })
    await user.click(techLightRadio)
    expect(document.documentElement.getAttribute('data-preset')).toBe('technical-light')
    expect(document.documentElement.getAttribute('data-family')).toBe('studio')
    expect(document.documentElement.getAttribute('data-theme')).toBe('light')

    // 3. Select Editorial Parchment (Editorial / Light)
    await user.click(trigger)
    const parchmentRadio = screen.getByRole('radio', { name: /Editorial Parchment/i })
    await user.click(parchmentRadio)
    expect(document.documentElement.getAttribute('data-preset')).toBe('editorial-parchment')
    expect(document.documentElement.getAttribute('data-family')).toBe('editorial')
    expect(document.documentElement.getAttribute('data-theme')).toBe('light')

    // 4. Select Editorial Night (Editorial / Dark)
    await user.click(trigger)
    const nightRadio = screen.getByRole('radio', { name: /Editorial Night/i })
    await user.click(nightRadio)
    expect(document.documentElement.getAttribute('data-preset')).toBe('editorial-night')
    expect(document.documentElement.getAttribute('data-family')).toBe('editorial')
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
  })

  it('2. confirms the selected design updates application presentation consistently between Studio and Editorial', async () => {
    const user = userEvent.setup()
    render(<AppShell />)

    const header = screen.getByRole('banner')
    const trigger = within(header).getByRole('button', { name: /Appearance:/i })

    // Both render canonical title
    expect(screen.getByText('Curriculum Progression & Evidence Architecture')).toBeInTheDocument()

    // Editorial Night active by default: Welcome renders the Broadsheet layout & Taxonomy plate
    expect(document.querySelector('.svg-plate')).toBeInTheDocument()
    expect(screen.getByText(/FIG. 1.0 • PEDAGOGICAL STACK/i)).toBeInTheDocument()
    expect(screen.getByText(/The computer scientist is an artisan of abstractions/i)).toBeInTheDocument()
    expect(document.querySelector('.svg-diagram')).not.toBeInTheDocument()
    expect(screen.queryByText('Pedagogical Standard')).not.toBeInTheDocument()

    // Switch to Obsidian Dark (Studio)
    await user.click(trigger)
    const obsidianRadio = screen.getByRole('radio', { name: /Obsidian Dark/i })
    await user.click(obsidianRadio)

    // Studio active: Welcome renders the Schematic workbench presentation
    expect(screen.getByText('Curriculum Progression & Evidence Architecture')).toBeInTheDocument()
    expect(screen.getByText('Pedagogical Standard')).toBeInTheDocument()
    expect(document.querySelector('.svg-diagram')).toBeInTheDocument()
    expect(document.querySelector('.svg-plate')).not.toBeInTheDocument()
    expect(screen.queryByText(/FIG. 1.0 • PEDAGOGICAL STACK/i)).not.toBeInTheDocument()
  })

  it('3. confirms selection persists across remount/refresh when storage is available', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<AppShell />)

    const header = screen.getByRole('banner')
    const trigger = within(header).getByRole('button', { name: /Appearance:/i })

    // Select Editorial Night
    await user.click(trigger)
    const nightRadio = screen.getByRole('radio', { name: /Editorial Night/i })
    await user.click(nightRadio)

    expect(localStorage.getItem(FAMILY_STORAGE_KEY)).toBe('editorial')
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark')

    // Simulate page refresh / remount
    unmount()
    render(<AppShell />)

    expect(document.documentElement.getAttribute('data-preset')).toBe('editorial-night')
    expect(document.documentElement.getAttribute('data-family')).toBe('editorial')
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
  })

  it('4. confirms System mode follows OS appearance within the active family', () => {
    // Studio family in System mode
    expect(resolveTheme('system', true)).toBe('dark')
    expect(resolveTheme('system', false)).toBe('light')

    // Verify stored state behavior
    setStoredThemeState('editorial', 'system')
    const stored = getStoredThemeState()
    expect(stored.family).toBe('editorial')
    expect(stored.mode).toBe('system')
  })

  it('5. preserves compatibility with existing legacy theme preferences', () => {
    // If a returning user had 'dark' in localStorage from Task 01A
    localStorage.setItem(THEME_STORAGE_KEY, 'dark')
    const state = getStoredThemeState()
    expect(state.mode).toBe('dark')
    expect(state.family).toBe('studio') // gracefully defaults to studio

    // If a returning user had 'light'
    localStorage.setItem(THEME_STORAGE_KEY, 'light')
    const stateLight = getStoredThemeState()
    expect(stateLight.mode).toBe('light')
    expect(stateLight.family).toBe('studio')
  })

  it('6. safely handles blocked or throwing localStorage without crashing', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('SecurityError: The operation is insecure.')
    })

    const state = getStoredThemeState()
    expect(state.family).toBe('editorial')
    expect(state.mode).toBe('dark')
    expect(state.storageAvailable).toBe(false)
  })

  it('7. synchronizes theme selection between Header popover and Settings view', async () => {
    const user = userEvent.setup()
    render(<AppShell />)

    // Navigate to Settings
    act(() => {
      window.location.hash = '#/settings'
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    })

    const mainEl = screen.getByRole('main')
    const settingsRadiogroup = within(mainEl).getByRole('radiogroup', { name: 'Visual design presets' })
    const obsidianRadio = within(settingsRadiogroup).getByRole('radio', { name: /Obsidian Dark/i })

    // Select Obsidian Dark in Settings
    await user.click(obsidianRadio)
    expect(obsidianRadio).toHaveAttribute('aria-checked', 'true')
    expect(document.documentElement.getAttribute('data-preset')).toBe('obsidian-dark')

    // Header trigger reflects Obsidian Dark
    const header = screen.getByRole('banner')
    const trigger = within(header).getByRole('button', { name: /Obsidian Dark/i })
    expect(trigger).toBeInTheDocument()
  })

  it('8. supports keyboard accessibility, Escape to close, and focus restoration', async () => {
    const user = userEvent.setup()
    render(<AppShell />)

    const header = screen.getByRole('banner')
    const trigger = within(header).getByRole('button', { name: /Appearance:/i })
    expect(trigger).toHaveAttribute('aria-expanded', 'false')

    // Open popover
    trigger.focus()
    await user.keyboard('{Enter}')
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('dialog', { name: 'Appearance presets' })).toBeInTheDocument()

    // Press Escape to dismiss
    await user.keyboard('{Escape}')
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('dialog', { name: 'Appearance presets' })).not.toBeInTheDocument()
    expect(document.activeElement).toBe(trigger)
  })

  it('9. preserves the skip-link fix and route navigation integrity', async () => {
    window.location.hash = '#/subjects'
    const user = userEvent.setup()
    render(<AppShell />)

    // Document active element begins on body
    expect(document.activeElement).toBe(document.body)

    // First user Tab lands on skip link with Enter hint
    await user.tab()
    const skipLink = screen.getByRole('link', { name: /Skip to main content/i })
    expect(document.activeElement).toBe(skipLink)
    expect(within(skipLink).getByText(/Press Enter ↵/i)).toBeInTheDocument()

    // Activating skip link focuses main landmark without breaking URL
    await user.keyboard('{Enter}')
    const mainEl = screen.getByRole('main')
    expect(document.activeElement).toBe(mainEl)
    expect(window.location.hash).toBe('#/subjects')
  })

  it('10. verifies strict content parity across all four visual presets', async () => {
    const user = userEvent.setup()
    const { container, unmount } = render(<AppShell />)

    const presetsToTest: Array<{ name: string; preset: string; family: string; theme: string }> = [
      { name: 'Obsidian Dark', preset: 'obsidian-dark', family: 'studio', theme: 'dark' },
      { name: 'Technical Light', preset: 'technical-light', family: 'studio', theme: 'light' },
      { name: 'Editorial Parchment', preset: 'editorial-parchment', family: 'editorial', theme: 'light' },
      { name: 'Editorial Night', preset: 'editorial-night', family: 'editorial', theme: 'dark' },
    ]

    for (const item of presetsToTest) {
      const header = screen.getByRole('banner')
      const trigger = within(header).getByRole('button', { name: /Appearance:/i })
      await user.click(trigger)
      const radio = screen.getByRole('radio', { name: new RegExp(item.name, 'i') })
      await user.click(radio)

      // 1. Hero Title & Lead parity
      expect(
        screen.getByRole('heading', { level: 1, name: /Master Computer Science & Prepare for Tech Placements/i })
      ).toBeInTheDocument()
      expect(
        screen.getByText(/A structured, non-AI learning platform for beginners and college students/i)
      ).toBeInTheDocument()

      // 2. Guarantee Pills — all three canonical strings present in at least one element
      expect(screen.getAllByText(/Zero compulsory diagnostics/i).length).toBeGreaterThanOrEqual(1)
      expect(screen.getAllByText(/Local-first by design/i).length).toBeGreaterThanOrEqual(1)
      expect(screen.getByText(/Structured non-AI curriculum/i)).toBeInTheDocument()
      // Premature persistence claim must NOT appear
      expect(screen.queryByText(/100% Local-first persistence/i)).not.toBeInTheDocument()

      // 3. Learning pathways parity — canonical pathway titles and descriptions
      expect(screen.getByRole('heading', { level: 2, name: 'Start Foundations' })).toBeInTheDocument()
      expect(
        screen.getByText(/Build fundamental computational literacy, understand machine models, and learn programming logic/i)
      ).toBeInTheDocument()

      expect(screen.getByRole('heading', { level: 2, name: 'Browse Subjects' })).toBeInTheDocument()
      expect(
        screen.getByText(/Examine the 127 planned curriculum modules across programming, computer systems, databases, and algorithms/i)
      ).toBeInTheDocument()

      expect(screen.getByRole('heading', { level: 2, name: 'Explore Career Paths' })).toBeInTheDocument()
      expect(
        screen.getByText(/Preview 5 specialized career tracks \(Frontend, Backend, Full-Stack, Data, Systems\)/i)
      ).toBeInTheDocument()

      // 4. Canonical diagram title — same in both Studio and Editorial
      expect(screen.getByText('Curriculum Progression & Evidence Architecture')).toBeInTheDocument()

      // 5. Canonical layer titles - full canonical title exposed via data-layer-title on both Studio and Editorial.
      // Studio renders shortTitle visually; full title lives in data-layer-title for content-parity verification.
      const diagramEl2 = container.querySelector('.svg-diagram, .svg-plate')
      const layerBitsEl = diagramEl2?.querySelector('[data-layer-id="layer-bits-logic"]')
      const layerArchEl = diagramEl2?.querySelector('[data-layer-id="layer-architecture-memory"]')
      const layerSysEl = diagramEl2?.querySelector('[data-layer-id="layer-systems-abstractions"]')
      expect(layerBitsEl?.getAttribute('data-layer-title') ?? '').toMatch(/Bits, Logic/i)
      expect(layerArchEl?.getAttribute('data-layer-title') ?? '').toMatch(/Architecture/)
      expect(layerSysEl?.getAttribute('data-layer-title') ?? '').toMatch(/Systems/)

      // 6. All four evidence tiers from the canonical model must appear in both designs
      expect(screen.getByText(/Evidence Provenance Framework/i)).toBeInTheDocument()

      // Tier names present in SVG (data-tier-id attributes verify canonical IDs render)
      const svg = container.querySelector('.svg-diagram, .svg-plate')
      expect(svg).toBeInTheDocument()
      expect(svg?.querySelector('[data-tier-id="t1"]')).toBeInTheDocument()
      expect(svg?.querySelector('[data-tier-id="t2"]')).toBeInTheDocument()
      expect(svg?.querySelector('[data-tier-id="t3"]')).toBeInTheDocument()
      expect(svg?.querySelector('[data-tier-id="t4"]')).toBeInTheDocument()

      // 7. Canonical layer IDs rendered in SVG (prerequisite edges present in Studio)
      const diagramSvg = container.querySelector('.svg-diagram, .svg-plate')
      expect(diagramSvg?.querySelector('[data-layer-id="layer-bits-logic"]')).toBeInTheDocument()
      expect(diagramSvg?.querySelector('[data-layer-id="layer-architecture-memory"]')).toBeInTheDocument()
      expect(diagramSvg?.querySelector('[data-layer-id="layer-systems-abstractions"]')).toBeInTheDocument()

      // 8. Prerequisite edges visible in Studio SVG only
      if (item.family === 'studio') {
        expect(diagramSvg?.querySelector('[data-edge-from="layer-bits-logic"][data-edge-to="layer-architecture-memory"]')).toBeInTheDocument()
        expect(diagramSvg?.querySelector('[data-edge-from="layer-architecture-memory"][data-edge-to="layer-systems-abstractions"]')).toBeInTheDocument()
      }

      // 9. Honest Status Disclosure — same across all presets
      expect(screen.getByText('Curriculum & Milestone Disclosure')).toBeInTheDocument()
      expect(screen.getByText('127 modules')).toBeInTheDocument()
      expect(screen.getByText('427 leaf outcomes')).toBeInTheDocument()
      expect(screen.getByText(/Verified M1 Setup:/i)).toBeInTheDocument()
      expect(screen.getByText('daf7182')).toBeInTheDocument()

      // 10. Premature feature claims must NOT appear anywhere
      expect(screen.queryByText(/Active Topology/i)).not.toBeInTheDocument()
      expect(screen.queryByText(/Evidence Verification Bus/i)).not.toBeInTheDocument()
      expect(screen.queryByText('PROVEN')).not.toBeInTheDocument()
    }

    unmount()
  })

  it('11. verifies responsive diagram scroll container contract', () => {
    const { container } = render(<AppShell />)

    const scrollContainer = container.querySelector('.diagram-scroll-container')
    expect(scrollContainer).toBeInTheDocument()

    // Accessible container attributes
    const svg = scrollContainer?.querySelector('svg')
    expect(svg).toBeInTheDocument()
    expect(svg).toHaveAttribute('viewBox')
    expect(svg?.getAttribute('viewBox')).toMatch(/^0 0 520 \d{3}$/)
  })
  it('12. verifies responsive container containment and sticky-header skip contract', async () => {
    const user = userEvent.setup()
    const { container } = render(<AppShell />)

    // Main landmark container exists with proper id and tabIndex
    const mainEl = container.querySelector('#main-content')
    expect(mainEl).toBeInTheDocument()
    expect(mainEl).toHaveClass('app-main')
    expect(mainEl).toHaveAttribute('tabIndex', '-1')

    // Diagram container is wrapped inside card structure
    const cardEl = container.querySelector('.schematic-card, .editorial-plate-card')
    expect(cardEl).toBeInTheDocument()
    const scrollContainer = cardEl?.querySelector('.diagram-scroll-container')
    expect(scrollContainer).toBeInTheDocument()

    // Skip link activates without error and targets main
    const skipLink = screen.getByRole('link', { name: /Skip to main content/i })
    await user.click(skipLink)
    expect(document.activeElement).toBe(mainEl)
  })
})
