# PlacementOS 2.0 — Canonical UX Specification
**Document status:** Approved & Active Implementation Guide (M2 / Stage 1)
**Authority:** Approved product decision (The Odin Project + Boot.dev educational UX patterns)
**Scope:** Five-Screen Core Architecture, Navigation Hierarchy, Syllabus Model, Theme Parity, and Access Policies

---

## 1. Product Philosophy & High-Level Direction

PlacementOS 2.0 is an educational platform designed to build deep, foundational computer science competence and engineering literacy. It rejects deceptive completion metrics, dark patterns, mandatory upfront diagnostic tests, and premature career lock-in.

### Key Experience Tenets
1. **Goal-Free & Accessible Entry:** A learner can explore computer science foundations without selecting an industry specialization or creating an account upfront.
2. **The Odin Project–Inspired Clarity:** Clear, centered course syllabi organized into logical sections and structured leaf lessons, providing an uncluttered, distraction-free roadmap.
3. **Boot.dev–Inspired Progress Transparency (Future M3):** Honest local-first learning records, chapter progress, and spaced retrieval reviews without fake claims of mastery.
4. **Structured Non-AI Instruction:** High-quality, human-authored curriculum manuscripts with verified runnable code, clear analogies, explicit analogy boundaries, and reproducible exercises.
5. **Universal Free Access:** Any published lesson in any path or subject may be opened and studied freely without sequential lockouts or prerequisite gating. Listed prerequisites are educational recommendations, not access barriers.

---

## 2. Five-Screen Core Architecture

PlacementOS 2.0 organizes the learner journey across five primary screen experiences:

```
+---------------------------------------------------------------------------------+
|                                1. HOME / ORIENTATION                            |
|                 First-visit orientation, pedagogical guarantees,                 |
|                   provenance architecture, and quick entry points               |
+---------------------------------------------------------------------------------+
                                       |
           +---------------------------+---------------------------+
           v                                                       v
+-----------------------+                               +-----------------------+
|     2. ALL PATHS      |                               |   4. BROWSE TOPICS    |
| Guided, curated paths |                               | Unfiltered catalog    |
| for different learner |                               | of all 127 modules    |
| intentions (no lock)  |                               | and 427 leaf outcomes |
+-----------------------+                               +-----------------------+
           |                                                       |
           v                                                       |
+-----------------------+                                          |
| 3. COURSE SYLLABUS    |                                          |
| Centered path roadmap |                                          |
| with logical sections |                                          |
| and collapsible units |                                          |
+-----------------------+                                          |
           |                                                       |
           +---------------------------+---------------------------+
                                       v
                        +-------------------------------+
                        |       5. LESSON READER        |
                        | Deep instructional narrative, |
                        | trace, checks, & assignments  |
                        +-------------------------------+
```

### Screen 1: Home / Orientation (`#/`)
- **Purpose:** Welcomes first-time and returning learners, clearly communicating the mission, architectural foundations, evidence provenance framework, and zero-diagnostic policy.
- **Entry Points:** Direct links to All Paths (`#/paths`), Computer Science Foundations (`#/paths/cs-foundations`), and Browse All Topics (`#/subjects`).

### Screen 2: All Paths Discovery (`#/paths`)
- **Purpose:** Broad exploration of available structured pathways without commitment or lock-in.
- **Key Elements:**
  - Clear heading and honest status disclosure.
  - Prominently featured **General CS Foundations** path as the recommended starting point.
  - Secondary specialized role tracks (Frontend, Backend, Full-Stack, Data Analyst, Applied ML) derived from canonical curriculum specifications.
  - Realistic entity counts (modules, topics, published lessons) derived dynamically from authoritative curriculum registers.
  - Direct "Explore Path →" action on each card.

### Screen 3: Path / Course Syllabus (`#/paths/:pathId`)
- **Purpose:** A centered, structured syllabus displaying the complete chapter and lesson roadmap for a selected learning pathway, inspired by The Odin Project.
- **Key Elements:**
  - Path title, detailed description, and recommended prior knowledge notice. Full-width comfortable reading line length (up to 860px box width) without premature wrapping.
  - Explicit notification that prerequisites are pedagogical advice, not access locks.
  - Action buttons: "← All Paths", "Browse All Topics", and Expand All / Collapse All controls.
  - Logical syllabus sections (e.g. Digital & Device Literacy, Computational Thinking, Systems, DSA).
  - **Clarified Disclosure Hierarchy (Task 04B):**
    - Sections are **expanded by default** on initial load, immediately revealing the main module headings.
    - Inside each section, individual **modules start collapsed by default**.
    - Hierarchy: `Course` → `Section (expanded by default)` → `Module heading (collapsed by default)` → `Lesson titles (visible only when module expanded)`.
  - **Unified Module Accordion:** Each module heading is a clickable accordion row with a right-aligned chevron. Clicking the heading toggles that module's lessons. Multiple modules expand independently.
  - **Quiet TOP-Style Lesson Rows:** Published lessons display clean clickable title links with a subtle book icon and chevron (`#/lesson/:id`). Planned topics use understated typography with `(Planned)` and zero fake links. No repetitive per-row badges ("Active Lesson Live", "Available", "Start Lesson", "Outline only").
  - Administrative IDs (`CM-001`, `DIG-01`) are omitted from learner-facing headings and badges, preserved strictly in HTML data attributes (`data-module-id`, `data-leaf-id`) and internal routing.

