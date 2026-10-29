# Curriculum + Non-AI Teaching Contract

**Authority:** original M2/M3/R03–R06/R11, V04–V08, P03/P04/P05, 127/427 registers; current user choice of **no in-product AI teaching**. This document specifies product behavior, not completed instructional manuscripts.

## A. What the learning engine must teach

| Band | Modules | Course content and skills (depth grows with evidence) | First independently observable proof |
|---|---|---|---|
| Digital beginner | `CM-001–004` | Files/folders, save/backup, editor, terminal and browser/devtools, download trust, navigating documentation | Learner sets up/locates a sample project and recovers a simple tool failure |
| Computational thinking | `CM-005–008` | Pseudocode, sequential state, conditionals, decomposition, systematic debug | Trace novel steps, identify faulty condition and repair an explanation |
| Quantitative foundations | `CM-009–016` | Numeracy, algebra/functions, logic/discrete ideas, probability/statistical intuition, data interpretation, math relevant to programming and analysis | Solve unseen realistic context problem with correct units/assumptions |
| First programming | `CM-017–018` | Variables/types, control flow, functions, testing/debugging transferable across language | Implement/trace a small original program |
| Python | `CM-019–029` | Setup, expressions, collections, branches, loops, functions, modules, file/data work, exceptions, tests, small projects | Independently implement a new non-copied program using appropriate tools |
| JavaScript | `CM-030–033` | Language/web entry, DOM/event basics, browser APIs, asynchronous thinking at level required | Build a small accessible interactive page and explain state/events |
| Engineering habits | `CM-034–038` | Git, testing, documentation, issue isolation, dependencies, safe secrets/workflow | Reproduce a bug, write test, commit explained fix |
| Common CS | `CM-039–055` | OS processes/memory/files, networking/HTTP, relational data/SQL/DBMS, OOP, software architecture/security/ethics and software engineering | Interpret a realistic system/data scenario and explain trade-offs |
| DSA | `CM-056–069` | Complexity, arrays/strings, hashes, searching/sorting, two pointers/sliding window, stacks/queues, trees/heaps/graphs, greedy, backtracking, DP, bit operations and mixed problems | Independently solve unseen problems with complexity/explanation evidence |
| Placement overlay | `CM-070–077` | Quantitative aptitude, interpretation, logical reasoning, verbal/English, mocks, tech explanation, resume/portfolio and team interviews | Correct reasoning under appropriate conditions; authentic evidence and explanation |
| Career exploration | `CM-078–082` | Try web, SQL, API, chart, ML workflow; career curiosity without obligation | Compare what each path does; sample an actual hands-on activity |
| Frontend | `CM-083–092` | Semantic HTML, WCAG keyboard patterns, CSS, responsive layout, JS browser interactions, fetching/failures, components/state, tests and deployment | Independently build accessible responsive app with real API and error handling |
| Backend | `CM-093–102` | HTTP APIs, CRUD, validation, relational schema, SQL injection defense, authn/authz, transactions, testing/observability, deployment | Secured API with tests, migrations, failure handling and independent defense |
| Full-Stack | `CM-103–106` | Client/server integration, cross-layer auth and validation, E2E tests, delivery | Integrated deployable project with audited security, testing and design |
| Data Analyst | `CM-107–116` | Spreadsheets, cleaning, SQL/grain/joins/KPIs, descriptive statistics, chart selection, privacy and storytelling | Reproducible dataset analysis/dashboard and defensible recommendation |
| Data Science/Applied ML | `CM-117–127` | Python data stack, framing, baseline, leakage-safe splits/preprocessing, regression/classification, tuning, fairness/error, reproducibility and capstone/monitoring extension | Reproducible notebook/pipeline, honest holdout and error analysis |

**Notice:** These are module *homes*, not assertions that every subtopic has an approved lesson. Source-exact `CM`/`DIG` identifiers are preserved in `data/`. Only an editorial/specification change under version control can add, merge or retire public IDs.

## B. Learner-entry routes / prerequisite policy

1. Absolute beginner: 5–15 minute optional digital orientation and no-goal Foundations start; get real activity without career or 84-question gate.
2. Has programming already: optional small diagnostic or demonstrable external portfolio review; show what can be skipped with evidence; no unseen mastery credit.
3. Wants SQL directly: basic file/data literacy then SQLite/relational concepts; **Python not compulsory**.
4. Wants Frontend directly: HTML/CSS and browser literacy can begin alongside introductory JavaScript; no unrelated DSA block.
5. Wants analyst pathway: spreadsheet and data grain first; SQL/stats at adequate prerequisite depth; ML not required for analytics.
6. Wants ML: Python/data/stats fundamentals and leakage-aware evaluation, not only model library API calls.
7. No available tech/laptop: browser/text/paper conceptual alternatives with **correctly labeled evidence limitation**; don't claim local execution took place.
8. Returns after months: safe resume, changed prerequisites and versioned content reconciliation; revision suggested, no automatic deletion.

Graph edges should be typed `ENTRY_REQUIRED`, `RECOMMENDED`, `PROOF_REQUIRED`, `GOAL_REQUIRES`, or documented alternative `ANY`. Validate no cycles/hidden impossible paths. The ~299 researched edges remain candidate until subject-reviewed. Role-path sharing requires equivalence by depth, task, rubric and fresh evidence.

