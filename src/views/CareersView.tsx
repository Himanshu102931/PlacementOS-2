export function CareersView() {
  return (
    <article className="view careers-view">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <a href="#/">Welcome</a>
        <span aria-hidden="true">&rsaquo;</span>
        <span aria-current="page">Explore Career Paths</span>
      </nav>

      <div className="view-header">
        <span className="view-pill">Career Exploration (P04)</span>
        <h1 className="view-title">
          Explore Career Paths &amp; Roles
        </h1>
        <p className="view-lead">
          Career tracks in PlacementOS 2.0 provide focused specialization for entry-level engineering roles. Choosing a path is always <strong>optional</strong>, <strong>reversible</strong>, and never required before beginning your learning journey.
        </p>
      </div>

      {/* Honest Boundary Notice */}
      <div className="notice-banner" role="status">
        <div className="notice-badge" aria-hidden="true">Role Progression Status</div>
        <div>
          <p className="notice-text">
            <strong>No Mandatory Diagnostic or Lock-in:</strong> PlacementOS does not lock you into a single job track or calculate an opaque &ldquo;job readiness percentage.&rdquo; All 5 career paths below are currently in structured syllabus review status. Real capstone project rubrics will be authored in upcoming curriculum releases.
          </p>
        </div>
      </div>

      {/* 5 Career Paths Grid */}
      <section className="career-tracks-section" aria-labelledby="tracks-heading">
        <h2 id="tracks-heading" className="sequence-title">The Five Supported Career Specializations</h2>

        <div className="careers-grid">
          {/* Track 1: Frontend */}
          <div className="career-card">
            <div className="career-header">
              <span className="career-code">Specialization 01</span>
              <h3 className="career-title">Frontend Engineer</h3>
              <span className="status-tag">10 Modules &bull; Curriculum Outline</span>
            </div>
            <p className="career-desc">
              Build accessible, responsive, and resilient user interfaces using semantic HTML, modern CSS, JavaScript/TypeScript, component architecture, and comprehensive UI testing.
            </p>
            <div className="career-capstone">
              <strong>Target Capstone:</strong> Independently designed, keyboard-accessible, responsive web application with real API error handling and unit tests.
            </div>
          </div>

          {/* Track 2: Backend */}
          <div className="career-card">
            <div className="career-header">
              <span className="career-code">Specialization 02</span>
              <h3 className="career-title">Backend Engineer</h3>
              <span className="status-tag">10 Modules &bull; Curriculum Outline</span>
            </div>
            <p className="career-desc">
              Design and implement secure RESTful services, relational database schemas, SQL query optimization, authentication/authorization, input validation, and automated API tests.
            </p>
            <div className="career-capstone">
              <strong>Target Capstone:</strong> Production-ready backend API service with migration scripts, test suite, and documented threat model.
            </div>
          </div>

          {/* Track 3: Full-Stack */}
          <div className="career-card">
            <div className="career-header">
              <span className="career-code">Specialization 03</span>
              <h3 className="career-title">Full-Stack Engineer</h3>
              <span className="status-tag">4 Modules &bull; Curriculum Outline</span>
            </div>
            <p className="career-desc">
              Connect robust backend services to accessible frontend clients with shared validation contracts, end-to-end integration tests, and structured deployment pipelines.
            </p>
            <div className="career-capstone">
              <strong>Target Capstone:</strong> Complete, deployed web application demonstrating client/server security, database migrations, and end-to-end test coverage.
            </div>
          </div>

          {/* Track 4: Data Analyst */}
          <div className="career-card">
            <div className="career-header">
              <span className="career-code">Specialization 04</span>
              <h3 className="career-title">Data Analyst</h3>
              <span className="status-tag">10 Modules &bull; Curriculum Outline</span>
            </div>
            <p className="career-desc">
              Extract business insights from messy datasets using structured spreadsheets, SQL aggregations, grain analysis, descriptive statistics, and ethical visual storytelling.
            </p>
            <div className="career-capstone">
              <strong>Target Capstone:</strong> Reproducible business analysis project with SQL queries, data validation log, and structured stakeholder summary.
            </div>
          </div>

          {/* Track 5: Applied ML */}
          <div className="career-card">
            <div className="career-header">
              <span className="career-code">Specialization 05</span>
              <h3 className="career-title">Data Scientist / Applied ML</h3>
              <span className="status-tag">11 Modules &bull; Curriculum Outline</span>
            </div>
            <p className="career-desc">
              Formulate ML problems, prepare clean feature splits without data leakage, establish rigorous heuristic baselines, evaluate model trade-offs, and inspect prediction errors.
            </p>
            <div className="career-capstone">
              <strong>Target Capstone:</strong> Reproducible machine learning pipeline with leakage-safe cross-validation, baseline comparison, and failure mode analysis.
            </div>
          </div>
        </div>
      </section>

      <div className="view-actions">
        <a href="#/" className="button button-secondary">
          &larr; Return to Welcome
        </a>
        <a href="#/foundations" className="button button-primary">
          Start Foundations &rarr;
        </a>
      </div>
    </article>
  )
}
