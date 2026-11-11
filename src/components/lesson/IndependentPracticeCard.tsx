import { useState, useMemo } from 'react'
import type { IndependentPractice } from '../../types/lesson'
import type { AttemptEventRecord } from '../../storage/types'
import { getProgressRepository } from '../../storage'

interface IndependentPracticeCardProps {
  practice: IndependentPractice
  lessonId?: string
  moduleId?: string
  contentVersion?: string
  savedAttempts?: AttemptEventRecord[]
  onAttemptSaved?: (attempt: AttemptEventRecord) => void
  resetNonce?: number
}

export function IndependentPracticeCard({
  practice,
  lessonId,
  moduleId,
  contentVersion,
  savedAttempts,
  onAttemptSaved,
  resetNonce,
}: IndependentPracticeCardProps) {
  const practiceAttempts = useMemo(() => {
    return (savedAttempts ?? []).filter((a) => a.exerciseId === practice.id)
  }, [savedAttempts, practice.id])

  const latestAttempt = practiceAttempts.length > 0 ? practiceAttempts[practiceAttempts.length - 1] : null

  // User-driven interaction states
  const [localSelectedId, setLocalSelectedId] = useState<string | null>(null)
  const [localSubmitted, setLocalSubmitted] = useState<boolean | null>(null)
  const [userHasReset, setUserHasReset] = useState<boolean>(false)
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
  const [prevResetNonce, setPrevResetNonce] = useState<number | undefined>(resetNonce)

  // Clear active practice selections and feedback immediately on lesson restart while preserving attempt history
  if (resetNonce !== undefined && resetNonce !== prevResetNonce) {
    setPrevResetNonce(resetNonce)
    if (resetNonce > 0) {
      setUserHasReset(true)
      setLocalSelectedId(null)
      setLocalSubmitted(false)
    }
  }

  // Pure state derivation without cascading effect re-renders
  const selectedOptionId = userHasReset
    ? localSelectedId
    : (localSelectedId ?? latestAttempt?.selectedOptionId ?? null)
  const submitted = userHasReset
    ? (localSubmitted ?? false)
    : (localSubmitted ?? (latestAttempt !== null))
  const restoredFromHistory = !userHasReset && localSubmitted === null && latestAttempt !== null

  const selectedOption = practice.options.find((opt) => opt.id === selectedOptionId)

  const handleSelect = (optionId: string) => {
    setLocalSelectedId(optionId)
    if (submitted) {
      setLocalSubmitted(false)
    }
  }

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault()
    }
    if (!selectedOptionId || isSubmitting) return

    const option = practice.options.find((opt) => opt.id === selectedOptionId)
    if (!option) return

    // Immediately show feedback
    setUserHasReset(false)
    setLocalSubmitted(true)

    if (lessonId && moduleId) {
      setIsSubmitting(true)
      const repo = getProgressRepository()
      repo
        .recordAttempt({
          lessonId,
          moduleId,
          exerciseId: practice.id,
          exerciseType: 'independent-practice',
          selectedOptionId,
          isCorrect: option.isCorrect,
          hintsUsed: 0,
          assistanceLevel: 'none',
          verifier: 'client_deterministic_rule',
          rubricCriteriaMet: option.isCorrect ? practice.rubric.observableCriteria : [],
          contentVersion,
          exerciseVersion: practice.version,
          answerKeyRevision: practice.rubricRevision,
        })
        .then((attempt) => {
          onAttemptSaved?.(attempt)
        })
        .catch(() => {
          // Graceful fallback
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
    <section id="sec-practice" className="independent-practice-card" aria-labelledby="practice-heading">
      <div className="practice-card-header">
        <span className="practice-tag">INDEPENDENT PRACTICE • NOVEL SCENARIO</span>
        <span className="practice-target-badge">{practice.rubric.targetDepth}</span>
        {practiceAttempts.length > 0 && (
          <span className="check-history-tag">
            {practiceAttempts.length} attempt{practiceAttempts.length > 1 ? 's' : ''} logged
          </span>
        )}
      </div>

      <h3 id="practice-heading" className="practice-title">
        {practice.title}
      </h3>

      <div className="practice-scenario">
        <p>{practice.scenario}</p>
      </div>

      {practice.codeSnippet && (
        <pre className="practice-snippet" aria-label="Target code scenario">
          <code>{practice.codeSnippet}</code>
        </pre>
      )}

      <p className="practice-prompt">
        <strong>Task:</strong> {practice.prompt}
      </p>

      {/* Assessment Rubric Display */}
      <div className="practice-rubric-card">
        <div className="rubric-header">
          <span className="rubric-label">Observable Evaluation Criteria</span>
          <span className="rubric-method">{practice.rubric.evidenceMethod}</span>
        </div>
        <ul className="rubric-criteria-list">
          {practice.rubric.observableCriteria.map((criterion, idx) => (
            <li key={idx} className="rubric-criterion-item">
              <span className="criterion-bullet" aria-hidden="true">▹</span>
              <span>{criterion}</span>
            </li>
          ))}
        </ul>
      </div>

      <form onSubmit={handleSubmit} className="practice-form" data-testid="practice-form">
        <fieldset className="options-fieldset">
          <legend className="visually-hidden">Select your reasoning</legend>
          <div className="options-list" role="radiogroup" aria-label="Practice reasoning options">
            {practice.options.map((option) => {
              const isChecked = selectedOptionId === option.id
              let optionClass = 'practice-option-label'

              if (submitted && isChecked) {
                optionClass += option.isCorrect ? ' option-correct' : ' option-incorrect'
              }

              return (
                <label
                  key={option.id}
                  className={optionClass}
                  data-testid={`practice-option-${option.id}`}
                  onClick={() => handleSelect(option.id)}
                >
                  <input
                    type="radio"
                    name={`practice-${practice.id}`}
                    value={option.id}
                    checked={isChecked}
                    onChange={() => handleSelect(option.id)}
                    className="check-radio-input"
                  />
                  <span className="option-text">{option.text}</span>
                </label>
              )
            })}
          </div>
        </fieldset>

        <div className="practice-actions">
          <button
            type="submit"
            className="button button-primary"
            disabled={!selectedOptionId}
            onClick={handleSubmit}
          >
            Submit Independent Analysis
          </button>
          {submitted && (
            <button
              type="button"
              className="button button-secondary"
              onClick={handleReset}
            >
              Reset Practice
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
            {selectedOption.isCorrect ? '✓ Robust Architectural Reasoning' : '✗ Incomplete Traversal Reasoning'}
            {restoredFromHistory && ' (Restored from previous attempt)'}
          </div>
          <p className="feedback-explanation">{selectedOption.explanation}</p>
        </div>
      )}

      <footer className="practice-evidence-footer">
        <span className="evidence-icon" aria-hidden="true">🔒</span>
        <span className="evidence-text">{practice.evidenceNote}</span>
      </footer>
    </section>
  )
}
