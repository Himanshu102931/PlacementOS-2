export type DesignFamily = 'studio' | 'editorial'
export type ThemeMode = 'light' | 'dark' | 'system'
export type ResolvedMode = 'light' | 'dark'

// Backward-compatible aliases
export type ThemePreference = ThemeMode
export type ResolvedTheme = ResolvedMode

export type ThemePresetId =
  | 'obsidian-dark'
  | 'technical-light'
  | 'editorial-parchment'
  | 'editorial-night'

export interface ThemePresetPreview {
  canvas: string
  surface: string
  accent: string
  border: string
  text: string
}

export interface ThemePreset {
  id: ThemePresetId
  family: DesignFamily
  mode: ResolvedMode
  name: string
  familyName: string
  modeLabel: string
  description: string
  preview: ThemePresetPreview
}

export const THEME_STORAGE_KEY = 'placementos_theme'
export const FAMILY_STORAGE_KEY = 'placementos_design_family'

export const THEME_PRESETS: Record<ThemePresetId, ThemePreset> = {
  'obsidian-dark': {
    id: 'obsidian-dark',
    family: 'studio',
    mode: 'dark',
    name: 'Obsidian Dark',
    familyName: 'Studio',
    modeLabel: 'Dark',
    description: 'Precision near-black technical studio with electric cyan accents',
    preview: {
      canvas: '#090C10',
      surface: '#161C28',
      accent: '#38BDF8',
      border: 'rgba(255, 255, 255, 0.14)',
      text: '#F0F6FC',
    },
  },
  'technical-light': {
    id: 'technical-light',
    family: 'studio',
    mode: 'light',
    name: 'Technical Light',
    familyName: 'Studio',
    modeLabel: 'Light',
    description: 'Crisp technical mist workspace with cobalt accents and high contrast',
    preview: {
      canvas: '#F8FAFC',
      surface: '#FFFFFF',
      accent: '#0284C7',
      border: '#CBD5E1',
      text: '#0F172A',
    },
  },
  'editorial-parchment': {
    id: 'editorial-parchment',
    family: 'editorial',
    mode: 'light',
    name: 'Editorial Parchment',
    familyName: 'Editorial',
    modeLabel: 'Light',
    description: 'Warm literary paper tone with terracotta accents and classical serif typography',
    preview: {
      canvas: '#FAF8F5',
      surface: '#FFFFFF',
      accent: '#C2410C',
      border: '#DCD5C7',
      text: '#1C1917',
    },
  },
  'editorial-night': {
    id: 'editorial-night',
    family: 'editorial',
    mode: 'dark',
    name: 'Editorial Night',
    familyName: 'Editorial',
    modeLabel: 'Dark',
    description: 'Deep espresso study palette with glowing amber accents and ivory text',
    preview: {
      canvas: '#151413',
      surface: '#1E1D1B',
      accent: '#FB923C',
      border: '#3D3A35',
      text: '#F5F5F4',
    },
  },
}

export const PRESET_LIST: ThemePreset[] = Object.values(THEME_PRESETS)

// Backward-compatible THEME_OPTIONS for existing tests/components
export const THEME_OPTIONS: Array<{
  value: ThemePreference
  label: string
  icon: string
  description: string
}> = [
  {
    value: 'system',
    label: 'System',
    icon: '💻',
    description: 'Follows your operating system appearance',
  },
  {
    value: 'light',
    label: 'Light',
    icon: '☀️',
    description: 'Clean, glare-free light workspace',
  },
  {
    value: 'dark',
    label: 'Dark',
    icon: '🌙',
    description: 'High-contrast deep slate workspace',
  },
]

export function isValidFamily(value: unknown): value is DesignFamily {
  return value === 'studio' || value === 'editorial'
}

export function isValidThemeMode(value: unknown): value is ThemeMode {
  return value === 'light' || value === 'dark' || value === 'system'
}

export function isValidThemePreference(value: unknown): value is ThemePreference {
  return isValidThemeMode(value)
}

export function isValidPresetId(value: unknown): value is ThemePresetId {
  return (
    value === 'obsidian-dark' ||
    value === 'technical-light' ||
    value === 'editorial-parchment' ||
    value === 'editorial-night'
  )
}

/**
 * Derives the active preset ID from family and resolved mode.
 */
