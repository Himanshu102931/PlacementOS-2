/**
 * PlacementOS 2.0 - Batch 13 Curriculum Test Suite (M4-A1 Task 06)
 *
 * Verifies structural validity, pedagogical integrity, and catalog consistency
 * across all 13 newly authored canonical lessons:
 * - Foundations: CM-002-L01, CM-002-L02, CM-002-L03, CM-002-L04
 * - Mathematics: CM-009-L01, CM-009-L02
 * - Programming: CM-017-L01
 * - Python: CM-019-L02
 * - JavaScript: CM-030-L01
 * - Engineering: CM-034-L01
 * - CS-Core: CM-039-L01
 * - DSA: CM-056-L01
 * - Placement: CM-070-L01
 *
 * Enforces cumulative invariant: 21 published core primary outcomes across 13 modules.
 */

import { describe, expect, it } from 'vitest'
import {
  ALL_CANONICAL_LEAVES,
  CANONICAL_MODULES,
} from '../data/curriculum/canonicalCatalog'
import { getLeafById, getModuleById } from '../utils/curriculumCatalog'
import {
  getExerciseDisplayTitle,
  getLessonDisplayTitle,
} from '../data/lessons'
import {
  getAllAuthorLessons as getAllPublishedLessons,
  getAuthorLessonById as getLessonById,
} from '../data/lessons/authorRegistry'
import { LESSON_CM002_L01 } from '../data/lessons/cm002L01'
import { LESSON_CM002_L02 } from '../data/lessons/cm002L02'
import { LESSON_CM002_L03 } from '../data/lessons/cm002L03'
import { LESSON_CM002_L04 } from '../data/lessons/cm002L04'
import { LESSON_CM009_L01 } from '../data/lessons/cm009L01'
import { LESSON_CM009_L02 } from '../data/lessons/cm009L02'
import { LESSON_CM017_L01 } from '../data/lessons/cm017L01'
import { LESSON_CM019_L02 } from '../data/lessons/cm019L02'
import { LESSON_CM030_L01 } from '../data/lessons/cm030L01'
import { LESSON_CM034_L01 } from '../data/lessons/cm034L01'
import { LESSON_CM039_L01 } from '../data/lessons/cm039L01'
import { LESSON_CM056_L01 } from '../data/lessons/cm056L01'
import { LESSON_CM070_L01 } from '../data/lessons/cm070L01'
import { validateLessonIntegrity } from '../services/curriculum/lessonValidator'

