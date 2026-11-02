import { StrictMode } from 'react'
import { render, screen, act, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { AppShell } from '../components/layout/AppShell'

describe('AppShell layout, landmarks, and navigation', () => {
  beforeEach(() => {
    localStorage.clear()
    window.location.hash = '#/'
  })

  afterEach(() => {
    localStorage.clear()
    window.location.hash = ''
    vi.restoreAllMocks()
  })

  it('renders standard semantic landmarks', () => {
    render(<AppShell />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Primary navigation' })).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('ensures first Tab on fresh page load reaches the Skip to main content link without hijacking', async () => {
    window.location.hash = '#/subjects'
    const user = userEvent.setup()
    render(<AppShell />)

    // Document active element begins on body, NOT hijacked by any view
    expect(document.activeElement).toBe(document.body)

    // First user Tab press
    await user.tab()

    // Focus lands on the skip link
    const skipLink = screen.getByRole('link', { name: /Skip to main content/i })
    expect(document.activeElement).toBe(skipLink)

    // Activating the skip link moves focus to main content
    await user.keyboard('{Enter}')
    const mainElement = screen.getByRole('main')
    expect(document.activeElement).toBe(mainElement)

    // Next Tab moves to first interactive control inside main content (the breadcrumb link)
    await user.tab()
    const breadcrumbLink = within(mainElement).getByRole('link', { name: 'Welcome' })
    expect(document.activeElement).toBe(breadcrumbLink)
  })

  it('maintains correct initial focus on fresh load under React StrictMode (preventing double-mount focus hijacking)', async () => {
    window.location.hash = '#/subjects'
    const user = userEvent.setup()
    render(
      <StrictMode>
        <AppShell />
      </StrictMode>,
    )

    // Under StrictMode, initial mount double-fires effects.
    // Active element must remain on document.body and NOT be hijacked to <main> or any child.
    expect(document.activeElement).toBe(document.body)

    // First user Tab press reaches the skip link
    await user.tab()
    const skipLink = screen.getByRole('link', { name: /Skip to main content/i })
    expect(document.activeElement).toBe(skipLink)

    // Activating skip link focuses main content
    await user.keyboard('{Enter}')
    const mainElement = screen.getByRole('main')
    expect(document.activeElement).toBe(mainElement)

    // Subsequent Tab reaches first interactive element in main (the breadcrumb link)
    await user.tab()
    const breadcrumbLink = within(mainElement).getByRole('link', { name: 'Welcome' })
    expect(document.activeElement).toBe(breadcrumbLink)
  })

  it('manages focus and scroll correctly on user-initiated route transitions under React StrictMode', async () => {
    window.location.hash = '#/subjects'
    const scrollToSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
    const user = userEvent.setup()
    render(
      <StrictMode>
        <AppShell />
      </StrictMode>,
    )

    // On initial mount under StrictMode, focus must not be on main
    expect(document.activeElement).toBe(document.body)
    scrollToSpy.mockClear()

    // Learner clicks link from bottom of subjects view to navigate to careers
    const exploreCareersButton = screen.getByRole('link', {
      name: /Explore Career Paths →/i,
    })
    await user.click(exploreCareersButton)

    // Genuine route change occurs:
    expect(
      screen.getByRole('heading', {
        name: /Explore Career Paths & Roles/i,
        level: 1,
      }),
    ).toBeInTheDocument()

    // 1. Scroll window to top
    expect(scrollToSpy).toHaveBeenCalledWith(0, 0)

    // 2. Main landmark is focused for keyboard & screen reader continuity
    const mainElement = screen.getByRole('main')
    expect(document.activeElement).toBe(mainElement)

    scrollToSpy.mockRestore()
  })

  it('provides a functional skip-to-content link that targets #main-content without breaking routes', async () => {
    const user = userEvent.setup()
    render(<AppShell />)

    const skipLink = screen.getByRole('link', { name: /Skip to main content/i })
    expect(skipLink).toBeInTheDocument()
    expect(skipLink).toHaveAttribute('href', '#main-content')

    const mainElement = screen.getByRole('main')
    expect(mainElement).toHaveAttribute('id', 'main-content')

    // Click skip link
    await user.click(skipLink)

    // Focus is transferred to main element
    expect(document.activeElement).toBe(mainElement)

    // Active route remains welcome view
    expect(
      screen.getByRole('heading', {
        name: /Master Computer Science & Prepare for Tech Placements/i,
      }),
    ).toBeInTheDocument()
  })

  it('preserves route on skip-link activation and subsequent reload (exact 6-step verification)', async () => {
    // 1. Open #/subjects
    window.location.hash = '#/subjects'
    const user = userEvent.setup()
    const { unmount } = render(<AppShell />)

    expect(
      screen.getByRole('heading', {
        name: /Curriculum Catalog & Knowledge Register/i,
        level: 1,
      }),
    ).toBeInTheDocument()

    // 2. Press Tab and activate "Skip to main content"
    const skipLink = screen.getByRole('link', { name: /Skip to main content/i })
    skipLink.focus()
    expect(document.activeElement).toBe(skipLink)

    await user.keyboard('{Enter}')

    // 3. Verify keyboard focus moves to main content
    const mainElement = screen.getByRole('main')
    expect(document.activeElement).toBe(mainElement)

    // 4. Verify the route remains Subjects
    expect(
      screen.getByRole('heading', {
        name: /Curriculum Catalog & Knowledge Register/i,
        level: 1,
      }),
    ).toBeInTheDocument()
    expect(window.location.hash).toBe('#/subjects')

    // 5. Refresh the page (simulate unmount and remount with current window.location.hash)
    unmount()
    render(<AppShell />)

    // 6. Verify Subjects remains selected
    expect(
      screen.getByRole('heading', {
        name: /Curriculum Catalog & Knowledge Register/i,
        level: 1,
      }),
    ).toBeInTheDocument()
    const primaryNav = screen.getByRole('navigation', { name: 'Primary navigation' })
    expect(within(primaryNav).getByRole('link', { name: 'Browse Subjects' })).toHaveAttribute(
      'aria-current',
      'page',
    )
  })

  it('scrolls to top and moves focus logically when navigating from the bottom of a view', async () => {
    window.location.hash = '#/subjects'
    const scrollToSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
    const user = userEvent.setup()
    render(<AppShell />)

    // Find the bottom action link "Explore Career Paths ->"
    const exploreCareersButton = screen.getByRole('link', {
      name: /Explore Career Paths →/i,
    })
    expect(exploreCareersButton).toBeInTheDocument()

    // Click link from bottom of subjects view
    await user.click(exploreCareersButton)

    // View updates to Careers
    expect(
      screen.getByRole('heading', {
        name: /Explore Career Paths & Roles/i,
        level: 1,
      }),
    ).toBeInTheDocument()

    // scrollTo was called with (0, 0)
    expect(scrollToSpy).toHaveBeenCalledWith(0, 0)

    // Main landmark is focused
    const mainElement = screen.getByRole('main')
    expect(document.activeElement).toBe(mainElement)

    scrollToSpy.mockRestore()
  })

  it('renders primary navigation items with correct active state', () => {
    render(<AppShell />)

    const primaryNav = screen.getByRole('navigation', { name: 'Primary navigation' })
    const welcomeLink = within(primaryNav).getByRole('link', { name: 'Welcome' })
    const foundationsLink = within(primaryNav).getByRole('link', { name: 'Foundations' })
    const subjectsLink = within(primaryNav).getByRole('link', { name: 'Browse Subjects' })
    const careersLink = within(primaryNav).getByRole('link', { name: 'Explore Career Paths' })

    expect(primaryNav).toContainElement(welcomeLink)
    expect(primaryNav).toContainElement(foundationsLink)
    expect(primaryNav).toContainElement(subjectsLink)
    expect(primaryNav).toContainElement(careersLink)

    expect(welcomeLink).toHaveAttribute('aria-current', 'page')
    expect(foundationsLink).not.toHaveAttribute('aria-current')
  })

  it('switches views when hash changes via browser navigation or link click', async () => {
    render(<AppShell />)
    const primaryNav = screen.getByRole('navigation', { name: 'Primary navigation' })

    // Switch to foundations
    act(() => {
      window.location.hash = '#/foundations'
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    })

    expect(
      screen.getByRole('heading', { name: /Computer Science Foundations/i, level: 1 }),
    ).toBeInTheDocument()
    expect(within(primaryNav).getByRole('link', { name: 'Foundations' })).toHaveAttribute(
      'aria-current',
      'page',
    )

    // Switch to subjects catalog
    act(() => {
      window.location.hash = '#/subjects'
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    })

    expect(
      screen.getByRole('heading', {
        name: /Curriculum Catalog & Knowledge Register/i,
        level: 1,
      }),
    ).toBeInTheDocument()

    // Switch to careers
    act(() => {
      window.location.hash = '#/careers'
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    })

    expect(
      screen.getByRole('heading', {
        name: /Explore Career Paths & Roles/i,
        level: 1,
      }),
    ).toBeInTheDocument()

    // Switch to settings
    act(() => {
      window.location.hash = '#/settings'
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    })

    expect(
      screen.getByRole('heading', {
        name: /Settings & Data Transparency/i,
        level: 1,
      }),
    ).toBeInTheDocument()

    // Switch to progress
    act(() => {
      window.location.hash = '#/progress'
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    })

    expect(
      screen.getByRole('heading', {
        name: /Learning Progress & Evidence Tiers/i,
        level: 1,
      }),
    ).toBeInTheDocument()
  })

  it('renders a clear 404 recovery view for unknown URLs', () => {
    render(<AppShell />)

    act(() => {
      window.location.hash = '#/non-existent-destination'
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    })

    expect(screen.getByRole('heading', { name: /Destination Not Found/i, level: 1 })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Return to Welcome Screen/i })).toHaveAttribute(
      'href',
      '#/',
    )
  })

  it('supports mobile menu toggling, keyboard escape key, and accessibility attributes', async () => {
    const user = userEvent.setup()
    render(<AppShell />)

    const menuToggle = screen.getByRole('button', { name: /Open navigation menu/i })
    expect(menuToggle).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('region', { name: 'Mobile navigation' })).not.toBeInTheDocument()

    // Click to open
    await user.click(menuToggle)
    expect(menuToggle).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('region', { name: 'Mobile navigation' })).toBeInTheDocument()

    // Press Escape key while menu is open
    await user.keyboard('{Escape}')
    expect(menuToggle).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('region', { name: 'Mobile navigation' })).not.toBeInTheDocument()
    expect(document.activeElement).toBe(menuToggle)
  })

  it('renders theme control in header and in settings view', async () => {
    const user = userEvent.setup()
    render(<AppShell />)

    // In header: compact appearance trigger button
    const header = screen.getByRole('banner')
    const appearanceTrigger = within(header).getByRole('button', { name: /Appearance:/i })
    expect(appearanceTrigger).toBeInTheDocument()

    // Clicking trigger opens the appearance presets radiogroup in the popover
    await user.click(appearanceTrigger)
    expect(screen.getByRole('radiogroup', { name: 'Visual design presets' })).toBeInTheDocument()

    // Switch to settings
    act(() => {
      window.location.hash = '#/settings'
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    })

    const settingsHeading = screen.getByRole('heading', {
      name: /Appearance & Accessibility/i,
    })
    expect(settingsHeading).toBeInTheDocument()

    const mainElement = screen.getByRole('main')
    expect(within(mainElement).getByRole('radiogroup', { name: 'Visual design presets' })).toBeInTheDocument()
  })

  it('honestly displays unavailable-content notices in placeholder views', () => {
    render(<AppShell />)

    // Go to foundations
    act(() => {
      window.location.hash = '#/foundations'
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    })

    expect(screen.getByText(/Foundations modules are currently structured as planning outlines/i)).toBeInTheDocument()
    expect(screen.getByText(/scheduled for implementation in/i)).toBeInTheDocument()

    // Go to careers
    act(() => {
      window.location.hash = '#/careers'
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    })

    expect(
      screen.getByText(/No Mandatory Diagnostic or Lock-in/i),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/currently in/i),
    ).toBeInTheDocument()
  })
})
