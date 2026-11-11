import { useEffect, useRef, useState } from 'react'
import type { CurriculumLeafRecord } from '../../types/curriculum'
import './dialogs.css'

export interface RestartModuleDialogProps {
  isOpen: boolean
  moduleId: string
  moduleTitle: string
  leaves?: CurriculumLeafRecord[]
  onConfirm: () => Promise<void>
  onCancel: () => void
}

export function RestartModuleDialog({
  isOpen,
  moduleId,
  moduleTitle,
  leaves = [],
  onConfirm,
  onCancel,
}: RestartModuleDialogProps) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen)
  const cancelBtnRef = useRef<HTMLButtonElement | null>(null)
  const confirmBtnRef = useRef<HTMLButtonElement | null>(null)

  const publishedLeaves = leaves.filter((l) => l.isPublished)
  const publishedCount = publishedLeaves.length
  const publishedIds = publishedLeaves.map((l) => l.id).join(', ')

  // Reset dialog state when opening
  if (isOpen !== prevIsOpen) {
    setPrevIsOpen(isOpen)
    if (isOpen) {
      setIsProcessing(false)
      setError(null)
    }
  }

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        cancelBtnRef.current?.focus()
      }, 20)
      return () => clearTimeout(timer)
    }
  }, [isOpen])

  if (!isOpen) return null

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      if (!isProcessing) onCancel()
      return
    }

    if (e.key === 'Tab') {
      const focusable = [cancelBtnRef.current, confirmBtnRef.current].filter(Boolean) as HTMLElement[]
      if (focusable.length < 2) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
  }

  const handleConfirmClick = async () => {
    if (isProcessing) return
    setIsProcessing(true)
    setError(null)
    try {
      await onConfirm()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to restart module. Please try again.')
      setIsProcessing(false)
    }
  }

  return (
    <div
      className="reset-dialog-backdrop"
      onClick={isProcessing ? undefined : onCancel}
      data-testid="restart-module-backdrop"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="restart-module-title"
        aria-describedby="restart-module-desc"
        className="reset-confirm-dialog"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
        data-testid="restart-module-dialog"
      >
        <div className="reset-dialog-scope-badge">Module Scope</div>
        <h3 id="restart-module-title" className="reset-dialog-title">
          Restart Module: {moduleTitle}
        </h3>
        <p id="restart-module-desc" className="reset-dialog-message">
          You are about to restart <strong>{moduleId}</strong>. This affects{' '}
          <strong>
            {publishedCount} published lesson{publishedCount === 1 ? '' : 's'}
          </strong>
          {publishedCount > 0 ? ` (${publishedIds})` : ''}.
        </p>

        <div className="reset-dialog-details">
          <span className="reset-details-heading">Scope &amp; Impact:</span>
          <ul className="reset-dialog-list">
            <li>Clears active completion state across all member lessons in this module</li>
            <li>Sibling modules and other curriculum areas are completely unaffected</li>
            <li>
              <strong>Shared Foundation Notice:</strong> Modules in computer science foundations may be shared across multiple career pathways
            </li>
          </ul>
          <p className="reset-preservation-note">
            ✓ Strictly Preserved: Lifetime study marks, visit counts, and all historical formative practice attempts remain permanently saved.
          </p>
        </div>

        {error && (
          <div className="reset-dialog-error" role="alert">
            {error}
          </div>
        )}

        <div className="reset-dialog-actions">
          <button
            type="button"
            ref={cancelBtnRef}
            className="button button-secondary reset-cancel-btn"
            onClick={onCancel}
            disabled={isProcessing}
            data-testid="cancel-restart-module-btn"
          >
            Cancel
          </button>
          <button
            type="button"
            ref={confirmBtnRef}
            className="button button-primary reset-confirm-btn"
            onClick={handleConfirmClick}
            disabled={isProcessing}
            data-testid="confirm-restart-module-btn"
          >
            {isProcessing ? 'Restarting...' : 'Confirm Module Restart'}
          </button>
        </div>
      </div>
    </div>
  )
}
