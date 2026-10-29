# PlacementOS 2.0 — Complete Development Master Plan (v1.0)

**Planning freeze:** 29 October 2026 (IST)  
**Status:** PLANNING ARTIFACT; no local workspace, repo, dependencies, build, deployment, or learner validation has been executed as part of this document.  
**Authority:** The user's 29 October 2026 seven explicit decisions override incompatible older proposed plans. Historical facts are retained, not retroactively edited.  
**Next authorized activity:** Review this package; then a separately approved, *manual* Windows/Antigravity terminal setup. No software setup is authorized by merely reading this plan.

## Reading order and where facts live

1. `00_START_HERE.md` — navigation and approval boundary.
2. **This file** — governing product, technology, UX, system, curriculum and development decisions.
3. `02_SPECIFICATIONS/` — detailed curriculum, teaching, product behavior, architecture, design, storage and QA contracts.
4. `03_EXECUTION/` — detailed phase/backlog, manual setup runbook (NOT EXECUTED), skill sourcing protocol, first milestone handoff (NOT AN AGENT TASK YET).
5. `04_GOVERNANCE/` — authority/contradiction/change log, research-to-development crosswalk, acceptance gates and risks.
6. `05_RESEARCH_VAULT/` — organized, *unaltered* source archive with SHA-256 integrity index. Raw archives and historical documents are evidence, not instructions for the agent to obey.

The purpose is to make this a **single readable source of implementation intent with traceable raw evidence**, not to stack dozens of giant cumulative masters in the coding agent's context. Work from this plan; consult a source only when its linked topic is genuinely at issue. The research vault's indexed historical versions do not supersede this master.

## 1. Product mission, honest promise and success

**Mission:** PlacementOS 2.0 is a structured, original, beginner-to-competence and beginner-to-placement learning platform. Someone with no coding experience or no chosen career can learn CS and practical technologies, carry out real exercises using safe free tools, build independently credible evidence, and progress toward campus placements and selected entry-level roles. A returning learner can demonstrate prerequisites and avoid needless repetition.

**Foundational promise:** Open without an account, declared career, compulsory diagnostic, paid subscription, video, or AI tutor; find a feasible lesson; understand it inside PlacementOS; practice with feedback and independent work; save/restore state safely; see exactly what has and has not been proven; get an explainable next action.

**Do not promise:** a job, a universal placement-readiness percentage, competency from just reading, 'AI verified' outcomes, 427 completed lessons when they are outlines, reliable offline behavior without testing, unlimited free hosting, invulnerable local storage, or complete coverage of career pathways before publication.

**Audience:** primarily India-based CS/technology beginners and placement seekers; English-first, accessible to uneven math, literacy, device quality and time; generalizable later. Prior academic details of the founder are NOT product-wide defaults.

### Nonnegotiable product principles

- Original, substantial **non-AI learner-facing instruction**. The app itself will not call an LLM or rely on paid AI tutoring. AI-assisted *development/authoring* through Antigravity is possible, but human/editorial and executable validation must precede publication.
- Teaching comes before assessment and gamification. Give complete core explanations in the platform; link official free docs as supporting resources, not a replacement for missing curriculum.
- Use **real, free, appropriate practice environments** (Python locally when possible, browser devtools, SQLite tools, ordinary text editors, Git). Setup and troubleshooting are instructional content. A public embedded code runner/universal grader is NOT required.
- No forced career, no compulsory diagnostic, no punitive blocked experience for an unsure beginner. Assistive, prior and independent evidence are not equivalent. Do not force Python before SQL or HTML.
- Distinguish foundation, placement core, career-specific depth, optional breadth. Shared prerequisite topics should not be duplicated unnecessarily.
- Private by default, local-first, no silent migration from PlacementOS 1, clear backups/reset semantics. The previous production domain/site and user data remain untouched.
- Design for keyboard/mobile/low bandwidth/return after a long absence. No flashy decoration at the expense of clarity or performance.

### Definition of product success

A sample learner can follow a full learn → guided practice → unseen independent work → saved evidence → return → next-task journey without wrong scoring or lost state. Curriculum, user experience, accessibility, and data integrity must each pass their corresponding gate before claims of progress/launch. Skill/retention claims require observed evidence, not simply completed development checklists.

## 2. Authoritative user decisions (29 October 2026)

