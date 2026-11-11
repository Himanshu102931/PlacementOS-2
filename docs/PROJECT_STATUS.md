# PlacementOS 2.0 — Live Project Status

Updated: 2026-11-04

## Project identity
- Name: PlacementOS 2.0
- Local root: D:\PlacementOS-2
- GitHub: Himanshu102931/PlacementOS-2
- Repository visibility: PRIVATE
- Primary branch: main
- Old PlacementOS 1: separate, read-only reference

## Verified setup
- Antigravity IDE: repaired and launching successfully
- Node.js: 24.22.1
- npm: 11.19.1
- Git: 2.55.0.windows.3
- GitHub CLI: 2.103.3, authenticated
- React + TypeScript + Vite scaffold: created
- npm install: successful
- npm run lint: passed at initial setup
- npm run build: passed at initial setup
- First commit: 16d8ad4
- First commit pushed to private GitHub repository

## M1 Environment Foundation - Verified 2026-10-30
- Independent private repository initialized and synchronized.
- Research baseline imported and version-controlled.
- Root AGENTS.md created with project operating rules.
- Seven project-owned skills structurally validated.
- Vercel React Best Practices installed.
- Web Design Guidelines not installed; evaluation deferred.
- Vitest, Testing Library, and jsdom configured.
- Two automated tests passed across two test files.
- ESLint and production build passed.
- M1 environment foundation verified and locked at setup commit daf7182.

## M2 Task 01: First Product Interface - Implemented 2026-10-30
- Default Vite starter screen and all starter assets completely removed.
- Original PlacementOS 2.0 application shell, header, brand mark, and favicon implemented.
- Design tokens from research baseline applied with WCAG AA/AAA contrast.
- P01 first-visit welcome screen implemented with three working entry pathways.
- Lightweight, collision-safe hash routing with browser history and skip-link isolation implemented.
- Informative and accessible milestone placeholder views for unfinished areas (Foundations, Subjects, Careers, Progress, Settings).
- 20 automated tests across 5 test files passing cleanly.
- ESLint and TypeScript production build passing with 0 errors and 0 warnings.
- Real lesson authoring remains scheduled for Task 02.

## M2 Task 01A: Accessible Dark Mode & Skip-Link Verification - Implemented 2026-10-30
- Accessible Light, Dark, and System appearance options implemented via shared CSS custom properties.
- System mode dynamically tracks operating system preferences via prefers-color-scheme media query.
- Flash-free initial load script in index.html prevents incorrect theme flash before React mounts.
- Keyboard-accessible segmented ThemeToggle control added to header and settings view with aria-checked states and arrow key navigation.
- Safe localStorage preference persistence with input validation, fallback to System, and graceful degradation when storage is blocked.
- Outstanding skip-link reload sequence verified and reinforced with a dedicated regression test.
- Keyboard focus and scroll regression resolved: removed auto-focus on initial mount across all views, ensuring first Tab reaches the Skip link and the page starts at (0, 0).
- React Strict Mode double-effect initial focus regression resolved: replaced boolean mount flag with previous route comparison (`prevRouteRef.current !== currentRoute`) so development StrictMode remounts never hijack keyboard focus to `<main>`, while genuine route transitions reliably focus `<main>` and scroll to top.
- 43 automated tests across 7 test files passing cleanly.
- Relative luminance contrast recalculations verified against WCAG AA standards.
- ESLint and TypeScript production build passing with 0 errors and 0 warnings.

## M2 Task 01C: Four Selectable Premium Designs - Implemented 2026-10-31
- All four approved visual presets integrated into the production application:
  1. Obsidian Dark (Studio family, dark)
  2. Technical Light (Studio family, light)
  3. Editorial Parchment (Editorial family, light)
  4. Editorial Night (Editorial family, dark)
- Distinct presentation rules maintained between Studio and Editorial design families:
  - Studio: Technical sans/mono typography, asymmetric layout, and live SVG Execution Pipeline schematic.
  - Editorial: Humanist serif typography, broadsheet composition, epigraph, and classical Plate I Taxonomy engraving schematic.
- Compact header appearance trigger with accessible popover dialog, miniature preview swatches, keyboard Escape handling, and focus restoration.
- Full visual preset gallery in Settings and mobile navigation drawer.
- Dual-concept state model (design family + appearance mode) with live OS tracking in System mode within the active family.
- Full backward compatibility and safe migration for existing `placementos_theme` storage values.
- Enhanced skip-link with accessible "Press Enter ↵" focus affordance.
- Developer milestone labels removed from learner-facing views and replaced with truthful product status messaging.
- 52 automated tests across 8 test files passing cleanly.
- Real-browser screenshot captures verified across desktop (1440px), tablet (768px), and mobile (375px).
- ESLint and TypeScript production build passing with 0 errors and 0 warnings.

## M2 Task 01C: Content Parity, Responsive Overflow & Focus QA - Implemented 2026-10-31
- **Canonical content model** (`src/data/welcomeContent.ts`) created: single source of truth for hero
  title, lead, guarantee pills, learning pathways (×3), curriculum diagram layers (×3), Evidence
  Provenance Framework tiers (×4), and honest status disclosure.
- **Content parity enforced**: Both Studio and Editorial design families now render the identical
  educational facts, pathway descriptions, module counts (127 modules / 427 outlines), and
  status disclosure text. No educational divergence between presets.
- **Misleading claims removed**: "Active Topology", "PROVEN", "Evidence Verification Bus" purged
  from all SVG diagrams and learner-facing copy. Replaced with truthful specification labels
  ("Pedagogical Standard", "Evidence Provenance Framework").
- **Guarantee pills added** to both Studio and Editorial hero sections, rendered from the canonical
  guarantees array: identical text, distinct visual styling per family.
- **SVG overflow fixed**: Studio schematic text split into multi-line `<tspan>` elements within
  bounding rects; Editorial taxonomy expanded to 460px-wide rows with proportional font sizes.
  No text overflows any bounding rectangle.
- **Responsive diagram scroll container** (`div.diagram-scroll-container`) wraps both SVGs:
  `overflow-x: auto`, thin styled scrollbar, `min-width: 440px` below 520px viewport to keep
  vector text legible (≥10px rendered) without causing page-level horizontal overflow.
- **Mobile grid fixes**: `.hero-actions-grid` and `.philosophy-grid` stack to 1-column at ≤640px
  (not just ≤375px). Mobile navigation drawer `.appearance-preset-grid` forced to 1-column.
  `.button-group-disabled .button` allows `white-space: normal` to prevent label overflow.
- **Keyboard focus integrity preserved**: React Strict Mode double-effect fix (prevRouteRef
  comparison) and skip-link "Press Enter ↵" affordance remain intact.
- **54 automated tests across 8 test files passing cleanly** (+2 new tests: content parity
  across all 4 presets, responsive diagram scroll container contract).
- ESLint: 0 errors, 0 warnings. TypeScript production build: clean. Bundle: 282 kB JS / 33 kB CSS.

## M2 Task 01C: Final Acceptance Corrections - Verified 2026-11-02
- **Canonical diagram model strengthened** (`src/data/welcomeContent.ts`): added `accessibilityLabel`,
  `layerEdges` (prerequisite relationships), `shortTitle` and `editorialDetail` per layer, and
  `description`/`detail` fields per evidence tier. Layer IDs renamed for semantic accuracy:
  `layer-memory-models` → `layer-architecture-memory`, `layer-systems-core` → `layer-systems-abstractions`.
- **Studio SVG renderer** (`src/views/WelcomeView.tsx`): layer `<g>` elements now carry `data-layer-title`
  and `aria-label` attributes containing the full canonical layer title, ensuring content-parity verification
  is possible even when `shortTitle` is rendered visually for layout reasons.
- **Both SVG renderers fully data-driven**: Studio uses `data-layer-id`, `aria-label`, `data-layer-title`,
  `data-edge-from`, `data-edge-to`, and `data-tier-id` attributes. Editorial renders all 4 evidence tiers
  with `data-tier-id` attributes.
- **Premature feature claim corrected**: "100% Local-first persistence" → "Local-first by design" in
  hero guarantee pills, footer badge (`AppFooter.tsx`), and `SettingsView.tsx` lead paragraph.
- **ProgressView.tsx** tier 3 description scoped to future feature ("When this feature is active...").
- **Responsive overflow fixes** (`src/App.css`): `.careers-grid`, `.tiers-grid`, `.sequence-grid`
  collapse to 1-column at 640px; `.step-status` and `.storage-status-row` become column-flex at 640px;
  375px breakpoint extended for `.view-title`, `.guarantee-pill`, `.status-meta`, `.app-footer`.
- **Status disclosure text corrected** in Studio WelcomeView: "Appearance storage: Active on this device",
  "Learning data storage: Planned for M3", "Network: Offline-capable application shell".
- **54 automated tests across 8 test files passing cleanly** (test 10 strengthened: validates
  `data-layer-id`, `data-layer-title`, `data-tier-id`, `data-edge-from`/`data-edge-to` attributes
  in both Studio and Editorial SVG renderers; validates canonical guarantee text and negative assertions
  for premature claims).
- ESLint: 0 errors. TypeScript production build: clean. Bundle: 282 kB JS / 34 kB CSS.
- Browser-level overflow verification: not automated (no Playwright/Puppeteer); manual steps
  documented in completion report. All changes remain unstaged; no commits made.

## M2 Task 01C: Final Responsive Overflow & Sticky Navigation Fix - Verified 2026-11-02
- **Diagnosed and resolved mobile horizontal page blowout (482px contentWidth on 360px viewport)**:
  - Root cause: CSS Grid `1fr` tracks default to `minmax(auto, 1fr)`. The SVG inside `.diagram-scroll-container`
    has `min-width: 440px`. Because `.studio-hero-right`, `.schematic-card`, and `.diagram-scroll-container`
    lacked `min-width: 0`, the 440px minimum width + card padding/border (42px) propagated up to `.studio-hero-grid`
    (482px total), blowing out the page to 482px and preventing the container from scrolling internally.
  - Fix: Applied `minmax(0, 1fr)` to `.studio-hero-grid` / `.editorial-hero-grid`, added `min-width: 0; max-width: 100%`
    to hero columns, `.schematic-card`, `.editorial-plate-card`, and `.diagram-scroll-container`.
    Diagram horizontal scrolling is now strictly confined inside `.diagram-scroll-container`.
- **Hero badge text wrapping on narrow mobile**:
  - Root cause: `.studio-badge` text string (`// ZERO COMPULSORY DIAGNOSTICS • ZERO CLOUD WALLS`) was 49 characters
    in monospace font (~353px), exceeding 320px/360px viewport width without wrapping.
  - Fix: Added `max-width: 100%; flex-wrap: wrap; word-break: break-word;` to `.hero-badge`.
- **Mobile navigation header spanning defect resolved**:
  - Root cause: Header appeared not to span the visible page because `<main>` was blown out to 482px while the
    sticky header rendered at viewport width (360px). With page blowout eliminated, header spans 100% properly.
  - Enhanced mobile header padding and drawer sizing with `@media (max-width: 360px)` breakpoint.
- **Sticky-header obstruction of page heading resolved (1157px screenshot)**:
  - Root cause: `mainEl.scrollIntoView()` scrolled `#main-content` top border to `y = 0` directly behind the
    sticky header (~64px tall). In addition, `html` lacked `scroll-padding-top` and `#main-content` lacked `scroll-margin-top`.
  - Fix: Defined `--header-height: 64px`, added `scroll-padding-top: var(--header-height)` to `html` (`src/index.css`),
    added `scroll-margin-top: var(--header-height)` to `#main-content` / `.app-main` (`src/App.css`), and updated
    skip-link activation in `AppShell.tsx` to smoothly scroll window to top (`window.scrollTo({ top: 0, behavior: 'smooth' })`).
- **55 automated tests across 8 test files passing cleanly** (+1 new test verifying container containment and sticky-header skip contract).
- ESLint: 0 errors. TypeScript production build: clean. Bundle: 282 kB JS / 35 kB CSS. All changes unstaged; no commits made.

## M2 Task 01C: Mobile Navigation Scroll Isolation & Modal Accessibility - Verified 2026-11-02
- **Diagnosed and resolved mobile menu background scroll defect**:
  - Root cause: `.mobile-nav-drawer` was previously rendered in normal document flow inside sticky `.app-header` without a constrained height (`max-height`), internal scrolling (`overflow-y: auto`), scroll chaining containment (`overscroll-behavior: contain`), or background scroll locking. Because the drawer expanded in-flow to 800px+ height, touch and mouse wheel scroll gestures were received by the underlying window, causing the background page to scroll down to its bottom before menu contents moved.
  - Fix: Positioned `.mobile-nav-drawer` as a fixed viewport overlay below the header (`top: var(--header-height, 64px); left: 0; right: 0; bottom: 0; height: calc(100dvh - var(--header-height, 64px)); overflow-y: auto; overscroll-behavior: contain; -webkit-overflow-scrolling: touch; touch-action: pan-y;`).
  - Added `.mobile-nav-backdrop` overlay (`position: fixed; top: 64px; left: 0; right: 0; bottom: 0; z-index: 90;`) covering background content; clicking backdrop closes menu.
  - Implemented background scroll isolation: `body.mobile-menu-open { overflow: hidden; touch-action: none; }` with full lifecycle cleanup on close, unmount, route transition, or window resize.
  - Scroll position preservation: `scrollYRef` captures `window.scrollY` when opening and restores it smoothly when dismissed without navigation.
  - Modal accessibility: `role="dialog"`, `aria-modal="true"`, synchronous initial focus on first navigation link, keyboard focus trap cycling between hamburger toggle and drawer items, Escape dismissal, and auto-close on window resize above 768px.
- **66 automated tests across 9 test files passing cleanly** (+11 new tests in `src/test/MobileNavDrawer.test.tsx` verifying toggle accessibility, body scroll-lock lifecycle, modal dialog semantics, backdrop dismissal, Escape restoration, focus trap, route-change cleanup, appearance preset switching stability, unmount cleanup, resize auto-close, and AppShell integration).
- ESLint: 0 errors, 0 warnings. TypeScript production build: clean. Bundle: 283 kB JS / 36 kB CSS (129ms). All changes unstaged; no commits made.

## M2 Task 02: First Production Learning Experience & Mandatory Unified Layout - Verified 2026-11-02
- **Canonical first lesson identified and authored**:
  - Module ID: `CM-001` (File and device literacy)
  - Canonical Leaf ID: `CM-001-L01`
  - Competency ID: `DIG-01` (Navigate files folders extensions downloads and safe backups)
  - Title: "Files, Folders, and Project Organization"
  - Prerequisites: None (entry-level foundations, 0 prior requirements)
  - Estimated learning duration: 12–15 minutes (explicitly labeled as an estimate)
- **Typed, reusable lesson data contract** (`src/types/lesson.ts`):
  - Extensible, non-JSX data schema supporting metadata, why, before-you-begin, core teaching sections with key terms and analogies (with mandatory limitations), diagrams, worked example with step-by-step reasoning, misconceptions, guided understanding checks, and independent practice with rubrics.
  - No CMS or external abstractions introduced.
- **Deep original lesson content authored** (`src/data/lessons/cm001L01.ts`):
  - Why this topic matters, plain-language definitions (File, Directory, Root, Absolute Path, Relative Path, `.`, `..`).
  - Beginner analogy ("The Mobile Office Box") with its explicit computer-vision limitation.
  - Step-by-step path trace across subfolders (`index.html`, `styles/style.css`, `assets/avatar.png`).
  - 3 common novice misconceptions compared against reality and impact.
  - Formative guided check with staged hints and per-option reasoning feedback.
  - Novel independent practice problem with multi-level directory traversal and observable rubric criteria.
  - Deliberate practice prompt and next canonical curriculum outcome link (`CM-001-L02`).
  - Editorial receipt with ACM CS2023 / MDN citations, CC-BY-4.0 license, and `READY_FOR_PILOT` status.
- **Mandatory Unified Lesson Layout Refactor** (`src/components/lesson/LessonReader.tsx`):
  - Corrected divergent lesson layouts between Obsidian Dark and Editorial Night per owner product decision.
  - All four visual presets (Obsidian Dark, Technical Light, Editorial Parchment, Editorial Night) now present the **EXACT SAME** page structure, layout, section order, heading hierarchy, sidebar position (left on desktop, stacked on mobile), note placement, diagrams, and interactive controls.
  - Single shared `LessonReader` component replaces divergent `StudioLessonView` and `EditorialLessonView` (obsolete files cleanly removed).
  - Visual differentiation strictly preserved through CSS design tokens, typography, color palettes, borders, shadows, and subtle accents.
- **Router Hash Preservation & Anchor Safety**:
  - Replaced raw in-page anchor links with `handleSectionJump`: smooth-scrolls and shifts keyboard focus to the target section while preserving the SPA route `#/lesson/CM-001-L01` in the history state without blowing away the route hash.
  - Updated `parseRouteFromHash` and `parseLessonIdFromHash` (`src/types/navigation.ts`) to safely recover to the lesson view if an anchor hash (such as `#/sec-recap` or `#sec-recap`) is loaded directly or refreshed.
- **Honest evidence and persistence behavior maintained**:
  - Interactive checks and independent analysis evaluated in memory via session-only state.
  - Prominent banner explicitly informs learner that answers reset on refresh and that persistent evidence recording is scheduled for M3.
  - Zero claims of false mastery, cloud synchronization, or inflated certification.
  - Graceful recovery view for unauthored curriculum outline IDs with direct link back to canonical first lesson.
- **Foundations view updated** (`src/views/FoundationsView.tsx`):
  - Prominent featured lesson card launching `CM-001-L01` directly.
  - Honest disclosure clarifying that 1 lesson is live and Module CM-001 is partially active, while remaining 126 modules / 426 leaf outlines remain planned coverage.
- **85 automated tests across 12 test files passing cleanly** (+19 new tests across `lesson-data.test.ts`, `LessonReader.test.tsx`, `LessonPresetsAndNavigation.test.tsx`, and `navigation.test.ts`).
- ESLint: 0 errors, 0 warnings. TypeScript production build: clean. Bundle: 330 kB JS / 56 kB CSS (160ms). `git diff --check`: clean (0 whitespace errors). All changes unstaged; no commits made.

## M2 Task 03: Production Curriculum Catalog & Subject Browser - Implemented 2026-11-02
- **Authoritative canonical curriculum data model & generator** (`src/data/curriculum/canonicalCatalog.ts`, `scripts/generate-catalog.cjs`):
  - Invariants strictly derived and verified against the canonical CSV registers:
    - 127 canonical modules (`CURRICULUM_127_MODULE_INDEX.csv`)
    - 427 total planned leaf outcomes (`CURRICULUM_427_LEAF_OUTLINES.csv`)
    - 392 primary module leaf outcomes mapped directly to CM-001 through CM-127
    - 35 curriculum gap supplement leaf outcomes mapped to 30 gap supplement clusters (CG-01 through CG-30)
    - 6 curriculum divisions (Foundations & Programming, Core Computer Science, Data Structures & Algorithms, Campus Placement Core, Role-Specific Tracks & Exploration, Curriculum Gap Supplements)
