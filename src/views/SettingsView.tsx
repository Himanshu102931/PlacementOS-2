import { useRef, useState } from 'react'
import { AppearancePicker } from '../components/theme/AppearancePicker'
import { getProgressRepository } from '../storage/progressRepository'
import { validateAndSanitizeBackupEnvelope } from '../storage/validation'
import { isDestructiveResetRolloutEnabled } from '../storage'
import { ResetAllDataModal } from '../components/dialogs/ResetAllDataModal'
import { FactoryResetModal } from '../components/dialogs/FactoryResetModal'

export function SettingsView() {
  const [isDurable] = useState<boolean>(() => getProgressRepository().isStorageAvailable())
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null)
  const [isResetAllModalOpen, setIsResetAllModalOpen] = useState(false)
  const [isFactoryResetModalOpen, setIsFactoryResetModalOpen] = useState(false)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const isDangerZoneUnlocked = isDestructiveResetRolloutEnabled()

  const handleExport = async () => {
    try {
      const repo = getProgressRepository()
      const envelope = await repo.exportBackupEnvelope()
      const jsonString = JSON.stringify(envelope, null, 2)
      const blob = new Blob([jsonString], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      const dateStr = new Date().toISOString().split('T')[0]
      a.href = url
      a.download = `placementos-backup-${dateStr}.json`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)

      setFeedback({
        type: 'success',
        message: `Export successful! Saved snapshot with ${envelope.lessonActivities.length} lesson activities, ${envelope.attemptEvents.length} practice attempts, and ${envelope.reviewRecords.length} reviews.`,
      })
    } catch {
      setFeedback({
        type: 'error',
        message: 'Failed to generate backup export. Browser storage may be restricted.',
      })
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = async (event) => {
      try {
        const text = event.target?.result as string
        const parsed = JSON.parse(text)

        // Validate complete envelope before altering any records
        const validation = validateAndSanitizeBackupEnvelope(parsed)
        if (!validation.valid || !validation.envelope) {
          setFeedback({
            type: 'error',
            message: `Restore aborted: ${validation.error || 'Invalid backup structure.'}`,
          })
          return
        }

        const env = validation.envelope
        const confirmMsg =
          `This action will replace your current local progress with the backup snapshot:\n\n` +
          `• Exported At: ${new Date(env.exportedAt).toLocaleString()}\n` +
          `• Published Lesson Activities: ${env.lessonActivities.length}\n` +
          `• Practice Attempts: ${env.attemptEvents.length}\n` +
          `• Spaced Revision Records: ${env.reviewRecords.length}\n\n` +
          `Do you want to proceed with this restore?`

        if (!window.confirm(confirmMsg)) {
          setFeedback(null)
          return
        }

        const repo = getProgressRepository()
        const result = await repo.importBackupEnvelope(env)

        if (result.success) {
          setFeedback({
            type: 'success',
            message: `Restore complete! Successfully restored ${result.importedActivitiesCount} lesson activities, ${result.importedAttemptsCount} practice attempts, and ${result.importedReviewsCount} scheduled reviews.`,
          })
        } else {
          setFeedback({
            type: 'error',
            message: `Restore failed: ${result.error || 'Transaction could not be completed.'}`,
          })
        }
      } catch {
        setFeedback({
          type: 'error',
          message: 'Failed to parse JSON backup file. Ensure the file is a valid PlacementOS backup export.',
        })
      } finally {
        if (fileInputRef.current) {
          fileInputRef.current.value = ''
        }
      }
    }

    reader.readAsText(file)
  }

  return (
    <article className="view settings-view">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <a href="#/">Welcome</a>
        <span aria-hidden="true">&rsaquo;</span>
        <span aria-current="page">Settings</span>
      </nav>

      <div className="view-header">
        <span className="view-pill">Data &amp; Privacy (P14 &ndash; P16)</span>
        <h1 className="view-title">
          Settings &amp; Data Transparency
        </h1>
        <p className="view-lead">
          PlacementOS 2.0 is designed on local-first principles. Appearance preferences and learning progress records are stored privately on your device via native IndexedDB. Zero accounts, cloud databases, or third-party tracking.
        </p>
      </div>

      <div className="settings-cards-list">
        {/* Appearance & Theme (P14) */}
        <div className="settings-card">
          <h2 className="settings-card-title">Appearance &amp; Accessibility (P14)</h2>
          <p className="settings-card-desc">
            Choose your preferred workspace design preset and appearance mode. <strong>Follow Operating System</strong> automatically matches your device&apos;s OS appearance within the selected design family. Your preference is safely stored on this device and remains strictly isolated from learning records.
          </p>
          <AppearancePicker inline idPrefix="settings-appearance" />
        </div>

        <div className="settings-card">
          <h2 className="settings-card-title">Local-First Storage Philosophy</h2>
          <p className="settings-card-desc">
            Unlike traditional platforms that demand an email and lock your learning records behind corporate databases, PlacementOS stores your state directly on your device.
          </p>
          <div className="storage-status-row">
            <span className="status-label">Current Storage Mode:</span>
            <span className="status-value">
              {isDurable
                ? 'Native browser IndexedDB active (Private local-first database on this device)'
                : 'Temporary In-Memory Session (IndexedDB restricted or unavailable)'}
            </span>
          </div>
        </div>

        <div className="settings-card">
          <h2 className="settings-card-title">JSON Data Portability (M3 Architecture)</h2>
          <p className="settings-card-desc">
            Export your complete event ledger, reading positions, and practice attempts into a standard, transparent JSON file. You can restore backups into any supported browser without an internet connection.
          </p>

          {feedback && (
            <div
              className={`notice-banner ${feedback.type === 'error' ? 'notice-danger' : ''}`}
              role={feedback.type === 'error' ? 'alert' : 'status'}
              style={{ marginBottom: '1rem' }}
            >
              <div className="notice-badge" aria-hidden="true">
                {feedback.type === 'success' ? 'Backup Operation Complete' : 'Restore Notice'}
              </div>
              <p className="notice-text">{feedback.message}</p>
            </div>
          )}

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <button
              type="button"
              className="button button-primary button-sm"
              onClick={handleExport}
            >
              Export Learning Ledger (JSON)
            </button>

            <button
              type="button"
              className="button button-secondary button-sm"
              onClick={() => fileInputRef.current?.click()}
            >
              Restore from Backup JSON...
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              style={{ display: 'none' }}
              aria-label="Upload PlacementOS backup JSON file"
              onChange={handleFileChange}
            />
          </div>
        </div>

        <div className="settings-card">
          <h2 className="settings-card-title">Privacy &amp; Telemetry Notice</h2>
          <p className="settings-card-desc">
            Zero telemetry. Zero advertising trackers. Zero analytics scripts. You can use PlacementOS completely offline without an active internet connection after loading the application shell.
          </p>
        </div>

        {/* Danger Zone &bull; Destructive Data Controls (M4-A2 Task 01B) */}
        <div className="settings-card" data-testid="danger-zone-card" style={{ borderColor: 'rgba(239, 68, 68, 0.4)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <span className="reset-dialog-scope-badge badge-danger">Danger Zone</span>
            <h2 className="settings-card-title" style={{ margin: 0, color: 'var(--color-ink)' }}>
              Destructive Reset Controls
            </h2>
          </div>
          <p className="settings-card-desc">
            Permanently clear local progress or reset the entire application on this device. These actions require explicit JSON backup preflight downloads, verified user acknowledgments, typed confirmation phrases, and mandatory cancellation delays.
          </p>

          {!isDangerZoneUnlocked ? (
            <div
              className="notice-banner"
              role="status"
              style={{ marginTop: '0.75rem', marginBottom: '0.75rem' }}
              data-testid="danger-zone-gated-notice"
            >
              <div className="notice-badge" aria-hidden="true">
                Safety Notice
              </div>
              <p className="notice-text">
                Permanent data reset and application re-initialization features are temporarily unavailable while undergoing safety and reliability audits.
              </p>
            </div>
          ) : (
            <div
              className="notice-banner notice-warning"
              role="status"
              style={{ marginTop: '0.75rem', marginBottom: '0.75rem' }}
              data-testid="danger-zone-unlocked-notice"
            >
              <div className="notice-badge" aria-hidden="true">
                Test Mode Active
              </div>
              <p className="notice-text">
                Destructive reset controls are unlocked for testing. Backups must be downloaded and verified prior to executing any reset.
              </p>
            </div>
          )}

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center', marginTop: '0.75rem' }}>
            <button
              type="button"
              className="button button-outline button-sm"
              style={{ borderColor: 'var(--color-error, #ef4444)', color: 'var(--color-error, #ef4444)' }}
              onClick={() => setIsResetAllModalOpen(true)}
              disabled={!isDangerZoneUnlocked}
              title={!isDangerZoneUnlocked ? 'Temporarily unavailable pending safety verification' : 'Reset All Learning Data'}
              data-testid="reset-all-data-btn"
            >
              Reset All Learning Data...
            </button>

            <button
              type="button"
              className="button button-outline button-sm"
              style={{ borderColor: 'var(--color-error, #ef4444)', color: 'var(--color-error, #ef4444)' }}
              onClick={() => setIsFactoryResetModalOpen(true)}
              disabled={!isDangerZoneUnlocked}
              title={!isDangerZoneUnlocked ? 'Temporarily unavailable pending safety verification' : 'Factory Reset Application'}
              data-testid="factory-reset-btn"
            >
              Factory Reset Application...
            </button>
          </div>
        </div>
      </div>

      {/* Destructive Confirmation Modals */}
      <ResetAllDataModal
        isOpen={isResetAllModalOpen}
        onCancel={() => setIsResetAllModalOpen(false)}
        onSuccess={() => {
          setIsResetAllModalOpen(false)
          setFeedback({
            type: 'success',
            message: 'All learning records have been reset. Profile restored to anonymous baseline.',
          })
        }}
      />

      <FactoryResetModal
        isOpen={isFactoryResetModalOpen}
        onCancel={() => setIsFactoryResetModalOpen(false)}
        onSuccess={() => {
          setIsFactoryResetModalOpen(false)
          setFeedback({
            type: 'success',
            message: 'Application has been restored to factory baseline. All PlacementOS data was cleared.',
          })
        }}
      />

      <div className="view-actions">
        <a href="#/" className="button button-secondary">
          &larr; Return to Welcome
        </a>
      </div>
    </article>
  )
}
