export function ProgressView() {
  return (
    <article className="view progress-view">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <a href="#/">Welcome</a>
        <span aria-hidden="true">&rsaquo;</span>
        <span aria-current="page">Progress</span>
      </nav>

      <div className="view-header">
        <span className="view-pill">Evidence Architecture (P11)</span>
        <h1 className="view-title">
          Learning Progress &amp; Evidence Tiers
        </h1>
        <p className="view-lead">
          PlacementOS 2.0 tracks your learning with honest provenance. We never inflate reading an article into &ldquo;mastery,&rdquo; nor do we fabricate progress scores.
        </p>
      </div>

      {/* Zero State Disclosure */}
      <div className="notice-banner" role="status">
        <div className="notice-badge" aria-hidden="true">Honest Storage State</div>
        <div>
          <p className="notice-text">
            <strong>No Fabricated Stats:</strong> You have not completed any verified exercises yet because instructional lessons are currently in authoring. Below is the architecture of how your genuine accomplishments will be recorded starting in upcoming interactive modules (Task 02).
          </p>
        </div>
      </div>

      <section className="evidence-tiers-section" aria-labelledby="tiers-heading">
        <h2 id="tiers-heading" className="sequence-title">The Four Non-Negotiable Evidence Tiers</h2>

        <div className="tiers-grid">
          <div className="tier-card">
            <div className="tier-header">
              <span className="tier-badge">Tier 1</span>
              <h3 className="tier-title">Read Cursor (Orientation)</h3>
            </div>
            <p className="tier-desc">
              Records that a learner has opened and read through a lesson. <strong>Reading is not evidence of competence</strong>, so this tier never contributes to placement or skill certification.
            </p>
          </div>

          <div className="tier-card">
            <div className="tier-header">
              <span className="tier-badge">Tier 2</span>
              <h3 className="tier-title">Self-Checked Practice</h3>
            </div>
            <p className="tier-desc">
              Guided self-assessments and reflections where you verify your own understanding against a model answer. Explicitly labeled as self-reported evidence.
            </p>
          </div>

          <div className="tier-card">
            <div className="tier-header">
              <span className="tier-badge">Tier 3</span>
              <h3 className="tier-title">Assisted Practice (With Hints)</h3>
            </div>
            <p className="tier-desc">
              Interactive exercises where hints or solution reveals were accessed. When this feature is active, the exact degree of assistance will be permanently logged in the evidence event ledger.
            </p>
          </div>

          <div className="tier-card">
            <div className="tier-header">
              <span className="tier-badge">Tier 4</span>
              <h3 className="tier-title">Observed Independent Transfer</h3>
            </div>
            <p className="tier-desc">
              Novel, unseen coding and engineering challenges solved independently without viewing hints or reveal steps. The gold standard for competency claims.
            </p>
          </div>
        </div>
      </section>

      <div className="view-actions">
        <a href="#/" className="button button-secondary">
          &larr; Return to Welcome
        </a>
      </div>
    </article>
  )
}
