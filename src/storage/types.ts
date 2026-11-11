/**
 * PlacementOS 2.0 - Local Progress Storage Data Contract
 *
 * Authoritative References:
 * - docs/research-baseline/02_SPECIFICATIONS/ARCHITECTURE_AND_DATA_CONTRACT.md (Sections 1, 2, 3)
 * - root AGENTS.md (Invariants: local-first, non-AI, honest persistence, no false mastery)
 * - docs/PROJECT_STATUS.md (M3 Foundation)
 *
 * NON-NEGOTIABLE INVARIANTS:
 * 1. Reading an article or advancing a scroll cursor is NOT competence or mastery.
 * 2. Self-reported, assisted, observed and verified evidence have distinct provenance.
 *    They must never be conflated or inflated into a dishonest score.
 * 3. Guided checks with hints viewed or solutions revealed can NEVER yield Tier 4 Independent evidence.
 * 4. Storage operations must gracefully degrade without throwing unhandled exceptions
 *    when IndexedDB or browser storage is blocked or unavailable.
 * 5. Zero unapproved remote connections, cloud accounts, or telemetry.
 */

export const CURRENT_STORAGE_VERSION = 1
export const DB_NAME = 'placementos_learning_records'
export const APP_STORAGE_VERSION = '2.0.0-m3'

/**
 * The four non-negotiable evidence tiers defined in the architecture specification.
 */
export type EvidenceProvenanceTier =
  | 'tier_1_read_cursor' // Orientation only; reading is not evidence of competence
  | 'tier_2_self_check' // Reflective practice against a model; self-reported
  | 'tier_3_assisted' // Interactive exercise where hints/reveals were accessed
  | 'tier_4_independent' // Verified independent code/reasoning without hints

export type AssistanceLevel =
  | 'none'
  | 'hints_viewed'
  | 'solution_revealed'
  | 'guided_step_by_step'

export type AttemptVerifier =
  | 'client_deterministic_rule'
  | 'self_reported'
  | 'peer_reviewed'
  | 'evaluator'

export type ExerciseType =
  | 'guided-check'
  | 'independent-practice'
  | 'topic-checkpoint'
  | 'spaced-review'

export type ReviewStatus =
  | 'learning'
  | 'review_due'
  | 'reviewing'
  | 'retained'
  | 'lapsed'

export type StorageDriverName = 'indexeddb' | 'memory'

/**
 * Anonymous local learner profile.
 * Does not require or store personal identifying information (PII).
 */
export interface LearnerProfile {
  id: 'default'
  selectedPathId: string | null
  lastVisitedLessonId: string | null
  lastVisitedAt: string | null
  createdAt: string
  updatedAt: string
}

/**
 * Lesson reading and engagement activity state.
 * INVARIANT: visitCount and completedSections represent orientation only, NEVER competency.
 */
export interface LessonActivityRecord {
  lessonId: string
  moduleId: string
  firstVisitedAt: string
  lastVisitedAt: string
  visitCount: number
  completedSections: string[]
  learnerReportedCompleted: boolean
  learnerReportedCompletedAt: string | null
  studyMarkCount: number
  updatedAt: string
  resetCount?: number
  lastResetAt?: string | null
}

/**
 * Immutable attempt event record for the evidence ledger.
 * INVARIANT: Every practice submission records its exact assistance level and provenance tier.
 */
export interface AttemptEventRecord {
  eventId: string
  lessonId: string
  moduleId: string
  exerciseId: string
  exerciseType: ExerciseType
  attemptedAt: string
  selectedOptionId?: string
  isCorrect: boolean
  hintsUsed: number
  assistanceLevel: AssistanceLevel
  provenance: EvidenceProvenanceTier
  verifier: AttemptVerifier
  evidenceThresholdSatisfied: boolean
  rubricCriteriaMet?: string[]
  contentVersion?: string
  exerciseVersion?: string
  answerKeyRevision?: string
}

/**
 * Input for creating a new attempt event.
 * System generates the unique eventId and ISO timestamp automatically.
 */
export interface CreateAttemptEventInput {
  lessonId: string
  moduleId: string
  exerciseId: string
  exerciseType: ExerciseType
  selectedOptionId?: string
  isCorrect: boolean
  hintsUsed?: number
  assistanceLevel?: AssistanceLevel
  provenance?: EvidenceProvenanceTier
  verifier?: AttemptVerifier
  evidenceThresholdSatisfied?: boolean
  rubricCriteriaMet?: string[]
  contentVersion?: string
  exerciseVersion?: string
  answerKeyRevision?: string
}

/**
 * Prepared support for future spaced-review records and topic checkpoints.
 * INVARIANT: Review-due notifications must not be generated before real assessment history exists.
 */
export interface SpacedReviewRecord {
  recordId: string
  topicOrLessonId: string
  competencyId?: string
  exerciseIds?: string[]
  lastAttemptId?: string
  lastAttemptAt?: string
  repetitionCount: number
  intervalDays: number
  easeFactor: number
  lastReviewedAt: string
  nextReviewDueAt: string | null
  status: ReviewStatus
  schedulingPolicy?: string
  lastProvenance?: EvidenceProvenanceTier
  lastAssistanceLevel?: AssistanceLevel
}

/**
 * Portable, versioned JSON backup envelope for local progress records.
 */
export interface LearnerBackupEnvelope {
  schemaVersion: number
  exportedAt: string
  appVersion: string
  profile: LearnerProfile
  lessonActivities: LessonActivityRecord[]
  attemptEvents: AttemptEventRecord[]
  reviewRecords: SpacedReviewRecord[]
}

