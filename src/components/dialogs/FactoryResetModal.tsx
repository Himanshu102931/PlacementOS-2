import { useEffect, useRef, useState } from 'react'
import {
  BackupPreflightSession,
  factoryResetPlacementOS,
  generateBackupPreflight,
  getProgressRepository,
  type BackupPreflightSummary,
} from '../../storage'
import './dialogs.css'

export interface FactoryResetModalProps {
  isOpen: boolean
  countdownSeconds?: number
  onSuccess: () => void
  onCancel: () => void
}

const REQUIRED_FACTORY_PHRASE = 'FACTORY RESET'
const DEFAULT_COUNTDOWN_SECONDS = 5

export function FactoryResetModal({
  isOpen,
  countdownSeconds = DEFAULT_COUNTDOWN_SECONDS,
  onSuccess,
  onCancel,
}: FactoryResetModalProps) {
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
  const phraseMatches = typedPhrase.trim() === REQUIRED_FACTORY_PHRASE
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

  // 5-second countdown logic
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

  const handleExecuteFactoryReset = async () => {
    if (isExecutingReset) return
    setIsExecutingReset(true)
    setErrorMessage(null)

    try {
      const repo = getProgressRepository()
      const currentEnvelope = await repo.exportBackupEnvelope()
      const session = preflightSessionRef.current

      if (!session.canProceedWithDestructiveReset(currentEnvelope)) {
        setErrorMessage(
          'Learning records were modified after the backup preflight was generated. For your safety, factory reset was aborted. Please re-download a fresh backup.',
        )
        setIsExecutingReset(false)
        setCountdownRemaining(null)
        setUserAcknowledged(false)
        return
      }

      // Execute factory reset with suppression of immediate reload in test environments
      const result = await factoryResetPlacementOS({ suppressReload: true })

      if (!result.success) {
        setErrorMessage(
          result.error ||
            'Factory reset could not complete because an open tab blocked database deletion.',
        )
        setIsExecutingReset(false)
        return
      }

      setIsExecutingReset(false)
      onSuccess()
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Factory reset failed. Storage was not corrupted.',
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
      data-testid="factory-reset-backdrop"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="factory-reset-title"
        aria-describedby="factory-reset-desc"
        className="reset-confirm-dialog"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
        data-testid="factory-reset-dialog"
      >
        <div className="reset-dialog-scope-badge badge-danger">Danger Zone &bull; Tier 5</div>
        <h3 id="factory-reset-title" className="reset-dialog-title">
          Factory Reset Application
        </h3>
        <p id="factory-reset-desc" className="reset-dialog-message">
          Completely restores PlacementOS 2.0 to its original uninstalled state. All databases, preferences, and cached assets belonging to PlacementOS will be eradicated.
        </p>

        {/* Step 1: Preflight Backup Summary */}
        <div className="preflight-summary-box">
          <span className="reset-details-heading">Step 1 &bull; Mandatory Pre-Reset Backup</span>
          {isGeneratingPreflight ? (
            <p className="reset-dialog-message">Generating verified backup snapshot...</p>
          ) : preflightSummary ? (
            <div style={{ marginTop: '0.5rem' }}>
              <div className="preflight-meta-row">
                <span>Total Learning Records:</span>
                <strong>
                  {preflightSummary.lessonActivitiesCount + preflightSummary.attemptEventsCount} items
                </strong>
              </div>
              <div className="preflight-meta-row">
                <span>Backup Archive:</span>
                <span>{(preflightSummary.byteSize / 1024).toFixed(1)} KB</span>
              </div>
              <div style={{ marginTop: '0.75rem' }}>
                <button
                  type="button"
                  className="button button-secondary button-sm"
                  onClick={handleDownloadBackup}
                  data-testid="factory-preflight-download-btn"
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
            data-testid="factory-preflight-ack-checkbox"
          />
          <span>
            I have downloaded and verified my backup JSON file and understand that all PlacementOS data, themes, and caches will be eradicated.
          </span>
        </label>

        {/* Step 3: Typed Phrase Confirmation */}
        <div className="phrase-input-group">
          <label htmlFor="factory-confirm-phrase-input" className="phrase-input-label">
            Step 2 &bull; Type <code>{REQUIRED_FACTORY_PHRASE}</code> to confirm:
          </label>
          <input
            id="factory-confirm-phrase-input"
            type="text"
            className="phrase-input-field"
            value={typedPhrase}
            onChange={handlePhraseChange}
            placeholder={REQUIRED_FACTORY_PHRASE}
            disabled={!userAcknowledged || isExecutingReset}
            data-testid="factory-confirm-phrase-input"
            autoComplete="off"
            spellCheck="false"
          />
        </div>

        <div className="reset-dialog-details">
          <span className="reset-details-heading">Origin Isolation &amp; Safety:</span>
          <p className="reset-preservation-note" style={{ fontStyle: 'normal' }}>
            ✓ Strictly Preserves third-party or unrelated keys on this origin.
          </p>
          <p className="reset-preservation-note" style={{ fontStyle: 'normal' }}>
            A nonpersonal coordination key (<code>placementos_factory_reset_epoch</code>) is retained in localStorage to notify other open browser tabs and prevent accidental database resurrection.
          </p>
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
            data-testid="cancel-factory-reset-btn"
          >
            Cancel
          </button>
          <button
            type="button"
            className="button button-primary reset-confirm-btn"
            onClick={handleExecuteFactoryReset}
            disabled={!canConfirm}
            data-testid="confirm-factory-reset-btn"
          >
            {isExecutingReset
              ? 'Resetting...'
              : effectiveCountdown !== null && effectiveCountdown > 0
                ? `Confirm Factory Reset (${effectiveCountdown}s)`
                : 'Confirm Factory Reset'}
          </button>
        </div>
      </div>
    </div>
  )
}
