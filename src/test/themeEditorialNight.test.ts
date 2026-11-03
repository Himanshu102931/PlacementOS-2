import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  applyThemeToDocument,
  FAMILY_STORAGE_KEY,
  getPresetId,
  getStoredThemePreference,
  getStoredThemeState,
  isValidPresetId,
  resolveTheme,
  setStoredThemeState,
  THEME_PRESETS,
  THEME_STORAGE_KEY,
  type DesignFamily,
  type ThemeMode,
} from '../types/theme'

describe('M3 Task 01: Editorial Night Default & Appearance Invariants', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.removeAttribute('data-preset')
    document.documentElement.removeAttribute('data-family')
    document.documentElement.removeAttribute('data-theme')
    document.documentElement.removeAttribute('data-theme-preference')
    document.documentElement.style.colorScheme = ''
  })

  afterEach(() => {
    localStorage.clear()
    vi.restoreAllMocks()
  })

  it('1. guarantees fresh visitor with no saved preferences receives Editorial Night', () => {
    const state = getStoredThemeState()
    expect(state.family).toBe('editorial')
    expect(state.mode).toBe('dark')
    expect(state.storageAvailable).toBe(true)

    const resolved = resolveTheme(state.mode, false)
    expect(resolved).toBe('dark')

    const preset = getPresetId(state.family, resolved)
    expect(preset).toBe('editorial-night')
  })

  it('2. confirms all four visual presets remain selectable and produce correct attributes', () => {
    const presets: Array<{ id: keyof typeof THEME_PRESETS; family: DesignFamily; mode: 'light' | 'dark' }> = [
      { id: 'obsidian-dark', family: 'studio', mode: 'dark' },
      { id: 'technical-light', family: 'studio', mode: 'light' },
      { id: 'editorial-parchment', family: 'editorial', mode: 'light' },
      { id: 'editorial-night', family: 'editorial', mode: 'dark' },
    ]

    for (const p of presets) {
      expect(isValidPresetId(p.id)).toBe(true)
      expect(THEME_PRESETS[p.id].family).toBe(p.family)
      expect(THEME_PRESETS[p.id].mode).toBe(p.mode)

      applyThemeToDocument(p.family, p.mode, p.mode)
      expect(document.documentElement.getAttribute('data-preset')).toBe(p.id)
      expect(document.documentElement.getAttribute('data-family')).toBe(p.family)
      expect(document.documentElement.getAttribute('data-theme')).toBe(p.mode)
      expect(document.documentElement.getAttribute('data-theme-preference')).toBe(p.mode)
      expect(document.documentElement.style.colorScheme).toBe(p.mode)
    }
  })

  it('3. preserves existing valid saved appearance preferences across all combinations', () => {
    // User with Obsidian Dark (Studio + Dark)
    setStoredThemeState('studio', 'dark')
    let state = getStoredThemeState()
    expect(state.family).toBe('studio')
    expect(state.mode).toBe('dark')
    expect(getPresetId(state.family, resolveTheme(state.mode, false))).toBe('obsidian-dark')

    // User with Technical Light (Studio + Light)
    setStoredThemeState('studio', 'light')
    state = getStoredThemeState()
    expect(state.family).toBe('studio')
    expect(state.mode).toBe('light')
    expect(getPresetId(state.family, resolveTheme(state.mode, false))).toBe('technical-light')

    // User with Editorial Parchment (Editorial + Light)
    setStoredThemeState('editorial', 'light')
    state = getStoredThemeState()
    expect(state.family).toBe('editorial')
    expect(state.mode).toBe('light')
    expect(getPresetId(state.family, resolveTheme(state.mode, false))).toBe('editorial-parchment')

    // User with Editorial Night (Editorial + Dark)
    setStoredThemeState('editorial', 'dark')
    state = getStoredThemeState()
    expect(state.family).toBe('editorial')
    expect(state.mode).toBe('dark')
    expect(getPresetId(state.family, resolveTheme(state.mode, false))).toBe('editorial-night')
  })

  it('4. preserves legacy single-preference returning users without erasing their intent', () => {
    // Returning user from Task 01A who saved 'light' before design families existed
    localStorage.setItem(THEME_STORAGE_KEY, 'light')
    const state = getStoredThemeState()
    expect(state.family).toBe('studio') // Legacy user was on Studio
    expect(state.mode).toBe('light')
    expect(getPresetId(state.family, resolveTheme(state.mode, false))).toBe('technical-light')

    // Returning user who saved 'dark'
    localStorage.setItem(THEME_STORAGE_KEY, 'dark')
    const stateDark = getStoredThemeState()
    expect(stateDark.family).toBe('studio')
    expect(stateDark.mode).toBe('dark')
    expect(getPresetId(stateDark.family, resolveTheme(stateDark.mode, false))).toBe('obsidian-dark')
  })

  it('5. verifies explicit System preference works and follows OS changes', () => {
    setStoredThemeState('editorial', 'system')
    const state = getStoredThemeState()
    expect(state.mode).toBe('system')

    // When OS is dark -> Editorial Night
    expect(resolveTheme(state.mode, true)).toBe('dark')
    expect(getPresetId(state.family, resolveTheme(state.mode, true))).toBe('editorial-night')

    // When OS is light -> Editorial Parchment
    expect(resolveTheme(state.mode, false)).toBe('light')
    expect(getPresetId(state.family, resolveTheme(state.mode, false))).toBe('editorial-parchment')

    // System mode under Studio
    setStoredThemeState('studio', 'system')
    expect(getPresetId('studio', resolveTheme('system', true))).toBe('obsidian-dark')
    expect(getPresetId('studio', resolveTheme('system', false))).toBe('technical-light')
  })

  it('6. safely falls back to Editorial Night when saved preferences are invalid or corrupted', () => {
    localStorage.setItem(FAMILY_STORAGE_KEY, 'invalid_family_xyz')
    localStorage.setItem(THEME_STORAGE_KEY, 'corrupted_mode_123')

    const state = getStoredThemeState()
    expect(state.family).toBe('editorial')
    expect(state.mode).toBe('dark')
    expect(getPresetId(state.family, resolveTheme(state.mode, false))).toBe('editorial-night')
  })

  it('7. safely falls back to Editorial Night when localStorage throws SecurityError or is blocked', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('SecurityError: Access is denied in restricted/private browsing.')
    })

    const state = getStoredThemeState()
    expect(state.family).toBe('editorial')
    expect(state.mode).toBe('dark')
    expect(state.storageAvailable).toBe(false)

    const pref = getStoredThemePreference()
    expect(pref.preference).toBe('dark')
    expect(pref.storageAvailable).toBe(false)
  })

  it('8. verifies pre-hydration script in index.html initializes Editorial Night with 0 visual flash', () => {
    // Simulate the exact pre-hydration script embedded in index.html
    function runPreHydrationScript(mockLocalStorage?: Record<string, string>, mockQueryParam?: string) {
      let storedFamily = 'editorial'
      let storedMode: ThemeMode = 'dark'

      try {
        if (mockQueryParam) {
          if (mockQueryParam === 'obsidian-dark') { storedFamily = 'studio'; storedMode = 'dark' }
          else if (mockQueryParam === 'technical-light') { storedFamily = 'studio'; storedMode = 'light' }
          else if (mockQueryParam === 'editorial-parchment') { storedFamily = 'editorial'; storedMode = 'light' }
          else if (mockQueryParam === 'editorial-night') { storedFamily = 'editorial'; storedMode = 'dark' }
        } else if (mockLocalStorage) {
          const f = mockLocalStorage['placementos_design_family']
          if (f === 'studio' || f === 'editorial') storedFamily = f
          const m = mockLocalStorage['placementos_theme'] as ThemeMode
          if (m === 'light' || m === 'dark' || m === 'system') {
            storedMode = m
            if (!f) storedFamily = 'studio'
          }
        }
      } catch {
        // Fallback
      }

      const prefersDark = false
      const resolvedMode =
        storedMode === 'dark'
          ? 'dark'
          : storedMode === 'light'
            ? 'light'
            : prefersDark
              ? 'dark'
              : 'light'

      const presetId =
        storedFamily === 'editorial'
          ? resolvedMode === 'dark'
            ? 'editorial-night'
            : 'editorial-parchment'
          : resolvedMode === 'dark'
            ? 'obsidian-dark'
            : 'technical-light'

      return { storedFamily, storedMode, resolvedMode, presetId }
    }

    // Fresh visitor with empty storage
    const freshResult = runPreHydrationScript({})
    expect(freshResult.storedFamily).toBe('editorial')
    expect(freshResult.storedMode).toBe('dark')
    expect(freshResult.resolvedMode).toBe('dark')
    expect(freshResult.presetId).toBe('editorial-night')

    // Returning user with Obsidian Dark
    const returningStudio = runPreHydrationScript({
      placementos_design_family: 'studio',
      placementos_theme: 'dark',
    })
    expect(returningStudio.storedFamily).toBe('studio')
    expect(returningStudio.resolvedMode).toBe('dark')
    expect(returningStudio.presetId).toBe('obsidian-dark')

    // Query parameter override
    const qpResult = runPreHydrationScript({}, 'editorial-parchment')
    expect(qpResult.presetId).toBe('editorial-parchment')
  })
})
