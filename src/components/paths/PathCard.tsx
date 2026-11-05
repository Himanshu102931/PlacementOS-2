import type { ResolvedLearningPath } from '../../data/curriculum/learningPaths'

interface PathCardProps {
  path: ResolvedLearningPath
  isActivePath?: boolean
}

export function PathCard({ path, isActivePath = false }: PathCardProps) {
  const isFeatured = path.isRecommended

  return (
    <article
      className={`path-card ${isFeatured ? 'path-card-featured' : ''} ${
        isActivePath ? 'path-card-active' : ''
      }`}
      data-path-id={path.id}
      aria-labelledby={`path-title-${path.id}`}
    >
      <div className="path-card-content">
        <header className="path-card-header">
          <div className="path-badge-group">
            <span
              className={`path-badge ${isFeatured ? 'path-badge-featured' : ''}`}
            >
              {path.badge}
            </span>
            {isActivePath && (
              <span className="path-badge path-badge-active" role="status">
                ★ Active Path
              </span>
            )}
          </div>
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
              path.id === 'cs-foundations' ? (
                <span>● {path.publishedLeavesCount} lessons available</span>
              ) : (
                <span>● {path.publishedLeavesCount} core foundations available (Specialization planned for M5)</span>
              )
            ) : (
              <span>Syllabus in review (Planned for M5)</span>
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
