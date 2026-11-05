import { describe, expect, it } from 'vitest'
import { validateLessonIntegrity } from '../services/curriculum/lessonValidator'
import { LESSON_CM001_L01 } from '../data/lessons/cm001L01'
import { LESSON_CM001_L02 } from '../data/lessons/cm001L02'
import { LESSON_CM001_L03 } from '../data/lessons/cm001L03'
import { LESSON_CM005_L01 } from '../data/lessons/cm005L01'
import { LESSON_CM009_L03 } from '../data/lessons/cm009L03'
import { LESSON_CM019_L01 } from '../data/lessons/cm019L01'
import { LESSON_CM046_L01 } from '../data/lessons/cm046L01'
import { LESSON_CM057_L01 } from '../data/lessons/cm057L01'
import type { LessonDefinition } from '../types/lesson'

describe('Curriculum QA & Pedagogical Integrity Validator (M4 Task 01 & Task 03)', () => {
  it('1. validates the canonical first lesson CM-001-L01 cleanly with zero errors', () => {
    const receipt = validateLessonIntegrity(LESSON_CM001_L01)
    expect(receipt.isValid).toBe(true)
    expect(receipt.blockingIssuesCount).toBe(0)
    expect(receipt.lessonId).toBe('CM-001-L01')
    expect(receipt.qualityStatus).toBe('published')
  })

  it('1b. validates canonical lesson CM-001-L02 cleanly with zero errors', () => {
    const receipt = validateLessonIntegrity(LESSON_CM001_L02)
    expect(receipt.isValid).toBe(true)
    expect(receipt.blockingIssuesCount).toBe(0)
    expect(receipt.lessonId).toBe('CM-001-L02')
    expect(receipt.qualityStatus).toBe('published')
  })

  it('1c. validates canonical lesson CM-001-L03 cleanly with zero errors', () => {
    const receipt = validateLessonIntegrity(LESSON_CM001_L03)
    expect(receipt.isValid).toBe(true)
    expect(receipt.blockingIssuesCount).toBe(0)
    expect(receipt.lessonId).toBe('CM-001-L03')
    expect(receipt.qualityStatus).toBe('published')
  })

  it('1d. validates pilot lesson CM-005-L01 (Foundations) cleanly with zero errors', () => {
    const receipt = validateLessonIntegrity(LESSON_CM005_L01)
    expect(receipt.isValid).toBe(true)
    expect(receipt.blockingIssuesCount).toBe(0)
    expect(receipt.lessonId).toBe('CM-005-L01')
    expect(receipt.qualityStatus).toBe('published')
  })

  it('1e. validates pilot lesson CM-009-L03 (Mathematics) cleanly with zero errors', () => {
    const receipt = validateLessonIntegrity(LESSON_CM009_L03)
    expect(receipt.isValid).toBe(true)
    expect(receipt.blockingIssuesCount).toBe(0)
    expect(receipt.lessonId).toBe('CM-009-L03')
    expect(receipt.qualityStatus).toBe('published')
  })

  it('1f. validates pilot lesson CM-019-L01 (Python) cleanly with zero errors', () => {
    const receipt = validateLessonIntegrity(LESSON_CM019_L01)
    expect(receipt.isValid).toBe(true)
    expect(receipt.blockingIssuesCount).toBe(0)
    expect(receipt.lessonId).toBe('CM-019-L01')
    expect(receipt.qualityStatus).toBe('published')
  })

  it('1g. validates pilot lesson CM-046-L01 (SQL) cleanly with zero errors', () => {
    const receipt = validateLessonIntegrity(LESSON_CM046_L01)
    expect(receipt.isValid).toBe(true)
    expect(receipt.blockingIssuesCount).toBe(0)
    expect(receipt.lessonId).toBe('CM-046-L01')
    expect(receipt.qualityStatus).toBe('published')
  })

  it('1h. validates pilot lesson CM-057-L01 (DSA) cleanly with zero errors', () => {
    const receipt = validateLessonIntegrity(LESSON_CM057_L01)
    expect(receipt.isValid).toBe(true)
    expect(receipt.blockingIssuesCount).toBe(0)
    expect(receipt.lessonId).toBe('CM-057-L01')
    expect(receipt.qualityStatus).toBe('published')
  })

  it('2. blocks a lesson with an invalid or unregistered canonical ID', () => {
    const invalidLesson: LessonDefinition = {
      ...LESSON_CM001_L01,
      metadata: {
        ...LESSON_CM001_L01.metadata,
        id: 'FAKE-999-L99',
        moduleId: 'FAKE-999',
      },
    }

    const receipt = validateLessonIntegrity(invalidLesson)
    expect(receipt.isValid).toBe(false)
    expect(receipt.blockingIssuesCount).toBeGreaterThan(0)
    expect(receipt.issues.some(i => i.rule === 'canonical-id-format')).toBe(true)
    expect(receipt.issues.some(i => i.rule === 'parent-module-unregistered')).toBe(true)
  })

  it('3. blocks a lesson claiming human review without external reviewer identity', () => {
    const unverifiedReviewLesson: LessonDefinition = {
      ...LESSON_CM001_L01,
      metadata: {
        ...LESSON_CM001_L01.metadata,
        qaStatus: 'externally_human_reviewed',
        provenanceDetails: {
          canonicalId: 'CM-001-L01',
          authoringMethod: 'structured_manual',
          license: 'CC-BY-4.0',
          // externalReviewer is missing
        },
      },
    }

    const receipt = validateLessonIntegrity(unverifiedReviewLesson)
    expect(receipt.isValid).toBe(false)
    expect(receipt.issues.some(i => i.rule === 'unsupported-claim-human-review')).toBe(true)
  })

  it('4. blocks a lesson claiming novice piloted without verifiable pilot receipt', () => {
    const unverifiedPilotLesson: LessonDefinition = {
      ...LESSON_CM001_L01,
      metadata: {
        ...LESSON_CM001_L01.metadata,
        qaStatus: 'novice_piloted',
        provenanceDetails: {
          canonicalId: 'CM-001-L01',
          authoringMethod: 'structured_manual',
          license: 'CC-BY-4.0',
          // pilotReceipt is missing
        },
      },
    }

    const receipt = validateLessonIntegrity(unverifiedPilotLesson)
    expect(receipt.isValid).toBe(false)
    expect(receipt.issues.some(i => i.rule === 'unsupported-claim-novice-pilot')).toBe(true)
  })

  it('5. blocks checks or practice with missing explanations or no correct options', () => {
    const defectiveCheckLesson: LessonDefinition = {
      ...LESSON_CM001_L01,
      guidedCheck: {
        ...LESSON_CM001_L01.guidedCheck,
        options: [
          { id: 'o1', text: 'Option 1', isCorrect: false, explanation: 'Nope' },
          { id: 'o2', text: 'Option 2', isCorrect: false, explanation: 'Also nope' },
        ],
      },
    }

    const receipt = validateLessonIntegrity(defectiveCheckLesson)
    expect(receipt.isValid).toBe(false)
    expect(receipt.issues.some(i => i.rule === 'guided-check-no-correct-answer')).toBe(true)
  })

  it('6. enforces analogy limitation invariant when analogy callouts are used', () => {
    const flawedAnalogyLesson: LessonDefinition = {
      ...LESSON_CM001_L01,
      sections: [
        {
          id: 'sec-analogy',
          title: 'Analogy Section',
          paragraphs: ['A file is like a sheet of paper.'],
          callout: {
            type: 'analogy',
            title: 'Office Analogy',
            content: 'Folders are filing cabinets.',
            // limitation is missing
          },
        },
      ],
    }

    const receipt = validateLessonIntegrity(flawedAnalogyLesson)
    expect(receipt.isValid).toBe(false)
    expect(receipt.issues.some(i => i.rule === 'analogy-limitation-missing')).toBe(true)
  })
})
