/**
 * PlacementOS 2.0 - In-Memory Learner Progress Storage Adapter
 *
 * Provides a graceful, fully compliant in-memory storage fallback when
 * IndexedDB is unavailable, blocked by browser security controls, or
 * during headless testing.
 */

import type {
  AttemptEventRecord,
  CreateAttemptEventInput,
  ImportBackupResult,
  LearnerBackupEnvelope,
  LearnerProfile,
  LearnerProgressRepository,
  LessonActivityRecord,
  SpacedReviewRecord,
  StorageDriverName,
} from './types'
import { APP_STORAGE_VERSION, CURRENT_STORAGE_VERSION } from './types'
import { normalizeAttemptInput, validateAndSanitizeBackupEnvelope } from './validation'

export class MemoryProgressAdapter implements LearnerProgressRepository {
  private profile: LearnerProfile
  private lessonActivities = new Map<string, LessonActivityRecord>()
  private attemptEvents = new Map<string, AttemptEventRecord>()
  private spacedReviews = new Map<string, SpacedReviewRecord>()

  constructor() {
    const now = new Date().toISOString()
    this.profile = {
      id: 'default',
      selectedPathId: null,
      lastVisitedLessonId: null,
      lastVisitedAt: null,
      createdAt: now,
      updatedAt: now,
    }
  }

  isStorageAvailable(): boolean {
    return false // In-memory is transient, not durable browser storage
  }

  getStorageDriverName(): StorageDriverName {
    return 'memory'
  }

  async getProfile(): Promise<LearnerProfile> {
    return { ...this.profile }
  }

  async updateSelectedPath(pathId: string | null): Promise<LearnerProfile> {
    const now = new Date().toISOString()
    this.profile = {
      ...this.profile,
      selectedPathId: pathId,
      updatedAt: now,
    }
    return { ...this.profile }
  }

  async recordLessonVisit(
    lessonId: string,
    moduleId: string,
  ): Promise<LessonActivityRecord> {
    const now = new Date().toISOString()
    const existing = this.lessonActivities.get(lessonId)
    const wasCompleted = existing?.learnerReportedCompleted ?? false
    const existingStudyMarks = existing?.studyMarkCount ?? (wasCompleted ? 1 : 0)

    const updated: LessonActivityRecord = {
      lessonId,
      moduleId,
      firstVisitedAt: existing ? existing.firstVisitedAt : now,
      lastVisitedAt: now,
      visitCount: (existing?.visitCount ?? 0) + 1,
      completedSections: existing?.completedSections ? [...existing.completedSections] : [],
      learnerReportedCompleted: wasCompleted,
      learnerReportedCompletedAt: existing?.learnerReportedCompletedAt ?? null,
      studyMarkCount: existingStudyMarks,
      updatedAt: now,
    }

    this.lessonActivities.set(lessonId, updated)

    // Update profile lastVisited info
    this.profile = {
      ...this.profile,
      lastVisitedLessonId: lessonId,
      lastVisitedAt: now,
      updatedAt: now,
    }

    return { ...updated }
  }

  async getLessonActivity(lessonId: string): Promise<LessonActivityRecord | null> {
    const record = this.lessonActivities.get(lessonId)
    if (!record) return null
    return {
      ...record,
      studyMarkCount: record.studyMarkCount ?? (record.learnerReportedCompleted ? 1 : 0),
    }
  }

  async getAllLessonActivities(): Promise<LessonActivityRecord[]> {
    return Array.from(this.lessonActivities.values()).map((r) => ({
      ...r,
      studyMarkCount: r.studyMarkCount ?? (r.learnerReportedCompleted ? 1 : 0),
    }))
  }

  async setLearnerReportedCompletion(
    lessonId: string,
    completed: boolean,
  ): Promise<LessonActivityRecord> {
    const now = new Date().toISOString()
    const existing = this.lessonActivities.get(lessonId)
    const wasCompleted = existing?.learnerReportedCompleted ?? false
    const prevStudyCount = existing?.studyMarkCount ?? (wasCompleted ? 1 : 0)
    const isTransitionToComplete = completed && !wasCompleted
    const nextStudyCount = isTransitionToComplete ? prevStudyCount + 1 : prevStudyCount

    const updated: LessonActivityRecord = {
      lessonId,
      moduleId: existing?.moduleId ?? '',
      firstVisitedAt: existing?.firstVisitedAt ?? now,
      lastVisitedAt: existing?.lastVisitedAt ?? now,
      visitCount: existing?.visitCount ?? 1,
      completedSections: existing?.completedSections ? [...existing.completedSections] : [],
      learnerReportedCompleted: completed,
      learnerReportedCompletedAt: completed ? (existing?.learnerReportedCompletedAt ?? now) : null,
      studyMarkCount: nextStudyCount,
      updatedAt: now,
    }

    this.lessonActivities.set(lessonId, updated)
    return { ...updated }
  }

