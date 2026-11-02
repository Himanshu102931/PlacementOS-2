export function FoundationsView() {
  return (
    <article className="view foundations-view">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <a href="#/">Welcome</a>
        <span aria-hidden="true">&rsaquo;</span>
        <span aria-current="page">Foundations</span>
      </nav>

      <div className="view-header">
        <span className="view-pill">Starting Pathway (P01)</span>
        <h1 className="view-title">
          Computer Science Foundations
        </h1>
        <p className="view-lead">
          The goal-free starting point for learning computer science. Build fundamental computational literacy, learn to use real development tools, and understand programming logic without being forced to choose a career track upfront.
        </p>
      </div>

      {/* Honest Availability Notice */}
      <div className="notice-banner" role="status">
        <div className="notice-badge" aria-hidden="true">Status: Planning Outline</div>
        <div>
          <p className="notice-text">
            <strong>Upcoming Content:</strong> Foundations modules are currently structured as planning outlines in the curriculum register. The first interactive lesson reader (covering environment setup and computational thinking) is scheduled for implementation in upcoming release modules (Task 02).
          </p>
        </div>
      </div>

      {/* Foundations Progression Sequence */}
      <section className="foundations-sequence" aria-labelledby="sequence-heading">
        <h2 id="sequence-heading" className="sequence-title">Planned Foundations Progression</h2>

        <div className="sequence-grid">
          <div className="sequence-step">
            <div className="step-number" aria-hidden="true">F0</div>
            <div className="step-content">
              <h3 className="step-title">Digital Beginner &amp; Environment Literacy</h3>
              <p className="step-desc">
                Files, folders, terminal navigation, text editors, safe installations, and understanding browser developer tools.
              </p>
              <div className="step-status">
                <span className="status-tag">Outline Only</span>
                <span className="module-count">Modules: CM-001 &ndash; CM-004</span>
              </div>
            </div>
          </div>

          <div className="sequence-step">
            <div className="step-number" aria-hidden="true">F1</div>
            <div className="step-content">
              <h3 className="step-title">Computational Thinking &amp; Problem Solving</h3>
              <p className="step-desc">
                State transitions, step-by-step tracing, conditionals, problem decomposition, and systematic debugging habits.
              </p>
              <div className="step-status">
                <span className="status-tag">Outline Only</span>
                <span className="module-count">Modules: CM-005 &ndash; CM-008</span>
              </div>
            </div>
          </div>

          <div className="sequence-step">
            <div className="step-number" aria-hidden="true">F2</div>
            <div className="step-content">
              <h3 className="step-title">Programming Language &amp; Execution</h3>
              <p className="step-desc">
                Variables, data types, control flow, functions, testing, and debugging. Language-transferable concepts taught thoroughly.
              </p>
              <div className="step-status">
                <span className="status-tag">Outline Only</span>
                <span className="module-count">Modules: CM-017 &ndash; CM-029</span>
              </div>
            </div>
          </div>

          <div className="sequence-step">
            <div className="step-number" aria-hidden="true">F3</div>
            <div className="step-content">
              <h3 className="step-title">Engineering Habits &amp; Version Control</h3>
              <p className="step-desc">
                Version control with Git, automated testing principles, issue diagnosis, and safe documentation practices.
              </p>
              <div className="step-status">
                <span className="status-tag">Outline Only</span>
                <span className="module-count">Modules: CM-034 &ndash; CM-038</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="view-actions">
        <a href="#/" className="button button-secondary">
          &larr; Return to Welcome
        </a>
        <a href="#/subjects" className="button button-primary">
          Browse Full Curriculum Catalog &rarr;
        </a>
      </div>
    </article>
  )
}
