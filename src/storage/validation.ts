/**
 * PlacementOS 2.0 - Storage Validation & Provenance Invariants
 *
 * Ensures data integrity and enforces strict pedagogical invariants:
 * - Module and lesson identifiers must conform to canonical naming conventions.
 * - Assistance and hints permanently downgrade evidence away from Tier 4 Independent.
 * - Reading engagement cannot be fabricated or promoted into competency.
 */

import type {
  AssistanceLevel,
  AttemptEventRecord,
  CreateAttemptEventInput,
  EvidenceProvenanceTier,
  LearnerBackupEnvelope,
} from './types'
import { CURRENT_STORAGE_VERSION } from './types'

const MODULE_ID_PATTERN = /^(CM-\d{3}|CG-\d{2})$/
const LESSON_ID_PATTERN = /^(CM-\d{3}-L\d{2}|CG-\d{2}-S\d{2})$/i

export const VALID_PATH_IDS = new Set([
  'cs-foundations',
  'frontend',
  'backend',
  'fullstack',
  'data-analyst',
  'applied-ml',
])

export function isValidModuleId(id: unknown): id is string {
  return typeof id === 'string' && MODULE_ID_PATTERN.test(id)
}

export function isValidLessonId(id: unknown): id is string {
  return typeof id === 'string' && LESSON_ID_PATTERN.test(id)
}

export function isValidPathId(id: unknown): boolean {
  if (id === null) return true
  return typeof id === 'string' && VALID_PATH_IDS.has(id)
}

/**
 * Enforces the non-negotiable provenance invariant:
 * - If hints were used or solutions were revealed, evidence is permanently classified as Assisted (Tier 3).
 * - Client-evaluated and self-checked browser practice is classified as Self-Check (Tier 2).
 * - Tier 4 (Verified Independent Transfer) requires an authorized external verifier ('evaluator' or 'peer_reviewed'),
 *   a correct result, zero hints, and zero assistance.
 */
export function deriveHonestProvenance(
  exerciseType: CreateAttemptEventInput['exerciseType'],
  assistanceLevel: AssistanceLevel,
  hintsUsed: number,
  isCorrect: boolean,
  explicitProvenance?: EvidenceProvenanceTier,
  verifier?: CreateAttemptEventInput['verifier'],
): EvidenceProvenanceTier {
  // If hints were used or solution was revealed, it is strictly assisted (Tier 3)
  if (
    hintsUsed > 0 ||
    assistanceLevel === 'hints_viewed' ||
    assistanceLevel === 'solution_revealed' ||
    assistanceLevel === 'guided_step_by_step'
  ) {
    return 'tier_3_assisted'
  }

  // Formative guided checks are reflective self-checks (Tier 2)
  if (exerciseType === 'guided-check') {
    return 'tier_2_self_check'
  }

  // Independent practice in the browser without an external evaluator verifier
  // is recorded as Self-Checked practice (Tier 2), not independently verified mastery.
  if (exerciseType === 'independent-practice') {
    if (
      explicitProvenance === 'tier_4_independent' &&
      (verifier === 'evaluator' || verifier === 'peer_reviewed') &&
      isCorrect
    ) {
      return 'tier_4_independent'
    }
    return 'tier_2_self_check'
  }

  if (explicitProvenance === 'tier_4_independent') {
    if ((verifier === 'evaluator' || verifier === 'peer_reviewed') && isCorrect) {
      return 'tier_4_independent'
    }
    return 'tier_2_self_check'
  }

  return explicitProvenance || 'tier_2_self_check'
}

/**
 * Generates an immutable, collision-resistant event identifier.
 */
export function generateEventId(prefix = 'evt'): string {
  const timestamp = Date.now().toString(36)
  const random = Math.random().toString(36).substring(2, 9)
  return `${prefix}_${timestamp}_${random}`
}

/**
 * Validates and normalizes an attempt input into an immutable AttemptEventRecord.
 */
export function normalizeAttemptInput(input: CreateAttemptEventInput): AttemptEventRecord {
  const hintsUsed = Math.max(0, input.hintsUsed ?? 0)

  // Derive assistance level if not provided
  let assistanceLevel: AssistanceLevel = input.assistanceLevel ?? 'none'
  if (hintsUsed > 0 && assistanceLevel === 'none') {
    assistanceLevel = 'hints_viewed'
  }

  const verifier =
    input.verifier ??
    (input.exerciseType === 'guided-check' || input.exerciseType === 'independent-practice'
      ? 'client_deterministic_rule'
      : 'self_reported')

  const provenance = deriveHonestProvenance(
    input.exerciseType,
    assistanceLevel,
    hintsUsed,
    input.isCorrect,
    input.provenance,
    verifier,
  )

  // Tier 4 Independent requires correct answer, 0 hints, and verified provenance
  const evidenceThresholdSatisfied =
    input.isCorrect &&
    hintsUsed === 0 &&
    assistanceLevel === 'none' &&
    provenance === 'tier_4_independent' &&
    (input.evidenceThresholdSatisfied ?? false)

  return {
    eventId: generateEventId('evt'),
    lessonId: input.lessonId,
    moduleId: input.moduleId,
    exerciseId: input.exerciseId,
    exerciseType: input.exerciseType,
    attemptedAt: new Date().toISOString(),
    selectedOptionId: input.selectedOptionId,
    isCorrect: input.isCorrect,
    hintsUsed,
    assistanceLevel,
    provenance,
    verifier,
    evidenceThresholdSatisfied,
    rubricCriteriaMet: input.rubricCriteriaMet ? [...input.rubricCriteriaMet] : undefined,
    contentVersion: input.contentVersion,
    exerciseVersion: input.exerciseVersion,
    answerKeyRevision: input.answerKeyRevision,
  }
}