  async recordSectionRead(
    lessonId: string,
    sectionId: string,
  ): Promise<LessonActivityRecord> {
    const now = new Date().toISOString()
    const existing = this.lessonActivities.get(lessonId)
    const wasCompleted = existing?.learnerReportedCompleted ?? false
    const existingStudyMarks = existing?.studyMarkCount ?? (wasCompleted ? 1 : 0)

    const sections = new Set(existing?.completedSections ?? [])
    sections.add(sectionId)

    const updated: LessonActivityRecord = {
      lessonId,
      moduleId: existing?.moduleId ?? '',
      firstVisitedAt: existing?.firstVisitedAt ?? now,
      lastVisitedAt: now,
      visitCount: existing?.visitCount ?? 1,
      completedSections: Array.from(sections),
      learnerReportedCompleted: wasCompleted,
      learnerReportedCompletedAt: existing?.learnerReportedCompletedAt ?? null,
      studyMarkCount: existingStudyMarks,
      updatedAt: now,
    }

    this.lessonActivities.set(lessonId, updated)
    return { ...updated }
  }

  async recordAttempt(input: CreateAttemptEventInput): Promise<AttemptEventRecord> {
    const normalized = normalizeAttemptInput(input)
    this.attemptEvents.set(normalized.eventId, normalized)
    return { ...normalized }
  }

  async getAttemptsForLesson(lessonId: string): Promise<AttemptEventRecord[]> {
    return Array.from(this.attemptEvents.values())
      .filter((e) => e.lessonId === lessonId)
      .map((e) => ({ ...e }))
  }

  async getAllAttempts(): Promise<AttemptEventRecord[]> {
    return Array.from(this.attemptEvents.values()).map((e) => ({ ...e }))
  }

  async getReviewRecords(): Promise<SpacedReviewRecord[]> {
    return Array.from(this.spacedReviews.values()).map((r) => ({ ...r }))
  }

  async saveReviewRecord(record: SpacedReviewRecord): Promise<void> {
    this.spacedReviews.set(record.recordId, { ...record })
  }

  async exportBackupEnvelope(): Promise<LearnerBackupEnvelope> {
    return {
      schemaVersion: CURRENT_STORAGE_VERSION,
      exportedAt: new Date().toISOString(),
      appVersion: APP_STORAGE_VERSION,
      profile: { ...this.profile },
      lessonActivities: Array.from(this.lessonActivities.values()).map((r) => ({ ...r })),
      attemptEvents: Array.from(this.attemptEvents.values()).map((e) => ({ ...e })),
      reviewRecords: Array.from(this.spacedReviews.values()).map((r) => ({ ...r })),
    }
  }

  async importBackupEnvelope(data: unknown): Promise<ImportBackupResult> {
    const validation = validateAndSanitizeBackupEnvelope(data)
    if (!validation.valid || !validation.envelope) {
      return { success: false, error: validation.error || 'Invalid backup envelope' }
    }

    const { profile, lessonActivities, attemptEvents, reviewRecords } = validation.envelope

    // Clear existing
    this.lessonActivities.clear()
    this.attemptEvents.clear()
    this.spacedReviews.clear()

    // Restore validated records
    this.profile = { ...profile }
    for (const act of lessonActivities) {
      this.lessonActivities.set(act.lessonId, { ...act })
    }
    for (const att of attemptEvents) {
      this.attemptEvents.set(att.eventId, { ...att })
    }
    for (const rev of reviewRecords) {
      this.spacedReviews.set(rev.recordId, { ...rev })
    }

    return {
      success: true,
      importedActivitiesCount: lessonActivities.length,
      importedAttemptsCount: attemptEvents.length,
      importedReviewsCount: reviewRecords.length,
    }
  }

  async clearAllLearnerData(): Promise<void> {
    const now = new Date().toISOString()
    this.profile = {
      id: 'default',
      selectedPathId: null,
      lastVisitedLessonId: null,
      lastVisitedAt: null,
      createdAt: now,
      updatedAt: now,
    }
    this.lessonActivities.clear()
    this.attemptEvents.clear()
    this.spacedReviews.clear()
  }
}