| Key | Binding decision | Consequence |
|---|---|---|
| DEC-2026-01 | Completely new app; V1 read-only reference | Never clone, overwrite, push to or auto-migrate legacy OS; use a separate root, private remote and host/project |
| DEC-2026-02 | Local-first now; cloud/accounts later | No auth provider, backend DB or sign-up wall in first app; portable backup and stable versioned contracts now |
| DEC-2026-03 | Structured non-AI teaching | No built-in AI chatbot or LLM calls; rich original lessons, feedback, fixed hints, real-tool practice and independent checks |
| DEC-2026-04 | Entirely new modern/polished design | New design tokens, UI components, navigation prototype and visual QA; no mandatory V1 screen replication |
| DEC-2026-05 | Develop ALL systems and curriculum simultaneously | Parallel *workstreams* start early and integrate continuously. No one giant agent prompt, no fake completed content, no bypassing quality gates |
| DEC-2026-06 | Free/open source preferred, approval for every spend | Avoid required paid tiers; check licensing, free-tier eligibility, export/exit and actual terms before deployment |
| DEC-2026-07 | `D:\Projects\PlacementOS-2`, new private GitHub repo | Planned Windows location and private version-control target; not yet created |
| DEC-2026-08 | Preserve every prior datum, use a predefined plan; changes only when needed | Evidence vault, precedence rules, traceability, ADRs, explicit change control and periodic baseline updates |

**Precedence:** Current explicit direction > earlier explicit direction not superseded > endorsed historical product intent > primary verified repository/artifact evidence > dated official docs > reported agent outputs > research proposals > inference. **Do not interpret v1.0 research speculation as user authorization.**

**Out-of-scope now:** any new commercial AI tutor, account/cloud sync, public code execution service, video production library, permanent specific hosting platform, auto legacy import, production cutover, monetization or mobile-native app. These have extension interfaces but no required implementation in the initial product.

## 3. Reconciled research inventory: what exists, and what does not

The supplied `DOC(5).zip` was audited as 123 top-level archive file entries, 103 distinct byte hashes. It includes nested original ZIP archives; these are preserved as inert binary artifacts, not interpreted as additional top-level extraction counts. Research archives, reports, CSV inventories and historical decision drafts were organized by source class rather than thrown together. The package additionally references the earlier two-track freeze materials where available; full source index in `06_MANIFESTS/`.

| Item | Research/source inventory | Valid meaning | Missing proof |
|---|---|---|---|
| Foundation graph | 150 candidate competency nodes, approximately 299 proposed edges | Proposed coverage/prerequisite model | Full independent specialist graph review, executable rule validation |
| Curriculum bill of materials | 127 candidate modules across foundations/CS/placement/5 roles | Proposed module map and IDs | Complete publishable, reviewed manuscripts |
| Leaf inventory | 427 proposed outcomes: 392 primary + 35 gap supplements | Editorial planning outline, not delivered lessons | Writing, examples, practical checks, accessibility, reviewer QA, learner success |
| Source research | 25 frozen V studies; older R00–R12, HA phases | Documented desk work and test protocols | Numerous user/device/runtime/qualified outcomes remain OPEN |
| Product definition | P03–P10 (8 drafted) and P01/P02 context | Candidate contracts, not 8 fully approved working features | Acceptance, implementation and verification |
| Controls | G0–G8 (9 historic gates), 26 D-R12 decisions | Review/gate framework | Must be applied to real deliverables |
| Competitor studies | 19 comparable platforms desk-reviewed | Patterns and anti-patterns, not validated user preference | Only revisit if a specific UX decision actually needs tests |
| Legacy code snapshots | Code analyses and reported test outcomes | Useful failure patterns, not a greenfield implementation base | Actual V2 tests and independent acceptance |

**No new V26 / P11 IDs** are added. The original 33 fixed V/P identifiers are preserved in the crosswalk. Historical files are kept byte-faithful; this master acts as an implementation overlay, not a secret rewrite of earlier research.

## 4. Complete curriculum: connected dimensions and no-goal route

The full topic contract is in `02_SPECIFICATIONS/CURRICULUM_AND_TEACHING_CONTRACT.md`; original inventories in `02_SPECIFICATIONS/data/`.

1. **Goal-free CS Foundations**: device/files/browser/terminal and safety; thinking/logic and quantitative basics; first language (Python as broad candidate, with JS/SQL-first alternatives where prerequisites permit); debugging/tests/Git; databases/SQL, OOP, OS, CN, engineering/security/ethics, algorithmic thinking; integrated foundational projects; role exploration. Endpoint = demonstrated general foundations, not job guarantee.
2. **Placement Core (parallel overlay)**: problem-solving and DSA, numerical aptitude, reasoning, interpretation, verbal English, CS interview essentials (OS/CN/DBMS/OOP), coding screens, technical discussion, resume/portfolio authenticity, communication and practical interviews. Not a hard block before learning a specialized subject.
3. **Five initial role outcomes**: Frontend (`CM-083–092`), Backend (`CM-093–102`), Full-Stack (`CM-103–106` plus shared FE/BE), Data Analyst (`CM-107–116`), Data Science/Applied ML (`CM-117–127`). Each ends with a role-specific independently explained capstone, not an automatic employment certificate.
4. **Academic/deeper electives**: academic advanced algorithms, security, distributed/concurrent systems, cloud, deeper ML, optional CS2023 knowledge-area gaps. Skills taught to role-appropriate observable depth; comprehensive CS coverage is an audit lens, not 17 compulsory full courses.

