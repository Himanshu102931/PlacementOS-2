---
name: test-evidence-report
description: Produce reproducible PlacementOS 2.0 test receipts with exact commands, environments, failures, coverage limits, and release gate statuses.
---

# PlacementOS 2.0 - Test Evidence and Verification

## Authority
- `docs/research-baseline/02_SPECIFICATIONS/TESTING_CONTENT_QA_AND_RELEASE_GATES.md`.
- `docs/research-baseline/03_EXECUTION/INTEGRATED_DEVELOPMENT_BACKLOG.md`.
- `docs/PROJECT_STATUS.md` and root `AGENTS.md`.

## When to apply
Before claiming a setup, feature, lesson, migration, or release gate is complete; after implementation, review, or troubleshooting.

## Procedure
1. Restate accepted scope, requirement IDs, expected behavior, boundary conditions and negative cases.
2. Identify test layer: requirements/source, static/types/lint, pure domain, editorial, component, browser integration, E2E/accessibility, security/privacy, real-user evaluation, or release/rollback.
3. Determine which test dependencies are actually installed and which commands are authorized. Do not install packages or run network/browser installers without approval.
4. Execute only permitted commands from the correct root; record terminal command, OS/Node/package versions when relevant, exit code and captured outcomes. Never infer a result from an intended command.
5. Distinguish `PASS`, `FAIL`, `NOT RUN`, `BLOCKED` and `NOT APPLICABLE`, with a reason. Do not silently omit failures or relabel them warnings.
6. Reproduce a negative case, note fixtures/browser/device, capture regression test evidence where possible, and report flaky/inconclusive outcomes candidly.
7. For lesson content, require source rights, editorial review, rubric and verified examples; a green code build alone does not publish a lesson.
8. For learner outcomes, distinguish app test passing from authentic learner observation. Do not claim learning efficacy based on code tests.
9. Use release gates G0–G8 only with their actual documented definitions/evidence; never assign a PASS by assumption. Report scope-specific known limitations.
10. Prepare a concise receipt for review; update `docs/PROJECT_STATUS.md` only when evidence supports a status change and after the authorized task.

## Receipt template
- Date/time and Git SHA (if available)
- Feature packet and exact acceptance criteria
- Environment/tool versions
- Test command, exit code, observed output, receipt path
- Result per check: PASS / FAIL / NOT RUN / BLOCKED / N/A
- Negative cases, browser/device used, exclusions
- Failure list, mitigations and outstanding evidence
- Gate status with supporting evidence only

## Hard stops
Never invent command execution, screenshots, tests, learner trials, coverage, or release readiness; do not commit or deploy automatically.
