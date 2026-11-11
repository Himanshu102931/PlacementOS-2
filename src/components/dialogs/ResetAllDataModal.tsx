import { useEffect, useRef, useState } from 'react'
import {
  BackupPreflightSession,
  generateBackupPreflight,
  getProgressRepository,
  type BackupPreflightSummary,
} from '../../storage'
import './dialogs.css'

export interface ResetAllDataModalProps {
  isOpen: boolean
  countdownSeconds?: number
  onSuccess: () => void
  onCancel: () => void
}

const REQUIRED_CONFIRM_PHRASE = 'RESET ALL DATA'
const DEFAULT_COUNTDOWN_SECONDS = 3

export function ResetAllDataModal({
  isOpen,
  countdownSeconds = DEFAULT_COUNTDOWN_SECONDS,
  onSuccess,
  onCancel,
}: ResetAllDataModalProps) {
  const [preflightSummary, setPreflightSummary] = useState<BackupPreflightSummary | null>(null)
  const [preflightError, setPreflightError] = useState<string | null>(null)
  const [backupDownloaded, setBackupDownloaded] = useState(false)
  const [userAcknowledged, setUserAcknowledged] = useState(false)
  const [typedPhrase, setTypedPhrase] = useState('')
  const [countdownRemaining, setCountdownRemaining] = useState<number | null>(null)
  const [isExecutingReset, setIsExecutingReset] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen)

  const preflightSessionRef = useRef<BackupPreflightSession>(new BackupPreflightSession())
  const cancelBtnRef = useRef<HTMLButtonElement | null>(null)

  const isGeneratingPreflight = preflightSummary === null && preflightError === null
  const phraseMatches = typedPhrase.trim() === REQUIRED_CONFIRM_PHRASE
  const canStartCountdown = userAcknowledged && phraseMatches && !isExecutingReset
  const effectiveCountdown = canStartCountdown
    ? (countdownSeconds === 0 ? 0 : (countdownRemaining ?? countdownSeconds))
    : null
  const isCountdownFinished = effectiveCountdown === 0
  const canConfirm = canStartCountdown && isCountdownFinished && !isExecutingReset

  // Reset state on open
  if (isOpen !== prevIsOpen) {
    setPrevIsOpen(isOpen)
    if (isOpen) {
      setPreflightSummary(null)
      setPreflightError(null)
      setBackupDownloaded(false)
      setUserAcknowledged(false)
      setTypedPhrase('')
      setCountdownRemaining(null)
      setIsExecutingReset(false)
      setErrorMessage(null)
    }
  }

  // Generate backup preflight and manage initial focus
  useEffect(() => {
    if (!isOpen) return
    preflightSessionRef.current.reset()

    const focusTimer = setTimeout(() => {
      cancelBtnRef.current?.focus()
    }, 20)

    let isMounted = true
    const repo = getProgressRepository()
    generateBackupPreflight(repo)
      .then((res) => {
        if (!isMounted) return
        if (res.success && res.summary) {
          setPreflightSummary(res.summary)
          preflightSessionRef.current.setSummary(res.summary)
        } else {
          setPreflightError(res.error || 'Failed to generate verified backup preflight.')
        }
      })
      .catch((err) => {
        if (!isMounted) return
        setPreflightError(err instanceof Error ? err.message : 'Error generating preflight.')
      })

    return () => {
      isMounted = false
      clearTimeout(focusTimer)
    }
  }, [isOpen])

  // Countdown timer logic
  useEffect(() => {
    if (!isOpen || !canStartCountdown || countdownSeconds === 0) {
      return
    }

    const interval = setInterval(() => {
      setCountdownRemaining((prev) => {
        const current = prev ?? countdownSeconds
        if (current <= 1) {
          clearInterval(interval)
          return 0
        }
        return current - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isOpen, canStartCountdown, countdownSeconds])

  if (!isOpen) return null

  const handleDownloadBackup = () => {
    if (!preflightSummary) return

    try {
      const blob = new Blob([preflightSummary.jsonString], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = preflightSummary.filename
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)

      setBackupDownloaded(true)
    } catch {
      setErrorMessage('Browser blocked backup download. Please verify file download permissions.')
    }
  }

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked
    setUserAcknowledged(checked)
    setCountdownRemaining(null)
    if (checked) {
      preflightSessionRef.current.acknowledgeSavedBackup()
    }
  }

  const handlePhraseChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTypedPhrase(e.target.value)
    setCountdownRemaining(null)
  }

  const handleExecuteReset = async () => {
    if (isExecutingReset) return
    setIsExecutingReset(true)
    setErrorMessage(null)

    try {
      const repo = getProgressRepository()

      // Mandatory freshness revalidation immediately prior to destructive execution
      const currentEnvelope = await repo.exportBackupEnvelope()
      const session = preflightSessionRef.current

      if (!session.canProceedWithDestructiveReset(currentEnvelope)) {
        setErrorMessage(
          'Learning records were modified after the backup preflight was generated. For your safety, the reset was aborted. Please re-download a fresh backup.',
        )
        setIsExecutingReset(false)
        setCountdownRemaining(null)
        setUserAcknowledged(false)
        return
      }

      // Execute atomic reset
      await repo.clearAllLearnerData()
      setIsExecutingReset(false)
      onSuccess()
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Database reset failed. Your records remain safe and unmodified.',
      )
      setIsExecutingReset(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      if (!isExecutingReset) onCancel()
    }
  }

  return (
    <div
      className="reset-dialog-backdrop"
      onClick={isExecutingReset ? undefined : onCancel}
      data-testid="reset-all-data-backdrop"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="reset-all-title"
        aria-describedby="reset-all-desc"
        className="reset-confirm-dialog"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
        data-testid="reset-all-data-dialog"
      >
        <div className="reset-dialog-scope-badge badge-danger">Danger Zone &bull; Tier 4</div>
        <h3 id="reset-all-title" className="reset-dialog-title">
          Reset All Learning Data
        </h3>
        <p id="reset-all-desc" className="reset-dialog-message">
          This operation permanently erases all progress checkmarks, practice attempts, and scheduled reviews on this device. Appearance preferences and theme presets are strictly preserved.
        </p>

        {/* Step 1: Preflight Backup Summary */}
        <div className="preflight-summary-box">
          <span className="reset-details-heading">Step 1 &bull; Mandatory Pre-Reset Backup</span>
          {isGeneratingPreflight ? (
            <p className="reset-dialog-message">Generating verified backup snapshot...</p>
          ) : preflightSummary ? (
            <div style={{ marginTop: '0.5rem' }}>
              <div className="preflight-meta-row">
                <span>Published Lesson Activities:</span>
                <strong>{preflightSummary.lessonActivitiesCount}</strong>
              </div>
              <div className="preflight-meta-row">
                <span>Formative Practice Attempts:</span>
                <strong>{preflightSummary.attemptEventsCount}</strong>
              </div>
              <div className="preflight-meta-row">
                <span>Spaced Review Schedules:</span>
                <strong>{preflightSummary.spacedReviewsCount}</strong>
              </div>
              <div className="preflight-meta-row">
                <span>Backup Archive Size:</span>
                <span>{(preflightSummary.byteSize / 1024).toFixed(1)} KB</span>
              </div>
              <div style={{ marginTop: '0.75rem' }}>
                <button
                  type="button"
                  className="button button-secondary button-sm"
                  onClick={handleDownloadBackup}
                  data-testid="preflight-download-btn"
                >
                  {backupDownloaded ? '✓ Re-download Backup JSON' : 'Download Backup JSON'}
                </button>
              </div>
            </div>
          ) : (
            <div className="reset-dialog-error" role="alert">
              {preflightError || 'Backup preflight unavailable.'}
            </div>
          )}
        </div>

        {/* Step 2: Acknowledgment Checkbox */}
        <label className="ack-checkbox-label">
          <input
            type="checkbox"
            className="ack-checkbox-input"
            checked={userAcknowledged}
            onChange={handleCheckboxChange}
            disabled={!preflightSummary || isExecutingReset}
            data-testid="preflight-ack-checkbox"
          />
          <span>
            I have downloaded and verified my backup JSON file and acknowledge that my learning records will be erased.
          </span>
        </label>

        {/* Step 3: Typed Phrase Confirmation */}
        <div className="phrase-input-group">
          <label htmlFor="confirm-phrase-input" className="phrase-input-label">
            Step 2 &bull; Type <code>{REQUIRED_CONFIRM_PHRASE}</code> to confirm:
          </label>
          <input
            id="confirm-phrase-input"
            type="text"
            className="phrase-input-field"
            value={typedPhrase}
            onChange={handlePhraseChange}
            placeholder={REQUIRED_CONFIRM_PHRASE}
            disabled={!userAcknowledged || isExecutingReset}
            data-testid="confirm-phrase-input"
            autoComplete="off"
            spellCheck="false"
          />
        </div>

        {errorMessage && (
          <div className="reset-dialog-error" role="alert">
            {errorMessage}
          </div>
        )}

        {/* Actions */}
        <div className="reset-dialog-actions">
          <button
            type="button"
            ref={cancelBtnRef}
            className="button button-secondary reset-cancel-btn"
            onClick={onCancel}
            disabled={isExecutingReset}
            data-testid="cancel-reset-all-btn"
          >
            Cancel
          </button>
          <button
            type="button"
            className="button button-primary reset-confirm-btn"
            onClick={handleExecuteReset}
            disabled={!canConfirm}
            data-testid="confirm-reset-all-btn"
          >
            {isExecutingReset
              ? 'Resetting...'
              : effectiveCountdown !== null && effectiveCountdown > 0
                ? `Confirm Reset (${effectiveCountdown}s)`
                : 'Confirm Reset All Data'}
          </button>
        </div>
      </div>
    </div>
  )
}