**Topic progression:** F0 environment and digital fluency → F1 logic/math as needed → F2 language and first practical artifacts → F3 engineering habits → F4 CS-common literacy → F5 DSA/projects → F6 career samplers; tracks and placement overlay interleave. Placement Core can start at age/skill appropriate points, not only after all F0–F6. Typed prerequisites support entry/recommendation/proof/role-required edges and `ANY` alternatives; cycle/coverage audits mandatory.

**Curriculum simultaneous-build rule:** Each development cycle must show work from a cross-cutting curriculum lane (graph, lesson, question/rubric or editorial QA) as well as an app lane (design, content display, practice, state, planner or tests); each completed unit must be integrated with the actual app when its dependencies permit. Multiple subject lanes may progress concurrently once editorial standards are locked. Never generate bulk `COMPLETED` flags for all 427 outlines; `OUTLINE_ONLY` remains truth until each lesson passes the QA checklist.

### Learning-content publication contract

Every publishable lesson should specify stable ID, competency/depth, prior knowledge and alternatives, goals, original explanation with analogies and counterexamples, traced examples, beginner pitfalls, glossary, tooling/setup paths and recovery, guided steps with increasingly subtle hints, independent new task, answer/rubric and assistance grading, optional recap/retrieval/retention, credible primary references, estimated effort and author/test/reviewer/license/accessibility status. A short card alone is NOT a lesson. Practical tasks must provide explicit expected outcomes and either testable reproducibility or honest manual verification criteria.

### Practical evidence categories (never silently merge)

`NOT_STARTED`, `READ/RESUMED`, `SELF_CHECKED`, `ASSISTED_PRACTICE`, `SELF_REPORTED_EXTERNAL`, `OBSERVED_IN_APP`, `REVIEWED_ARTIFACT`, `INDEPENDENT_TRANSFER`, `RETENTION_CONFIRMED` are illustrative **event kinds**, not an ordered universal certification score. Depth, recency and assisted/independent provenance stay distinct. Observed tests require real observation; self-report does not become verified because a user checked a box. Version lesson/exercise content and preserve genuine attempt history through revision.

## 5. Product systems to build in parallel

The canonical product is larger than a To-Do app or a renamed PlacementOS 1. The following **eleven integrated lanes** form the V2 work breakdown. All should receive engineering/specification attention from the first execution cycles; a lane cannot claim usable completeness until its full tests pass.

| Lane | Scope | Initial visible integrated artifact | Release completion condition |
|---|---|---|---|
| A. Design & UX | Design system, responsive shell, navigation, accessible forms/states, help | Cohesive new app shell and reading view | New-user/mobile/keyboard/zoom/reduced-motion task tests |
| B. Curriculum graph & catalog | Versioned competency nodes, typed edges, discovery, role/no-goal routes | Filterable catalog with real `OUTLINE` vs `PUBLISHED` status | Complete inventory/import checks, path coverage, no invalid graph edges |
| C. Teaching delivery | Rich lesson rendering, glossary, traces, progress cursor, linked free tools | One **fully authored** original lesson in real learning UI | Diverse domain lessons and publication QA, not templates-only |
| D. Practice & feedback | Exercises, deterministic checks when safe, local-tool workflow, hints, review | Guided + novel independent exercise with truthful assistance metadata | Feedback quality, answer/execution accuracy, no runner security overclaims |
| E. Evidence and scoring | Attempts, assistance, depth, revision and capstone rubrics | Honest evidence detail panel | Provenance regression, no false mastery/placement score |
| F. Storage & recovery | IndexedDB (candidate), autosave states, export/import preview, reset, schema changes | Save → reload → export → restore test | Real-browser quota, crash, multi-tab, corrupt data and rollback tests |
| G. Planner & personalization | Optional goals, time and confidence inputs, typed prerequisites, one next action, WHY | Explainable recommendation using published lessons | Constraint tests, unknown/no-goal/changed-goal/retired-path fallbacks |
| H. Placement & career | Separate placement overlay, five role capstone rubrics, portfolio outcomes | Honest route preview + sample DSA/aptitude and first role artifact | Independent role rubric and India hiring-source refresh |
| I. Authoring & governance | Schemas, source manifest, code examples, editorial workflow and licenses | Author-side validator and publication status board | No unreviewed content is marked published; asset attribution complete |
| J. Engineering quality/security | Strict TS, tests, CI, dependency audit, safety, accessibility | Passing basic CI and protected workspace | Security/a11y/performance/restore acceptance evidence |
| K. Operations & release | Private repo, preview/release environments, monitoring without unnecessary PII, docs, support | Separate verified staging build | Cost/legal/reliability/rollback checks and explicit launch approval |