## C. Lesson layout: exact minimum sections

1. `Lesson metadata`: stable ID, title, author/reviewer, subject, competencies, prerequisite logic, learning outcome, level, tools (safe OS-specific alternatives), duration **estimate only**, published status, version and references.
2. `Why`: a genuine workplace/project/problem context and success criteria.
3. `Before you begin`: minimal assumed concepts with short refresher; not a blanket course gate.
4. `Teach`: original, deep narrative that defines concepts, shows consequences, diagrams where truly useful, and meaningful beginner-friendly examples. Avoid unexplained jargon.
5. `Trace`: annotated working examples and output/state reasoning; clarify edge cases, common misunderstandings and safe tool operation.
6. `Guided task`: learner predicts/explains/edits with stepwise hints; assistance disclosure is recorded.
7. `Independent transfer`: different unseen scenario that can't be solved by copying guided answer. Include an observable rubric and answer key held in editorial source/appropriate UI disclosure.
8. `Feedback and recovery`: expected observations, common error classes, troubleshooting, solution reveal explicitly marked as assisted; options to continue learning without fake verified proficiency.
9. `Recall and extend`: short deliberate practice/retrieval/next recommended task, optional delay (not inventing retention).
10. `Audit`: references/rights, accessibility, code test results, domain review, publication status and last review date.

Content may be drafted by a coding assistant but cannot publish as `REVIEWED` without a real editorial receipt. Subject differences matter: SQL needs seed DB/dialect/result sets; Python requires interpreter versions/tooling/errors; aptitude requires full transparent reasoning; CS theory uses diagrams/traces/qualitative examples; English includes practical writing/speaking scenarios and rubrics; ML requires data leakage and proper holdout testing.

## D. Capstone and subject evidence

- FE: accessible multi-state UI, async error handling, responsive tests, code and design reasoning.
- BE: validated/authenticated API, migrations, resource authorization, injection-safe SQL, tests and deployment/recovery.
- Full-Stack: consistent end-to-end flow with cross-layer security, traceable errors, independent test plan.
- Analyst: documented data grain, cleaning, SQL, KPIs, visualization, interpretation, limitations and reproducible artifact.
- Applied ML: framed problem, baseline, split/metric, leakage defense, experiments and error/fairness assessment; avoid a claim of production MLOps if not actually deployed.
- Placement: untimed mastery and timed practice separately; proficiency in one company test is not generalized placement certification.
- Common Foundations: small integrated use of source control, computation, SQL/systems reasoning and explained evidence.

Every outcome has **observable proof** at several depths (`INTRODUCED`/`PRACTICED`/`INDEPENDENT`/`APPLIED_IN_PROJECT` are illustrative rubric depths) and retains provenance separately. No numerical equivalence of older V1 four/five-level scales without verified mapping.

## E. Publishing pipeline and content status

`INVENTORY_OUTLINE → AUTHOR_DRAFT → EDITORIAL_REVIEW → CODE_OR_RUBRIC_VERIFIED → ACCESSIBILITY_RIGHTS_REVIEW → READY_FOR_PILOT → PUBLISHED → REVISION_DUE/RETIRED`.

- 127 proposed module entries = source material status `SPEC-ONLY` except two marked R06 pilot reference/unverified full scope.
- 392 primary + 35 additional outcomes all have outline-only status at planning freeze.
- Authoring priority begins from F0/F1/first Python and accessible SQL/browser/aptitude representative slices, *while other lanes begin in parallel*. Publish by completed component, not quantity; each role remains visibly partial until completed.
- Keep a machine-readable coverage ledger: ID, expected outcome, current manuscript status, content version, author/reviewer, last links/tests, audience, role and prerequisite edges, publish/defer rationale, tests. At every release output `published / draft / outline / deferred / retired` counts instead of saying "full curriculum complete".
- Link only permitted sources. Prefer Python/SQLite/MDN/ACM official information as references, but write original explanations; do not scrape, copy licensed paid content, or blindly reuse V1 code/artifacts.

## F. Explanatory personal study vs product evidence

The founder's separate ChatGPT study conversation is independent. Its self-reported or tutor-assessed achievements must **not** automatically mutate V2 learner data. The development project may use that experience for authentic product-testing hypotheses, but record consent, reproduction and outcome separately. This system's teaching is authored **non-AI** even though Antigravity builds it.

## G. Validation before advertising a course as effective

- Domain QA: prerequisite correct, objective/test alignment, correct runnable code, arithmetic/SQL answer checking, ambiguity and edge-case review, rights and dated reference check.
- Novice QA: learner follows setup, explains concept after study, solves unseen task without answer exposure, identifies misunderstandings, returns after delay. Record actual outcomes, not invented user scores.
- Equality/accessibility: keyboard-only through main activity, mobile 320px, 400% zoom, reduced motion, readable formulas/code, sensible links/ALT and annunciation.
- Competency QA: assistance, self-report, observed independent attempt and retention each remain distinct, including through backups/resets and version upgrades.

**Research trace:** Source exact `CM` CSVs; `PLACEMENTOS_2_R04_150_NODE_AUDIT_REGISTER_v0.1.json`; R05 pedagogy; R06 early specimen; R11 editorial; V05/V06 content quality, V19 capacity, P03/P04/P05 specs. All trial outcomes remain unexecuted until evidenced.
