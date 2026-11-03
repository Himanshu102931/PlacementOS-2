import { describe, expect, it } from 'vitest'
import {
  parseRouteFromHash,
  parsePathIdFromHash,
  parseLessonIdFromHash,
  PRIMARY_NAV_ITEMS,
  ROUTES,
} from '../types/navigation'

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
    expect(parseRouteFromHash('#/paths')).toBe('paths')
    expect(parseRouteFromHash('#/paths/cs-foundations')).toBe('paths')
    expect(parseRouteFromHash('#/foundations')).toBe('foundations')
    expect(parseRouteFromHash('#/subjects')).toBe('subjects')
    expect(parseRouteFromHash('#/learn')).toBe('subjects')
    expect(parseRouteFromHash('#/topics')).toBe('subjects')
    expect(parseRouteFromHash('#/careers')).toBe('careers')
  })

  it('correctly parses secondary routes and lesson route', () => {
    expect(parseRouteFromHash('#/progress')).toBe('progress')
    expect(parseRouteFromHash('#/settings')).toBe('settings')
    expect(parseRouteFromHash('#/lesson')).toBe('lesson')
    expect(parseRouteFromHash('#/lesson/CM-001-L01')).toBe('lesson')
    expect(parseRouteFromHash('#/lessons')).toBe('lesson')
    expect(parseRouteFromHash('#/lessons/CM-001-L01')).toBe('lesson')
  })

  it('safely recovers lesson in-page section anchors to lesson route', () => {
    expect(parseRouteFromHash('#sec-recap')).toBe('lesson')
    expect(parseRouteFromHash('#/sec-recap')).toBe('lesson')
    expect(parseRouteFromHash('#sec-why')).toBe('lesson')
    expect(parseRouteFromHash('#fig-structure')).toBe('lesson')
  })

  it('returns not-found for unknown hash paths', () => {
    expect(parseRouteFromHash('#/unknown-route')).toBe('not-found')
    expect(parseRouteFromHash('#/some/nested/missing')).toBe('not-found')
  })

  it('provides the correct set of primary navigation items', () => {
    expect(PRIMARY_NAV_ITEMS).toHaveLength(4)
    expect(PRIMARY_NAV_ITEMS.map((item) => item.id)).toEqual([
      'welcome',
      'paths',
      'subjects',
      'progress',
    ])
  })

  it('ensures each route definition has a valid path and label', () => {
    for (const [key, route] of Object.entries(ROUTES)) {
      expect(route.id).toBe(key)
      expect(route.path.startsWith('#')).toBe(true)
      expect(route.label.length).toBeGreaterThan(0)
    }
  })

  it('correctly extracts path IDs from URL hashes', () => {
    expect(parsePathIdFromHash('#/paths')).toBeUndefined()
    expect(parsePathIdFromHash('#/paths/cs-foundations')).toBe('cs-foundations')
    expect(parsePathIdFromHash('#/paths/frontend')).toBe('frontend')
  })

  it('correctly extracts lesson IDs from URL hashes', () => {
    expect(parseLessonIdFromHash('#/lesson/CM-001-L01')).toBe('CM-001-L01')
    expect(parseLessonIdFromHash('#/lessons/CM-001-L01')).toBe('CM-001-L01')
    expect(parseLessonIdFromHash('#/lesson/CM-002-L01#sec-diagram')).toBe('CM-002-L01')
    expect(parseLessonIdFromHash('#/lessons/CM-002-L01#sec-diagram')).toBe('CM-002-L01')
    expect(parseLessonIdFromHash('#/lesson')).toBe('CM-001-L01')
    expect(parseLessonIdFromHash('#/lessons')).toBe('CM-001-L01')
    expect(parseLessonIdFromHash('#/foundations', 'CM-001-L01')).toBe('CM-001-L01')
  })
})
