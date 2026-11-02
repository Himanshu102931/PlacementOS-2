interface NotFoundViewProps {
  attemptedHash: string
}

export function NotFoundView({ attemptedHash }: NotFoundViewProps) {
  return (
    <article className="view not-found-view" role="region" aria-labelledby="not-found-heading">
      <div className="not-found-card">
        <span className="not-found-pill">HTTP 404 &bull; Navigation Error</span>
        <h1 id="not-found-heading" className="not-found-title">
          Destination Not Found
        </h1>
        <p className="not-found-lead">
          The requested path <code>{attemptedHash || 'unknown'}</code> does not exist or has moved.
        </p>
        <p className="not-found-text">
          PlacementOS 2.0 does not silently redirect or fail invisibly. You can safely return to the welcome screen or select one of the primary pathways below.
        </p>
        <div className="not-found-actions">
          <a href="#/" className="button button-primary">
            &larr; Return to Welcome Screen
          </a>
          <a href="#/foundations" className="button button-secondary">
            Go to Foundations
          </a>
          <a href="#/subjects" className="button button-secondary">
            Browse Subjects Catalog
          </a>
        </div>
      </div>
    </article>
  )
}
