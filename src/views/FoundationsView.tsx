export function FoundationsView() {
  return (
    <article className="view foundations-view">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <a href="#/">Welcome</a>
        <span aria-hidden="true">&rsaquo;</span>
        <span aria-current="page">Foundations</span>
      </nav>

      <div className="view-header">
        <span className="view-pill">Starting Pathway</span>
        <h1 className="view-title">
          Computer Science Foundations
        </h1>
        <p className="view-lead">
          The goal-free starting point for learning computer science. Build fundamental computational literacy, learn to use real development tools, and understand programming logic without being forced to choose a career track upfront.
        </p>
      </div>

      {/* Featured First Lesson Hero Card */}
      <section className="featured-lesson-card" aria-labelledby="featured-lesson-heading">
        <div className="featured-lesson-meta">
          <span className="featured-badge">FIRST PRODUCTION LESSON READY</span>
          <span className="featured-time-est">12–15 min (Estimated)</span>
        </div>
        <div className="featured-lesson-body">
          <span className="featured-id-tag">First Interactive Lesson &bull; File &amp; Device Literacy</span>
          <h2 id="featured-lesson-heading" className="featured-title">
            Files, Folders, and Project Organization
          </h2>
          <p className="featured-desc">
            Learn why software projects require dedicated root folders, discover the critical difference between absolute system paths and portable relative paths, and practice navigating folder trees through hands-on guided checks and independent analysis.
          </p>
          <div className="featured-actions">
            <a href="#/lesson/CM-001-L01" className="button button-primary featured-btn">
              Start First Lesson &rarr;
            </a>
            <span className="featured-prereq-note">Zero prior knowledge required &bull; Free &bull; Non-AI instruction</span>
          </div>
        </div>
      </section>

      {/* Honest Availability Notice */}
      <div className="notice-banner" role="status">
        <div className="notice-badge" aria-hidden="true">Free &amp; Open Access</div>
        <div>
          <p className="notice-text">
            <strong>Curriculum Delivery Status:</strong> Lesson CM-001-L01 above is the first fully authored lesson in the curriculum. The remaining 126 curriculum modules and 426 leaf units in the register currently represent planned outlines as new topics are progressively authored. Any published lesson can be opened at any time with zero prerequisites or required diagnostics.
          </p>
        </div>
      </div>

      {/* Foundations Progression Sequence */}
      <section className="foundations-sequence" aria-labelledby="sequence-heading">
        <h2 id="sequence-heading" className="sequence-title">Planned Foundations Progression</h2>

        <div className="sequence-grid">
          <div className="sequence-step step-has-active">
            <div className="step-number" aria-hidden="true">F0</div>
            <div className="step-content">
              <h3 className="step-title">Digital Beginner &amp; Environment Literacy</h3>
              <p className="step-desc">
                Files, folders, terminal navigation, text editors, safe installations, and understanding browser developer tools.
              </p>
              <div className="step-status">
                <span className="status-tag status-tag-active">1 Lesson Available</span>
                <span className="module-count">Foundations: 4 Modules</span>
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
                <span className="module-count">Problem Solving: 4 Modules</span>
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
                <span className="module-count">Programming: 13 Modules</span>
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
                <span className="module-count">Engineering: 5 Modules</span>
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
