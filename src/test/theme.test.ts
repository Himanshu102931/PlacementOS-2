import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  applyThemeToDocument,
  getStoredThemePreference,
  isValidThemePreference,
  resolveTheme,
  setStoredThemePreference,
  THEME_STORAGE_KEY,
} from '../types/theme'

describe('Theme utilities & storage safety', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.removeAttribute('data-theme')
    document.documentElement.removeAttribute('data-theme-preference')
  })

  afterEach(() => {
    vi.restoreAllMocks()
    localStorage.clear()
  })

  it('validates theme preferences accurately', () => {
    expect(isValidThemePreference('light')).toBe(true)
    expect(isValidThemePreference('dark')).toBe(true)
    expect(isValidThemePreference('system')).toBe(true)
    expect(isValidThemePreference('blue')).toBe(false)
    expect(isValidThemePreference('')).toBe(false)
    expect(isValidThemePreference(null)).toBe(false)
    expect(isValidThemePreference(123)).toBe(false)
  })

  it('defaults to dark (Editorial Night) when no stored preference exists', () => {
    const { preference, storageAvailable } = getStoredThemePreference()
    expect(preference).toBe('dark')
    expect(storageAvailable).toBe(true)
  })

  it('sanitizes corrupted or invalid stored preferences to dark (Editorial Night)', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'corrupted_theme_value')
    const { preference } = getStoredThemePreference()
    expect(preference).toBe('dark')
  })

  it('correctly reads and writes valid preferences', () => {
    expect(setStoredThemePreference('dark')).toBe(true)
    expect(getStoredThemePreference().preference).toBe('dark')

    expect(setStoredThemePreference('light')).toBe(true)
    expect(getStoredThemePreference().preference).toBe('light')

    expect(setStoredThemePreference('system')).toBe(true)
    expect(getStoredThemePreference().preference).toBe('system')
  })

  it('handles localStorage throwing an exception gracefully on read', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('SecurityError: The operation is insecure.')
    })

    const { preference, storageAvailable } = getStoredThemePreference()
    expect(preference).toBe('dark')
    expect(storageAvailable).toBe(false)
  })

  it('handles localStorage throwing an exception gracefully on write', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError: Storage quota exceeded.')
    })

    const success = setStoredThemePreference('dark')
    expect(success).toBe(false)
  })

  it('resolves system mode based on operating system query', () => {
    expect(resolveTheme('system', true)).toBe('dark')
    expect(resolveTheme('system', false)).toBe('light')
    expect(resolveTheme('light', true)).toBe('light')
    expect(resolveTheme('dark', false)).toBe('dark')
  })

  it('guarantees explicit light preference remains light even when system prefers dark', () => {
    expect(resolveTheme('light', true)).toBe('light')
  })

  it('guarantees explicit dark preference remains dark even when system prefers light', () => {
    expect(resolveTheme('dark', false)).toBe('dark')
  })

  it('safely handles pre-hydration script logic under simulated throwing storage and missing matchMedia', () => {
    const originalGetItem = localStorage.getItem
    localStorage.getItem = () => {
      throw new Error('Access denied: localStorage is disabled in private mode')
    }

    function runPreHydrationLogic() {
      let stored: string | null = null
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          stored = window.localStorage.getItem(THEME_STORAGE_KEY)
        }
      } catch {
        stored = null
      }
      const validPref =
        stored === 'light' || stored === 'dark' || stored === 'system'
          ? stored
          : 'dark'
      let prefersDark = false
      try {
        if (
          typeof window !== 'undefined' &&
          typeof window.matchMedia === 'function'
        ) {
          prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches === true
        }
      } catch {
        prefersDark = false
      }
      const resolved =
        validPref === 'dark'
          ? 'dark'
          : validPref === 'light'
            ? 'light'
            : prefersDark
              ? 'dark'
              : 'light'
      return { resolved, validPref }
    }

    const result = runPreHydrationLogic()
    expect(result.validPref).toBe('dark')
    expect(result.resolved).toBe('dark')

    localStorage.getItem = originalGetItem
  })

  it('applies data-theme and colorScheme to document.documentElement', () => {
    applyThemeToDocument('dark', 'system')
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
    expect(document.documentElement.getAttribute('data-theme-preference')).toBe('system')
    expect(document.documentElement.style.colorScheme).toBe('dark')

    applyThemeToDocument('light', 'light')
    expect(document.documentElement.getAttribute('data-theme')).toBe('light')
    expect(document.documentElement.getAttribute('data-theme-preference')).toBe('light')
    expect(document.documentElement.style.colorScheme).toBe('light')
  })
})
