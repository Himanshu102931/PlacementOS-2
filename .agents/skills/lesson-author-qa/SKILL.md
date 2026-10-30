---
name: lesson-author-qa
description: Draft and audit original structured non-AI PlacementOS lessons, exercises, rights, and publication readiness. Use for content authoring and editorial review.
---

# PlacementOS 2.0 - Lesson Authoring and Editorial QA

## Authority
- Root `AGENTS.md` and `docs/PROJECT_STATUS.md`.
- `docs/research-baseline/02_SPECIFICATIONS/CURRICULUM_AND_TEACHING_CONTRACT.md`.
- `docs/research-baseline/02_SPECIFICATIONS/data/CURRICULUM_427_LEAF_OUTLINES.csv` and `CURRICULUM_127_MODULE_INDEX.csv`.
- `docs/research-baseline/02_SPECIFICATIONS/TESTING_CONTENT_QA_AND_RELEASE_GATES.md`.

## When to apply
When proposing, writing, revising, evaluating, or publishing a lesson or learner exercise. The installed AI coding assistant may help *draft editorial content*; the learner-facing product has **no AI teaching service**.

## Workflow
1. Identify the actual module, outcome/competency IDs, required depth, learner starting level, typed prerequisites, references, and source rights. Do not invent IDs.
2. Specify observable learning outcomes and independently verifiable success criteria. Record tools, safe alternatives, version assumptions and estimated duration (estimate, not measured learner time).
3. Author the ten required sections from the contract: metadata; why; before you begin; teach; trace; guided task; independent transfer; feedback and recovery; recall and extend; audit.
4. Use an original explanation, precise terminology plus plain language, worked examples with outputs, common misconceptions, and safe troubleshooting. Do not copy competitor material.
5. Keep assisted guided work and unseen independent assessment distinct; do not assign independently verified mastery based on reading, hints, revealing the solution, or self-report.
6. Subject-specific review: execute code/SQL in a safe approved environment where applicable, check full aptitude/math reasoning, and verify ML data-split/leakage warnings when applicable. If not executed, record NOT TESTED.
7. Audit author/reviewer, content version, references/permission/license, alt text/accessibility, answer key and rubric. Do not publish a solution as hidden just because the UI conceals it.
8. Record content status honestly: `INVENTORY_OUTLINE`, `AUTHOR_DRAFT`, `EDITORIAL_REVIEW`, `CODE_OR_RUBRIC_VERIFIED`, `ACCESSIBILITY_RIGHTS_REVIEW`, `READY_FOR_PILOT`, `PUBLISHED`, `REVISION_DUE`, or `RETIRED`. These are process stages, not automatic approvals.
9. Stop before increasing publication status unless the required editorial/test/review evidence exists and the authorized reviewer approves.

## Output
- Source IDs and content version
- Exact proposed/changed files and section checklist
- Sample independent task with testable rubric
- Tests executed and actual outputs; untested items explicit
- Sources/rights/accessibility/reviewer receipts
- Accurate content status and blockers

## Hard stops
No invented lesson completions, unsupported claim of mastery, automatic publication, copied text, licensing guess, fabricated code execution or fabricated human review. Follow `requirements-trace` for feature-level changes.