export function getPresetId(family: DesignFamily, mode: ResolvedMode): ThemePresetId {
  if (family === 'editorial') {
    return mode === 'dark' ? 'editorial-night' : 'editorial-parchment'
  }
  return mode === 'dark' ? 'obsidian-dark' : 'technical-light'
}

export interface StoredThemeState {
  family: DesignFamily
  mode: ThemeMode
  storageAvailable: boolean
}

/**
 * Safely reads the stored theme and family preferences from localStorage.
 * Defaults to Editorial Night (family: 'editorial', mode: 'dark') for fresh visits.
 * Gracefully migrates legacy single-preference values and falls back safely on storage error.
 */
export function getStoredThemeState(): StoredThemeState {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return { family: 'editorial', mode: 'dark', storageAvailable: false }
    }

    const rawFamily = window.localStorage.getItem(FAMILY_STORAGE_KEY)
    const rawMode = window.localStorage.getItem(THEME_STORAGE_KEY)

    const hasValidFamily = isValidFamily(rawFamily)
    const hasValidMode = isValidThemeMode(rawMode)

    // If a returning user has a stored mode (e.g. from M2 Task 01A) but no stored family,
    // they were using the Studio family (the only family that existed in Task 01A).
    const family: DesignFamily = hasValidFamily
      ? (rawFamily as DesignFamily)
      : (hasValidMode && rawMode !== null ? 'studio' : 'editorial')

    // If no mode is stored or stored value is corrupted, default to 'dark' (Editorial Night)
    const mode: ThemeMode = hasValidMode ? (rawMode as ThemeMode) : 'dark'

    return { family, mode, storageAvailable: true }
  } catch {
    return { family: 'editorial', mode: 'dark', storageAvailable: false }
  }
}

/**
 * Safely writes both family and mode preferences to localStorage.
 */
export function setStoredThemeState(family: DesignFamily, mode: ThemeMode): boolean {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return false
    }
    window.localStorage.setItem(FAMILY_STORAGE_KEY, family)
    window.localStorage.setItem(THEME_STORAGE_KEY, mode)
    return true
  } catch {
    return false
  }
}

// Backward-compatible single-key accessors
export function getStoredThemePreference(): {
  preference: ThemePreference
  storageAvailable: boolean
} {
  const state = getStoredThemeState()
  return { preference: state.mode, storageAvailable: state.storageAvailable }
}

export function setStoredThemePreference(preference: ThemePreference): boolean {
  const current = getStoredThemeState()
  return setStoredThemeState(current.family, preference)
}

/**
 * Resolves a ThemeMode ('light' | 'dark' | 'system') into a concrete ResolvedMode ('light' | 'dark').
 */
export function resolveTheme(
  mode: ThemeMode,
  systemPrefersDark: boolean,
): ResolvedMode {
  if (mode === 'system') {
    return systemPrefersDark ? 'dark' : 'light'
  }
  return mode
}

/**
 * Applies the resolved theme, family, preset, and preference to document.documentElement.
 * Supports both 2-argument legacy call: applyThemeToDocument(resolved, preference)
 * and 3-argument full call: applyThemeToDocument(family, resolvedMode, modePreference).
 */
export function applyThemeToDocument(
  resolved: ResolvedTheme,
  preference: ThemePreference,
): void
export function applyThemeToDocument(
  family: DesignFamily,
  resolvedMode: ResolvedMode,
  modePreference: ThemeMode,
): void
export function applyThemeToDocument(
  first: DesignFamily | ResolvedTheme,
  second: ResolvedTheme | ResolvedMode,
  third?: ThemeMode,
): void {
  if (typeof document === 'undefined') return
  const root = document.documentElement

  let family: DesignFamily = 'editorial'
  let resolved: ResolvedMode
  let preference: ThemeMode

  if (third !== undefined) {
    family = first as DesignFamily
    resolved = second as ResolvedMode
    preference = third
  } else {
    // 2-argument signature: applyThemeToDocument(resolved, preference)
    resolved = first as ResolvedTheme
    preference = second as ThemePreference
    const currentFamily = root.getAttribute('data-family')
    if (currentFamily === 'studio' || currentFamily === 'editorial') {
      family = currentFamily
    }
  }

  const presetId = getPresetId(family, resolved)
  root.setAttribute('data-family', family)
  root.setAttribute('data-theme', resolved)
  root.setAttribute('data-preset', presetId)
  root.setAttribute('data-theme-preference', preference)
  root.style.colorScheme = resolved
}