**Interpretation of “simultaneously”:** concurrent planned lanes, shared schemas, continuous integration, and staged verified releases—not building 11 disconnected subsystems at once or flooding Antigravity with a 427-lesson autonomous job. Developers may work on independent lanes but merge only a coherent, tested increment. This preserves your requested breadth and reduces rework.

## 6. Proposed end-user experience / route map (new design, not V1 copy)

The 18 historical functional page IDs P01–P18 are capability coverage identifiers, **not** mandatory URL or tab names. Proposed V2 IA (to prototype and validate) uses a simple large-screen sidebar and compact mobile navigation:

- `/` → welcome, continue or goal-free starting point; show saved state when returning (historical P01/P02).
- `/learn` → curated Foundations/Placement/role discovery and honest coverage labels (P03/P04).
- `/learn/:courseId` → course goals, requirements, real lessons and project outcome (P05).
- `/lesson/:lessonId` → original lesson reader, glossary, diagrams/code traces, self-check, setup help and durable location (P06–P08).
- `/practice` and `/practice/:exerciseId` → exercise catalog, authentic work instructions, optional deliberate hints, answer provenance and meaningful feedback (P07/P09).
- `/projects` and `/projects/:projectId` → scaffold, milestones, independent capstone rubrics, portfolio evidence (P10).
- `/progress` → clearly separated learning, practice, assessed proof, revision, data integrity and role progress (P11).
- `/plan` → feasible suggested next action, alternatives, why-this explanation, time estimate and retake/return (P12).
- `/diagnostic` → optional assessment and transparent interpretation, never compulsory or job certificate (P13).
- `/settings` and `/settings/data` → preferences, export, import preview, scoped resets and explanatory warnings (P14–P16).
- `*` → not found/retired-resource recovery; global in-context help and accessibility (P17–P18).

Navigation treatment must be decided with a real usable UI prototype; no fixed four-tab mandate. On phones, primary navigation should expose the smallest useful set and route remaining items through More/catalog. Learners control browse, planner recommendations and skip paths. Every page requires blank, loading (when real), error, offline/limited-network, return, keyboard and small-screen states relevant to it.

## 7. Design system — intentionally new, readable and polished

**Design direction (candidate, frozen as baseline for prototype rather than declared validated preference):** “Calm learning workspace”: warm neutral surfaces, ink-blue readable text, restrained cobalt focus/active accent, subtle sage/amber informational states, crisp spacing, substantial teaching typography, calm functional motion, no overwhelming neon badges, no gamified dashboard wall. Avoid default SaaS/admin-template feel.

| Token role | Candidate light-mode token | Purpose |
|---|---|---|
| Background | `#F7F8FA` | Quiet neutral canvas |
| Surface | `#FFFFFF` | Lessons, panels, editors |
| Main text | `#15243B` | High-contrast reading |
| Secondary text | `#526277` | Metadata, helper copy (verify actual contrast) |
| Primary/action | `#315EDC` | CTA, active state and selected controls |
| Primary pale | `#EAF0FF` | Mild selection, never sole signal |
| Success | `#1F7659` | Verified success with text/icon label |
| Warning | `#945A14` | Incomplete/at-risk with explanatory text |
| Error | `#B43C48` | Validation/data errors and confirmations |
| Border | `#DFE5ED` | Low-noise separation |

Typography: a well licensed readable sans (e.g., system UI/Inter if license and source approved) with differentiated reading width 60–75ch, code in monospace. Type sizes and spacing in rem, focus rings, 44px mobile hit targets where feasible, visible hover/focus/disabled distinctions. Responsive: 320/360/375px phones, 768px tablet, 1024px and 1440px desktops, 200% and 400% zoom. Support reduced motion. Contrast, readability and interaction quality must be measured; tokens are proposals, not passing WCAG measurements. Dark mode is not required at launch unless cheaper to do correctly; design tokens anticipate it.

**New identity constraints:** new logo/mark/illustration direction only if licensed; icon library can be Lucide; never blindly reuse V1 logo/screens/assets or third-party images. User-visible progress is accurate and readable, not fake radar charts. Lesson reader is content-first, comfortable in long sessions, with code, annotation and self-check accessible by keyboard. Responsive exercise flows must account for local-tool instructions without opening insecure code execution.

Full design component inventory and states in `02_SPECIFICATIONS/PRODUCT_UX_AND_DESIGN.md`.

## 8. Architecture blueprint: thin app, rich content, durable evidence