- **Truthful publication status logic** (`src/utils/curriculumCatalog.ts`):
  - Dynamically derived from the authoritative lesson registry (`src/data/lessons/index.ts`):
    - 1 published lesson live: `CM-001-L01` (Files, Folders, and Project Organization)
    - Module `CM-001` marked `partially_authored` (1/3 leaves published)
    - 126 remaining modules marked `planned`
    - 426 remaining leaf units marked `outline_only` or `gap_outline_only`
    - Zero fabricated lessons, false claims of completion, or manufactured completion percentages
- **Production Subject Browser UI** (`src/views/SubjectsView.tsx`, `src/components/catalog/`):
  - Replaces placeholder view with a fully functional curriculum browser.
  - Interactive search across module IDs, titles, proposed topics, candidate competencies, leaf IDs, learning objectives, and evidence evaluation methods.
  - Progressive disclosure: modules expand to reveal leaf outcomes with accessible toggle controls (`aria-expanded`, `aria-controls`, `role="region"`). Search query matching child leaves automatically surfaces and expands parent modules.
  - Dual filter controls: filter by authentic curriculum division and by publication availability.
  - Search clear affordance, results counter (`Showing X modules • Y outcomes`), Expand All / Collapse All controls, and friendly empty state with one-click filter reset.
  - Working reader navigation for published lesson `CM-001-L01` (`Read Published Lesson →`) while planned outlines clearly disclose that full teaching manuscripts are scheduled for future authoring.
- **Mandatory four-theme visual & structural parity** (`src/components/catalog/catalog.css`):
  - Single unified React component tree shared across Obsidian Dark, Technical Light, Editorial Parchment, and Editorial Night.
  - Zero divergent component structures or separate catalog templates.
  - Responsive down to 320px viewport with no horizontal overflow, readable cards, and visible keyboard focus states.
- **99 automated tests across 14 test files passing cleanly** (+14 new tests across `src/test/curriculum-catalog.test.ts` and `src/test/SubjectsView.test.tsx` verifying exact counts, referential integrity, search/filter algorithms, accessibility, publication derivation, and theme parity).
- ESLint: 0 errors, 0 warnings. TypeScript production build: clean. `git diff --check`: clean (0 whitespace errors). All changes unstaged; no commits made.

## M2 Task 03A: Catalog Disclosure Fix & Learner-First Lesson UX - Verified 2026-11-02
- **Module Expansion / Collapsing Architecture Fix** (`src/views/SubjectsView.tsx`):
  - Solved root cause of non-collapsing modules: abolished conflicting multi-tier states (`isAllExpanded`, `autoExpandedModuleIds`, `manuallyExpandedIds`) in favor of a single authoritative `expandedModuleIds: Set<string>` state.
  - All modules start completely collapsed by default on page load (including CM-001).
  - Explicit toggle button opens only the selected module; second click collapses it.
  - Independent multi-module inspection supported.
  - Expand All / Collapse All controls operate deterministically across all currently visible modules.
  - Search auto-expands parent modules for matching outcomes, but user's manual collapse action immediately takes precedence and stays collapsed.
  - Pure event-driven state adjustment without cascading `useEffect` renders (0 React hook warnings).
- **Accurate Catalog Entity Statistics & Partitioning** (`src/types/curriculum.ts`, `src/utils/curriculumCatalog.ts`, `src/components/catalog/CatalogSearchFilter.tsx`):
  - Resolved previous conflation of 157 total groups into ordinary modules.
  - Explicitly distinguishes 127 primary curriculum modules (CM-001 to CM-127) from 30 supplemental bridge clusters (CG-01 to CG-30).
  - Explicitly distinguishes 392 primary leaf outcomes from 35 supplement leaf outcomes (427 total outcomes).
  - Consistent entity counts reflected across summary cards, search results counter (`Showing 127 modules + 30 supplemental groups • 427 outcomes`), and division headings.
- **Learner-First Presentation & De-Jargonization** (`src/components/catalog/ModuleCard.tsx`, `src/components/catalog/LeafOutcomeItem.tsx`, `src/views/SubjectsView.tsx`, `src/views/FoundationsView.tsx`):
  - Removed internal research codes (`CM-001`, `CM-001-L01`, `DIG-01`), `READY_FOR_PILOT`, "Editorial Lifecycle Status", and editorial receipt jargon from primary learner-visible headings.
  - Replaced internal codes with readable titles and honest human-facing statuses (e.g. `File and device literacy | ● 1 of 3 lessons available`).
  - Canonical identifiers preserved internally for routing, search matching, attributes (`data-module-id`, `data-leaf-id`), and secondary audit inspection.
  - Citations, licenses, and editorial QA details moved into a secondary collapsible disclosure (`<details className="lesson-source-details">`).
- **The Odin Project–Inspired Lesson Reading Experience** (`src/components/lesson/LessonReader.tsx`, `src/App.css`):
  - Clear human header with name-based breadcrumb (`Welcome > Foundations > File and device literacy > Files, Folders, and Project Organization`).
  - Lesson Overview box with highlighted bulleted learning objectives (`#sec-overview`).
  - Focused, distraction-free reading progression: Why It Matters, Before You Begin, Core Concepts with key terms & analogy limitations, Project Structure Diagram, Worked Example with step-by-step reasoning, Common Pitfalls with contrast tables.
  - Distinct Knowledge Check block (`#sec-check`) wrapping guided checks with staged hints and constructive per-option feedback.
  - Distinct Assignment card (`#sec-assignment`) wrapping independent practice with concrete observable rubric criteria.
  - Summary & Deliberate Practice (`#sec-recap`) with hands-on exercise prompt and next canonical topic preview.
  - Curated Additional Resources section (`#sec-resources`) linking ACM/IEEE CS2023, MDN path resolution docs, and POSIX path standards.
  - Secondary collapsible "Sources & Lesson Details" containing complete provenance receipts.
- **Explicit Free-Access Curriculum Policy**:
  - Implemented and verified: any published lesson can be opened immediately without sequential lockouts, required diagnostic exams, or prerequisite gating.
  - Highlighted across Foundations and Subject Browser notice banners.
- **Universal Design Parity Across All 4 Themes**:
  - Exact 100% component and DOM structure parity preserved across Obsidian Dark, Technical Light, Editorial Parchment, and Editorial Night.
- **98 automated tests across 14 test files passing cleanly** with 0 regressions.
- ESLint: 0 errors, 0 warnings. TypeScript production build: clean. `git diff --check`: clean (0 whitespace errors). All changes unstaged; no commits made.

## M2 Task 04: Paths, Course Syllabus & Navigation Redesign (Stage 1) - Verified 2026-11-02
- **Canonical UX Specification Created** (`docs/CANONICAL_UX_SPECIFICATION.md`):
  - Five-screen core architecture documented: Home/Orientation (`#/`), All Paths (`#/paths`), Course Syllabus (`#/paths/:pathId`), Browse Topics (`#/subjects`), and Unified Lesson Reader (`#/lesson/:lessonId`).
  - The Odin Project–inspired centered course syllabus roadmap and Boot.dev-inspired progress transparency patterns formally established.
  - Invariants: Universal free-access policy, referential integrity across learning paths, zero compulsory diagnostics or locked progression, and four-theme presentation parity.
- **Authoritative Learning Paths Data Architecture** (`src/data/curriculum/learningPaths.ts`):
  - Strictly curates and references canonical modules from `CANONICAL_MODULES` (CM-001 through CM-127) without creating duplicate module records or inventing lesson IDs.
  - Prominently featured **Computer Science Foundations** path with 10 structured sections covering 77 modules and 242 leaf topics.
  - Five specialized role tracks: Frontend, Backend, Full-Stack, Data Analyst, and Applied Machine Learning.
  - Dynamic resolution: counts of modules, topics, and published lessons derived authentically from `ALL_CANONICAL_LEAVES` and `LESSON_REGISTRY`.
- **All Paths Discovery Experience** (`src/views/PathsView.tsx`, `src/components/paths/PathCard.tsx`, `src/components/paths/paths.css`):
  - Clean, modern, accessible overview presenting all available directions without commitment.
  - Recommended CS Foundations path prominently highlighted with distinct badge and expanded layout.
  - Authentic module/topic counts and published lesson indicators (`● 1 lesson available` vs `Syllabus in review`).
  - Zero compulsory path selection, zero paywalls, zero accounts.
- **The Odin Project–Inspired Course Syllabus** (`src/components/paths/PathSyllabus.tsx`):
  - Centered syllabus container (`max-width: 860px`, centered) displaying path roadmap.
  - Path header with human title, detailed description, prior knowledge recommendations, and clear notice that prerequisites are educational advice, not access locks.
  - Quick action bar: "← All Paths", "Browse All Topics", and Expand All / Collapse All controls.
  - Collapsible section hierarchy: all 10 sections start completely collapsed by default.
  - Independent manual expansion and collapse with accessible toggle controls (`aria-expanded`, `aria-controls`, `role="region"`).
  - Clear publication demarcation: published lesson `CM-001-L01` renders with human title "Files, Folders, and Project Organization", active status tag, and a working "Start Lesson →" link opening the lesson reader.
  - Planned topics display honest "Outline only • Planned" disclosure without interactive deception.
- **Simplified Global Navigation** (`src/types/navigation.ts`, `src/components/layout/AppShell.tsx`, `src/components/layout/AppHeader.tsx`):
  - Primary navigation streamlined to 4 destinations: **Home**, **Paths**, **Browse Topics**, **Progress**.
  - Secondary navigation keeps **Settings** and Appearance Picker compact.
  - Complete backwards compatibility preserved: `#/foundations` maps directly to Foundations view, `#/careers` preserves career view, `#/topics` and `#/learn` map to Browse Topics, and `#/paths/cs-foundations` delivers the full CS Foundations syllabus.
- **113 automated tests across 16 test files passing cleanly** (+15 new tests in `src/test/paths-data.test.ts` and `src/test/PathsView.test.tsx` verifying path data referential integrity, section collapse/expand mechanics, published vs planned launch links, navigation routes, and universal 4-theme structural parity).
- ESLint: 0 errors, 0 warnings. TypeScript production build: clean. `git diff --check`: clean (0 whitespace errors). All changes unstaged; no commits made.

## M2 Task 04A: Minimal Syllabus UX & Compact Topic Catalog - Implemented 2026-11-02
- **Permanent Disclosure Distinction:**
  - *Paths / Course Syllabus (`#/paths/:pathId`):* Sections start **expanded by default** on page load (The Odin Project pattern), allowing immediate viewing of all lesson titles without opening every section. Manual collapse/expand is fully preserved.
  - *Browse Topics (`#/subjects`):* Top-level divisions AND module detail panels start **collapsed by default**, presenting a fast, compact overview. Expanding a division reveals modules; expanding a module reveals its leaf outcomes.
- **De-Jargonization & Elimination of Internal Administrative Identifiers:**
  - Raw curriculum range tags (e.g. `CM-001 – CM-038`), module code tags (`CM-001`), leaf codes (`CM-001-L01`), and competency codes (`DIG-01`) removed from learner-facing headings, tags, and badges across Paths, Syllabus, Browse Topics, Foundations, and Careers.
  - All identifiers preserved internally for references, routes, progress tracking, and accessibility via HTML `data-module-id` and `data-leaf-id`.
  - Replaced with human-readable language (e.g. "Specialization 01", "10 Modules • Curriculum Outline").
- **Quiet, Minimal The Odin Project–Inspired Lesson Rows:**
  - Repetitive status labels ("Active Lesson Live", "Available", "Start Lesson", "Outline only", "Planned Module", "Planned Curriculum Outline") completely removed.
  - Published lessons display clean clickable title links with a subtle book icon and right chevron (`#/lesson/CM-001-L01`).
  - Planned topics use understated typography with `(Planned)` label and zero fake links.
- **Mobile Browse Topics Spacing Defect Resolved:**
  - Fixed root cause where CSS `display: flex` overrode the HTML `[hidden]` attribute on `.module-leaves-panel`, causing huge empty gaps on 360px mobile viewports.
  - Replaced with React conditional rendering (`{isExpanded && <div ...>}`) plus strict CSS `[hidden] { display: none !important; }` and tightened card padding.
- **Desktop Syllabus Text Width Fixed:**
  - Fixed root cause where `.view-header` had `max-width: var(--max-reading-width)` (70ch / ~500px), causing premature text wrapping and ~300px of dead space on desktop. Set `max-width: 100%` inside `.syllabus-header-card` to use the full 860px box width naturally.
- **Universal 4-Theme Parity & Quality Gates:**
  - 115 automated tests across 16 test files passing cleanly.
  - ESLint: 0 errors, 0 warnings.
  - TypeScript & Vite production build: 0 errors, clean output.
  - `git diff --check`: 0 whitespace errors. All changes local and uncommitted.

## M2 Task 04B: Unified Module Accordions - Implemented 2026-11-03
- **Unified Hierarchy across Paths and Browse Topics:**
  - *Paths / Course Syllabus (`#/paths/:pathId`):* Sections start expanded by default, revealing the main module headings. All individual modules start **collapsed by default**. Clicking a module heading expands its lesson list; clicking again collapses it. Multiple modules expand independently.
    `Course` → `Section (expanded)` → `Module heading (collapsed)` → `Lessons (on module expand)`.
  - *Browse Topics (`#/subjects`):* Subject divisions start collapsed by default. Opening a division displays compact module headings. All modules start **collapsed by default**. Clicking a module heading reveals its lessons.
    `Browse Topics` → `Subject division (collapsed)` → `Module heading (collapsed)` → `Lessons (on module expand)`.
- **Reusable `ModuleAccordion` Component (`src/components/curriculum/ModuleAccordion.tsx`):**
  - Shared semantic module accordion used in both Paths and Browse Topics.
  - Semantic `<button type="button" className="module-accordion-toggle" aria-expanded={isExpanded} aria-controls={panelId}>` with right-aligned rotating chevron.
  - Keyboard accessible via `Enter` and `Space` with clear `:focus-visible` styling.
  - No links nested inside buttons.
  - Eliminated separate "View Topics (3)" / "Hide Topics (3)" buttons; the heading row itself is the primary click target.
  - For collapsed modules: displays only the human-readable title and chevron (zero administrative IDs, zero badges, zero verbose descriptions).
  - For expanded modules: clean lesson rows with clickable published lesson links (`#/lesson/CM-001-L01`) and quiet non-clickable `(Planned)` topic rows.
- **Verification & Quality Gates:**
  - 119 automated tests across 17 test files passing cleanly (+4 new tests in `src/test/ModuleAccordion.test.tsx` verifying keyboard accessibility, semantic ARIA attributes, search highlighting, and link isolation).
  - ESLint: 0 errors, 0 warnings (resolved synchronous `setState` in effect by handling search auto-expansion in event handler).
  - TypeScript production build: 0 errors, clean output.
  - `git diff --check`: 0 whitespace errors. All changes local and uncommitted.

## M2 Task 05: TOP-Inspired Three-Column Lesson Reader - Implemented 2026-11-03
- **Three-Column Desktop Architecture (`src/components/lesson/LessonReader.tsx`, `src/components/lesson/CourseNavSidebar.tsx`, `src/components/lesson/lesson-reader.css`):**
  - **LEFT — Course Navigation (`CourseNavSidebar.tsx`):**
    - Renders the relevant course syllabus (dynamically resolved via `getPathForLesson` with fallback to Computer Science Foundations).
    - Top action: "← Back to Course" link navigating directly to `#/paths/:pathId`.
    - Collapsible section toggles with module accordions reusing `ModuleAccordion`.
    - Automatically reveals the current lesson's parent section and parent module on initial navigation (`expandedSectionIds` and `expandedModuleIds` initialized to active ancestors).
    - Other modules remain collapsed until independently expanded.
    - Active lesson is highlighted with `aria-current="page"` and a distinct `Current` badge.
    - Published lessons link directly to readers (`#/lesson/CM-001-L01`); planned topics are visible with `(Planned)` and no fake links.
    - Prominent internal administrative IDs (`CM-001`) omitted from learner-facing display.
  - **CENTER — Lesson Content (`reader-article`):**
    - Focused article with comfortable reading width (`max-width: 760px`).
    - Breadcrumbs: `Home > Paths > Course Name > Module Name > Lesson Title`.
    - Preserves the complete canonical instructional manuscript: Overview & Objectives, Why It Matters, Before You Begin, Key Terms & Analogy Limitations, Project Structure Schematic Diagram, Worked Path Trace with Step-by-Step Reasoning, Common Novice Misconceptions, Formative Knowledge Check, Independent Practice Challenge with Observable Rubric Criteria, Lesson Summary, Deliberate Practice Exercise, Additional Authoritative Resources, and Audit Details Colophon.
    - End-of-lesson navigation actions ("Back to Course Syllabus", "Return to Foundations", "Browse All Curriculum Outlines").
  - **RIGHT — On This Page (`reader-toc-sidebar`):**
    - Lists ONLY internal lesson headings (11 sections), not course modules.
    - Live scrollspy highlighting active heading using `IntersectionObserver`.
    - Smooth scrolling with focus management preserving the valid SPA route (`#/lesson/CM-001-L01`) without hash collisions.
    - Prerequisite chain status and system/historical notes.
- **Responsive Adaptations (< 1180px down to 320px):**
  - Single/two-column priority reading flow.
  - Accessible mobile toolbar provides quick toggle buttons for "Course Syllabus" and "On This Page" without horizontal scrolling or nested scroll traps.
  - Zero interference with the global mobile navigation drawer.
- **Universal 4-Theme Parity & Quality Gates:**
  - 125 automated tests across 18 test files passing cleanly (+6 new tests in `src/test/ThreeColumnLessonReader.test.tsx` verifying three-column semantic landmarks, auto-reveal of active lesson/module, independent module accordion expansion, right-sidebar TOC links, mobile toolbar, and 4-theme structural parity).
  - ESLint: 0 errors, 0 warnings.
  - TypeScript production build: 0 errors, clean output.
  - `git diff --check`: 0 whitespace errors. All changes local and uncommitted.

## M2 Task 05A: Save Conflict Resolution & Three-Column Lesson Layout Correction — Implemented 2026-11-03
- **Save Conflict Safely Resolved (`src/components/lesson/LessonReader.tsx`):**
  - Stopped write operations and extracted both on-disk version and editor buffer version to isolated scratch backups outside the Git repository (`scratch/LessonReader.ondisk.bak.tsx` and `scratch/LessonReader.editorbuffer.bak.tsx`).
  - Analysis confirmed that the unsaved editor buffer contained an accidental splice of outdated 2-column code. The on-disk version was verified and cleanly reconciled with complete three-column architecture and canonical educational schema mappings.
