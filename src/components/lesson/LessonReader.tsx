import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { LessonDefinition } from '../../types/lesson'
import { getPathForLesson } from '../../data/curriculum/learningPaths'
import { isLessonPublished, getLessonDisplayTitle } from '../../data/lessons'
import { resolveLessonNavigation } from '../../utils/lessonNavigation'
import { CourseNavSidebar } from './CourseNavSidebar'
import { IndependentPracticeCard } from './IndependentPracticeCard'
import { LessonCheck } from './LessonCheck'
import { ProjectStructureDiagram } from './ProjectStructureDiagram'
import {
  getProgressRepository,
  StaleResetGenerationError,
  subscribeToResetEvents,
  type AttemptEventRecord,
  type LessonActivityRecord,
} from '../../storage'
import { RestartLessonDialog } from '../dialogs/RestartLessonDialog'
import './lesson-reader.css'

interface LessonReaderProps {
  lesson: LessonDefinition
  preferredPathId?: string
}

export function LessonReader({ lesson, preferredPathId }: LessonReaderProps) {
  const {
    metadata,
    epigraph,
    why,
    beforeYouBegin,
    sections,
    technicalNotes,
    diagram,
    workedExample,
    misconceptions,
    guidedCheck,
    independentPractice,
    recap,
  } = lesson

  const displayTitle = getLessonDisplayTitle(lesson)

  // Determine relevant course/path syllabus context
  const coursePath = useMemo(() => {
    return getPathForLesson(metadata.id, preferredPathId)
  }, [metadata.id, preferredPathId])

  // Resolve sequential previous/next lesson navigation (M4 Task 04)
  const lessonNav = useMemo(() => {
    return resolveLessonNavigation(metadata.id, preferredPathId)
  }, [metadata.id, preferredPathId])

  // Dynamically resolve whether the next canonical topic outcome is published
  const nextSuggestedOutcomeId = recap?.nextSuggestedOutcome?.id
  const isNextOutcomePublished = useMemo(() => {
    if (!nextSuggestedOutcomeId) return false
    return isLessonPublished(nextSuggestedOutcomeId)
  }, [nextSuggestedOutcomeId])

  // Derive dynamic table of contents based on present lesson sections
  const tocItems = useMemo(() => {
    const items: { id: string; label: string }[] = [
      { id: 'sec-overview', label: 'Lesson Overview' },
      { id: 'sec-why', label: 'Why It Matters' },
      { id: 'sec-before', label: 'Before You Begin' },
      { id: 'sec-teach', label: 'Core Concepts' },
    ]

    if (diagram) {
      items.push({
        id: 'sec-diagram',
        label: diagram.type === 'project-structure' || metadata.id === 'CM-001-L01' ? 'Directory Diagram' : 'Diagram Schematic',
      })
    }

    if (workedExample) {
      items.push({
        id: 'sec-example',
        label: metadata.id === 'CM-001-L01' ? 'Worked Path Trace' : 'Worked Example',
      })
    }

    if (misconceptions && misconceptions.length > 0) {
      items.push({ id: 'sec-misconceptions', label: 'Common Pitfalls' })
    }

    if (guidedCheck) {
      items.push({ id: 'sec-check', label: 'Knowledge Check' })
    }

    if (independentPractice) {
      items.push({ id: 'sec-practice', label: 'Assignment' })
    }

    if (recap) {
      items.push({ id: 'sec-recap', label: 'Summary & Next' })
    }

    if (metadata.references && metadata.references.length > 0) {
      items.push({ id: 'sec-resources', label: 'Additional Resources' })
    }

    return items.map((item, index) => ({
      ...item,
      num: String(index + 1).padStart(2, '0'),
    }))
  }, [diagram, workedExample, misconceptions, guidedCheck, independentPractice, recap, metadata])

  // Active section tracking for On This Page / Table of Contents
  const [activeSection, setActiveSection] = useState<string>('sec-overview')

  // Mobile / tablet collapsible drawer states
  const [mobileCourseNavOpen, setMobileCourseNavOpen] = useState(false)
  const [mobileTocOpen, setMobileTocOpen] = useState(false)
  const courseBtnRef = useRef<HTMLButtonElement>(null)
  const tocBtnRef = useRef<HTMLButtonElement>(null)

  // Local progress persistence state (M3 Task 02 & M4 Task 02)
  const [savedAttempts, setSavedAttempts] = useState<AttemptEventRecord[]>([])
  const [lessonActivity, setLessonActivity] = useState<LessonActivityRecord | null>(null)
  const [allActivitiesMap, setAllActivitiesMap] = useState<Record<string, LessonActivityRecord>>({})
  const [isStorageDurable, setIsStorageDurable] = useState<boolean>(() => getProgressRepository().isStorageAvailable())
  const [isCompleted, setIsCompleted] = useState<boolean>(false)
  const [isUnmarkDialogOpen, setIsUnmarkDialogOpen] = useState<boolean>(false)
  const [isUnmarking, setIsUnmarking] = useState<boolean>(false)
  const [unmarkError, setUnmarkError] = useState<string | null>(null)
  const [isRestartDialogOpen, setIsRestartDialogOpen] = useState<boolean>(false)
  const [practiceResetNonce, setPracticeResetNonce] = useState<number>(0)
  const [crossTabNotice, setCrossTabNotice] = useState<string | null>(null)
  const completionBtnRef = useRef<HTMLButtonElement | null>(null)
  const restartLessonBtnRef = useRef<HTMLButtonElement | null>(null)
  const cancelBtnRef = useRef<HTMLButtonElement | null>(null)
  const confirmBtnRef = useRef<HTMLButtonElement | null>(null)
  const visitRecordedRef = useRef<string | null>(null)

  // Cross-tab real-time reset event listener (M4-A2 Task 01B)
  useEffect(() => {
    const unsubscribe = subscribeToResetEvents(async (event) => {
      const repo = getProgressRepository()
      if (event.scope === 'all-data' || event.scope === 'factory') {
        setCrossTabNotice('Learning records were reset in another tab. View has been synchronized.')
        try {
          await repo.syncResetGeneration()
          const activity = await repo.getLessonActivity(metadata.id)
          const attempts = await repo.getAttemptsForLesson(metadata.id)
          setLessonActivity(activity)
          setIsCompleted(activity?.learnerReportedCompleted ?? false)
          setSavedAttempts(attempts)
          setPracticeResetNonce((prev) => prev + 1)
          if (event.scope === 'factory') {
            setIsStorageDurable(false)
          }
        } catch {
          // Graceful fallback
        }
      } else if (
        event.scope === 'lesson' &&
        event.targetId?.toUpperCase() === metadata.id.toUpperCase()
      ) {
        setCrossTabNotice('This lesson was restarted in another tab. Active selections have been reset.')
        try {
          const activity = await repo.getLessonActivity(metadata.id)
          const attempts = await repo.getAttemptsForLesson(metadata.id)
          setLessonActivity(activity)
          setIsCompleted(activity?.learnerReportedCompleted ?? false)
          setSavedAttempts(attempts)
          setPracticeResetNonce((prev) => prev + 1)
        } catch {
          // Graceful fallback
        }
      } else if (
        event.scope === 'module' &&
        event.targetId?.toUpperCase() === metadata.moduleId.toUpperCase()
      ) {
        try {
          const activity = await repo.getLessonActivity(metadata.id)
          setLessonActivity(activity)
          setIsCompleted(activity?.learnerReportedCompleted ?? false)
        } catch {
          // Graceful fallback
        }
      }
    })

    return () => {
      unsubscribe()
    }
  }, [metadata.id, metadata.moduleId])

  // Connect lesson visit and load saved attempts
  useEffect(() => {
    let isCancelled = false
    const repo = getProgressRepository()

    async function initializeLessonState() {
      try {
        // Load existing attempts for this lesson
        const attempts = await repo.getAttemptsForLesson(metadata.id)
        if (!isCancelled) {
          setSavedAttempts(attempts)
        }

        // Record study visit only once per genuine lesson navigation
        // Prevents React StrictMode remounts or theme toggles from inflating visit counts
        if (visitRecordedRef.current !== metadata.id) {
          visitRecordedRef.current = metadata.id
          try {
            const activity = await repo.recordLessonVisit(metadata.id, metadata.moduleId)
            if (!isCancelled) {
              setLessonActivity(activity)
              setIsCompleted(activity.learnerReportedCompleted)
            }
          } catch {
            setIsStorageDurable(false)
          }
        } else {
          const activity = await repo.getLessonActivity(metadata.id)
          if (!isCancelled && activity) {
            setLessonActivity(activity)
            setIsCompleted(activity.learnerReportedCompleted)
          }
        }

        const allActivities = await repo.getAllLessonActivities()
        if (!isCancelled) {
          const map: Record<string, LessonActivityRecord> = {}
          for (const act of allActivities) {
            map[act.lessonId] = act
            map[act.lessonId.toUpperCase()] = act
          }
          setAllActivitiesMap(map)
        }
      } catch {
        // Graceful error fallback
      }
    }

    initializeLessonState()

    return () => {
      isCancelled = true
    }
  }, [metadata.id, metadata.moduleId])

  // Handle saving new attempt from interactive check
  const handleAttemptSaved = (newAttempt: AttemptEventRecord) => {
    setSavedAttempts((prev) => [
      ...prev.filter((a) => a.eventId !== newAttempt.eventId),
      newAttempt,
    ])
  }

  // Handle learner-reported completion toggle
  const handleToggleCompletion = async () => {
    if (isCompleted) {
      // Opening confirmation dialog before mutating completion state
      setUnmarkError(null)
      setIsUnmarkDialogOpen(true)
      return
    }

    // False to true transition
    setIsCompleted(true)
    try {
      const repo = getProgressRepository()
      const updated = await repo.setLearnerReportedCompletion(metadata.id, true)
      setLessonActivity(updated)
      setAllActivitiesMap((prev) => ({
        ...prev,
        [metadata.id]: updated,
        [metadata.id.toUpperCase()]: updated,
      }))
    } catch (err) {
      if (err instanceof StaleResetGenerationError) {
        setCrossTabNotice(
          'Operation rejected: active session was out of sync with a recent reset in another tab. Learning records have been synchronized.',
        )
        const repo = getProgressRepository()
        repo
          .syncResetGeneration()
          .then(() => repo.getLessonActivity(metadata.id))
          .then((act) => {
            setLessonActivity(act)
            setIsCompleted(act?.learnerReportedCompleted ?? false)
          })
          .catch(() => {})
      }
      // Revert on error
      setIsCompleted(false)
    }
  }

  const handleCancelUnmark = useCallback(() => {
    if (isUnmarking) return
    setIsUnmarkDialogOpen(false)
    setUnmarkError(null)
    completionBtnRef.current?.focus()
  }, [isUnmarking])

  const handleConfirmUnmark = async () => {
    if (isUnmarking) return
    setIsUnmarking(true)
    setUnmarkError(null)
    try {
      const repo = getProgressRepository()
      const updated = await repo.setLearnerReportedCompletion(metadata.id, false)
      setLessonActivity(updated)
      setIsCompleted(false)
      setAllActivitiesMap((prev) => ({
        ...prev,
        [metadata.id]: updated,
        [metadata.id.toUpperCase()]: updated,
      }))
      setIsUnmarkDialogOpen(false)
      completionBtnRef.current?.focus()
    } catch {
      setUnmarkError('Failed to unmark lesson. Please try again.')
    } finally {
      setIsUnmarking(false)
    }
  }

  // Keyboard navigation and focus trap for confirmation dialog
  const handleDialogKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      handleCancelUnmark()
      return
    }
    if (e.key === 'Tab') {
      const buttons = [cancelBtnRef.current, confirmBtnRef.current].filter(Boolean) as HTMLElement[]
      if (buttons.length === 0) return
      const first = buttons[0]
      const last = buttons[buttons.length - 1]
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault()
          last.focus()
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
  }

  useEffect(() => {
    if (isUnmarkDialogOpen) {
      // Initial focus on safe action (Cancel)
      cancelBtnRef.current?.focus()
      const handleGlobalKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          e.preventDefault()
          handleCancelUnmark()
        }
      }
      window.addEventListener('keydown', handleGlobalKeyDown)
      return () => {
        window.removeEventListener('keydown', handleGlobalKeyDown)
      }
    }
  }, [isUnmarkDialogOpen, handleCancelUnmark])

  // Track active section as learner scrolls
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return
    }

    const sectionIds = tocItems.map(item => item.id)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter(e => e.isIntersecting)
        if (visible.length > 0) {
          const sorted = visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
          setActiveSection(sorted[0].target.id)
        }
      },
      {
        root: null,
        rootMargin: '-80px 0px -60% 0px',
        threshold: 0,
      }
    )

    sectionIds.forEach(id => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [tocItems])

  // Dismiss open mobile drawer panels with Escape key and restore focus
  useEffect(() => {
    if (!mobileCourseNavOpen && !mobileTocOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (mobileCourseNavOpen) {
          setMobileCourseNavOpen(false)
          courseBtnRef.current?.focus()
        }
        if (mobileTocOpen) {
          setMobileTocOpen(false)
          tocBtnRef.current?.focus()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileCourseNavOpen, mobileTocOpen])

  const [showJumpToTop, setShowJumpToTop] = useState(false)
  const [showJumpToBottom, setShowJumpToBottom] = useState(true)

  // Track viewport scroll to reveal the floating Jump controls (Task 11.2 UI Tweak)
  useEffect(() => {
    if (typeof window === 'undefined') return

    const handleScroll = () => {
      const scrollY = window.scrollY || document.documentElement?.scrollTop || 0
      const scrollHeight = document.documentElement?.scrollHeight || 0
      const clientHeight = window.innerHeight || document.documentElement?.clientHeight || 0

      setShowJumpToTop(scrollY > 400)

      // Hide jump to bottom if learner is already at or near the bottom (within 250px)
      if (scrollHeight > clientHeight + 400) {
        const atBottom = scrollY + clientHeight >= scrollHeight - 250
        setShowJumpToBottom(!atBottom)
      } else {
        setShowJumpToBottom(true)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleJumpToBottom = () => {
    const bottomNav = document.getElementById('lesson-bottom-nav')
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const behavior: ScrollBehavior = prefersReduced ? 'auto' : 'smooth'

    if (bottomNav) {
      if (typeof bottomNav.scrollIntoView === 'function') {
        bottomNav.scrollIntoView({ behavior, block: 'end' })
      }
      const firstFocusable = bottomNav.querySelector('a, button') as HTMLElement | null
      firstFocusable?.focus({ preventScroll: true })
    } else if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior })
    }
  }

  const handleJumpToTop = () => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const behavior: ScrollBehavior = prefersReduced ? 'auto' : 'smooth'

    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      window.scrollTo({ top: 0, left: 0, behavior })
    }
    if (typeof document.documentElement?.scrollTo === 'function') {
      document.documentElement.scrollTo({ top: 0, left: 0, behavior })
    }
    if (typeof document.body?.scrollTo === 'function') {
      document.body.scrollTo({ top: 0, left: 0, behavior })
    }
    const mainEl = document.getElementById('main-content')
    if (mainEl && typeof mainEl.scrollTo === 'function') {
      mainEl.scrollTo({ top: 0, left: 0, behavior })
    }

    const heading = document.querySelector('h1.lesson-title') as HTMLElement | null
    if (heading) {
      heading.setAttribute('tabindex', '-1')
      heading.focus({ preventScroll: true })
    }
  }

  const handleSectionJump = (sectionId: string, e: React.MouseEvent) => {
    e.preventDefault()
    setActiveSection(sectionId)
    setMobileTocOpen(false)

    const target = document.getElementById(sectionId)
    if (target) {
      if (typeof target.scrollIntoView === 'function') {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
      target.focus({ preventScroll: true })
      // Preserve SPA hash route intact
      if (typeof window !== 'undefined' && window.history?.replaceState) {
        window.history.replaceState(null, '', `#/lesson/${metadata.id}`)
      }
    }
  }

  return (
    <div className="unified-lesson-reader three-column-reader">
      {/* ===================================================================
          LEFT COLUMN: Course Syllabus Navigation (The Odin Project pattern)
          =================================================================== */}
      <CourseNavSidebar
        coursePath={coursePath}
        currentLessonId={metadata.id}
        lessonActivities={allActivitiesMap}
      />

      {/* ===================================================================
          CENTER COLUMN: Main Instructional Article
          =================================================================== */}
      <article className="reader-article" aria-label="Lesson instructional text">
        {/* Mobile / Tablet Quick Navigation Toolbar */}
        <div
          className="reader-mobile-toolbar"
          role="toolbar"
          aria-label="Lesson reader navigation controls"
        >
          <button
            ref={courseBtnRef}
            type="button"
            className={`button button-secondary button-sm btn-course-only ${mobileCourseNavOpen ? 'button-active' : ''
              }`}
            aria-expanded={mobileCourseNavOpen}
            aria-controls="mobile-course-nav-panel"
            onClick={() => {
              setMobileCourseNavOpen(prev => !prev)
              if (!mobileCourseNavOpen) setMobileTocOpen(false)
            }}
          >
            <span aria-hidden="true">☰</span> Course Syllabus
          </button>
          <button
            ref={tocBtnRef}
            type="button"
            className={`button button-secondary button-sm btn-toc-only ${mobileTocOpen ? 'button-active' : ''
              }`}
            aria-expanded={mobileTocOpen}
            aria-controls="mobile-toc-panel"
            onClick={() => {
              setMobileTocOpen(prev => !prev)
              if (!mobileTocOpen) setMobileCourseNavOpen(false)
            }}
          >
            <span aria-hidden="true">📑</span> On This Page
          </button>
        </div>

        {/* Mobile Drawer Panel for Course Syllabus */}
        {mobileCourseNavOpen && (
          <div
            id="mobile-course-nav-panel"
            role="region"
            aria-label="Mobile course syllabus"
            className="reader-mobile-panel"
          >
            <div className="reader-mobile-panel-header">
              <span className="reader-mobile-panel-title">Course Syllabus</span>
              <button
                type="button"
                className="button button-secondary button-sm"
                onClick={() => {
                  setMobileCourseNavOpen(false)
                  courseBtnRef.current?.focus()
                }}
                aria-label="Close course syllabus"
              >
                ✕
              </button>
            </div>
            <CourseNavSidebar
              coursePath={coursePath}
              currentLessonId={metadata.id}
              lessonActivities={allActivitiesMap}
            />
          </div>
        )}

        {/* Mobile Drawer Panel for Table of Contents */}
        {mobileTocOpen && (
          <div
            id="mobile-toc-panel"
            role="region"
            aria-label="Mobile on this page table of contents"
            className="reader-mobile-panel"
          >
            <div className="reader-mobile-panel-header">
              <span className="reader-mobile-panel-title">On This Page</span>
              <button
                type="button"
                className="button button-secondary button-sm"
                onClick={() => {
                  setMobileTocOpen(false)
                  tocBtnRef.current?.focus()
                }}
                aria-label="Close table of contents"
              >
                ✕
              </button>
            </div>
            <ul className="lesson-tree">
              {tocItems.map(item => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`lesson-step-link ${activeSection === item.id ? 'target-current active' : ''
                      }`}
                    aria-current={activeSection === item.id ? 'true' : undefined}
                    onClick={(e) => handleSectionJump(item.id, e)}
                  >
                    <span className="step-num">{item.num}.</span> {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Multi-Tab Real-Time Sync Notice (M4-A2 Task 01B) */}
        {crossTabNotice && (
          <div
            className="notice-banner"
            role="status"
            style={{ marginBottom: 'var(--space-4)' }}
            data-testid="cross-tab-notice"
          >
            <div className="notice-badge" aria-hidden="true">
              Multi-Tab Sync
            </div>
            <p className="notice-text">{crossTabNotice}</p>
            <button
              type="button"
              className="button button-secondary button-sm"
              style={{ marginLeft: 'auto' }}
              onClick={() => setCrossTabNotice(null)}
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Human-Readable Lesson Header */}
        <header className="lesson-header-meta">
          <nav className="breadcrumb lesson-breadcrumb" aria-label="Breadcrumb">
            <a href="#/">Home</a>
            <span aria-hidden="true">&rsaquo;</span>
            <a href="#/paths">Paths</a>
            <span aria-hidden="true">&rsaquo;</span>
            <a href={`#/paths/${coursePath.id}`}>{coursePath.shortTitle || coursePath.title}</a>
            <span aria-hidden="true">&rsaquo;</span>
            <span>{metadata.moduleTitle}</span>
            <span aria-hidden="true">&rsaquo;</span>
            <span aria-current="page">{displayTitle}</span>
          </nav>

          <div className="lesson-category-tag">
            <span>{metadata.family} Foundations</span>
            <span className="meta-sep" aria-hidden="true">&bull;</span>
            <span>{metadata.level}</span>
            <span className="meta-sep" aria-hidden="true">&bull;</span>
            <span>⏱ {metadata.estimatedMinutesLabel}</span>
          </div>

          <h1 className="lesson-title">{displayTitle}</h1>

          {epigraph && (
            <blockquote className="lesson-epigraph">
              &ldquo;{epigraph.quote}&rdquo;
              <cite className="epigraph-citation">&mdash; {epigraph.citation}</cite>
            </blockquote>
          )}

          <p className="lesson-lead">{why.context}</p>
        </header>

        {/* Formative Notice Banner (Low-Emphasis, Calm Presentation) */}
        <div className="notice-banner session-notice-banner session-status-note" role="status">
          <span className="session-status-badge" aria-hidden="true">
            {isStorageDurable ? 'Local-First Storage:' : 'Formative Learning Mode:'}
          </span>
          <div>
            <p className="notice-text">
              {isStorageDurable ? (
                <>
                  <strong>Local Progress Active:</strong> Your study visits, practice checks, and self-reported completion are saved privately in your browser's local database. No cloud account or external synchronization is required.
                </>
              ) : (
                <>
                  <strong>Session-Only Practice:</strong> Interactive checks and practice answers are evaluated in memory for immediate feedback during this study session. Refreshing this page resets in-memory answer selections. Complete local progress persistence is active when browser IndexedDB is supported.
                </>
              )}
            </p>
          </div>
        </div>

        {/* Section 0: Lesson Overview & Objectives */}
        <section
          id="sec-overview"
          className="lesson-section lesson-overview-box"
          aria-labelledby="overview-heading"
          tabIndex={-1}
        >
          <div className="overview-header">
            <h2 id="overview-heading" className="section-title">Lesson Overview</h2>
            <span className="overview-badge">Objectives</span>
          </div>
          <p className="overview-intro">
            This section provides a summary of the core concepts you will learn in this lesson:
          </p>
          <ul className="overview-list">
            {metadata.learningObjectives.map((obj, idx) => (
              <li key={idx}>{obj}</li>
            ))}
          </ul>
        </section>

        {/* Section 1: Why This Topic Matters */}
        <section
          id="sec-why"
          className="lesson-section"
          aria-labelledby="why-heading"
          tabIndex={-1}
        >
          <h2 id="why-heading" className="section-title">Why This Topic Matters</h2>
          <p className="prose-paragraph">{why.importance}</p>
          <div className="success-criteria-card">
            <h3 className="criteria-heading">What You Will Be Able to Do</h3>
            <ul className="criteria-list">
              {why.successCriteria.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Section 2: Before You Begin */}
        <section
          id="sec-before"
          className="lesson-section before-begin-card"
          aria-labelledby="before-heading"
          tabIndex={-1}
        >
          <h2 id="before-heading" className="section-title-sm">Before You Begin</h2>
          <p className="reassurance-text">{beforeYouBegin.reassurance}</p>
          <ul className="assumptions-list">
            {beforeYouBegin.assumedKnowledge.map((item, idx) => (
              <li key={idx}>✓ {item}</li>
            ))}
          </ul>

          <div className="prereq-chain-box">
            <div className="sidebar-title">PREREQUISITE CHAIN</div>
            {metadata.prerequisites.length === 0 || metadata.prerequisites[0].id === 'NONE' ? (
              <>
                <div className="prereq-status-box">
                  <span className="status-indicator">●</span>
                  <span className="prereq-text">Entry Point: 0 Prerequisites</span>
                </div>
                <p className="prereq-subtext">
                  {metadata.prerequisites[0]?.title || 'Zero prior computing knowledge required'}
                </p>
              </>
            ) : (
              <div className="prereq-list">
                {metadata.prerequisites.map((p) => (
                  <div key={p.id} className="prereq-status-box">
                    <span className="status-indicator">●</span>
                    <span className="prereq-text">{p.title}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Section 3: Core Teaching Flow */}
        <div id="sec-teach" className="instructional-flow" tabIndex={-1}>
          {sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="lesson-section"
              aria-labelledby={`${section.id}-heading`}
            >
              <h2 id={`${section.id}-heading`} className="section-title">
                {section.title.replace(/^\d+\.\s*/, '')}
              </h2>
              {section.lead && <p className="section-lead">{section.lead}</p>}
              {section.paragraphs.map((para, pIdx) => (
                <p key={pIdx} className="prose-paragraph">{para}</p>
              ))}

              {section.keyTerms && section.keyTerms.length > 0 && (
                <div className="key-terms-grid" role="region" aria-label="Key definitions">
                  {section.keyTerms.map((kt, kIdx) => (
                    <div key={kIdx} className="key-term-card">
                      <dt className="term-name"><code>{kt.term}</code></dt>
                      <dd className="term-def">{kt.definition}</dd>
                    </div>
                  ))}
                </div>
              )}

              {section.callout && (
                <aside
                  className={`callout-box callout-${section.callout.type}`}
                  aria-label={section.callout.title}
                >
                  <div className="callout-header">
                    <span className="callout-badge">{section.callout.type.toUpperCase()}</span>
                    <strong className="callout-title">{section.callout.title}</strong>
                  </div>
                  <p className="callout-body">{section.callout.content}</p>
                  {section.callout.limitation && (
                    <div className="callout-limitation">
                      <strong>Analogy Limitation:</strong> {section.callout.limitation}
                    </div>
                  )}
                </aside>
              )}

              {/* Code Examples & Trace Tables */}
              {section.codeBlocks?.map((cb, cIdx) => (
                <div key={cIdx} className="lesson-code-block" aria-label={cb.caption || `${cb.language} code example`}>
                  <div className="code-block-header">
                    <span className="code-lang-tag">{cb.language.toUpperCase()}</span>
                    {cb.caption && <span className="code-caption">{cb.caption}</span>}
                  </div>
                  <pre className="code-snippet-box">
                    <code>{cb.code}</code>
                  </pre>
                  {cb.expectedOutput && (
                    <div className="code-output-box">
                      <span className="output-label">Expected Output:</span>
                      <pre className="output-content">
                        <code>{cb.expectedOutput}</code>
                      </pre>
                    </div>
                  )}
                  {cb.traceTable && cb.traceTable.length > 0 && (
                    <div className="code-trace-container" role="region" aria-label="Execution variable trace table">
                      <table className="lesson-trace-table">
                        <caption className="trace-caption">Execution Trace &amp; Variable States</caption>
                        <thead>
                          <tr>
                            <th scope="col">Step</th>
                            <th scope="col">Line</th>
                            <th scope="col">Variables</th>
                            <th scope="col">State Explanation</th>
                          </tr>
                        </thead>
                        <tbody>
                          {cb.traceTable.map((row) => (
                            <tr key={row.step}>
                              <td>{row.step}</td>
                              <td>{row.line ?? '-'}</td>
                              <td>
                                <code>{Object.entries(row.variables).map(([k, v]) => `${k} = ${v}`).join(', ')}</code>
                              </td>
                              <td>{row.explanation}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              ))}

              {/* Accessible Data Tables */}
              {section.tables?.map((table) => (
                <div key={table.id} className="lesson-table-container" role="region" aria-label={table.caption}>
                  <table className="lesson-data-table">
                    <caption className="table-caption">{table.caption}</caption>
                    <thead>
                      <tr>
                        {table.headers.map((h, hIdx) => (
                          <th key={hIdx} scope="col" style={{ textAlign: table.alignment?.[hIdx] || 'left' }}>
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {table.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} style={{ textAlign: table.alignment?.[cIdx] || 'left' }}>
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}

              {/* SQL Result Tables & Fixtures */}
              {section.sqlExamples?.map((sql) => (
                <div key={sql.id} className="sql-example-box" aria-label={sql.title}>
                  <div className="sql-header">
                    <span className="sql-badge">SQL QUERY &amp; RESULT</span>
                    <strong className="sql-title">{sql.title}</strong>
                  </div>
                  {sql.seedTable && (
                    <div className="sql-seed-container">
                      <span className="table-sub-label">Seed Table: <code>{sql.seedTable.tableName}</code></span>
                      <table className="lesson-data-table table-sm">
                        <thead>
                          <tr>
                            {sql.seedTable.columns.map((col, idx) => (
                              <th key={idx} scope="col">{col}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {sql.seedTable.rows.map((r, rIdx) => (
                            <tr key={rIdx}>
                              {r.map((c, cIdx) => (
                                <td key={cIdx}>{c}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  <div className="sql-query-wrapper">
                    <span className="query-label">Executed Query:</span>
                    <pre className="sql-query-code">
                      <code>{sql.query}</code>
                    </pre>
                  </div>
                  {sql.expectedResult && (
                    <div className="sql-result-container">
                      <span className="table-sub-label">Result Set ({sql.expectedResult.rows.length} rows):</span>
                      <table className="lesson-data-table table-sm">
                        <thead>
                          <tr>
                            {sql.expectedResult.columns.map((col, idx) => (
                              <th key={idx} scope="col">{col}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {sql.expectedResult.rows.map((r, rIdx) => (
                            <tr key={rIdx}>
                              {r.map((c, cIdx) => (
                                <td key={cIdx}>{c}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  <p className="sql-explanation">{sql.explanation}</p>
                </div>
              ))}

              {/* Mathematical Notations */}
              {section.mathExpressions?.map((math) => (
                <div key={math.id} className="lesson-math-block" aria-label={math.ariaLabel}>
                  {math.title && <div className="math-title">{math.title}</div>}
                  <div className="math-expression" role="math" aria-label={math.ariaLabel}>
                    <code>{math.expression}</code>
                  </div>
                  {math.explanation && <p className="math-explanation">{math.explanation}</p>}
                </div>
              ))}
            </section>
          ))}
        </div>

        {/* Section 4: Structural Diagram (Conditional) */}
        {diagram && (
          <section
            id="sec-diagram"
            className="lesson-section diagram-wrapper-section"
            aria-labelledby="diagram-heading"
            tabIndex={-1}
          >
            <h2 id="diagram-heading" className="section-title">
              {metadata.id === 'CM-001-L01' ? 'Project Structure Schematic' : (diagram.title || 'Structural Diagram')}
            </h2>
            {(!diagram.type || diagram.type === 'project-structure') ? (
              <ProjectStructureDiagram diagram={diagram} />
            ) : (diagram.asciiArt || diagram.content) ? (
              <figure className="ascii-diagram-card" aria-label={diagram.ariaLabel || diagram.title}>
                <pre className="ascii-diagram-content" role="img" aria-label={diagram.ariaLabel || diagram.title}>
                  <code>{diagram.content || diagram.asciiArt}</code>
                </pre>
                <figcaption className="ascii-diagram-caption">{diagram.caption}</figcaption>
              </figure>
            ) : (
              <figure className="generic-diagram-card" aria-label={diagram.ariaLabel}>
                <p className="diagram-text-alt">{diagram.caption}</p>
              </figure>
            )}
          </section>
        )}

        {/* Section 5: Worked Example (Conditional) */}
        {workedExample && (
          <section
            id="sec-example"
            className="lesson-section worked-example-section"
            aria-labelledby="example-heading"
            tabIndex={-1}
          >
            <h2 id="example-heading" className="section-title">{workedExample.title}</h2>
            <p className="example-context">{workedExample.context}</p>
            {workedExample.scenario && (
              <pre className="example-tree-box" aria-label="Worked directory structure">
                <code>{workedExample.scenario}</code>
              </pre>
            )}

            <div className="worked-steps-list">
              {workedExample.steps.map((step) => (
                <div key={step.stepNumber} className="worked-step-card">
                  <div className="step-badge">Step {step.stepNumber}</div>
                  <div className="step-body">
                    <h3 className="step-title">{step.title}</h3>
                    <p className="step-action"><strong>Goal:</strong> {step.action}</p>
                    <p className="step-explanation">{step.explanation}</p>
                    {step.codeOrStructure && (
                      <pre className="step-code">
                        <code>{step.codeOrStructure}</code>
                      </pre>
                    )}
                    <div className="step-outcome">
                      <span className="outcome-icon" aria-hidden="true">✔</span>
                      <span>{step.expectedOutcome}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="takeaway-banner">
              <strong>Key Engineering Principle:</strong> {workedExample.takeaway}
            </div>
          </section>
        )}

        {/* Section 6: Common Misconceptions / Pitfalls */}
        <section
          id="sec-misconceptions"
          className="lesson-section misconceptions-section"
          aria-labelledby="misc-heading"
          tabIndex={-1}
        >
          <h2 id="misc-heading" className="section-title">Common Novice Misconceptions</h2>
          <div className="misconceptions-grid">
            {misconceptions.map((m) => (
              <div key={m.id} className="misconception-card">
                <div className="misc-header">
                  <span className="misc-tag-false">Misconception</span>
                  <p className="misc-false-text">&ldquo;{m.misconception}&rdquo;</p>
                </div>
                <div className="misc-reality">
                  <span className="misc-tag-true">Reality</span>
                  <p className="misc-true-text">{m.reality}</p>
                </div>
                <div className="misc-impact">
                  <strong>Why it matters:</strong> {m.whyItMatters}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 7: Knowledge Check */}
        <section
          id="sec-check"
          className="lesson-section knowledge-check-wrapper"
          aria-labelledby="check-section-heading"
        >
          <div className="section-intro-bar">
            <h2 id="check-section-heading" className="section-title">Knowledge Check</h2>
            <p className="section-subtitle">
              Check your understanding of relative path resolution before proceeding to the hands-on assignment.
            </p>
          </div>
          <LessonCheck
            check={guidedCheck}
            lessonId={metadata.id}
            moduleId={metadata.moduleId}
            contentVersion={metadata.version || metadata.contentRevision}
            savedAttempts={savedAttempts}
            onAttemptSaved={handleAttemptSaved}
            resetNonce={practiceResetNonce}
          />
        </section>

        {/* Section 8: Assignment */}
        <section
          id="sec-practice"
          className="lesson-section assignment-wrapper"
          aria-labelledby="assignment-heading"
        >
          <div className="assignment-box-header">
            <span className="assignment-badge">PRACTICE CHALLENGE</span>
            <h2 id="assignment-heading" className="section-title">Lesson Assignment</h2>
            <p className="assignment-desc">
              Test your ability to navigate multi-level directories on an unseen project scenario. Work through the instructions step-by-step.
            </p>
          </div>
          <IndependentPracticeCard
            practice={independentPractice}
            lessonId={metadata.id}
            moduleId={metadata.moduleId}
            contentVersion={metadata.version || metadata.contentRevision}
            savedAttempts={savedAttempts}
            onAttemptSaved={handleAttemptSaved}
            resetNonce={practiceResetNonce}
          />
        </section>

        {/* Section 9: Lesson Summary & Deliberate Practice */}
        <section
          id="sec-recap"
          className="lesson-section recap-section"
          aria-labelledby="recap-heading"
          tabIndex={-1}
        >
          <h2 id="recap-heading" className="section-title">Lesson Summary &amp; Deliberate Practice</h2>
          <ul className="recap-points-list">
            {recap.summaryPoints.map((pt, idx) => (
              <li key={idx} className="recap-point-item">
                <span className="recap-bullet" aria-hidden="true">✔</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>

          <div className="deliberate-practice-box">
            <h3 className="deliberate-title">Hands-On Practice Exercise</h3>
            <p className="deliberate-text">{recap.deliberatePracticePrompt}</p>
          </div>

          <div className="next-lesson-preview">
            <span className="next-label">Next Canonical Curriculum Topic:</span>
            {isNextOutcomePublished && recap?.nextSuggestedOutcome ? (
              <a
                href={`#/lesson/${recap.nextSuggestedOutcome.id}`}
                className="next-card next-card-published"
                aria-label={`Next topic: ${recap.nextSuggestedOutcome.title} (Published Lesson)`}
              >
                <span className="next-id">{recap.nextSuggestedOutcome.id}</span>
                <span className="next-title">{recap.nextSuggestedOutcome.title} &rarr;</span>
                <span className="status-tag status-tag-published">Published Lesson</span>
              </a>
            ) : recap?.nextSuggestedOutcome ? (
              <div className="next-card next-card-planned">
                <span className="next-id">{recap.nextSuggestedOutcome.id}</span>
                <span className="next-title">{recap.nextSuggestedOutcome.title}</span>
                <span className="status-tag status-tag-planned">Planned Curriculum Outline</span>
              </div>
            ) : null}
            {!isNextOutcomePublished && recap?.nextSuggestedOutcome && (
              <p className="next-planned-note">
                This topic outline is planned in the canonical curriculum catalog and has not been published yet.
              </p>
            )}
          </div>
        </section>

        {/* Section 10: Additional Resources */}
        <section
          id="sec-resources"
          className="lesson-section resources-section"
          aria-labelledby="resources-heading"
          tabIndex={-1}
        >
          <h2 id="resources-heading" className="section-title">Additional Resources</h2>
          <p className="resources-intro">
            These authoritative references provide further documentation and standards for {metadata.moduleTitle.toLowerCase()}:
          </p>
          <ul className="resources-list">
            {metadata.references.map((ref, idx) => (
              <li key={idx} className="resource-item">
                <span className="resource-tag">{idx === 0 ? 'Recommended' : 'Reference'}</span>
                <div className="resource-content">
                  {ref.url ? (
                    <a href={ref.url} target="_blank" rel="noopener noreferrer" className="resource-link">
                      {ref.title} &rarr;
                    </a>
                  ) : (
                    <strong className="resource-name">{ref.title}</strong>
                  )}
                  <p className="resource-note">{ref.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* System Architecture & Historical Notes (Optional Unobtrusive Disclosure) */}
        {technicalNotes && technicalNotes.length > 0 && (
          <details className="lesson-technical-notes" aria-label="System architecture and reference notes">
            <summary className="lesson-notes-summary">
              System Architecture &amp; Historical Notes ({technicalNotes.length})
            </summary>
            <div className="lesson-notes-drawer">
              {technicalNotes.map((note) => (
                <div key={note.id} className="reader-note-card">
                  <div className="reader-note-title">
                    <span className="note-num">§{note.number}</span> {note.title}
                  </div>
                  <p className="reader-note-content">{note.content}</p>
                </div>
              ))}
            </div>
          </details>
        )}

        {/* Secondary Collapsible: Lesson Details & Rights */}
        <details className="lesson-source-details" aria-label="Editorial and rights audit">
          <summary className="source-details-summary">
            Sources &amp; Lesson Details ({metadata.id} &bull; Version {metadata.version})
          </summary>
          <div className="source-details-content">
            <div className="meta-grid">
              <div>
                <strong>Curriculum ID:</strong> {metadata.id}
              </div>
              <div>
                <strong>Module ID:</strong> {metadata.moduleId}
              </div>
              <div>
                <strong>Family:</strong> {metadata.family}
              </div>
              <div>
                <strong>Competency ID:</strong> {metadata.competencyId}
              </div>
              <div>
                <strong>Status:</strong> {metadata.status}
              </div>
              <div>
                <strong>Version:</strong> {metadata.version}
              </div>
              <div>
                <strong>Last Editorial QA:</strong> {metadata.lastReviewed}
              </div>
              <div>
                <strong>License:</strong> {metadata.license}
              </div>
            </div>
          </div>
        </details>

        {/* ===================================================================
            BOTTOM LESSON NAVIGATION & COMPLETION CTA (M4 Task 04)
            =================================================================== */}
        <nav
          id="lesson-bottom-nav"
          className="lesson-bottom-nav"
          aria-label="Lesson completion and navigation"
          data-testid="lesson-bottom-nav"
        >
          <div className="lesson-bottom-nav-grid">
            {/* LEFT: Previous Lesson button */}
            <div className="lesson-nav-col lesson-nav-col-prev">
              {lessonNav.previousLesson ? (
                <a
                  href={lessonNav.previousLesson.route}
                  className="button button-secondary lesson-nav-btn lesson-nav-prev"
                  data-testid="bottom-prev-btn"
                  aria-label={`Previous lesson: ${lessonNav.previousLesson.title}`}
                  title={`Previous: ${lessonNav.previousLesson.title}`}
                >
                  <span aria-hidden="true" className="nav-arrow">&larr;</span>
                  <span className="nav-btn-text">Previous Lesson</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="button button-secondary lesson-nav-btn lesson-nav-disabled"
                  data-testid="bottom-prev-btn"
                  aria-label="No previous lesson"
                >
                  <span aria-hidden="true" className="nav-arrow">&larr;</span>
                  <span className="nav-btn-text">Previous</span>
                </button>
              )}
            </div>

            {/* CENTER: Prominent Completion CTA */}
            <div className="lesson-nav-col lesson-nav-col-center">
              <div className="learner-completion-box lesson-bottom-completion-box" data-testid="learner-completion-box">
                <button
                  type="button"
                  ref={completionBtnRef}
                  className={`button ${isCompleted ? 'button-completed' : 'button-primary'} completion-toggle-btn completion-cta-prominent`}
                  onClick={handleToggleCompletion}
                  aria-pressed={isCompleted}
                  data-testid="completion-toggle-btn"
                >
                  <span className="completion-btn-icon" aria-hidden="true">{isCompleted ? '✓' : '○'}</span>
                  <span className="completion-btn-label">
                    {isCompleted ? 'Completed ✓ (Self-Reported)' : 'Mark Lesson Complete'}
                  </span>
                </button>

                {lessonActivity && (
                  <div className="lesson-activity-counts">
                    {lessonActivity.visitCount > 0 && (
                      <span className="lesson-visit-meta" data-testid="lesson-visit-count">
                        Study visits: {lessonActivity.visitCount}
                      </span>
                    )}
                    <span className="lesson-study-meta" data-testid="lesson-study-mark-count">
                      Studied: {lessonActivity.studyMarkCount ?? (lessonActivity.learnerReportedCompleted ? 1 : 0)}{' '}
                      {(lessonActivity.studyMarkCount ?? (lessonActivity.learnerReportedCompleted ? 1 : 0)) === 1 ? 'time' : 'times'} (self-reported)
                    </span>
                  </div>
                )}
                <p className="completion-disclaimer">
                  Self-reported study record. Track your reading progress without false certification.
                </p>

                {/* Secondary Restart Lesson Action (M4-A2 Task 01B) */}
                <div className="lesson-restart-action-container" style={{ marginTop: 'var(--space-2)' }}>
                  <button
                    type="button"
                    ref={restartLessonBtnRef}
                    className="button button-outline button-sm lesson-restart-btn"
                    onClick={() => setIsRestartDialogOpen(true)}
                    data-testid="restart-lesson-btn"
                    aria-label={`Restart ${displayTitle}`}
                  >
                    Restart Lesson...
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT: Next Lesson button */}
            <div className="lesson-nav-col lesson-nav-col-next">
              {lessonNav.nextLesson ? (
                <a
                  href={lessonNav.nextLesson.route}
                  className="button button-secondary lesson-nav-btn lesson-nav-next"
                  data-testid="bottom-next-btn"
                  aria-label={`Next lesson: ${lessonNav.nextLesson.title}`}
                  title={`Next: ${lessonNav.nextLesson.title}`}
                >
                  <span className="nav-btn-text">Next Lesson</span>
                  <span aria-hidden="true" className="nav-arrow">&rarr;</span>
                </a>
              ) : (
                <a
                  href={`#/paths/${coursePath.id}`}
                  className="button button-secondary lesson-nav-btn lesson-nav-end"
                  data-testid="bottom-next-btn"
                  aria-label="Back to Course Syllabus"
                  title="Course section completed: Back to Course Syllabus"
                >
                  <span className="nav-btn-text">Back to Course</span>
                  <span aria-hidden="true" className="nav-arrow">&rarr;</span>
                </a>
              )}
            </div>
          </div>

          {/* Secondary Exit Navigation: Clean, un-crowded subtle links */}
          <div className="lesson-bottom-secondary-links">
            <a href={`#/paths/${coursePath.id}`} className="lesson-footer-link">
              &larr; {coursePath.shortTitle || coursePath.title} Syllabus
            </a>
            <span className="footer-link-divider" aria-hidden="true">&bull;</span>
            <a href="#/foundations" className="lesson-footer-link">
              Return to Foundations
            </a>
            <span className="footer-link-divider" aria-hidden="true">&bull;</span>
            <a href="#/subjects" className="lesson-footer-link">
              All Curriculum Topics &rarr;
            </a>
          </div>
        </nav>
      </article>

      {/* ===================================================================
          RIGHT COLUMN: On This Page (Table of Contents)
          =================================================================== */}
      <aside className="reader-sidebar reader-toc-sidebar" aria-label="Lesson outline navigation">
        <div className="sidebar-section">
          <div className="sidebar-title">IN THIS LESSON</div>
          <div className="course-nav-meta">LESSON OUTLINE</div>
          <ul className="lesson-tree" style={{ scrollTargetGroup: 'auto' } as React.CSSProperties}>
            {tocItems.map(item => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`lesson-step-link ${activeSection === item.id ? 'target-current active' : ''}`}
                  aria-current={activeSection === item.id ? 'true' : undefined}
                  onClick={(e) => handleSectionJump(item.id, e)}
                >
                  <span className="step-num">{item.num}.</span> {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Accessible Unmark Confirmation Dialog (M4 Task 02) */}
      {isUnmarkDialogOpen && (
        <div
          className="unmark-dialog-backdrop"
          onClick={handleCancelUnmark}
          data-testid="unmark-dialog-backdrop"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="unmark-dialog-title"
            aria-describedby="unmark-dialog-desc"
            className="unmark-confirm-dialog"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleDialogKeyDown}
            data-testid="unmark-dialog"
          >
            <h3 id="unmark-dialog-title" className="unmark-dialog-title">
              Unmark this lesson as studied?
            </h3>
            <p id="unmark-dialog-desc" className="unmark-dialog-message">
              This will remove the current completion checkmark. Your previous study count, visits, and practice attempts will be preserved.
            </p>
            {unmarkError && (
              <p className="unmark-dialog-error" role="alert">
                {unmarkError}
              </p>
            )}
            <div className="unmark-dialog-actions">
              <button
                type="button"
                ref={cancelBtnRef}
                className="button button-secondary unmark-cancel-btn"
                onClick={handleCancelUnmark}
                disabled={isUnmarking}
                data-testid="cancel-unmark-btn"
              >
                Cancel
              </button>
              <button
                type="button"
                ref={confirmBtnRef}
                className="button button-primary unmark-confirm-btn"
                onClick={handleConfirmUnmark}
                disabled={isUnmarking}
                data-testid="confirm-unmark-btn"
              >
                {isUnmarking ? 'Unmarking...' : 'Confirm Unmark'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Accessible Restart Lesson Confirmation Dialog (M4-A2 Task 01B) */}
      <RestartLessonDialog
        isOpen={isRestartDialogOpen}
        lessonTitle={displayTitle}
        lessonId={metadata.id}
        onCancel={() => {
          setIsRestartDialogOpen(false)
          restartLessonBtnRef.current?.focus()
        }}
        onConfirm={async () => {
          const repo = getProgressRepository()
          const result = await repo.restartLesson(metadata.id)
          if (result.success) {
            setIsCompleted(false)
            setLessonActivity((prev) =>
              prev
                ? {
                    ...prev,
                    learnerReportedCompleted: false,
                    learnerReportedCompletedAt: null,
                    completedSections: [],
                    resetCount: (prev.resetCount ?? 0) + 1,
                    lastResetAt: result.timestamp,
                  }
                : null,
            )
            setPracticeResetNonce((prev) => prev + 1)
            setIsRestartDialogOpen(false)

            // Return learner to the beginning of the lesson
            if (typeof window !== 'undefined') {
              window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
            }
            if (typeof document !== 'undefined') {
              if (document.documentElement) document.documentElement.scrollTop = 0
              if (document.body) document.body.scrollTop = 0
              const mainEl = document.getElementById('main-content')
              if (mainEl) mainEl.scrollTop = 0
              const heading = document.querySelector('h1.lesson-title') as HTMLElement | null
              if (heading) {
                heading.setAttribute('tabindex', '-1')
                heading.focus({ preventScroll: true })
              }
            }
          } else {
            throw new Error(result.error || 'Failed to restart lesson.')
          }
        }}
      />
      {/* Floating Jump Controls Cluster (Task 11.2 UI Tweak) */}
      {(showJumpToBottom || showJumpToTop) && (
        <aside
          className="lesson-floating-actions"
          role="toolbar"
          aria-label="Quick scroll navigation"
          data-testid="lesson-floating-actions"
        >
          {showJumpToBottom && (
            <button
              type="button"
              className="btn-floating-jump btn-jump-bottom"
              onClick={handleJumpToBottom}
              aria-label="Jump to end of lesson"
              title="Jump to end of lesson"
              data-testid="jump-to-bottom-btn"
            >
              <span aria-hidden="true" className="btn-jump-icon">&darr;</span>
            </button>
          )}
          {showJumpToTop && (
            <button
              type="button"
              className="btn-floating-jump btn-jump-top"
              onClick={handleJumpToTop}
              aria-label="Back to start of lesson"
              title="Back to start of lesson"
              data-testid="jump-to-top-btn"
            >
              <span aria-hidden="true" className="btn-jump-icon">&uarr;</span>
            </button>
          )}
        </aside>
      )}
    </div>
  )
}
