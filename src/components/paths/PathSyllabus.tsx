import { useState } from 'react'
import type { ResolvedLearningPath } from '../../data/curriculum/learningPaths'
import { ModuleAccordion } from '../curriculum/ModuleAccordion'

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

          {/* Recommended Prior Knowledge & Free Access Notice */}
          <div className="syllabus-prereq-box" role="note">
            <div className="syllabus-prereq-title">Prior Knowledge &amp; Universal Access</div>
            <p className="syllabus-prereq-text">
              <strong>Prior Knowledge:</strong> {path.recommendedPriorKnowledge}
            </p>
            <p className="syllabus-prereq-text">
              <strong>Access Policy:</strong> {path.prerequisitePolicy} Published lessons are clickable and open directly. Topics marked (Planned) represent approved curriculum outcomes currently scheduled for authoring.
            </p>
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
    </article>
  )
}