describe('M4-A1 Task 06: Expanded 13-Outcome Curriculum Batch', () => {
  const BATCH_13_LESSONS = [
    LESSON_CM002_L01,
    LESSON_CM002_L02,
    LESSON_CM002_L03,
    LESSON_CM002_L04,
    LESSON_CM009_L01,
    LESSON_CM009_L02,
    LESSON_CM017_L01,
    LESSON_CM019_L02,
    LESSON_CM030_L01,
    LESSON_CM034_L01,
    LESSON_CM039_L01,
    LESSON_CM056_L01,
    LESSON_CM070_L01,
  ]

  it('1. verifies all 13 new lessons pass integrity validation with 0 blocking issues', () => {
    BATCH_13_LESSONS.forEach((lesson) => {
      const receipt = validateLessonIntegrity(lesson)
      expect(receipt.isValid).toBe(true)
      expect(receipt.blockingIssuesCount).toBe(0)
      expect(receipt.qualityStatus).toBe('published')
      expect(receipt.lessonId).toBe(lesson.metadata.id)
    })
  })

  it('2. verifies canonical metadata, module mappings, and competencies for all 13 lessons', () => {
    BATCH_13_LESSONS.forEach((lesson) => {
      const canonicalLeaf = getLeafById(lesson.metadata.id)
      expect(canonicalLeaf).toBeDefined()
      expect(canonicalLeaf?.isPublished).toBe(true)
      expect(canonicalLeaf?.lessonRoute).toBe(`#/lesson/${lesson.metadata.id}`)

      const canonicalMod = getModuleById(lesson.metadata.moduleId)
      expect(canonicalMod).toBeDefined()
      expect(canonicalMod?.leaves.some((l) => l.id === lesson.metadata.id)).toBe(true)

      // Verified non-empty learning objectives and stable content revision
      expect(lesson.metadata.learningObjectives.length).toBeGreaterThanOrEqual(4)
      expect(lesson.metadata.contentRevision).toMatch(/^m4-a1-cm\d{3}l\d{2}-v1$/)
    })
  })

  it('3. enforces 14-element structural completeness across all 13 new lessons', () => {
    BATCH_13_LESSONS.forEach((lesson) => {
      // 1. Objectives & Title
      expect(lesson.metadata.title).toBeTruthy()
      expect(lesson.metadata.learningObjectives.length).toBeGreaterThanOrEqual(4)

      // 2. Epigraph
      expect(lesson.epigraph?.quote).toBeTruthy()

      // 3. Motivation / Why
      expect(lesson.why.context.length).toBeGreaterThan(50)
      expect(lesson.why.importance.length).toBeGreaterThan(50)
      expect(lesson.why.successCriteria.length).toBeGreaterThanOrEqual(3)

      // 4. Prerequisites & Reassurance
      expect(lesson.beforeYouBegin.reassurance.length).toBeGreaterThan(20)

      // 5. Teaching sections with key terms
      expect(lesson.sections.length).toBeGreaterThanOrEqual(3)
      const allTerms = lesson.sections.flatMap((s) => s.keyTerms || [])
      expect(allTerms.length).toBeGreaterThanOrEqual(2)

      // 6. Explicit limitations on analogies
      lesson.sections.forEach((s) => {
        if (s.callout?.type === 'analogy') {
          expect(s.callout.limitation).toBeDefined()
          expect(s.callout.limitation!.length).toBeGreaterThan(20)
        }
      })

      // 7. Diagram / Schematic
      expect(lesson.diagram).toBeDefined()
      const diagramBody = lesson.diagram?.content || lesson.diagram?.asciiArt
      expect(diagramBody && diagramBody.length > 20).toBe(true)

      // 8. Formative Check (guidedCheck)
      expect(lesson.guidedCheck).toBeDefined()
      const chk = lesson.guidedCheck
      expect(chk.options.length).toBeGreaterThanOrEqual(4)
      expect(chk.options.filter((o) => o.isCorrect).length).toBe(1)
      chk.options.forEach((o) => {
        expect(o.explanation.length).toBeGreaterThan(15)
      })
      expect(chk.hint).toBeDefined()

      // 9. Misconception / Counterexample
      expect(lesson.misconceptions && lesson.misconceptions.length > 0).toBe(true)
      expect(lesson.misconceptions.length).toBeGreaterThanOrEqual(3)
      lesson.misconceptions.forEach((m) => {
        expect(m.misconception.length).toBeGreaterThan(10)
        expect(m.reality.length).toBeGreaterThan(10)
        expect(m.whyItMatters.length).toBeGreaterThan(10)
      })

      // 10. Independent Practice
      expect(lesson.independentPractice).toBeDefined()
      expect(lesson.independentPractice.options.length).toBeGreaterThanOrEqual(4)
      expect(lesson.independentPractice.rubric.observableCriteria.length).toBeGreaterThanOrEqual(3)
      expect(lesson.independentPractice.evidenceNote).toContain('Evaluated in memory')

      // 11. Recap & Next Step
      expect(lesson.recap.summaryPoints.length).toBeGreaterThanOrEqual(4)
      expect(lesson.recap.deliberatePracticePrompt.length).toBeGreaterThan(20)
      expect(lesson.recap.nextSuggestedOutcome?.id).toBeTruthy()

      // 12. References
      expect(lesson.metadata.references?.length).toBeGreaterThanOrEqual(2)

      // 13. License
      expect(lesson.metadata.license).toBe('CC-BY-4.0 (Original Educational Material)')

      // 14. Version
      expect(lesson.metadata.version).toBe('1.0.0')
    })
  })

  it('4. enforces cumulative publication invariant: exactly 160 published core primary lessons', () => {
    const allPublished = getAllPublishedLessons()
    expect(allPublished).toHaveLength(160)

    const expected160Ids = [
      "CM-001-L01",
      "CM-001-L02",
      "CM-001-L03",
      "CM-002-L01",
      "CM-002-L02",
      "CM-002-L03",
      "CM-002-L04",
      "CM-003-L01",
      "CM-003-L02",
      "CM-003-L03",
      "CM-004-L01",
      "CM-004-L02",
      "CM-004-L03",
      "CM-005-L01",
      "CM-005-L02",
      "CM-005-L03",
      "CM-009-L01",
      "CM-009-L02",
      "CM-009-L03",
      "CM-009-L04",
      "CM-010-L01",
      "CM-010-L02",
      "CM-010-L03",
      "CM-010-L04",
      "CM-011-L01",
      "CM-011-L02",
      "CM-011-L03",
      "CM-012-L01",
      "CM-012-L02",
      "CM-012-L03",
      "CM-013-L01",
      "CM-013-L02",
      "CM-013-L03",
      "CM-017-L01",
      "CM-017-L02",
      "CM-017-L03",
      "CM-018-L01",
      "CM-019-L01",
      "CM-019-L02",
      "CM-019-L03",
      "CM-020-L01",
      "CM-020-L02",
      "CM-020-L03",
      "CM-021-L01",
      "CM-021-L02",
      "CM-021-L03",
      "CM-021-L04",
      "CM-022-L01",
      "CM-022-L02",
      "CM-022-L03",
      "CM-023-L01",
      "CM-023-L02",
      "CM-023-L03",
      "CM-024-L01",
      "CM-024-L02",
      "CM-024-L03",
      "CM-025-L01",
      "CM-025-L02",
      "CM-025-L03",
      "CM-030-L01",
      "CM-030-L02",
      "CM-030-L03",
      "CM-031-L01",
      "CM-031-L02",
      "CM-031-L03",
      "CM-032-L01",
      "CM-032-L02",
      "CM-034-L01",
      "CM-034-L02",
      "CM-034-L03",
      "CM-035-L01",
      "CM-035-L02",
      "CM-035-L03",
      "CM-036-L01",
      "CM-036-L02",
      "CM-036-L03",
      "CM-037-L01",
      "CM-039-L01",
      "CM-039-L02",
      "CM-039-L03",
      "CM-040-L01",
      "CM-040-L02",
      "CM-040-L03",
      "CM-041-L01",
      "CM-041-L02",
      "CM-041-L03",
      "CM-042-L01",
      "CM-042-L02",
      "CM-042-L03",
      "CM-043-L01",
      "CM-043-L02",
      "CM-043-L03",
      "CM-044-L01",
      "CM-044-L02",
      "CM-044-L03",
      "CM-046-L01",
      "CM-056-L01",
      "CM-056-L02",
      "CM-056-L03",
      "CM-057-L01",
      "CM-057-L02",
      "CM-057-L03",
      "CM-058-L01",
      "CM-058-L02",
      "CM-058-L03",
      "CM-059-L01",
      "CM-059-L02",
      "CM-059-L03",
      "CM-060-L01",
      "CM-060-L02",
      "CM-070-L01",
      "CM-070-L02",
      "CM-070-L03",
      "CM-070-L04",
      "CM-071-L01",
      "CM-071-L02",
      "CM-071-L03",
      "CM-071-L04",
      "CM-072-L01",
      "CM-073-L02",
      "CM-045-L01",
      "CM-045-L02",
      "CM-045-L03",
      "CM-046-L02",
      "CM-046-L03",
      "CM-047-L01",
      "CM-047-L02",
      "CM-047-L03",
      "CM-048-L01",
      "CM-048-L02",
      "CM-048-L03",
      "CM-049-L01",
      "CM-049-L02",
      "CM-049-L03",
      "CM-050-L01",
      "CM-060-L03",
      "CM-061-L01",
      "CM-061-L02",
      "CM-061-L03",
      "CM-065-L01",
      "CM-062-L01",
      "CM-062-L02",
      "CM-062-L03",
      "CM-063-L01",
      "CM-063-L02",
      "CM-063-L03",
      "CM-064-L01",
      "CM-064-L02",
      "CM-064-L03",
      "CM-064-L04",
      "CM-072-L02",
      "CM-072-L03",
      "CM-072-L04",
      "CM-073-L01",
      "CM-073-L03",
      "CM-073-L04",
      "CM-074-L01",
      "CM-074-L02",
      "CM-074-L03",
      "CM-074-L04"
    ]

    expect(allPublished.map((l) => l.metadata.id)).toEqual(expected160Ids)

    // Registry matches catalog publication status
    expected160Ids.forEach((id) => {
      const fromRegistry = getLessonById(id)
      expect(fromRegistry).toBeDefined()
      expect(fromRegistry?.metadata.id).toBe(id)

      const fromCatalog = getLeafById(id)
      expect(fromCatalog).toBeDefined()
      expect(fromCatalog?.isPublished).toBe(true)
      expect(fromCatalog?.lessonRoute).toBe(`#/lesson/${id}`)
    })

    // Check module publication statuses:
    // Fully published modules: 48
    const fullyPublishedModules = CANONICAL_MODULES.filter((m) => m.publicationStatus === 'published')
    expect(fullyPublishedModules).toHaveLength(48)
    expect(fullyPublishedModules.map((m) => m.id).sort()).toEqual([
      "CM-001",
      "CM-002",
      "CM-003",
      "CM-004",
      "CM-005",
      "CM-009",
      "CM-010",
      "CM-011",
      "CM-012",
      "CM-013",
      "CM-017",
      "CM-019",
      "CM-020",
      "CM-021",
      "CM-022",
      "CM-023",
      "CM-024",
      "CM-025",
      "CM-030",
      "CM-031",
      "CM-034",
      "CM-035",
      "CM-036",
      "CM-039",
      "CM-040",
      "CM-041",
      "CM-042",
      "CM-043",
      "CM-044",
      "CM-045",
      "CM-046",
      "CM-047",
      "CM-048",
      "CM-049",
      "CM-056",
      "CM-057",
      "CM-058",
      "CM-059",
      "CM-060",
      "CM-061",
      "CM-062",
      "CM-063",
      "CM-064",
      "CM-070",
      "CM-071",
      "CM-072",
      "CM-073",
      "CM-074"
    ].sort())

    // Partially published modules: exactly 5
    const partiallyPublishedModules = CANONICAL_MODULES.filter((m) => m.publicationStatus === 'partially_authored')
    expect(partiallyPublishedModules).toHaveLength(5)
    expect(partiallyPublishedModules.map((m) => m.id).sort()).toEqual([
      "CM-018",
      "CM-032",
      "CM-037",
      "CM-050",
      "CM-065"
    ].sort())

    // Planned primary modules: exactly 74 (127 - 48 - 5 = 74)
    const plannedPrimaryModules = CANONICAL_MODULES.filter((m) => m.publicationStatus === 'planned')
    expect(plannedPrimaryModules).toHaveLength(74)
    expect(fullyPublishedModules.length + partiallyPublishedModules.length + plannedPrimaryModules.length).toBe(127)

    // Total leaves in ALL_CANONICAL_LEAVES that are published: exactly 160
    const publishedLeavesInCatalog = ALL_CANONICAL_LEAVES.filter((l) => l.isPublished)
    expect(publishedLeavesInCatalog).toHaveLength(160)
  })

  it('5. resolves lesson titles and exercise titles consistently', () => {
    BATCH_13_LESSONS.forEach((lesson) => {
      const title = getLessonDisplayTitle(lesson)
      expect(title).toBe(lesson.metadata.title)
      expect(title.length).toBeGreaterThan(5)

      if (lesson.independentPractice) {
        const exerciseTitle = getExerciseDisplayTitle(lesson.metadata.id, lesson.independentPractice.id)
        expect(exerciseTitle).toBe(lesson.independentPractice.title)
      }
    })
  })
})