/**
 * Validates the schema envelope structure before importing or loading data.
 */
export function validateBackupEnvelope(data: unknown): data is LearnerBackupEnvelope {
  if (!data || typeof data !== 'object') return false
  const candidate = data as Partial<LearnerBackupEnvelope>

  if (typeof candidate.schemaVersion !== 'number') return false
  if (candidate.schemaVersion > CURRENT_STORAGE_VERSION) return false
  if (typeof candidate.exportedAt !== 'string') return false
  if (!candidate.profile || candidate.profile.id !== 'default') return false
  if (!Array.isArray(candidate.lessonActivities)) return false
  if (!Array.isArray(candidate.attemptEvents)) return false
  if (!Array.isArray(candidate.reviewRecords)) return false

  return true
}

export interface BackupValidationResult {
  valid: boolean
  error?: string
  envelope?: LearnerBackupEnvelope
}

/**
 * Deep validation of a backup envelope and all nested records.
 * Returns actionable error explanations if validation fails.
 */
export function validateAndSanitizeBackupEnvelope(data: unknown): BackupValidationResult {
  if (!data || typeof data !== 'object') {
    return { valid: false, error: 'Backup data must be a valid JSON object.' }
  }

  const candidate = data as Partial<LearnerBackupEnvelope>

  if (typeof candidate.schemaVersion !== 'number') {
    return { valid: false, error: 'Backup is missing schemaVersion.' }
  }
  if (candidate.schemaVersion > CURRENT_STORAGE_VERSION) {
    return {
      valid: false,
      error: `Backup schema version ${candidate.schemaVersion} is newer than supported version ${CURRENT_STORAGE_VERSION}. Please update PlacementOS.`,
    }
  }
  if (candidate.schemaVersion < 1) {
    return { valid: false, error: 'Unsupported legacy backup schema version.' }
  }

  if (typeof candidate.exportedAt !== 'string') {
    return { valid: false, error: 'Backup is missing valid exportedAt timestamp.' }
  }

  if (!candidate.profile || typeof candidate.profile !== 'object' || candidate.profile.id !== 'default') {
    return { valid: false, error: 'Backup profile is missing or invalid.' }
  }

  if (candidate.profile.selectedPathId !== null && !isValidPathId(candidate.profile.selectedPathId)) {
    return { valid: false, error: `Invalid selectedPathId in profile: ${candidate.profile.selectedPathId}` }
  }

  if (!Array.isArray(candidate.lessonActivities)) {
    return { valid: false, error: 'lessonActivities must be an array.' }
  }
  for (const act of candidate.lessonActivities) {
    if (!isValidLessonId(act.lessonId)) {
      return { valid: false, error: `Invalid lessonId in activities: ${act.lessonId}` }
    }
    if (!isValidModuleId(act.moduleId)) {
      return { valid: false, error: `Invalid moduleId in activities: ${act.moduleId}` }
    }
    if (typeof act.visitCount !== 'number' || act.visitCount < 0) {
      return { valid: false, error: `Invalid visitCount for lesson ${act.lessonId}` }
    }
    if (act.studyMarkCount !== undefined && (typeof act.studyMarkCount !== 'number' || act.studyMarkCount < 0)) {
      return { valid: false, error: `Invalid studyMarkCount for lesson ${act.lessonId}` }
    }
    if (act.resetCount !== undefined && (typeof act.resetCount !== 'number' || act.resetCount < 0)) {
      return { valid: false, error: `Invalid resetCount for lesson ${act.lessonId}` }
    }
    // Backward compatibility: normalize legacy records without studyMarkCount
    if (act.studyMarkCount === undefined) {
      act.studyMarkCount = act.learnerReportedCompleted ? 1 : 0
    }
  }

  if (!Array.isArray(candidate.attemptEvents)) {
    return { valid: false, error: 'attemptEvents must be an array.' }
  }
  for (const att of candidate.attemptEvents) {
    if (typeof att.eventId !== 'string' || !att.eventId.trim()) {
      return { valid: false, error: 'Missing or empty eventId in attemptEvents.' }
    }
    if (!isValidLessonId(att.lessonId)) {
      return { valid: false, error: `Invalid lessonId in attemptEvents: ${att.lessonId}` }
    }
    if (!isValidModuleId(att.moduleId)) {
      return { valid: false, error: `Invalid moduleId in attemptEvents: ${att.moduleId}` }
    }
    if (typeof att.isCorrect !== 'boolean') {
      return { valid: false, error: `Invalid isCorrect flag in attempt ${att.eventId}` }
    }
  }

  if (!Array.isArray(candidate.reviewRecords)) {
    return { valid: false, error: 'reviewRecords must be an array.' }
  }
  for (const rev of candidate.reviewRecords) {
    if (typeof rev.recordId !== 'string' || !rev.recordId.trim()) {
      return { valid: false, error: 'Missing or empty recordId in reviewRecords.' }
    }
    if (typeof rev.repetitionCount !== 'number' || rev.repetitionCount < 0) {
      return { valid: false, error: `Invalid repetitionCount in review ${rev.recordId}` }
    }
  }

  return {
    valid: true,
    envelope: candidate as LearnerBackupEnvelope,
  }
}
