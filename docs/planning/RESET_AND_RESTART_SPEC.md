# PlacementOS 2.0 — Reset and Restart Architecture Specification
- **Document ID**: SPEC-DATA-RESET-01
- **Status**: APPROVED DESIGN SPECIFICATION (PLATFORM FOUNDATION IMPLEMENTED IN M4-A2 TASK 01A; RACE-CONDITION HARDENED IN TASK 01A.1; UI DEFERRED TO TASK 01B)
- **Target Milestone**: M4-A2 Task 01A (Safe Storage Foundation), Task 01A.1 (Race-Condition Hardening & Scope Verification) & Task 01B (Safe UI Integration)
- **Governing Authority**: `docs/research-baseline/02_SPECIFICATIONS/ARCHITECTURE_AND_DATA_CONTRACT.md`
- **Security & Data Safety Principles**: Non-destructive defaults, explicit learner consent, immutable audit provenance, multi-tab coordination, persistent generation guards, and offline transactional rollbacks.

---

## 1. Executive Summary & Pedagogical Context

A core pedagogical insight from interactive developer platforms like Boot.dev and The Odin Project is that **learning is non-linear and iterative**. Learners frequently wish to re-attempt challenging modules, reset practice checks after weeks of study, or start a new career pathway with a clean slate.

However, in PlacementOS 2.0, learning progress is stored **locally first** in learner-controlled IndexedDB tables and local storage. Because there is no centralized remote authority to restore wiped data if an accidental click occurs, our reset architecture must enforce rigorous safety guarantees, explicit confirmation tiers, automated backup prompts, persistent epoch validation, and strict cryptographic audit boundaries.

This specification formalizes the **5 distinct reset and restart scopes**, their database lifecycle mutations, their UX touchpoints, and the transactional rollbacks required in M4-A2.

---

## 2. Authoritative Database & Store Registry

The authoritative native browser database for PlacementOS 2.0 is:

- **Database Name**: `placementos_learning_records`
- **Current Storage Version**: `1`
- **Application Storage Version**: `2.0.0-m3`

### Authoritative Object Stores (5 Stores):
1. **`profile`** (`keyPath: 'id'`): Anonymous local learner profile (`id: 'default'`). Stores voluntary `selectedPathId`, `lastVisitedLessonId`, and visit timestamps. Zero PII.
2. **`lesson_activity`** (`keyPath: 'lessonId'`): Lesson reading and engagement activity state (`visitCount`, `studyMarkCount`, `learnerReportedCompleted`, `learnerReportedCompletedAt`, `completedSections`, `resetCount`, `lastResetAt`, `updatedAt`).
3. **`attempt_events`** (`keyPath: 'eventId'`, indexes: `by_lesson`, `by_attemptedAt`): Immutable formative practice attempt ledger tracking exact assistance level, hints used, selected options, correctness, and pedagogical evidence provenance tiers.
4. **`spaced_reviews`** (`keyPath: 'recordId'`, indexes: `by_topic`, `by_due`): Spaced retrieval schedules generated from authentic practice attempts using conservative retention intervals `[1, 3, 7, 14, 30]` days.
5. **`meta`** (`keyPath: 'key'`): Storage versioning, persistent reset generation (`global_reset_epoch`), and per-lesson/module invalidation metadata.

*Note on Non-Existent Stores*: Hypothetical stores such as `diagnosticResults`, `learningStreaks`, or catalog databases do not exist in the production storage layer. The curriculum catalog is compiled deterministically in memory (`src/data/curriculum/canonicalCatalog.ts`), not stored in IndexedDB.

---

## 3. The Five Tiered Scopes of Reset & Restart

