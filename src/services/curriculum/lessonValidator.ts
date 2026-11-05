/**
 * PlacementOS 2.0 - Curriculum QA & Pedagogical Integrity Validator
 *
 * Invariants:
 * 1. Every published lesson must map strictly to canonical curriculum identifiers (CM-001 through CM-127 or CG-01 through CG-30).
 * 2. Every claimed learning objective must be backed by substantive teaching and assessment.
 * 3. Every formative check and assignment must possess an unambiguous deterministic verifier or explicit rubric criteria.
 * 4. Content provenance, authoring method, and license must be recorded.
 * 5. Quality gates strictly separate automated checks from human peer reviews and novice pilots.
 *    Statuses 'externally_human_reviewed' and 'novice_piloted' require explicit verifiable receipts.
 * 6. Failed validation strictly blocks the lesson outcome from being counted as validated curriculum progress.
 */

import {
  ALL_CANONICAL_LEAVES,
  CANONICAL_GAP_SUPPLEMENTS,
  CANONICAL_MODULES,
} from '../../data/curriculum/canonicalCatalog'
import type { LessonDefinition, LessonQAStatus } from '../../types/lesson'

export interface LessonValidationIssue {
  severity: 'error' | 'warning'
  rule: string
  message: string
}

export interface LessonValidationReceipt {
  lessonId: string
  isValid: boolean
  blockingIssuesCount: number
  warningsCount: number
  issues: LessonValidationIssue[]
  qualityStatus: LessonQAStatus
  mappedOutcomeId: string
  timestamp: string
}

const CANONICAL_MODULE_IDS = new Set<string>([
  ...CANONICAL_MODULES.map(m => m.id.toUpperCase()),
  ...CANONICAL_GAP_SUPPLEMENTS.map(g => g.id.toUpperCase()),
])

const CANONICAL_LEAF_IDS = new Set<string>(
  ALL_CANONICAL_LEAVES.map(l => l.id.toUpperCase())
)

const LESSON_ID_FORMAT = /^(CM-\d{3}-L\d{2}|CG-\d{2}-S\d{2})$/i

/**
 * Validates a lesson definition against strict architectural and pedagogical requirements.
 */
