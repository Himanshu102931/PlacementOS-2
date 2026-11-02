import { describe, expect, it } from 'vitest'
import { parseRouteFromHash, PRIMARY_NAV_ITEMS, ROUTES } from '../types/navigation'

describe('Navigation route parsing', () => {
  it('defaults to current route when hash is empty or #', () => {
    expect(parseRouteFromHash('', 'welcome')).toBe('welcome')
    expect(parseRouteFromHash('#', 'foundations')).toBe('foundations')
  })

  it('preserves current route when skip link #main-content is clicked', () => {
    expect(parseRouteFromHash('#main-content', 'careers')).toBe('careers')
    expect(parseRouteFromHash('#main-content', 'subjects')).toBe('subjects')
  })

  it('correctly parses primary routes', () => {
    expect(parseRouteFromHash('#/')).toBe('welcome')
    expect(parseRouteFromHash('#/welcome')).toBe('welcome')
    expect(parseRouteFromHash('#/foundations')).toBe('foundations')
    expect(parseRouteFromHash('#/subjects')).toBe('subjects')
    expect(parseRouteFromHash('#/learn')).toBe('subjects')
    expect(parseRouteFromHash('#/careers')).toBe('careers')
  })

  it('correctly parses secondary routes', () => {
    expect(parseRouteFromHash('#/progress')).toBe('progress')
    expect(parseRouteFromHash('#/settings')).toBe('settings')
  })

  it('returns not-found for unknown hash paths', () => {
    expect(parseRouteFromHash('#/unknown-route')).toBe('not-found')
    expect(parseRouteFromHash('#/some/nested/missing')).toBe('not-found')
  })

  it('provides the correct set of primary navigation items', () => {
    expect(PRIMARY_NAV_ITEMS).toHaveLength(4)
    expect(PRIMARY_NAV_ITEMS.map((item) => item.id)).toEqual([
      'welcome',
      'foundations',
      'subjects',
      'careers',
    ])
  })

  it('ensures each route definition has a valid path and label', () => {
    for (const [key, route] of Object.entries(ROUTES)) {
      expect(route.id).toBe(key)
      expect(route.path.startsWith('#')).toBe(true)
      expect(route.label.length).toBeGreaterThan(0)
    }
  })
})
