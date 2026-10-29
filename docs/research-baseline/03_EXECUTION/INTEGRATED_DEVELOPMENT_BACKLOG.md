# Development Roadmap + Parallel Workstream Backlog — Start to Finish

**Purpose:** Turn the full product contract into testable work with all systems and curriculum active in parallel. This is a backlog of intended work, NOT an execution report. 'All systems simultaneously' = multiple coordinated tracks with explicit dependencies and frequent integration, not a single code-generation avalanche.

## A. Workstream ownership/dependency matrix

| Workstream (code prefix) | Earliest task | Parallel partners | Shared gate |
|---|---|---|---|
| UI/UX (`UX`) | new wireframes, design tokens, accessibility components, route/capability inventory | `CONTENT`,`CURR`,`DATA` | G4 |
| Curriculum (`CURR`) | retain 150-node register, import 127/427 outlines, graph validator | `CONTENT`,`PLAN`,`QA` | G2,G6 |
| Lesson authoring (`CONTENT`) | define editorial metadata and first original exemplar; parallel domain drafting | `UX`,`PRACT`,`QA`,`CURR` | G1,G6 |
| Practice (`PRACT`) | exercise/hint/answer provenance contract, real-tool setup flows | `CONTENT`,`EVID`,`UX` | G1,G3 |
| Evidence (`EVID`) | typed event ledger, separate depth/verification/assistance, derived view | `PRACT`,`DATA`,`PLAN` | G3 |
| Persistence (`DATA`) | adapter, schema, stored test fixtures, export/import/reset | `EVID`,`PLAN`,`QA` | G3 |
| Planner (`PLAN`) | rule-based published-content filter, no-goal fallback, typed prerequisites | `CURR`,`EVID`,`UX` | G2 |
| Placement + career (`CAREER`) | 5 contract sheets, placement overlay, reusable goals and capstone templates | `CURR`,`CONTENT`,`QA` | G1,G2,G6 |
| Author tooling (`AUTHOR`) | schema/lint/version/license/lesson test tools | `CONTENT`,`CURR`,`QA` | G6 |
| Engineering QA (`QA`) | test runner, CI, fixture bank, accessibility and security checks | all | G0–G8 |
| Operations (`OPS`) | repo governance, build reproducibility, staging/deploy/rollback | `QA`,`DATA`,`UX` | G5,G7,G8 |

## B. Detailed work packets; dependencies, deliverables and acceptance

### M0 — Plan freeze and sign-off (current task)

- `M0-A` Audit full `DOC(5).zip`, content hashes, duplicates/nested ZIP, source classification. **Deliver:** original vault and indexed source manifest. **Accept:** 123 entries reconciled and accessible.
- `M0-B` Translate current 8 decisions into authority + conflict register without erasing original V/P/G and D-R12 history. **Accept:** every major conflict recorded and directed by authority.
- `M0-C` Curriculum and non-AI teaching contract. **Accept:** 127 modules/427 outcomes unchanged; outline status truthful; 5 role contracts and no-goal/placement included.
- `M0-D` Integrated development, architecture, UX, data, QA and release plan. **Accept:** systems have a named owner/gate and proposed default vs approved distinguished.
- `M0-E` **No setup, repo or code run.** User reviews package and authorizes M1 human-led terminal setup separately.

### M1 — Workspace, source governance and parallel seed artifacts

- `OPS-1`: Preflight exact Windows/Antigravity shell, Node/npm/git/gh versions, directory collision check, permissions. **Accept:** command outputs, zero V1 accesses/mutations.
- `OPS-2`: Create empty greenfield workspace, private remote only after approval, clean `.gitignore`, safe commit policy and docs. **Accept:** `git remote -v` points only at intended new private repo and no secrets.
- `QA-1`: TS strict/lint/format/unit/e2e scaffolding and CI test matrix. **Accept:** exact passing command log with versions.
- `UX-1`: approved route and design-token prototypes, 320px desktop/phone smoke. **Accept:** keyboard and responsive sample screens with no V1 copy.
- `CURR-1`: typed prototype registry importing 150/127/427 with stable IDs, report not publishable. **Accept:** totals and duplicate/orphan scan.
- `CONTENT-1`: lesson template + editorial source manifest + first narrative draft (NOT automatically publish). **Accept:** non-AI content review checklist satisfied for author draft.
- `DATA-1`,`EVID-1`,`PLAN-1`: interfaces and in-memory fixtures (not fake working features). **Accept:** traceable schemas and no claimed persisted mastery.

### M2 — Whole-system integrated first skeleton

- `UX-2`: all historical P01–P18 functional capabilities mapped to practical routes with not-yet-available states.
- `CURR-2`: catalog filters foundations, placement and five roles; graph alternative types and first real published seed.
- `CONTENT-2`: fully authored first intro lesson reader, glossary/traces and references.
- `PRACT-2`: hint ladder, local-tool exercise instructions, verification classification.
- `EVID-2`: event model distinguishes read, assist, report and independent check.
- `DATA-2`: storage adapter contract with explicit loading/saving/error states, fixture import parser.
- `PLAN-2`: planner recommends only real published lessons; missing content fallback.
- `QA-2`: integrated e2e for first-use, lesson, action, event, reload; accessibility smoke.
- `AUTHOR-2`: publish script rejects outline-only content; license/source fields mandatory.
- **Milestone exit:** one complete integrated experience, **plus working and truthful skeletons across other systems**. Do not announce all routes as complete.

### M3 — Cross-domain functional learning system

