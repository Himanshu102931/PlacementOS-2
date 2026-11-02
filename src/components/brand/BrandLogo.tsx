interface BrandLogoProps {
  size?: number
  className?: string
  showText?: boolean
}

export function BrandLogo({ size = 32, className = '', showText = false }: BrandLogoProps) {
  return (
    <div className={`brand-mark-wrapper ${className}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.625rem' }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
      >
        {/* Base container / foundational frame */}
        <rect width="32" height="32" rx="7" fill="#15243B" />

        {/* Subtle accent highlight on inner top border */}
        <rect x="2" y="2" width="28" height="1" rx="0.5" fill="#FFFFFF" fillOpacity="0.12" />

        {/* Foundation Base Pillar (Solid Level 0) */}
        <rect x="6" y="21" width="20" height="4.5" rx="2" fill="#EAF0FF" fillOpacity="0.4" />

        {/* Mid Foundation Pillar (Structured Level 1) */}
        <rect x="6" y="14" width="13" height="4.5" rx="2" fill="#315EDC" />

        {/* Rising Competency Block (Step Level 2) */}
        <rect x="6" y="7" width="7" height="4.5" rx="1.5" fill="#FFFFFF" />

        {/* Terminal/Code bracket glyph on right side */}
        <path
          d="M22 8L25 12L22 16"
          stroke="#315EDC"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {showText && (
        <span className="brand-wordmark">
          <span className="brand-name">PlacementOS</span>
          <span className="brand-version-badge" aria-label="Version 2.0">2.0</span>
        </span>
      )}
    </div>
  )
}
