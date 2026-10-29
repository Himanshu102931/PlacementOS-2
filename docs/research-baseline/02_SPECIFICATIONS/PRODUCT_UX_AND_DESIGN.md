# Product Experience and Visual Design Specification

**Status:** approved direction = completely new, polished, modern experience; exact colors/routes/components are a proposed design baseline, to verify by prototype and learners. No recreation of PlacementOS 1.

## Core UX behaviors

The first visit must not require sign-up, choosing a job, taking a long diagnostic or installing a runtime. Welcome explains what the product will teach, offers **Start Foundations**, **Explore career paths**, **Browse subjects** and **Resume my learning** where relevant. If the user is offline or browser storage is unavailable, explain limitations. One obvious recommended activity, alternative manual choices always accessible. Progress displays what was done, what was assisted, what was independently demonstrated and when an external local tool was only self-reported.

The reading surface has persistent lesson context and return location; lesson sections support long prose, annotated code, glossary, optional source links, staged self-checks and summaries. Practice mode links safe real environment setup, context-preserving switch/return, troubleshooting, expectations, rubric and truthful result recording. A project displays milestone checklist with actual demonstrations and independent reflection. The planner answers: **what can I do now, why this task, what prerequisite is missing, what is an alternative, and how can I override it?**

## Functional coverage (retain original P01–P18 references)

| Historical capability ID | V2 intended behavior |
|---|---|
| P01 | First-visit welcome and optional zero-goal entry |
| P02 | Continue/Today: one feasible next action plus alternatives |
| P03 | Subject/track catalog with exact published-vs-upcoming coverage |
| P04 | Career exploration and reversible goals |
| P05 | Course overview, prerequisites, outcomes and truthful unit availability |
| P06 | Long-form original lesson reader with resume |
| P07 | Private self-check, staged hints and solution reveal status |
| P08 | Safe real-tool installation, examples and error recovery |
| P09 | Guided and independent exercise paths, different evidence classes |
| P10 | Reproducible projects and scored independent capstones |
| P11 | Progress: separate cursor, assisted, self-reported, verified and retention |
| P12 | Explainable planner, no phantom published lessons |
| P13 | Optional diagnostic with ability/uncertainty and no inflated certification |
| P14 | Settings, privacy/data notice, accessibility preferences |
| P15 | JSON backup and import preview, with explicit conflict resolution |
| P16 | Scoped restart/reset with precise impact preview and destructive flow |
| P17 | Not found, course retired, link changed, retry/back path |
| P18 | Global help, accessibility, keyboard instructions, recovery |

These are **capability IDs**, not route names. The candidate URLs are in the governing master. No historical “four permanent tabs” assumption is binding.

## Design language and rules

- Calm learning workspace: neutral canvas, softly defined surface panels, clear main reading column, large legible hierarchy, low saturation with cobalt active states; minimal animation. Text content and task clarity dominate.
- Design tokens from master: canvas `#F7F8FA`, surface `#FFFFFF`, ink `#15243B`, muted `#526277`, active `#315EDC`, soft `#EAF0FF`, success `#1F7659`, caution `#945A14`, danger `#B43C48`, border `#DFE5ED`. All use with adequate contrast; adjust only via design decision record after checking contrast.
- Typography: system/approved licensed readable sans and monospace; reading line length around 60–75 characters. Body 16–18px as initial candidate, generous 1.5–1.7 line height, clear semantic heading hierarchy and chunked sections. Validate zoom 400% and text resizing.
- Spacing: proposed 4/8px scale; layout max content width ~720–820px for long lessons, broader for project dashboards; 16–24px mobile padding where feasible. Comfortable click targets, strong keyboard focus, no hover-only essential content.
- Components: app shell; navigation; breadcrumb; search; progress distinction chips; lesson outline; code/output block; guided question; transparent feedback; hint/reveal; evidence provenance detail; timeline; task recommendation; prerequisite map summary; course status; export preview; reset confirmation; toast/inline errors; offline/recovery page; forms and dialogs.
- Each UI pattern needs states: untouched, loading *if asynchronous*, valid, wrong/incomplete, assisted, revealed, saving, save failed, browser denied/quota, unsupported tool, offline, empty, retired, keyboard focused and mobile. Never use color alone to convey a success/verification status.
- Avoid manipulative streaks, completion popups that prevent study, opaque 0–100 “job-readiness” circles, compulsory diagnostic reminders, inaccessible canvases and total content obscured behind flashy metrics.

## Prototype and acceptance checklist

1. 320, 360, 375, 768, 1024 and 1440px layouts: no horizontal scrolling of main controls; long code blocks have deliberate scroll without hiding task.
2. Keyboard-only tasks: welcome → first lesson → hint/answer → save → progress → export; correct focus order and modal focus trap/restore.
3. Contrast, 200%/400% zoom, screen-reader landmarks/dialog titles/live updates, reduced motion, touch input and browser back/forward.
4. First-time beginner, rusty student and a returning no-goal student can find next action; test actual navigation alternatives before locking sidebar or mobile tab configuration.
5. Accurate loaded states for bad backup, storage refused and network disconnected; never show fake saved state or meaningless green success icon.
6. Editorial content demonstrates new product identity without copying legacy screenshots/logo or unlicensed third-party materials.

**Source trace:** P02 journey family, P06 proposed UX, V09/V10 visual alternatives, V11 accessibility source audit, V12 failure recovery, historical P01–P18 identifiers. Proposed visual tokens are authored in this plan, not taken as empirically approved source facts.
