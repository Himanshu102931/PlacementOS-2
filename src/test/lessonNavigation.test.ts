import { describe, expect, it } from 'vitest'
import {
  getOrderedPublishedLessons,
  resolveLessonNavigation,
} from '../utils/lessonNavigation'
import { ALL_CANONICAL_LEAVES } from '../data/curriculum/canonicalCatalog'

describe('Lesson Navigation Sequential Resolution (M4 Task 04)', () => {
  it('1. correctly orders all currently published lessons', () => {
    const published = getOrderedPublishedLessons()
    expect(published).toHaveLength(160)
    expect(published.map(p => p.id)).toEqual(ALL_CANONICAL_LEAVES.filter(l => l.isPublished).map(l => l.id))

    published.forEach(p => {
      expect(p.route).toBe(`#/lesson/${p.id}`)
    })
  })

  it('2. first published lesson (CM-001-L01) boundary: Previous is null, Next is CM-001-L02', () => {
    const nav = resolveLessonNavigation('CM-001-L01')
    expect(nav.previousLesson).toBeNull()
    expect(nav.nextLesson).toBeDefined()
    expect(nav.nextLesson?.id).toBe('CM-001-L02')
    expect(nav.nextLesson?.route).toBe('#/lesson/CM-001-L02')
    expect(nav.coursePathId).toBe('cs-foundations')
  })

  it('3. intermediate published lesson (CM-001-L02): Previous is L01, Next is L03', () => {
    const nav = resolveLessonNavigation('CM-001-L02')
    expect(nav.previousLesson).toBeDefined()
    expect(nav.previousLesson?.id).toBe('CM-001-L01')
    expect(nav.previousLesson?.route).toBe('#/lesson/CM-001-L01')

    expect(nav.nextLesson).toBeDefined()
    expect(nav.nextLesson?.id).toBe('CM-001-L03')
    expect(nav.nextLesson?.route).toBe('#/lesson/CM-001-L03')
  })

  it('4. resolves transitions across modules and recognizes final boundary at CM-074-L04', () => {
    // CM-001-L03 transitions into CM-002-L01
    const navL03 = resolveLessonNavigation('CM-001-L03')
    expect(navL03.previousLesson?.id).toBe('CM-001-L02')
    expect(navL03.nextLesson?.id).toBe('CM-002-L01')

    // CM-002-L04 transitions into CM-003-L01
    const nav002L04 = resolveLessonNavigation('CM-002-L04')
    expect(nav002L04.previousLesson?.id).toBe('CM-002-L03')
    expect(nav002L04.nextLesson?.id).toBe('CM-003-L01')

    // Transitions across placement modules
    const nav071L04 = resolveLessonNavigation('CM-071-L04')
    expect(nav071L04.previousLesson?.id).toBe('CM-071-L03')
    expect(nav071L04.nextLesson?.id).toBe('CM-072-L01')

    const nav072L01 = resolveLessonNavigation('CM-072-L01')
    expect(nav072L01.previousLesson?.id).toBe('CM-071-L04')
    expect(nav072L01.nextLesson?.id).toBe('CM-072-L02')

    const navLast = resolveLessonNavigation('CM-074-L04')
    expect(navLast.previousLesson?.id).toBe('CM-074-L03')
    expect(navLast.nextLesson).toBeNull()
  })

  it('5. handles case-insensitive lesson IDs seamlessly', () => {
    const navUpper = resolveLessonNavigation('CM-001-L02')
    const navLower = resolveLessonNavigation('cm-001-l02')

    expect(navUpper.previousLesson?.id).toBe(navLower.previousLesson?.id)
    expect(navUpper.nextLesson?.id).toBe(navLower.nextLesson?.id)
  })

  it('6. safely handles non-existent or unauthored lesson IDs without throwing', () => {
    const nav = resolveLessonNavigation('CM-999-L99')
    // Defaults to first in sequence, no crashing
    expect(nav.previousLesson).toBeNull()
    expect(nav.coursePathId).toBe('cs-foundations')
  })
})
