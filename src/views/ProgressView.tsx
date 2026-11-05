import { useEffect, useMemo, useState } from 'react'
import { getProgressRepository } from '../storage/progressRepository'
import type {
  AttemptEventRecord,
  LearnerProfile,
  LessonActivityRecord,
  SpacedReviewRecord,
} from '../storage/types'
import {
  getLessonMetadata,
  getLessonDisplayTitle,
  getExerciseDisplayTitle,
  CANONICAL_FIRST_LESSON_ID,
} from '../data/lessons'
import { getResolvedLearningPathById } from '../data/curriculum/learningPaths'
import {
  syncSpacedReviewsForLearner,
  getDueReviews,
  getUpcomingReviews,
} from '../services/spacedReview/spacedReviewService'
import {
  getActiveCurriculumCheckpoints,
} from '../services/assessment/checkpointService'
import './progress.css'

function formatTimestamp(isoString: string): string {
  try {
    const d = new Date(isoString)
    return d.toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return isoString
  }
}

export function ProgressView() {
  const [profile, setProfile] = useState<LearnerProfile | null>(null)
  const [activities, setActivities] = useState<LessonActivityRecord[]>([])
  const [attempts, setAttempts] = useState<AttemptEventRecord[]>([])
  const [reviews, setReviews] = useState<SpacedReviewRecord[]>([])
  const [isStorageDurable] = useState<boolean>(() => getProgressRepository().isStorageAvailable())
  const [loading, setLoading] = useState<boolean>(true)

  useEffect(() => {
    let isCancelled = false
    const repo = getProgressRepository()

    async function loadProgressData() {
      try {
        const [p, acts, atts] = await Promise.all([
          repo.getProfile(),
          repo.getAllLessonActivities(),
          repo.getAllAttempts(),
        ])
        const syncedReviews = await syncSpacedReviewsForLearner(repo)
        if (!isCancelled) {
          setProfile(p)
          setActivities(acts)
          setAttempts(atts)
          setReviews(syncedReviews)
          setLoading(false)
        }
      } catch {
        if (!isCancelled) {
          setLoading(false)
        }
      }
    }

    loadProgressData()
    return () => {
      isCancelled = true
    }
  }, [])

  const handleClearPath = async () => {
    try {
      const repo = getProgressRepository()
      const updated = await repo.updateSelectedPath(null)
      setProfile(updated)
    } catch {
      // Graceful fallback
    }
  }

  // Derived counts
  const visitedLessonsCount = useMemo(() => {
    return activities.filter((a) => a.visitCount > 0).length
  }, [activities])

  const totalRecordedVisitsCount = useMemo(() => {
    return activities.reduce((sum, a) => sum + (a.visitCount || 0), 0)
  }, [activities])

  const totalStudyMarksCount = useMemo(() => {
    return activities.reduce(
      (sum, a) => sum + (a.studyMarkCount ?? (a.learnerReportedCompleted ? 1 : 0)),
      0,
    )
  }, [activities])

  const completedLessonsCount = useMemo(() => {
    return activities.filter((a) => a.learnerReportedCompleted).length
  }, [activities])

  const totalAttemptsCount = attempts.length

  // Last visited lesson resolution
  const lastLessonId = profile?.lastVisitedLessonId
  const lastLessonMeta = lastLessonId ? getLessonMetadata(lastLessonId) : undefined
  const lastActivity = lastLessonId
    ? activities.find((a) => a.lessonId.toUpperCase() === lastLessonId.toUpperCase())
    : undefined

  // Active path resolution
  const selectedPath = profile?.selectedPathId
    ? getResolvedLearningPathById(profile.selectedPathId)
    : undefined

  // Chronological recent activity (attempts sorted newest first)
  const sortedRecentAttempts = useMemo(() => {
    return [...attempts].sort((a, b) => b.attemptedAt.localeCompare(a.attemptedAt))
  }, [attempts])

  const dueReviews = useMemo(() => getDueReviews(reviews), [reviews])
  const upcomingReviews = useMemo(() => getUpcomingReviews(reviews), [reviews])
  const checkpoints = useMemo(() => getActiveCurriculumCheckpoints(attempts), [attempts])

  const hasAnyActivity = visitedLessonsCount > 0 || totalAttemptsCount > 0

  return (
    <article className="view progress-view" aria-labelledby="progress-title">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <a href="#/">Home</a>
        <span aria-hidden="true">&rsaquo;</span>
        <span aria-current="page">Progress</span>
      </nav>

      <div className="view-header">
        <span className="view-pill">Evidence Architecture (P11)</span>
        <h1 id="progress-title" className="view-title">
          Learning Progress &amp; Evidence Tiers
        </h1>
        <p className="view-lead">
          A transparent, local-first record of your study activity, practice attempts, and self-reported milestones. No fabricated streaks, XP, or artificial percentages.
        </p>
      </div>

      {/* Honest Local Storage State Banner */}
      <div className="notice-banner" role="status">
        <div className="notice-badge" aria-hidden="true">
          {isStorageDurable ? 'Local-First Storage Active' : 'Session Storage (In-Memory)'}
        </div>
        <div>
          <p className="notice-text">
            {isStorageDurable ? (
              <>
                <strong>Private Device Storage:</strong> Your study activity, visit counts, and formative practice checks are stored directly in your browser on this device via IndexedDB. Zero accounts, cloud databases, or third-party tracking.
              </>
            ) : (
              <>
                <strong>Temporary Session Mode:</strong> Running in in-memory mode because browser IndexedDB is unavailable or restricted. Progress records are preserved while this browser tab stays open.
              </>
            )}
          </p>
        </div>
      </div>

      {/* Top Continue & Learning Path Cards */}
      <section className="progress-dashboard-grid" aria-label="Course Overview">
        {/* Continue Learning Card */}
        <div className="progress-card continue-progress-card">
          <div className="progress-card-header">
            <span className="progress-card-tag">Resume Learning</span>
          </div>

          <div className="progress-card-body">
            {lastLessonMeta ? (
              <>
                <h2 className="progress-card-title">{getLessonDisplayTitle(lastLessonMeta)}</h2>
                <p className="progress-card-desc">
                  Module: <code>{lastLessonMeta.moduleId}</code> &bull; Visited {lastActivity?.visitCount ?? 1} {lastActivity?.visitCount === 1 ? 'time' : 'times'} &bull; Studied {lastActivity?.studyMarkCount ?? (lastActivity?.learnerReportedCompleted ? 1 : 0)} {(lastActivity?.studyMarkCount ?? (lastActivity?.learnerReportedCompleted ? 1 : 0)) === 1 ? 'time' : 'times'} (self-reported)
                  {lastActivity?.learnerReportedCompleted && ' &bull; Completed (Self-Reported)'}
                </p>
                <div className="progress-card-actions">
                  <a
                    href={`#/lesson/${lastLessonMeta.id}`}
                    className="button button-primary"
                  >
                    Continue Lesson <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </>
            ) : (
              <>
                <h2 className="progress-card-title">Start Foundations</h2>
                <p className="progress-card-desc">
                  Begin with our published interactive lesson exploring real computer files, directory structures, and terminal paths.
                </p>
                <div className="progress-card-actions">
                  <a
                    href={`#/lesson/${CANONICAL_FIRST_LESSON_ID}`}
                    className="button button-primary"
                  >
                    Start First Lesson <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Selected Learning Path Card */}
        <div className="progress-card path-progress-card">
          <div className="progress-card-header">
            <span className="progress-card-tag">Current Learning Path</span>
          </div>

          <div className="progress-card-body">
            {selectedPath ? (
              <>
                <h2 className="progress-card-title">{selectedPath.title}</h2>
                <p className="progress-card-desc">
                  {selectedPath.shortDescription}
                </p>
                <div className="progress-card-actions">
                  <a
                    href={`#/paths/${selectedPath.id}`}
                    className="button button-primary"
                  >
                    View Syllabus <span aria-hidden="true">&rarr;</span>
                  </a>
                  <a href="#/paths" className="button button-secondary">
                    Switch Path
                  </a>
                  <button
                    type="button"
                    className="button button-outline button-sm"
                    onClick={handleClearPath}
                    aria-label="Remove as selected path"
                  >
                    Clear Path
                  </button>
                </div>
              </>
            ) : (
              <>
                <h2 className="progress-card-title">No Path Selected</h2>
                <p className="progress-card-desc">
                  Choosing a learning path is completely optional. You can explore published lessons directly or select a curated sequence with zero commitment.
                </p>
                <div className="progress-card-actions">
                  <a href="#/paths" className="button button-secondary">
                    Explore Paths <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Activity Summary Stat Row */}
      <section className="progress-stats-row" aria-label="Overall Learning Metrics">
        <div className="progress-stat-card">
          <div className="progress-stat-number">{visitedLessonsCount}</div>
          <div className="progress-stat-label">Published Lessons Visited</div>
          <div className="progress-stat-subtext">Unique published lessons (not mastery)</div>
        </div>

        <div className="progress-stat-card">
          <div className="progress-stat-number">{totalRecordedVisitsCount}</div>
          <div className="progress-stat-label">Total Recorded Visits</div>
          <div className="progress-stat-subtext">Cumulative lesson reader sessions</div>
        </div>

        <div className="progress-stat-card">
          <div className="progress-stat-number">{totalStudyMarksCount}</div>
          <div className="progress-stat-label">Total Self-Reported Study Marks</div>
          <div className="progress-stat-subtext">Cumulative completion marks</div>
        </div>

        <div className="progress-stat-card">
          <div className="progress-stat-number">{completedLessonsCount}</div>
          <div className="progress-stat-label">Completions (Self-Reported)</div>
          <div className="progress-stat-subtext">Current active completed checkmarks</div>
        </div>

        <div className="progress-stat-card">
          <div className="progress-stat-number">{totalAttemptsCount}</div>
          <div className="progress-stat-label">Practice Checks Attempted</div>
          <div className="progress-stat-subtext">Formative question submissions</div>
        </div>
      </section>

      {/* Spaced Retrieval & Assessment Checkpoints Section */}
      <section className="progress-reviews-section" aria-labelledby="reviews-heading">
        <div className="recent-activity-header">
          <h2 id="reviews-heading" className="recent-activity-title">
            Spaced Revision &amp; Assessment Gates
          </h2>
          <p className="recent-activity-lead">
            Scheduled retrieval intervals and curriculum checkpoint eligibility based on genuine practice history. No fake streaks or unearned certifications.
          </p>
        </div>

        {/* Due Reviews Box */}
        {dueReviews.length > 0 && (
          <div className="due-reviews-box" role="region" aria-label="Due Spaced Reviews">
            <div className="due-reviews-badge">● Spaced Reviews Due Now ({dueReviews.length})</div>
            <ul className="due-reviews-list">
              {dueReviews.map((rev) => {
                const title = getLessonDisplayTitle(rev.topicOrLessonId) || rev.topicOrLessonId
                return (
                  <li key={rev.topicOrLessonId} className="due-review-item">
                    <div>
                      <span className="due-review-title">{title}</span>
                      <span className="due-review-meta">
                        Repetition level {rev.repetitionCount} &bull; Next due interval: {rev.intervalDays}d &bull; Status: <code>{rev.status}</code>
                      </span>
                    </div>
                    <a
                      href={`#/lesson/${rev.topicOrLessonId}`}
                      className="button button-primary button-sm"
                    >
                      Start Review &rarr;
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        )}

        {/* Upcoming Scheduled Reviews Box */}
        {upcomingReviews.length > 0 && (
          <div className="upcoming-reviews-box">
            <div className="upcoming-reviews-header">
              <span className="upcoming-tag">Scheduled Spaced Reviews ({upcomingReviews.length})</span>
            </div>
            <ul className="upcoming-reviews-list">
              {upcomingReviews.map((rev) => {
                const title = getLessonDisplayTitle(rev.topicOrLessonId) || rev.topicOrLessonId
                return (
                  <li key={rev.topicOrLessonId} className="upcoming-review-item">
                    <div className="upcoming-review-title">{title}</div>
                    <div className="upcoming-review-meta">
                      Scheduled for {formatTimestamp(rev.nextReviewDueAt ?? '')} &bull; Interval: {rev.intervalDays} {rev.intervalDays === 1 ? 'day' : 'days'} &bull; Repetition: {rev.repetitionCount}
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        )}

        {dueReviews.length === 0 && upcomingReviews.length === 0 && (
          <div className="reviews-empty-state">
            <p className="reviews-empty-text">
              No spaced retrieval reviews scheduled yet. Complete formative practice checks in any published lesson to start your honest retrieval interval cycle.
            </p>
          </div>
        )}

        {/* Assessment Checkpoints Gates Card */}
        <div className="checkpoint-gates-card">
          <h3 className="checkpoint-gates-title">Assessment Checkpoint Hierarchy</h3>
          <ul className="checkpoint-gates-list">
            {checkpoints.map((chk) => {
              const pillClass = `gate-status-pill gate-pill-${chk.status}`
              const statusLabel =
                chk.status === 'passed'
                  ? 'Passed'
                  : chk.status === 'available'
                  ? 'Available Now'
                  : chk.status === 'in_progress'
                  ? 'In Progress (Remediation)'
                  : chk.status === 'blocked_prerequisites'
                  ? 'Prerequisites Pending'
                  : chk.status === 'unavailable_pending_content'
                  ? 'Waiting for Content'
                  : 'Future Milestone'

              return (
                <li key={chk.id} className="checkpoint-gate-item">
                  <div className="gate-header">
                    <span className="gate-title">{chk.title}</span>
                    <span className={pillClass}>{statusLabel}</span>
                  </div>
                  <p className="gate-summary">{chk.summary}</p>
                  {chk.route && chk.status === 'available' && (
                    <div className="gate-action-btn">
                      <a href={chk.route} className="button button-outline button-sm">
                        Take Checkpoint &rarr;
                      </a>
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* Recent Activity Event Ledger */}
      <section className="recent-activity-section" aria-labelledby="recent-activity-heading">
        <div className="recent-activity-header">
          <h2 id="recent-activity-heading" className="recent-activity-title">
            Recent Practice &amp; Activity Ledger
          </h2>
          <p className="recent-activity-lead">
            Chronological log of submitted practice checks with pedagogical evidence tiers.
          </p>
        </div>

        {loading ? (
          <div className="activity-empty-state" aria-hidden="true">
            <p className="activity-empty-desc">Loading activity ledger...</p>
          </div>
        ) : !hasAnyActivity ? (
          <div className="activity-empty-state">
            <h3 className="activity-empty-title">No Activity Recorded Yet</h3>
            <p className="activity-empty-desc">
              Your genuine practice attempts, reading visits, and self-reported completions will be recorded here automatically as you study.
            </p>
            <div className="activity-empty-actions">
              <a
                href={`#/lesson/${CANONICAL_FIRST_LESSON_ID}`}
                className="button button-primary"
              >
                Start First Lesson &rarr;
              </a>
              <a href="#/paths" className="button button-secondary">
                Explore Learning Paths
              </a>
            </div>
          </div>
        ) : (
          <ul className="activity-ledger-list">
            {sortedRecentAttempts.slice(0, 10).map((attempt) => {
              const displayLessonTitle = getLessonDisplayTitle(attempt.lessonId) || attempt.lessonId
              const isAssisted =
                attempt.hintsUsed > 0 ||
                attempt.assistanceLevel === 'hints_viewed' ||
                attempt.assistanceLevel === 'solution_revealed'

              return (
                <li key={attempt.eventId} className="activity-ledger-item">
                  <div className="ledger-item-top">
                    <span className="ledger-item-title">
                      {displayLessonTitle} &bull; {getExerciseDisplayTitle(attempt.lessonId, attempt.exerciseId)}
                      <code className="ledger-exercise-id"> ({attempt.exerciseId})</code>
                    </span>
                    <span className="ledger-item-time">
                      {formatTimestamp(attempt.attemptedAt)}
                    </span>
                  </div>

                  <div className="ledger-item-badges">
                    <span
                      className={`tier-tag ${isAssisted ? 'tier-3-tag' : 'tier-2-tag'}`}
                    >
                      {isAssisted ? 'Tier 3: Assisted (Hints Used)' : 'Tier 2: Self-Checked Practice'}
                    </span>
                    <span
                      className={`result-tag ${
                        attempt.isCorrect ? 'result-correct' : 'result-incorrect'
                      }`}
                    >
                      {attempt.isCorrect ? '✓ Correct Answer' : 'Incorrect Attempt'}
                    </span>
                    {attempt.hintsUsed > 0 && (
                      <span className="ledger-hints-used">
                        ({attempt.hintsUsed} {attempt.hintsUsed === 1 ? 'hint' : 'hints'} revealed)
                      </span>
                    )}
                  </div>

                  <div className="ledger-item-note">
                    Verified by browser check. Self-checked formative practice; distinct from proctored independent mastery.
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </section>

      {/* Pedagogical Evidence Tiers Reference Section (Preserved from M2) */}
      <section className="evidence-tiers-section" aria-labelledby="tiers-heading">
        <h2 id="tiers-heading" className="sequence-title">
          The Four Non-Negotiable Evidence Tiers
        </h2>

        <div className="tiers-grid">
          <div className="tier-card">
            <div className="tier-header">
              <span className="tier-badge">Tier 1</span>
              <h3 className="tier-title">Read Cursor (Orientation)</h3>
            </div>
            <p className="tier-desc">
              Records that a learner has opened and read through a lesson. <strong>Reading is not evidence of competence</strong>, so this tier never contributes to placement or skill certification.
            </p>
          </div>

          <div className="tier-card">
            <div className="tier-header">
              <span className="tier-badge">Tier 2</span>
              <h3 className="tier-title">Self-Checked Practice</h3>
            </div>
            <p className="tier-desc">
              Guided self-assessments and reflections where you verify your own understanding against a model answer. Explicitly labeled as self-reported evidence.
            </p>
          </div>

          <div className="tier-card">
            <div className="tier-header">
              <span className="tier-badge">Tier 3</span>
              <h3 className="tier-title">Assisted Practice (With Hints)</h3>
            </div>
            <p className="tier-desc">
              Interactive exercises where hints or solution reveals were accessed. When this feature is active, the exact degree of assistance is permanently logged in the evidence event ledger.
            </p>
          </div>

          <div className="tier-card">
            <div className="tier-header">
              <span className="tier-badge">Tier 4</span>
              <h3 className="tier-title">Observed Independent Transfer</h3>
            </div>
            <p className="tier-desc">
              Novel, unseen coding and engineering challenges solved independently without viewing hints or reveal steps. The gold standard for competency claims.
            </p>
          </div>
        </div>
      </section>

      <div className="view-actions">
        <a href="#/" className="button button-secondary">
          &larr; Return to Home
        </a>
      </div>
    </article>
  )
}
