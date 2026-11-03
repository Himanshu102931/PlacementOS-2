import type { ResolvedLearningPath } from '../../data/curriculum/learningPaths'

interface PathCardProps {
  path: ResolvedLearningPath
}

export function PathCard({ path }: PathCardProps) {
  const isFeatured = path.isRecommended

  return (
    <article
      className={`path-card ${isFeatured ? 'path-card-featured' : ''}`}
      data-path-id={path.id}
      aria-labelledby={`path-title-${path.id}`}
    >
      <div className="path-card-content">
        <header className="path-card-header">
          <span
            className={`path-badge ${isFeatured ? 'path-badge-featured' : ''}`}
          >
            {path.badge}
          </span>
          <h2 id={`path-title-${path.id}`} className="path-card-title">
            {path.title}
          </h2>
        </header>

        <p className="path-card-desc">{path.shortDescription}</p>

        <div className="path-card-meta" aria-label="Curriculum metrics">
          <span className="path-meta-item">
            <strong>{path.moduleCount}</strong> modules
          </span>
          <span className="path-meta-divider" aria-hidden="true">&bull;</span>
          <span className="path-meta-item">
            <strong>{path.leafCount}</strong> total topics
          </span>
          <span className="path-meta-divider" aria-hidden="true">&bull;</span>
          <span className={`path-meta-item ${path.publishedLeavesCount > 0 ? 'path-meta-published' : ''}`}>
            {path.publishedLeavesCount > 0 ? (
              <span>● {path.publishedLeavesCount} lesson available</span>
            ) : (
              <span>Syllabus in review</span>
            )}
          </span>
        </div>
      </div>

      <div className="path-card-actions">
        <a
          href={`#/paths/${path.id}`}
          className={`button ${isFeatured ? 'button-primary' : 'button-secondary'}`}
          aria-label={`Explore ${path.title} syllabus`}
        >
          Explore Syllabus &rarr;
        </a>
      </div>
    </article>
  )
}