- `CONTENT-3`: one reviewed lesson/practice sequence each for Python, SQL, browser/web foundations, aptitude/math/English or CS concept; keep starter courses openly partial.
- `CAREER-3`: actual representative no-goal route, five path overview sheets, one capstone template, placement overlay with sample correct assessments.
- `PRACT-3`: guided attempt, disclosed hint/reveal, novel independent task and meaningful fixed feedback; real free tool pathways.
- `DATA-3`: IndexedDB (if approved) transaction/load/export/import preview; corrupted and quota failures; autosave truth.
- `EVID-3`: deterministic evidence event reducer, assisted/self-report/observed separation, revision time semantics.
- `PLAN-3`: typed prerequisites, time-aware and fallback recommendation, why/alternatives; no job readiness percentage.
- `UX-3`: coherent reader, practice, progress, plan and backups at mobile and keyboard widths.
- `QA-3`: new-user to independently solved sample, backup restore and repeat reload; manual actual-browser results.
- **Exit:** representative different subjects and systems, not 427 manuscripts. Every lane has true functional work, not just disconnected stubs.

### M4 — Foundations + placement breadth and refinement

- Curriculum editorial parallel families: digital F0, programming and debugging, numeracy/logic, mathematics, database/SQL, OS/CN/OOP, Git/testing, DSA, aptitude, English and technical interview.
- Build author test tools for Python/SQLite/browser and non-code subject rubrics; verify math answers, SQL dialect/result sets and edge cases.
- Expand graph/rule review for included paths; role overlays share equivalence where expert supported; enrich UX search/accessibility.
- Improve actual user failures: limited device, restricted install, skipped diagnostic, course version change, text-only practice.
- Run first real consenting novices and reviewers while content expands; record independent task, delayed recollection where appropriate.
- **Exit:** published coverage matrix reflects what exists; no hidden incomplete essential module marketed as complete.

### M5 — Five concurrent career path production

- FE: semantic HTML, accessible CSS/responsive, JS/DOM, fetch/error, components, tests and independent deployed capstone.
- BE: APIs, validation, SQL, authn/authz and resource guards, transactions, testing/observability and secured API capstone.
- FS: genuine front+back integration, end-to-end tests, cross-layer error and security, real deployment.
- Analyst: spreadsheets, cleaning, SQL grain/joins, KPIs, stats/viz/reporting, reproducible business analysis capstone.
- Applied ML: Python data, framing/splits, baselines/models/evaluation/leakage/fairness, reproducible capstone; serving is advanced option.
- Placement: continuous DSA, CS interviews, aptitude/verbal, interview/mock skill and portfolio authenticity.
- Engineering: curriculum author QA and content versioning, stable evidence reset/migration, planner correctness, modern usability, CI.
- **Exit:** each track advertises *only* independently reviewed published sections; completed tracks require end-to-end capstone and relevant expertise acceptance.

### M6 — Curriculum closure, advanced reliability and pilot

- Sweep every one of 427 outcomes. Each must map to a published lesson, reviewed equivalent/merge, intentionally deferred with transparent rationale, or explicitly out-of-scope future extension. No untracked holes. Preserve original IDs and edit with ADR when appropriate.
- Test remaining 150-node graph (and all required edges), alternates, goal changes, studies without forced dependency bottlenecks.
- Multiple browser/device, crash/offline/cache/rollback/import/schema/compression/failure injections; do not promise offline absent evidence.
- Observed learners by beginning ability, available time, device and language confidence; external reviewer calibrates correctness and rubrics.
- Framework, page speed and legal/asset/hosting adequacy checked on **actual** product. Optimize measured bottlenecks.
- **Exit:** verified coverage and risks; not necessarily every advanced optional extension published.

### M7 — Beta and public-readiness

- Create separately approved staging deployment only after current hosting eligibility/rights/cost check; private/public beta consent, privacy notice, support channels and issue triage.
- G0–G7 evidence attached to release SHA; performance, accessibility, security and backup recovery show acceptable real results.
- Editorial review, release notes, feature coverage page and known limitations; rollback and incident plan tested.
- **Exit:** explicit public launch decision not implied by build success.

### M8 — New product release, no old-domain overwrite

- Approved new domain/project or route only, no automatic switch from `placementos.xyz`.
- User-authorized release exact SHA and smoke test from new environment; preserve legacy history, report outstanding issues, rollback if needed.
- Optional V1 import is a separately approved user-consented future feature, never included by default.

### M9 — Maintenance and future expansion

- Editorial updates with version migration and rerun test fixtures, broken-link/license scans, security dependency updates, performance and error triage, periodic real learners.
- AI tutor, cloud sync, standalone mobile app, embedded runner, notifications, extra career tracks etc. require explicit new ADR and benefit/risks; don't sneak into default backlog.

## C. Weekly/increment operating rhythm (no calendar promise)

At planning: select one coherent **integrated milestone packet** with units from at least content + UX/data/domain/testing as relevant. Agent previews intended changes; human approves; write and validate; run browser/QA; human explain-back; checkpoint commits at verified milestones, no automatic massive batch. Keep an accurate backlog state (`NOT_STARTED`, `IN_PROGRESS`, `BLOCKED`, `VERIFIED`, `DEFERRED`) and annotate exact evidence path. Update one master ledger after meaningful milestones, not dozens of per-chat plans.

**Common DoD:** source trace, testable acceptance and negative cases, no fake mastery, no wrong rights, code quality/rollback, actual test outputs, human explanation, updated docs, user-approved commit/push if required. No one-step 'build full PlacementOS' prompt.
