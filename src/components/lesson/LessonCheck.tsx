import { useState } from 'react'
import type { InteractiveCheck } from '../../types/lesson'

interface LessonCheckProps {
  check: InteractiveCheck
}

export function LessonCheck({ check }: LessonCheckProps) {
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState<boolean>(false)
  const [showHint, setShowHint] = useState<boolean>(false)

  const selectedOption = check.options.find((opt) => opt.id === selectedOptionId)

  const handleSelect = (optionId: string) => {
    setSelectedOptionId(optionId)
    // If user changes selection after submitting, reset submission state so they can re-check
    if (submitted) {
      setSubmitted(false)
    }
  }

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault()
    }
    if (!selectedOptionId) return
    setSubmitted(true)
  }

  const handleReset = () => {
    setSelectedOptionId(null)
    setSubmitted(false)
  }

  return (
    <section id="sec-check" className="lesson-check-card" aria-labelledby="check-heading">
      <div className="check-card-header">
        <span className="check-tag">GUIDED UNDERSTANDING CHECK</span>
        <span className="check-status-badge">Session Evaluation Only</span>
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
            onClick={() => setShowHint((prev) => !prev)}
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
