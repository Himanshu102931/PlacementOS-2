export function SubjectsView() {
  return (
    <article className="view subjects-view">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <a href="#/">Welcome</a>
        <span aria-hidden="true">&rsaquo;</span>
        <span aria-current="page">Browse Subjects</span>
      </nav>

      <div className="view-header">
        <span className="view-pill">Curriculum Register (P03)</span>
        <h1 className="view-title">
          Curriculum Catalog &amp; Knowledge Register
        </h1>
        <p className="view-lead">
          PlacementOS 2.0 organizes computer science learning into 127 curriculum modules across five major divisions. Every module has defined outcomes, but lessons are published only after thorough editorial and domain review.
        </p>
      </div>

      {/* Editorial Transparency Notice */}
      <div className="notice-banner" role="status">
        <div className="notice-badge" aria-hidden="true">Editorial Lifecycle Status</div>
        <div>
          <p className="notice-text">
            <strong>Register vs. Lessons:</strong> All 127 modules listed below currently hold <code>OUTLINE ONLY</code> status. PlacementOS does not fabricate lesson text or mark unfinished content as available. The first production lesson reader will launch in upcoming release modules (Task 02).
          </p>
        </div>
      </div>

      {/* Curriculum Categories */}
      <section className="catalog-sections" aria-labelledby="catalog-heading">
        <h2 id="catalog-heading" className="visually-hidden">Curriculum Categories</h2>

        <div className="catalog-grid">
          {/* Group 1: Foundations */}
          <div className="catalog-group-card">
            <div className="catalog-group-header">
              <span className="group-code">CM-001 &ndash; CM-038</span>
              <h3 className="group-title">Foundations &amp; Programming</h3>
              <span className="status-pill status-outline">38 Modules &bull; Outline</span>
            </div>
            <p className="group-desc">
              Digital fluency, computational thinking, mathematical foundations for CS, and first programming fundamentals (Python &amp; JavaScript).
            </p>
            <ul className="module-topics-list">
              <li>CM-001 &ndash; 004: Digital Beginner, File Systems, Terminal, Editors</li>
              <li>CM-005 &ndash; 008: Computational Logic, Flow Control, Tracing</li>
              <li>CM-009 &ndash; 016: Quantitative Foundations, Discrete Math, Logic</li>
              <li>CM-017 &ndash; 029: Core Programming Syntax, Functions, Testing</li>
              <li>CM-034 &ndash; 038: Git Version Control, Bug Reproduction</li>
            </ul>
          </div>

          {/* Group 2: Computer Systems */}
          <div className="catalog-group-card">
            <div className="catalog-group-header">
              <span className="group-code">CM-039 &ndash; CM-055</span>
              <h3 className="group-title">Core Computer Science</h3>
              <span className="status-pill status-outline">17 Modules &bull; Outline</span>
            </div>
            <p className="group-desc">
              Essential systems fundamentals required for software engineering competence and technical placement interviews.
            </p>
            <ul className="module-topics-list">
              <li>CM-039 &ndash; 043: Operating Systems (Processes, Threads, Memory, I/O)</li>
              <li>CM-044 &ndash; 047: Computer Networks (TCP/IP, HTTP, DNS, Sockets)</li>
              <li>CM-048 &ndash; 051: Database Systems (Relational Model, SQL, ACID)</li>
              <li>CM-052 &ndash; 055: Object-Oriented Design &amp; Architecture</li>
            </ul>
          </div>

          {/* Group 3: DSA */}
          <div className="catalog-group-card">
            <div className="catalog-group-header">
              <span className="group-code">CM-056 &ndash; CM-069</span>
              <h3 className="group-title">Data Structures &amp; Algorithms</h3>
              <span className="status-pill status-outline">14 Modules &bull; Outline</span>
            </div>
            <p className="group-desc">
              Algorithmic problem-solving with time and space complexity proofs, practical data structures, and systematic pattern recognition.
            </p>
            <ul className="module-topics-list">
              <li>CM-056 &ndash; 058: Big-O Complexity, Arrays, Strings</li>
              <li>CM-059 &ndash; 062: Hash Tables, Stacks, Queues, Linked Lists</li>
              <li>CM-063 &ndash; 066: Recursion, Trees, Binary Search Trees, Heaps</li>
              <li>CM-067 &ndash; 069: Graphs, Dynamic Programming, Greedy Algorithms</li>
            </ul>
          </div>

          {/* Group 4: Placement Overlay */}
          <div className="catalog-group-card">
            <div className="catalog-group-header">
              <span className="group-code">CM-070 &ndash; CM-077</span>
              <h3 className="group-title">Campus Placement Core</h3>
              <span className="status-pill status-outline">8 Modules &bull; Outline</span>
            </div>
            <p className="group-desc">
              Parallel placement preparation track running alongside technical study for college learners.
            </p>
            <ul className="module-topics-list">
              <li>CM-070 &ndash; 072: Quantitative Aptitude &amp; Data Interpretation</li>
              <li>CM-073 &ndash; 074: Logical Reasoning &amp; Verbal Ability</li>
              <li>CM-075 &ndash; 077: Technical Interview Readiness &amp; Resume Authenticity</li>
            </ul>
          </div>

          {/* Group 5: Career Tracks */}
          <div className="catalog-group-card">
            <div className="catalog-group-header">
              <span className="group-code">CM-083 &ndash; CM-127</span>
              <h3 className="group-title">Role-Specific Tracks</h3>
              <span className="status-pill status-outline">45 Modules &bull; Outline</span>
            </div>
            <p className="group-desc">
              Specialized applied tracks leading to verified capstone projects in Frontend, Backend, Full-Stack, Data Analytics, and Applied ML.
            </p>
            <ul className="module-topics-list">
              <li>CM-083 &ndash; 092: Frontend Web Engineering</li>
              <li>CM-093 &ndash; 102: Backend Services &amp; APIs</li>
              <li>CM-103 &ndash; 106: Full-Stack Integration</li>
              <li>CM-107 &ndash; 116: Data Analytics &amp; SQL Storytelling</li>
              <li>CM-117 &ndash; 127: Applied Machine Learning &amp; Pipelines</li>
            </ul>
          </div>
        </div>
      </section>

      <div className="view-actions">
        <a href="#/" className="button button-secondary">
          &larr; Return to Welcome
        </a>
        <a href="#/careers" className="button button-primary">
          Explore Career Paths &rarr;
        </a>
      </div>
    </article>
  )
}