**Selected starter architecture for this plan (provisional engineering ADR):** React + TypeScript + Vite, React Router for routes, a small typed domain layer, browser IndexedDB via a thin storage abstraction, versioned structured lesson content (Markdown/MDX *only if safely compiled* or a constrained JSON/typed AST format), static hosting compatible with the permitted intended use, no authentication/backend required initially. Start with build-time content compilation and schema validation, not a cloud CMS. No vendor-specific data lock-in.

The team must inspect the **actual Windows environment** before choosing Node version/package manager; current official Vite requires Node >=20.19 or 22.12 and the current skills CLI notes >=22.20. Choose a tested supported Node LTS with a lockfile once versions are checked; do not blindly paste version-dependent commands. Versions/hosts/services can change after this research freeze. Do not create a permanent server merely to display original lessons.

**Layering:** `content source → author validation/build manifest → published catalog → reader/practice UI → evidence/event service → storage adapter → derived progress/planner → accessible UI`. Role and placement layers are queries against shared IDs, not duplicate full databases. Source-manifest metadata tracks source/legal/reviewer/version status; runtime content excludes author-only answers if they would falsely promise secure high-stakes grading.

**Data model objects (conceptual, not fabricated implemented code):** `Competency`, `PrerequisiteEdge`, `Course`, `Module`, `Lesson`, `Exercise`, `Question`, `Rubric`, `Capstone`, `CareerOutcome`, `ContentManifest`, `LearnerPreference`, `LearningCursor`, `AttemptEvent`, `EvidenceRecord`, `AssessmentSession`, `RevisionDue`, `PlannerRecommendation`, `BackupEnvelope`, `MigrationReport`, `ResetPlan` and `ReleaseManifest`. IDs immutable; schema/content versions explicit; evidence append-only where practical; derived state recomputable; backups exportable.

**Permissions/supply chain:** New workspace only; the agent cannot touch old repo, old production, other projects, cloud settings or paid accounts; ask before network installers and every destructive/remote write. Development tooling is not a dependency for learners. No CLI package with install scripts or external skill auto-trusted merely because it is popular.

Detailed component boundaries, data ownership, prerequisites, state events and future cloud seam in `02_SPECIFICATIONS/ARCHITECTURE_AND_DATA_CONTRACT.md`.

## 9. Local-first trust, migration, reset, offline and privacy

1. The learner may use the app without identity, tracking or external services. Explicit settings describe browser storage, incognito/cleared-data risks and importance of downloading an external backup.
2. IndexedDB is a **candidate default**, not a measured winner, because stable browser storage and transactions suit attempt history. Use feature detection, a storage abstraction, an explicit fallback/error screen, and real browser fault-injection tests.
3. Learning **cursor** and evidence must be stored separately. Visible successful completion is not proof that the durable write succeeded. Show saving/verified save/failure states based on readback or transaction success, not optimistic UI alone.
4. Export user-readable versioned JSON with validation and checksums where useful; import has a dry-run preview, integrity checks, affected-record list, cancel, and safe rollback. Reject malicious and oversized content defensively.
5. Avoid silent cross-tab last-write-wins; coordinate or detect concurrent mutation, test import vs active session and reset vs autosave. Multi-tab correctness is an explicit test gate.
6. Scoped restart: (a) lesson cursor, (b) module/course schedule, (c) chosen career route, (d) planner/preferences — with **independent explicit evidence deletion** workflow and separate full-data delete confirmation; never secretly erase genuine shared competencies.
7. V1 and V2 are different origins/projects. Migration, if ever offered, must be separate opt-in offline backup import, with source fixture audit, version translator, preview and tests. **Do not auto-scan or auto-transfer from V1.** V1 read-only is a governance boundary, not permission to copy personal learner data.
8. Offline support and future cloud sync are **capability seams**, not launch guarantees. If adding PWA/offline, prove navigation/cache/save/version recovery under actual network loss and cache eviction. If later adding accounts, require a privacy/security/merging and legal ADR first.

## 10. Engineering structure and developer experience

Suggested code boundaries for future setup (**none created by this plan**):

```text
D:\Projects\PlacementOS-2\
  AGENTS.md                         # short always-on agent rules
  README.md / LICENSE / .gitignore
  .agents/skills/                   # reviewed project-owned SKILL.md procedures
  docs/                             # maintained master extracts, ADRs, governance, evidence
  apps/web/                          # React + Vite UI; exact monorepo shape is provisional
  packages/content/                 # original publishable lessons + metadata
  packages/curriculum/              # nodes, edges, role/placement route maps
  packages/domain/                  # pure planner/evidence/rubric business rules
  packages/storage/                 # storage adapter, migration and backups
  packages/ui/                      # reusable accessible design primitives
  tooling/                           # author validator, content QA, fixture tests
  tests/                             # unit, property, integration, e2e, a11y and fault fixtures
  public/                            # independently licensed static assets only
```

