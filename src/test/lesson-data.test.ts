import { describe, expect, it } from 'vitest'
import {
  LESSON_REGISTRY,
  CANONICAL_FIRST_LESSON_ID,
  getLessonById,
  getAllPublishedLessons,
} from '../data/lessons'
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

  it('supports registry lookups by canonical and normalized IDs', () => {
    expect(LESSON_REGISTRY['CM-001-L01']).toBe(LESSON_CM001_L01)
    expect(getLessonById('CM-001-L01')).toBe(LESSON_CM001_L01)
    expect(getLessonById('cm-001-l01')).toBe(LESSON_CM001_L01)
    expect(getLessonById('CM-001-l01')).toBe(LESSON_CM001_L01)
    expect(getLessonById('NON-EXISTENT-ID')).toBeUndefined()
  })

  it('returns canonical published lessons via getAllPublishedLessons', () => {
    const published = getAllPublishedLessons()
    expect(published).toHaveLength(1)
    expect(published[0].metadata.id).toBe('CM-001-L01')
    expect(published[0].metadata.status).toBe('READY_FOR_PILOT')
  })
})