### Screen 4: Browse All Topics (`#/subjects`)
- **Purpose:** Exhaustive, searchable, filterable catalog of all 127 canonical modules and 30 curriculum gap supplement clusters (427 total leaf outcomes).
- **Key Elements:**
  - Real-time search across module titles, topics, competencies, and learning objectives.
  - Filters by authentic curriculum division and publication availability.
  - **Clarified Disclosure Hierarchy (Task 04B):**
    - Subject groups (divisions) start **collapsed by default**.
    - When a subject group opens, compact module headings are displayed using the same `ModuleAccordion` component.
    - Modules start **collapsed by default**. Clicking the module heading reveals its lessons/topics.
    - Hierarchy: `Browse Topics` → `Subject group (collapsed by default)` → `Module heading (collapsed by default)` → `Lesson titles (visible when module expanded)`.
  - **No Separate "View Topics" Buttons:** Separate controls labeled "View Topics (3)" or "Hide Topics (3)" are eliminated. The module heading itself is the main interaction target with a right-aligned chevron.
  - Mobile compact layout (360px) with zero phantom vertical gaps or stretched flex boxes (conditional unmounting of collapsed subtrees).
  - Search auto-expands matching divisions and modules; explicit user collapse is never overwritten.
  - Administrative IDs (`CM-001 – CM-038`, `CM-001`) omitted from learner headers and tag rows.

### Screen 5: Unified Three-Column Lesson Reader (`#/lesson/:lessonId`)
- **Purpose:** Focused, distraction-free reading and practice surface inspired by The Odin Project's three-column layout.
- **Architecture (Wide Desktop ≥ 1120px, optimized up to 1650px):**
  - **Outer Container Architecture (Task 05A Correction):**
    - Outer `.main-container` automatically expands to wide mode (`.main-container-wide { max-width: 1600px; }`) on `#/lesson/:id` routes, removing previous `1240px` constraints that choked three-column desktop views.
    - Outer layout uses `.unified-lesson-reader.three-column-reader` with CSS grid tracks: `280px minmax(0, 1fr) 240px; gap: var(--space-6);`.
    - Explicit grid column placement: Column 1 (`.reader-course-nav`), Column 2 (`.reader-article`), Column 3 (`.reader-toc-sidebar`). This guarantees the right TOC column can never wrap beneath the course navigation into the left column.
    - Conflicting legacy 2-column `.unified-lesson-reader` definitions in `App.css` have been permanently eliminated.
  - **LEFT — Course Navigation (`CourseNavSidebar`):**
    - Displays the course syllabus for the relevant path (e.g., Computer Science Foundations).
    - Top action: "← Back to Course" link navigating to `#/paths/:pathId`.
    - Section toggles with collapsible module headings reusing `ModuleAccordion`.
    - Initial navigation automatically expands the current lesson's parent section and module; other sections/modules start collapsed.
    - **Active Lesson Highlighting Without Cramped Badges (Task 05A Correction):** The active lesson is highlighted with subtle row background tint (`var(--color-surface-subtle)`), 3px primary border accent, bold typography, and `aria-current="page"`. Bulky per-row "CURRENT" status badges that squeezed lesson titles into near-character-by-character vertical text have been removed. Titles wrap naturally at word boundaries (`overflow-wrap: break-word; word-break: normal; line-height: 1.35;`).
    - Published lessons link directly to their readers; planned topics are visible with `(Planned)` and no fake links.
    - Prominent internal administrative IDs (`CM-001`) are omitted from ordinary display.
  - **CENTER — Lesson Content (`reader-article`):**
    - One focused, comfortable-width article (`max-width: 52rem; margin: 0 auto;`).
    - Breadcrumbs: `Home > Paths > Course Name > Module Name > Lesson Title`.
    - Human-readable lesson title, epigraph, and contextual introduction.
    - **Low-Emphasis Study Session Notice (Task 05A Correction):** Large high-contrast orange banners are replaced by an accessible, calm `.session-status-note` (`role="status"`) explaining that practice selections and answers are held in session memory and reset on refresh.
    - Lesson Overview with explicit bulleted objectives.
    - Complete instructional explanations, key terms, and analogy boundaries.
    - Interactive Worked Path Trace with step-by-step reasoning.
    - Common Pitfalls & Misconceptions grid.
    - Formative Knowledge Check with staged hints and per-option reasoning feedback.
    - Independent Practice Challenge with observable rubric criteria.
    - Lesson Summary, Deliberate Practice, and Additional References.
    - **Unobtrusive Architectural & Historical Notes:** Technical notes (§01-§03) are placed inside a semantic `<details className="lesson-technical-notes">` disclosure at the bottom of the article rather than congesting the navigation rail.
    - Collapsible provenance and rights audit receipt.
    - Simple end-of-lesson navigation actions ("Back to Course Syllabus", "Return to Foundations", "Browse All Curriculum Outlines").
  - **RIGHT — In This Lesson / On This Page (`reader-toc-sidebar`):**
    - Dedicated strictly to Table of Contents outline headings for the CURRENT lesson.
    - Real-time scrollspy highlighting the active heading via `IntersectionObserver`.
    - Smooth scrolling with focus management preserving the valid SPA route (`#/lesson/CM-001-L01`).
    - Keyboard-accessible outline links.
    - Prerequisite chains and technical historical notes are moved into semantic article disclosures, keeping this sidebar uncluttered and focused purely on intra-lesson navigation.
