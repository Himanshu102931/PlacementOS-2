import { useTheme } from '../../context/ThemeContext'
import { THEME_OPTIONS } from '../../types/theme'

interface ThemeToggleProps {
  compact?: boolean
  showDescriptions?: boolean
  className?: string
  idPrefix?: string
}

export function ThemeToggle({
  compact = false,
  showDescriptions = false,
  className = '',
  idPrefix = 'theme',
}: ThemeToggleProps) {
  const { preference, setTheme, storageAvailable } = useTheme()

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex = -1
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault()
      nextIndex = (index + 1) % THEME_OPTIONS.length
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault()
      nextIndex = (index - 1 + THEME_OPTIONS.length) % THEME_OPTIONS.length
    }

    if (nextIndex !== -1) {
      const nextOption = THEME_OPTIONS[nextIndex]
      setTheme(nextOption.value)
      const nextButton = document.getElementById(
        `${idPrefix}-option-${nextOption.value}`,
      )
      nextButton?.focus()
    }
  }

  return (
    <div className={`theme-toggle-wrapper ${className}`}>
      <div
        role="radiogroup"
        aria-label="Appearance preference"
        className={`theme-segmented-control ${compact ? 'compact' : ''}`}
      >
        {THEME_OPTIONS.map((option, index) => {
          const isSelected = preference === option.value
          return (
            <button
              key={option.value}
              id={`${idPrefix}-option-${option.value}`}
              type="button"
              role="radio"
              aria-checked={isSelected}
              tabIndex={isSelected ? 0 : -1}
              className={`theme-option-btn ${isSelected ? 'selected' : ''}`}
              onClick={() => setTheme(option.value)}
              onKeyDown={(e) => handleKeyDown(e, index)}
            >
              <span className="theme-option-icon" aria-hidden="true">
                {option.icon}
              </span>
              <span className="theme-option-label">{option.label}</span>
            </button>
          )
        })}
      </div>

      {showDescriptions && (
        <div className="theme-descriptions-grid">
          {THEME_OPTIONS.map((option) => (
            <div
              key={option.value}
              className={`theme-desc-card ${preference === option.value ? 'active' : ''}`}
            >
              <div className="theme-desc-header">
                <span className="theme-desc-icon" aria-hidden="true">
                  {option.icon}
                </span>
                <span className="theme-desc-title">{option.label}</span>
                {preference === option.value && (
                  <span className="theme-active-tag">Active</span>
                )}
              </div>
              <p className="theme-desc-body">{option.description}</p>
              <button
                type="button"
                className={`button ${preference === option.value ? 'button-primary' : 'button-secondary'}`}
                onClick={() => setTheme(option.value)}
                aria-label={`Select ${option.label} appearance`}
              >
                {preference === option.value ? 'Selected' : `Switch to ${option.label}`}
              </button>
            </div>
          ))}
        </div>
      )}

      {!storageAvailable && (
        <p className="theme-storage-warning" role="status">
          Note: Local storage is unavailable in this environment. Your theme preference will apply for this session only.
        </p>
      )}
    </div>
  )
}