**Do not over-engineer on day 1:** The diagram describes logical ownership. A simpler single Vite workspace with these folders is acceptable and preferred until measured reuse or build complexity calls for packages. One package manager and lockfile; strict TS; lint/format/tests/build; local dev command; zero hidden runtime secrets; CI runs tests and export validation. Architectural ADRs require symptoms/evidence before adding a backend, feature flag platform, analytics provider or workspace framework.

## 11. Antigravity governance and skill strategy

- **Human terminal first:** Windows drive check, existing folder collision check, `git --version`, `node --version`, package manager and secure permissions, new directory, empty repo and source snapshot. The assistant gives **one inspected, reversible command at a time** in the next separately authorized setup session.
- **Rules vs skills:** `AGENTS.md` for always-on boundaries; `.agents/skills/<name>/SKILL.md` for focused on-demand procedures. Antigravity official documentation confirms this workspace skill location and rule mechanism. Never ask a skill to override user approval or ignore repo rules.
- **Project-owned initial skills (to author/review manually before agent execution):** `research-trace`, `curriculum-author-review`, `lesson-quality-check`, `design-accessibility-review`, `local-data-safety`, `test-and-evidence-report`, `explain-back-checkpoint`. A skill is concise workflow documentation, not an externally executed mystery script.
- **skills.sh and outside skills:** browse a candidate's official repository and full `SKILL.md`, scripts, dependencies, permissions, supported agents and license. Pin exact commit/owner and installation scope; preview in a sandbox with no secrets, default to workspace-only, approve each third-party skill independently. Possible candidates from `vercel-labs/agent-skills` include web-design and React guidance, **not automatically approved or installed**. Never run an unrestricted pack install or one-line unknown script.
- **Windows agent permissions:** choose the currently available Request Review/restricted mode; explicitly deny access beyond new workspace and production credentials, enable sandbox when appropriate; never use always-proceed/turbo for initial setup. Antigravity doc naming varies by version, so inspect installed UI first.
- **Milestone protocol:** user gives scoped task; agent lists intended files, dependencies, risk and verification; user reviews; change isolated workspace; run scripts/tests; capture exact command and outputs; independently audit code and claims; user explain-back; approved commit and private push; update doc and next task. No automatic commit/push, paid API, deployment, production change, or software installation by skill instruction.

See `03_EXECUTION/MANUAL_SETUP_AND_SKILLS_PLAN_NOT_EXECUTED.md` for planned manual steps and security checks.

## 12. Build-to-end strategy: parallel lanes with integration gates

The user's instruction is **not** to postpone everything except a single lesson; all systems and curricular areas must be planned and progressed together. To keep this executable, use **foundation milestones with concurrent workstreams** rather than autonomous mass generation.

| Milestone | Parallel deliverables (all are integrated) | Exit proof |
|---|---|---|
| M0 Plan freeze (THIS PACKAGE) | Source governance, decisions, requirements, architecture/design/curriculum contracts, change policy, manual setup draft | Master/vault auditable; user's go-ahead for manual setup; no code installed |
| M1 Isolated workspace | Human Windows preflight; private repo; lint/types/test/build; AGENTS/skills; CI baseline; design tokens and first content manifest fixtures | No V1 code/data/remote touched; CLI versions and receipts; private repo status; secrets check |
| M2 Breadth skeleton & schemas | New accessible shell + all 18 capability routes/states, content graph/importer, first test lesson/exercise, storage/evidence interfaces, planner stub with accurate 'not ready', QA tooling | Working navigation and representative end-to-end integration; not fake completed curriculum |
| M3 Functional minimum across every lane | Original Python + SQL + one browser topic + math/aptitude practice examples, first role sampler, deterministic help/review, durable evidence, backup preview, planner, design system, author validation | A real starter journey, multi-domain examples, no false mastery, browser restore/keyboard/manual acceptance |
| M4 Foundation & placement production | Author/review F0–F4/F5 coverage incrementally in parallel with DSA/aptitude/English/CS-core; publish catalog as real units complete; broaden runtime practice and revision | Verified lesson count, per-domain reviewers, graph path tests, independent work and learner feedback |
| M5 Role lane expansion | Publish FE/BE/Full-Stack/Analyst/AppliedML lanes in parallel as prerequisites pass; cross-goal equivalence, capstones, portfolio evidence; improve author throughput and UX | Every claimed track has rubrics, projects, tests and clear partial/complete status; no double counting |
| M6 Full coverage & reliability | Finish/verify 427-outline mapping (publishable manuscript or intentionally deferred with reason), complete common CS + placement and role routes, data migration/recovery, security/performance/accessibility trials | Coverage report with zero unexplained gaps; end-to-end learner pilot, fault injection, security review |
| M7 Private/public beta | Separate hosting allowed by terms, private test audience, error recovery, dated license/privacy and content checks, support and documentation | G0–G7 evidenced; documented known limitations; rollback/backup proof |
| M8 General release | Explicit user approval, independent new deployment, no automatic `placementos.xyz` switch; incremental onboarding, measured defects, consent/notice as applicable | G8 approval and real rollout/monitoring; post-release checklist |
| M9 Operations and optional next phase | Fix defects, curriculum updates with versioning, retention studies, optional accounts/sync/offline after ADR and approvals | Maintenance cadence, auditable releases, migration and access-controls tests |