- **Responsive Adaptations (< 1120px down to 320px):**
  - **Medium Viewports (821px–1120px):** Two columns (Left Course Nav + Center Article). Right TOC sidebar collapses into the quick mobile toolbar.
  - **Small / Mobile Viewports (≤ 820px, Task 05B & 05C Corrections):**
    - The layout container (`.three-column-reader`) switches from CSS Grid to standard block flow (`display: block;`). This strictly eliminates any implicit grid track collisions or multi-column compression traps.
    - The article (`.reader-article`) expands to full available width (`width: 100%; max-width: 100%; min-width: 0; box-sizing: border-box;`) with comfortable mobile padding. Headings, callouts, and prose maintain normal line length and zero single-word wrapping.
    - **Desktop Sidebar Hiding Scoped:** Desktop sidebars are strictly hidden as direct grid children (`.three-column-reader > aside.reader-course-nav, .three-column-reader > .reader-course-nav, .three-column-reader > aside.reader-toc-sidebar, .three-column-reader > .reader-toc-sidebar`). When `CourseNavSidebar` is rendered inside the mobile drawer (`.reader-mobile-panel .reader-course-nav`), it is explicitly displayed (`display: flex !important; visibility: visible !important; height: auto !important; position: static !important; overflow: visible !important;`) ensuring the full course syllabus tree renders with chapters, collapsible modules, and active lesson highlighting.
    - **Strict Horizontal Overflow Containment:** Flex items (`.worked-step-card`, `.step-body`) enforce `min-width: 0`, and `<pre>` code snippets enforce `max-width: 100%; overflow-x: auto;` so internal code scrolling never expands parent flexbox containers. Prose paragraphs and inline code elements enforce `overflow-wrap: break-word;` and `overflow-wrap: anywhere;` to prevent unbroken filesystem paths (e.g. `C:\Users\...\index.html`) from blowing out mobile document width.
    - Quick mobile toolbar (`.reader-mobile-toolbar`) provides accessible, touch-friendly buttons for "Course Syllabus" and "On This Page" modal drawer panels with full focus restoration to triggering buttons upon dismissal.
    - Mobile drawer panels start closed by default, support keyboard Escape key dismissal, backdrop tap closure, and explicit close buttons.
    - Zero document-level horizontal overflow (`document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1` verified across 320px, 360px, 375px, 390px, 768px, 1024px, 1440px in all four themes).

---

## 3. Path, Course, Section, and Lesson Hierarchy

The curriculum entities relate according to strict referential integrity rules:

```
[Learning Path] (e.g. Computer Science Foundations)
   └── [Path Section / Chapter] (e.g. Section 1: Digital & Device Literacy)
          └── [Curriculum Module Reference] (e.g. CM-001: File and device literacy)
                 └── [Leaf Lesson Outcome] (e.g. CM-001-L01: Files, Folders, and Project Organization)
```

