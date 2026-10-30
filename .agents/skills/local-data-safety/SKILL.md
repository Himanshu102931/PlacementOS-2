---
name: local-data-safety
description: Review PlacementOS local-first learner data, persistence, backups, imports, resets, concurrency, and evidence provenance before implementation.
---

# PlacementOS 2.0 - Local Data Safety

## Authority
- `docs/research-baseline/02_SPECIFICATIONS/ARCHITECTURE_AND_DATA_CONTRACT.md`.
- `docs/research-baseline/02_SPECIFICATIONS/TESTING_CONTENT_QA_AND_RELEASE_GATES.md`.
- Root `AGENTS.md` and `docs/PROJECT_STATUS.md`.

## When to apply
Any persistence adapter, evidence event, progress view, import/export, migration, reset, content-version reconciliation, or multi-tab change.

## Core invariants
- Reading and cursor position are **not mastery**.
- Assisted, self-reported, observed and reviewed evidence have different provenance; never merge them into a dishonest numeric score.
- A UI may report durable saving only after a verified persistence operation succeeds.
- Learner data does not belong in source-controlled fixtures, telemetry, agent prompts, or unapproved remote services.
- Future cloud accounts are an explicit separate decision, not implicit setup.

## Procedure
1. Identify exact data subjects, writer/reader service boundaries, content/schema versions and risk to existing records.
2. Specify typed events, unique IDs, verifier, assistance method and idempotency. Views must not directly invent competency achievement.
3. For writes, review validation, transaction commit/acknowledgment, pending/error UI, reload verification and quota/denied storage behavior.
4. For export, use a committed snapshot, versioned portable JSON envelope, integrity metadata, and explicit privacy notice. Verify exported bytes when implementation exists.
5. For import, validate schema and sizes; dry-run additions/collisions/downgrades; refuse malformed or active-content payloads; preserve original records until verified safe commit.
6. For reset, show the exact affected scopes, export/recovery warning and explicit destructive confirmation. Preserve unrelated historical evidence and content IDs.
7. Consider two-tab write races, interrupted saves, autosave during reset/import, stale versions, storage eviction, browser private mode and schema rollback.
8. Define positive and failure-path tests with real browser execution as appropriate. Include rollback and user-visible honest failure states.
9. Stop for explicit approval before destructive data operations, migrations, cloud integration, or data collection.

## Output
- Data contract and provenance impact
- Failure modes and recovery/rollback
- Required validation and browser scenarios
- Actual test evidence or NOT EXECUTED
- Decision status, affected files and authorization needed
