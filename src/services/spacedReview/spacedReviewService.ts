/**
 * PlacementOS 2.0 - Spaced Revision & Retrieval Scheduling Service
 *
 * Implements a deterministic, conservative retrieval interval policy aligned with:
 * - docs/research-baseline/02_SPECIFICATIONS/ARCHITECTURE_AND_DATA_CONTRACT.md (Section 3)
 * - Evidence Provenance Framework (Assistance-aware intervals, zero fake mastery)
 *
 * INTERVAL POLICY (Conservative Sequence):
 * Repetition 1 (First successful recall):  1 day   (24h)
 * Repetition 2 (Second successful recall): 3 days  (72h)
 * Repetition 3 (Third successful recall):  7 days  (168h)
 * Repetition 4 (Fourth successful recall): 14 days (336h)
 * Repetition 5+ (Retained milestone):      30 days (720h max interval)
 *
 * REMEDIATION & HONEST EVIDENCE RULES:
 * - Incorrect attempt resets repetition count to 0, sets status to 'lapsed', interval to 1 day.
 * - Assisted attempt (hints used) is classified as Tier 3; interval is capped at 1 day and does
 *   NOT advance repetition count toward retention.
 * - Unassisted correct attempt (Tier 2/4) advances repetition count and expands interval.
 * - Reaching 'retained' status represents formative retrieval mastery, NEVER proctored Tier 4
 *   independent transfer evidence.
 */

import type {
  AttemptEventRecord,
  LearnerProgressRepository,
  ReviewStatus,
  SpacedReviewRecord,
} from '../../storage/types'
import { isLessonPublished } from '../../data/lessons'

export const CONSERVATIVE_INTERVALS_DAYS = [1, 3, 7, 14, 30] as const
export const SCHEDULING_POLICY_VERSION = 'placementos-conservative-v1'

const MS_PER_DAY = 24 * 60 * 60 * 1000

export interface CalculateReviewOptions {
  attempt: AttemptEventRecord
  existingRecord?: SpacedReviewRecord | null
  now?: Date
}

/**
 * Calculates the next spaced review record deterministically based on an attempt event.
 * Pure function: accepts an optional `now` Date for test reproducibility.
 */
export function calculateNextSpacedReview({
  attempt,
  existingRecord,
  now,
}: CalculateReviewOptions): SpacedReviewRecord {
  const referenceTime = now ?? (attempt.attemptedAt ? new Date(attempt.attemptedAt) : new Date())

  const isUnassisted =
    attempt.hintsUsed === 0 &&
    (attempt.assistanceLevel === 'none' || !attempt.assistanceLevel)

  let repetitionCount: number
  let intervalDays: number
  let status: ReviewStatus

  if (!attempt.isCorrect) {
    // 1. Remediation path: incorrect answer resets progression
    repetitionCount = 0
    intervalDays = 1
    status = 'lapsed'
  } else if (!isUnassisted) {
    // 2. Assisted path (Tier 3 Assisted): correct with hints
    // Consolidates encoding but does NOT advance repetition level
    repetitionCount = existingRecord?.repetitionCount ?? 0
    intervalDays = 1
    status = 'learning'
  } else {
    // 3. Unassisted correct path (Tier 2 Self-Check / Tier 4 Independent)
    const prevRep = existingRecord?.repetitionCount ?? 0
    repetitionCount = prevRep + 1

    const index = Math.min(
      repetitionCount - 1,
      CONSERVATIVE_INTERVALS_DAYS.length - 1,
    )
    intervalDays = CONSERVATIVE_INTERVALS_DAYS[index]
    status =
      repetitionCount >= 5
        ? 'retained'
        : repetitionCount >= 2
        ? 'reviewing'
        : 'learning'
  }

  const nextDueTime = new Date(referenceTime.getTime() + intervalDays * MS_PER_DAY).toISOString()
  const existingExercises = existingRecord?.exerciseIds ?? []
  const exerciseIds = Array.from(new Set([...existingExercises, attempt.exerciseId]))

  return {
    recordId: `rev_${attempt.lessonId}`,
    topicOrLessonId: attempt.lessonId,
    competencyId: attempt.moduleId,
    exerciseIds,
    lastAttemptId: attempt.eventId,
    lastAttemptAt: attempt.attemptedAt,
    repetitionCount,
    intervalDays,
    easeFactor: existingRecord?.easeFactor ?? 2.5,
    lastReviewedAt: referenceTime.toISOString(),
    nextReviewDueAt: nextDueTime,
    status,
    schedulingPolicy: SCHEDULING_POLICY_VERSION,
    lastProvenance: attempt.provenance,
    lastAssistanceLevel: attempt.assistanceLevel,
  }
}

/**
 * Synchronizes spaced review records from all real attempt events in the repository.
 * Only published lessons generate review records.
 */
export async function syncSpacedReviewsForLearner(
  repo: LearnerProgressRepository,
  now = new Date(),
): Promise<SpacedReviewRecord[]> {
  const attempts = await repo.getAllAttempts()

  // Only consider attempts for published lessons
  const publishedAttempts = attempts.filter((a) => isLessonPublished(a.lessonId))
  if (publishedAttempts.length === 0) {
    return []
  }

  // Group by lesson ID
  const byLesson = new Map<string, AttemptEventRecord[]>()
  for (const att of publishedAttempts) {
    const list = byLesson.get(att.lessonId) ?? []
    list.push(att)
    byLesson.set(att.lessonId, list)
  }

  const updatedRecords: SpacedReviewRecord[] = []

  for (const [, lessonAttempts] of byLesson.entries()) {
    // Sort chronologically
    lessonAttempts.sort((a, b) => a.attemptedAt.localeCompare(b.attemptedAt))

    // Replay deterministically from full attempt history to guarantee idempotency
    let currentReview: SpacedReviewRecord | null = null
    for (const att of lessonAttempts) {
      const attTime = new Date(att.attemptedAt)
      const refTime = (now && attTime.getTime() > now.getTime()) ? now : attTime
      currentReview = calculateNextSpacedReview({
        attempt: att,
        existingRecord: currentReview,
        now: refTime,
      })
    }

    if (currentReview) {
      if (
        currentReview.nextReviewDueAt &&
        new Date(currentReview.nextReviewDueAt).getTime() <= now.getTime() &&
        currentReview.status === 'reviewing'
      ) {
        currentReview.status = 'review_due'
      }

      await repo.saveReviewRecord(currentReview)
      updatedRecords.push(currentReview)
    }
  }

  return updatedRecords
}

/**
 * Returns reviews that are currently due for retrieval.
 */
export function getDueReviews(
  records: SpacedReviewRecord[],
  now = new Date(),
): SpacedReviewRecord[] {
  const nowMs = now.getTime()
  return records.filter((r) => {
    if (!r.nextReviewDueAt) return false
    return new Date(r.nextReviewDueAt).getTime() <= nowMs
  })
}

/**
 * Returns reviews that are scheduled for future retrieval.
 */
export function getUpcomingReviews(
  records: SpacedReviewRecord[],
  now = new Date(),
): SpacedReviewRecord[] {
  const nowMs = now.getTime()
  return records.filter((r) => {
    if (!r.nextReviewDueAt) return false
    return new Date(r.nextReviewDueAt).getTime() > nowMs
  })
}
