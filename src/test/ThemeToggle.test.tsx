import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { ThemeProvider } from '../context/ThemeContext'
import { ThemeToggle } from '../components/theme/ThemeToggle'
import { THEME_STORAGE_KEY } from '../types/theme'

function renderWithTheme(ui: React.ReactElement) {
  return render(<ThemeProvider>{ui}</ThemeProvider>)
}

describe('ThemeToggle component', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.removeAttribute('data-theme')
  })

  afterEach(() => {
    localStorage.clear()
  })

  it('renders a radiogroup with System, Light, and Dark options', () => {
    renderWithTheme(<ThemeToggle />)

    const group = screen.getByRole('radiogroup', { name: 'Appearance preference' })
    expect(group).toBeInTheDocument()

    const systemRadio = screen.getByRole('radio', { name: /System/i })
    const lightRadio = screen.getByRole('radio', { name: /Light/i })
    const darkRadio = screen.getByRole('radio', { name: /Dark/i })

    expect(systemRadio).toBeInTheDocument()
    expect(lightRadio).toBeInTheDocument()
    expect(darkRadio).toBeInTheDocument()
  })

  it('defaults to Dark (Editorial Night) as the active option on fresh visit', () => {
    renderWithTheme(<ThemeToggle />)

    const darkRadio = screen.getByRole('radio', { name: /Dark/i })
    const systemRadio = screen.getByRole('radio', { name: /System/i })
    const lightRadio = screen.getByRole('radio', { name: /Light/i })

    expect(darkRadio).toHaveAttribute('aria-checked', 'true')
    expect(systemRadio).toHaveAttribute('aria-checked', 'false')
    expect(lightRadio).toHaveAttribute('aria-checked', 'false')
  })

  it('updates selection and stores preference when clicked', async () => {
    const user = userEvent.setup()
    renderWithTheme(<ThemeToggle />)

    const darkRadio = screen.getByRole('radio', { name: /Dark/i })
    await user.click(darkRadio)

    expect(darkRadio).toHaveAttribute('aria-checked', 'true')
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark')
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
  })

  it('supports keyboard arrow navigation between options', async () => {
    const user = userEvent.setup()
    renderWithTheme(<ThemeToggle />)

    const systemRadio = screen.getByRole('radio', { name: /System/i })
    const lightRadio = screen.getByRole('radio', { name: /Light/i })

    systemRadio.focus()
    expect(document.activeElement).toBe(systemRadio)

    // Press ArrowRight to move to Light
    await user.keyboard('{ArrowRight}')
    expect(lightRadio).toHaveAttribute('aria-checked', 'true')
    expect(document.activeElement).toBe(lightRadio)
  })

  it('synchronizes preference changes across multiple toggle instances (Header <-> Settings)', async () => {
    const user = userEvent.setup()
    renderWithTheme(
      <div>
        <div data-testid="header-section">
          <ThemeToggle idPrefix="header" />
        </div>
        <div data-testid="settings-section">
          <ThemeToggle idPrefix="settings" />
        </div>
      </div>,
    )

    const headerSection = screen.getByTestId('header-section')
    const settingsSection = screen.getByTestId('settings-section')

    const headerDark = within(headerSection).getByRole('radio', { name: /Dark/i })
    const settingsDark = within(settingsSection).getByRole('radio', { name: /Dark/i })

    // Both start in Dark (Editorial Night) by default
    expect(headerDark).toHaveAttribute('aria-checked', 'true')
    expect(settingsDark).toHaveAttribute('aria-checked', 'true')

    // Click Light in Header
    const headerLight = within(headerSection).getByRole('radio', { name: /Light/i })
    await user.click(headerLight)

    // Both reflect Light
    const settingsLight = within(settingsSection).getByRole('radio', { name: /Light/i })
    expect(headerLight).toHaveAttribute('aria-checked', 'true')
    expect(settingsLight).toHaveAttribute('aria-checked', 'true')
    expect(document.documentElement.getAttribute('data-theme')).toBe('light')

    // Switch to System in Settings
    const settingsSystem = within(settingsSection).getByRole('radio', { name: /System/i })
    const headerSystem = within(headerSection).getByRole('radio', { name: /System/i })

    await user.click(settingsSystem)
    expect(settingsSystem).toHaveAttribute('aria-checked', 'true')
    expect(headerSystem).toHaveAttribute('aria-checked', 'true')
    expect(document.documentElement.getAttribute('data-theme-preference')).toBe('system')
  })

  it('renders detailed description cards when showDescriptions is true', () => {
    renderWithTheme(<ThemeToggle showDescriptions />)

    expect(
      screen.getByText(/Follows your operating system appearance/i),
    ).toBeInTheDocument()
    expect(screen.getByText(/Clean, glare-free light workspace/i)).toBeInTheDocument()
    expect(
      screen.getByText(/High-contrast deep slate workspace/i),
    ).toBeInTheDocument()
  })
})
