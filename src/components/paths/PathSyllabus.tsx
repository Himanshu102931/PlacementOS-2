import { useEffect, useMemo, useState } from 'react'
import type { ResolvedLearningPath } from '../../data/curriculum/learningPaths'
import { ModuleAccordion } from '../curriculum/ModuleAccordion'
import { ClearPathDialog } from '../dialogs/ClearPathDialog'
import { getProgressRepository } from '../../storage/progressRepository'
import type { LearnerProfile, LessonActivityRecord } from '../../storage/types'

interface PathSyllabusProps {
  path: ResolvedLearningPath
}

export function PathSyllabus({ path }: PathSyllabusProps) {
  // Course syllabus sections are expanded by default (The Odin Project pattern)
  const [expandedSectionIds, setExpandedSectionIds] = useState<Set<string>>(
    () => new Set(path.sections.map(s => s.id))
  )

  // In Task 04B: individual modules start collapsed by default
  const [expandedModuleIds, setExpandedModuleIds] = useState<Set<string>>(
    () => new Set()
  )

  // Real stored learner activity & profile
  const [lessonActivities, setLessonActivities] = useState<Record<string, LessonActivityRecord>>({})
  const [profile, setProfile] = useState<LearnerProfile | null>(null)
  const [isClearPathDialogOpen, setIsClearPathDialogOpen] = useState<boolean>(false)

  const refreshStoredActivities = async () => {
    try {
      const repo = getProgressRepository()
      const allActivities = await repo.getAllLessonActivities()
      const map: Record<string, LessonActivityRecord> = {}
      for (const act of allActivities) {
        map[act.lessonId] = act
        map[act.lessonId.toUpperCase()] = act
      }
      setLessonActivities(map)
    } catch {
      // Fallback
    }
  }

  useEffect(() => {
    let isCancelled = false
    const repo = getProgressRepository()

    async function loadStoredData() {
      try {
        const [allActivities, userProfile] = await Promise.all([
          repo.getAllLessonActivities(),
          repo.getProfile(),
        ])
        if (!isCancelled) {
          const map: Record<string, LessonActivityRecord> = {}
          for (const act of allActivities) {
            map[act.lessonId] = act
            map[act.lessonId.toUpperCase()] = act
          }
          setLessonActivities(map)
          setProfile(userProfile)
        }
      } catch {
        // Fallback
      }
    }

    loadStoredData()
    return () => {
      isCancelled = true
    }
  }, [path.id])

  const isSelectedPath = profile?.selectedPathId === path.id

  const handleSelectPath = async () => {
    try {
      const repo = getProgressRepository()
      const updated = await repo.updateSelectedPath(path.id)
      setProfile(updated)
    } catch {
      // Graceful fallback
    }
  }

  const handleConfirmClearPath = async () => {
    const repo = getProgressRepository()
    const res = await repo.restartPathway(path.id)
    if (res.success) {
      const updated = await repo.getProfile()
      setProfile(updated)
      setIsClearPathDialogOpen(false)
    } else {
      throw new Error(res.error || 'Failed to clear path selection.')
    }
  }

  const allPathLeaves = useMemo(() => path.sections.flatMap(s => s.leaves), [path])
  const publishedPathLeaves = useMemo(() => allPathLeaves.filter(l => l.isPublished), [allPathLeaves])
  const totalLeavesCount = path.leafCount
  const publishedLeavesCount = publishedPathLeaves.length
  const plannedLeavesCount = Math.max(0, totalLeavesCount - publishedLeavesCount)

  const completedPublishedCount = useMemo(() => {
    return publishedPathLeaves.filter(l => lessonActivities[l.id]?.learnerReportedCompleted).length
  }, [publishedPathLeaves, lessonActivities])
  const visitedPublishedCount = useMemo(() => {
    return publishedPathLeaves.filter(l => (lessonActivities[l.id]?.visitCount ?? 0) > 0).length
  }, [publishedPathLeaves, lessonActivities])

  const toggleSection = (sectionId: string) => {
    setExpandedSectionIds(prev => {
      const next = new Set(prev)
      if (next.has(sectionId)) {
        next.delete(sectionId)
      } else {
        next.add(sectionId)
      }
      return next
    })
  }

  const toggleModule = (moduleId: string) => {
    setExpandedModuleIds(prev => {
      const next = new Set(prev)
      if (next.has(moduleId)) {
        next.delete(moduleId)
      } else {
        next.add(moduleId)
      }
      return next
    })
  }

  const handleExpandAll = () => {
    setExpandedSectionIds(new Set(path.sections.map(s => s.id)))
    const allModuleIds = path.sections.flatMap(s => s.modules.map(m => m.id))
    setExpandedModuleIds(new Set(allModuleIds))
  }

  const handleCollapseAll = () => {
    setExpandedSectionIds(new Set())
    setExpandedModuleIds(new Set())
  }

  return (
    <article className="view syllabus-view" aria-labelledby="syllabus-main-title">
      {/* Breadcrumb Navigation */}
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <a href="#/">Home</a>
        <span aria-hidden="true">&rsaquo;</span>
        <a href="#/paths">Paths</a>
        <span aria-hidden="true">&rsaquo;</span>
        <span aria-current="page">{path.title}</span>
      </nav>

      {/* TOP-Inspired Centered Syllabus Container */}
      <div className="syllabus-container">
        {/* Header Overview Card */}
        <header className="syllabus-header-card">
          <div className="view-header">
            <span className={`view-pill ${path.isRecommended ? 'path-badge-featured' : ''}`}>
              {path.badge}
            </span>
            <h1 id="syllabus-main-title" className="view-title">
              {path.title}
            </h1>
            <p className="view-lead">
              {path.detailedDescription}
            </p>
          </div>

          {/* Path Selection Action Bar */}
          <div className="syllabus-path-selection-bar">
            {isSelectedPath ? (
              <div className="path-selected-group" role="status">
                <span className="path-selected-pill">
                  <span aria-hidden="true">★</span> Active Learning Path
                </span>
                <button
                  type="button"
                  className="button button-outline button-sm btn-clear-path"
                  onClick={() => setIsClearPathDialogOpen(true)}
                  aria-label="Remove as active path"
                  data-testid="clear-path-btn"
                >
                  Clear Path Selection
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="button button-secondary button-sm btn-select-path"
                onClick={handleSelectPath}
                aria-label={`Set ${path.title} as your active path`}
              >
                ★ Set as My Learning Path
              </button>
            )}
          </div>

          {/* Honest Course Restart Architecture Boundary Notice (M4-A2 Task 01B) */}
          <div className="notice-banner" role="note" style={{ marginTop: '0.75rem', marginBottom: '0.5rem' }} data-testid="course-restart-note">
            <div className="notice-badge" aria-hidden="true">Architecture Scope</div>
            <p className="notice-text">
              <strong>Course-Level Restart:</strong> In PlacementOS 2.0, autonomous course boundaries are not defined because foundational modules are shared across multiple career pathways. To reset study state safely without side effects on shared modules, use <strong>Clear Path Selection</strong> or restart individual modules below.
            </p>
          </div>

          {/* Honest Syllabus Progress Card */}
          <div className="syllabus-progress-card" role="region" aria-label="Course Progress">
            <div className="syllabus-progress-header">
              <span className="syllabus-progress-label">Syllabus Progress (Local Data)</span>
              <span className="syllabus-progress-count">
                {completedPublishedCount} of {publishedLeavesCount} published lesson{publishedLeavesCount === 1 ? '' : 's'} completed (self-reported)
              </span>
            </div>
            <p className="syllabus-progress-subtext">
              {visitedPublishedCount > 0
                ? `${visitedPublishedCount} of ${publishedLeavesCount} published lessons visited`
                : 'No lessons visited yet in this path'}{' '}
              &bull; {plannedLeavesCount} planned outlines &bull; {totalLeavesCount} total curriculum outcomes in track sequence
            </p>
          </div>

          {/* Recommended Prior Knowledge & Free Access Notice */}
          <div className="syllabus-prereq-box" role="note">
            <div className="syllabus-prereq-title">Prior Knowledge &amp; Universal Access</div>
            <p className="syllabus-prereq-text">
              <strong>Prior Knowledge:</strong> {path.recommendedPriorKnowledge}
            </p>
            <p className="syllabus-prereq-text">
              <strong>Access Policy:</strong> {path.prerequisitePolicy} Published lessons are clickable and open directly. Topics marked (Planned) represent approved curriculum outcomes currently scheduled for authoring.
            </p>
            {path.id !== 'cs-foundations' && (
              <p className="syllabus-prereq-text" style={{ marginTop: 'var(--space-2)', borderTop: '1px solid var(--border-subtle)', paddingTop: 'var(--space-2)' }}>
                <strong>Specialization Track Notice (Milestone 5 Planning):</strong> All {publishedLeavesCount} currently published lesson{publishedLeavesCount === 1 ? '' : 's'} in this track belong to the shared Computer Science Foundations core. Specialized career-track modules are scheduled for authoring in Milestone 5 (M5).
              </p>
            )}
          </div>

          {/* Controls & Quick Navigation Bar */}
          <div className="syllabus-controls-bar">
            <div className="syllabus-nav-links">
              <a href="#/paths" className="button button-outline button-sm">
                &larr; All Paths
              </a>
              <a href="#/subjects" className="button button-secondary button-sm">
                Browse All Topics
              </a>
            </div>

            <div className="syllabus-toggle-all">
              <button
                type="button"
                className="button button-secondary button-sm"
                onClick={handleExpandAll}
                aria-label="Expand all syllabus sections"
              >
                Expand All
              </button>
              <button
                type="button"
                className="button button-secondary button-sm"
                onClick={handleCollapseAll}
                aria-label="Collapse all syllabus sections"
              >
                Collapse All
              </button>
            </div>
          </div>
        </header>

        {/* Syllabus Sections */}
        <section className="syllabus-sections-list" aria-label="Course Sections">
          {path.sections.map((section) => {
            const isExpanded = expandedSectionIds.has(section.id)
            const panelId = `syllabus-panel-${section.id}`
            const headingId = `syllabus-heading-${section.id}`

            return (
              <div
                key={section.id}
                className="syllabus-section-card"
                data-expanded={isExpanded}
              >
                <button
                  type="button"
                  id={headingId}
                  className="syllabus-section-toggle"
                  onClick={() => toggleSection(section.id)}
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                >
                  <div className="section-toggle-main">
                    <h2 className="section-toggle-title">
                      {section.title}
                    </h2>
                    <p className="section-toggle-desc">{section.description}</p>
                    <div className="section-toggle-meta">
                      <span>{section.modules.length} modules</span>
                      <span aria-hidden="true">&bull;</span>
                      <span>{section.leaves.length} topics</span>
                      {section.publishedLeavesCount > 0 && (
                        <>
                          <span aria-hidden="true">&bull;</span>
                          <span className="path-meta-published">
                            ● {section.publishedLeavesCount} lesson available
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <span className="section-chevron" aria-hidden="true">
                    ▾
                  </span>
                </button>

                {isExpanded && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={headingId}
                    className="syllabus-section-panel"
                  >
                    <div className="syllabus-modules-group">
                      {section.modules.map((module) => {
                        const moduleLeaves = section.leaves.filter(
                          l => l.parentModuleId?.toUpperCase() === module.id.toUpperCase()
                        )

                        return (
                          <ModuleAccordion
                            key={module.id}
                            module={module}
                            leaves={moduleLeaves}
                            isExpanded={expandedModuleIds.has(module.id)}
                            onToggle={() => toggleModule(module.id)}
                            idPrefix={`syllabus-sec-${section.id}-mod`}
                            lessonActivities={lessonActivities}
                            onModuleRestarted={refreshStoredActivities}
                          />
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </section>
      </div>

      <ClearPathDialog
        isOpen={isClearPathDialogOpen}
        pathTitle={path.title}
        pathId={path.id}
        onCancel={() => setIsClearPathDialogOpen(false)}
        onConfirm={handleConfirmClearPath}
      />
    </article>
  )
}
