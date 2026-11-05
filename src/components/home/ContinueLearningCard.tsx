import { useEffect, useState } from 'react'
import { getProgressRepository } from '../../storage/progressRepository'
import type { AttemptEventRecord, LearnerProfile, LessonActivityRecord } from '../../storage/types'
import { getLessonMetadata, getLessonDisplayTitle, CANONICAL_FIRST_LESSON_ID } from '../../data/lessons'
import { getResolvedLearningPathById } from '../../data/curriculum/learningPaths'
import './continue-learning.css'

interface ContinueLearningCardProps {
  family?: 'studio' | 'editorial'
}

export function ContinueLearningCard({ family = 'editorial' }: ContinueLearningCardProps) {
  const [profile, setProfile] = useState<LearnerProfile | null>(null)
  const [activities, setActivities] = useState<LessonActivityRecord[]>([])
  const [attempts, setAttempts] = useState<AttemptEventRecord[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isCancelled = false
    const repo = getProgressRepository()

    async function loadData() {
      try {
        const [userProfile, allActivities, allAttempts] = await Promise.all([
          repo.getProfile(),
          repo.getAllLessonActivities(),
          repo.getAllAttempts(),
        ])
        if (!isCancelled) {
          setProfile(userProfile)
          setActivities(allActivities)
          setAttempts(allAttempts)
          setLoading(false)
        }
      } catch {
        if (!isCancelled) {
          setLoading(false)
        }
      }
    }

    loadData()
    return () => {
      isCancelled = true
    }
  }, [])

  if (loading) {
    return (
      <div
        className={`continue-card continue-card-loading ${
          family === 'editorial' ? 'continue-card-editorial' : 'continue-card-studio'
        }`}
        aria-hidden="true"
      >
        <span className="continue-loading-text">Loading learning state...</span>
      </div>
    )
  }

  const lastLessonId = profile?.lastVisitedLessonId
  const lastLessonMeta = lastLessonId ? getLessonMetadata(lastLessonId) : undefined
  const hasVisitedLessons = activities.some((a) => a.visitCount > 0)
  const selectedPath = profile?.selectedPathId
    ? getResolvedLearningPathById(profile.selectedPathId)
    : undefined

  // Scenario 1: Returning learner with a valid published lesson
  if (lastLessonMeta && hasVisitedLessons) {
    const activity = activities.find(
      (a) =>
        a.lessonId.toUpperCase() === lastLessonMeta.id.toUpperCase(),
    )
    const lessonAttempts = attempts.filter(
      (a) =>
        a.lessonId.toUpperCase() === lastLessonMeta.id.toUpperCase(),
    )
    const isCompleted = activity?.learnerReportedCompleted ?? false
    const studyCount = activity?.studyMarkCount ?? (isCompleted ? 1 : 0)
    let studyCountLabel = 'Not yet marked as studied'
    if (studyCount === 1) {
      studyCountLabel = 'Studied 1 time (self-reported)'
    } else if (studyCount > 1) {
      studyCountLabel = `Studied ${studyCount} times (self-reported)`
    }

    return (
      <section
        className={`continue-card continue-card-returning ${
          family === 'editorial' ? 'continue-card-editorial' : 'continue-card-studio'
        }`}
        aria-label="Continue Learning"
      >
        <div className="continue-card-header">
          <span className="continue-tag">
            {family === 'editorial' ? 'CHAPTER RESUMPTION' : '// RESUME STUDYING'}
          </span>
          {selectedPath && (
            <span className="continue-path-context">
              Path: {selectedPath.shortTitle}
            </span>
          )}
        </div>

        <div className="continue-card-body">
          <h2 className="continue-lesson-title">
            {getLessonDisplayTitle(lastLessonMeta)}
          </h2>

          <div className="continue-meta-row" aria-label="Recent activity metrics">
            <span className="continue-meta-item">
              {studyCountLabel}
            </span>
            {isCompleted && (
              <>
                <span className="continue-meta-divider" aria-hidden="true">&bull;</span>
                <span className="continue-meta-completed">
                  <span aria-hidden="true">✓</span> Completed (Self-Reported)
                </span>
              </>
            )}
            {lessonAttempts.length > 0 && (
              <>
                <span className="continue-meta-divider" aria-hidden="true">&bull;</span>
                <span className="continue-meta-attempts">
                  {lessonAttempts.length} {lessonAttempts.length === 1 ? 'check' : 'checks'} attempted
                </span>
              </>
            )}
          </div>
        </div>

        <div className="continue-actions-row">
          <a
            href={`#/lesson/${lastLessonMeta.id}`}
            className="button button-primary continue-primary-btn"
          >
            Continue Lesson <span aria-hidden="true">&rarr;</span>
          </a>
          <a
            href="#/progress"
            className="button button-secondary continue-secondary-btn"
          >
            View Progress
          </a>
        </div>
      </section>
    )
  }

  // Scenario 2: Stored lesson ID was invalid or removed from published catalog
  if (lastLessonId && !lastLessonMeta) {
    return (
      <section
        className={`continue-card continue-card-fallback ${
          family === 'editorial' ? 'continue-card-editorial' : 'continue-card-studio'
        }`}
        aria-label="Continue Learning"
      >
        <div className="continue-card-header">
          <span className="continue-tag">
            {family === 'editorial' ? 'CURRICULUM UPDATE' : '// TOPIC IN AUTHORING'}
          </span>
        </div>

        <div className="continue-card-body">
          <h2 className="continue-lesson-title">
            Continue Your Studies
          </h2>
          <p className="continue-card-desc">
            Your previously viewed topic is currently scheduled for upcoming production authoring. You can explore our published introductory lesson below or examine the curriculum catalog.
          </p>
        </div>

        <div className="continue-actions-row">
          <a
            href={`#/lesson/${CANONICAL_FIRST_LESSON_ID}`}
            className="button button-primary continue-primary-btn"
          >
            Start Introductory Lesson <span aria-hidden="true">&rarr;</span>
          </a>
          <a
            href="#/paths"
            className="button button-secondary continue-secondary-btn"
          >
            Explore Paths
          </a>
        </div>
      </section>
    )
  }

  // Scenario 3: First-time learner with no recorded study visits
  const firstLessonTitle = getLessonDisplayTitle(CANONICAL_FIRST_LESSON_ID)

  return (
    <section
      className={`continue-card continue-card-first-time ${
        family === 'editorial' ? 'continue-card-editorial' : 'continue-card-studio'
      }`}
      aria-label="Start Learning"
    >
      <div className="continue-card-header">
        <span className="continue-tag">
          {family === 'editorial' ? 'VOLUME I • CHAPTER I' : '// RECOMMENDED ENTRY • PUBLISHED'}
        </span>
        <span className="continue-entry-badge">Interactive Lesson</span>
      </div>

      <div className="continue-card-body">
        <h2 className="continue-lesson-title">
          {firstLessonTitle || 'Files, Folders, and Project Organization'}
        </h2>
        <p className="continue-card-desc">
          Begin computing from first principles with our published interactive lesson exploring real file systems, directory structures, and terminal paths.
        </p>
      </div>

      <div className="continue-actions-row">
        <a
          href={`#/lesson/${CANONICAL_FIRST_LESSON_ID}`}
          className="button button-primary continue-primary-btn"
        >
          Start First Lesson <span aria-hidden="true">&rarr;</span>
        </a>
        <a
          href="#/paths"
          className="button button-secondary continue-secondary-btn"
        >
          Explore Paths
        </a>
        <a
          href="#/subjects"
          className="button button-outline continue-outline-btn"
        >
          Browse Topics
        </a>
      </div>
    </section>
  )
}
