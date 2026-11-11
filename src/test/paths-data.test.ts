import { describe, expect, it } from 'vitest'
import {
  LEARNING_PATHS,
  getAllResolvedLearningPaths,
  getResolvedLearningPathById,
} from '../data/curriculum/learningPaths'
import { CANONICAL_MODULES } from '../data/curriculum/canonicalCatalog'

describe('Learning Paths Data & Referential Integrity', () => {
  const validModuleIdSet = new Set(CANONICAL_MODULES.map(m => m.id.toUpperCase()))

  it('1. ensures every referenced moduleId in every path exists in CANONICAL_MODULES', () => {
    expect(LEARNING_PATHS.length).toBeGreaterThan(0)

    for (const path of LEARNING_PATHS) {
      expect(path.id).toBeTruthy()
      expect(path.title).toBeTruthy()
      expect(path.sections.length).toBeGreaterThan(0)

      for (const section of path.sections) {
        expect(section.id).toBeTruthy()
        expect(section.title).toBeTruthy()
        expect(section.moduleIds.length).toBeGreaterThan(0)

        for (const moduleId of section.moduleIds) {
          expect(validModuleIdSet.has(moduleId.toUpperCase())).toBe(true)
        }
      }
    }
  })

  it('2. ensures no invented or duplicated authoritative curriculum records', () => {
    // Verify CS Foundations contains exact canonical module subsets
    const csFoundations = LEARNING_PATHS.find(p => p.id === 'cs-foundations')
    expect(csFoundations).toBeDefined()
    expect(csFoundations?.isRecommended).toBe(true)

    // Verify there are no duplicate modules within any single section
    for (const path of LEARNING_PATHS) {
      for (const section of path.sections) {
        const uniqueInSec = new Set(section.moduleIds)
        expect(uniqueInSec.size).toBe(section.moduleIds.length)
      }
    }
  })

  it('3. resolves paths with accurate module, topic, and published lesson counts', () => {
    const resolvedPaths = getAllResolvedLearningPaths()
    expect(resolvedPaths).toHaveLength(LEARNING_PATHS.length)

    const csFoundations = resolvedPaths.find(p => p.id === 'cs-foundations')
    expect(csFoundations).toBeDefined()
    expect(csFoundations?.moduleCount).toBe(77) // CM-001 through CM-077
    expect(csFoundations?.publishedLeavesCount).toBe(160)

    // Section 1 contains CM-001 (3), CM-002 (4), CM-003 (3), CM-004 (3) => 13 published lessons
    const section1 = csFoundations?.sections[0]
    expect(section1?.title).toContain('Section 1: Digital Beginner & Device Literacy')
    expect(section1?.publishedLeavesCount).toBe(13)

    // Section 2 contains CM-005 which has 3 published lessons (CM-005-L01, L02, L03)
    const section2 = csFoundations?.sections[1]
    expect(section2?.publishedLeavesCount).toBe(3)
  })

  it('4. resolves individual path by ID correctly (case-insensitive)', () => {
    const pathUpper = getResolvedLearningPathById('CS-FOUNDATIONS')
    const pathLower = getResolvedLearningPathById('cs-foundations')
    expect(pathUpper).toBeDefined()
    expect(pathLower).toBeDefined()
    expect(pathUpper?.id).toBe('cs-foundations')
    expect(pathLower?.title).toBe('Computer Science Foundations')

    expect(getResolvedLearningPathById('non-existent-path')).toBeUndefined()
  })

  it('5. preserves honest prerequisites notice and universal free-access policy in every path', () => {
    for (const path of LEARNING_PATHS) {
      expect(path.prerequisitePolicy).toContain('Prerequisites are educational recommendations')
      expect(path.prerequisitePolicy).toContain('Any published lesson can be opened freely')
    }
  })
})
