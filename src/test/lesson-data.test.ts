import { describe, expect, it } from 'vitest'
import {
  CANONICAL_FIRST_LESSON_ID,
  isLessonPublished,
  getLessonMetadata,
  getAllPublishedLessonMetadata,
  getLessonDisplayTitle,
  getExerciseDisplayTitle,
  loadLessonById,
} from '../data/lessons'
import {
  AUTHOR_LESSON_REGISTRY,
  getAllAuthorLessons,
  getAuthorLessonById,
} from '../data/lessons/authorRegistry'
import { LESSON_CM001_L01 } from '../data/lessons/cm001L01'

describe('Canonical Lesson Data Contract (CM-001-L01)', () => {
  it('maps to documented canonical curriculum identifiers', () => {
    expect(CANONICAL_FIRST_LESSON_ID).toBe('CM-001-L01')
    expect(LESSON_CM001_L01.metadata.id).toBe('CM-001-L01')
    expect(LESSON_CM001_L01.metadata.moduleId).toBe('CM-001')
    expect(LESSON_CM001_L01.metadata.moduleTitle).toBe('File and device literacy')
    expect(LESSON_CM001_L01.metadata.competencyId).toBe('DIG-01')
    expect(LESSON_CM001_L01.metadata.family).toBe('Foundations')
    expect(LESSON_CM001_L01.metadata.level).toBe('Absolute Beginner')
  })

  it('declares 0 prior prerequisites for entry-level foundations', () => {
    expect(LESSON_CM001_L01.metadata.prerequisites).toHaveLength(1)
    expect(LESSON_CM001_L01.metadata.prerequisites[0].id).toBe('NONE')
    expect(LESSON_CM001_L01.metadata.prerequisites[0].status).toBe('satisfied')
  })

  it('clearly identifies estimated learning time as an estimate', () => {
    expect(LESSON_CM001_L01.metadata.estimatedMinutes).toBeGreaterThan(0)
    expect(LESSON_CM001_L01.metadata.estimatedMinutesLabel).toMatch(/estimated/i)
  })

  it('contains all required pedagogical sections according to the non-AI teaching contract', () => {
    // 1. Why this topic matters
    expect(LESSON_CM001_L01.why.context.length).toBeGreaterThan(50)
    expect(LESSON_CM001_L01.why.importance.length).toBeGreaterThan(50)
    expect(LESSON_CM001_L01.why.successCriteria.length).toBeGreaterThanOrEqual(3)

    // 2. Before you begin
    expect(LESSON_CM001_L01.beforeYouBegin.assumedKnowledge.length).toBeGreaterThan(0)
    expect(LESSON_CM001_L01.beforeYouBegin.reassurance.length).toBeGreaterThan(30)

    // 3. Structured teaching sections with definitions and analogy with limitations
    expect(LESSON_CM001_L01.sections.length).toBeGreaterThanOrEqual(3)
    const hasAnalogy = LESSON_CM001_L01.sections.some(
      (s) => s.callout && s.callout.type === 'analogy' && s.callout.limitation,
    )
    expect(hasAnalogy).toBe(true)

    const hasKeyTerms = LESSON_CM001_L01.sections.some(
      (s) => s.keyTerms && s.keyTerms.length > 0,
    )
    expect(hasKeyTerms).toBe(true)

    // 4. Diagram / Schematic
    expect(LESSON_CM001_L01.diagram.id).toBeDefined()
    expect(LESSON_CM001_L01.diagram.caption.length).toBeGreaterThan(30)
    expect(LESSON_CM001_L01.diagram.ariaLabel.length).toBeGreaterThan(30)

    // 5. Fully worked example with step-by-step reasoning
    expect(LESSON_CM001_L01.workedExample.steps.length).toBeGreaterThanOrEqual(3)
    for (const step of LESSON_CM001_L01.workedExample.steps) {
      expect(step.stepNumber).toBeGreaterThan(0)
      expect(step.title.length).toBeGreaterThan(5)
      expect(step.action.length).toBeGreaterThan(5)
      expect(step.explanation.length).toBeGreaterThan(20)
      expect(step.expectedOutcome.length).toBeGreaterThan(10)
    }

    // 6. Common misconceptions
    expect(LESSON_CM001_L01.misconceptions.length).toBeGreaterThanOrEqual(3)
    for (const misc of LESSON_CM001_L01.misconceptions) {
      expect(misc.misconception.length).toBeGreaterThan(10)
      expect(misc.reality.length).toBeGreaterThan(20)
      expect(misc.whyItMatters.length).toBeGreaterThan(10)
    }

    // 7. Interactive understanding check
    expect(LESSON_CM001_L01.guidedCheck.options.length).toBeGreaterThanOrEqual(4)
    const correctGuided = LESSON_CM001_L01.guidedCheck.options.filter((o) => o.isCorrect)
    expect(correctGuided).toHaveLength(1)
    for (const opt of LESSON_CM001_L01.guidedCheck.options) {
      expect(opt.explanation.length).toBeGreaterThan(20)
    }
    expect(LESSON_CM001_L01.guidedCheck.hint).toBeDefined()

    // 8. Independent practice with rubric
    expect(LESSON_CM001_L01.independentPractice.scenario.length).toBeGreaterThan(30)
    expect(LESSON_CM001_L01.independentPractice.options.length).toBeGreaterThanOrEqual(3)
    const correctPractice = LESSON_CM001_L01.independentPractice.options.filter((o) => o.isCorrect)
    expect(correctPractice).toHaveLength(1)
    expect(LESSON_CM001_L01.independentPractice.rubric.observableCriteria.length).toBeGreaterThanOrEqual(2)
    expect(LESSON_CM001_L01.independentPractice.rubric.evidenceMethod.length).toBeGreaterThan(10)

    // 9. Technical architectural notes
    expect(LESSON_CM001_L01.technicalNotes.length).toBeGreaterThanOrEqual(3)
    for (const note of LESSON_CM001_L01.technicalNotes) {
      expect(note.number).toBeDefined()
      expect(note.title.length).toBeGreaterThan(5)
      expect(note.content.length).toBeGreaterThan(20)
    }

    // 10. Lesson recap
    expect(LESSON_CM001_L01.recap.summaryPoints.length).toBeGreaterThanOrEqual(3)
    expect(LESSON_CM001_L01.recap.deliberatePracticePrompt.length).toBeGreaterThan(20)
    expect(LESSON_CM001_L01.recap.nextSuggestedOutcome.id).toBe('CM-001-L02')
  })

  it('supports author registry lookups by canonical and normalized IDs for all published lessons', () => {
    expect(AUTHOR_LESSON_REGISTRY['CM-001-L01']).toBeDefined()
    const expectedIds = [
      'CM-001-L01', 'CM-001-L02', 'CM-001-L03',
      'CM-005-L01', 'CM-009-L03', 'CM-019-L01', 'CM-046-L01', 'CM-057-L01',
    ]

    expectedIds.forEach(id => {
      const upper = getAuthorLessonById(id)
      const lower = getAuthorLessonById(id.toLowerCase())
      expect(upper).toBeDefined()
      expect(lower).toBeDefined()
      expect(upper?.metadata.id).toBe(id)
      expect(lower?.metadata.id).toBe(id)
    })
    expect(getAuthorLessonById('NON-EXISTENT-ID')).toBeUndefined()
  })

  it('supports lightweight synchronous manifest queries and title resolution', () => {
    expect(isLessonPublished('CM-001-L01')).toBe(true)
    expect(isLessonPublished('cm-001-l01')).toBe(true)
    expect(isLessonPublished('NON-EXISTENT-ID')).toBe(false)

    const meta = getLessonMetadata('CM-001-L01')
    expect(meta).toBeDefined()
    expect(meta?.title).toBe('Files, Folders, and Project Organization')
    expect(meta?.moduleId).toBe('CM-001')
    expect(meta?.estimatedMinutes).toBe(15)

    expect(getLessonDisplayTitle('CM-001-L01')).toBe('Files, Folders, and Project Organization')
    expect(getLessonDisplayTitle(meta)).toBe('Files, Folders, and Project Organization')

    const exTitle = getExerciseDisplayTitle('CM-001-L01', 'chk-relative-path')
    expect(exTitle).toMatch(/Guided/i)

    const allMeta = getAllPublishedLessonMetadata()
    expect(allMeta).toHaveLength(160)
  })

  it('loads full lesson manuscripts on demand via loadLessonById', async () => {
    const lesson = await loadLessonById('CM-001-L01')
    expect(lesson).toBeDefined()
    expect(lesson?.metadata.id).toBe('CM-001-L01')
    expect(lesson?.sections.length).toBeGreaterThan(0)
    expect(lesson?.guidedCheck).toBeDefined()
    expect(lesson?.independentPractice).toBeDefined()

    const unpublished = await loadLessonById('NON-EXISTENT-ID')
    expect(unpublished).toBeNull()
  })

  it('returns canonical published lessons via getAllAuthorLessons with catalog consistency', () => {
    const published = getAllAuthorLessons()
    expect(published).toHaveLength(160)
    const publishedIds = published.map(l => l.metadata.id)
    expect(publishedIds).toEqual([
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
    ])
    published.forEach(l => {
      expect(['READY_FOR_PILOT', 'PUBLISHED']).toContain(l.metadata.status)
      if (l.metadata.qaStatus) {
        expect(l.metadata.qaStatus).toBe('published')
      }
      expect(l.sections.length).toBeGreaterThan(0)
      expect(l.guidedCheck).toBeDefined()
      expect(l.independentPractice).toBeDefined()
    })
  })
})
