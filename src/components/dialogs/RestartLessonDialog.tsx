import { useEffect, useRef, useState } from 'react'
import './dialogs.css'

export interface RestartLessonDialogProps {
  isOpen: boolean
  lessonTitle: string
  lessonId: string
  onConfirm: () => Promise<void>
  onCancel: () => void
}

export function RestartLessonDialog({
  isOpen,
  lessonTitle,
  lessonId,
  onConfirm,
  onCancel,
}: RestartLessonDialogProps) {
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
      // Non-negotiable safety requirement: initial focus defaults to Cancel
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
      setError(err instanceof Error ? err.message : 'Failed to restart lesson. Please try again.')
      setIsProcessing(false)
    }
  }

  return (
    <div
      className="reset-dialog-backdrop"
      onClick={isProcessing ? undefined : onCancel}
      data-testid="restart-lesson-backdrop"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="restart-lesson-title"
        aria-describedby="restart-lesson-desc"
        className="reset-confirm-dialog"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
        data-testid="restart-lesson-dialog"
      >
        <div className="reset-dialog-scope-badge">Lesson Scope</div>
        <h3 id="restart-lesson-title" className="reset-dialog-title">
          Restart Lesson: {lessonTitle}
        </h3>
        <p id="restart-lesson-desc" className="reset-dialog-message">
          Restarting will return this lesson ({lessonId}) to an unstudied state so you can work through the instructional material and practice checks from scratch.
        </p>

        <div className="reset-dialog-details">
          <span className="reset-details-heading">What happens on restart:</span>
          <ul className="reset-dialog-list">
            <li>Current completion checkmark is cleared</li>
            <li>In-page practice selections and feedback are reset for a fresh attempt</li>
            <li>View scrolls smoothly back to the lesson start</li>
          </ul>
          <p className="reset-preservation-note">
            ✓ Strictly Preserved: Lifetime study marks, visit counts, and all historical practice attempts in your audit ledger remain permanently saved.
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
            data-testid="cancel-restart-lesson-btn"
          >
            Cancel
          </button>
          <button
            type="button"
            ref={confirmBtnRef}
            className="button button-primary reset-confirm-btn"
            onClick={handleConfirmClick}
            disabled={isProcessing}
            data-testid="confirm-restart-lesson-btn"
          >
            {isProcessing ? 'Restarting...' : 'Confirm Restart'}
          </button>
        </div>
      </div>
    </div>
  )
}
