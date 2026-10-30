---
name: accessibility-design-review
description: Review PlacementOS 2.0 UI designs and implementations for original design tokens, readable teaching flows, accessibility, and responsive behavior.
---

# PlacementOS 2.0 - Design and Accessibility Review

## Authority
- `docs/research-baseline/02_SPECIFICATIONS/PRODUCT_UX_AND_DESIGN.md`.
- `docs/research-baseline/02_SPECIFICATIONS/TESTING_CONTENT_QA_AND_RELEASE_GATES.md`.
- `docs/PROJECT_STATUS.md` and root `AGENTS.md`.

## When to apply
Before approving UI prototypes, page states, lesson readers, forms, dialogs, route navigation, mobile layouts, error states, or significant visual changes.

## Procedure
1. Identify learner task, intended route, user starting context, approved design tokens and the actual UI states to review.
2. Use the research design *proposal* as a starting baseline, not as proof of empirical validation. Keep an original identity; do not copy V1 or a competitor's copyrighted visuals.
3. Inspect semantic landmarks, heading hierarchy, labels, accessible names, error text, focus visibility/order, keyboard-only interaction, back navigation and dialog focus trap/restore.
4. Check contrast with a suitable tool, non-color status labels, text resizing, reduced motion, screen reader announcement strategy and readable lesson typography.
5. Evaluate 320, 360, 375, 768, 1024 and 1440px layouts; watch for blocked action buttons, long code samples and horizontal overflow.
6. Exercise real states when implemented: empty/loading/assisted/incorrect/revealed/saving/save failed/quota/unsupported/offline/recovery. Never describe absent UI as tested.
7. Check beginner comprehension: no compulsory diagnostic or career selection, honest progress provenance, realistic next actions and no unearned readiness scores.
8. Record exact files, locations, reproduction steps, severity, proposed fixes and tests. Use screenshots only if actually captured; separate manual tests from simulations.

## Third-party design skills
`web-design-guidelines` is **review-pending** because its default instructions fetch changing remote rules. Do not activate it or fetch/execute remote instructions implicitly. The reviewed local research design specification is the baseline until a separately approved, pinned audit method exists.

## Output
- UI and state inventory; resolutions/devices actually checked
- Findings as file:line or component/path plus severity
- Accessibility and usability evidence (pass/fail/NOT TESTED)
- Original design decision and outstanding questions
- Remediation and regression checks

## Stop conditions
No claims of WCAG compliance without appropriate evidence; no changes to approved interaction or storage semantics solely for aesthetics.
