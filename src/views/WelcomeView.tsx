import { useTheme } from '../context/ThemeContext'
import { CANONICAL_WELCOME_CONTENT } from '../data/welcomeContent'
import { ContinueLearningCard } from '../components/home/ContinueLearningCard'

export function WelcomeView() {
  const { family } = useTheme()
  const { hero, pathways, diagram, statusDisclosure } = CANONICAL_WELCOME_CONTENT

  return (
    <article className={`view welcome-view ${family === 'editorial' ? 'welcome-editorial' : 'welcome-studio'}`}>
      {family === 'studio' ? (
        /* ====================================================================
           STUDIO VARIATION: Precision Technical Engineering Workbench
           ==================================================================== */
        <section className="hero-banner studio-hero" aria-labelledby="welcome-hero-heading">
          <div className="studio-hero-grid">
            <div className="studio-hero-left">
              <div className="hero-badge studio-badge">
                <span className="badge-dot" aria-hidden="true" />
                <span>{hero.badge.studio}</span>
              </div>
              <h1 id="welcome-hero-heading" className="hero-title studio-title">
                {hero.title}
              </h1>
              <p className="hero-lead studio-lead">
                {hero.lead}
              </p>

              {/* Core Guarantee Pills */}
              <div className="hero-guarantees-row studio-guarantees" aria-label="Core guarantees">
                {hero.guarantees.map((item) => (
                  <span key={item} className="guarantee-pill studio-guarantee-pill">
                    <span className="guarantee-check" aria-hidden="true">✓</span> {item}
                  </span>
                ))}
              </div>

              {/* Continue / Start Learning Card */}
              <ContinueLearningCard family="studio" />

              {/* Primary Action Pathways */}
              <div className="hero-actions-grid studio-actions-grid" role="region" aria-label="Primary learning pathways">
                {pathways.map((pathway, index) => {
                  const isPrimary = index === 0
                  return (
                    <div
                      key={pathway.id}
                      className={`action-card ${isPrimary ? 'action-card-primary studio-card-featured' : ''}`}
                    >
                      <div className="action-card-header">
                        <span className={`action-tag ${isPrimary ? 'recommended-tag' : ''}`}>
                          {pathway.studioTag}
                        </span>
                        <h2 className="action-card-title">{pathway.title}</h2>
                      </div>
                      <p className="action-card-desc">
                        {pathway.description}
                      </p>
                      <a
                        href={pathway.href}
                        className={`button ${isPrimary ? 'button-primary' : 'button-secondary'}`}
                      >
                        {pathway.buttonLabel} <span aria-hidden="true">&rarr;</span>
                      </a>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Studio Technical Schematic Diagram — driven entirely by canonical data */}
            <div className="studio-hero-right" aria-label="Curriculum progression schematic">
              <div className="schematic-card">
                <div className="schematic-header">
                  <span className="schematic-title">{diagram.title}</span>
                  <span className="schematic-badge">{diagram.evidenceFramework.statusBadge}</span>
                </div>

                <div className="diagram-scroll-container">
                  <svg
                    className="svg-diagram"
                    viewBox="0 0 520 320"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    role="img"
                    aria-label={diagram.accessibilityLabel}
                  >
                    {/* Grid background */}
                    <pattern id="studioGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeOpacity="0.04" strokeWidth="1" />
                    </pattern>
                    <rect width="520" height="320" fill="url(#studioGrid)" />

                    {/* Three layer boxes — positions: x=[20,186,352], each 148px wide */}
                    {diagram.layers.map((layer, i) => {
                      const x = 20 + i * 166
                      const isActive = i === 1
                      return (
                        <g key={layer.id} data-layer-id={layer.id} aria-label={layer.title} data-layer-title={layer.title}>
                          <rect x={x} y="28" width="148" height="100" rx="6"
                            fill="var(--color-surface)"
                            stroke={isActive ? 'var(--color-primary)' : 'var(--color-border)'}
                            strokeWidth="1.5"
                          />
                          <text x={x + 12} y="48" fill="var(--color-primary)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="600">
                            LAYER {layer.levelTag}
                          </text>
                          <text x={x + 12} y="68" fill="var(--color-ink)" fontFamily="var(--font-sans)" fontSize="12" fontWeight="700">
                            {layer.shortTitle}
                          </text>
                          {layer.topics.slice(0, 2).map((topic, ti) => (
                            <text key={ti} x={x + 12} y={86 + ti * 16} fill="var(--color-muted)" fontFamily="var(--font-mono)" fontSize="9">
                              {topic}
                            </text>
                          ))}
                        </g>
                      )
                    })}

                    {/* Connectors between layers */}
                    {diagram.layerEdges.map((edge, i) => {
                      const x1 = 20 + i * 166 + 148
                      const x2 = 20 + (i + 1) * 166
                      const midY = 78
                      return (
                        <g key={`${edge.from}-${edge.to}`} data-edge-from={edge.from} data-edge-to={edge.to}>
                          <line x1={x1} y1={midY} x2={x2} y2={midY}
                            stroke="var(--color-primary)" strokeWidth="2" strokeDasharray="3 2"
                          />
                          <circle cx={x2} cy={midY} r="3" fill="var(--color-primary)" />
                        </g>
                      )
                    })}

                    {/* Downward connectors to Evidence Framework */}
                    <line x1="94" y1="128" x2="94" y2="156" stroke="var(--color-border)" strokeWidth="1" strokeDasharray="2 2" />
                    <line x1="260" y1="128" x2="260" y2="156" stroke="var(--color-primary)" strokeWidth="1" strokeDasharray="2 2" />
                    <line x1="426" y1="128" x2="426" y2="156" stroke="var(--color-border)" strokeWidth="1" strokeDasharray="2 2" />

                    {/* Evidence Provenance Framework */}
                    <rect x="20" y="156" width="480" height="136" rx="6"
                      fill="var(--color-surface-subtle)" stroke="var(--color-border)" strokeWidth="1.2"
                    />
                    <text x="36" y="182" fill="var(--color-success)" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="600">
                      // {diagram.evidenceFramework.title.toUpperCase()}
                    </text>
                    <text x="484" y="182" textAnchor="end" fill="var(--color-muted)" fontFamily="var(--font-mono)" fontSize="9">
                      {diagram.evidenceFramework.statusBadge.toUpperCase()}
                    </text>
                    <text x="36" y="204" fill="var(--color-ink)" fontFamily="var(--font-sans)" fontSize="11.5">
                      {diagram.evidenceFramework.descriptionLine1}
                    </text>
                    <text x="36" y="222" fill="var(--color-muted)" fontFamily="var(--font-sans)" fontSize="11">
                      {diagram.evidenceFramework.descriptionLine2}
                    </text>

                    {/* Evidence Tier Indicator Pills — all four tiers from canonical data */}
                    {diagram.evidenceFramework.tiers.map((tier, i) => {
                      const pillX = 36 + i * 108
                      return (
                        <g key={tier.id} data-tier-id={tier.id}>
                          <rect x={pillX} y="242" width="100" height="30" rx="4"
                            fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1"
                          />
                          <text x={pillX + 50} y="254" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-mono)" fontSize="9" fontWeight="600">
                            T{tier.tierNumber}: {tier.name}
                          </text>
                          <text x={pillX + 50} y="266" textAnchor="middle" fill="var(--color-muted)" fontFamily="var(--font-mono)" fontSize="7.5">
                            {tier.role}
                          </text>
                        </g>
                      )
                    })}
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : (
        /* ====================================================================
           EDITORIAL VARIATION: Humanist Broadsheet & Curriculum Volumes
           ==================================================================== */
        <section className="hero-banner editorial-hero" aria-labelledby="welcome-hero-heading">
          <div className="editorial-hero-grid">
            <div className="editorial-hero-left">
              <div className="hero-badge editorial-badge">
                <span>{hero.badge.editorial}</span>
              </div>
              <h1 id="welcome-hero-heading" className="hero-title editorial-title">
                {hero.title}
              </h1>
              <p className="hero-lead editorial-lead">
                {hero.lead}
              </p>

              <blockquote className="editorial-quote">
                &ldquo;The computer scientist is an artisan of abstractions. Understanding where abstractions begin and end is the true milestone of engineering competence.&rdquo;
              </blockquote>

              {/* Core Guarantee Pills */}
              <div className="hero-guarantees-row editorial-guarantees" aria-label="Core guarantees">
                {hero.guarantees.map((item) => (
                  <span key={item} className="guarantee-pill editorial-guarantee-pill">
                    <span className="guarantee-check" aria-hidden="true">✦</span> {item}
                  </span>
                ))}
              </div>

              {/* Continue / Start Learning Card */}
              <ContinueLearningCard family="editorial" />

              {/* Primary Action Pathways */}
              <div className="hero-actions-grid editorial-actions-grid" role="region" aria-label="Primary learning pathways">
                {pathways.map((pathway, index) => {
                  const isPrimary = index === 0
                  return (
                    <div
                      key={pathway.id}
                      className={`action-card ${isPrimary ? 'action-card-primary editorial-volume-card' : 'editorial-volume-card'}`}
                    >
                      <div className="action-card-header">
                        <span className={`action-tag ${isPrimary ? 'recommended-tag' : ''}`}>
                          {pathway.editorialTag}
                        </span>
                        <h2 className="action-card-title">{pathway.title}</h2>
                      </div>
                      <p className="action-card-desc">
                        {pathway.description}
                      </p>
                      <a
                        href={pathway.href}
                        className={`button ${isPrimary ? 'button-primary' : 'button-secondary'}`}
                      >
                        {pathway.buttonLabel} <span aria-hidden="true">&rarr;</span>
                      </a>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Editorial Classical Taxonomy Plate — driven entirely by canonical data */}
            <div className="editorial-hero-right" aria-label="Curriculum architecture plate">
              <div className="editorial-plate-card">
                <div className="plate-header">
                  <span className="plate-title">{diagram.title}</span>
                  <span className="plate-num">{diagram.plateFig}</span>
                </div>

                <div className="diagram-scroll-container">
                  <svg
                    className="svg-plate"
                    viewBox="0 0 520 380"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    role="img"
                    aria-label={diagram.accessibilityLabel}
                  >
                    {/* Double border frame */}
                    <rect x="8" y="8" width="504" height="364" rx="4" fill="var(--color-surface-subtle)" stroke="var(--color-border)" strokeWidth="1.2" />
                    <rect x="14" y="14" width="492" height="352" rx="2" fill="none" stroke="var(--color-border)" strokeWidth="0.8" strokeDasharray="3 3" />

                    {/* Header notation */}
                    <text x="260" y="34" textAnchor="middle" fill="var(--color-muted)" fontFamily="var(--font-sans)" fontSize="9.5" letterSpacing="0.08em">
                      • CANONICAL CURRICULUM ARCHITECTURE &amp; PEDAGOGY •
                    </text>

                    {/* Layers — rendered highest to lowest (sequence 3 → 1) */}
                    {[...diagram.layers].reverse().map((layer, i) => {
                      const y = 46 + i * 70
                      const isTop = i === 0
                      return (
                        <g key={layer.id} data-layer-id={layer.id} aria-label={layer.title} data-layer-title={layer.title}>
                          <rect x="30" y={y} width="460" height="52" rx="3"
                            fill="var(--color-surface)"
                            stroke={isTop ? 'var(--color-primary)' : 'var(--color-border)'}
                            strokeWidth={isTop ? 1.5 : 1.2}
                          />
                          <text x="260" y={y + 21} textAnchor="middle"
                            fill={isTop ? 'var(--color-primary)' : 'var(--color-ink)'}
                            fontFamily="var(--font-display)" fontSize="12.5" fontWeight="700"
                          >
                            LEVEL {['I', 'II', 'III'][2 - i]}: {layer.title}
                          </text>
                          <text x="260" y={y + 38} textAnchor="middle"
                            fill="var(--color-muted)" fontFamily="var(--font-sans)" fontSize="10"
                          >
                            {layer.editorialDetail}
                          </text>
                          {/* Connector to next level */}
                          {i < 2 && (
                            <>
                              <line x1="150" y1={y + 52} x2="150" y2={y + 70} stroke="var(--color-border)" strokeWidth="1" />
                              <line x1="260" y1={y + 52} x2="260" y2={y + 70} stroke="var(--color-border)" strokeWidth="1" />
                              <line x1="370" y1={y + 52} x2="370" y2={y + 70} stroke="var(--color-border)" strokeWidth="1" />
                            </>
                          )}
                        </g>
                      )
                    })}

                    {/* Pedestal connectors */}
                    <line x1="200" y1="258" x2="200" y2="274" stroke="var(--color-border)" strokeWidth="1" />
                    <line x1="320" y1="258" x2="320" y2="274" stroke="var(--color-border)" strokeWidth="1" />

                    {/* Evidence Provenance Framework pedestal */}
                    <rect x="30" y="274" width="460" height="26" rx="3"
                      fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1"
                    />
                    <text x="260" y="291" textAnchor="middle" fill="var(--color-ink)"
                      fontFamily="var(--font-display)" fontSize="11" fontWeight="700"
                    >
                      FOUNDATIONAL PEDAGOGY: {diagram.evidenceFramework.title}
                    </text>

                    {/* Four evidence tier labels — all four from canonical data */}
                    {diagram.evidenceFramework.tiers.map((tier, i) => {
                      const tx = 50 + i * 108
                      return (
                        <g key={tier.id} data-tier-id={tier.id}>
                          <rect x={tx} y="312" width="100" height="38" rx="3"
                            fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="0.8"
                          />
                          <text x={tx + 50} y="327" textAnchor="middle" fill="var(--color-ink)"
                            fontFamily="var(--font-display)" fontSize="9.5" fontWeight="700"
                          >
                            T{tier.tierNumber}: {tier.name}
                          </text>
                          <text x={tx + 50} y="341" textAnchor="middle" fill="var(--color-muted)"
                            fontFamily="var(--font-sans)" fontSize="8.5"
                          >
                            {tier.role}
                          </text>
                        </g>
                      )
                    })}
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Core Principles & Teaching Philosophy */}
      <section className="philosophy-section" aria-labelledby="philosophy-heading">
        <div className="section-header">
          <h2 id="philosophy-heading" className="section-title">
            How Learning Works in PlacementOS 2.0
          </h2>
          <p className="section-subtitle">
            Engineered to teach genuine competence without gamified distractions, opaque AI tutors, or false progress claims.
          </p>
        </div>

        <div className="philosophy-grid">
          <div className="philosophy-card">
            <div className="philosophy-icon" aria-hidden="true">📖</div>
            <h3 className="philosophy-card-title">Structured Non-AI Instruction</h3>
            <p className="philosophy-card-text">
              Every lesson is systematically authored, explaining core concepts, tracing real code execution, and identifying common beginner pitfalls. No ungrounded, hallucinated chatbot explanations.
            </p>
          </div>

          <div className="philosophy-card">
            <div className="philosophy-icon" aria-hidden="true">💻</div>
            <h3 className="philosophy-card-title">Real Free Tools</h3>
            <p className="philosophy-card-text">
              Learn in genuine environments: real terminals, standard text editors, Python, SQLite, and browser developer tools. We guide tool setup and troubleshooting rather than trapping you in brittle in-browser simulations.
            </p>
          </div>

          <div className="philosophy-card">
            <div className="philosophy-icon" aria-hidden="true">⚖️</div>
            <h3 className="philosophy-card-title">Honest Evidence Provenance</h3>
            <p className="philosophy-card-text">
              Reading a lesson is not mastery. PlacementOS maintains strict boundaries between reading a text, self-reported exercises, assisted practice with hints, and independently demonstrated code solutions.
            </p>
          </div>

          <div className="philosophy-card">
            <div className="philosophy-icon" aria-hidden="true">🔓</div>
            <h3 className="philosophy-card-title">Open &amp; Local-First</h3>
            <p className="philosophy-card-text">
              No mandatory registration, email sign-up, or cloud account. Your learning records and evidence remain private on your computer, with exportable and importable JSON backups planned in M3.
            </p>
          </div>
        </div>
      </section>

      {/* Honest Status Notice */}
      <section className="status-disclosure-section" aria-labelledby="status-disclosure-heading">
        <div className="status-card">
          <div className="status-header">
            <span className="status-pill">{statusDisclosure.pill}</span>
            <h2 id="status-disclosure-heading" className="status-title">{statusDisclosure.title}</h2>
          </div>
          <p className="status-body">
            You are viewing the initial application shell from <strong>Milestone 2 (Task 01)</strong>. The curriculum register contains <strong>{statusDisclosure.moduleCount} modules</strong> and <strong>{statusDisclosure.outcomeCount} leaf outcomes</strong>, which are currently registered as structured planning outlines. Production lessons are not yet published. The first fully authored introductory lesson reader will be integrated in <strong>Task 02</strong>.
          </p>
          <div className="status-meta">
            <span>Verified M1 Setup: <code>daf7182</code></span>
            <span>Appearance storage: Active on this device</span>
            <span>Learning data storage: Planned for M3</span>
            <span>Network: Offline-capable application shell</span>
          </div>
        </div>
      </section>
    </article>
  )
}
