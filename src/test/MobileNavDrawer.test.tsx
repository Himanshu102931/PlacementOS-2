import { render, screen, within, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { AppHeader } from '../components/layout/AppHeader'
import { ThemeProvider } from '../context/ThemeContext'
import { AppShell } from '../components/layout/AppShell'

describe('Mobile Navigation Drawer & Scroll Isolation', () => {
  beforeEach(() => {
    window.location.hash = '#/'
    document.body.className = ''
  })

  afterEach(() => {
    document.body.className = ''
    vi.restoreAllMocks()
  })

  it('1. verifies toggle button accessibility attributes in closed and open states', async () => {
    const user = userEvent.setup()
    render(
      <ThemeProvider>
        <AppHeader currentRoute="welcome" />
      </ThemeProvider>
    )

    const toggleBtn = screen.getByRole('button', { name: /Open navigation menu/i })
    expect(toggleBtn).toBeInTheDocument()
    expect(toggleBtn).toHaveAttribute('aria-expanded', 'false')
    expect(toggleBtn).toHaveAttribute('aria-controls', 'mobile-nav-drawer')

    // Open menu
    await user.click(toggleBtn)
    expect(toggleBtn).toHaveAttribute('aria-expanded', 'true')
    expect(toggleBtn).toHaveAttribute('aria-label', 'Close navigation menu')

    // Close menu
    await user.click(toggleBtn)
    expect(toggleBtn).toHaveAttribute('aria-expanded', 'false')
    expect(toggleBtn).toHaveAttribute('aria-label', 'Open navigation menu')
  })

  it('2. adds and removes mobile-menu-open class on document.body during drawer lifecycle', async () => {
    const user = userEvent.setup()
    render(
      <ThemeProvider>
        <AppHeader currentRoute="welcome" />
      </ThemeProvider>
    )

    expect(document.body).not.toHaveClass('mobile-menu-open')

    const toggleBtn = screen.getByRole('button', { name: /Open navigation menu/i })
    await user.click(toggleBtn)
    expect(document.body).toHaveClass('mobile-menu-open')

    await user.click(toggleBtn)
    expect(document.body).not.toHaveClass('mobile-menu-open')
  })

  it('3. verifies drawer modal dialog semantics and backdrop overlay', async () => {
    const user = userEvent.setup()
    const { container } = render(
      <ThemeProvider>
        <AppHeader currentRoute="welcome" />
      </ThemeProvider>
    )

    const toggleBtn = screen.getByRole('button', { name: /Open navigation menu/i })
    await user.click(toggleBtn)

    const drawer = screen.getByRole('dialog', { name: /Mobile navigation/i })
    expect(drawer).toBeInTheDocument()
    expect(drawer).toHaveAttribute('aria-modal', 'true')
    expect(drawer).toHaveAttribute('id', 'mobile-nav-drawer')
    expect(drawer).toHaveClass('mobile-nav-drawer')

    // Backdrop overlay is present
    const backdrop = container.querySelector('.mobile-nav-backdrop')
    expect(backdrop).toBeInTheDocument()
    expect(backdrop).toHaveAttribute('aria-hidden', 'true')
  })

  it('4. closes drawer on backdrop click and removes scroll lock', async () => {
    const user = userEvent.setup()
    const { container } = render(
      <ThemeProvider>
        <AppHeader currentRoute="welcome" />
      </ThemeProvider>
    )

    const toggleBtn = screen.getByRole('button', { name: /Open navigation menu/i })
    await user.click(toggleBtn)
    expect(document.body).toHaveClass('mobile-menu-open')

    const backdrop = container.querySelector('.mobile-nav-backdrop')
    expect(backdrop).toBeInTheDocument()
    await user.click(backdrop as HTMLElement)

    expect(screen.queryByRole('dialog', { name: /Mobile navigation/i })).not.toBeInTheDocument()
    expect(document.body).not.toHaveClass('mobile-menu-open')
  })

  it('5. closes drawer on Escape key and restores focus to hamburger button', async () => {
    const user = userEvent.setup()
    render(
      <ThemeProvider>
        <AppHeader currentRoute="welcome" />
      </ThemeProvider>
    )

    const toggleBtn = screen.getByRole('button', { name: /Open navigation menu/i })
    await user.click(toggleBtn)
    expect(document.body).toHaveClass('mobile-menu-open')

    await user.keyboard('{Escape}')

    expect(screen.queryByRole('dialog', { name: /Mobile navigation/i })).not.toBeInTheDocument()
    expect(document.body).not.toHaveClass('mobile-menu-open')
    expect(document.activeElement).toBe(toggleBtn)
  })

  it('6. traps focus within modal drawer and hamburger button', async () => {
    const user = userEvent.setup()
    render(
      <ThemeProvider>
        <AppHeader currentRoute="welcome" />
      </ThemeProvider>
    )

    const toggleBtn = screen.getByRole('button', { name: /Open navigation menu/i })
    await user.click(toggleBtn)

    const drawer = screen.getByRole('dialog', { name: /Mobile navigation/i })
    expect(drawer).toBeInTheDocument()

    // Query all focusable elements inside drawer
    const focusableInside = Array.from(
      drawer.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]):not([tabindex="-1"]), input:not([disabled]):not([tabindex="-1"])'
      )
    )
    expect(focusableInside.length).toBeGreaterThan(0)

    const firstElement = toggleBtn
    const lastElement = focusableInside[focusableInside.length - 1]

    // Focus last element and press Tab -> should wrap to toggle button (firstElement)
    lastElement.focus()
    expect(document.activeElement).toBe(lastElement)

    await user.tab()
    expect(document.activeElement).toBe(firstElement)

    // Shift + Tab from toggle button -> should wrap to last element
    await user.tab({ shift: true })
    expect(document.activeElement).toBe(lastElement)
  })

  it('7. closes drawer when a navigation link is clicked', async () => {
    const user = userEvent.setup()
    render(
      <ThemeProvider>
        <AppHeader currentRoute="welcome" />
      </ThemeProvider>
    )

    const toggleBtn = screen.getByRole('button', { name: /Open navigation menu/i })
    await user.click(toggleBtn)

    const drawer = screen.getByRole('dialog', { name: /Mobile navigation/i })
    const foundationsLink = within(drawer).getByRole('link', { name: /Foundations/i })
    await user.click(foundationsLink)

    expect(screen.queryByRole('dialog', { name: /Mobile navigation/i })).not.toBeInTheDocument()
    expect(document.body).not.toHaveClass('mobile-menu-open')
  })

  it('8. preserves scroll lock state and drawer stability when changing appearance preset', async () => {
    const user = userEvent.setup()
    render(
      <ThemeProvider>
        <AppHeader currentRoute="welcome" />
      </ThemeProvider>
    )

    const toggleBtn = screen.getByRole('button', { name: /Open navigation menu/i })
    await user.click(toggleBtn)
    expect(document.body).toHaveClass('mobile-menu-open')

    const drawer = screen.getByRole('dialog', { name: /Mobile navigation/i })
    const editorialOption = within(drawer).getByRole('radio', { name: /Editorial Parchment/i })
    await user.click(editorialOption)

    // Drawer remains open and scroll-locked
    expect(screen.getByRole('dialog', { name: /Mobile navigation/i })).toBeInTheDocument()
    expect(document.body).toHaveClass('mobile-menu-open')
    expect(editorialOption).toBeChecked()
  })

  it('9. cleans up body scroll lock when component unmounts while menu is open', async () => {
    const user = userEvent.setup()
    const { unmount } = render(
      <ThemeProvider>
        <AppHeader currentRoute="welcome" />
      </ThemeProvider>
    )

    const toggleBtn = screen.getByRole('button', { name: /Open navigation menu/i })
    await user.click(toggleBtn)
    expect(document.body).toHaveClass('mobile-menu-open')

    unmount()
    expect(document.body).not.toHaveClass('mobile-menu-open')
  })

  it('10. automatically closes drawer when window resizes above mobile breakpoint', async () => {
    const user = userEvent.setup()
    render(
      <ThemeProvider>
        <AppHeader currentRoute="welcome" />
      </ThemeProvider>
    )

    const toggleBtn = screen.getByRole('button', { name: /Open navigation menu/i })
    await user.click(toggleBtn)
    expect(screen.getByRole('dialog', { name: /Mobile navigation/i })).toBeInTheDocument()
    expect(document.body).toHaveClass('mobile-menu-open')

    // Simulate resize to desktop width (1024px)
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 1024,
    })
    window.dispatchEvent(new Event('resize'))

    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: /Mobile navigation/i })).not.toBeInTheDocument()
      expect(document.body).not.toHaveClass('mobile-menu-open')
    })
  })

  it('11. preserves full AppShell integration and skip-link functionality', async () => {
    const user = userEvent.setup()
    render(<AppShell />)

    // First user Tab lands on skip link
    await user.tab()
    const skipLink = screen.getByRole('link', { name: /Skip to main content/i })
    expect(document.activeElement).toBe(skipLink)

    // Open mobile menu
    const toggleBtn = screen.getByRole('button', { name: /Open navigation menu/i })
    await user.click(toggleBtn)
    expect(document.body).toHaveClass('mobile-menu-open')

    // Navigate to Careers via mobile menu
    const drawer = screen.getByRole('dialog', { name: /Mobile navigation/i })
    const careersLink = within(drawer).getByRole('link', { name: /Explore Career Paths/i })
    await user.click(careersLink)

    // Drawer is closed and scroll lock removed
    expect(screen.queryByRole('dialog', { name: /Mobile navigation/i })).not.toBeInTheDocument()
    expect(document.body).not.toHaveClass('mobile-menu-open')
    expect(window.location.hash).toBe('#/careers')
  })
})