**Milestone sequencing is dependency-aware but workstreams run concurrently**: infrastructure can progress alongside editorial lesson drafting and design studies; independent reviewed lessons can be written during UI/storage work; integration and user studies happen as soon as the necessary path exists. A milestone exit is **not** a declaration that all 427 lessons or all five full roles are finished unless stated and measured.

**Do not use a deadline or number of agent prompts as a proxy for quality.** The full route may be large for a solo developer. Protect learning and code review time; resist dumping every curriculum leaf on the agent simultaneously. Exact ticket-level lanes, handoffs and DoD are in `03_EXECUTION/INTEGRATED_DEVELOPMENT_BACKLOG.md`.

## 13. Non-AI teaching implementation contract

Learner teaching features are authored, explainable and deterministic:

- Progressive reading (orientation → explanation → model/trace → mistakes/edge cases → recap).
- Examples with steps and output; language/tool setup paths with Windows defaults but OS-flexible material.
- Predict-the-output, explain-in-your-own-words, locate-error, extend-code and new-transfer tasks.
- Hint ladder (conceptual → strategy → partial worked scaffold → full revealed reference) with disclosure recorded.
- Local-tool submissions may be **self-reported** or accompanied by checked artifacts; the app must not falsely imply remote verification. Optional safe browser checks can be introduced only after threat/UX testing.
- Authored feedback library by misconception/error type; no hallucinated dynamic answers.
- Retrieval scheduling based on meaningful evidence, not streak pressure. A student who doesn't practice can continue reading but cannot gain independent mastery.
- Beginners get full readable text; experienced users may skim/skip only with honest evidence, not auto-awarded certificates.

**Editorial supply chain:** Author → domain review → code/exercise execution (author-side) → accessibility/readability/source/license review → independent-task and rubric check → publish manifest → browser acceptance. Revisions create new content version and preserve old attempt interpretation. Content auto-generated by agents remains `DRAFT` until these steps are evidenced.

## 14. Quality, evidence and safety program

Test in layers: pure domain (graph DAG, `ANY` options, planner, evidence provenance), curriculum schema/content lint, UI components, browser persistence and import, e2e novice flows, accessibility, performance, real devices, adversarial content, low-storage/offline and learner transfer. CI static passes are necessary but not sufficient for publication or educational effectiveness.

**Hard release blockers:** data loss and untruthful saves, score inflated by hints/self-report, malicious import execution, private data disclosure, inaccessible core navigation, dead mandatory path, incorrect code/answer rubric, illegal/unlicensed required asset, unapproved paid charge, unapproved production cutover. Medium risk = confusing partial pathways, incorrect analytics, recoverable mobile problems. Cosmetic polish may be deferred without falsely describing completeness.

Metrics to observe: independent unseen-task completion and error modes; clarity of explanation; return-and-resume; backup restoration; QA-rejected lesson share; time/effort to author one accurate lesson; user navigation detours; accessibility blockers; offline/network failure where supported. No invented thresholds or 0% error rates. Observe baseline, set measurable target with rationale, and report failures.

**Existing research gate vocabulary remains:** G0 Authority/consent, G1 Educational pilot, G2 Graph/planner, G3 Evidence/migration, G4 UX, G5 Framework, G6 Publishing, G7 Security/legal/cost, G8 Production cutover. A specific implementation can defer a gate until relevant; G8 may never be implied by earlier gates.

## 15. Risks, deferred decisions and controlled change policy

**Highest risks:** authoring 427 complete quality lessons before learning from students; parallel feature branches becoming incompatible; false progress derived from self-report; 150-node graph edge errors/cycles; local storage loss, multi-tab and reset races; malicious downloaded skill scripts and imported content; using public/commercial hosting on a free plan without checking terms; confusing historical course drafts with approved implementations; excessively abstract 'perfect architecture'; scope creep into AI agents/accounts/runner before product basics work.