| Tier | Scope Name | Trigger Location | Target Mutations | Retained Evidence | Confirmation Barrier |
|---|---|---|---|---|---|
| **Tier 1** | **Restart Single Lesson** | Lesson bottom navigation / options menu (`LessonReader.tsx`) | Clears `learnerReportedCompleted`, `learnerReportedCompletedAt`, `completedSections`, and active check option selections for target `lessonId` | Strictly preserves lifetime `visitCount`, `studyMarkCount`, and immutable historical `AttemptEventRecord` audit entries in `attempt_events` | Single-click modal with explicit explanation; initial focus on Cancel |
| **Tier 2** | **Restart Module / Course** | Course Syllabus (`#/paths/:id`) module header menu | Resets completion state and active attempt selections for all canonical lessons belonging to `moduleId` | Strictly preserves user profile, lifetime study counts, spaced review schedules, and immutable historical audit ledger | Explicit confirmation modal listing the exact count and titles of affected lessons |
| **Tier 3** | **Restart Career Pathway** | Paths View (`#/paths`) pathway card action | Clears pathway enrollment (`selectedPathId = null`) and active roadmap pointer | Strictly preserves universal CS Foundations lesson completions, study counts, and all historical attempt evidence | Explicit confirmation modal showing pathway name and clarifying shared foundations remain intact |
| **Tier 4** | **Reset All Learning Data** | Settings View (`#/settings`) — Dedicated "Danger Zone" | Truncates `lesson_activity`, `attempt_events`, and `spaced_reviews`; resets `profile` to defaults; increments `global_reset_epoch` in `meta` | Preserves UI theme preference, display scale, and accessibility settings in `localStorage` | **Mandatory Pre-Reset JSON Backup Preflight** + Typed confirmation phrase: `RESET ALL DATA` + 3s hold delay |
| **Tier 5** | **Factory Reset Application** | Settings View (`#/settings`) — Advanced System Control | Completely deletes `placementos_learning_records` IndexedDB database, removes `placementos_*` keys from `localStorage` and `sessionStorage`, unregisters PlacementOS service workers, and purges PlacementOS CacheStorage caches | None (complete restore of PlacementOS application to pristine initial state; strictly leaves non-PlacementOS storage untouched) | **Mandatory Pre-Reset JSON Backup Preflight** + Double-typed confirmation phrase: `FACTORY RESET` + 5s countdown delay |

---

## 4. Scope Details & Database Lifecycle Mutations

### Scope 1: Restart Single Lesson
- **Purpose**: A learner wants to re-read and re-solve an individual lesson from scratch without claiming premature completion.
- **Affected Store**: `lesson_activity` table in IndexedDB (`keyPath: 'lessonId'`).
- **State Changes**:
  - `learnerReportedCompleted` -> `false`
  - `learnerReportedCompletedAt` -> `null`
  - `completedSections` -> `[]`
  - `updatedAt` -> current ISO timestamp
  - `lastResetAt` -> current ISO timestamp
  - `resetCount` -> incremented by 1
- **Preservation Invariants**:
  - `visitCount` is strictly preserved (never decremented).
  - `studyMarkCount` is strictly preserved (never decremented).
  - Immutable attempts in `attempt_events` are strictly NEVER deleted or modified.
  - When the learner subsequently re-completes the lesson, `studyMarkCount` increments following existing transition rules.

### Scope 2: Restart Module / Course
- **Purpose**: A learner completes a topic like "CM-010: Bitwise Operations", steps away for a month, and wants to work through the entire module again.
- **Affected Store**: `lesson_activity` records where `moduleId === targetModuleId`.
- **State Changes**:
  - Sets `learnerReportedCompleted = false`, `learnerReportedCompletedAt = null`, `completedSections = []` across all member lessons in a single atomic transaction.
  - Updates `lastResetAt` and `resetCount` for affected member lessons.
  - Preserves profile, lifetime counters, and historical attempts in `attempt_events`.
- **Course Restart Boundary Protection**:
  - In PlacementOS 2.0, "courses" are organizational roadmap views across pathways rather than standalone isolated database silos. Universal CS Foundations modules are shared across multiple career pathways.
  - Invoking `restartCourse(courseId)` returns a typed `{ success: false, status: 'blocked', scope: 'course' }` result to prevent ambiguous side-effects or silent pathway unenrollment.
  - Learners are guided to use `restartPathway(pathId)` (which reconfigures active pathway choice while preserving foundational progress) or `restartModule(moduleId)` (which cleanly targets only one specific module).

### Scope 3: Restart Career Pathway
- **Purpose**: A learner who initially explored "Frontend Engineering" decides to switch focus or re-take the pathway from day one.
- **Affected Store**: `profile` store in IndexedDB.
- **State Changes**:
  - Sets `selectedPathId = null`.
  - Leaves core CS Foundations progress intact so foundational lessons do not need to be artificially re-done.
  - Historical formative practice attempts in `attempt_events` are strictly preserved as immutable longitudinal history.

