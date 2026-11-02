import { AppearancePicker } from '../components/theme/AppearancePicker'

export function SettingsView() {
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
          PlacementOS 2.0 is designed on local-first principles. Appearance preferences are stored on your device. Learning records will be stored locally (not transmitted remotely) once lesson content is available in M3.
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
            Unlike traditional platforms that demand an email and lock your learning records behind corporate databases, PlacementOS stores your state on your device (with an IndexedDB transactional adapter coming in M3).
          </p>
          <div className="storage-status-row">
            <span className="status-label">Current Storage Mode:</span>
            <span className="status-value">Local Storage active for appearance preference only. Learning state is stateless until M3.</span>
          </div>
        </div>

        <div className="settings-card">
          <h2 className="settings-card-title">JSON Data Portability (M3 Architecture)</h2>
          <p className="settings-card-desc">
            You will be able to export your complete event ledger, reading positions, and verified exercise attempts into a standard, transparent JSON file. You will also be able to import backups into any supported browser.
          </p>
          <div className="button-group-disabled">
            <button type="button" className="button button-disabled" disabled aria-disabled="true">
              Export Learning Ledger (Arrives in M3)
            </button>
            <button type="button" className="button button-disabled" disabled aria-disabled="true">
              Import Backup Snapshot (Arrives in M3)
            </button>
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
