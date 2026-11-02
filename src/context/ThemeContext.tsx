import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from 'react'
import {
  type DesignFamily,
  type ThemeMode,
  type ResolvedMode,
  type ThemePreference,
  type ResolvedTheme,
  type ThemePresetId,
  THEME_PRESETS,
  getStoredThemeState,
  setStoredThemeState,
  resolveTheme,
  getPresetId,
  applyThemeToDocument,
} from '../types/theme'

export interface ThemeContextValue {
  // Dual-concept design state
  family: DesignFamily
  mode: ThemeMode
  resolvedMode: ResolvedMode
  activePreset: ThemePresetId
  isSystem: boolean
  storageAvailable: boolean

  // Actions
  selectPreset: (presetId: ThemePresetId) => void
  setFamily: (family: DesignFamily) => void
  setMode: (mode: ThemeMode) => void
  setSystemMode: (enabled: boolean) => void

  // Backward-compatible properties & methods
  preference: ThemePreference
  resolvedTheme: ResolvedTheme
  setTheme: (pref: ThemePreference) => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

function getSystemPrefersDark(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

function getInitialThemeState(): { family: DesignFamily; mode: ThemeMode; storageAvailable: boolean } {
  if (typeof window !== 'undefined') {
    try {
      const params = new URLSearchParams(window.location.search)
      const qp = params.get('preset')
      if (qp === 'obsidian-dark') return { family: 'studio', mode: 'dark', storageAvailable: true }
      if (qp === 'technical-light') return { family: 'studio', mode: 'light', storageAvailable: true }
      if (qp === 'editorial-parchment') return { family: 'editorial', mode: 'light', storageAvailable: true }
      if (qp === 'editorial-night') return { family: 'editorial', mode: 'dark', storageAvailable: true }
    } catch {
      // fallback
    }
  }
  return getStoredThemeState()
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [stored] = useState(() => getInitialThemeState())
  const [family, setFamilyState] = useState<DesignFamily>(stored.family)
  const [mode, setModeState] = useState<ThemeMode>(stored.mode)
  const [storageAvailable, setStorageAvailable] = useState<boolean>(stored.storageAvailable)

  const [systemDark, setSystemDark] = useState<boolean>(() => getSystemPrefersDark())

  const resolvedMode = resolveTheme(mode, systemDark)
  const activePreset = getPresetId(family, resolvedMode)
  const isSystem = mode === 'system'

  // Listen to OS-level prefers-color-scheme changes
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return
    }

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

    const handleSystemChange = (event: MediaQueryListEvent) => {
      setSystemDark(event.matches)
    }

    mediaQuery.addEventListener('change', handleSystemChange)
    return () => {
      mediaQuery.removeEventListener('change', handleSystemChange)
    }
  }, [])

  // Synchronize document attributes whenever family, resolvedMode, or mode changes
  useEffect(() => {
    applyThemeToDocument(family, resolvedMode, mode)
  }, [family, resolvedMode, mode])

  const selectPreset = useCallback((presetId: ThemePresetId) => {
    const preset = THEME_PRESETS[presetId]
    if (!preset) return

    setFamilyState(preset.family)
    setModeState(preset.mode)
    const saved = setStoredThemeState(preset.family, preset.mode)
    setStorageAvailable(saved)
  }, [])

  const setFamily = useCallback((newFamily: DesignFamily) => {
    setFamilyState(newFamily)
    setModeState((currentMode) => {
      const saved = setStoredThemeState(newFamily, currentMode)
      setStorageAvailable(saved)
      return currentMode
    })
  }, [])

  const setMode = useCallback((newMode: ThemeMode) => {
    setModeState(newMode)
    setFamilyState((currentFamily) => {
      const saved = setStoredThemeState(currentFamily, newMode)
      setStorageAvailable(saved)
      return currentFamily
    })
  }, [])

  const setSystemMode = useCallback((enabled: boolean) => {
    if (enabled) {
      setMode('system')
    } else {
      setMode(resolvedMode)
    }
  }, [resolvedMode, setMode])

  // Backward-compatible alias for setTheme
  const setTheme = useCallback(
    (pref: ThemePreference) => {
      setMode(pref)
    },
    [setMode],
  )

  const value: ThemeContextValue = {
    family,
    mode,
    resolvedMode,
    activePreset,
    isSystem,
    storageAvailable,
    selectPreset,
    setFamily,
    setMode,
    setSystemMode,
    preference: mode,
    resolvedTheme: resolvedMode,
    setTheme,
  }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext)
  if (!context) {
    // Graceful fallback when rendered in isolated standalone component tests
    return {
      family: 'studio',
      mode: 'system',
      resolvedMode: 'light',
      activePreset: 'technical-light',
      isSystem: true,
      storageAvailable: true,
      selectPreset: () => {},
      setFamily: () => {},
      setMode: () => {},
      setSystemMode: () => {},
      preference: 'system',
      resolvedTheme: 'light',
      setTheme: () => {},
    }
  }
  return context
}