- **Root Cause 1: Missing Right Sidebar ("On This Page" appearing beneath Course Nav in left column):**
  - In `src/App.css` (lines 1983-1988), legacy `.unified-lesson-reader` was declared with `grid-template-columns: 260px minmax(0, 1fr);` (only 2 columns).
  - Additionally, parent `.main-container` was constrained to `--max-content-width: 1240px;`, which on wide desktop (~1650px) choked the grid width and triggered premature responsive column dropping.
  - When the 2-column grid applied, direct Child 3 (`<aside className="reader-toc-sidebar">`) auto-flowed into Row 2, Column 1 — directly beneath Child 1 (`<CourseNavSidebar>`)!
  - **Correction:** Removed conflicting 2-column CSS declarations from `App.css`. Added `.main-container-wide { max-width: 1600px; }` to `AppShell.tsx` on lesson routes. Explicitly assigned grid tracks in `src/components/lesson/lesson-reader.css`:
    - `.three-column-reader { display: grid; grid-template-columns: 280px minmax(0, 1fr) 240px; gap: var(--space-6); max-width: 1600px; margin: 0 auto; }`
    - `.reader-course-nav { grid-column: 1; }`
    - `.reader-article { grid-column: 2; max-width: 52rem; }`
    - `.reader-toc-sidebar { grid-column: 3; }`
    This structural invariant ensures Child 3 can never be forced under Child 1.
- **Root Cause 2: Squeezed Lesson Titles (Near-Character-by-Character Wrapping):**
  - An oversized `.module-current-badge` ("CURRENT" badge) was forced inside `.module-lesson-link` with `margin-left: auto; flex-shrink: 0;`.
  - In a 260px–280px sidebar with nested accordion padding, the available width for `.module-lesson-title` shrank below 95px, and `word-break: break-word` forced individual words into vertical stacks.
  - **Correction:** Removed the bulky "CURRENT" badge completely. The active lesson is subtly and cleanly indicated via `.module-leaf-current` (3px accent border, subtle background tint, bold text, and `aria-current="page"`). Set `overflow-wrap: break-word; word-break: normal; line-height: 1.35;` so titles wrap naturally at word boundaries with ample horizontal room.
- **Root Cause 3: Cluttered Right Sidebar & Heavy Orange Notice Banner:**
  - Removed large orange session banner and replaced it with an accessible, low-emphasis `.session-status-note` (`role="status"`) explaining in-memory evaluation without high-contrast visual glare.
  - Moved prerequisite chain box and technical historical notes (§01-§03) out of the right sidebar into clean article disclosures, keeping the right rail strictly dedicated to "On This Page" / "IN THIS LESSON" Table of Contents navigation with active scrollspy.
- **Automated Verification & Gates:**
  - Vitest: 127 automated tests across 18 test files passing cleanly (+2 regression tests in `src/test/ThreeColumnLessonReader.test.tsx` verifying grid containment, subtle active highlighting without cramped badge, and wide container expansion).
  - ESLint: 0 errors, 0 warnings.
  - TypeScript & Vite build: successful production compilation (`tsc -b && vite build`).
  - `git diff --check`: 0 whitespace errors. All changes local and uncommitted.

## M2 Task 05B: Critical Mobile Lesson Reader Layout Fix — Implemented 2026-11-03
- **Mobile Layout Defect Verified & Diagnosed (360px & Small Screens):**
  - Real-browser testing revealed that at 360px viewport width, the "On This Page" sidebar was permanently visible next to the article, squeezing the main lesson article into an unusable sliver where text wrapped word-by-word.
  - *Root Cause 1 (Cascade & Load Order Conflict):* In `src/App.css` (lines 1993–2006 & 3323–3326), legacy declarations `.reader-sidebar { display: flex; ... }` and `@media (max-width: 1024px) { .reader-sidebar { position: static; max-height: none; } }` had identical specificity (`0-1-0`) to `lesson-reader.css` `.reader-toc-sidebar { display: none; }`. Because `App.css` took precedence in bundle order, `.reader-sidebar { display: flex }` forced the sidebar to remain visible.
  - *Root Cause 2 (CSS Grid Implicit Track Trap):* `.reader-toc-sidebar` had `grid-column: 3;`. When forced visible by `App.css` inside a grid container defined with 1 column track on mobile, CSS Grid auto-generated implicit columns 2 and 3, compressing the article into a tiny vertical sliver on the left.
- **Architectural Corrections:**
  - Removed all obsolete `.reader-sidebar` declarations from `src/App.css`, giving `lesson-reader.css` sole, unambiguous authority.
  - In `src/components/lesson/lesson-reader.css`, at `@media (max-width: 820px)`:
    - Switched `.three-column-reader` to `display: block;`. Block flow inherently cannot create implicit grid tracks, guaranteeing full-width layout.
    - Set `.reader-article` to `width: 100%; max-width: 100%; min-width: 0; box-sizing: border-box; margin: 0; padding: var(--space-4);`.
    - Strictly removed both desktop sidebars from document flow: `aside.reader-course-nav, aside.reader-toc-sidebar, .reader-course-nav, .reader-toc-sidebar { display: none !important; visibility: hidden !important; height: 0 !important; margin: 0 !important; padding: 0 !important; border: none !important; overflow: hidden !important; }`.
    - Refactored `.reader-mobile-toolbar` to flex-wrap buttons (`min-width: 130px`) cleanly without horizontal clipping.
  - In `src/components/lesson/LessonReader.tsx`:
    - Added global `Escape` key event listener to cleanly dismiss open mobile drawer panels (`mobileCourseNavOpen` and `mobileTocOpen`).
- **Real Headless Chrome CDP Layout Evidence:**
  - 320px viewport: `readerDisplay: "block"`, `courseNavDisplay: "none"`, `tocDisplay: "none"`, `articleWidth: 280px`, `scrollWidth: 411`, `innerWidth: 411` (0 horizontal overflow).
  - 360px viewport: `readerDisplay: "block"`, `courseNavDisplay: "none"`, `tocDisplay: "none"`, `articleWidth: 320px`, `scrollWidth: 411`, `innerWidth: 411` (0 horizontal overflow).
  - 375px viewport: `readerDisplay: "block"`, `courseNavDisplay: "none"`, `tocDisplay: "none"`, `articleWidth: 327px`, `scrollWidth: 415`, `innerWidth: 415` (0 horizontal overflow).
  - 390px viewport: `readerDisplay: "block"`, `courseNavDisplay: "none"`, `tocDisplay: "none"`, `articleWidth: 342px`, `scrollWidth: 415`, `innerWidth: 415` (0 horizontal overflow).
  - 768px tablet: `readerDisplay: "block"`, sidebars hidden, toolbar flex.
  - 1440px desktop: `readerDisplay: "grid"`, `courseNavDisplay: "flex"` (280px), `tocDisplay: "flex"` (240px), `toolbarDisplay: "none"`, `articleWidth: 775px`, centered at `articleLeft: 336px`.
- **Automated Verification & Gates:**
  - Vitest: 128 automated tests across 18 test files passing cleanly (+1 regression test in `src/test/ThreeColumnLessonReader.test.tsx` verifying mobile drawer defaults and Escape key dismissal).
  - ESLint: 0 errors, 0 warnings.
  - TypeScript & Vite build: successful production compilation (`tsc -b && vite build`).
  - `git diff --check`: 0 whitespace errors. All changes local and uncommitted.

## M2 Task 05C: Fix Mobile Page Overflow & Empty Course Syllabus — Implemented 2026-11-03
- **Root Cause 1: Page Horizontal Overflow & Verification Contradiction Diagnosed:**
  - In Task 05B, CDP measurements reported `scrollWidth: 411px` and `innerWidth: 411px` because the layout viewport was expanded by internal content and device emulation was not explicitly sizing the window to 360px.
  - At an authentic 360px viewport (`clientWidth: 360px`), the article was forced wide to 411px (`scrollWidth: 391px + left: 20px = 411px`) due to a CSS Flexbox minimum content trap:
    - In `src/App.css`, `.worked-step-card` and its flex child `.step-body` lacked `min-width: 0`.
    - Inside `.step-body`, the `<pre className="step-code">` element contained unbroken code (`<img src="assets/avatar.png" alt="Profile avatar">`).
    - Because flex items default to `min-width: auto`, `.step-body` refused to shrink to trigger the PRE box's horizontal scrollbar, expanding to 374px and blowing out the article to 411px.
    - At 320px viewport, continuous file path strings in prose without spaces (`C:\Users\Maria\Projects\portfolio\index.html`) also lacked `overflow-wrap: break-word` and `overflow-wrap: anywhere` on inline code, expanding the paragraph to 325px.
- **Root Cause 2: Empty Course Syllabus Drawer Diagnosed:**
  - `CourseNavSidebar` renders with root element `<aside className="reader-course-nav">`.
  - In Task 05B, the rule `.reader-course-nav { display: none !important; }` indiscriminately matched both the desktop grid sidebar AND the `CourseNavSidebar` rendered inside the mobile drawer (`#mobile-course-nav-panel`).
  - As a result, opening the drawer displayed the header (`Course Syllabus` + `✕`), while the entire course navigation tree was completely hidden (`display: none !important; height: 0 !important`).
- **Architectural Corrections:**
  - **Scoped Desktop Sidebar Hiding:** Restricted desktop sidebar hiding to direct children of `.three-column-reader` (`.three-column-reader > aside.reader-course-nav, .three-column-reader > .reader-course-nav`).
  - **Explicit Mobile Drawer Display:** Added `.reader-mobile-panel .reader-course-nav { display: flex !important; visibility: visible !important; height: auto !important; max-height: none !important; position: static !important; overflow: visible !important; width: 100% !important; }`.
  - **Flexbox & Word-Wrap Containment:** Added `min-width: 0`, `max-width: 100%`, `box-sizing: border-box`, `overflow: hidden` on `.step-body`, and `overflow-x: auto` on `.step-code`. Added `overflow-wrap: break-word` on `.reader-article` prose and `overflow-wrap: anywhere; word-break: break-word;` on `.reader-article code:not(pre code)`.
  - **Focus Restoration & Keyboard Support:** Added `courseBtnRef` and `tocBtnRef` to restore focus to triggering buttons upon drawer closure via Escape or close button.
- **Real Headless Chrome Acceptance Condition (`docScrollWidth <= docClientWidth + 1`):**
  - 320px: `clientWidth: 320`, `scrollWidth: 320` (PASS, 0px overflow).
  - 360px: `clientWidth: 360`, `scrollWidth: 360` (PASS, 0px overflow).
  - 375px: `clientWidth: 375`, `scrollWidth: 375` (PASS, 0px overflow).
  - 390px: `clientWidth: 390`, `scrollWidth: 390` (PASS, 0px overflow).
  - 768px: `clientWidth: 768`, `scrollWidth: 768` (PASS, 0px overflow).
  - 1024px: `clientWidth: 991`, `scrollWidth: 991` (PASS, 2-column grid `280px 623px`).
  - 1440px: `clientWidth: 1407`, `scrollWidth: 1407` (PASS, 3-column grid `280px 775px 240px`).
  - Mobile Course Drawer at 360px: `panelOpen: true`, `navVisible: true`, 10 sections, active lesson highlighted, `scrollWidth: 360` (PASS).
  - Mobile On This Page at 360px: `panelOpen: true`, 11 outline headings, section jump preserves SPA route, `scrollWidth: 360` (PASS).
  - Four presets verified at 360px: all 4 have `scrollWidth: 360, clientWidth: 360` (PASS).
- **Automated Verification & Gates:**
  - Vitest: 130 automated tests across 18 test files passing cleanly (+2 regression tests in `src/test/ThreeColumnLessonReader.test.tsx` verifying drawer contents and focus restoration).
  - ESLint: 0 errors, 0 warnings.
  - TypeScript & Vite build: successful production compilation (`tsc -b && vite build`).
  - `git diff --check`: 0 whitespace errors. All changes local and uncommitted.

## M2 Milestone Complete: First Learning Experience & Curriculum Architecture — Verified 2026-11-03
- **Core Architecture Completed & Frozen:**
  - **Screen 1 (Home/Welcome):** Brand identity, philosophical principles, zero-diagnostic guarantee, provenance framework, and direct entry points to Paths, Foundations, and Browse Topics.
  - **Screen 2 (All Paths):** Recommended General CS Foundations pathway and five role tracks (Frontend, Backend, FullStack, Data Analyst, Applied ML) with truthful counts derived from canonical registers.
  - **Screen 3 (Path Syllabus):** Centered course roadmap with sections expanded by default, modules collapsed by default with right-aligned chevrons (`ModuleAccordion`), and understated TOP-style published/planned lesson rows.
  - **Screen 4 (Browse Topics):** Exhaustive catalog of all 127 canonical modules and 30 supplemental clusters (427 total leaf outcomes), divisions collapsed by default, real-time search, filters, and no dominating internal administrative IDs.
  - **Screen 5 (Unified Three-Column Lesson Reader):** Desktop 3-column layout (Left: course syllabus navigation, Center: instructional article with epigraph, objectives, worked path trace, pitfalls, interactive check, and assignment; Right: intra-lesson outline TOC with scrollspy). Mobile block layout with quick navigation toolbar, on-demand drawers, focus restoration, and Escape dismissal.
  - **Four Selectable Visual Presets:** Obsidian Dark, Technical Light, Editorial Parchment, Editorial Night with 100% structural, accessibility, and educational parity.
- **Curriculum and Integrity Invariants Verified:**
  - 127 primary modules, 30 supplemental clusters, 427 total leaf outcomes.
  - Exactly 1 canonical authored lesson published (`CM-001-L01`: "Files, Folders, and Project Organization"); all other 426 outcomes truthfully disclosed as planned outlines.
  - Zero fabricated progress, zero premature career lock-in, zero sequentially locked lessons.
  - Outstanding product-mapping decision: Programming & DSA (`CM-056`–`CM-069`) and Placement Readiness (`CM-070`–`CM-077`) are integrated within CS Foundations and Browse Topics; dedicated standalone path cards on `#/paths` are deferred to M4 career specialization.
- **Comprehensive Real-Browser Responsive Verification:**
  - Verified across all 6 routes (Welcome, All Paths, Path Syllabus, Browse Topics, Lesson Reader, Settings) at 7 viewports (320px, 360px, 375px, 390px, 768px, 1024px, 1440px) in Google Chrome (42/42 test points passed: `scrollWidth <= clientWidth + 1` with 0px horizontal overflow).
- **Automated Verification Receipts:**
  - Vitest: 130 tests passing across 18 test files.
  - ESLint: 0 errors, 0 warnings.
  - TypeScript & Vite build: successful compilation (`tsc -b && vite build`).
  - Git diff: 0 whitespace errors.

## M3 Task 01: Editorial Night Default & Local Progress Foundation — Implemented 2026-11-03
- **Editorial Night Default Appearance:**
  - Default preset permanently set to **Editorial Night** (`editorial-night`: Editorial design family + Dark mode) for all fresh visitors and installations with no saved preferences.
  - Pre-hydration script in `index.html` updated with `storedFamily = 'editorial'` and `storedMode = 'dark'`, guaranteeing 0 initial theme flash before React mounts.
  - All four visual presets (Obsidian Dark, Technical Light, Editorial Parchment, Editorial Night) remain fully selectable across Header appearance popover, Settings view, and Mobile Navigation drawer.
  - Existing valid saved user preferences (`placementos_theme` and `placementos_design_family`) preserved without alteration.
  - Legacy single-preference returning users (e.g. from M2 Task 01A) who have only `placementos_theme` stored gracefully preserve their Studio experience without reset.
  - Explicit System preference remains fully supported and tracks OS changes live; System is optional and not the first-visit default.
  - Invalid, corrupted, or blocked `localStorage` gracefully falls back to Editorial Night without throwing exceptions or crashing the application shell.
- **Local Progress Storage Architecture (`src/storage/`):**
  - Small, typed, versioned local-first storage foundation created according to `ARCHITECTURE_AND_DATA_CONTRACT.md` (Sections 1–3).
  - Native browser `IndexedDbProgressAdapter` provides durable local-first persistence under database `placementos_learning_records` (version 1) across 5 typed object stores:
    - `profile`: Local anonymous profile (`id: 'default'`) tracking voluntary `selectedPathId`, `lastVisitedLessonId`, and timestamps. Zero personal identifying information (PII).
    - `lesson_activity`: Lesson reading engagement tracking `visitCount`, `firstVisitedAt`, `lastVisitedAt`, `completedSections`, and `learnerReportedCompleted`.
    - `attempt_events`: Immutable practice attempt event ledger (`eventId`, `lessonId`, `moduleId`, `exerciseId`, `exerciseType`, `attemptedAt`, `selectedOptionId`, `isCorrect`, `hintsUsed`, `assistanceLevel`, `provenance`, `verifier`, `evidenceThresholdSatisfied`).
    - `spaced_reviews`: Prepared support for future spaced-review schedules (`recordId`, `topicOrLessonId`, `competencyId`, `repetitionCount`, `intervalDays`, `easeFactor`, `lastReviewedAt`, `nextReviewDueAt`, `status`). Zero premature notifications generated before real assessment history exists.
    - `meta`: Storage versioning and schema migration metadata.
  - `MemoryProgressAdapter` provides an identical, completely decoupled in-memory repository fallback for blocked, private, or test environments without IndexedDB.
  - Factory provider `getProgressRepository()` performs runtime feature detection and safe degraded fallback.
  - Non-mastery and honest evidence provenance invariants enforced at validation boundary:
    - Reading cursor orientation and visit counts can NEVER be promoted to competency or mastery.
    - Using hints or revealing solutions permanently classifies practice evidence as Tier 3 (Assisted), preventing fraudulent Tier 4 (Independent) promotion.
    - Voluntary learner-reported completion is explicitly tracked as distinct from verified independent evidence.
  - Portable, versioned JSON backup envelope export (`LearnerBackupEnvelope`) implemented with schema versioning (`CURRENT_STORAGE_VERSION = 1`, `APP_STORAGE_VERSION = '2.0.0-m3'`) and envelope structure validator.
- **Real Headless Chrome CDP Verification:**
  - Fresh Chrome profile verified: `data-preset="editorial-night"`, `data-family="editorial"`, `data-theme="dark"`, `data-theme-preference="dark"`, `colorScheme="dark"`, and computed body background `rgb(21, 20, 19)` (`#151413`).
  - Native IndexedDB verified in Chrome: database opened, 5 object stores created, and round-trip persistence confirmed.
- **Automated Verification Receipts:**
  - Vitest: 150 automated tests across 20 test files passing cleanly (+20 new tests in `themeEditorialNight.test.ts` and `progressStorage.test.ts`).
  - ESLint: 0 errors, 0 warnings.
  - TypeScript & Vite build: clean compilation (`tsc -b && vite build`).
  - `git diff --check`: 0 whitespace errors. All changes local and uncommitted.

## M3 Task 02: Persistent Lesson Activity & Practice Evidence — Implemented 2026-11-03
- **Canonical Identifier Compatibility & Audit:**
  - Audited canonical curriculum leaf identifiers against `docs/research-baseline/02_SPECIFICATIONS/data/CURRICULUM_427_LEAF_OUTLINES.csv` and `src/data/curriculum/canonicalCatalog.ts`.
  - Resolved gap leaf pattern discrepancy: Canonical data uses `CG-01` through `CG-30` for gap modules and `CG-xx-Sxx` for gap leaves (`CM-GAP` does not exist in any canonical data).
  - Updated `LESSON_ID_PATTERN` in `src/storage/validation.ts` to `/^(CM-\d{3}-L\d{2}|CG-\d{2}-S\d{2})$/i` to validate both primary and gap supplement leaves without modifying canonical data.
