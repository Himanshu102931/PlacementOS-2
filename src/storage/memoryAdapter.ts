/**
 * PlacementOS 2.0 - In-Memory Learner Progress Storage Adapter
 *
 * Provides a graceful, fully compliant in-memory storage fallback when
 * IndexedDB is unavailable, blocked by browser security controls, or
 * during headless testing.
 *
 * Implements identical safe reset contracts, lifetime counters preservation,
 * and stale write invalidation tracking.
 */

import { broadcastResetEvent } from './broadcastSync'
import { getStoredFactoryResetEpoch } from './factoryReset'
import type {
  AttemptEventRecord,
  CreateAttemptEventInput,
  ImportBackupResult,
  LearnerBackupEnvelope,
  LearnerProfile,
  LearnerProgressRepository,
  LessonActivityRecord,
  ResetOperationResult,
  SpacedReviewRecord,
  StorageDriverName,
} from './types'
import {
  APP_STORAGE_VERSION,
  CURRENT_STORAGE_VERSION,
  StaleResetGenerationError,
} from './types'
import {
  isValidLessonId,
  isValidModuleId,
  normalizeAttemptInput,
  VALID_PATH_IDS,
  validateAndSanitizeBackupEnvelope,
} from './validation'

export class MemoryProgressAdapter implements LearnerProgressRepository {
  private profile: LearnerProfile
  private lessonActivities = new Map<string, LessonActivityRecord>()
  private attemptEvents = new Map<string, AttemptEventRecord>()
  private spacedReviews = new Map<string, SpacedReviewRecord>()
  private globalResetGeneration = 1
  private sessionResetGeneration = 1
  private sessionFactoryEpoch: number | null = null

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

  async getResetGeneration(): Promise<number> {
    return this.globalResetGeneration
  }

  async syncResetGeneration(): Promise<number> {
    this.sessionResetGeneration = this.globalResetGeneration
    return this.sessionResetGeneration
  }

  private assertNotStaleWrite(): void {
    const currentFactoryEpoch = getStoredFactoryResetEpoch()
    if (this.sessionFactoryEpoch === null) {
      this.sessionFactoryEpoch = currentFactoryEpoch
    } else if (currentFactoryEpoch > this.sessionFactoryEpoch) {
      throw new StaleResetGenerationError(
        `Storage operation rejected: application was factory-reset (epoch ${currentFactoryEpoch} > ${this.sessionFactoryEpoch}).`,
      )
    }

    if (this.globalResetGeneration > this.sessionResetGeneration) {
      throw new StaleResetGenerationError(
        `Storage operation rejected: active session generation (${this.sessionResetGeneration}) is invalidated by a more recent learning data reset (generation ${this.globalResetGeneration}).`,
      )
    }
  }

  async getProfile(): Promise<LearnerProfile> {
    return { ...this.profile }
  }

  async updateSelectedPath(pathId: string | null): Promise<LearnerProfile> {
    this.assertNotStaleWrite()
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
    this.assertNotStaleWrite()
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
      resetCount: existing?.resetCount,
      lastResetAt: existing?.lastResetAt,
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
    this.assertNotStaleWrite()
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
      resetCount: existing?.resetCount,
      lastResetAt: existing?.lastResetAt,
      updatedAt: now,
    }

