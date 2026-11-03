# PlacementOS 2.0 — Live Project Status

Updated: 2026-11-03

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
