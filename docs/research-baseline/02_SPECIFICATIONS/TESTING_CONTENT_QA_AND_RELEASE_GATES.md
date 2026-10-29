# Testing, Educational Quality and Release Gates

**Important distinction:** A documented test case is NOT a passing test. A source-code audit is NOT a user trial. A CI pass is NOT proof that a learner learned. Preserve raw receipts and explicit failures.

## Verification ladder

| Layer | Representative checks | Evidence location (once implemented) |
|---|---|---|
| 0. Requirements/source | Every feature maps to source/user decision/approved ADR, no conflicting interpretation | Feature matrix, change log |
| 1. Static | Type check, lint, formatting, licenses, dependency/secret audit, source provenance | CI job log, code-review receipt |
| 2. Pure domain | Typed graph, `ANY` groups, evidence classification, planner, revision, reset impact, backup schema | Unit/property tests with seeded fixtures |
| 3. Editorial | Original content, correct objectives, code/answers tested, references/rights, glossary, rubric and accessibility | Per-content editorial manifest and QA report |
| 4. Components | Reading, hint, evidence, save status, import preview, search and dialogs incl. keyboard | Component test report |
| 5. Browser integration | IndexedDB save/reload, multiple tabs, quota, corruption, import, reset, schema rollback | Browser/e2e, fault injection, screenshots/recording where safe |
| 6. Genuine learner | Novice learns, practices in real tools, solves unseen task, explains and returns | Consenting anonymized usability/transfer notes |
| 7. Release | Hosting rights/cost, legal applicability, a11y, security, traffic/performance, smoke and rollback | Signed release checklist and staging URL |

## Acceptance gates: original IDs retained, practical exit definitions

- **G0 Authority and consent** — selected scope, external services and potential cost explicitly authorized; no accidental V1 change; person-data use is consensual.
- **G1 Educational pilot** — actual complete original lesson and practice in target environments; learner observation and unseen transfer documented, not merely hypothetical outcomes.
- **G2 Graph and planner** — stable IDs; typed and cycle-free graph; valid alternatives; recommend only published feasible tasks; no hallucinated coverage/mastery.
- **G3 Evidence and migration** — save/readback, backup import preview, corrupt input, multi-tab, scoped reset, old archive fixture classification, no undesired credit or erasure.
- **G4 UX** — genuine tasks possible on desktop/mobile/keyboard/zoom and appropriate assistive technology; user errors recover with understandable copy.
- **G5 Framework** — chosen architecture demonstrated to handle lesson rendering, navigation/deep links, low-powered devices, build/release and privacy; benchmark alternatives only if needed.
- **G6 Publishing** — content has correctness, exercise/rubric, original authorship and licensing, reference and accessibility checks; published coverage is accurate.
- **G7 Security/legal/cost** — actual data flows and threat tests, dependencies, host terms, copyright, Indian privacy obligations and any qualified advice when appropriate.
- **G8 Production cutover** — explicit user go-ahead, separated new deployment, staging tests, tested rollback, support/incident process; no automatic replacement of old domain.

## Must-test scenarios (minimum initial regression bank)

- Fresh guest; no career; skip diagnostic; empty schedule; zero available content; returning user with older lesson version.
- A student performs guided hints and reveals answer: **must not** grant `INDEPENDENT_TRANSFER` mastery.
- Two distinct paths share SQL: credit only where rubric/depth equivalence is established; changing goal preserves valid historical evidence.
- A learner claims to run local Python/SQLite: mark self-report until observed/rubric-verified; no fake execution log.
- Planner in 10/20/45-minute mode and impossible deadlines; no current published tasks; stale or retired content; missing alternatives.
- Browser storage rejects save, reset, import and quarantine; UI must not claim persisted success.
- Two tabs (import vs save, erase vs autosave), browser crash, downgrade and schema mismatch; no silent data loss.
- Imported JSON with prototype pollution strings, huge nested arrays, HTML payloads, invalid timestamps/IDs, incompatible versions; safely reject with preview and recovery.
- User navigates on slow or offline network; content cache status true; stale chunk/server 404 has recovery; no unsupported offline guarantee.
- Keyboard-only tab/shift-tab dialog containment; 320px and 400% zoom; screen-reader announces important result and error.
- Learner answers unseen problem, makes expected novice mistake, requests hint, sees worked explanation and attempts new problem; assessment meaning remains accurate.
- License rights missing for an image or article; publication must fail, not silently upload it.
- Private repo/CI checked; no API keys, authentic backups, credentials, old user fixtures or proprietary training data exposed.

## Educational publication gate per leaf

Required fields: ID, status, content revision, author, reviewer, intended depth, prerequisite selection, learning objective, lesson text, traced examples, exercise with expected result, guided hint ladder, unseen transfer, honest verification, errors/remediation, accessibility, code-execution or math/SQL answer check, reference rights, source URLs, reviewed date, published SHA. Record `BLOCK` + reason if a required field is missing. A content generator can bulk-draft, but bulk publication is prohibited without these receipts.

## Go/no-go severity

- **Blocker:** data loss, unsafe capability, false mastery, unlicensed core content, unverifiable tests, production change without permission.
- **P1:** beginner cannot start or complete major path, accessibility failure on primary route, incorrect teaching example/rubric.
- **P2:** major error clarity, missing content fallback, analytics mismatch, regressions on supported viewports.
- **P3:** visual polish or minor optional features.

Each milestone logs: exact commit/path, browser/OS versions, test invocation and exit code, outputs, manual evidence, observed limitations, open blockers, changed docs, founder explain-back, and next approval. A test suite count from V1 or a prior research report cannot prove a V2 behavior. No claims of benchmark success until run and documented.
