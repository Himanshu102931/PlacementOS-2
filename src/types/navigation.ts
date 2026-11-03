export type RouteId =
  | 'welcome'
  | 'paths'
  | 'foundations'
  | 'subjects'
  | 'careers'
  | 'progress'
  | 'settings'
  | 'lesson'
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
    label: 'Home',
    isPrimary: true,
    description: 'First-visit orientation and goal-free entry',
  },
  paths: {
    id: 'paths',
    path: '#/paths',
    label: 'Paths',
    isPrimary: true,
    description: 'Curated learning pathways and structured course syllabi',
  },
  subjects: {
    id: 'subjects',
    path: '#/subjects',
    label: 'Browse Topics',
    isPrimary: true,
    description: 'Curriculum catalog and module status register',
  },
  progress: {
    id: 'progress',
    path: '#/progress',
    label: 'Progress',
    isPrimary: true,
    description: 'Evidence model and learning provenance tiers',
  },
  foundations: {
    id: 'foundations',
    path: '#/foundations',
    label: 'Foundations',
    isPrimary: false,
    description: 'Core computing concepts and zero-goal starting point',
  },
  careers: {
    id: 'careers',
    path: '#/careers',
    label: 'Explore Career Paths',
    isPrimary: false,
    description: 'Optional, reversible career tracks and placement preview',
  },
  settings: {
    id: 'settings',
    path: '#/settings',
    label: 'Settings',
    isPrimary: false,
    description: 'Local-first storage and data transparency',
  },
  lesson: {
    id: 'lesson',
    path: '#/lesson',
    label: 'Lesson Reader',
    isPrimary: false,
    description: 'Active interactive lesson reader',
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
  ROUTES.paths,
  ROUTES.subjects,
  ROUTES.progress,
]

export const SECONDARY_NAV_ITEMS: RouteDefinition[] = [
  ROUTES.settings,
]

/**
 * Normalizes a URL hash into a recognized RouteId.
 * Gracefully preserves active lesson route when section anchors or in-page jumps are encountered.
 */
export function parseRouteFromHash(hash: string, currentFallback: RouteId = 'welcome'): RouteId {
  // If the hash is an in-page element jump (e.g. skip link '#main-content'),
  // keep the current active route rather than navigating away.
  if (hash === '#main-content' || hash === '' || hash === '#') {
    return currentFallback
  }

  // Strip leading hash and normalize
  const cleanHash = hash.startsWith('#') ? hash : `#${hash}`

  // If hash is an in-page section anchor within a lesson (e.g. #sec-recap, #/sec-recap),
  // recover to the lesson route instead of kicking learner to 404 or Welcome.
  if (
    cleanHash.startsWith('#sec-') ||
    cleanHash.startsWith('#fig-') ||
    cleanHash.startsWith('#ex-') ||
    cleanHash.startsWith('#/sec-') ||
    cleanHash.startsWith('#/fig-') ||
    cleanHash.startsWith('#/ex-')
  ) {
    return currentFallback === 'lesson' ? 'lesson' : 'lesson'
  }

  if (cleanHash === '#/' || cleanHash === '#/welcome') {
    return 'welcome'
  }
  if (cleanHash === '#/paths' || cleanHash.startsWith('#/paths/')) {
    return 'paths'
  }
  if (cleanHash === '#/foundations') {
    return 'foundations'
  }
  if (cleanHash === '#/subjects' || cleanHash === '#/learn' || cleanHash === '#/topics') {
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
  if (
    cleanHash === '#/lesson' ||
    cleanHash.startsWith('#/lesson/') ||
    cleanHash === '#/lessons' ||
    cleanHash.startsWith('#/lessons/')
  ) {
    return 'lesson'
  }

  return 'not-found'
}

/**
 * Extracts a target learning path ID from a URL hash like `#/paths/cs-foundations`.
 * Returns undefined when on `#/paths` (All Paths overview).
 */
export function parsePathIdFromHash(hash: string): string | undefined {
  const cleanHash = hash.startsWith('#') ? hash : `#${hash}`
  if (cleanHash.startsWith('#/paths/')) {
    const rawId = cleanHash.slice('#/paths/'.length).trim()
    const strippedId = rawId.split('#')[0].split('?')[0]
    return strippedId || undefined
  }
  return undefined
}

/**
 * Extracts a target lesson ID from a URL hash like `#/lesson/CM-001-L01`.
 * Defaults to 'CM-001-L01' if on `#/lesson` without an ID, or if recovering from a section anchor.
 */
export function parseLessonIdFromHash(hash: string, defaultId: string = 'CM-001-L01'): string {
  const cleanHash = hash.startsWith('#') ? hash : `#${hash}`
  if (cleanHash.startsWith('#/lesson/')) {
    const rawId = cleanHash.slice('#/lesson/'.length).trim()
    const strippedId = rawId.split('#')[0]
    return strippedId || defaultId
  }
  if (cleanHash.startsWith('#/lessons/')) {
    const rawId = cleanHash.slice('#/lessons/'.length).trim()
    const strippedId = rawId.split('#')[0]
    return strippedId || defaultId
  }
  return defaultId
}
