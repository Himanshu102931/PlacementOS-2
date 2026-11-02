import { PRIMARY_NAV_ITEMS, SECONDARY_NAV_ITEMS } from '../../types/navigation'

export function AppFooter() {
  return (
    <footer className="app-footer" role="contentinfo">
      <div className="footer-inner">
        <div className="footer-grid">
          {/* Identity & Status */}
          <div className="footer-column footer-about">
            <p className="footer-brand-title">PlacementOS 2.0</p>
            <p className="footer-tagline">
              A structured, non-AI platform for computer science foundations, practical engineering, and career preparation.
            </p>
            <div className="footer-status-badge">
              <span className="status-indicator" aria-hidden="true" />
              <span>Structured Computer Science Curriculum • Local-First by Design</span>
            </div>
          </div>

          {/* Core Navigation Directory */}
          <div className="footer-column">
            <h2 className="footer-heading">Learning Pathways</h2>
            <ul className="footer-links">
              {PRIMARY_NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a href={item.path}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* System & Architecture Directory */}
          <div className="footer-column">
            <h2 className="footer-heading">System &amp; Data</h2>
            <ul className="footer-links">
              {SECONDARY_NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a href={item.path}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Transparency & Integrity */}
          <div className="footer-column footer-transparency">
            <h2 className="footer-heading">Honest Boundaries</h2>
            <p className="footer-note">
              <strong>Local-First:</strong> No learner accounts, sign-in walls, or third-party tracking.
            </p>
            <p className="footer-note">
              <strong>Non-AI Teaching:</strong> Instructional lessons are structured and non-AI; never generated on-the-fly by an LLM tutor.
            </p>
            <p className="footer-note">
              <strong>Curriculum Truth:</strong> 127 modules and 427 outcomes currently exist as planning outlines. First production lesson reader arrives in Task 02.
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; 2026 PlacementOS 2.0. Built with React, TypeScript &amp; Vite. Local-first computer science education.
          </p>
        </div>
      </div>
    </footer>
  )
}