### Scope 4: Reset All Learning Data
- **Purpose**: A fresh start for a new academic semester or job hunt cycle.
- **Affected Stores**: `lesson_activity`, `attempt_events`, `spaced_reviews`, `profile`, `meta`.
- **State Changes**:
  - Clears `lesson_activity`, `attempt_events`, and `spaced_reviews` within a **single atomic `readwrite` IndexedDB transaction**.
  - Resets `profile` to anonymous default (`id: 'default'`, `selectedPathId: null`, `lastVisitedLessonId: null`).
  - Increments `global_reset_epoch` in `meta` store (`generation = previous + 1`, `lastResetAt = now`).
  - Leaves UI visual preset (`placementos_theme`, `placementos_design_family`) intact in `localStorage`.

### Scope 5: Factory Reset Application
- **Purpose**: Complete reset for troubleshooting, device transfer, or clean re-installation.
- **Affected Stores**: Strictly PlacementOS-owned storage only:
  - Deletes `placementos_learning_records` via `window.indexedDB.deleteDatabase('placementos_learning_records')`.
  - Removes all `placementos_*` keys from `localStorage` and `sessionStorage`.
  - Unregisters PlacementOS service worker registrations and purges PlacementOS CacheStorage caches.
  - **Origin Isolation Invariant**: Indiscriminate `localStorage.clear()` or `sessionStorage.clear()` is strictly forbidden; third-party or unrelated keys on the origin remain untouched.
  - External JSON backups already downloaded to disk remain untouched.

---

## 5. Multi-Tab Safety, Persistent Generations & Stale-Write Prevention

1. **BroadcastChannel Synchronization**:
   - Resets broadcast a structured event across `placementos_sync_channel`:
     ```typescript
     interface ResetBroadcastMessage {
       type: 'RESET_TRIGGERED'
       scope: 'lesson' | 'module' | 'course' | 'pathway' | 'all-data' | 'factory'
       targetId?: string
       resetGeneration?: number
       timestamp: string
     }
     ```
   - All active browser tabs listen to this channel and refresh in-memory state or prompt the user, preventing stale buffer overwrites.

2. **Persistent Reset-Generation Invalidation & TOCTOU Elimination**:
   - BroadcastChannel is not sufficient by itself because backgrounded, suspended, or closed tabs miss real-time broadcast events.
   - The `meta` store persists `global_reset_epoch` (`{ key: 'global_reset_epoch', generation: number, lastResetAt: string }`).
   - Each adapter instance initializes with the current generation.
   - **TOCTOU (Time-of-Check to Time-of-Use) Elimination**: To eliminate concurrency gaps between checking generation and performing writes, all mutating operations execute inside `executeAtomicWriteTx([targetStore, STORES.META])`. The check on `meta.get('global_reset_epoch')` and the target store write occur within the **exact same atomic `readwrite` IndexedDB transaction**. If an all-data reset commits before or during the write, the transaction aborts with `StaleResetGenerationError`.
   - Stale tabs cannot overwrite or resurrect wiped records after an all-data reset.

3. **Factory Reset Epoch & Cross-Tab Version Change Coordination**:
   - Deleting the IndexedDB database also removes the `meta` store. To prevent a stale background tab from waking up and recreating a new empty database (defaulting to generation 1) and writing stale records, factory reset increments a persistent non-PII coordination marker `placementos_factory_reset_epoch` in `localStorage`.
   - When any tab connects to IndexedDB or attempts a write, it checks `getStoredFactoryResetEpoch()`. If the epoch has advanced beyond the session's factory epoch, the connection or write is rejected with `StaleResetGenerationError`.
   - **Connection Lock Prevention**: IndexedDB connections register `db.onversionchange = () => { db.close(); }`. When another tab initiates `indexedDB.deleteDatabase()`, existing tabs immediately close their connection, preventing the deletion request from hanging in the `onblocked` state.

4. **Atomic IndexedDB Transactions**:
   - Scope 4 resets execute inside a single `readwrite` IndexedDB transaction across all affected object stores (`[profile, lesson_activity, attempt_events, spaced_reviews, meta]`).
   - If an error occurs on any single store clear, `transaction.abort()` is invoked immediately, leaving the database completely intact without partial corruption.
   - No asynchronous code or promise awaiting is placed between IndexedDB request dispatches to avoid premature transaction auto-commit.

---

## 6. Backup Preflight Contract (Tiers 4 & 5)

