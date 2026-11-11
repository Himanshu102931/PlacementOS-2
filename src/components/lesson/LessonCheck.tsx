import { useState, useMemo } from 'react'
import type { InteractiveCheck } from '../../types/lesson'
import type { AttemptEventRecord } from '../../storage/types'
import { getProgressRepository } from '../../storage'

interface LessonCheckProps {
  check: InteractiveCheck
  lessonId?: string
  moduleId?: string
  contentVersion?: string
  savedAttempts?: AttemptEventRecord[]
  onAttemptSaved?: (attempt: AttemptEventRecord) => void
  resetNonce?: number
}

export function LessonCheck({
  check,
  lessonId,
  moduleId,
  contentVersion,
  savedAttempts,
  onAttemptSaved,
  resetNonce,
}: LessonCheckProps) {
  // Find saved attempts for this specific question
  const checkAttempts = useMemo(() => {
    return (savedAttempts ?? []).filter((a) => a.exerciseId === check.id)
  }, [savedAttempts, check.id])

  const latestAttempt = checkAttempts.length > 0 ? checkAttempts[checkAttempts.length - 1] : null

  // User-driven interaction states
  const [localSelectedId, setLocalSelectedId] = useState<string | null>(null)
  const [localSubmitted, setLocalSubmitted] = useState<boolean | null>(null)
  const [localShowHint, setLocalShowHint] = useState<boolean | null>(null)
  const [userHasReset, setUserHasReset] = useState<boolean>(false)
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
  const [prevResetNonce, setPrevResetNonce] = useState<number | undefined>(resetNonce)

  // Clear active selections and feedback immediately on lesson restart while preserving attempt history
  if (resetNonce !== undefined && resetNonce !== prevResetNonce) {
    setPrevResetNonce(resetNonce)
    if (resetNonce > 0) {
      setUserHasReset(true)
      setLocalSelectedId(null)
      setLocalSubmitted(false)
      setLocalShowHint(false)
    }
  }

  // Pure state derivation without cascading effect re-renders
  const selectedOptionId = userHasReset
    ? localSelectedId
    : (localSelectedId ?? latestAttempt?.selectedOptionId ?? null)
  const submitted = userHasReset
    ? (localSubmitted ?? false)
    : (localSubmitted ?? (latestAttempt !== null))
  const showHint = localShowHint ?? (latestAttempt ? latestAttempt.hintsUsed > 0 : false)
  const restoredFromHistory = !userHasReset && localSubmitted === null && latestAttempt !== null

  const selectedOption = check.options.find((opt) => opt.id === selectedOptionId)

  const handleSelect = (optionId: string) => {
    setLocalSelectedId(optionId)
    // If user changes selection after submitting, reset submission state so they can re-check
    if (submitted) {
      setLocalSubmitted(false)
    }
  }

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault()
    }
    if (!selectedOptionId || isSubmitting) return

    const option = check.options.find((opt) => opt.id === selectedOptionId)
    if (!option) return

    // Synchronously display feedback immediately
    setUserHasReset(false)
    setLocalSubmitted(true)

    if (lessonId && moduleId) {
      setIsSubmitting(true)
      const repo = getProgressRepository()
      const hintsCount = showHint ? 1 : 0
      repo
        .recordAttempt({
          lessonId,
          moduleId,
          exerciseId: check.id,
          exerciseType: 'guided-check',
          selectedOptionId,
          isCorrect: option.isCorrect,
          hintsUsed: hintsCount,
          assistanceLevel: hintsCount > 0 ? 'hints_viewed' : 'none',
          verifier: 'client_deterministic_rule',
          contentVersion,
          exerciseVersion: check.version,
          answerKeyRevision: check.answerKeyRevision,
        })
        .then((attempt) => {
          onAttemptSaved?.(attempt)
        })
        .catch(() => {
          // Graceful error fallback
        })
        .finally(() => {
          setIsSubmitting(false)
        })
    }
  }

  const handleReset = () => {
    setUserHasReset(true)
    setLocalSelectedId(null)
    setLocalSubmitted(false)
  }

  return (
    <section id="sec-check" className="lesson-check-card" aria-labelledby="check-heading">
      <div className="check-card-header">
        <span className="check-tag">GUIDED UNDERSTANDING CHECK</span>
        {checkAttempts.length > 0 ? (
          <span className="check-history-tag" data-testid="check-history-tag">
            {checkAttempts.length} attempt{checkAttempts.length > 1 ? 's' : ''} logged
          </span>
        ) : (
          <span className="check-status-badge">Session Evaluation Only</span>
        )}
      </div>

      <h3 id="check-heading" className="check-title">
        {check.title}
      </h3>

      <p className="check-prompt">{check.prompt}</p>

      {check.codeSnippet && (
        <pre className="check-snippet" aria-label="Code or directory context">
          <code>{check.codeSnippet}</code>
        </pre>
      )}

      {check.hint && (
        <div className="check-hint-container">
          <button
            type="button"
            className="hint-toggle-btn"
            onClick={() => setLocalShowHint(!showHint)}
            aria-expanded={showHint}
            aria-controls="check-hint-content"
          >
            {showHint ? '▾ Hide Staged Hint' : '▸ Show Staged Hint'}
          </button>
          {showHint && (
            <div id="check-hint-content" className="hint-content" role="region" aria-label="Guided Hint">
              <p>
                <strong>Hint:</strong> {check.hint}
              </p>
            </div>
          )}
        </div>
      )}

      <form onSubmit={handleSubmit} className="check-form" data-testid="check-form">
        <fieldset className="options-fieldset">
          <legend className="visually-hidden">Choose the correct answer</legend>
          <div className="options-list" role="radiogroup" aria-label="Answer options">
            {check.options.map((option) => {
              const isChecked = selectedOptionId === option.id
              const isOptionCorrect = option.isCorrect
              let optionClass = 'check-option-label'

              if (submitted && isChecked) {
                optionClass += isOptionCorrect ? ' option-correct' : ' option-incorrect'
              }

              return (
                <label
                  key={option.id}
                  className={optionClass}
                  data-testid={`check-option-${option.id}`}
                  onClick={() => handleSelect(option.id)}
                >
                  <input
                    type="radio"
                    name={`check-${check.id}`}
                    value={option.id}
                    checked={isChecked}
                    onChange={() => handleSelect(option.id)}
                    className="check-radio-input"
                  />
                  <span className="option-text">
                    <code>{option.text}</code>
                  </span>
                </label>
              )
            })}
          </div>
        </fieldset>

        <div className="check-actions">
          <button
            type="submit"
            className="button button-primary"
            disabled={!selectedOptionId}
            onClick={handleSubmit}
          >
            Check Answer
          </button>
          {submitted && (
            <button
              type="button"
              className="button button-secondary"
              onClick={handleReset}
            >
              Reset &amp; Try Again
            </button>
          )}
        </div>
      </form>

      {submitted && selectedOption && (
        <div
          className={`feedback-box ${selectedOption.isCorrect ? 'feedback-correct' : 'feedback-incorrect'}`}
          role="status"
          aria-live="polite"
        >
          <div className="feedback-badge">
            {selectedOption.isCorrect ? '✓ Correct Understanding' : '✗ Need to Re-evaluate'}
            {restoredFromHistory && ' (Restored from previous attempt)'}
          </div>
          <p className="feedback-explanation">{selectedOption.explanation}</p>
        </div>
      )}

      <footer className="check-evidence-footer">
        <span className="evidence-icon" aria-hidden="true">ℹ</span>
        <span className="evidence-text">{check.evidenceNote}</span>
      </footer>
    </section>
  )
}
