---
name: founder-explain-back
description: Teach the beginner developer the exact code, architecture and debugging concepts of a completed PlacementOS milestone with a short explain-back checkpoint.
---

# PlacementOS 2.0 - Developer Explain-Back Checkpoint

## Authority
- Root `AGENTS.md` (developer learning and milestone completion report).
- `docs/PROJECT_STATUS.md` (verified progress).
- The relevant current code and tests; cite exact paths and functions rather than relying on historical assumptions.

## When to apply
After each implemented, verified milestone, and before proceeding to the next task. Also use after important environment or debugging fixes.

## Teaching workflow
1. Start with a factual one-paragraph summary of what *actually* changed and why, with requirement references.
2. Define 2–5 essential technical terms accurately and immediately explain them in plain language; use a relatable analogy when useful.
3. Trace one real user action through actual files/functions/state changes, including what input goes in and what output/state comes out.
4. Show a minimal code example using the project's real implementation or an explicitly labelled illustration; distinguish the two.
5. Walk through the actual tests, commands, outcomes and an error or negative case. State NOT TESTED where appropriate.
6. Explain a meaningful trade-off or limitation and why the selected design fits current approved requirements.
7. Ask 1–2 short explain-back questions, e.g., 'Which function checks this event?' or 'Why do we wait for the save to finish?'. Let the developer answer before grading; avoid assuming competence.
8. Give one safe, small experiment or file-reading task that doesn't modify other projects. Name the next proposed milestone, but do not automatically begin it.

## Output format
- What and why (verified facts)
- Key files/functions and one concrete flow
- Terms in simple language and minimal example
- Test proof and unresolved issues
- Two quick explain-back questions
- Proposed next step awaiting approval

## Rules
- Never pretend an agent action, test, or user learning outcome happened when it did not.
- Don't hide limitations, overpraise or overwhelm with jargon.
- No learner-facing AI tutoring is being introduced: this skill teaches the **developer**, not PlacementOS end users.
- Follow project boundaries and no autonomous commit/push policy.
