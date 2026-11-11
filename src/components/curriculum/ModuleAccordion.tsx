import { useState } from 'react'
import type { CurriculumLeafRecord } from '../../types/curriculum'
import type { LessonActivityRecord } from '../../storage/types'
import { getProgressRepository } from '../../storage/progressRepository'
import { RestartModuleDialog } from '../dialogs/RestartModuleDialog'
import './module-accordion.css'

export interface ModuleAccordionProps {
  module: {
    id: string
    title: string
    leaves?: CurriculumLeafRecord[]
  }
  leaves?: CurriculumLeafRecord[]
  isExpanded: boolean
  onToggle: () => void
  idPrefix?: string
  matchedLeafIds?: Set<string>
  currentLessonId?: string
  lessonActivities?: Record<string, LessonActivityRecord>
  onModuleRestarted?: (moduleId: string) => void
}

export function ModuleAccordion({
  module,
  leaves,
  isExpanded,
  onToggle,
  idPrefix = 'module',
  matchedLeafIds,
  currentLessonId,
  lessonActivities,
  onModuleRestarted,
}: ModuleAccordionProps) {
  const [isRestartDialogOpen, setIsRestartDialogOpen] = useState(false)
  const resolvedLeaves = leaves ?? module.leaves ?? []
  const cleanId = module.id.replace(/[^a-zA-Z0-9_-]/g, '_')
  const buttonId = `${idPrefix}-btn-${cleanId}`
  const panelId = `${idPrefix}-panel-${cleanId}`

  return (
    <div
      className={`module-accordion ${isExpanded ? 'module-accordion-expanded' : ''}`}
      data-module-id={module.id}
    >
      <h3 className="module-accordion-heading">
        <button
          type="button"
          id={buttonId}
          className="module-accordion-toggle"
          aria-expanded={isExpanded}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <span className="module-accordion-title">{module.title}</span>
          <span className="module-accordion-chevron" aria-hidden="true">
            ▾
          </span>
        </button>
      </h3>

      {isExpanded && (
        <div
          id={panelId}
          role="region"
          aria-labelledby={buttonId}
          className="module-accordion-panel"
        >
          <ul className="module-accordion-lessons">
            {resolvedLeaves.map((leaf) => {
              const isPublished = leaf.isPublished
              const isMatched = matchedLeafIds?.has(leaf.id) ?? false
              const isCurrentLesson =
                Boolean(currentLessonId) &&
                leaf.id.toUpperCase() === currentLessonId?.toUpperCase()
              const displayTitle =
                isPublished && leaf.id.toUpperCase() === 'CM-001-L01'
                  ? 'Files, Folders, and Project Organization'
                  : leaf.learningObjective

              const activity =
                lessonActivities?.[leaf.id] ||
                lessonActivities?.[leaf.id.toUpperCase()] ||
                lessonActivities?.[leaf.id.toLowerCase()]
              const isLearnerCompleted = activity?.learnerReportedCompleted ?? false

              // Determine border state according to exact owner rules:
              // - Completed: leaf-completed (GREEN border, takes precedence even if current)
              // - Current incomplete: leaf-current-incomplete (BLUE border)
              // - Otherwise: leaf-neutral (neutral border)
              let borderStateClass = 'leaf-neutral'
              if (isPublished) {
                if (isLearnerCompleted) {
                  borderStateClass = 'leaf-completed'
                } else if (isCurrentLesson) {
                  borderStateClass = 'leaf-current-incomplete'
                }
              }

              return (
                <li
                  key={leaf.id}
                  className={`module-leaf-row ${
                    isPublished ? 'module-leaf-published' : 'module-leaf-planned'
                  } ${borderStateClass} ${isMatched ? 'module-leaf-matched' : ''} ${
                    isCurrentLesson ? 'module-leaf-current' : ''
                  }`}
                  data-leaf-id={leaf.id}
                >
                  {isPublished ? (
                    <a
                      href={leaf.lessonRoute || `#/lesson/${leaf.id}`}
                      className={`module-lesson-link ${
                        isCurrentLesson ? 'module-lesson-link-current' : ''
                      }`}
                      aria-current={isCurrentLesson ? 'page' : undefined}
                    >
                      <span className="module-lesson-icon" aria-hidden="true">
                        📖
                      </span>
                      <span className="module-lesson-title">
                        {displayTitle}
                        {isLearnerCompleted && (
                          <span className="visually-hidden"> (Completed)</span>
                        )}
                        {isCurrentLesson && (
                          <span className="visually-hidden"> (Current lesson)</span>
                        )}
                      </span>
                      {isLearnerCompleted && (
                        <span
                          className="module-leaf-completion-icon"
                          aria-hidden="true"
                          title="Completed (Self-Reported)"
                        >
                          ✓
                        </span>
                      )}
                    </a>
                  ) : (
                    <div className="module-planned-row">
                      <span className="module-planned-bullet" aria-hidden="true">
                        •
                      </span>
                      <span className="module-planned-title">{displayTitle}</span>
                      <span className="module-planned-tag" aria-label="Planned topic">
                        (Planned)
                      </span>
                    </div>
                  )}
                </li>
              )
            })}
          </ul>

          {resolvedLeaves.some((l) => l.isPublished) && (
            <div className="module-accordion-footer">
              <button
                type="button"
                className="module-restart-btn"
                onClick={() => setIsRestartDialogOpen(true)}
                data-testid={`restart-module-btn-${module.id}`}
                aria-label={`Restart module ${module.id}`}
              >
                Restart Module ({module.id})...
              </button>
            </div>
          )}

          <RestartModuleDialog
            isOpen={isRestartDialogOpen}
            moduleId={module.id}
            moduleTitle={module.title}
            leaves={resolvedLeaves}
            onCancel={() => setIsRestartDialogOpen(false)}
            onConfirm={async () => {
              const repo = getProgressRepository()
              const res = await repo.restartModule(module.id)
              if (res.success) {
                setIsRestartDialogOpen(false)
                onModuleRestarted?.(module.id)
              } else {
                throw new Error(res.error || 'Failed to restart module.')
              }
            }}
          />
        </div>
      )}
    </div>
  )
}