Full learning data reset and factory reset require a trustworthy pre-reset backup workflow:
1. **Creation and Validation**: The application generates the full JSON backup envelope via `exportBackupEnvelope()` and validates it with `validateAndSanitizeBackupEnvelope()` prior to enabling destructive action.
2. **Preflight Data Fingerprinting & Invalidation**:
   - The preflight envelope computes a deterministic SHA-256 fingerprint (`computeEnvelopeFingerprint()`) over the serialized backup contents.
   - If any store write occurs after the preflight is created, `isPreflightValid(preflight, currentEnvelope)` evaluates to `false`.
   - The reset handler verifies preflight validity immediately prior to executing the reset, rejecting stale preflights so users never wipe data that was modified after their downloaded backup.
3. **Explicit Acknowledgment**: The learner must explicitly download and acknowledge the exported file.
4. **Download Failure Handling**: If export generation fails or is blocked, destructive reset is strictly disabled.
5. **Restorability Guarantee**: The backup file format is strictly compatible with existing M3/M4-A1 schema version 1 (`LearnerBackupEnvelope`).

---

## 7. Curriculum Metric Corrections (M4-A2 Planning Reconciliation)

- **A2 Module Span**: The 80 A2-assigned primary core outcomes span exactly **33 distinct modules** (CM-003, CM-004, CM-005, CM-011, CM-012, CM-013, CM-017, CM-018, CM-022, CM-023, CM-024, CM-025, CM-031, CM-032, CM-035, CM-036, CM-037, CM-044, CM-045, CM-046, CM-047, CM-048, CM-049, CM-050, CM-060, CM-061, CM-062, CM-063, CM-064, CM-065, CM-072, CM-073, CM-074), not 32.
- **Projected Module Completions**: **11 additional modules** are projected to become fully published upon completing M4-A2 (CM-005, CM-011, CM-017, CM-022, CM-031, CM-035, CM-044, CM-046, CM-060, CM-072, CM-073), not 10.
- **Total Published Modules Projection**: 20 (M4-A1) + 11 (M4-A2) = **31 fully published primary core modules** (subject to actual publication verification).
- **Curriculum Allocation Invariant**: The frozen allocation of 80 (A1) + 80 (A2) + 82 (A3) = 242 primary core outcomes remains strictly unchanged.

---

## 8. Milestone Implementation Status & Production Reset Rollout Gate

- **M4-A1**: Completed and frozen at commit `f953399`.
- **M4-A2 Tasks 01A & 01A.1**: Safe storage foundation, reset contracts, atomic readwrite transactions checking `global_reset_epoch`, BroadcastChannel cross-tab synchronization, backup preflight validation, factory reset stale-tab lockout marker, and 381 automated tests.
- **M4-A2 Task 01B**: Safe learner-facing UI components (`RestartLessonDialog`, `RestartModuleDialog`, `ClearPathDialog`, `ResetAllDataModal`, `FactoryResetModal`) with accessible Cancel-first focus trapping, Escape/backdrop handling, non-destructive confirmations, and 395 passing automated tests.
- **M4-A2 Task 01C**: Hardened production rollout gating in `src/storage/rolloutFlags.ts` (strictly ignoring client-side runtime overrides in production builds) and verified across 6 isolated real-browser Chrome CDP scenarios (A through F).
- **Production Rollout Gate Invariant**: Tiers 4 and 5 (Reset All Learning Data and Factory Reset) remain **strictly disabled** in production builds until explicit separate owner sign-off.

### Production Release Prerequisites & Known Limitations

Prior to authorizing the release of production destructive reset features, the following two requirements must be fulfilled:

1. **Two-Tab Production-Grade Reset Tests**: Real-browser two-tab verification must be executed specifically for full Reset All Learning Data and Factory Reset operations under concurrent open connections, verifying connection blocking, stale-tab graceful recovery/lockout, and complete record integrity across active tabs.
2. **Authoritative Schema & Component Naming Reconciliation**:
   - The authoritative IndexedDB store name for practice and formative check events is `attempt_events` (accessed via `STORES.ATTEMPT_EVENTS`, typed as `AttemptEventRecord`, and serialized in the backup envelope as `attemptEvents`). References to `practice_attempts` in high-level summaries are informal aliases and must not replace the canonical store name.
   - The UI modal components are canonically partitioned as lightweight confirmation dialogs (`RestartLessonDialog.tsx`, `RestartModuleDialog.tsx`, `ClearPathDialog.tsx`) versus complex multi-step workflows (`ResetAllDataModal.tsx`, `FactoryResetModal.tsx`).
- **M4-A2 Tasks 02–05**: Curriculum authoring batches (Batches 1–4, 80 outcomes).
