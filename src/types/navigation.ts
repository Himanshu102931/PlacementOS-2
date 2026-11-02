export type RouteId =
  | 'welcome'
  | 'foundations'
  | 'subjects'
  | 'careers'
  | 'progress'
  | 'settings'
  | 'not-found'

export interface RouteDefinition {
  id: RouteId
  path: string
  label: string
  isPrimary: boolean
  description: string
}

export const ROUTES: Record<RouteId, RouteDefinition> = {
  welcome: {
    id: 'welcome',
    path: '#/',
    label: 'Welcome',
    isPrimary: true,
    description: 'First-visit orientation and goal-free entry',
  },
  foundations: {
    id: 'foundations',
    path: '#/foundations',
    label: 'Foundations',
    isPrimary: true,
    description: 'Core computing concepts and zero-goal starting point',
  },
  subjects: {
    id: 'subjects',
    path: '#/subjects',
    label: 'Browse Subjects',
    isPrimary: true,
    description: 'Curriculum catalog and module status register',
  },
  careers: {
    id: 'careers',
    path: '#/careers',
    label: 'Explore Career Paths',
    isPrimary: true,
    description: 'Optional, reversible career tracks and placement preview',
  },
  progress: {
    id: 'progress',
    path: '#/progress',
    label: 'Progress',
    isPrimary: false,
    description: 'Evidence model and learning provenance tiers',
  },
  settings: {
    id: 'settings',
    path: '#/settings',
    label: 'Settings',
    isPrimary: false,
    description: 'Local-first storage and data transparency',
  },
  'not-found': {
    id: 'not-found',
    path: '#/404',
    label: 'Not Found',
    isPrimary: false,
    description: 'Unknown destination recovery',
  },
}

export const PRIMARY_NAV_ITEMS: RouteDefinition[] = [
  ROUTES.welcome,
  ROUTES.foundations,
  ROUTES.subjects,
  ROUTES.careers,
]

export const SECONDARY_NAV_ITEMS: RouteDefinition[] = [
  ROUTES.progress,
  ROUTES.settings,
]

/**
 * Normalizes a URL hash into a recognized RouteId.
 * Ignores in-page anchor jumps like '#main-content'.
 */
export function parseRouteFromHash(hash: string, currentFallback: RouteId = 'welcome'): RouteId {
  // If the hash is an in-page element jump (e.g., skip link '#main-content'),
  // keep the current active route rather than navigating away.
  if (hash === '#main-content' || hash === '' || hash === '#') {
    return currentFallback
  }

  // Strip leading hash and normalize
  const cleanHash = hash.startsWith('#') ? hash : `#${hash}`

  if (cleanHash === '#/' || cleanHash === '#/welcome') {
    return 'welcome'
  }
  if (cleanHash === '#/foundations') {
    return 'foundations'
  }
  if (cleanHash === '#/subjects' || cleanHash === '#/learn') {
    return 'subjects'
  }
  if (cleanHash === '#/careers') {
    return 'careers'
  }
  if (cleanHash === '#/progress') {
    return 'progress'
  }
  if (cleanHash === '#/settings') {
    return 'settings'
  }

  return 'not-found'
}
