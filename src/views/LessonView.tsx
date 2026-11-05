import { useState, useEffect, useRef } from 'react'
import {
  isLessonPublished,
  loadLessonById,
  getLessonFromCache,
  getLessonMetadata,
  CANONICAL_FIRST_LESSON_ID,
} from '../data/lessons'
import type { LessonDefinition } from '../types/lesson'
import { LessonReader } from '../components/lesson/LessonReader'

interface LessonViewProps {
  lessonId?: string
  preferredPathId?: string
}

export function LessonView({
  lessonId = CANONICAL_FIRST_LESSON_ID,
  preferredPathId,
}: LessonViewProps) {
  const normalizedId = (lessonId || CANONICAL_FIRST_LESSON_ID).trim().toUpperCase()
  const isPublished = isLessonPublished(normalizedId)
  const cachedLesson = getLessonFromCache(normalizedId)

  const [loadedLesson, setLoadedLesson] = useState<LessonDefinition | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [retryKey, setRetryKey] = useState<number>(0)
  const prevLessonIdRef = useRef<string | null>(null)

  useEffect(() => {
    if (!isPublished) return

    // If already in memory cache, no fetch needed
    if (getLessonFromCache(normalizedId)) {
      return
    }

    let cancelled = false

    loadLessonById(normalizedId)
      .then((loaded) => {
        if (!cancelled && loaded) {
          setLoadedLesson(loaded)
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setErrorMessage(
            err instanceof Error
              ? err.message
              : 'Network error: Failed to download the requested lesson chunk.',
          )
        }
      })

    return () => {
      cancelled = true
    }
  }, [normalizedId, isPublished, retryKey])

  // Active lesson manuscript (either from warm cache or async loaded state)
  const activeLesson =
    cachedLesson ||
    (loadedLesson?.metadata.id.toUpperCase() === normalizedId ? loadedLesson : null)

  // Scroll restoration & accessible focus on genuine lesson transition (Task 11.2)
  useEffect(() => {
    if (activeLesson && activeLesson.metadata.id !== prevLessonIdRef.current) {
      prevLessonIdRef.current = activeLesson.metadata.id

      if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
        window.scrollTo(0, 0)
      }
      if (typeof document.documentElement?.scrollTo === 'function') {
        document.documentElement.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
      }
      if (typeof document.body?.scrollTo === 'function') {
        document.body.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
      }
      const mainEl = document.getElementById('main-content')
      if (mainEl && typeof mainEl.scrollTo === 'function') {
        mainEl.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
      }

      // Move focus to lesson title heading so assistive technology announces the new lesson
      const heading = document.querySelector('h1.lesson-title') as HTMLElement | null
      if (heading) {
        heading.setAttribute('tabindex', '-1')
        heading.focus({ preventScroll: true })
      }
    }
  }, [activeLesson])

  // Scenario 1: Outline only (not yet published)
  if (!isPublished) {
    return (
      <article className="view lesson-view-missing">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="#/">Welcome</a>
          <span aria-hidden="true">&rsaquo;</span>
          <a href="#/foundations">Foundations</a>
          <span aria-hidden="true">&rsaquo;</span>
          <span aria-current="page">Unavailable Lesson</span>
        </nav>

        <div className="view-header">
          <span className="view-pill">Curriculum Register Status</span>
          <h1 className="view-title">Lesson Not Yet Published</h1>
          <p className="view-lead">
            The requested unit identifier (<code>{normalizedId}</code>) is currently held as a curriculum outline in the register. It has not yet undergone editorial review and authoring.
          </p>
        </div>

        <div className="notice-banner" role="status">
          <div className="notice-badge" aria-hidden="true">Status: Outline Only</div>
          <div>
            <p className="notice-text">
              <strong>Honest Curriculum Scope:</strong> PlacementOS does not fabricate lesson text. You can start with our fully authored and verified first exemplar lesson below.
            </p>
          </div>
        </div>

        <div className="view-actions">
          <a href={`#/lesson/${CANONICAL_FIRST_LESSON_ID}`} className="button button-primary">
            Open Canonical First Lesson ({CANONICAL_FIRST_LESSON_ID}) &rarr;
          </a>
          <a href="#/foundations" className="button button-secondary">
            &larr; Return to Foundations
          </a>
        </div>
      </article>
    )
  }

  // Scenario 2: Error loading chunk
  if (errorMessage && !activeLesson) {
    const meta = getLessonMetadata(normalizedId)
    return (
      <article className="view lesson-view-error" role="alert" aria-live="assertive">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="#/">Welcome</a>
          <span aria-hidden="true">&rsaquo;</span>
          <a href="#/foundations">Foundations</a>
          <span aria-hidden="true">&rsaquo;</span>
          <span aria-current="page">Loading Error</span>
        </nav>

        <div className="view-header">
          <span className="view-pill view-pill-error">Content Delivery Interruption</span>
          <h1 className="view-title">Unable to Load Lesson</h1>
          <p className="view-lead">
            {meta?.title
              ? `We encountered a problem downloading the lesson manuscript for "${meta.title}" (${normalizedId}).`
              : `We encountered a problem downloading the lesson manuscript for ${normalizedId}.`}
          </p>
        </div>

        <div className="notice-banner notice-banner-error" role="status">
          <div className="notice-badge" aria-hidden="true">Offline / Network Check</div>
          <div>
            <p className="notice-text">
              {errorMessage || 'A network error or local cache failure prevented the lesson from loading.'}
            </p>
          </div>
        </div>

        <div className="view-actions">
          <button
            type="button"
            className="button button-primary"
            onClick={() => {
              setErrorMessage(null)
              setRetryKey((k) => k + 1)
            }}
          >
            Retry Loading &orarr;
          </button>
          <a href="#/subjects" className="button button-secondary">
            &larr; Browse All Topics
          </a>
        </div>
      </article>
    )
  }

  // Scenario 3: Loading chunk
  if (!activeLesson) {
    const meta = getLessonMetadata(normalizedId)
    const expectedTitle = meta?.title || normalizedId
    return (
      <article className="view lesson-view-loading" role="status" aria-live="polite">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="#/">Welcome</a>
          <span aria-hidden="true">&rsaquo;</span>
          <a href="#/foundations">Foundations</a>
          <span aria-hidden="true">&rsaquo;</span>
          <span aria-current="page">Loading...</span>
        </nav>

        <div className="lesson-loading-skeleton" aria-busy="true">
          <div className="view-header">
            <span className="view-pill">Authoritative Manuscript</span>
            <h1 className="view-title">{expectedTitle}</h1>
            <p className="view-lead">
              Downloading verified curriculum content and formative exercises...
            </p>
          </div>
          <div className="lesson-loading-spinner-box">
            <span className="lesson-loading-text">Loading interactive lesson ({normalizedId})...</span>
          </div>
        </div>
      </article>
    )
  }

  // Scenario 4: Fully loaded
  return (
    <div className="view lesson-view-container">
      <LessonReader lesson={activeLesson} preferredPathId={preferredPathId} />
    </div>
  )
}
