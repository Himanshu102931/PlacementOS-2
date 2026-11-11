import { useEffect, useRef, useState } from 'react'
import './dialogs.css'

export interface ClearPathDialogProps {
  isOpen: boolean
  pathTitle: string
  pathId: string
  onConfirm: () => Promise<void>
  onCancel: () => void
}

export function ClearPathDialog({
  isOpen,
  pathTitle,
  pathId,
  onConfirm,
  onCancel,
}: ClearPathDialogProps) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen)
  const cancelBtnRef = useRef<HTMLButtonElement | null>(null)
  const confirmBtnRef = useRef<HTMLButtonElement | null>(null)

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
      setError(err instanceof Error ? err.message : 'Failed to clear pathway selection.')
      setIsProcessing(false)
    }
  }

  return (
    <div
      className="reset-dialog-backdrop"
      onClick={isProcessing ? undefined : onCancel}
      data-testid="clear-path-backdrop"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="clear-path-title"
        aria-describedby="clear-path-desc"
        className="reset-confirm-dialog"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
        data-testid="clear-path-dialog"
      >
        <div className="reset-dialog-scope-badge">Pathway Scope</div>
        <h3 id="clear-path-title" className="reset-dialog-title">
          Clear Active Pathway Selection?
        </h3>
        <p id="clear-path-desc" className="reset-dialog-message">
          This will unenroll <strong>{pathTitle}</strong> ({pathId}) as your currently active roadmap pointer.
        </p>

        <div className="reset-dialog-details">
          <span className="reset-details-heading">Preservation Guarantee:</span>
          <p className="reset-preservation-note" style={{ fontStyle: 'normal' }}>
            ✓ All completed foundational lessons, study marks, and formative practice attempts across shared computer science foundations are <strong>strictly preserved</strong>.
          </p>
          <p className="reset-preservation-note">
            You can freely re-select this or any other learning path at any time without repeating foundational studies.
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
            data-testid="cancel-clear-path-btn"
          >
            Cancel
          </button>
          <button
            type="button"
            ref={confirmBtnRef}
            className="button button-primary reset-confirm-btn"
            onClick={handleConfirmClick}
            disabled={isProcessing}
            data-testid="confirm-clear-path-btn"
          >
            {isProcessing ? 'Clearing...' : 'Clear Current Path Selection'}
          </button>
        </div>
      </div>
    </div>
  )
}
