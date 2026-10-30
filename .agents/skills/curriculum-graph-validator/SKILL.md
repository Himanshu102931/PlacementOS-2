---
name: curriculum-graph-validator
description: Validate stable curriculum identifiers, typed prerequisite edges, alternative ANY routes, and graph integrity before catalog or planner changes.
---

# PlacementOS 2.0 - Curriculum Graph Validation

## Authority
- `docs/research-baseline/02_SPECIFICATIONS/CURRICULUM_AND_TEACHING_CONTRACT.md` (entry routes and typed edges).
- `docs/research-baseline/02_SPECIFICATIONS/ARCHITECTURE_AND_DATA_CONTRACT.md`.
- `docs/research-baseline/02_SPECIFICATIONS/data/CURRICULUM_127_MODULE_INDEX.csv`.
- `docs/research-baseline/02_SPECIFICATIONS/data/CURRICULUM_427_LEAF_OUTLINES.csv`.
- `docs/research-baseline/02_SPECIFICATIONS/data/PLACEMENTOS_2_R04_150_NODE_AUDIT_REGISTER_v0.1.json`.

## When to apply
Before changing catalog IDs, course/module relationships, prerequisite rules, career routes, recommendations, shared outcomes, or graph data schemas.

## Review procedure
1. Read actual current schema and fixture records; distinguish researched candidate edges from subject-reviewed/approved edges. Never upgrade candidate to verified automatically.
2. Preserve immutable competency/module/outcome IDs and existing semantic mappings. Report counts separately for 150-node audit register, 127 modules and 427 outlined outcomes. These are **different inventories** and not 427 lessons.
3. Validate ID uniqueness and referential integrity: missing/orphan endpoints, duplicate links, unsupported edge kinds, invalid thresholds and version references.
4. Check directed cycles using the actual dependency model, including how alternative groups affect feasible paths. Don't reduce `ANY` to all-of requirements.
5. Validate permitted kinds: `ENTRY_REQUIRED`, `RECOMMENDED`, `PROOF_REQUIRED`, `GOAL_REQUIRES` and documented alternative `ANY`. Distinguish optional recommendations from hard gates.
6. Test named learner scenarios: beginner/no goal, direct SQL without compulsory Python, frontend with HTML/CSS, analyst without ML prerequisite, ML with data/stats groundwork, and a returning learner.
7. Verify that each proposed plan recommends only published, executable content (or clearly labels a non-executable outline/preview). Flag impossible paths, hidden career mandates and unsupported mastery equivalences.
8. Propose fixtures and tests for every negative case. Only claim checks passed after a real runner completes; for manual review label NOT AUTOMATED.
9. Produce an impact report for any changed ID/edge/goal: affected paths, published items, learner events/versions, migration risks and rollback.

## Output
- Versioned input manifests and ID counts
- Validation method and exact commands/results, or NOT RUN
- Error table: duplicate/orphan/cycle/unreachable/alternative error
- Affected learner entry routes and published content
- Proposed fixes, decision approvals and retest plan

## Stop conditions
Do not renumber historical IDs, add unreviewed blocking prerequisites, mutate evidence, or silently reinterpret `ANY` groups. Request approval for graph policy and persisted-record changes.