export function validateLessonIntegrity(lesson: LessonDefinition): LessonValidationReceipt {
  const issues: LessonValidationIssue[] = []
  const { metadata, why, beforeYouBegin, sections, guidedCheck, independentPractice } = lesson

  // 1. Canonical Identifier Verification
  if (!metadata || !metadata.id) {
    issues.push({
      severity: 'error',
      rule: 'canonical-id-missing',
      message: 'Lesson is missing metadata.id.',
    })
  } else {
    const cleanId = metadata.id.trim().toUpperCase()
    if (!LESSON_ID_FORMAT.test(cleanId)) {
      issues.push({
        severity: 'error',
        rule: 'canonical-id-format',
        message: `Lesson ID "${metadata.id}" does not match canonical pattern (CM-xxx-Lyy or CG-xx-Syy).`,
      })
    }

    if (!CANONICAL_LEAF_IDS.has(cleanId)) {
      issues.push({
        severity: 'error',
        rule: 'canonical-leaf-unregistered',
        message: `Lesson ID "${cleanId}" is not registered in authoritative CANONICAL_LEAVES.`,
      })
    }
  }

  // 2. Parent Module Mapping
  if (!metadata?.moduleId) {
    issues.push({
      severity: 'error',
      rule: 'parent-module-missing',
      message: 'Lesson is missing metadata.moduleId.',
    })
  } else {
    const cleanModId = metadata.moduleId.trim().toUpperCase()
    if (!CANONICAL_MODULE_IDS.has(cleanModId)) {
      issues.push({
        severity: 'error',
        rule: 'parent-module-unregistered',
        message: `Parent module "${cleanModId}" is not registered in canonical modules.`,
      })
    }

    if (metadata.id && !metadata.id.toUpperCase().startsWith(cleanModId)) {
      issues.push({
        severity: 'error',
        rule: 'parent-module-mismatch',
        message: `Lesson ID "${metadata.id}" does not start with parent module prefix "${cleanModId}".`,
      })
    }
  }

  // 3. Learning Objectives & Pedagogical Spine
  if (!metadata?.learningObjectives || metadata.learningObjectives.length === 0) {
    issues.push({
      severity: 'error',
      rule: 'learning-objectives-empty',
      message: 'Lesson has no declared learning objectives.',
    })
  } else {
    for (let i = 0; i < metadata.learningObjectives.length; i++) {
      if (!metadata.learningObjectives[i].trim()) {
        issues.push({
          severity: 'error',
          rule: 'learning-objective-blank',
          message: `Learning objective at index ${i} is empty or whitespace.`,
        })
      }
    }
  }

  if (!why || !why.context || !why.importance || !why.successCriteria || why.successCriteria.length === 0) {
    issues.push({
      severity: 'error',
      rule: 'why-context-incomplete',
      message: 'Lesson must provide why.context, why.importance, and at least one success criterion.',
    })
  }

  if (!beforeYouBegin || !beforeYouBegin.reassurance) {
    issues.push({
      severity: 'warning',
      rule: 'before-you-begin-missing',
      message: 'Lesson beforeYouBegin section is missing reassurance for beginner learners.',
    })
  }

  // 4. Teaching Content & Structural Sections
  if (!sections || sections.length === 0) {
    issues.push({
      severity: 'error',
      rule: 'teaching-sections-empty',
      message: 'Lesson contains zero instructional teaching sections.',
    })
  } else {
    for (let sIdx = 0; sIdx < sections.length; sIdx++) {
      const s = sections[sIdx]
      if (!s.title || !s.title.trim()) {
        issues.push({
          severity: 'error',
          rule: 'section-title-missing',
          message: `Section at index ${sIdx} has no title.`,
        })
      }
      if (!s.paragraphs || s.paragraphs.length === 0) {
        issues.push({
          severity: 'error',
          rule: 'section-paragraphs-empty',
          message: `Section "${s.title || sIdx}" has no instructional prose paragraphs.`,
        })
      }

      // If analogy is used, enforce analogy limitation invariant
      if (s.callout?.type === 'analogy' && !s.callout.limitation) {
        issues.push({
          severity: 'error',
          rule: 'analogy-limitation-missing',
          message: `Analogy callout in section "${s.title}" is missing an explicit limitation.`,
        })
      }
    }
  }

  // 5. Formative Guided Check Assessment Integrity
  if (!guidedCheck) {
    issues.push({
      severity: 'error',
      rule: 'guided-check-missing',
      message: 'Lesson must provide a guidedCheck for formative understanding verification.',
    })
  } else {
    if (!guidedCheck.id) {
      issues.push({
        severity: 'error',
        rule: 'guided-check-id-missing',
        message: 'Guided check is missing an exercise ID.',
      })
    }
    if (!guidedCheck.options || guidedCheck.options.length < 2) {
      issues.push({
        severity: 'error',
        rule: 'guided-check-options-insufficient',
        message: 'Guided check must contain at least 2 multiple-choice options.',
      })
    } else {
      const correctOptions = guidedCheck.options.filter(o => o.isCorrect)
      if (correctOptions.length === 0) {
        issues.push({
          severity: 'error',
          rule: 'guided-check-no-correct-answer',
          message: 'Guided check has zero correct options marked.',
        })
      }
      for (let oIdx = 0; oIdx < guidedCheck.options.length; oIdx++) {
        const opt = guidedCheck.options[oIdx]
        if (!opt.explanation || !opt.explanation.trim()) {
          issues.push({
            severity: 'error',
            rule: 'guided-check-missing-explanation',
            message: `Guided check option "${opt.id || oIdx}" is missing an educational explanation.`,
          })
        }
      }
    }

    if (!guidedCheck.hint || !guidedCheck.hint.trim()) {
      issues.push({
        severity: 'warning',
        rule: 'guided-check-hint-recommended',
        message: 'Guided check is missing a progressive hint to assist struggling learners.',
      })
    }
  }

  // 6. Independent Practice Assessment & Rubric Integrity
  if (!independentPractice) {
    issues.push({
      severity: 'error',
      rule: 'independent-practice-missing',
      message: 'Lesson must provide an independentPractice challenge.',
    })
  } else {
    if (!independentPractice.id) {
      issues.push({
        severity: 'error',
        rule: 'independent-practice-id-missing',
        message: 'Independent practice is missing an exercise ID.',
      })
    }
    if (!independentPractice.rubric || !independentPractice.rubric.observableCriteria || independentPractice.rubric.observableCriteria.length === 0) {
      issues.push({
        severity: 'error',
        rule: 'independent-practice-rubric-missing',
        message: 'Independent practice must declare explicit observable criteria in its rubric.',
      })
    }
    if (!independentPractice.options || independentPractice.options.length < 2) {
      issues.push({
        severity: 'error',
        rule: 'independent-practice-options-insufficient',
        message: 'Independent practice must contain at least 2 options.',
      })
    } else {
      const correctOptions = independentPractice.options.filter(o => o.isCorrect)
      if (correctOptions.length === 0) {
        issues.push({
          severity: 'error',
          rule: 'independent-practice-no-correct-answer',
          message: 'Independent practice has zero correct options marked.',
        })
      }
    }
  }

  // 7. Provenance, Rights & License
  if (!metadata?.license || !metadata.license.trim()) {
    issues.push({
      severity: 'error',
      rule: 'license-missing',
      message: 'Lesson metadata must declare an explicit open educational license.',
    })
  }

  // 8. QA Status Gates & Honest Verification Invariants
  const qaStatus: LessonQAStatus = metadata?.qaStatus || 'authored'
  const provenance = metadata?.provenanceDetails

  if (qaStatus === 'externally_human_reviewed' && !provenance?.externalReviewer) {
    issues.push({
      severity: 'error',
      rule: 'unsupported-claim-human-review',
      message: 'Cannot assign status "externally_human_reviewed" without verifiable external reviewer identity in provenanceDetails.externalReviewer.',
    })
  }

  if (qaStatus === 'novice_piloted' && !provenance?.pilotReceipt) {
    issues.push({
      severity: 'error',
      rule: 'unsupported-claim-novice-pilot',
      message: 'Cannot assign status "novice_piloted" without verifiable learner pilot evidence receipt in provenanceDetails.pilotReceipt.',
    })
  }

  const blockingCount = issues.filter(i => i.severity === 'error').length
  const warningCount = issues.filter(i => i.severity === 'warning').length

  return {
    lessonId: metadata?.id || 'UNKNOWN',
    isValid: blockingCount === 0,
    blockingIssuesCount: blockingCount,
    warningsCount: warningCount,
    issues,
    qualityStatus: qaStatus,
    mappedOutcomeId: metadata?.id || 'UNKNOWN',
    timestamp: new Date().toISOString(),
  }
}
