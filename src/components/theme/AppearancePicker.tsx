import { useState, useRef, useEffect } from 'react'
import { useTheme } from '../../context/ThemeContext'
import { PRESET_LIST, THEME_PRESETS, type ThemePresetId } from '../../types/theme'

interface AppearancePickerProps {
  compact?: boolean
  inline?: boolean
  idPrefix?: string
  className?: string
  showSystemToggle?: boolean
}

export function AppearancePicker({
  compact = false,
  inline = false,
  idPrefix = 'appearance',
  className = '',
  showSystemToggle = true,
}: AppearancePickerProps) {
  const {
    family,
    activePreset,
    isSystem,
    storageAvailable,
    selectPreset,
    setSystemMode,
  } = useTheme()

  const [isOpen, setIsOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const popoverRef = useRef<HTMLDivElement>(null)

  const activePresetData = THEME_PRESETS[activePreset]

  // Close popover on Escape key press and restore focus to trigger button
  useEffect(() => {
    if (inline || !isOpen) return

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault()
        setIsOpen(false)
        triggerRef.current?.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, inline])

  // Close popover on outside click
  useEffect(() => {
    if (inline || !isOpen) return

    function handleOutsideClick(e: MouseEvent) {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(e.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [isOpen, inline])

  const toggleOpen = () => {
    setIsOpen((prev) => !prev)
  }

  const handleSelect = (presetId: ThemePresetId) => {
    selectPreset(presetId)
    if (!inline) {
      setIsOpen(false)
      triggerRef.current?.focus()
    }
  }

  // Preset Selection Grid markup
  const renderPresetsGrid = () => (
    <div
      role="radiogroup"
      aria-label="Visual design presets"
      className="appearance-preset-grid"
    >
      {PRESET_LIST.map((preset) => {
        const isSelected = activePreset === preset.id
        return (
          <button
            key={preset.id}
            id={`${idPrefix}-preset-${preset.id}`}
            type="button"
            role="radio"
            aria-checked={isSelected}
            tabIndex={isSelected ? 0 : -1}
            className={`appearance-preset-card ${isSelected ? 'selected' : ''}`}
            onClick={() => handleSelect(preset.id)}
          >
            {/* Color Swatch Preview */}
            <div
              className="preset-swatch"
              style={{
                backgroundColor: preset.preview.canvas,
                borderColor: preset.preview.border,
              }}
              aria-hidden="true"
            >
              <div
                className="swatch-surface"
                style={{
                  backgroundColor: preset.preview.surface,
                  borderColor: preset.preview.border,
                }}
              >
                <span
                  className="swatch-accent"
                  style={{ backgroundColor: preset.preview.accent }}
                />
              </div>
            </div>

            {/* Information */}
            <div className="preset-info">
              <div className="preset-name-row">
                <span className="preset-name">{preset.name}</span>
                {isSelected && (
                  <span className="preset-active-check" aria-hidden="true">
                    ✓
                  </span>
                )}
              </div>
              <span className="preset-family-tag">
                {preset.familyName} • {preset.modeLabel}
              </span>
            </div>
          </button>
        )
      })}
    </div>
  )

  // System Match Option markup
  const renderSystemToggle = () =>
    showSystemToggle ? (
      <div className="appearance-system-box">
        <label
          htmlFor={`${idPrefix}-system-checkbox`}
          className="appearance-system-label"
        >
          <input
            id={`${idPrefix}-system-checkbox`}
            type="checkbox"
            checked={isSystem}
            onChange={(e) => setSystemMode(e.target.checked)}
            className="appearance-checkbox"
          />
          <span className="system-text-group">
            <span className="system-title">Follow Operating System</span>
            <span className="system-desc">
              Switches between Light and Dark within the current {family === 'studio' ? 'Studio' : 'Editorial'} family.
            </span>
          </span>
        </label>
        {!storageAvailable && (
          <p className="storage-warning" role="note">
            Note: Browser storage is restricted; setting applies for this session only.
          </p>
        )}
      </div>
    ) : null

  // If inline (e.g. inside Settings or mobile navigation), render panel directly without popover wrapper
  if (inline) {
    return (
      <div className={`appearance-panel-inline ${className}`}>
        {renderPresetsGrid()}
        {renderSystemToggle()}
      </div>
    )
  }

  // Header compact trigger + accessible popover
  return (
    <div className={`appearance-picker-container ${className}`}>
      <button
        ref={triggerRef}
        id={`${idPrefix}-trigger`}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={`${idPrefix}-popover`}
        aria-label={`Appearance: ${activePresetData.name}${isSystem ? ' (System)' : ''}. Open appearance menu.`}
        className="appearance-trigger-btn"
        onClick={toggleOpen}
      >
        <span
          className="trigger-swatch-pip"
          style={{
            backgroundColor: activePresetData.preview.accent,
            boxShadow: `0 0 6px ${activePresetData.preview.accent}`,
          }}
          aria-hidden="true"
        />
        {!compact && (
          <span className="trigger-label">{activePresetData.name}</span>
        )}
        <span className="trigger-chevron" aria-hidden="true">
          {isOpen ? '▴' : '▾'}
        </span>
      </button>

      {isOpen && (
        <div
          ref={popoverRef}
          id={`${idPrefix}-popover`}
          role="dialog"
          aria-modal="true"
          aria-label="Appearance presets"
          className="appearance-popover"
        >
          <div className="popover-header">
            <span className="popover-title">Visual Appearance</span>
            <span className="popover-subtitle">Select one of four design presets</span>
          </div>

          <div className="popover-body">
            {renderPresetsGrid()}
            <div className="popover-divider" />
            {renderSystemToggle()}
          </div>
        </div>
      )}
    </div>
  )
}
