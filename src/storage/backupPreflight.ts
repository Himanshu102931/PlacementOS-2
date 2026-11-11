/**
 * PlacementOS 2.0 - Backup Preflight & Export Verification
 *
 * Enforces the non-negotiable safety invariant:
 * Full learning-data reset and factory reset strictly require a
 * verified, restorable JSON backup before enabling destructive operations.
 *
 * Prevents data loss from failed, cancelled, or partial downloads.
 */

import type {
  LearnerBackupEnvelope,
  LearnerProgressRepository,
} from './types'
import {
  type BackupValidationResult,
  validateAndSanitizeBackupEnvelope,
} from './validation'

export interface BackupPreflightSummary {
  exportedAt: string
  lessonActivitiesCount: number
  attemptEventsCount: number
  spacedReviewsCount: number
  selectedPathId: string | null
  byteSize: number
  filename: string
  jsonString: string
  fingerprint: string
  envelope: LearnerBackupEnvelope
}

export interface BackupPreflightResult {
  success: boolean
  summary?: BackupPreflightSummary
  error?: string
}

/**
 * Computes a deterministic data fingerprint for a learner backup envelope.
 * Used to detect data mutations between backup generation and destructive action confirmation.
 */
export function computeEnvelopeFingerprint(envelope: LearnerBackupEnvelope): string {
  // Sort activities by lessonId for deterministic serialization
  const activitiesSummary = envelope.lessonActivities
    .slice()
    .sort((a, b) => a.lessonId.localeCompare(b.lessonId))
    .map(
      (a) =>
        `${a.lessonId}:${a.visitCount}:${a.studyMarkCount ?? 0}:${a.learnerReportedCompleted ? 1 : 0}:${a.completedSections.length}:${a.updatedAt}`,
    )
    .join(';')

  const attemptsSummary = envelope.attemptEvents
    .slice()
    .sort((a, b) => a.eventId.localeCompare(b.eventId))
    .map((e) => `${e.eventId}:${e.isCorrect ? 1 : 0}:${e.hintsUsed ?? 0}:${e.attemptedAt}`)
    .join(';')

  const reviewsSummary = envelope.reviewRecords
    .slice()
    .sort((a, b) => a.recordId.localeCompare(b.recordId))
    .map((r) => `${r.recordId}:${r.status}:${r.repetitionCount}:${r.lastReviewedAt}`)
    .join(';')

  return `${envelope.profile.selectedPathId ?? 'none'}|${envelope.profile.lastVisitedLessonId ?? 'none'}|${activitiesSummary}|${attemptsSummary}|${reviewsSummary}`
}

/**
 * Generates an export snapshot from the given repository and performs deep schema validation.
 * Fails safely if the generated snapshot is corrupt, incomplete, or fails schema validation.
 */
export async function generateBackupPreflight(
  repo: LearnerProgressRepository,
): Promise<BackupPreflightResult> {
  try {
    const envelope = await repo.exportBackupEnvelope()

    // Validate the snapshot before treating it as trustworthy
    const validation = validateAndSanitizeBackupEnvelope(envelope)
    if (!validation.valid || !validation.envelope) {
      return {
        success: false,
        error: `Generated backup envelope failed integrity validation: ${validation.error || 'Unknown error'}`,
      }
    }

    const validated = validation.envelope
    const jsonString = JSON.stringify(validated, null, 2)
    const byteSize = new Blob([jsonString], { type: 'application/json' }).size
    const dateStr = new Date().toISOString().split('T')[0]
    const filename = `placementos-backup-${dateStr}.json`
    const fingerprint = computeEnvelopeFingerprint(validated)

    return {
      success: true,
      summary: {
        exportedAt: validated.exportedAt,
        lessonActivitiesCount: validated.lessonActivities.length,
        attemptEventsCount: validated.attemptEvents.length,
        spacedReviewsCount: validated.reviewRecords.length,
        selectedPathId: validated.profile.selectedPathId,
        byteSize,
        filename,
        jsonString,
        fingerprint,
        envelope: validated,
      },
    }
  } catch (err) {
    return {
      success: false,
      error: `Failed to export backup envelope: ${err instanceof Error ? err.message : String(err)}`,
    }
  }
}

/**
 * Validates that a raw JSON string represents a complete and restorable PlacementOS backup.
 */
export function validateRestorableBackupString(rawJson: string): BackupValidationResult {
  try {
    const parsed = JSON.parse(rawJson)
    return validateAndSanitizeBackupEnvelope(parsed)
  } catch {
    return {
      valid: false,
      error: 'Malformed JSON syntax. Ensure the file is an intact PlacementOS backup export.',
    }
  }
}

/**
 * Evaluates whether a preflight summary is still fresh and valid against the current learning envelope.
 */
export function isPreflightValid(
  summary: BackupPreflightSummary,
  currentEnvelope: LearnerBackupEnvelope,
): boolean {
  return summary.fingerprint === computeEnvelopeFingerprint(currentEnvelope)
}

/**
 * Session controller that guarantees explicit user acknowledgment of a saved backup
 * before a destructive reset operation is permitted to proceed.
 *
 * Automatically invalidates confirmation if underlying learning records mutate
 * after the backup was generated.
 */
export class BackupPreflightSession {
  private currentSummary: BackupPreflightSummary | null = null
  private acknowledged = false

  setSummary(summary: BackupPreflightSummary): void {
    this.currentSummary = summary
    this.acknowledged = false
  }

  acknowledgeSavedBackup(): void {
    if (this.currentSummary) {
      this.acknowledged = true
    }
  }

  /**
   * Checks whether destructive reset can proceed.
   * If currentEnvelope is provided, verifies that data has not mutated since the backup was taken.
   */
  canProceedWithDestructiveReset(currentEnvelope?: LearnerBackupEnvelope): boolean {
    if (!this.currentSummary || !this.acknowledged) {
      return false
    }
    if (currentEnvelope) {
      const currentFingerprint = computeEnvelopeFingerprint(currentEnvelope)
      if (currentFingerprint !== this.currentSummary.fingerprint) {
        this.acknowledged = false
        return false
      }
    }
    return true
  }

  /**
   * Evaluates if data has mutated, and if so, invalidates the session acknowledgment.
   * Returns true if invalidated.
   */
  invalidateIfDataChanged(currentEnvelope: LearnerBackupEnvelope): boolean {
    if (!this.currentSummary) return false
    const currentFingerprint = computeEnvelopeFingerprint(currentEnvelope)
    if (currentFingerprint !== this.currentSummary.fingerprint) {
      this.acknowledged = false
      return true
    }
    return false
  }

  /**
   * Returns true if current envelope matches the backup fingerprint without mutation.
   */
  validateFreshness(currentEnvelope: LearnerBackupEnvelope): boolean {
    return !this.invalidateIfDataChanged(currentEnvelope)
  }

  getSummary(): BackupPreflightSummary | null {
    return this.currentSummary
  }

  isAcknowledged(): boolean {
    return this.acknowledged
  }

  reset(): void {
    this.currentSummary = null
    this.acknowledged = false
  }
}