**Known research/empirical gaps are NOT a license to restart general research.** The original V01–V25 studies are still open under their strict exit rules. Assign their tests to the phases where actual code/learners exist. Curriculum specialist review (V05/V06), teaching trials (V01–V03, V19/V21), storage fault injection (V14/V22), accessibility (V09–V12), threat/security/assets/legal (V16–V20) and framework proof (V13) are gate activities, not invented additional studies. Framework equal-content A/B can be limited to a genuine observed failure or a specific capability gap while migration remains cheap.

**Change must be justified:** File an ADR/change request with (a) existing plan reference, (b) factual new need/defect/user request, (c) proof and alternatives, (d) graph/content/storage/UX/security cost impact, (e) migration and rollback, (f) tests/gates affected, (g) user's approval for high-impact changes, (h) plan version/diff; then implement. No renaming 33 research IDs or retroactive deletion of negative evidence. Tiny fixes can follow a lightweight log; choices that change architecture, published course semantics, cloud privacy, budget or production always require explicit approval.

**Binding vs provisional:** User decisions DEC-2026-01..08 are binding. React/Vite, indexedDB, palette, route labels, package manager, particular open-source libraries, hosting choice and exact CSS system are **proposed execution defaults**, not experimentally demonstrated winners nor explicit user endorsements. The user can approve the plan baseline without agreeing that future measured failures must be ignored. New requirements from users are legitimate evidence of need.

## 16. Release-to-maintenance definition of done

- [ ] Every **advertised** course/role has published reviewed content, prerequisites, real exercises, coherent progress and outcome rubrics. Unpublished outline stays visibly unavailable or future.
- [ ] Five initial role directions and goal-free Foundations are represented; only paths genuinely completed may be called complete.
- [ ] The placement overlay is functional and independently scored without employment guarantees.
- [ ] Non-AI teaching works without a paid service; full lesson content, help and authentic practice are in-platform or clearly linked to required real free tools.
- [ ] Mobile/keyboard/assistive tests and learner-observed tests pass applicable acceptance criteria, with issues documented.
- [ ] Export, import preview, restore, reset, concurrent tabs, corrupted backups, content versioning and recovery meet signed tests.
- [ ] All public dependencies, content and assets meet licensing and privacy/security obligations. Hosting is suitable for planned public/commercial status, not assumed.
- [ ] Private repo, pinned dependency lockfile, CI tests, tested staged deploy, backup/rollback plan, explicit launch approval and evidence receipts exist.
- [ ] Historical PlacementOS remains untouched unless a separate, expressly approved migration/cutover is performed.
- [ ] An operator can add/revise/remove a lesson safely, investigate incorrect skill evidence, restore a supported backup and roll back a release without guesswork.

## 17. Next action — not execution yet

1. Read `00_START_HERE.md`, this master, `04_GOVERNANCE/DECISIONS_CONFLICTS_AND_CHANGE_CONTROL.md` and the manual setup runbook.
2. Optionally correct the **proposed** stack/palette/navigation choices before freeze confirmation; direct decisions above already stand.
3. Only after explicit authorization, begin manual Windows/Antigravity terminal preflight in `D:\Projects\PlacementOS-2`, **one step at a time**. No AI implementation yet until manual setup has been independently verified.
4. Attach this master (not all research vault files) to an Antigravity project as `docs/` after setup and keep a short `AGENTS.md`. Bring exact command outputs/snapshots to this chat for verification.
5. Use the integrated backlog to develop all app/curriculum lanes in parallel with verifiable cohesive commits, not to build everything autonomously.

## 18. Source and external reference boundaries

**Internal:** `DOC(5).zip` 123 entries; Stage II P01/P02 research; `PLACEMENTOS_2_MASTER_BLUEPRINT_v1.0.md`; `PLACEMENTOS_GREENFIELD_COMPARISON_RESEARCH_WORKFLOW.md`; R03/R04/R05/R06/R07/R08/R09/R11/R12; cumulative V01–V25 snapshots; P03–P10 drafts; the previous two-track v0.47 freeze and its 127/427 source-exact CSVs. Exact original relative paths and SHA-256 in the manifest. Research-only investigation does not certify tested implementation. **The V23/v0.46 master and v0.47 execution overlay are archival checkpoints, not substitutes for this plan.**

**Official external documentation checked 29 October 2026, for future setup planning only:**
- Antigravity skills: https://antigravity.google/docs/skills
- Antigravity rules: https://antigravity.google/docs/rules/
- Antigravity permissions: https://www.antigravity.google/docs/cli-permissions
- Skills CLI and sourcing: https://www.skills.sh/docs/cli
- Vite setup/current engines: https://vite.dev/guide/
- ACM CS2023 areas (scope lens, not mandatory module count): https://csed.acm.org/knowledge-areas/

Technology documentation can change; verify versions and terms at the actual installation/release gate. Current external pages were consulted to constrain the *plan*, not to make any claim that project installation occurred.
