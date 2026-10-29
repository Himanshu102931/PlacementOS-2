# Research-to-Build Traceability — Frozen Historical IDs

**Meaning:** V01–V25 and P03–P10 are frozen references, not a promise that every study has been empirically completed. This table assigns the *remaining proofs* to engineering or release phases. It does not create V26/P11 or waive historical criteria.

## V01–V25: 25 fixed research obligations

| ID | Original research question (abridged) | Relevant build phase | Real proof needed |
|---|---|---|---|
| V01 | Can total Windows beginners create/run first Python file, including blocked PATH and… | M3–M4 | Novice real-tool setup and recovery observation |
| V02 | Do complete original lessons cause unfamiliar independent transfer and retention,… | M3–M6 | Independent unseen transfer plus delayed practice trial |
| V03 | Can people with uneven English, math, time, device and prior knowledge learn without… | M2–M6 | Different time/language/device/skill contexts observed |
| V04 | Are five career outcomes and entry-level hiring depth credible across diverse… | M4–M6 | Current career-target vacancy/role sampling when publishing path |
| V05 | Does revised 150-node graph have valid entry edges, alternative routes and no hidden… | M2–M6 | Full graph edge review and alternative/path validation |
| V06 | Are CS2023 17 areas, placement core, math/theory and five tracks covered without… | M1–M6 | Every published module has content/assessment/coverage QA |
| V07 | Which actual language/tool setups are supported and safe across Windows/macOS/Linux… | M3–M4 | Actual Python/JS/SQL environment/OS failures tested |
| V08 | Can beginner-to-capstone progression support authentic skills, not cheating or… | M3–M6 | Provenance and rubric calibration across roles |
| V09 | Which IA (sidebar/hybrid/docs-first) makes tasks simple for novice and returner? | M2–M4 | Prototype navigation task study with representative users |
| V10 | What palette, contrast, typography, line length, density, illustration and motion… | M1–M4 | Palette/contrast/motion/visual accessibility results |
| V11 | Can keyboard/screen reader/mobile/zoom/slow-device learners perform every critical task? | M2–M7 | Keyboard/screen-reader/mobile runtime tests |
| V12 | Does the app help learners handle errors, confusion, slow schedules, return after… | M2–M7 | Return, interrupt, recover and error-flow observation |
| V13 | Does Astro+React or React Router prerender actually outperform alternatives on total… | M1–M3/M6 if failure | Same-content framework benchmark only when real product requirement warrants |
| V14 | Can IndexedDB/backup import/migration/reset survive corruption, concurrent tabs,… | M3–M7 | Browser backup/import/multitab/crash/schema fault injection |
| V15 | What works offline, with intermittent networks, cache updates and expired URLs? | M6–M7 if offline claimed | Cache/network/offline claims under actual browser conditions |
| V16 | Does app secure user data and prevent content/import XSS, malicious payloads, leaked… | M1–M7 | Security threat/fuzz/dependency/hostile import tests |
| V17 | Is ₹0 hosting legally and technically usable for intended public/commercial… | M7 | Hosting terms, free quota, noncommercial/commercial fit, exit path |
| V18 | Are curriculum, code snippets, logos, icons, screenshots, fonts, datasets and links… | M1–M7 | Rights manifest checked for each actually published asset |
| V19 | Can a solo maintainer publish correct, deep content with repeatable validation and… | M2–M6 | Measured lesson writing and QA effort + publication throughput |
| V20 | Are privacy, legal notices, external-resource data flows and access controls… | M7 | Actual data flows/privacy/legal applicability and review |
| V21 | Does a full journey work end to end for novice, returner, disabled user, career… | M3–M7 | End-to-end representative learning journeys completed |
| V22 | Do worst-case failures recover without loss of legitimate evidence or surprise actions? | M3–M7 | Compound failure injection, rollback and UI-vs-service paths |
| V23 | Can the creator build and explain the product as authentic personal work? | M1–M9 | Founder real-code explain-back after actual milestones |
| V24 | Are scope, technology, navigation, content, data policy and release gates actually… | M0/M1 | Current user decisions/conflict matrix and approvals applied |
| V25 | Which comparable platforms genuinely help a new CSE student reach placement outcomes… | M2–M4 only if UX issue | No repeat unless navigation/UX competitor assumption is a blocker |

**Original statuses:** the source tracker had all 25 marked OPEN. Later V-source inspections refine what was researched but do not prove runtime/human tests passed. Consult the dated cumulative V23 master for the latest specific research finding and original gate status.

## P03–P10: eight proposed product specifications

| ID | Original spec | Development phase | Exit evidence |
|---|---|---|---|
| P03 | Curriculum information architecture | M1–M6 | Catalog, typed graph, goal-free + role paths and published status tests |
| P04 | Lesson, exercise and capstone contract | M1–M6 | Original content and rubrics, editorial and real learner validation |
| P05 | Competency evidence, planner and progression policy | M2–M6 | Distinct assisted/self-reported/observed events and correct next actions |
| P06 | Pages, navigation, visual states and error/accessibility flows | M1–M6 | 18 capabilities mapped, actual usability and a11y evidence |
| P07 | Local learner data, recovery, backup and reset | M2–M7 | Browser persistence, safe export/import, corruption/multitab tests |
| P08 | Architecture decision record | M1–M6 | Actual framework/content/storage requirements and viable deployment |
| P09 | Editorial quality, licensing and release safety | M1–M7 | Publishable and lawful content/asset evidence |
| P10 | Pilot scope, evidence thresholds and release gates | M2–M8 | G0–G8 gate results and authorized release |

All 8 were documented as **drafted, not approved**, in the V23 cumulative research master. Current user decisions resolve some conflicting directions but do NOT mean 8/8 code-complete.

## G0–G8 stage gates

| Gate | Existing meaning | Development application |
|---|---|---|
| G0 | Authority and consent | Before installing, deploying, accessing legacy data or using people’s data |
| G1 | Educational pilot | Genuine teaching + independent novice transfer; more than one manually authored draft |
| G2 | Graph and planner | Approved prerequisites, valid alternatives, only published actionable lessons |
| G3 | Evidence and migration | Browser storage/concurrency/backup/reset/provenance tests |
| G4 | UX | Real browser/mobile/keyboard/user journey evidence |
| G5 | Framework | Appropriate performance and capability proof on real content |
| G6 | Publishing | Content correctness, rights, original text, editorial and accessibility QA |
| G7 | Security/legal/cost | Threat/hosting/licensing/privacy review on actual intended release |
| G8 | Production cutover | Explicit user authorization; no changes to V1 automatically |

## R12 decisions and cross-era audit

The original 26 `D-R12` decision rows and 22 historical conflicts are retained **unchanged** in the research vault. A separate current decision/conflict reconciliation is in `DECISIONS_CONFLICTS_AND_CHANGE_CONTROL.md`. Do not treat a source CSV `Proposed disposition` as user approval. The same applies to original R00–R12 work and the P01/P02 definition family, which are not part of the 33-ID frozen V/P roster.

## Implementation-to-evidence record format

`feature ID | lane | original V/P/G or U-XX | requirements/rubric | code files | content IDs | version | tests and actual outputs | reviewer | learner trial if needed | known failures | approval | release`

This register is read-only until real implementation receipts exist.