### Invariants:
1. **Referential Membership:** Paths do not define new module IDs or author duplicate lessons. Paths curate and order existing canonical modules (`CM-001` through `CM-127`).
2. **Shared Modules:** A module may appear in more than one learning path (e.g. `CM-001` in Foundations, Frontend, and Backend) without becoming distinct educational units.
3. **Publication Truth:** A leaf outcome is only marked "Available" (`isPublished = true`) if a genuine, fully authored manuscript exists in the lesson registry (`src/data/lessons/index.ts`). All other leaf units remain outline-only until authored.

---

## 4. Navigation Hierarchy & Route Map

### Primary Destinations (Header & Mobile Drawer)
| Label | Route | Target View | Notes |
|---|---|---|---|
| **Home** | `#/` | `WelcomeView` | Main orientation page |
| **Paths** | `#/paths` | `PathsView` (All Paths) | Overview of all learning pathways |
| **Browse Topics** | `#/subjects` | `SubjectsView` | Exhaustive 127-module curriculum browser |
| **Progress** | `#/progress` | `ProgressView` | Evidence model preview (M3 local storage) |

### Path Syllabus Routes
| Label | Route | Target View | Notes |
|---|---|---|---|
| **CS Foundations** | `#/paths/cs-foundations` | `PathsView` (Syllabus) | Primary recommended starting course |
| **Frontend Track** | `#/paths/frontend` | `PathsView` (Syllabus) | Specialized frontend engineering syllabus |
| **Backend Track** | `#/paths/backend` | `PathsView` (Syllabus) | Specialized backend engineering syllabus |
| **Full-Stack Track**| `#/paths/fullstack` | `PathsView` (Syllabus) | Full-stack systems syllabus |
| **Data Analyst** | `#/paths/data-analyst` | `PathsView` (Syllabus) | Data analytics syllabus |
| **Applied ML** | `#/paths/applied-ml` | `PathsView` (Syllabus) | Machine learning syllabus |

### Preserved & Compatibility Routes
| URL Hash | Target View | Handling Policy |
|---|---|---|
| `#/foundations` | `PathsView` (`cs-foundations`) | Gracefully maps to the CS Foundations syllabus |
| `#/careers` | `CareersView` | Preserved for direct route navigation & specialized exploration |
| `#/learn`, `#/topics` | `SubjectsView` | Aliased to Browse Topics |
| `#/lesson/:lessonId`| `LessonView` | Opens target lesson in the unified reader |
| `#/settings` | `SettingsView` | Appearance preset gallery & local storage status |
| `#/404` | `NotFoundView` | Unknown route recovery with one-click return to Home |

---

## 5. Responsive & Accessible Navigation Behavior

### Desktop (≥ 769px)
- Clean, sticky header (`--header-height: 64px`) with brand logo, primary navigation links (`Home`, `Paths`, `Browse Topics`, `Progress`), appearance popover trigger, and secondary settings link.
- Keyboard accessible with visible focus rings (`:focus-visible`).
- Skip to main content link with explicit Enter affordance (`Skip to main content Press Enter ↵`).

### Tablet & Mobile (≤ 768px down to 320px)
- Compact header with brand mark, compact appearance trigger, and accessible hamburger menu button (`aria-expanded`, `aria-controls="mobile-nav-drawer"`).
- Fullscreen/viewport overlay mobile navigation drawer with backdrop overlay.
- Background scroll lock (`body.mobile-menu-open { overflow: hidden; touch-action: none; }`).
- Scroll position preservation (`scrollYRef`) restoring window scroll upon menu dismissal.
- Full keyboard focus trap cycling inside the drawer and Escape key dismissal.
- Automatic drawer closure upon window resize above 768px or route transitions.

---

## 6. Universal Four-Theme Parity

PlacementOS 2.0 supports four distinct visual presets:
1. **Obsidian Dark** (Studio design family, dark)
2. **Technical Light** (Studio design family, light)
3. **Editorial Parchment** (Editorial design family, light)
4. **Editorial Night** (Editorial design family, dark)

### Parity Invariant:
All four visual presets share the **EXACT SAME** component hierarchy, DOM structure, semantic HTML elements, accessibility attributes, navigation behavior, and curriculum content. Presets differ **ONLY** through CSS custom property tokens, typography, surface colors, border treatments, shadows, and subtle decorative accents.

---

## 7. Educational Access & Honest State Policies

1. **Free Exploration Policy:** Every published lesson can be opened and studied freely without completing prior lessons, submitting diagnostics, or selecting an active track.
2. **Honest Availability State:** No course page may display manufactured completion percentages, fabricated progress bars, or placeholder lessons masquerading as published.
3. **Local-First Evidence Framework:** Until persistent storage is formally introduced in M3, learning interactions reset cleanly on browser refresh with transparent on-screen disclosure.