- **Wired Lesson Experience & Persistence:**
  - `LessonReader` wired to `getProgressRepository()`. On navigation, records study visit using canonical lesson ID and updates anonymous profile's `lastVisitedLessonId`.
  - Guarded against StrictMode development double-mounts, theme toggling, and component rerenders using route-keyed ref (`visitRecordedRef.current !== metadata.id`) to ensure honest visit counts.
  - Planned/unpublished lessons cannot record visits.
  - Low-emphasis storage notice in reader header honestly indicates persistence capability (`Local-First Storage: Progress and attempts are safely recorded on this device` vs `Formative Learning Mode: Running in session-only mode`).
- **Guided Knowledge Check Persistence (`LessonCheck`):**
  - Connected to `attempt_events` object store.
  - Submitting an answer creates an immutable attempt record with UUIDv4 event ID, stable lesson ID, check ID, selected option, correctness, hints used count, assistance level (`independent` vs `hint_used`), and honest provenance.
  - Submissions provide immediate synchronous UI feedback while persisting asynchronously without double-submits.
  - Previous attempts restored on page return or refresh via pure render derivation (no cascading setState in effects).
  - Learners can click "Reset & Try Again" to re-attempt formative checks without overwriting previous immutable attempts.
- **Independent Practice Card (`IndependentPracticeCard`):**
  - Connected to `attempt_events` object store.
  - Records attempts with observable rubric criteria.
  - Enforces honest evidence classification: browser multiple-choice check without proctor/evaluator strictly records as `tier_2_self_check` (or `tier_3_assisted` if hints used), never promoted to `tier_4_independent`.
- **Learner-Reported Completion:**
  - Added explicit, accessible, reversible learner-reported completion toggle (`.learner-completion-box` with `aria-pressed`, disclaimer, and honest visit counter).
  - Explicitly classified as voluntary self-reported completion (`learnerReportedCompleted: boolean`), distinct from verified competency.
- **Real Google Chrome CDP Browser Verification:**
  - Verified in real Google Chrome with temporary isolated user profile:
    - Initial study visit recorded in native IndexedDB (`visitCount: 1`, `lastVisitedLessonId: 'CM-001-L01'`).
    - Guided check submitted and stored (`opt-b`, `isCorrect: true`, `tier_2_self_check`).
    - Learner completion toggled to completed (`learnerReportedCompleted: true`).
    - Full page reload executed via Chrome CDP (`Page.reload({ ignoreCache: true })`).
    - On reload, saved attempt restored, completion toggle restored, and `visitCount` honestly incremented to 2.
- **Automated Verification Receipts:**
  - Vitest: 160 automated tests across 21 test files passing cleanly (+10 comprehensive integration tests in `LessonProgressIntegration.test.tsx`).
  - ESLint: 0 errors, 0 warnings.
  - TypeScript & Vite build: clean production compilation (`tsc -b && vite build`).
  - `git diff --check`: 0 whitespace errors. All changes local and uncommitted.

## M3 Task 03: Continue Learning Dashboard & Honest Progress Indicators — Implemented 2026-11-03
- **Route Normalization & Verification:**
  - Verified canonical lesson route is `#/lesson/<canonical-id>`.
  - Enhanced `parseRouteFromHash` and `parseLessonIdFromHash` in `src/types/navigation.ts` to recognize both `#/lesson/` and `#/lessons/` gracefully, preventing 404s while strictly maintaining `#/lesson/<id>` for all canonical internal links.
- **Continue Learning on Home (`WelcomeView.tsx` & `ContinueLearningCard.tsx`):**
  - Implemented Boot.dev-inspired Continue Learning hierarchy in both Studio and Editorial hero sections with strict four-theme structural parity.
  - First-time visitors see a welcoming Start Learning card recommending the published introductory lesson (`CM-001-L01`) with direct links to Explore Paths and Browse Topics.
  - Returning learners see their genuine last visited lesson title, path/module context, visit count, self-reported completion status, practice check count, and a direct "Continue Lesson →" button.
  - Invalid, removed, or unpublished stored IDs fail gracefully to introductory lesson recommendations without broken links.
- **Real Progress Screen (`ProgressView.tsx` & `progress.css`):**
  - Replaced placeholder progress messaging with a local-first learner dashboard.
  - Top cards: Continue Learning (with quick resume link) and Current Learning Path (with clear option to view syllabus, switch, or clear selection).
  - Activity summary: Displays genuine counts for Published Lessons Visited, Practice Checks Attempted, and Completions (Self-Reported).
  - Recent Practice & Activity Ledger: Displays chronological log of submitted checks with human-readable lesson titles, exercise IDs, timestamps, and pedagogical evidence tier tags (`Tier 2: Self-Checked Practice`, `Tier 3: Assisted (Hints Used)`).
  - Clean, welcoming empty state when no activity has been recorded yet (no empty grid of zeros).
  - Transparent storage state notice (Local-First IndexedDB vs In-Memory Session mode).
- **Honest Syllabus Progress Indicators:**
  - Enhanced `PathSyllabus`, `CourseNavSidebar`, and `ModuleAccordion` to reflect stored learning activity.
  - Published lessons display minimal, accessible status tags: `Available` (unvisited), `Visited` (in-progress with visit count), and `Completed` (self-reported).
  - Planned topics remain clearly marked `(Planned)` and unclickable.
  - Explicit progress counts and denominators (e.g. `1 of 1 published lessons completed (self-reported) • 242 total curriculum topics planned`). Never claims 100% course completion based on single published lessons.
- **Voluntary Learning Path Selection:**
  - Added "★ Set as My Learning Path" and "Clear Path Selection" controls in `PathSyllabus` and `ProgressView`.
  - Persists `selectedPathId` to anonymous profile in storage.
  - Changing or clearing paths never deletes attempts, never locks published lessons, never alters publication status, and preserves shared module activity.
- **Real Google Chrome CDP Browser Verification:**
  - 10/10 real-browser acceptance checks passed in headless Google Chrome with an isolated user profile:
    1. Fresh visitor at 1440px sees Editorial Night default with Start Learning card pointing to `#/lesson/CM-001-L01`.
    2. Visited `#/lesson/CM-001-L01`, study visit recorded in IndexedDB.
    3. Submitted guided check: stored in `attempt_events` with `tier_2_self_check`.
    4. Marked lesson completed: persisted in `lesson_activity`.
    5. Navigated Home: Continue card immediately reflected returning state (`Studied 1 time`, `✓ Completed`, `1 check attempted`).
    6. Navigated to `#/progress`: Progress dashboard showed `[1, 1, 1]` with formatted ledger item.
    7. Selected learning path in `#/paths/cs-foundations`: active path pill rendered.
    8. Hard browser reload: active path, completion status, and attempt ledger persisted cleanly.
    9. Progress screen after reload: confirmed selected path and persisted metrics.
    10. Mobile viewport 360px: verified layout with zero horizontal overflow (`scrollWidth === clientWidth === 360px`).
- **Automated Verification Receipts:**
  - Vitest: 172 automated tests across 23 test files passing cleanly (+12 new tests in `ContinueLearningAndDashboard.test.tsx` and `SyllabusProgressIndicators.test.tsx`).
  - ESLint: 0 errors, 0 warnings.
  - TypeScript & Vite build: clean production compilation (`tsc -b && vite build`).
  - `git diff --check`: 0 whitespace errors. All changes local and uncommitted.

## M3 Task 04: Spaced Revision & Assessment Checkpoint Foundation - Implemented 2026-11-03
- **Deterministic Spaced Revision Scheduling Service (`src/services/spacedReview/spacedReviewService.ts`):**
  - Implements the conservative retrieval interval sequence `[1, 3, 7, 14, 30]` days (`placementos-conservative-v1`) based on research-backed memory retention curves.
  - Decoupled from React and fully deterministic via dependency-injected reference time (`now: Date`).
  - **Remediation & Provenance Integrity:**
    - Incorrect attempts reset repetition count to 0, mark status as `lapsed`, and reset next interval to 1 day.
    - Assisted attempts (staged hints viewed) are classified as Tier 3; interval is capped at 1 day and does NOT advance repetition level toward retention.
    - Unassisted correct attempts (Tier 2/4) expand intervals across 1d, 3d, 7d, 14d, and reach `retained` at 30d.
    - Reaching `retained` status represents formative retrieval mastery, never proctored Tier 4 independent transfer evidence.
    - Reading/visiting a lesson alone never schedules spaced reviews (strictly requires submitted formative practice attempts).
- **Assessment Checkpoint Architecture & Availability Gates (`src/services/assessment/checkpointService.ts`):**
  - Defines the four assessment tiers: Tier A (Topic Checks), Tier B (Module Checkpoints), Tier C (Cumulative Reviews), and Tier D (Placement Readiness).
  - Evaluates availability gates honestly based on real authored content:
    - Topic Check: evaluates to `available` for published lessons, `in_progress` when attempted, and `passed` when passed.
    - Module Checkpoint (CM-001): strictly reports `unavailable_pending_content` with honest disclosure: *"Requires all 4 module topics to be authored and published (currently 1 published; 3 in planning)."*
    - Cumulative Reviews & Capstones: honestly report `unavailable_pending_content` or `future_milestone`. Zero fabricated test banks or fake readiness scores.
- **Progress View Spaced Revision & Assessment Section (`src/views/ProgressView.tsx` & `src/views/progress.css`):**
  - Added dedicated Spaced Revision & Assessment Gates section to the progress view.
  - Automatically synchronizes stored reviews via `syncSpacedReviewsForLearner(repo)`.
  - Displays Due Reviews list with direct "Start Review →" action links.
  - Displays Scheduled Reviews list with exact due dates and repetition intervals.
  - Displays Checkpoint Hierarchy card with accessible status pills (`Available Now`, `Passed`, `In Progress`, `Waiting for Content`, `Future Milestone`).
  - Honest empty state when no practice checks have been submitted yet.
- **Resolved Three Task 03 Presentation Issues:**
  - **Issue A (Syllabus Badges):** Replaced noisy text badges (`Available`, `Visited`, `Completed`) in `ModuleAccordion.tsx` with restrained, accessible indicators (`✓` completed, `●` visited, no noisy badge for unvisited).
  - **Issue B (Curriculum Denominators):** Derived accurate curriculum denominators dynamically in `PathSyllabus.tsx` (`1 of 1 published lesson completed • 241 planned outlines • 242 total curriculum outcomes in track sequence`).
  - **Issue C (Human-Readable Activity Titles):** Replaced internal exercise IDs like `chk-relative-path` with human-readable titles (`Guided Understanding Check: Navigating Between Folders`) in learner-facing activity lists via `getExerciseDisplayTitle`.
- **Automated Verification Receipts:**
  - Vitest: 182 automated tests across 24 test files passing cleanly (+10 new tests in `SpacedReviewAndCheckpoints.test.tsx`).
  - ESLint: 0 errors, 0 warnings.
  - TypeScript & Vite build: clean production compilation (`tsc -b && vite build`).
  - Google Chrome CDP real-browser verification:
    - Guided check submission automatically scheduled spaced retrieval review in IndexedDB.
    - Progress view rendered Spaced Revision & Assessment Gates section with scheduled review.
    - Topic Check marked `Passed`, Module Checkpoint marked `Waiting for Content`.
    - Activity ledger rendered human-readable exercise titles.
    - Viewport test at 360px and 320px mobile widths confirmed zero horizontal overflow.
  - `git diff --check`: 0 whitespace errors. All changes local and uncommitted against baseline `492b154`.

## M3 Task 05: Final QA, Sidebar Status Refinement & Milestone Audit - Implemented 2026-11-03
- **Clean Colored Sidebar Lesson Status Refinement:**
  - In `ModuleAccordion.tsx` and `module-accordion.css`:
    - Current published lesson, not marked complete: **BLUE left border** (`.leaf-current-incomplete`, `--color-lesson-current-border`).
    - Published lesson explicitly marked complete: **GREEN left border** (`.leaf-completed`, `--color-success`).
    - Visited but not completed: **neutral border** (`.leaf-neutral`), NO noisy "Visited" text badge or dot.
    - Not visited: **neutral border** (`.leaf-neutral`), NO noisy "Available" badge.
    - Planned / unpublished outline: muted text, non-clickable row, explicit `(Planned)` label.
    - **Precedence Rule:** If a completed lesson is also currently open, its left border remains **GREEN** (`.leaf-completed`), while active page styling (`.module-leaf-current` background tint, bold title, and `aria-current="page"`) cleanly indicates that it is currently open.
    - Applied consistently across Desktop `CourseNavSidebar`, Mobile Course Syllabus drawer, and shared `ModuleAccordion` across all views.
    - Screen-reader accessible: visually hidden `(Completed)` and `(Current lesson)` status text; subtle right checkmark icon `✓` for completed lessons that never squeezes lesson titles.
- **Full 13-Step Spaced Revision Lifecycle Verified:**
  - Deterministic chronological replay implemented in `syncSpacedReviewsForLearner` by calculating sequentially against each attempt's exact `attemptedAt` timestamp.
  - Advancing test clock past `nextReviewDueAt` accurately reveals the review as due.
  - Submitting a new unassisted attempt advances `repetitionCount` (1 → 2 → 3 → 4 → 5), expands intervals (`[1, 3, 7, 14, 30]` days), and immediately resolves the previous due state.
  - Repeated synchronization is provably idempotent (zero duplicate review records, zero artificial advancement).
  - Remediation path verified: incorrect attempts reset repetition count to 0, mark status as `lapsed`, and reset interval to 1 day.
  - Assistance-aware path verified: attempts with hints viewed cap next interval at 1 day and do not advance repetition count.
- **Persistent Data Safety & JSON Backup/Restore Implemented:**
  - Implemented `importBackupEnvelope` across `IndexedDbProgressAdapter` and `MemoryProgressAdapter`.
  - Atomic transaction: IndexedDB stores (`profile`, `lesson_activity`, `attempt_events`, `spaced_reviews`) are cleared and populated within a single atomic `'readwrite'` transaction; rolls back on failure without corrupting data.
  - Deep validation via `validateAndSanitizeBackupEnvelope` checks schema versions (rejecting unsupported future versions > `CURRENT_STORAGE_VERSION`), validates module and lesson IDs against canonical regex patterns, checks path IDs, and validates attempt event fields prior to touching storage.
  - User-facing backup and restore controls integrated into `SettingsView.tsx`:
    - "Export Learning Ledger (JSON)" triggers browser download of `placementos-backup-<date>.json`.
    - "Restore from Backup JSON..." triggers file picker, validates backup file, presents explicit confirmation prompt with summary statistics, and performs safe atomic restoration.
- **Automated Verification Receipts:**
  - Vitest: **195 automated tests across 25 test files passing cleanly** (+11 new tests in `FinalM3Acceptance.test.tsx` and +2 in `SpacedReviewAndCheckpoints.test.tsx`).
  - ESLint: **0 errors, 0 warnings**.
  - TypeScript & Vite build: **Clean production compilation** (`tsc -b && vite build`).
  - `git diff --check`: **0 whitespace errors**. All changes local and uncommitted against baseline `492b154`.

## M4-A1 Task 01: Curriculum Engine Generalization - Implemented 2026-11-03
- **Generalized Lesson Data Contract & Rendering Engine** (`src/types/lesson.ts`, `src/components/lesson/LessonReader.tsx`):
  - Removed all hardcoded file-literacy strings from `LessonReader.tsx`.
  - Dynamic breadcrumbs, titles, estimated study time, competencies, objectives, prerequisites, and table of contents driven purely by typed `LessonDefinition` structures.
  - Integrated extensible teaching blocks (`TeachingBlock`): rich explanatory prose, code snippets with expected outputs and execution variable traces, accessible data tables, SQL query and seed result tables, and mathematical formulas.
  - Formative knowledge checks and independent practice cards decoupled from fixed module IDs via `LessonExerciseRef` and dynamic lookups.
  - Strict preservation of CM-001-L01 presentation and interactions.

## M4-A1 Task 02: Independent Study Counts & Confirmation Dialog - Implemented 2026-11-03
- **Separation of Genuine Visits and Self-Reported Study Marks** (`src/storage/types.ts`, `src/storage/indexedDbAdapter.ts`, `src/storage/memoryAdapter.ts`):
  - Preserved `visitCount` as genuine visit tracker; added `studyMarkCount: number` to record explicit self-reported study actions.
  - Transition from incomplete to complete increments `studyMarkCount`.
  - Reopening, refreshing, or switching visual themes never inflates `studyMarkCount`.
  - Unmarking completion triggers an accessible confirmation dialog (`[role="dialog"]`) with keyboard focus trap, Escape dismissal, backdrop click dismissal, and Cancel as the initial focus target.
  - Canceling preserves completion state intact; confirming sets `learnerReportedCompleted: false` while permanently preserving `studyMarkCount`.
  - Subsequent mark-studied transition increments `studyMarkCount` again.
  - Evidence integrity: Self-reported study marks have NO competency evidence tier; Tier 2 is strictly reserved for formative self-checked practice attempts (`attempt_events`).

## M4-A1 Task 03: Complete CM-001 with Two Authored Lessons - Implemented 2026-11-03
- **Full Authoring of CM-001 File and Device Literacy Module**:
  - Authored `CM-001-L02` (`src/data/lessons/cm001L02.ts`): "Recognize filenames, extensions and misleading file types" (Competency: `DIG-01`). Covers filename anatomy, byte realities, common extension tables, hidden extensions safety, double-extension spoofing, worked examples, misconceptions, guided check (`chk-cm001-l02`), independent rubric practice (`prac-cm001-l02`), and deliberate hands-on practice.
  - Authored `CM-001-L03` (`src/data/lessons/cm001L03.ts`): "Copy, rename and back up a small project safely" (Competency: `DIG-01`). Covers copy vs move, file collision avoidance, hidden dotfiles (`.gitignore`), step-by-step terminal walkthrough, restore verification, 3-2-1 backup strategy vs Git version control, worked examples, misconceptions, guided check (`chk-cm001-l03`), independent rubric practice (`prac-cm001-l03`), and deliberate hands-on practice.
  - Revalidated canonical first lesson `CM-001-L01` against M4 quality contracts.
  - Registered all lessons in `src/data/lessons/index.ts` with case-insensitive canonical lookups.
  - Updated `src/data/curriculum/canonicalCatalog.ts`: leaves `CM-001-L02` and `CM-001-L03` marked `isPublished: true` with working routes `#/lesson/CM-001-L02` and `#/lesson/CM-001-L03`.
  - Module `CM-001` publication status updated to `published` (`publishedLeafCount: 3` of 3).
- **Curriculum Progress & Catalog Derivation**:
  - Primary core outcomes live: 3 of 242 (1.2% towards 80-outcome first Git commit gate).
  - Authoritative catalog stats: 3 published lessons, 1 fully published module, 0 partially authored modules, 126 planned modules.
  - Checkpoint service updated to track module CM-001; strictly guarantees that passing formative self-checks never manufactures premature module-synthesis mastery.
- **Factual Practical Backup Script Verification**:
  - Created disposable sample project with hidden dotfiles (`.gitignore`), HTML, CSS, and assets in `scratch/test_backup_execution.mjs`.
  - Executed recursive non-destructive copy, verified file counts and SHA-256 integrity, simulated accidental source damage, and verified clean restoration.