    this.lessonActivities.set(lessonId, updated)
    return { ...updated }
  }

  async recordSectionRead(
    lessonId: string,
    sectionId: string,
  ): Promise<LessonActivityRecord> {
    this.assertNotStaleWrite()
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
      resetCount: existing?.resetCount,
      lastResetAt: existing?.lastResetAt,
      updatedAt: now,
    }

    this.lessonActivities.set(lessonId, updated)
    return { ...updated }
  }

  async recordAttempt(input: CreateAttemptEventInput): Promise<AttemptEventRecord> {
    this.assertNotStaleWrite()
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
    this.assertNotStaleWrite()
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
    this.globalResetGeneration++
    this.sessionResetGeneration = this.globalResetGeneration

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

    broadcastResetEvent({
      type: 'RESET_TRIGGERED',
      scope: 'all-data',
      resetGeneration: this.globalResetGeneration,
      timestamp: new Date().toISOString(),
    })

    return {
      success: true,
      importedActivitiesCount: lessonActivities.length,
      importedAttemptsCount: attemptEvents.length,
      importedReviewsCount: reviewRecords.length,
    }
  }

  async clearAllLearnerData(): Promise<void> {
    const currentFactoryEpoch = getStoredFactoryResetEpoch()
    if (this.sessionFactoryEpoch !== null && currentFactoryEpoch > this.sessionFactoryEpoch) {
      throw new StaleResetGenerationError(
        `Storage operation rejected: application was factory-reset (epoch ${currentFactoryEpoch} > ${this.sessionFactoryEpoch}).`,
      )
    }
    const now = new Date().toISOString()
    this.globalResetGeneration++
    this.sessionResetGeneration = this.globalResetGeneration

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

    broadcastResetEvent({
      type: 'RESET_TRIGGERED',
      scope: 'all-data',
      resetGeneration: this.globalResetGeneration,
      timestamp: now,
    })
  }

  async restartLesson(lessonId: string): Promise<ResetOperationResult> {
    if (!isValidLessonId(lessonId)) {
      return {
        success: false,
        status: 'invalid_target',
        scope: 'lesson',
        targetId: String(lessonId),
        affectedRecordsCount: 0,
        preservedRecordsCount: 0,
        error: `Invalid canonical lesson ID: ${lessonId}`,
        timestamp: new Date().toISOString(),
        resetGeneration: this.sessionResetGeneration,
      }
    }

    this.assertNotStaleWrite()
    const now = new Date().toISOString()
    const existing = this.lessonActivities.get(lessonId)
    const attempts = await this.getAttemptsForLesson(lessonId)

    let affectedCount = 0
    if (existing) {
      const updated: LessonActivityRecord = {
        ...existing,
        learnerReportedCompleted: false,
        learnerReportedCompletedAt: null,
        completedSections: [],
        visitCount: existing.visitCount,
        studyMarkCount: existing.studyMarkCount ?? (existing.learnerReportedCompleted ? 1 : 0),
        resetCount: (existing.resetCount ?? 0) + 1,
        lastResetAt: now,
        updatedAt: now,
      }
      this.lessonActivities.set(lessonId, updated)
      affectedCount = 1
    }

    broadcastResetEvent({
      type: 'RESET_TRIGGERED',
      scope: 'lesson',
      targetId: lessonId,
      resetGeneration: this.sessionResetGeneration,
      timestamp: now,
    })

    return {
      success: true,
      status: 'completed',
      scope: 'lesson',
      targetId: lessonId,
      affectedRecordsCount: affectedCount,
      preservedRecordsCount: attempts.length,
      timestamp: now,
      resetGeneration: this.sessionResetGeneration,
    }
  }

  async restartModule(moduleId: string): Promise<ResetOperationResult> {
    if (!isValidModuleId(moduleId)) {
      return {
        success: false,
        status: 'invalid_target',
        scope: 'module',
        targetId: String(moduleId),
        affectedRecordsCount: 0,
        preservedRecordsCount: 0,
        error: `Invalid canonical module ID: ${moduleId}`,
        timestamp: new Date().toISOString(),
        resetGeneration: this.sessionResetGeneration,
      }
    }

    this.assertNotStaleWrite()
    const now = new Date().toISOString()
    const allAttempts = await this.getAllAttempts()

    let affectedCount = 0
    for (const [id, act] of this.lessonActivities.entries()) {
      if (act.moduleId === moduleId || id.startsWith(`${moduleId}-`)) {
        const updated: LessonActivityRecord = {
          ...act,
          learnerReportedCompleted: false,
          learnerReportedCompletedAt: null,
          completedSections: [],
          visitCount: act.visitCount,
          studyMarkCount: act.studyMarkCount ?? (act.learnerReportedCompleted ? 1 : 0),
          resetCount: (act.resetCount ?? 0) + 1,
          lastResetAt: now,
          updatedAt: now,
        }
        this.lessonActivities.set(id, updated)
        affectedCount++
      }
    }

    broadcastResetEvent({
      type: 'RESET_TRIGGERED',
      scope: 'module',
      targetId: moduleId,
      resetGeneration: this.sessionResetGeneration,
      timestamp: now,
    })

    return {
      success: true,
      status: 'completed',
      scope: 'module',
      targetId: moduleId,
      affectedRecordsCount: affectedCount,
      preservedRecordsCount: allAttempts.length,
      timestamp: now,
      resetGeneration: this.sessionResetGeneration,
    }
  }

  async restartPathway(pathId: string): Promise<ResetOperationResult> {
    if (typeof pathId !== 'string' || !VALID_PATH_IDS.has(pathId)) {
      return {
        success: false,
        status: 'invalid_target',
        scope: 'pathway',
        targetId: String(pathId),
        affectedRecordsCount: 0,
        preservedRecordsCount: 0,
        error: `Invalid pathway ID: ${pathId}. Must be one of: ${Array.from(VALID_PATH_IDS).join(', ')}`,
        timestamp: new Date().toISOString(),
        resetGeneration: this.sessionResetGeneration,
      }
    }

    this.assertNotStaleWrite()
    const now = new Date().toISOString()
    let affectedCount = 0

    if (this.profile.selectedPathId === pathId) {
      this.profile = {
        ...this.profile,
        selectedPathId: null,
        updatedAt: now,
      }
      affectedCount = 1
    }

    broadcastResetEvent({
      type: 'RESET_TRIGGERED',
      scope: 'pathway',
      targetId: pathId,
      resetGeneration: this.sessionResetGeneration,
      timestamp: now,
    })

    return {
      success: true,
      status: 'completed',
      scope: 'pathway',
      targetId: pathId,
      affectedRecordsCount: affectedCount,
      preservedRecordsCount: this.lessonActivities.size + this.attemptEvents.size,
      timestamp: now,
      resetGeneration: this.sessionResetGeneration,
    }
  }

  async restartCourse(courseId: string): Promise<ResetOperationResult> {
    return {
      success: false,
      status: 'blocked',
      scope: 'course',
      targetId: String(courseId),
      affectedRecordsCount: 0,
      preservedRecordsCount: 0,
      error:
        `Course-level restart is blocked: autonomous course boundaries across shared pathway modules are not defined in the curriculum architecture. To avoid unintended side-effects on shared modules, use restartPathway('${courseId}') to reconfigure pathway selection or restartModule(moduleId) for individual modules.`,
      timestamp: new Date().toISOString(),
      resetGeneration: this.sessionResetGeneration,
    }
  }
}
