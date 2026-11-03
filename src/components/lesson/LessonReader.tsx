import { useEffect, useMemo, useRef, useState } from 'react'
import type { LessonDefinition } from '../../types/lesson'
import { getPathForLesson } from '../../data/curriculum/learningPaths'
import { CourseNavSidebar } from './CourseNavSidebar'
import { IndependentPracticeCard } from './IndependentPracticeCard'
import { LessonCheck } from './LessonCheck'
import { ProjectStructureDiagram } from './ProjectStructureDiagram'
import {
  getProgressRepository,
  type AttemptEventRecord,
  type LessonActivityRecord,
} from '../../storage'
import './lesson-reader.css'

interface LessonReaderProps {
  lesson: LessonDefinition
  preferredPathId?: string
}

const TOC_ITEMS = [
  { id: 'sec-overview', label: 'Lesson Overview', num: '01' },
  { id: 'sec-why', label: 'Why It Matters', num: '02' },
  { id: 'sec-before', label: 'Before You Begin', num: '03' },
  { id: 'sec-teach', label: 'Core Concepts', num: '04' },
  { id: 'sec-diagram', label: 'Directory Diagram', num: '05' },
  { id: 'sec-example', label: 'Worked Path Trace', num: '06' },
  { id: 'sec-misconceptions', label: 'Common Pitfalls', num: '07' },
  { id: 'sec-check', label: 'Knowledge Check', num: '08' },
  { id: 'sec-practice', label: 'Assignment', num: '09' },
  { id: 'sec-recap', label: 'Summary & Next', num: '10' },
  { id: 'sec-resources', label: 'Additional Resources', num: '11' },
]