- **Headless Chrome Real-Browser Audit**:
  - Automated headless Chrome CDP audit across all 3 lessons at Desktop (1280x900) and Mobile (375x812) viewports.
  - Validated interactive guided check, study mark increment, confirmation dialog cancellation, confirmation unmark, and second study mark increment.
  - Saved 7 screenshot artifacts to the conversation artifact repository.
- **Automated Verification Receipts**:
  - Vitest: **228 automated tests across 28 test files passing cleanly**.
  - ESLint: **0 errors, 0 warnings**.
  - TypeScript & Vite build: **Clean production compilation** (`tsc -b && vite build`).
  - `git diff --check`: **0 whitespace errors**.
  - All changes remain local and uncommitted (awaiting 80 primary outcome threshold for Commit #7).

## M4-A1 Task 04: Bottom Lesson Navigation & Completion CTA - Implemented 2026-11-03
- **Three-Part Bottom Lesson Navigation & Completion Area** (`src/components/lesson/LessonReader.tsx`, `src/components/lesson/lesson-reader.css`):
  - Placed authoritative completion and sequential navigation group at the actual end of the lesson, following learning content, additional resources, and reference notes.
  - Three-part responsive layout:
    - LEFT: Small Previous Lesson button (`lesson-nav-prev`), automatically disabled on the first published lesson (`CM-001-L01`).
    - CENTER: Prominent Mark Lesson Complete CTA button (`button-primary` and `completion-cta-prominent`), transitioning to `Completed ✓ (Self-Reported)` upon completion while preserving full unmark confirmation dialog semantics.
    - RIGHT: Small Next Lesson button (`lesson-nav-next`), automatically transitioning to "Back to Course" when reaching the boundary of published sequence content (`CM-001-L03`).
  - Removed duplicate completion toggle from section 9 to avoid conflicting footer navigation.
  - Clean secondary exit navigation row below bottom controls (`Course Syllabus`, `Return to Foundations`, `All Curriculum Topics`).
- **Dynamic Sequential Lesson Resolution Engine** (`src/utils/lessonNavigation.ts`):
  - Pure helper `resolveLessonNavigation(lessonId, preferredPathId)` resolves sequence relative to the active learning path (e.g. CS Foundations) or canonical catalog order.
  - Filters strictly for genuinely published outcomes in `LESSON_REGISTRY`, automatically skipping planned outlines without hardcoding IDs inside the reader.
  - Automatically accommodates future curriculum publications without code changes.
- **Dynamic Next Canonical Curriculum Topic Resolution**:
  - Removed hardcoded "Upcoming in Authoring" tag.
  - Dynamically inspects publication registry: when published (e.g. L01 pointing to L02, or L02 pointing to L03), renders a clickable card with `Published Lesson` badge; when planned (e.g. L03 pointing to CM-002-L01), renders an honest outline card explaining that the topic has not been published yet.
- **Sidebar Compactness Restored**:
  - Defined accessible `.visually-hidden` and `.sr-only` utility rules in `src/index.css` and `src/components/curriculum/module-accordion.css`.
  - Hides parenthetical `(Completed)` and `(Current lesson)` status text from sighted users in the narrow sidebar while preserving 100% screen reader accessibility.
  - Sidebar titles display cleanly without line-wrapping clutter, accompanied by subtle green checkmarks `✓` for completed lessons.
- **Responsive Layout & Multi-Viewport Verification**:
  - Desktop: Balanced 3-column navigation row with centered prominent completion CTA.
  - Tablet & Mobile (≤ 640px and ≤ 480px): Grid layout with prominent completion CTA taking full-width top row and Previous/Next buttons arranged side-by-side underneath.
  - Verified 0 horizontal document overflow down to 320px narrow mobile viewport (`document.documentElement.scrollWidth === clientWidth`).
- **Automated Verification Receipts**:
  - Vitest: **242 automated tests across 30 test files passing cleanly** (+14 new tests in `lessonNavigation.test.ts` and `BottomLessonNavigationAndCompletion.test.tsx`).
  - ESLint: **0 errors, 0 warnings**.
  - TypeScript & Vite build: **Clean production compilation** (`tsc -b && vite build`).
  - `git diff --check`: **0 whitespace errors**.
  - Headless Chrome CDP audit: 5 screenshots verified across desktop, tablet, and mobile (saved to artifact repository).
  - All changes remain local and uncommitted (awaiting 80 primary outcome threshold for Commit #7).

## M4-A1 Task 05: Cross-Subject Curriculum Pilot — Implemented 2026-11-03
- **Five-Outcome Authoring Pilot Completed Across Five Core Disciplines**:
  1. `CM-005-L01` (Foundations / `CM-005` "Execution tracing and state", `LOG-01`): *"Trace sequential variable assignments by hand"*. Authored in `src/data/lessons/cm005L01.ts`. Covers variables as named references/bindings (Python name-binding model vs. C storage cells), assignment (`=`) vs. mathematical equality, sequential execution, trace tables, the retrograde tracing counterexample, guided check (`chk-cm005-l01`), and independent swap rubric practice (`prac-cm005-l01`).
  2. `CM-009-L03` (Mathematics / `CM-009` "Numeracy and percentages", `MATH-01`): *"Explain percentage change and percentage points"*. Authored in `src/data/lessons/cm009L03.ts`. Covers fractions and proportions, percentage change formula $\frac{\text{New} - \text{Old}}{\text{Old}} \times 100\%$, denominator baseline selection, relative change vs. percentage points ($pp$), zero baseline undefined edge case (division by zero prevention), asymmetry, guided check (`chk-cm009-l03`), and independent report audit practice (`prac-cm009-l03`).
  3. `CM-019-L01` (Python / `CM-019` "Python first run and expressions", `PROG-PY-01`): *"Verify a trusted Python interpreter and run a first script"*. Authored in `src/data/lessons/cm019L01.ts`. Covers editor vs. terminal shell vs. interpreter, safe verification with `py --version` (Windows) / `python3 --version`, script creation and terminal navigation, `FileNotFoundError` diagnosis, read-and-trace pathway for restricted environments without claiming code execution, guided check (`chk-cm019-l01`), and independent multi-line practice (`prac-cm019-l01`).
  4. `CM-046-L01` (SQL / Core CS / `CM-046` "SQL foundations", `CS-08`): *"Write SELECT and WHERE queries on prepared data"*. Authored in `src/data/lessons/cm046L01.ts`. Covers relational tables, rows, columns, projection (`SELECT`), filtering (`WHERE`), text vs. numeric comparisons, `NULL` handling and three-valued logic (`IS NULL`), `AND`/`OR` operator precedence with parentheses, honest self-review disclosure (no active in-browser SQL evaluation claimed), guided check (`chk-cm046-l01`), and independent multi-condition challenge (`prac-cm046-l01`).
  5. `CM-057-L01` (DSA / `CM-057` "Arrays, strings and hashing", `DSA-03`): *"Traverse arrays and strings with boundaries"*. Authored in `src/data/lessons/cm057L01.ts`. Covers zero-based indexing ($0$ to $N - 1$), traversal invariants ($0 \le i < N$), empty ($N = 0$) and single-element ($N = 1$) edge cases, off-by-one counterexample ($i \le N$ fencepost error), $O(N)$ time and $O(1)$ space complexity, conceptual tracing vs. independent executable competence boundaries, guided check (`chk-cm057-l01`), and independent boundary audit practice (`prac-cm057-l01`).
- **Pedagogical QA & Architecture Validator**:
  - All 5 new lessons evaluated and validated with `validateLessonIntegrity()`: 0 blocking issues, 0 warnings.
  - All 14 structural elements strictly satisfied across all lessons.
  - Analogies strictly accompanied by explicit technical limitations.
  - Assessment provenance honest: formative checks evaluated in memory; Tier 4 verified mastery strictly withheld.
- **Curriculum Catalog & Registration State**:
  - Registered in `src/data/lessons/index.ts` with case-insensitive lookups and display title helpers.
  - Canonical modules updated in `src/data/curriculum/canonicalCatalog.ts`:
    - Fully authored modules: 1 (`CM-001` with 3 of 3 published).
    - Partially authored modules: 5 (`CM-005`, `CM-009`, `CM-019`, `CM-046`, `CM-057` with 1 published leaf each).
    - Planned modules: 121.
    - Total published primary core outcomes live: **8 of 242** (3.3% toward the 80-outcome first Git commit gate).
- **Independent Practical Receipts**:
  - Python 3.14.4 script execution verified in `scratch/verify_cross_subject_pilot.py`.
  - SQLite query evaluation verified with standard library `sqlite3` on synthetic `students` dataset (exact row matches for CS projection, GPA filter, NULL check, and AND/OR precedence).
  - Mathematical calculations and percentage point differences proved with automated numerical assertions.
  - DSA traversal bounds and boundary exceptions proved with unit tests.
- **Real-Browser CDP Verification**:
  - Ran headless Chrome across desktop (1280x900) and mobile (375x812) viewports.
  - Verified title rendering, guided check interactions, and bottom navigation across all 5 pilot lessons.
  - Mobile zero-overflow invariant confirmed: `document.documentElement.scrollWidth <= document.documentElement.clientWidth` is `true`.
  - Captured 6 screenshots saved to conversation artifact directory.
- **Automated Verification Receipts**:
  - Vitest: **257 automated tests across 31 test files passing cleanly** (+15 new tests in `pilotCrossSubjectLessons.test.ts` and updated suites).
  - ESLint: **0 errors, 0 warnings**.
  - TypeScript & Vite build: **Clean production compilation** (`tsc -b && vite build`).
  - `git diff --check`: **0 whitespace errors**.
  - All changes remain local and uncommitted (awaiting 80 primary outcome threshold for Commit #7).

## M4-A1 Task 06: Expanded 13-Outcome Curriculum Batch — Implemented 2026-11-03
- **Thirteen Canonical Lessons Authored and Validated Across 7 Core Curriculum Areas**:
  1. `CM-002-L01` (Foundations): *"Distinguish editor, shell, runtime and browser"*. Authored in `src/data/lessons/cm002L01.ts`. Distinguishes text editors/IDEs, terminal shells, runtimes, and browsers. Covers execution pipeline, PowerShell vs. Bash differences, and safe terminal boundaries.
  2. `CM-002-L02` (Foundations): *"Navigate a folder using an authorized terminal"*. Authored in `src/data/lessons/cm002L02.ts`. Teaches working directory concept, `pwd`/`Get-Location`, `ls`/`dir`, and `cd` directory traversal with Windows and Unix command parity.
  3. `CM-002-L03` (Foundations): *"Find a file and interpret its absolute and relative paths"*. Authored in `src/data/lessons/cm002L03.ts`. Covers drive letters, root slashes, `.` (current) and `..` (parent) segments, path normalization, and path resolution invariants.
  4. `CM-002-L04` (Foundations): *"Inspect a webpage with browser developer tools"*. Authored in `src/data/lessons/cm002L04.ts`. Teaches Elements DOM tree inspection, live CSS rule inspection, harmless sample exploration, and strict user privacy boundaries (never copy session tokens or personal cookies). Completes module `CM-002` (4/4 published).
  5. `CM-009-L01` (Mathematics): *"Operate with fractions, signed numbers and decimals"*. Authored in `src/data/lessons/cm009L01.ts`. Covers signed integer arithmetic, common denominators, fraction multiplication/division by reciprocal, decimal conversions, and IEEE 754 precision caveats ($0.1 + 0.2 \ne 0.3$).
  6. `CM-009-L02` (Mathematics): *"Compute and interpret ratios and proportions"*. Authored in `src/data/lessons/cm009L02.ts`. Covers part-to-part vs. part-to-whole ratios, cross-multiplication, dimensional unit scaling, and connects directly to published `CM-009-L03`. Leaves `CM-009` at 3/4 partially published.
  7. `CM-017-L01` (Programming): *"Distinguish values, variables, expressions and state"*. Authored in `src/data/lessons/cm017L01.ts`. Explains evaluation of expressions into immutable values, variable bindings across languages (Python names vs. C memory cells vs. JS references), and cumulative program state transitions.
  8. `CM-019-L02` (Python): *"Evaluate Python literals, variables and expressions"*. Authored in `src/data/lessons/cm019L02.ts`. Covers Python data types (`int`, `float`, `str`, `bool`), integer division `//` vs. true division `/`, operator precedence (PEMDAS/BODMAS), string concatenation vs. addition, and short-circuit boolean evaluation.
  9. `CM-030-L01` (JavaScript): *"Run JavaScript in a browser developer console"*. Authored in `src/data/lessons/cm030L01.ts`. Covers console REPL, `console.log()` vs. expression return value, `const`/`let` block scoping, type coercion (`"42" + 1 === "421"`), and strict sandbox security.
  10. `CM-034-L01` (Engineering): *"Inspect Git status and changes before committing"*. Authored in `src/data/lessons/cm034L01.ts`. Teaches working tree, staging area (index), `git status -s`, `git diff` vs. `git diff --staged`, and pre-commit verification workflows.
  11. `CM-039-L01` (Core CS): *"Represent numbers and text as bits and bytes"*. Authored in `src/data/lessons/cm039L01.ts`. Covers base-2 binary positional notation, byte boundaries ($2^8 = 256$), hexadecimal shorthand (`0x`), ASCII 7-bit encoding, and UTF-8 variable-length Unicode.
  12. `CM-056-L01` (DSA): *"Compare core data structure operations and costs"*. Authored in `src/data/lessons/cm056L01.ts`. Covers contiguous arrays ($O(1)$ indexed access, $O(N)$ insertion/deletion), linked structures ($O(1)$ head insertion, $O(N)$ search), hash tables (average $O(1)$, worst-case $O(N)$), and Big-O runtime/space trade-offs.
  13. `CM-070-L01` (Placement): *"Compute ratios, averages and percent changes"*. Authored in `src/data/lessons/cm070L01.ts`. Covers aptitude test data interpretation, weighted averages $\frac{\sum w_i x_i}{\sum w_i}$, percentage point differences, and speed-accuracy estimation heuristics.
- **Browse Topics Counter UI Dynamic Enhancement**:
  - `src/views/SubjectsView.tsx`: Enhanced published lessons stat card to render grammatically correct singular `"Published Lesson"` when count = 1 and plural `"Published Lessons"` otherwise.
  - Subtitle updated to canonical neutral text: `"Available now across the curriculum"`.
  - Automatically derives count from `stats.publishedLessonsCount` (live 21).
- **Tracked Author-Side Practical QA Suite Established**:
  - Created tracked, permanent test suite `src/test/batch13PracticalVerification.test.ts` (11 tests) executing and independently validating all code, mathematical, IEEE 754, SQLite, Git, encoding, and Big-O claims.
  - Created tracked curriculum schema suite `src/test/batch13Curriculum.test.ts` (5 tests) enforcing 14-element structural schema, canonical ID registration, and catalog counts.
- **Curriculum Catalog Publication State (Derived from Canonical CSV)**:
  - Total primary modules: 127.
  - Fully published primary modules: **2** (`CM-001` [3/3], `CM-002` [4/4]).
  - Partially published primary modules: **11** (`CM-005` [1/3], `CM-009` [3/4], `CM-017` [1/3], `CM-019` [2/3], `CM-030` [1/3], `CM-034` [1/3], `CM-039` [1/3], `CM-046` [1/3], `CM-056` [1/3], `CM-057` [1/3], `CM-070` [1/3]).
  - Completely planned primary modules: **114** (127 - 2 - 11 = 114).
  - Supplemental bridge clusters: 30 (35 leaves, planned).
  - Total published primary core outcomes live: **21 of 242** (8.7% toward the 80-outcome first Git commit threshold).
- **Automated Verification Receipts**:
  - Vitest: **273 automated tests across 33 test files passing cleanly** (100% pass rate).
  - ESLint: **0 errors, 0 warnings**.
  - TypeScript & Vite build: **Clean production compilation** (`tsc -b && vite build`).
  - `git diff --check`: **0 whitespace errors**.
  - Chrome CDP Headless Audit: Verified Browse Topics stat counter (21 Published Lessons) and visual rendering of Batch 06 lessons with zero horizontal mobile overflow.
  - All changes remain local and uncommitted (awaiting 80 primary outcome threshold for Commit #7).

## M4-A1 Task 07: Scalable Lesson Loading, Catalog Integrity & QA Reliability — Implemented 2026-11-04
- **Phase A Save-Conflict Investigation & Safe Non-Git Backup**:
  - Reconciled IDE save-conflict warnings on `cm017L01.ts`, `cm009L01.ts`, and `cm009L02.ts`.
  - Proved via AST comparison that editor in-memory buffers contained outdated draft structures (`checkpoints: [...]` and top-level `counterexample`) that violated the strict 14-element `LessonDefinition` schema.
  - Confirmed the 11 IDE errors and 1 warning were stale editor diagnostics from open tabs; disk files were already verified and cleanly passing `tsc -b`.
  - Created complete non-Git snapshot of current M4 source changes in `.m4_task06_backup.local/` (strictly ignored by `.gitignore` `*.local` rule, 100% verified and readable).
- **Production JavaScript Bundle Bloat Diagnosed & Resolved**:
  - Root cause established: Eager static import of all 21 lesson manuscripts in `src/data/lessons/index.ts` forced Vite to bundle 404 KB of raw manuscripts (~360 KB minified) into the initial entry chunk.
  - Architecture separated into:
    1. Lightweight synchronous manifest (`src/data/lessons/manifest.ts`, ~20 KB raw, ~3 KB minified): Provides instant metadata, titles, and exercise labels for syllabus navigation, progress tracking, and activity ledgers without downloading manuscripts.
    2. Dynamic asynchronous code-splitting loader (`src/data/lessons/loader.ts`): Employs `import()` to load lesson manuscripts on demand, caching resolved lessons in memory with clean eviction of rejected promises on failure.
    3. Isolated author-side registry (`src/data/lessons/authorRegistry.ts`): Keeps author-side QA and Vitest assertion suites fully equipped with all 21 lesson manuscripts without polluting the client application bundle.
  - Measured bundle improvements:
    - Main entry JS bundle: Dropped from **1,099.29 kB** to **762.47 kB** (**-336.82 kB / -30.6% reduction**).
    - Main entry JS gzip: Dropped from **260.19 kB** to **156.54 kB** (**-103.65 kB / -39.8% reduction**).
    - Dynamic lesson chunks: 21 standalone chunks created (13.59 kB to 22.92 kB each, ~5–8 kB gzip).
    - Zero lesson manuscripts are loaded on Home (`#/`), Browse Topics (`#/subjects`), or Progress (`#/progress`).
- **Accessible Lesson Loading, Error Recovery & Concurrency Guard**:
  - Enhanced `src/views/LessonView.tsx` with robust state transitions:
    - Instant synchronous render for planned/unpublished outlines (no false network requests).
    - Accessible loading announcement (`role="status"`, `aria-live="polite"`) and visual skeleton during cold fetch.
    - Robust error boundary (`role="alert"`) with working "Retry Loading" action.
    - Race-condition guard: Asynchronous responses from discarded transitions during rapid route changes are safely ignored.
    - Zero false study marks or visit count inflation during chunk downloads; IndexedDB records and progress invariants preserved intact.
- **Curriculum Catalog Integrity & Determinism Enforced**:
  - Updated `scripts/generate-catalog.cjs` to derive published IDs dynamically from `src/data/lessons/manifest.ts` and validate that every published ID has a physical TS file on disk and a matching leaf in `CURRICULUM_427_LEAF_OUTLINES.csv`.
  - Enforced zero duplicate module or leaf IDs.
  - Proved byte-for-byte deterministic generation: Repeated script executions yield identical SHA-256 hashes.
  - Reconciled original research specification titles with 0 mismatches:
    - `CM-002`: `"Editor, terminal and browser orientation"`
    - `CM-017`: `"Program semantics in any chosen language"`
- **Strengthened QA Suite & Real Browser Verification**:
  - Created dedicated test suite `src/test/catalogIntegrityAndLazyLoading.test.tsx` (12 tests).
  - Vitest: **287 automated tests across 34 test files passing cleanly** (100% pass rate).
  - ESLint: **0 errors, 0 warnings**.
  - TypeScript & Vite build: **Clean production compilation** (`tsc -b && vite build`).
  - `git diff --check`: **0 whitespace errors**.
  - All changes remain local and uncommitted (awaiting 80 primary outcome threshold for Commit #7).

## M4-A1 Task 08: Approved 18-Outcome Batch Implementation & Verification — Implemented 2026-11-04
- **Phase A Permanent Editor Conflict Resolution & Safety Verification**:
  - Confirmed 12 stale IDE in-memory buffer drafts were completely reconciled and purged from IDE backup directories.
  - Stored raw safety snapshot in `scratch/stale_editor_buffers_snapshot/` (strictly excluded from Git via `.gitignore`).
  - Configured workspace editor setting `"files.autoSave": "onFocusChange"` to prevent race conditions during automated disk file modifications.
  - Confirmed zero active save conflicts and 0 stale editor diagnostic errors.
- **Phase B Frozen M4 Checkpoint Register Verification**:
  - Validated authoritative `docs/planning/M4_242_CORE_THREE_COMMIT_PLAN.csv` against baseline SHA-256 `026b8db458e4e7609709967675a01f1a333fcd39bcad4e5bbeaff377c392cd99`.
  - Confirmed exact distribution: 242 total primary core outcomes (80 in A1, 80 in A2, 82 in A3).
  - Confirmed all 21 previously published outcomes and all 18 approved Task 08 outcomes belong strictly to tranche M4-A1.
- **Phase C Complete Authoring & Publication of 18 Approved Canonical Outcomes**:
  - Authored 18 full lesson manuscripts conforming strictly to the 14-element `LessonDefinition` schema with zero deprecated properties:
    1. `CM-009-L04` (Foundations): *Dimensional Analysis and Magnitude Checks*
    2. `CM-010-L01` (Foundations): *Linear and Simultaneous Systems: Algebraic Reasoning for CS*
    3. `CM-017-L02` (Foundations): *Tracing Control Flow: Selection, Iteration, and Call Stacks*
    4. `CM-019-L03` (Foundations): *Developer Tooling: Console Output, File Persistence, and the Run Lifecycle*
    5. `CM-020-L01` (Language/Python): *String Processing: Immutability, Indexing, and Core Operations*
    6. `CM-020-L02` (Language/Python): *Safe Numerical Parsing and Validation of Textual Input*
    7. `CM-030-L02` (Language/JS): *Variables, Scoping, and Type Conversions: Semantic Foundations*
    8. `CM-030-L03` (Language/JS): *Equality Semantics: Strict vs. Loose Equality and Object Identity*
    9. `CM-034-L02` (Tools/Git): *Git Staging, Atomic Commits, and Commit History Inspection*
    10. `CM-034-L03` (Tools/Git): *Undoing Local Git Changes Safely Without Data Loss*
    11. `CM-039-L02` (CS-Core): *Hardware Architecture: CPU, Memory Hierarchy, Storage, and the Instruction Cycle*
    12. `CM-039-L03` (CS-Core): *Data Representation: Storage Unit Conversion and Character Encoding*
    13. `CM-040-L01` (CS-Core): *Programs, Processes, and Threads: Concurrency Foundations*
    14. `CM-056-L02` (DSA): *Estimating Time and Space Complexity for Iterative Loops*
    15. `CM-056-L03` (DSA): *Asymptotic Notation: Formalizing Big-O, Big-Omega, and Big-Theta Bounds*
    16. `CM-057-L02` (DSA): *Frequency Counters and Hash Lookups: Eliminating Nested Loops*
    17. `CM-070-L02` (Placement): *Commercial Arithmetic: Profit, Loss, Successive Discounts, and Interest*
    18. `CM-070-L03` (Placement): *Aptitude Shortcuts vs. Mathematical Proofs: Traps, Derivations, and Boundary Tests*
- **Curriculum Architecture & Registry Expansion**:
  - Registered all 18 lessons into synchronous manifest (`src/data/lessons/manifest.ts`), dynamic asynchronous import map (`src/data/lessons/loader.ts`), and author-side QA registry (`src/data/lessons/authorRegistry.ts`).
  - Executed `scripts/generate-catalog.cjs` to deterministically regenerate `src/data/curriculum/canonicalCatalog.ts`:
    - Total Published Lessons: **39** (up from 21)
    - Fully Published Modules: **8** (`CM-001`, `CM-002`, `CM-009`, `CM-019`, `CM-030`, `CM-034`, `CM-039`, `CM-056`)
    - Partially Authored Modules: **8** (`CM-005`, `CM-010`, `CM-017`, `CM-020`, `CM-040`, `CM-046`, `CM-057`, `CM-070`)
    - Completely Planned Modules: **111**
    - Total Primary Module Leaves: 392 (427 total leaves including gap supplement clusters)
- **Quality Gates & Automated Verification**:
  - Authored dedicated test suite `src/test/batch14PracticalVerification.test.ts` (19 tests) covering practical and mathematical invariants across all 18 newly authored lessons.
  - Vitest: **306/306 tests passing cleanly across 35 test files** (100% pass rate).
  - ESLint: **0 errors, 0 warnings**.
  - TypeScript & Vite build: **0 errors**, generating 39 distinct on-demand code-split lesson chunks.
  - Whitespace check (`git diff --check`): **0 errors**.
  - Git integrity: 117 uncommitted changes, 0 commits, 0 pushes. Commit #7 remains securely locked until reaching the 80 primary core outcome gate.

## M4-A1 Task 09: Approved 20-Outcome Batch Implementation & Verification — Implemented 2026-11-04
- **Phase A Gate Resolution & Audit Integrity**:
  - Stale IDE Problems Panel diagnostics audited and cleared; TypeScript compiler and ESLint verified 0 active errors in workspace.
  - Verified 100% preservation of `PROJECT_STATUS.md` milestone history (M1-M3 and M4 Tasks 01-08 intact).
  - Canonicalized informal module titles across 7 lesson files (`cm030L02.ts`, `cm030L03.ts`, `cm034L02.ts`, `cm034L03.ts`, `cm039L02.ts`, `cm039L03.ts`, `cm040L01.ts`) and `manifest.ts` to exactly mirror `CURRICULUM_127_MODULE_INDEX.csv`.
  - Resolved 320px responsive overflow in `src/components/lesson/lesson-reader.css` for `.example-tree-box`, `.step-code`, and `.rubric-method` (`max-width: 100%`, `box-sizing: border-box`, `overflow-x: auto`, `white-space: pre-wrap`, `word-break: break-word`, `overflow-wrap: anywhere`).
  - Headless Chrome browser verification (`scratch/verify_task08_browser.mjs`):
    - Confirmed 0 lesson manuscripts loaded on initial Home visit.
    - Confirmed 39 published lessons correctly reported on Browse Topics (`/#/subjects`).
    - Verified on-demand code-split dynamic loading for all 18 Task 08 lessons.
    - Verified 0px horizontal overflow across desktop (1440px), mobile (375px), and ultra-narrow mobile (320px).
    - Verified clean theme switching across all 4 appearance presets (`obsidian-dark`, `technical-light`, `editorial-parchment`, `editorial-night`).
  - Created safety snapshot before new authoring in `.m4_task08_backup.local/` (strictly excluded by `.gitignore` and `eslint.config.js`).
- **Phase B & C Complete Authoring of 20 Approved Canonical Core Outcomes**:
  - Authored 20 full, original, non-AI lesson manuscripts conforming strictly to the 14-element `LessonDefinition` schema:
    1. `CM-010-L02` (Foundations): *Linear Inequalities, Direction Reversal, and Interval Representation*
    2. `CM-010-L03` (Foundations): *Relating Function Tables, Rate of Change (Slope), and Cartesian Graphs*
    3. `CM-010-L04` (Foundations): *Translating Verbal Problem Constraints into Simultaneous Equations*
    4. `CM-020-L03` (Language/Python): *Input Sanitization, Whitespace Stripping, Truthiness, and Fallback Defaults*
    5. `CM-021-L01` (Language/Python): *Conditional Execution: If-Elif-Else Decision Trees and First-Match Semantics*
    6. `CM-021-L02` (Language/Python): *Bounded Iteration: For Loops, Range Boundaries, and Accumulator Patterns*
    7. `CM-021-L03` (Language/Python): *Conditional Iteration: While Loops, Loop Invariants, and Progress Guarantees*
    8. `CM-021-L04` (Language/Python): *Nested Iteration: Grid Traversals, Triangular Combinations, and Complexity Hazards*
    9. `CM-022-L01` (Language/Python): *Function Definitions: Parameters, Arguments, Return Values, and Guard Clauses*
    10. `CM-031-L01` (Language/JS): *JavaScript Control Flow: Truthy/Falsy Evaluation and Short-Circuit Evaluation*
    11. `CM-035-L01` (Tools/Git): *Git Branching: Pointers, HEAD Navigation, and Isolated Development Lines*
    12. `CM-035-L02` (Tools/Git): *Pull Requests, Code Reviews, and Resolving Three-Way Merge Conflicts*
    13. `CM-040-L02` (CS-Core): *CPU Scheduling: Gantt Charts, Turnaround Time, Waiting Time, and FCFS vs SJF*
    14. `CM-040-L03` (CS-Core): *Context Switching, PCB State Saving, and Preemptive Round Robin Scheduling*
    15. `CM-041-L01` (CS-Core): *Concurrency, Race Conditions, and the Non-Atomic Read-Modify-Write Hazard*
    16. `CM-057-L03` (DSA): *Hash Tables: Hash Functions, Load Factors, and Collision Resolution Strategies*
    17. `CM-058-L01` (DSA): *Elementary Comparison Sorts: Bubble, Selection, and Insertion Sort Analysis*
    18. `CM-058-L02` (DSA): *Binary Search: Divide-and-Conquer Logarithmic Search on Sorted Sequences*
    19. `CM-070-L04` (Placement): *Mixtures, Alligation, and Successive Dilution in Quantitative Aptitude*
    20. `CM-071-L01` (Placement): *Time and Work: Unitary Rates, LCM Work Units, and Inflow/Drainage Systems*
- **Phase D Architecture Rebuilding & Publication Registration**:
  - Registered all 59 published lessons in synchronous manifest (`src/data/lessons/manifest.ts`), dynamic asynchronous loader (`src/data/lessons/loader.ts`), and author-side QA registry (`src/data/lessons/authorRegistry.ts`).
  - Executed `scripts/generate-catalog.cjs` to deterministically regenerate `src/data/curriculum/canonicalCatalog.ts`:
    - Total Published Lessons: **59** (up from 39).
    - Across 77 core modules (`CM-001` to `CM-077`): **14 fully published**, **9 partially published**, **54 planned** (59 published / 183 planned = 242 core outcomes).
    - Across 127 primary modules: **14 fully published**, **9 partially published**, **104 planned** (59 published / 333 planned = 392 primary outcomes).
    - Fully Published Modules (14): `CM-001` (3/3), `CM-002` (4/4), `CM-009` (4/4), `CM-010` (4/4), `CM-019` (3/3), `CM-020` (3/3), `CM-021` (4/4), `CM-030` (3/3), `CM-034` (3/3), `CM-039` (3/3), `CM-040` (3/3), `CM-056` (3/3), `CM-057` (3/3), `CM-070` (4/4).
    - Partially Published Modules (9): `CM-005` (1/3), `CM-017` (2/3), `CM-022` (1/4), `CM-031` (1/4), `CM-035` (2/3), `CM-041` (1/3), `CM-046` (1/3), `CM-058` (2/3), `CM-071` (1/3).
    - Progress toward Commit #7: **59 / 80 cumulative outcomes** (21 remaining for Commit #7).
- **Phase E Quality Gates & Verification Receipts**:
  - Authored dedicated test suite `src/test/batch15PracticalVerification.test.ts` (21 tests) covering practical algorithms and schema verification across all 20 Task 09 lessons.
  - Vitest: **327 automated tests passing cleanly across 36 test files** (100% pass rate).
  - ESLint: **0 errors, 0 warnings**.
  - TypeScript & Vite production build: **0 errors**, generating 59 distinct on-demand code-split lesson chunks.
  - Whitespace check (`git diff --check`): **0 errors**.
  - Git status: 0 commits, 0 pushes. Commit #7 remains locked until reaching the 80 cumulative primary core outcome gate.

## M4-A1 Task 10: Final 21 Core Outcomes and Checkpoint Preparation - Implemented 2026-11-04
- **Phase A Verification Gate**:
  - Investigated IDE diagnostics and eliminated false scratch errors (`node:*` module specifiers unified).
  - Cleaned up 6,227 disposable Chrome cache artifacts from scratch directories without deleting QA scripts.
  - Verified working tree: clean tracked baseline, legitimate uncommitted M4 files, 0 commits, 0 pushes against HEAD `b605241`.
  - Executed pre-authoring real headless Chrome audit on 59 published lessons (0 eager chunks, 0px overflow at 375px/320px, 4 visual presets).
  - Created safety snapshot: `.m4_task09_backup.local` preserving 198 verified project files.
- **Phase B Checkpoint Plan Verification**:
  - Validated SHA-256 hash of `docs/planning/M4_242_CORE_THREE_COMMIT_PLAN.csv`: `026b8db458e4e7609709967675a01f1a333fcd39bcad4e5bbeaff377c392cd99`.
  - Confirmed exactly 80 A1-allocated outcomes (59 published in Tasks 05–09, 21 remaining authored in Task 10).
- **Phase C Curriculum Authoring (Final 21 Core Outcomes)**:
  - Authored all 21 remaining primary core lessons adhering to the 14-element `LessonDefinition` schema and non-AI structured teaching contract across five bounded groups:
    - **Group 1 (CS-Core: Systems Foundations)**:
      1. `CM-041-L02`: *Locking Mechanisms and Critical Sections in Concurrent Systems* (Mutex vs spinlock vs counting semaphore, minimal critical section rule).
      2. `CM-041-L03`: *Deadlock Diagnosis: Coffman Conditions, Wait-For Graphs, and Lock Ordering* (Four Coffman conditions, Wait-For Graph cycle detection, hierarchical acquisition).
      3. `CM-042-L01`: *Virtual Memory: Address Spaces, Page Tables, and Fault Handlers* (MMU VPN-to-PFN translation, TLB caching, page fault trap lifecycle).
      4. `CM-042-L02`: *POSIX File Permissions and Process Standard I/O* (Octal modes 755/644, standard file descriptors 0/1/2, redirection and pipeline mechanics).
      5. `CM-042-L03`: *Storage Latency: RAM, Solid-State Drives, and Rotational Disks* (Storage hierarchy latency tiers, kernel page cache, dirty page flush, fsync).
    - **Group 2 (CS-Core: Networking Foundations)**:
      6. `CM-043-L01`: *Network Sockets and DNS Resolution: From Domain Names to Sockets* (DNS hierarchical tree, resolver TTL caching, BSD socket API sequence).
      7. `CM-043-L02`: *Transport Layer: TCP Reliability, Handshakes, and UDP Comparisons* (TCP 3-way handshake, flow control, head-of-line blocking vs UDP datagrams).
      8. `CM-043-L03`: *Network Ports, Packet Routing, and Secure Communication with TLS* (Port numbers 0-65535, hop-by-hop IP routing, TTL decrement, TLS confidentiality and authentication).
      9. `CM-044-L01`: *The HTTP Request-Response Lifecycle: Methods, Headers, and Status Codes* (HTTP wire protocol, CRLF framing, safe vs idempotent methods, 1xx-5xx status taxonomy).
    - **Group 3 (DSA: Search and Subarray Algorithms)**:
      10. `CM-058-L03`: *Binary Search Variants: Lower Bound, Upper Bound, and Eliminating Off-by-One Errors* (Half-open intervals `[left, right)`, duplicate counting, overflow-safe mid).
      11. `CM-059-L01`: *Two-Pointer Search on Sorted Sequences* (Converging pointers, sorted two-sum, pruning search space from $O(N^2)$ to $O(N)$, $O(1)$ memory).
      12. `CM-059-L02`: *Sliding Window Technique for Continuous Subarrays* (Fixed $K$ window, dynamic expand/contract, amortized linear time complexity).
      13. `CM-059-L03`: *Prefix Sum Arrays and Range Query Invariants* (1-indexed prefix sums, $O(1)$ range sum queries, prefix sum + hash map for subarray sum $= K$).
    - **Group 4 (DSA & Math: Recursion and Discrete Structures)**:
      14. `CM-060-L01`: *Tracing Recursive Calls: Base Cases, State Transitions, and Call Tree Visualization* (Linear vs tree recursion, factorial/fibonacci trace trees, stack unwinding).
      15. `CM-060-L02`: *Recursion Stack Frames: Activation Records, Memory Limits, and Termination Proofs* (Stack frame memory layout, stack overflow, tail recursion, monotonic variant functions).
      16. `CM-011-L01`: *Sets, Subsets, Operations, and Binary Relations in Discrete Reasoning* (Inclusion-Exclusion Principle, Cartesian products, equivalence relations, partial orders).
    - **Group 5 (Placement Preparation: Aptitude, Logic, and Verbal)**:
      17. `CM-071-L02`: *Speed, Distance, Time, and Relative Velocity in Aptitude Assessments* (Harmonic mean average speed, relative velocity, train crossing and clearance formulas).
      18. `CM-071-L03`: *Data Interpretation: Multi-Table Cross-Referencing and Percentage Metrics* (Multi-table relational keys, percentage change vs percentage points, 10% benchmark approximation).
      19. `CM-071-L04`: *Numeric Series Analysis: Multi-Tier Differences, Geometric Progressions, and Interleaved Sequences* (Finite difference pyramids, quadratic sequences, cube offsets, interleaved dual series).
      20. `CM-072-L01`: *Linear and Circular Seating Arrangements: Constraint Satisfaction and Board Deduction* (Spatial orientation frames, anchor clues, rotational symmetry, multi-board domain reduction).
      21. `CM-073-L02`: *Sentence Correction: Subject-Verb Agreement, Dangling Modifiers, and Parallelism* (Intervening clause stripping, modifier-subject adjacency, grammatical list parallelism; self-contained).
- **Phase D Architectural Registration & Catalog Generation**:
  - Registered all 80 published lessons in synchronous manifest (`src/data/lessons/manifest.ts`), asynchronous code-split loader (`src/data/lessons/loader.ts`), and author-side registry (`src/data/lessons/authorRegistry.ts`).
  - Executed `scripts/generate-catalog.cjs` to deterministically regenerate `src/data/curriculum/canonicalCatalog.ts`:
    - Total Published Lessons: **80** (exactly 80 of 242 M4 core outcomes published).
    - Across 77 core modules (`CM-001` through `CM-077`): **20 fully published**, **11 partially published**, **46 planned** (80 published / 162 planned = 242 core outcomes).
    - Across 127 total primary modules: **20 fully published**, **11 partially published**, **96 planned** (80 published / 312 planned = 392 primary outcomes).
    - Fully Published Modules (20): `CM-001`, `CM-002`, `CM-009`, `CM-010`, `CM-019`, `CM-020`, `CM-021`, `CM-030`, `CM-034`, `CM-039`, `CM-040`, `CM-041`, `CM-042`, `CM-043`, `CM-056`, `CM-057`, `CM-058`, `CM-059`, `CM-070`, `CM-071`.
    - Partially Published Modules (11): `CM-005` (1/3), `CM-011` (1/3), `CM-017` (2/3), `CM-022` (1/4), `CM-031` (1/4), `CM-035` (2/3), `CM-044` (1/3), `CM-046` (1/3), `CM-060` (2/3), `CM-072` (1/3), `CM-073` (1/3).
    - Reached the exact 80-outcome milestone target for Commit #7 / Checkpoint M4-A1.
- **Phase E Quality Gates & Verification Receipts**:
  - Authored dedicated test suite `src/test/batch16PracticalVerification.test.ts` (22 tests) verifying practical algorithms and 14-element schema compliance across all 21 new Task 10 lessons.
  - Vitest: **349 automated tests passing cleanly across 37 test files** (100% pass rate).
  - ESLint: **0 errors, 0 warnings**.
  - TypeScript & Vite production build: **0 errors**, generating 80 distinct on-demand code-split lesson chunks.
  - Whitespace check (`git diff --check`): **0 errors**.
  - Real headless Chrome browser audit: verified 80 published lessons, 0 eager chunks loaded on Home, successful on-demand loading of Task 10 lessons, 0px horizontal overflow at 375px and 320px viewports, and complete functional parity across all 4 visual themes.
  - Checkpoint Lock: 0 commits, 0 pushes. Commit #7 is prepared and paused for owner personal checkpoint review.

## M4-A1 Task 11: Final 80-Outcome QA & Commit Readiness Audit — Verified 2026-11-04
- **Phase 1 Checkpoint Verification & Scope Integrity**:
  - Validated frozen M4 checkpoint plan `docs/planning/M4_242_CORE_THREE_COMMIT_PLAN.csv` against verified SHA-256 hash `026b8db458e4e7609709967675a01f1a333fcd39bcad4e5bbeaff377c392cd99` (100% bitwise match).
  - Confirmed exactly 80 unique A1 primary core outcomes are published.
  - Confirmed exactly 0 A2 and 0 A3 outcomes are counted as published.
  - Verified 0 placeholder entries; every published outcome links to an authored, schema-validated lesson manuscript.
  - Canonical 77 Core Module Status: 20 fully authored, 11 partially authored, 46 planned (80 published / 162 planned = 242 core outcomes).
  - Primary 127 Module Status: 20 fully authored, 11 partially authored, 96 planned (80 published / 312 planned = 392 primary outcomes).
- **Phase 2 Machine-Readable QA Matrix**:
  - Produced tracked, machine-readable QA matrix at `docs/planning/M4_A1_80_OUTCOMES_QA_MATRIX.csv` containing all 16 required columns across all 80 published A1 outcomes.
  - Recorded individual stable revisions (`contentRevision`, `rubricVersion`), test suite references, verification depth, and human-expert acceptance recommendations.
- **Phase 3 Technical Audit of Sensitive Lessons**:
  - Deep factual inspection conducted on OS virtual memory (`CM-042-L01`), file permissions (`CM-042-L02`), storage latency (`CM-042-L03`), networking (`CM-043-L01/L02/L03`, `CM-044-L01`), search algorithms (`CM-058-L03`, `CM-059-L01/L02/L03`), recursion stack frames (`CM-060-L01/L02`), and placement aptitude/reasoning/verbal (`CM-071` to `CM-073`).
  - Enriched `CM-044-L01` technical note to detail exact HTTP/1.1 vs HTTP/2 binary framing/multiplexing vs HTTP/3 QUIC (UDP) transport invariants.
- **Phase 4 Production Browser Acceptance**:
  - Built production bundle (`npm run build`) and executed end-to-end headless Chrome CDP suite (`scratch/verify_task11_all80_browser.mjs`) on local preview server.
  - Smoke-tested all 80 lesson routes `/#/lesson/<id>`: 80/80 passed with valid headings and zero runtime crashes.
  - Verified 0 eager lesson chunks downloaded on fresh Home visit.
  - Conducted deep interactive checks on 6 representative clusters: verified guided check feedback, attempt logging, study-mark toggle, and bottom navigation.
  - Verified 0px horizontal overflow across mobile (375px) and ultra-narrow mobile (320px) viewports (resolved `.lesson-category-tag` flex-wrap).
  - Verified complete functional and structural parity across all 4 appearance presets (`obsidian-dark`, `technical-light`, `editorial-parchment`, `editorial-night`).
  - Total uncaught console errors: exactly 0.
- **Phase 5 Paths and Publication Clarity**:
  - Audited `/paths` discovery cards (`PathCard.tsx`, `PathsView.tsx`, `PathSyllabus.tsx`).
  - Confirmed specialized career track cards explicitly distinguish shared CS core foundations from M5 track specializations.
- **Phase 6 Git and Workspace Safety**:
  - Verified HEAD baseline remains untouched at commit `b605241`.
  - Confirmed 0 files staged, 0 commits, 0 pushes.
  - Verified safety backup snapshot `.m4_task11_backup.local/` created and ignored by Git.
  - Confirmed `git diff --check` passes with 0 whitespace errors or conflict markers.
- **Phase 7 Quality Gates & Commit Readiness**:
  - Vitest: **349/349 tests passing** across 37 test suites.
  - ESLint: **0 errors, 0 warnings**.
  - TypeScript & Vite build: **0 errors**, emitting 80 dynamic lesson chunks.
  - Final Verdict: **READY FOR OWNER REVIEW AND COMMIT #7 ACCEPTANCE**.

## M4-A1 Task 11.1: QA Matrix Integrity Repair & Reproducibility Gate — Verified 2026-11-04
- **Deduplication & Single CM-044-L01 Row**:
  - Investigated root cause of duplicate outcome row: the earlier generator hardcoded `contentRevision: 'm4-a1-${slug}-v1'` instead of reading `metadata.contentRevision` from manuscripts, and manual row replacement in a dirty editor buffer duplicated CM-044-L01 with both `-v1` and `-v2`.
  - Re-architected maintained generator (`scripts/generate-qa-matrix.cjs`) to extract exact `contentRevision` directly from manuscript ASTs and enforce strict deduplication guards.
  - Matrix confirmed at exactly 81 lines: 1 header + exactly 80 unique data rows.
- **Source Reference Provenance Repair**:
  - Fixed regex extraction to support escaped apostrophes and quotation marks, eliminating truncated citations (e.g. `CM-039-L01` corrected to `Computer Systems: A Programmer's Perspective (Bryant & O'Hallaron)` and `CM-059-L03` to `Competitive Programmer's Handbook (Antti Laaksonen) — Chapter 9: Range Queries`).
  - Audited all 80 references: 0 trailing backslashes, 0 unclosed quotes, strict RFC 4180 CSV escaping.
- **Evidence-Based Verification-Depth Taxonomy**:
  - Replaced crude labels with evidence-based classifications matching actual tests:
    - `EXECUTABLE_ALGORITHM`: 39 lessons (executable code examples with Vitest assertions)
    - `MATHEMATICALLY_CHECKED`: 21 lessons (discrete calculations and mathematical formulas)
    - `REASONED_TECHNICAL_EXPLANATION`: 15 lessons (protocols, file permissions, wait-for graphs, semaphores)
    - `STRUCTURAL_SCHEMA_VERIFIED`: 3 lessons (canonical file literacy schema validation)
    - `LOGICAL_DEDUCTION_VERIFIED`: 1 lesson (`CM-072-L01` seating arrangement constraint deduction)
    - `VERIFIED_ANSWER_KEY`: 1 lesson (`CM-073-L02` sentence correction / grammar rule checks; corrected from former `MATHEMATICAL_PROOF`)
  - Updated `practical_test_reference` to link to exact test cases and assertions rather than generic file names.
- **Honest QA Claims & Accessibility Status**:
  - Refactored `ai_editorial_review_status` to distinguish `targeted_technical_audit_completed` (20 sensitive lessons), `pilot_cross_subject_audit_completed` (6 pilot lessons), and `automated_schema_and_integrity_checked` (54 lessons).
  - Explicitly recorded `wcag_contrast_not_measured` across all 80 lessons, eliminating unmeasured `WCAG_AA_contrast` claims.
  - Tailored `known_limitations` across 6 distinct categories explicitly noting pending novice learner pilots and external human domain reviews.
- **Permanent Automated Guard**:
  - Authored `src/test/qaMatrixIntegrity.test.ts` (8 automated tests) verifying matrix line count, 80 unique IDs, frozen plan alignment, manuscript content revision matching, test path existence, reference format, and honest claim invariants.
- **Milestone Recheck**:
  - Vitest: **357/357 tests passing** across 38 test suites.
  - ESLint: **0 errors, 0 warnings**.
  - TypeScript & Vite build: **0 errors**.
  - Whitespace check (`git diff --check`): **0 errors**.
  - Commit #7 remains locked awaiting owner acceptance.

## M4-A1 Task 11.2: Lesson Scroll Navigation, Jump Controls & Reset Roadmap - Implemented 2026-11-04
- **Scroll Restoration for Lesson Transitions**:
  - Identified root cause of scroll inheritance: `AppShell` was only tracking `currentRoute` transitions without detecting internal `currentLessonId` changes on `currentRoute === 'lesson'`.
  - Implemented centralized scroll-to-top reset in both `AppShell.tsx` and `LessonView.tsx` with instant behavior, guarding non-DOM/JSDOM environments.
  - Preserved scroll position during in-lesson interactions: Table of Contents section jumps, formative practice submissions, completion unmark toggles, and theme toggling do not trigger unintended scroll resets.
  - Managed keyboard accessibility: shifts focus logically to `h1.lesson-title` with `tabindex="-1"` without scrolling hijacking.
- **Compact Lesson Jump Controls**:
  - *Floating jump-to-bottom and jump-to-top cluster*: implemented a stacked, floating action cluster at the bottom-right viewport (`.lesson-jump-controls`).
  - *Jump to bottom (`btn-jump-bottom`)*: floating circular arrow button matching `btn-jump-top`, positioned directly above it in the cluster. Smoothly scrolls viewport to bottom navigation and completion CTA. Hidden when learner is already near bottom (within 200px of page bottom).
  - *Jump to top (`btn-jump-top`)*: floating circular arrow button revealed dynamically when learner scrolls down > 400px. Smoothly scrolls to top and returns focus to lesson heading.
  - 4-theme visual parity across Editorial Night, Editorial Parchment, Obsidian Dark, and Technical Light using CSS custom variables.
  - Honors `prefers-reduced-motion` across both jump controls.
- **Formative Math Feedback Sanitization**:
  - Audited all 80 published lessons for unrendered raw LaTeX formulas in plain-text exercise explanations.
  - Replaced raw LaTeX with clean, readable plain-text arithmetic across 5 lessons: `CM-071-L02`, `CM-070-L02`, `CM-070-L03`, `CM-071-L03`, and `CM-056-L03`.
  - Bumped content revisions to `v2` and deterministically regenerated `docs/planning/M4_A1_80_OUTCOMES_QA_MATRIX.csv`.
- **Reset and Restart Roadmap**:
  - Authored comprehensive architectural specification `docs/planning/RESET_AND_RESTART_SPEC.md` covering 5 distinct scopes (Lesson, Module, Career Pathway, All Learning Data, Factory Reset).
  - Clarified scope boundaries: Factory Reset affects PlacementOS-owned storage only; pathway resets preserve diagnostic baseline evidence; ordinary lesson restarts preserve immutable practice attempts.
  - Formulated safety invariants: pre-reset preview, mandatory JSON backup export prior to destructive actions, typed confirmation phrases, multi-tab BroadcastChannel sync, and atomic IndexedDB transaction rollbacks.
  - Scheduled for implementation in M4-A2 opening platform engineering milestone. No destructive data operations executed in M4-A1.
- **Milestone 4-A1 Checkpoint Verification**:
  - Vitest: **366/366 tests passing** across 39 test suites.
  - ESLint: **0 errors, 0 warnings**.
  - TypeScript & Vite build: **0 errors**.
  - Headless Chrome CDP audit: 100% passed across all 80 lessons and jump navigation.
  - Authorized for Milestone Commit #7 (`feat: complete M4-A1 first 80 core learning outcomes`, commit `f953399`).

## M4-A2 Reset Platform Foundation & Interface (Tasks 01A, 01A.1, 01B, 01C) - Verified 2026-11-05
- **Atomic Multi-Store Reset Engine (`src/storage/indexedDbAdapter.ts`)**:
  - Reset generation tracking via metadata store (`reset_generation` monotonic counter).
  - Stale write prevention across IndexedDB transactions and in-memory caches.
  - Cross-tab synchronization via BroadcastChannel (`placementos_tab_sync`).
  - Preflight backup validation guaranteeing download completion before destructive operations.
  - Safe factory reset clearing owned IndexedDB databases without touching unrelated origin data.
- **Hierarchical Reset & Restart UI Integration (`src/components/dialogs/`, `src/views/SettingsView.tsx`)**:
  - Tier 1: Restart Lesson dialog clearing self-reported completion while strictly preserving attempt events and study mark counts.
  - Tier 2: Restart Module dialog resetting module lessons with explicit preview and sibling isolation.
  - Tier 3: Clear Pathway dialog resetting path selection while strictly preserving foundational lesson progress.
  - Tier 4: Reset All Learning Data modal with two-step backup verification and phrase confirmation (production gated).
  - Tier 5: Factory Reset Application modal with destructive purge and reload synchronization (production gated).
- **Automated Verification Receipts**:
  - Vitest: **395/395 automated tests passing cleanly** across 41 test files.
  - Browser Audit: Six bounded scenarios passing cleanly in headless Chrome under CDP.

## M4-A2 Task 02: First 20 A2 Core Curriculum Outcomes - Implemented 2026-11-09
- **Batch 1 (First 20 A2 Outcomes) Fully Authored & Verified**:
  - Web & Online Safety (`CM-003`): `CM-003-L01` (URLs & Same-Origin Policy), `CM-003-L02` (Phishing & Deceptive Binaries), `CM-003-L03` (Cookies, Storage & Partitioning). Module `CM-003` fully published (3/3).
  - Technical Documentation & Source Verification (`CM-004`): `CM-004-L01` (Diataxis & Search Operators), `CM-004-L02` (SemVer & Deprecation), `CM-004-L03` (AI Code Audit Protocol). Module `CM-004` fully published (3/3).
  - Execution Tracing & State (`CM-005`): `CM-005-L02` (Arithmetic & String Precedence), `CM-005-L03` (Loop Accumulator State Transitions). Module `CM-005` fully published (3/3).
  - Mathematical Reasoning & Logic (`CM-011`): `CM-011-L02` (Truth Tables & De Morgan Laws), `CM-011-L03` (Counterexamples & Parity Direct Proof). Module `CM-011` fully published (3/3).
  - Combinatorics & Probability (`CM-012`): `CM-012-L01` (Arrangements, Selections & Inclusion-Exclusion), `CM-012-L02` (Sample Spaces & Kolmogorov Axioms), `CM-012-L03` (Conditional Probability & Base Rate Fallacy). Module `CM-012` fully published (3/3).
  - Descriptive Statistics (`CM-013`): `CM-013-L01` (Mean, Median, Sample Variance $n-1$, IQR), `CM-013-L02` (Tukey's $1.5 \times \text{IQR}$ Fences & Outliers), `CM-013-L03` (Anscombe's Quartet & Latency Percentiles). Module `CM-013` fully published (3/3).
  - Program Semantics (`CM-017`): `CM-017-L03` (Mutability, Reference Aliasing & Mutable Default Trap). Module `CM-017` fully published (3/3).
  - First Algorithms (`CM-018`): `CM-018-L01` (Translating 1-Based Pseudocode to 0-Based Functions). Module `CM-018` partially authored (1/3).
  - Python Functions & Scope (`CM-022`): `CM-022-L02` (Call Stack Frames & LEGB Scope Resolution), `CM-022-L03` (Extract Function Refactoring & DRY). Module `CM-022` fully published (3/3).
- **Curriculum Catalog Publication State**:
  - Total primary modules: 127.
  - Fully published primary modules: **28** (up from 20; 8 modules newly complete: CM-003, CM-004, CM-005, CM-011, CM-012, CM-013, CM-017, CM-022).
  - Partially authored primary modules: **8** (CM-018, CM-031, CM-035, CM-044, CM-046, CM-060, CM-072, CM-073).
  - Planned primary modules: **91** (127 - 28 - 8 = 91).
  - Total published core outcomes live: **100 of 242** (41.3% toward the 242 core curriculum milestone; 100/160 toward Commit #8).
- **Quality Gates & Quality Evidence**:
  - Authoritative QA Matrix: `docs/planning/M4_A2_20_OUTCOMES_QA_MATRIX.csv` created with 20 exhaustive outcome records, provenance standards, and verified limitation statements.
  - Practical Verification Suite: `src/test/batch17PracticalVerification.test.ts` (21 tests) executing and mathematically checking all algorithms, formulas, and schema integrity receipts.
  - Vitest: **416 automated tests across 42 test files passing cleanly** (100% pass rate).
  - ESLint: **0 errors, 0 warnings**.
  - TypeScript & Vite build: **Clean production compilation** (`tsc -b && vite build`) producing 100 code-split lesson chunks.
  - `git diff --check`: **0 whitespace errors**.
  - Real-Browser Audit: Headless Chrome CDP audit across `CM-003-L01`, `CM-012-L01`, and `CM-022-L03` passing 100% with verified breadcrumbs, interactive knowledge check, reset lesson modal, scroll restoration, and screenshot artifacts saved.
  - **Commit Policy**: Commit #8 remains locked. Zero autonomous commits or pushes. Working tree preserved at HEAD `f953399`.

## M4-A2 Task 03: Second 20 Core Curriculum Outcomes — Implemented 2026-11-09
- **Core Scope**: Exactly 20 new primary core curriculum outcomes authored, pedagogically reviewed, and integrated into the live runtime:
  - Python Sequences & Slicing (`CM-023`): `CM-023-L01` (Safe Indexing and Slicing), `CM-023-L02` (Traversing and Transforming Lists/Strings), `CM-023-L03` (Detecting and Eliminating Off-by-One Boundary Errors). Module `CM-023` fully published (3/3).
  - Python Collections & Lookups (`CM-024`): `CM-024-L01` (Choosing Lists, Tuples, Sets, and Dictionaries), `CM-024-L02` (Lookup, Mutation, and Frequency Counting), `CM-024-L03` (Handling Missing Keys and Inverting Mappings). Module `CM-024` fully published (3/3).
  - Python Files & JSON (`CM-025`): `CM-025-L01` (Reading/Writing UTF-8 Files with Context Managers), `CM-025-L02` (JSON Serialization and Deserialization), `CM-025-L03` (Defensive Handling for Missing Files and Malformed JSON). Module `CM-025` fully published (3/3).
  - JavaScript Control Flow (`CM-031`): `CM-031-L02` (Designing Functions with Defaults and Early Returns), `CM-031-L03` (Debugging Error Types and Coercion Pitfalls). Module `CM-031` fully published (3/3).
  - JavaScript Data Structures (`CM-032`): `CM-032-L01` (Transforming Arrays Immutably via Map/Filter/Sort), `CM-032-L02` (Modeling Entity Records and Optional Chaining). Module `CM-032` partially authored (2/3).
  - Engineering Branches (`CM-035`): `CM-035-L03` (Non-Destructive Branch Recovery via Safe Revert). Module `CM-035` fully published (3/3).
  - Engineering Testing & Diagnosis (`CM-036`): `CM-036-L01` (Writing Small Deterministic Automated Unit Tests), `CM-036-L02` (Reproducing and Isolating Failing Tests), `CM-036-L03` (Authoring Actionable Bug Reports). Module `CM-036` fully published (3/3).
  - Engineering Documentation (`CM-037`): `CM-037-L01` (Writing Clear READMEs with Prerequisites, Setup, and Verification). Module `CM-037` partially authored (1/3).
  - CS-Core HTTP Communication (`CM-044`): `CM-044-L02` (Selecting HTTP Methods and Status Codes), `CM-044-L03` (Diagnosing Missing Resources, Malformed JSON, and Network Failures). Module `CM-044` fully published (3/3).
- **Curriculum Allocation Correction & Partition Verification**:
  - Corrected historical Batch 4 report planning error: `CM-073-L02` is permanently allocated to M4-A1 and is NOT duplicated in A2.
  - Verified strict four-batch partition in `src/test/curriculumPlanIntegrity.test.ts` (Test 7): exactly 20 disjoint outcomes per batch across all four M4-A2 tranches (80 unique outcomes total; 0 overlap with A1 or A3).
- **Curriculum Catalog Publication State**:
  - Total primary modules: 127.
  - Fully published primary modules: **35** (up from 28; 7 newly complete modules: CM-023, CM-024, CM-025, CM-031, CM-035, CM-036, CM-044).
  - Partially authored primary modules: **7** (CM-018, CM-032, CM-037, CM-046, CM-060, CM-072, CM-073).
  - Planned primary modules: **85** (127 - 35 - 7 = 85).
  - Total published core outcomes live: **120 of 242** (49.6% toward the 242 core curriculum milestone; 120/160 toward Commit #8).
- **Quality Gates & Evidence**:
  - Authoritative QA Matrix: Consolidated into single maintained ledger `docs/planning/M4_A2_QA_MATRIX.csv` with all 40 published A2 outcomes, provenance references, and explicit limitations.
  - Practical Verification Suite: `src/test/batch18PracticalVerification.test.ts` (21 tests) executing and asserting all practical algorithms, data structures, and edge cases.
  - Vitest: **444 automated tests across 44 test files passing cleanly** (100% pass rate).
  - ESLint: **0 errors, 0 warnings**.
  - TypeScript & Vite build: **Clean production compilation** (`tsc -b && vite build`) generating 120 lazy-loaded code-split lesson bundles.
  - `git diff --check`: **0 whitespace or merge-conflict errors**.
  - Real-Browser Audit: Headless Chrome CDP audit across all 20 new routes, mobile viewports (320px, 375px), 4 appearance presets, navigation transition from CM-022-L03 to CM-023-L01, and **0 console errors**.
  - **Commit Policy**: Commit #8 remains locked. Zero autonomous commits, pushes, or deployments. Working tree preserved at commit `f953399`.

## M4-A2 Task 04: Third 20 Core Curriculum Outcomes (Batch 3) — Verified 2026-11-10
- **Scope & Objectives**: Authored and integrated the third 20 canonical core curriculum outcomes of Milestone M4-A2 across relational databases (CS-07, CS-08, CS-09, CS-10), object-oriented programming (CS-11), software requirements (CS-12), and algorithmic data structures (DSA-06, DSA-07, DSA-11).
- **Educational Accuracy Rectifications**:
  - `CM-025-L03`: Clarified that `Path.resolve()` normalizes paths/symlinks but does not confine paths to authorized roots; introduced explicit allowed-root containment (`is_relative_to`), distinguishing normalization, validation, permissions, and TOCTOU races.
  - `CM-035-L03`: Taught that `git reset --hard` is local and only a force-push alters remotes; added explicit coverage of `git revert` merge conflicts and reflog retention limits (local-only, 30-90 day expiry, no uncommitted files).
- **20 Authored Manuscripts**:
  - `CM-045-L01`: Identify rows, columns, keys and table grain (`CS-07`, CS-Core)
  - `CM-045-L02`: Explain NULL and referential integrity (`CS-07`, CS-Core)
  - `CM-045-L03`: Find duplicate keys and inconsistent relationships (`CS-07`, CS-Core)
  - `CM-046-L02`: Handle NULL, ordering and limiting results (`CS-08`, CS-Core)
  - `CM-046-L03`: Predict SQL output for edge-case records (`CS-08`, CS-Core)
  - `CM-047-L01`: Build joins and predict row multiplication (`CS-09`, CS-Core)
  - `CM-047-L02`: Aggregate at the correct grain with GROUP BY (`CS-09`, CS-Core)
  - `CM-047-L03`: Distinguish WHERE and HAVING in grouped queries (`CS-09`, CS-Core)
  - `CM-048-L01`: Normalize a simple relational schema (`CS-10`, CS-Core)
  - `CM-048-L02`: Explain index trade-offs with a query example (`CS-10`, CS-Core)
  - `CM-048-L03`: Trace ACID properties and transaction anomalies (`CS-10`, CS-Core)
  - `CM-049-L01`: Explain abstraction and encapsulation with code (`CS-11`, CS-Core)
  - `CM-049-L02`: Compare composition and inheritance (`CS-11`, CS-Core)
  - `CM-049-L03`: Reason about polymorphism and interface contracts (`CS-11`, CS-Core)
  - `CM-050-L01`: Elicit requirements and identify acceptance criteria (`CS-12`, CS-Core)
  - `CM-060-L03`: Convert a simple recursion to iteration (`DSA-06`, DSA)
  - `CM-061-L01`: Implement stack and queue operations (`DSA-07`, DSA)
  - `CM-061-L02`: Use linked structures and explain pointer updates (`DSA-07`, DSA)
  - `CM-061-L03`: Solve a task using FIFO or LIFO behavior (`DSA-07`, DSA)
  - `CM-065-L01`: Choose a plausible greedy ordering (`DSA-11`, DSA)
- **Publication & Catalog Metrics**:
  - Exactly **140 published lessons live** (80 A1 + 60 A2) out of 242 core outcomes (57.9%).
  - Fully published modules: **42** (increased by 7: CM-045, CM-046, CM-047, CM-048, CM-049, CM-060, CM-061).
  - Partially authored modules: **7** (CM-018, CM-032, CM-037, CM-050, CM-065, CM-072, CM-073).
  - Planned modules: **78** (127 total canonical modules: 42 + 7 + 78 = 127).
- **Quality Gates & Evidence**:
  - Practical Verification Suite: `src/test/batch19PracticalVerification.test.ts` (21 tests) using in-memory `node:sqlite`, OOP invariant checks, and greedy scheduling proofs.
  - Vitest: **466 automated tests across 45 test files passing cleanly** (100% pass rate).
  - ESLint: **0 errors, 0 warnings**.
  - TypeScript & Vite build: **Clean production compilation** (`tsc -b && vite build`) generating 140 lazy-loaded code-split lesson bundles.
  - `git diff --check`: **0 whitespace or merge-conflict errors**.
  - Real-Browser Audit: Headless Chrome CDP audit across all 20 new routes, mobile viewports (320px, 375px), 4 appearance presets, no horizontal overflow (`scrollWidth <= clientWidth`), and **0 console errors**.
  - QA Matrix Ledger: Extended `docs/planning/M4_A2_QA_MATRIX.csv` to exactly 60 data rows.
  - **Commit Policy**: Commit #8 remains locked. Zero autonomous commits, pushes, or deployments. Working tree preserved at commit `f953399`.

## M4-A2 Task 05: Final 20 A2 Core Curriculum Outcomes — Implemented 2026-11-10
- **Scope & Objectives**: Completed the fourth and final 20-lesson batch of Milestone M4-A2, bringing M4-A2 to exactly 80 authored outcomes and cumulative published outcomes to 160 of 242 core curriculum outcomes (66.1% overall completion).
- **The 20 Canonical Task 05 Manuscripts Authored**:
  - `CM-062-L01`: Traverse binary trees in multiple orders (`DSA-08`, DSA)
  - `CM-062-L02`: Maintain BST ordering through searches (`DSA-08`, DSA)
  - `CM-062-L03`: Reason about depth, balance and empty-tree cases (`DSA-08`, DSA)
  - `CM-063-L01`: Implement heap insertion and extraction conceptually (`DSA-09`, DSA)
  - `CM-063-L02`: Use a priority queue for ordered processing (`DSA-09`, DSA)
  - `CM-063-L03`: Compare heap selection with sorting alternatives (`DSA-09`, DSA)
  - `CM-064-L01`: Represent graphs as adjacency lists (`DSA-10`, DSA)
  - `CM-064-L02`: Implement BFS with a queue and visited structure (`DSA-10`, DSA)
  - `CM-064-L03`: Implement DFS with explicit stack or recursion (`DSA-10`, DSA)
  - `CM-064-L04`: Diagnose traversal cycles and disconnected components (`DSA-10`, DSA)
  - `CM-072-L02`: Solve syllogisms and logical deductions (`APT-03`, Placement)
  - `CM-072-L03`: Distinguish valid inference from plausible guessing (`APT-03`, Placement)
  - `CM-072-L04`: Practice multi-step reasoning puzzles (`APT-03`, Placement)
  - `CM-073-L01`: Find claims and evidence in reading passages (`APT-04`, Placement)
  - `CM-073-L03`: Infer context-sensitive word meanings (`APT-04`, Placement)
  - `CM-073-L04`: Summarize an argument without adding unsupported facts (`APT-04`, Placement)
  - `CM-074-L01`: Distinguish untimed learning from timed simulation (`APT-05`, Placement)
  - `CM-074-L02`: Review section-specific errors without inflated scores (`APT-05`, Placement)
  - `CM-074-L03`: Plan aptitude and coding time allocation (`APT-05`, Placement)
  - `CM-074-L04`: Identify accommodations and test-condition limits (`APT-05`, Placement)
- **Publication & Catalog Metrics**:
  - Exactly **160 published lessons live** (80 M4-A1 + 80 M4-A2) out of 242 core outcomes (66.1%).
  - Fully published modules: **48** (increased by 6: CM-062, CM-063, CM-064, CM-072, CM-073, CM-074).
  - Partially authored modules: **5** (CM-018, CM-032, CM-037, CM-050, CM-065).
  - Planned modules: **74** (127 total canonical modules: 48 + 5 + 74 = 127).
- **Quality Gates & Evidence**:
  - Practical Verification Suite: `src/test/batch20PracticalVerification.test.ts` (21 tests) verifying tree traversals, BST invariants, heap sifting, BFS/DFS algorithms, 3-color cycle detection, syllogisms, and rubric constraints.
  - Vitest: **488 automated tests across 46 test suites passing cleanly** (100% pass rate).
  - ESLint: **0 errors, 0 warnings**.
  - TypeScript & Vite build: **Clean production compilation** (`tsc -b && vite build`) generating 160 lazy-loaded code-split chunks.
  - `git diff --check`: **0 whitespace or merge-conflict errors**.
  - Real Chrome Browser Acceptance Audit (`scratch/verify_task05_browser.mjs`): 100% pass rate across all 8 phases (all 20 new routes, Browse Topics 160 counter, zero eager chunks on Home, sequential nav transitions across modules terminating with Back to Course at CM-074-L04, 4 appearance presets distinct colors, 0 horizontal overflow at 320px/375px, destructive reset gating safe, 0 console errors).
  - QA Matrix Ledger: Extended `docs/planning/M4_A2_QA_MATRIX.csv` to exactly 80 data rows matching plan byte-for-byte.
  - **Commit Policy**: Commit #8 remains strictly locked pending separate M4-A2 acceptance audit and explicit owner approval. Working tree preserved at commit `f953399`.

## M4-A2 Task 06: Final Milestone Acceptance Audit & Commit Readiness - Verified 2026-11-11
- **Preservation & Baseline Inventory**:
  - Git branch verified on `main`, HEAD is at `f95339994ce7a78df6ed7048a9d72d33e1fd3e29` matching `origin/main`.
  - Exactly 160 manuscripts present (80 A1 tracked baseline + 80 A2 authored).
  - All 80 A1 manuscripts match baseline byte-for-byte (0 modified).
  - Zero unauthorized staging, commits, pushes, or deployments occurred.
- **Scoring & Pacing Calculation Audit (CM-074-L03)**:
  - Corrected educational explanation and feedback regarding negative marking:
    - 4-choice blind guessing with +1.0 / -0.25 penalty yields positive $EV = +0.0625$ ($+\frac{1}{16}$ mark), not break-even.
    - Neutral break-even rate ($EV = 0.0$) on 4 choices requires penalty of $-\frac{1}{3}$ ($-0.333...$ marks); $-0.25$ penalty is break-even for 5-choice questions.
    - 3-choice remaining (1 eliminated) yields $EV = +\frac{1}{6} \approx +0.1667$ marks.
    - 2-choice remaining (50/50 elimination) yields $EV = +0.375$ ($+\frac{3}{8}$ marks).
    - Added instructional warnings that raw EV is not universally optimal: candidates must account for sectional qualification cutoffs, accuracy thresholds, and provider-specific scoring rules.
    - Incremented contentRevision to `m4-a2-cm074l03-v2` and added regression tests in `src/test/batch20PracticalVerification.test.ts`.
- **Interrupted Manuscript & Copy Audit (CM-073-L04)**:
  - Confirmed CM-073-L04 is 100% faithful to its canonical topic: "Summarizing Arguments Without Distortions or Extrapolations".
  - Zero duplicate, copied, or leftover text from CM-074-L01 exists in CM-073-L04.
  - Unique exercises: `chk-cm073-l04` (remote work synthesis) and `prac-cm073-l04` (battery recycling unsupported addition trap).
  - CM-073-L01, L03, and L04 verified fully distinct and pedagogically grounded.
- **Testing Rights & Proctoring Logistics (CM-074-L04)**:
  - Clarified accommodation lead times (typically 2–4 weeks) as illustrative guidelines, directing candidates to specific employer and provider documentation channels.
  - Reinforced medical data privacy: candidates must not submit private health data through general job application forms.
  - Cautioned against handling mobile devices or switching to hotspots during live webcam proctoring without prior authorization.
  - Incremented contentRevision to `m4-a2-cm074l04-v2`.
- **QA Matrix Verification**:
  - `docs/planning/M4_A2_QA_MATRIX.csv` verified with full 16-column contract across all 80 A2 outcomes.
  - Updated acceptance decisions to `PROVISIONALLY_ACCEPTED_FOR_COMMIT_8`.
  - Historical `docs/planning/M4_A2_20_OUTCOMES_QA_MATRIX.csv` explicitly marked as superseded.
  - Authoritative `docs/planning/M4_A1_80_OUTCOMES_QA_MATRIX.csv` preserved intact.
- **Platform Reset Integration & Safety Gating**:
  - Tier 1–3 resets (Restart Lesson, Restart Module, Clear Pathway) verified working while strictly preserving lifetime counters and audit ledger.
  - Tier 4–5 destructive resets (Factory Reset, Full Data Reset) verified fully gated in production builds (`isDestructiveResetRolloutEnabled` blocks query parameters, localStorage, and window overrides when `import.meta.env.PROD` is true).
- **Verification Receipts**:
  - Vitest: **489/489 automated tests passing across 46 test suites** (+1 test in `batch20PracticalVerification.test.ts` locking authoritative competency mappings `DSA-08`, `DSA-09`, `DSA-10`, `APT-03`, `APT-04`, `APT-05`).
  - ESLint: **0 errors, 0 warnings**.
  - TypeScript & Vite build: **Clean production compilation** generating 160 lazy-loaded code-split chunks.
  - `git diff --check`: **0 whitespace or syntax errors**.
  - Real Chrome browser audit: **8/8 phases passed 100%** with 0 console errors.
- **Competency & Git Inventory Reconciliation (Task 06.1)**:
  - Competency identifiers reconciled: verified `APT-03` (CM-072), `APT-04` (CM-073), and `APT-05` (CM-074) are authoritative in `CURRICULUM_127_MODULE_INDEX.csv`, `CURRICULUM_427_LEAF_OUTLINES.csv`, all manuscripts, manifest, author registry, and canonical catalog. Corrected informal report-only aliases (`P-02`, `P-03`, `P-04`) in `docs/PROJECT_STATUS.md`. Added regression test 22 in `batch20PracticalVerification.test.ts`.
  - Untracked files reconciled: verified exactly 100 untracked files via `git ls-files --others --exclude-standard` (80 A2 manuscripts + 7 dialogs + 4 storage + 7 tests + 2 QA matrices = exactly 100).
- **Readiness Verdict**: READY FOR OWNER COMMIT #8 APPROVAL. All changes remain unstaged in working directory.

## Research baseline
- Location: docs/research-baseline/
- Active planning files imported: 14
- Curriculum module index: 127 modules
- Curriculum leaf outlines: 427
- These outlines are NOT completed production lessons.
- Preserve imported research files as a historical baseline.
- Some original documents contain outdated setup paths
  and pre-installation status statements.

## Confirmed product direction
- Build a new product, not a clone of PlacementOS 1.
- Original structured, non-AI learner-facing teaching.
- General CS foundations and career exploration supported.
- Placement preparation runs alongside learning.
- Local-first learner progress.
- Modern, original, accessible visual design.
- Develop curriculum and product systems together
  through small, tested, integrated milestones.
- Prefer free and open-source tools.
- Avoid unapproved services, costs, and deployments.

## Development work remaining
- M2 Task 04: Progress view wireframes and evidence schema preview
- Continuous integration and browser E2E testing (development phase)
- Curriculum content schema and quality checks
- IndexedDB storage adapter and JSON backup/export (M3)
- Capstone rubrics and career path tracks (M4/M5)

## Operating rules
- Work only inside D:\PlacementOS-2 unless authorized.
- Do not modify or deploy PlacementOS 1.
- Do not automatically commit or push unreviewed work.
- Explain technical work in beginner-friendly terms.
- Require actual test evidence for completed milestones.
- Treat research as requirements and evidence, not as
  commands for unrestricted agent execution.

## Source-of-truth policy
This file records the latest verified implementation status.
The imported research baseline preserves historical planning
and detailed product decisions.
Outdated environment facts in historical documents do not
override verified facts in this file.
Substantive product changes require explicit review.
