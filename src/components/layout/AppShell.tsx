import { useState, useEffect, useRef } from 'react'
import { AppHeader } from './AppHeader'
import { AppFooter } from './AppFooter'
import { ThemeProvider } from '../../context/ThemeContext'
import {
  type RouteId,
  parseRouteFromHash,
  parsePathIdFromHash,
  parseLessonIdFromHash,
  ROUTES,
} from '../../types/navigation'
import { WelcomeView } from '../../views/WelcomeView'
import { PathsView } from '../../views/PathsView'
import { FoundationsView } from '../../views/FoundationsView'
import { SubjectsView } from '../../views/SubjectsView'
import { CareersView } from '../../views/CareersView'
import { ProgressView } from '../../views/ProgressView'
import { SettingsView } from '../../views/SettingsView'
import { LessonView } from '../../views/LessonView'
import { NotFoundView } from '../../views/NotFoundView'

export function AppShell() {
  const [currentRoute, setCurrentRoute] = useState<RouteId>(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      return parseRouteFromHash(window.location.hash, 'welcome')
    }
    return 'welcome'
  })

  const [currentPathId, setCurrentPathId] = useState<string | undefined>(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      return parsePathIdFromHash(window.location.hash)
    }
    return undefined
  })

  const [currentLessonId, setCurrentLessonId] = useState<string>(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      return parseLessonIdFromHash(window.location.hash)
    }
    return 'CM-001-L01'
  })

  const [attemptedHash, setAttemptedHash] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return window.location.hash
    }
    return ''
  })

  const prevRouteRef = useRef<RouteId | null>(null)
  const prevLessonIdRef = useRef<string | null>(null)

  // Manage viewport scroll and accessible focus on route and lesson changes (Task 11.2)
  useEffect(() => {
    // On fresh initial mount (including React StrictMode double-effect cycles in dev):
    // ensure window is at top without hijacking keyboard focus to main content
    if (prevRouteRef.current === null) {
      prevRouteRef.current = currentRoute
      prevLessonIdRef.current = currentLessonId
      if (typeof window !== 'undefined') {
        window.scrollTo(0, 0)
      }
      return
    }

    const routeChanged = prevRouteRef.current !== currentRoute
    const lessonChanged =
      currentRoute === 'lesson' && prevLessonIdRef.current !== currentLessonId

    // If neither route nor lesson ID has changed (e.g. StrictMode remount or component re-render), do not refocus/scroll
    if (!routeChanged && !lessonChanged) {
      return
    }

    // On genuine user-initiated route or lesson transitions:
    prevRouteRef.current = currentRoute
    prevLessonIdRef.current = currentLessonId

    // 1. Scroll window and document elements to top instantly so new view opens at its start
    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      window.scrollTo(0, 0)
    }
    if (typeof document.documentElement?.scrollTo === 'function') {
      document.documentElement.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
    }
    if (typeof document.body?.scrollTo === 'function') {
      document.body.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
    }

    // 2. Focus the main landmark so screen readers and keyboard users
    // begin reading from the top of the new view without premature scrolling
    const mainEl = document.getElementById('main-content')
    if (mainEl) {
      if (typeof mainEl.scrollTo === 'function') {
        mainEl.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
      }
      mainEl.focus({ preventScroll: true })
    }
  }, [currentRoute, currentLessonId])

  useEffect(() => {
    function handleHashChange() {
      const hash = window.location.hash
      setAttemptedHash(hash)

      // Handle skip-link jump without altering active route
      if (hash === '#main-content') {
        const mainEl = document.getElementById('main-content')
        mainEl?.focus()

        // Keep the route path intact in the URL bar so refresh retains the active route
        setCurrentRoute((prevRoute) => {
          const routeDef = ROUTES[prevRoute]
          if (routeDef && typeof window.history?.replaceState === 'function') {
            window.history.replaceState(null, '', routeDef.path)
          }
          return prevRoute
        })
        return
      }

      // If in-page anchor within a route, keep current route
      if (
        hash.startsWith('#sec-') ||
        hash.startsWith('#fig-') ||
        hash.startsWith('#ex-')
      ) {
        return
      }

      setCurrentRoute((prevRoute) => parseRouteFromHash(hash, prevRoute))
      setCurrentPathId(parsePathIdFromHash(hash))
      setCurrentLessonId(parseLessonIdFromHash(hash))
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => {
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [])

  const handleSkipActivation = () => {
    const mainEl = document.getElementById('main-content')
    if (mainEl) {
      mainEl.focus({ preventScroll: true })
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }
  }

  const handleSkipClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    handleSkipActivation()
  }

  const handleSkipKeyDown = (e: React.KeyboardEvent<HTMLAnchorElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      handleSkipActivation()
    }
  }

  // View dispatcher
  const renderView = () => {
    switch (currentRoute) {
      case 'welcome':
        return <WelcomeView />
      case 'paths':
        return <PathsView pathId={currentPathId} />
      case 'foundations':
        return <FoundationsView />
      case 'lesson':
        return <LessonView lessonId={currentLessonId} />
      case 'subjects':
        return <SubjectsView />
      case 'careers':
        return <CareersView />
      case 'progress':
        return <ProgressView />
      case 'settings':
        return <SettingsView />
      case 'not-found':
      default:
        return <NotFoundView attemptedHash={attemptedHash} />
    }
  }

  return (
    <ThemeProvider>
      <div className="app-shell">
        {/* Keyboard Accessibility Skip Link */}
        <a
          href="#main-content"
          className="skip-link"
          onClick={handleSkipClick}
          onKeyDown={handleSkipKeyDown}
        >
          Skip to main content <kbd className="skip-hint">Press Enter ↵</kbd>
        </a>

        {/* Main Landmark Header */}
        <AppHeader currentRoute={currentRoute} />

        {/* Main Landmark Reading Surface */}
        <main id="main-content" className="app-main" tabIndex={-1} role="main">
          <div className={`main-container ${currentRoute === 'lesson' ? 'main-container-wide' : ''}`}>
            {renderView()}
          </div>
        </main>

        {/* Contentinfo Landmark Footer */}
        <AppFooter />
      </div>
    </ThemeProvider>
  )
}