export function LessonReader({ lesson, preferredPathId }: LessonReaderProps) {
  const {
    metadata,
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

  // Determine relevant course/path syllabus context
  const coursePath = useMemo(() => {
    return getPathForLesson(metadata.id, preferredPathId)
  }, [metadata.id, preferredPathId])

  // Active section tracking for On This Page / Table of Contents
  const [activeSection, setActiveSection] = useState<string>('sec-overview')

  // Mobile / tablet collapsible drawer states
  const [mobileCourseNavOpen, setMobileCourseNavOpen] = useState(false)
  const [mobileTocOpen, setMobileTocOpen] = useState(false)
  const courseBtnRef = useRef<HTMLButtonElement>(null)
  const tocBtnRef = useRef<HTMLButtonElement>(null)

  // Local progress persistence state (M3 Task 02)
  const [savedAttempts, setSavedAttempts] = useState<AttemptEventRecord[]>([])
  const [lessonActivity, setLessonActivity] = useState<LessonActivityRecord | null>(null)
  const [allActivitiesMap, setAllActivitiesMap] = useState<Record<string, LessonActivityRecord>>({})
  const [isStorageDurable, setIsStorageDurable] = useState<boolean>(() => getProgressRepository().isStorageAvailable())
  const [isCompleted, setIsCompleted] = useState<boolean>(false)
  const visitRecordedRef = useRef<string | null>(null)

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
    const nextState = !isCompleted
    setIsCompleted(nextState)
    try {
      const repo = getProgressRepository()
      const updated = await repo.setLearnerReportedCompletion(metadata.id, nextState)
      setLessonActivity(updated)
      setAllActivitiesMap((prev) => ({
        ...prev,
        [metadata.id]: updated,
        [metadata.id.toUpperCase()]: updated,
      }))
    } catch {
      // Revert on error
      setIsCompleted(!nextState)
    }
  }

  // Track active section as learner scrolls
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return
    }

    const sectionIds = TOC_ITEMS.map(item => item.id)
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
  }, [])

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
            className={`button button-secondary button-sm btn-course-only ${
              mobileCourseNavOpen ? 'button-active' : ''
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
            className={`button button-secondary button-sm btn-toc-only ${
              mobileTocOpen ? 'button-active' : ''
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
              {TOC_ITEMS.map(item => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`lesson-step-link ${
                      activeSection === item.id ? 'target-current active' : ''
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
            <span aria-current="page">Files, Folders, and Project Organization</span>
          </nav>

          <div className="lesson-category-tag">
            <span>{metadata.family} Foundations</span>
            <span className="meta-sep" aria-hidden="true">&bull;</span>
            <span>{metadata.level}</span>
            <span className="meta-sep" aria-hidden="true">&bull;</span>
            <span>⏱ {metadata.estimatedMinutesLabel}</span>
          </div>

          <h1 className="lesson-title">Files, Folders, and Project Organization</h1>

          <blockquote className="lesson-epigraph">
            &ldquo;A place for everything, and everything in its place.&rdquo;
            <cite className="epigraph-citation">&mdash; Traditional Engineering Maxim</cite>
          </blockquote>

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
            <li>Explain why software projects require a dedicated, isolated root folder.</li>
            <li>Differentiate between absolute operating system paths and portable relative paths.</li>
            <li>Use <code>.</code> (current directory) and <code>..</code> (parent directory) to navigate folder hierarchies.</li>
            <li>Structure multi-file projects so stylesheets, scripts, and assets reference each other reliably.</li>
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
            <div className="prereq-status-box">
              <span className="status-indicator">●</span>
              <span className="prereq-text">Entry Point: 0 Prerequisites</span>
            </div>
            <p className="prereq-subtext">Zero prior computing knowledge required</p>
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
            </section>
          ))}
        </div>

        {/* Section 4: Structural Directory Diagram */}
        <section
          id="sec-diagram"
          className="lesson-section diagram-wrapper-section"
          aria-labelledby="diagram-heading"
          tabIndex={-1}
        >
          <h2 id="diagram-heading" className="section-title">Project Structure Schematic</h2>
          <ProjectStructureDiagram diagram={diagram} />
        </section>

        {/* Section 5: Worked Example */}
        <section
          id="sec-example"
          className="lesson-section worked-example-section"
          aria-labelledby="example-heading"
          tabIndex={-1}
        >
          <h2 id="example-heading" className="section-title">{workedExample.title}</h2>
          <p className="example-context">{workedExample.context}</p>
          <pre className="example-tree-box" aria-label="Worked directory structure">
            <code>{workedExample.scenario}</code>
          </pre>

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
            savedAttempts={savedAttempts}
            onAttemptSaved={handleAttemptSaved}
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
            savedAttempts={savedAttempts}
            onAttemptSaved={handleAttemptSaved}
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

          {/* Explicit Learner-Reported Completion Control (M3 Task 02) */}
          <div className="learner-completion-box" data-testid="learner-completion-box">
            <div className="completion-toggle-row">
              <button
                type="button"
                className={`button ${isCompleted ? 'button-completed' : 'button-secondary'} completion-toggle-btn`}
                onClick={handleToggleCompletion}
                aria-pressed={isCompleted}
                data-testid="completion-toggle-btn"
              >
                <span className="completion-btn-icon" aria-hidden="true">{isCompleted ? '✓' : '○'}</span>
                <span>{isCompleted ? 'Completed (Self-Reported)' : 'Mark Lesson Completed'}</span>
              </button>
              {lessonActivity && lessonActivity.visitCount > 0 && (
                <span className="lesson-visit-meta" data-testid="lesson-visit-count">
                  Study visits: {lessonActivity.visitCount}
                </span>
              )}
            </div>
            <p className="completion-disclaimer">
              Self-reported study record. Check off lessons to track your personal reading journey. This does not award verified competency or placement certification.
            </p>
          </div>

          <div className="next-lesson-preview">
            <span className="next-label">Next Canonical Curriculum Topic:</span>
            <div className="next-card">
              <span className="next-id">{recap.nextSuggestedOutcome.id}</span>
              <span className="next-title">{recap.nextSuggestedOutcome.title}</span>
              <span className="status-tag">Upcoming in Authoring</span>
            </div>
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
            These authoritative references provide further documentation and standards for file systems and path resolution:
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

        {/* View Exit & Navigation Actions */}
        <div className="view-actions lesson-view-actions">
          <a href={`#/paths/${coursePath.id}`} className="button button-secondary">
            &larr; Back to Course Syllabus
          </a>
          <a href="#/foundations" className="button button-secondary">
            &larr; Return to Foundations
          </a>
          <a href="#/subjects" className="button button-primary">
            Browse All Curriculum Outlines &rarr;
          </a>
        </div>
      </article>

      {/* ===================================================================
          RIGHT COLUMN: On This Page (Table of Contents)
          =================================================================== */}
      <aside className="reader-sidebar reader-toc-sidebar" aria-label="Lesson outline navigation">
        <div className="sidebar-section">
          <div className="sidebar-title">IN THIS LESSON</div>
          <div className="course-nav-meta">LESSON OUTLINE</div>
          <ul className="lesson-tree" style={{ scrollTargetGroup: 'auto' } as React.CSSProperties}>
            {TOC_ITEMS.map(item => (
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
    </div>
  )
}
