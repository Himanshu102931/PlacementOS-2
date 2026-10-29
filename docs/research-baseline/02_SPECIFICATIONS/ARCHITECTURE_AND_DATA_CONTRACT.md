# Architecture, Data, and Security Contract — V2 Greenfield

**Status:** proposed system architecture to be verified during M1–M3; user directly approved greenfield, local-first, non-AI and free-first. Framework and libraries are implementer proposals, not an old research benchmark victory.

## 1. Boundaries and dependency direction

- `content`: source-authored lessons/metadata, immutable IDs, provenance, publishing state; **no user data**.
- `curriculum`: typed graph, competencies, paths and versioned graph manifest; **no React/browser API**.
- `domain`: planner, evidence, rubrics, revision and reset computation; pure/typed and reproducible from fixtures.
- `storage`: persistence envelope, events, migrations, export/import, concurrency, checksums and failures; UI sees typed service APIs.
- `web`: route/view/design and accessible forms; displays states from domain/storage, does not invent skill achievements.
- `tooling`: editorial checks, content tests, dependency/license audit and release manifest.
- `tests`: fixtures at every boundary, browsers for IndexedDB, network/fault simulation, E2E and real learner protocols.

No React view should directly rewrite learner evidence or arbitrarily calculate mastery. A UI button can submit an `AttemptEvent`, but only the domain service can decide what its provenance means, and only a verified persistent event can be shown as safely saved. Planner never offers an outline-only/unpublished course as immediately executable.

## 2. Typed entities and data invariants

| Entity | Critical properties | Invariant |
|---|---|---|
| Competency | `id`, `revision`, `observableOutcomes`, `depthScale` | Stable ID, nonempty measurable outcome |
| Edge | `from/to`, `kind`, `alternativeGroup`, `evidenceThreshold` | No orphan refs/cycles, valid `ANY` paths |
| Course/Module/Lesson | stable ID, version, graph links, status, reviewed/rights/source | `PUBLISHED` cannot point to unpublished required leaf without a fallback |
| Exercise | ID/version, input/instructions, hints, rubric, verification method | Independent evidence cannot be gained from guided reveal |
| Learner profile | local pseudonymous device ID, optional goal, time/learning settings | No required name/email/auth in V1 scope |
| Cursor | last lesson/position, status, timestamp | Cursor cannot be interpreted as mastery |
| AttemptEvent | immutable event ID, content ID/version, time, method, assistance, result, verifier, evidence link | Duplicate events cannot multiply independent credit |
| Evidence | derived competency, depth, origin, freshness and confidence | Separate self-report, observed, reviewed and retained proof |
| Plan | goal/time/prerequisites, candidates, exclusions, reasoning, version | Each recommendation links to executable published content |
| Backup envelope | schema version, app/content version, exported-at, record hashes, compact records | Verify before replacing data; failed import must not lose original |
| ResetPlan | targeted scopes, affected previews, explicit confirmation | Content and shared evidence survive nondestructive restart |

`READ_COMPLETE`, `SELF_CHECK`, `ASSISTED_GUIDED`, `SELF_REPORTED_EXTERNAL`, `OBSERVED_TASK_PASS`, `ARTIFACT_REVIEWED` and `RECALL_PASS` can be implemented as structured types, but it is wrong to treat them as a simple ordered number. Store the *actual verifier* and assistance method. Version all content and policies; never rewrite an old event to manufacture new evidence.

## 3. Storage workflow

Candidate IndexedDB adapter with strict types, transactions, database-version upgrades and tests in browsers that will be supported. Keep a portable JSON backup schema independent of IndexedDB internals. One owner per data table/object store, no direct localStorage writes from arbitrary views. Prefer corruption-aware write-ahead or atomic transaction where appropriate; verify actual browser guarantees and data snapshots in later M3 tests.

**On write:** create event ID → validate against schema and current publication → enqueue/transaction commit → await commit/result → update state based on durable success or clear pending/failure indicator → optionally cross-tab notice. Reload and compare record history for critical actions. A test passing for the coordinated storage API does not show a UI path using another API is safe (known V22 risk).

**Export/import:** export from committed snapshot, no secrets or unrequested personal data; include schema/version/file size/content checksum; import with source validation and dry run showing additions, collisions, revisions, potential downgrades and unsupported old records. Reject/ quarantine malformed input without pretending quarantine succeeded if quota is exhausted. Never accept script/HTML from import as executable content. Stage replace/merge transaction, maintain original backup until verified success; rerun import idempotency tests.

**Concurrency:** duplicate tabs, import while study tab saving, reset while autosave pending, schema rollback, low storage, private browsing, eviction, a V1-origin backup on different domain, and browser crash/reload must all be tested. If cross-tab coordination API unavailable, refuse unsafe concurrent write or warn with conflict-resolution flow. Avoid falsely offering automatic cloud-like sync.

**Reset:** user can reset reading cursor, schedule/revision, selected track or planner preferences independently. Historical four-scope model is draft; the concrete UI must show *exact affected records* before approval. Deleting attempts/evidence or *all data* is a distinct destructive workflow; export warning and explicit confirmation, verified persistence, error handling and recovery path.

## 4. Future accounts seam (not early implementation)

Design a portable `LearnerDataRepository` and stable event IDs but do not embed OAuth, provider-specific database keys or an empty backend. Later cloud requires a separate ADR for identity, consent, age, data retention, rate limits, encryption, account deletion, migration, offline reconciliation, idempotent merges and breach handling. Cross-origin old PlacementOS data cannot be silently accessed by a new domain.

## 5. Tooling and package choices

- App: React + TypeScript + Vite candidate; React Router for client navigation; development-only Node, TypeScript, ESLint/prettier, Vitest/Testing Library and Playwright (final versions after verifying Windows environment and compatible engines).
- Data validation: a runtime schema validator (Zod candidate) on imported files, lesson metadata and normalized persisted events; do not rely on TypeScript's erased types at untrusted boundaries.
- UI: lightweight accessible primitives, CSS design tokens (optionally Tailwind once justified), Lucide icons if license checked; never install giant component packs merely for aesthetics.
- Rich content: authored Markdown/MDX is *not trusted HTML*. Prefer constrained markdown/rendered AST and sanitized controlled components; test links, code fences, math and arbitrary inputs. Any executable student code feature requires its own threat model and approval.
- Source control: one private, independently named Git remote, protected baseline and CI; no production credentials or legacy data in code/fixtures. Keep `package-lock.json` or selected manager lockfile committed.
- Hosting: independent preview chosen after verifying present terms and use case. New subdomain/project; never use PlacementOS 1 domain automatically. No external telemetry by default.

## 6. Security and operational acceptance

Threats to evaluate: malicious imported JSON/content injection, huge fields/schema bombs, XSS in markdown/comments/URLs, dependency/skills-chain compromise, browser storage limits and data loss, fake evidence/replay, cross-tab races, cache stale schemas, hidden answer leakage, unsafe `eval`/worker code, broken CSP, accident-prone reset, unauthorized deploy, leaking local backups/PII to git, and future auth mishandling. No privileged JavaScript student runner in initial build. No blanket claims of anti-cheat: client data can be edited, so progress is learning evidence, not verified certification.

**M1 acceptance:** app scaffolding and build/tests running; legacy remote never referenced. **M2:** contract types + fixtures and route/content/render integration. **M3:** real browser state/save/restore plus adversarial input smoke. **M6/M7:** full fault/security/legal/release tests. Explicit user approval needed before repo remote creation, network install and deployment.