export interface ImportBackupResult {
  success: boolean
  error?: string
  importedActivitiesCount?: number
  importedAttemptsCount?: number
  importedReviewsCount?: number
}

/**
 * Unified repository interface for learner progress persistence.
 * Completely decoupled from React components.
 */
export interface LearnerProgressRepository {
  /**
   * Reports whether durable local persistence (IndexedDB) is currently active.
   */
  isStorageAvailable(): boolean

  /**
   * Returns the underlying driver name ('indexeddb' or 'memory').
   */
  getStorageDriverName(): StorageDriverName

  /**
   * Retrieves the current learner profile, initializing with default values if none exists.
   */
  getProfile(): Promise<LearnerProfile>

  /**
   * Updates the voluntary selected path (e.g. 'cs-foundations' or null).
   */
  updateSelectedPath(pathId: string | null): Promise<LearnerProfile>

  /**
   * Records a lesson view event (reading cursor orientation).
   * Does NOT award mastery or competency.
   */
  recordLessonVisit(lessonId: string, moduleId: string): Promise<LessonActivityRecord>

  /**
   * Retrieves activity for a specific lesson.
   */
  getLessonActivity(lessonId: string): Promise<LessonActivityRecord | null>

  /**
   * Retrieves all recorded lesson activities.
   */
  getAllLessonActivities(): Promise<LessonActivityRecord[]>

  /**
   * Records voluntary learner-reported completion for a lesson.
   * Explicitly labeled as self-reported, separate from verified competency.
   */
  setLearnerReportedCompletion(
    lessonId: string,
    completed: boolean,
  ): Promise<LessonActivityRecord>

  /**
   * Records that a specific section of a lesson was read.
   */
  recordSectionRead(lessonId: string, sectionId: string): Promise<LessonActivityRecord>

  /**
   * Appends an immutable attempt event to the evidence ledger.
   * Automatically validates assistance level and enforces correct provenance tier.
   */
  recordAttempt(input: CreateAttemptEventInput): Promise<AttemptEventRecord>

  /**
   * Retrieves all attempt events for a specific lesson.
   */
  getAttemptsForLesson(lessonId: string): Promise<AttemptEventRecord[]>

  /**
   * Retrieves all attempt events across the curriculum.
   */
  getAllAttempts(): Promise<AttemptEventRecord[]>

  /**
   * Retrieves all spaced review records.
   */
  getReviewRecords(): Promise<SpacedReviewRecord[]>

  /**
   * Saves or updates a spaced review record.
   */
  saveReviewRecord(record: SpacedReviewRecord): Promise<void>

  /**
   * Exports a portable, versioned snapshot backup envelope.
   */
  exportBackupEnvelope(): Promise<LearnerBackupEnvelope>

  /**
   * Imports a validated portable backup envelope, safely restoring learner records.
   * If validation fails, aborts without modifying existing records.
   */
  importBackupEnvelope(envelope: unknown): Promise<ImportBackupResult>

  /**
   * Clears all learner data (used in explicit destructive reset with safety checks).
   * Executes within a single atomic multi-store IndexedDB transaction.
   */
  clearAllLearnerData(): Promise<void>

  /**
   * Restarts a single lesson: resets completion state and completed sections while
   * strictly preserving visitCount, studyMarkCount, and immutable attempt_events.
   */
  restartLesson(lessonId: string): Promise<ResetOperationResult>

  /**
   * Restarts all canonical lessons belonging to a specific module.
   * Preserves lifetime study counts and attempt events.
   */
  restartModule(moduleId: string): Promise<ResetOperationResult>

  /**
   * Restarts a course syllabus (alias for pathway syllabus).
   * Validates target against VALID_PATH_IDS.
   */
  restartCourse(courseId: string): Promise<ResetOperationResult>

  /**
   * Restarts career pathway enrollment, preserving universal CS foundations progress and attempt events.
   */
  restartPathway(pathId: string): Promise<ResetOperationResult>

  /**
   * Returns the current persistent reset generation.
   */
  getResetGeneration(): Promise<number>

  /**
   * Synchronizes the active session reset generation with persistent storage.
   */
  syncResetGeneration(): Promise<number>
}

export type ResetScope =
  | 'lesson'
  | 'module'
  | 'course'
  | 'pathway'
  | 'all-data'
  | 'factory'

export type ResetOperationStatus =
  | 'completed'
  | 'cancelled'
  | 'blocked'
  | 'unsupported'
  | 'failed'
  | 'invalid_target'

export interface ResetOperationResult {
  success: boolean
  status: ResetOperationStatus
  scope: ResetScope
  targetId?: string
  affectedRecordsCount: number
  preservedRecordsCount: number
  error?: string
  timestamp: string
  resetGeneration?: number
}

export interface FactoryResetResult {
  success: boolean
  databaseDeleted: boolean
  clearedLocalStorageKeys: string[]
  clearedSessionStorageKeys: string[]
  clearedCaches: string[]
  unregisteredServiceWorkers: number
  preservedStorageKeysCount: number
  retainedCoordinationKeys?: string[]
  error?: string
  timestamp: string
}

export interface ResetBroadcastMessage {
  type: 'RESET_TRIGGERED'
  scope: ResetScope
  targetId?: string
  resetGeneration?: number
  timestamp: string
}

export class StaleResetGenerationError extends Error {
  constructor(message = 'Storage operation rejected: active session has been invalidated by a more recent learning data reset.') {
    super(message)
    this.name = 'StaleResetGenerationError'
  }
}
