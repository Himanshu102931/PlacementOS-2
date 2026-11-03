import type { LessonDiagram } from '../../types/lesson'

interface ProjectStructureDiagramProps {
  diagram: LessonDiagram
  variant?: 'studio' | 'editorial'
}

export function ProjectStructureDiagram({ diagram, variant = 'studio' }: ProjectStructureDiagramProps) {
  const isEditorial = variant === 'editorial'

  return (
    <figure
      id="sec-diagram"
      className={isEditorial ? 'lesson-plate-card' : 'lesson-schematic-card'}
      aria-label={diagram.ariaLabel}
    >
      <div className={isEditorial ? 'plate-header' : 'schematic-header'}>
        <span className={isEditorial ? 'plate-title' : 'schematic-title'}>
          {isEditorial && diagram.plateLabelEditorial ? diagram.plateLabelEditorial : diagram.title}
        </span>
        <span className={isEditorial ? 'plate-badge' : 'schematic-badge'}>
          {isEditorial ? 'Structural Plate' : 'Vector Schematic'}
        </span>
      </div>

      <div className="diagram-scroll-container">
        <svg
          className="svg-lesson-diagram"
          viewBox="0 0 680 280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={diagram.ariaLabel}
        >
          {/* Project Root Container */}
          <rect
            x="20"
            y="20"
            width="640"
            height="230"
            rx="6"
            className="diagram-root-rect"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <text
            x="36"
            y="44"
            className="diagram-root-label"
            fontFamily="var(--font-mono, monospace)"
            fontSize="12"
            fontWeight="700"
          >
            📁 portfolio-site/ (Project Root Folder)
          </text>

          {/* Root Level: index.html */}
          <g className="diagram-node" data-node="index-html">
            <rect
              x="50"
              y="70"
              width="160"
              height="70"
              rx="4"
              className="diagram-file-rect"
              strokeWidth="1.2"
            />
            <text
              x="64"
              y="98"
              className="diagram-file-title"
              fontFamily="var(--font-mono, monospace)"
              fontSize="12"
              fontWeight="600"
            >
              📄 index.html
            </text>
            <text
              x="64"
              y="120"
              className="diagram-file-sub"
              fontSize="10"
            >
              Root Document
            </text>
          </g>

          {/* Subfolder: styles/ */}
          <g className="diagram-node" data-node="styles-folder">
            <rect
              x="250"
              y="70"
              width="170"
              height="150"
              rx="4"
              className="diagram-folder-rect"
              strokeWidth="1.2"
            />
            <text
              x="264"
              y="96"
              className="diagram-folder-title"
              fontFamily="var(--font-mono, monospace)"
              fontSize="11"
              fontWeight="600"
            >
              📁 styles/
            </text>
            {/* style.css */}
            <rect
              x="266"
              y="114"
              width="138"
              height="50"
              rx="3"
              className="diagram-inner-file-rect"
              strokeWidth="1"
            />
            <text
              x="278"
              y="138"
              className="diagram-file-title"
              fontFamily="var(--font-mono, monospace)"
              fontSize="11"
              fontWeight="600"
            >
              📄 style.css
            </text>
            <text
              x="278"
              y="154"
              className="diagram-file-sub"
              fontSize="9"
            >
              Stylesheet Rules
            </text>
          </g>

          {/* Subfolder: assets/ */}
          <g className="diagram-node" data-node="assets-folder">
            <rect
              x="460"
              y="70"
              width="170"
              height="150"
              rx="4"
              className="diagram-folder-rect"
              strokeWidth="1.2"
            />
            <text
              x="474"
              y="96"
              className="diagram-folder-title"
              fontFamily="var(--font-mono, monospace)"
              fontSize="11"
              fontWeight="600"
            >
              📁 assets/
            </text>
            {/* avatar.png */}
            <rect
              x="476"
              y="114"
              width="138"
              height="50"
              rx="3"
              className="diagram-inner-file-rect"
              strokeWidth="1"
            />
            <text
              x="488"
              y="138"
              className="diagram-file-title"
              fontFamily="var(--font-mono, monospace)"
              fontSize="11"
              fontWeight="600"
            >
              🖼️ avatar.png
            </text>
            <text
              x="488"
              y="154"
              className="diagram-file-sub"
              fontSize="9"
            >
              Image Resource
            </text>
          </g>

          {/* Downward Path: index.html to assets/avatar.png */}
          <path
            d="M 130 140 Q 130 190, 476 142"
            className="diagram-path-arrow path-downward"
            strokeWidth="1.8"
            fill="none"
            markerEnd="url(#arrowhead)"
          />
          <text
            x="190"
            y="195"
            className="diagram-path-label"
            fontFamily="var(--font-mono, monospace)"
            fontSize="10"
            fontWeight="600"
          >
            href="assets/avatar.png" (Descend into subfolder)
          </text>

          {/* Step Up + Down Path: style.css to avatar.png */}
          <path
            d="M 335 114 Q 335 48, 476 130"
            className="diagram-path-arrow path-upward"
            strokeWidth="1.8"
            strokeDasharray="3 3"
            fill="none"
            markerEnd="url(#arrowhead-alt)"
          />
          <text
            x="320"
            y="40"
            className="diagram-path-label-alt"
            fontFamily="var(--font-mono, monospace)"
            fontSize="10"
            fontWeight="600"
          >
            url("../assets/avatar.png") (Step up with .., then into assets/)
          </text>

          {/* Markers */}
          <defs>
            <marker
              id="arrowhead"
              markerWidth="7"
              markerHeight="7"
              refX="6"
              refY="3.5"
              orient="auto"
            >
              <polygon points="0 0, 7 3.5, 0 7" className="diagram-marker-polygon" />
            </marker>
            <marker
              id="arrowhead-alt"
              markerWidth="7"
              markerHeight="7"
              refX="6"
              refY="3.5"
              orient="auto"
            >
              <polygon points="0 0, 7 3.5, 0 7" className="diagram-marker-polygon-alt" />
            </marker>
          </defs>
        </svg>
      </div>

      <figcaption className={isEditorial ? 'plate-caption' : 'diagram-caption'}>
        {diagram.caption}
      </figcaption>
    </figure>
  )
}
