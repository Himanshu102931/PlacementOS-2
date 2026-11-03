import type { CurriculumLeafRecord } from '../../types/curriculum'

interface LeafOutcomeItemProps {
  leaf: CurriculumLeafRecord
  isMatched?: boolean
}

export function LeafOutcomeItem({ leaf, isMatched = false }: LeafOutcomeItemProps) {
  const isPublished = leaf.isPublished

  return (
    <li
      className={`leaf-outcome-item ${isPublished ? 'leaf-published' : 'leaf-planned'} ${
        isMatched ? 'leaf-matched' : ''
      }`}
      data-leaf-id={leaf.id}
    >
      {isPublished ? (
        <a
          href={leaf.lessonRoute || `#/lesson/${leaf.id}`}
          className="leaf-lesson-link"
          aria-label={`Open lesson: ${leaf.learningObjective}`}
        >
          <span className="leaf-lesson-icon" aria-hidden="true">📖</span>
          <span className="leaf-objective leaf-objective-published">{leaf.learningObjective}</span>
          <span className="leaf-lesson-chevron" aria-hidden="true">&rsaquo;</span>
        </a>
      ) : (
        <div className="leaf-planned-row">
          <span className="leaf-planned-bullet" aria-hidden="true">&bull;</span>
          <span className="leaf-objective leaf-objective-planned">{leaf.learningObjective}</span>
          <span className="leaf-planned-tag">(Planned)</span>
        </div>
      )}
    </li>
  )
}
