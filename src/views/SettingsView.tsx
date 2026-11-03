import { useRef, useState } from 'react'
import { AppearancePicker } from '../components/theme/AppearancePicker'
import { getProgressRepository } from '../storage/progressRepository'
import { validateAndSanitizeBackupEnvelope } from '../storage/validation'

export function SettingsView() {
  const [isDurable] = useState<boolean>(() => getProgressRepository().isStorageAvailable())
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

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
      </div>

      <div className="view-actions">
        <a href="#/" className="button button-secondary">
          &larr; Return to Welcome
        </a>
      </div>
    </article>
  )
}
