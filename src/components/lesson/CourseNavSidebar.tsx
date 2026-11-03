import { useMemo, useState } from 'react'
import type { ResolvedLearningPath } from '../../data/curriculum/learningPaths'
import { ModuleAccordion } from '../curriculum/ModuleAccordion'
import type { LessonActivityRecord } from '../../storage/types'

export interface CourseNavSidebarProps {
  coursePath: ResolvedLearningPath
  currentLessonId: string
  className?: string
  lessonActivities?: Record<string, LessonActivityRecord>
}

export function CourseNavSidebar({
  coursePath,
  currentLessonId,
  className = '',
  lessonActivities,
}: CourseNavSidebarProps) {
  // Find initial parent section and module containing the current lesson
  const parentSection = useMemo(() => {
    return coursePath.sections.find(s =>
      s.leaves.some(l => l.id.toUpperCase() === currentLessonId.toUpperCase())
    )
  }, [coursePath, currentLessonId])

  const parentModule = useMemo(() => {
    if (!parentSection) return undefined
    return parentSection.modules.find(m => {
      const leaves = parentSection.leaves.filter(
        l => l.parentModuleId?.toUpperCase() === m.id.toUpperCase()
      )
      return leaves.some(l => l.id.toUpperCase() === currentLessonId.toUpperCase())
    })
  }, [parentSection, currentLessonId])

  // Automatically reveal the current lesson's parent section and module on initial navigation
  const [expandedSectionIds, setExpandedSectionIds] = useState<Set<string>>(() => {
    const initial = new Set<string>()
    if (parentSection) {
      initial.add(parentSection.id)
    } else if (coursePath.sections.length > 0) {
      initial.add(coursePath.sections[0].id)
    }
    return initial
  })

  // Other modules remain collapsed until opened
  const [expandedModuleIds, setExpandedModuleIds] = useState<Set<string>>(() => {
    const initial = new Set<string>()
    if (parentModule) {
      initial.add(parentModule.id)
    }
    return initial
  })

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

  return (
    <aside
      className={`reader-course-nav ${className}`}
      aria-label="Course syllabus navigation"
    >
      <div className="course-nav-header">
        <a
          href={`#/paths/${coursePath.id}`}
          className="course-nav-back-link"
        >
          &larr; Back to Course
        </a>
        <h2 className="course-nav-title">{coursePath.title}</h2>
        <div className="course-nav-meta">
          <span>{coursePath.sections.length} Sections</span>
          <span aria-hidden="true">&bull;</span>
          <span>{coursePath.moduleCount} Modules</span>
        </div>
      </div>

      <div className="course-nav-sections-list">
        {coursePath.sections.map((section, secIdx) => {
          const isSectionExpanded = expandedSectionIds.has(section.id)
          const sectionToggleId = `course-nav-sec-btn-${section.id}`
          const sectionPanelId = `course-nav-sec-panel-${section.id}`

          return (
            <div key={section.id} className="course-nav-section-item">
              <button
                type="button"
                id={sectionToggleId}
                className="course-nav-section-btn"
                aria-expanded={isSectionExpanded}
                aria-controls={sectionPanelId}
                onClick={() => toggleSection(section.id)}
              >
                <span className="course-nav-section-num">Part {secIdx + 1}</span>
                <span className="course-nav-section-title">{section.title}</span>
                <span className="course-nav-section-chevron" aria-hidden="true">
                  {isSectionExpanded ? '▾' : '▸'}
                </span>
              </button>

              {isSectionExpanded && (
                <div
                  id={sectionPanelId}
                  role="region"
                  aria-labelledby={sectionToggleId}
                  className="course-nav-section-panel"
                >
                  <div className="course-nav-modules-group">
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
                          idPrefix={`course-nav-m-${module.id}`}
                          currentLessonId={currentLessonId}
                          lessonActivities={lessonActivities}
                        />
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </aside>
  )
}
