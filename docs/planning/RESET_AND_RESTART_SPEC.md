# PlacementOS 2.0 — Reset and Restart Architecture Specification
**Document ID**: SPEC-DATA-RESET-01  
**Status**: APPROVED DESIGN SPECIFICATION (PLANNING ONLY FOR M4-A1; EXECUTION IN M4-A2)  
**Target Milestone**: M4-A2 Opening Platform Task (Immediately following Commit #7)  
**Governing Authority**: `docs/research-baseline/02_SPECIFICATIONS/ARCHITECTURE_AND_DATA_CONTRACT.md`  
**Security & Data Safety Principles**: Non-destructive defaults, explicit learner consent, immutable audit provenance, multi-tab coordination, and offline transactional rollbacks.

---

## 1. Executive Summary & Pedagogical Context

A core pedagogical insight from interactive developer platforms like Boot.dev and The Odin Project is that **learning is non-linear and iterative**. Learners frequently wish to re-attempt challenging modules, reset practice checks after weeks of study, or start a new career pathway with a clean slate. 

However, in PlacementOS 2.0, learning progress is stored **locally first** in learner-controlled IndexedDB tables and local storage. Because there is no centralized remote authority to restore wiped data if an accidental click occurs, our reset architecture must enforce rigorous safety guarantees, explicit confirmation tiers, automated backup prompts, and strict cryptographic audit boundaries.

This specification formalizes the **5 distinct reset and restart scopes**, their database lifecycle mutations, their UX touchpoints, and the transactional rollbacks required when implementation begins in M4-A2.

---

## 2. The Five Tiered Scopes of Reset & Restart

| Tier | Scope Name | Trigger Location | Target Mutations | Retained Evidence | Confirmation Barrier |
|---|---|---|---|---|---|
| **Tier 1** | **Restart Single Lesson** | Lesson bottom navigation / auxiliary options menu | Clears `learnerReportedCompleted` and current check selections for target `lessonId` | Strictly preserves lifetime `visitCount`, `studyMarkCount`, and immutable historical `AttemptEventRecord` audit entries (Tier 3) | Single-click modal with explicit description (already established via Unmark Dialog) |
| **Tier 2** | **Restart Module / Course** | Course Syllabus (`#/paths/:id`) module header menu | Resets completion state and active attempt selections for all canonical lessons within the specified module ID (e.g. `CM-001`) | Strictly preserves user registration, spaced review queue schedules, and immutable historical audit ledger | Explicit confirmation modal listing count of affected lessons |
| **Tier 3** | **Restart Career Pathway** | Paths View (`#/paths`) pathway card action | Clears pathway enrollment and active roadmap milestone pointer | Strictly preserves historical diagnostic baseline scores, diagnostic attempt evidence, universal CS Foundations lesson completions, and global user profile | Explicit confirmation modal showing pathway name and affected outcomes |
| **Tier 4** | **Reset All Learning Data** | Settings View (`#/settings`) — Dedicated "Danger Zone" | Wipes all lesson activity, spaced review decks, attempt events, streaks, and diagnostic records | Preserves UI theme preference, display scale, and accessibility settings | **Mandatory Pre-Reset JSON Backup Export** + Typed confirmation phrase: `RESET ALL DATA` |
| **Tier 5** | **Factory Reset Application** | Settings View (`#/settings`) — Advanced System Control | Completely purges PlacementOS-owned IndexedDB databases (`placementos_progress_db`, `placementos_catalog_db`), clears `placementos_*` keys in `localStorage` and `sessionStorage`, unregisters PlacementOS service workers, and purges PlacementOS CacheStorage | None (complete restore of PlacementOS application to pristine initial state; leaves non-PlacementOS storage untouched) | **Mandatory Pre-Reset JSON Backup Export** + Double-typed confirmation phrase: `FACTORY RESET` + 5-second countdown |

---

## 3. Scope Details & Database Lifecycle Mutations

### Scope 1: Restart Single Lesson
- **Status**: PLANNED FOR M4-A2 (Not implemented in M4-A1).
- **Purpose**: A learner wants to re-read and re-solve an individual lesson from scratch without claiming premature completion.
- **Affected Tables**: `lessonActivities` table in IndexedDB.
- **State Changes**:
  - `learnerReportedCompleted` -> `false`
  - `learnerCompletedAt` -> `null`
  - `lastAccessedAt` -> current ISO timestamp
  - `visitCount` -> incremented by 1 (or preserved)
  - `studyMarkCount` -> strictly preserved (never decremented)
- **Immutable Attempt History**: Formative attempts in `attemptEvents` are strictly NEVER deleted; a new attempt event with `action: 'restart'` is appended for honest longitudinal provenance.

### Scope 2: Restart Module / Course
- **Status**: PLANNED FOR M4-A2 (Not implemented in M4-A1).
- **Purpose**: A learner completes a topic like "CM-010: Bitwise Operations", steps away for a month, and wants to work through the entire module again.
- **Affected Tables**: `lessonActivities` filtered by `moduleId === targetModuleId`.
- **State Changes**:
  - Sets `learnerReportedCompleted = false` across all member lessons in a single atomic transaction.
  - Resets active formative check selections in memory.
  - Updates module-level completion aggregations in memory.
  - Immutable attempts in `attemptEvents` remain completely preserved.

### Scope 3: Restart Career Pathway
- **Status**: PLANNED FOR M4-A2 (Not implemented in M4-A1).
- **Purpose**: A learner who initially explored "Frontend Engineering" decides to switch focus or re-take the pathway diagnostics from day one.
- **Affected Tables**: `learnerProfiles` and pathway milestone registries.
- **State Changes**:
  - Unlinks active pathway ID or resets `enrolledAt` and `completedMilestoneIds`.
  - Resets current pathway progress pointer.
  - Leaves core CS Foundations progress intact so foundational lessons do not need to be artificially re-done.
  - Historical diagnostic assessments, baseline test attempts, and reasoning evidence in `attemptEvents` and `diagnosticResults` are strictly preserved as immutable longitudinal history.

### Scope 4: Reset All Learning Data
- **Status**: PLANNED FOR M4-A2 (Not implemented in M4-A1).
- **Purpose**: A fresh start for a new academic semester or job hunt cycle.
- **Affected Tables**: `lessonActivities`, `attemptEvents`, `spacedReviews`, `diagnosticResults`, `learningStreaks`.
- **State Changes**:
  - Truncates learning evidence stores in PlacementOS IndexedDB.
  - Leaves `placementos_theme_preset` and user interface preferences intact in `localStorage`.

### Scope 5: Factory Reset Application
- **Status**: PLANNED FOR M4-A2 (Not implemented in M4-A1).
- **Purpose**: Complete reset for troubleshooting, device transfer, or clean re-installation.
- **Affected Stores**: Strictly PlacementOS-owned storage only:
  - Deletes `placementos_progress_db` and `placementos_catalog_db` via `indexedDB.deleteDatabase()`.
  - Removes all `placementos_*` keys from `localStorage` and `sessionStorage` (does NOT clear unrelated third-party keys).
  - Unregisters PlacementOS service worker registrations and purges PlacementOS CacheStorage caches.
  - Automatic redirect to `#/` with clean bootstrap.

---

## 4. Multi-Tab Safety & Transactional Guarantees

1. **BroadcastChannel Synchronization**:
   - Resets broadcast a structured event across `placementos_sync_channel`:
     ```typescript
     interface ResetBroadcastMessage {
       type: 'RESET_TRIGGERED'
       scope: 'lesson' | 'module' | 'pathway' | 'all-data' | 'factory'
       targetId?: string
       timestamp: string
     }
     ```
   - All open browser tabs listen to this channel and immediately refresh in-memory state or prompt the user to reload, preventing stale buffer overwrites.

2. **Atomic IndexedDB Transactions**:
   - Scope 2, Scope 3, and Scope 4 resets execute inside a single `readwrite` IndexedDB transaction across all affected object stores.
   - If an error occurs on any single store deletion, `transaction.abort()` is called immediately, leaving the learner's database completely intact without partial corruption.

3. **Mandatory Backup Safeguard**:
   - For Tier 4 and Tier 5 resets, the UI modal will automatically trigger a download of `PlacementOS_Backup_[TIMESTAMP].json` containing the full database dump BEFORE enabling the confirmation input.
   - The confirmation button remains disabled until the export blob is successfully generated.

---

## 5. UI Implementation Wireframe & Placement (M4-A2)

### A. Settings View "Danger Zone" (Tier 4 & 5)
```
+--------------------------------------------------------------------------+
| Settings > Data & Privacy > Reset Controls                              |
+--------------------------------------------------------------------------+
| [!] Danger Zone                                                          |
| These actions permanently alter or erase your local learning evidence.  |
|                                                                          |
| Reset Learning Progress                                  [ Reset All... ]|
| Clears all lesson checkmarks, attempts, and review decks.                |
| Retains your theme and display settings.                                 |
|                                                                          |
| Factory Reset Application                               [ Factory Reset ]|
| Erases all data, databases, and cached offline assets.                   |
+--------------------------------------------------------------------------+
```

### B. Typed Confirmation Modal (Tier 4 Example)
```
+--------------------------------------------------------------------------+
| Confirm Full Learning Data Reset                                         |
+--------------------------------------------------------------------------+
| You are about to erase:                                                  |
| - 80 lesson progress checkmarks                                          |
| - 142 formative practice attempt records                                 |
| - 38 scheduled spaced reviews                                            |
|                                                                          |
| [ Download Backup JSON ] (Downloaded: PlacementOS_Backup_20261104.json)  |
|                                                                          |
| To confirm, type "RESET ALL DATA" below:                                 |
| [ RESET ALL DATA_______________________________ ]                        |
|                                                                          |
| [ Cancel ]                                         [ Confirm Reset (3s) ]|
+--------------------------------------------------------------------------+
```

---

## 6. Execution Roadmap & Gate Invariant

- **M4-A1 Task 11.2 (Current)**: Architectural specification authored, reviewed, and published. **NO destructive database code or reset buttons executed.**
- **M4-A1 Checkpoint Commit #7**: 80-outcome curriculum milestone accepted and locked by owner.
- **M4-A2 Task 01 (Opening Task)**: Implement the Tier 1-5 reset storage handlers, multi-tab sync, typed confirmation dialogs, and automated backup exports with 100% unit and browser test coverage.

