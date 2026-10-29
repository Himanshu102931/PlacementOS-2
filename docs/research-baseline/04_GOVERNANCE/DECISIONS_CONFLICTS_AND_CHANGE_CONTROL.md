# Decisions, Historical Contradictions and Change Control

**Policy:** nothing is silently discarded. Current user direction overrides historical assumptions; original data and findings stay in the immutable vault. Decision documents distinguish **DIRECT APPROVAL**, **EXECUTION PROPOSAL** and **UNRESOLVED EVIDENCE**. A document is not proof of a running feature.

## 1. Current direct decisions (binding)

| ID | Decision | Source authority |
|---|---|---|
| U-01 | New greenfield app; PlacementOS 1 only read-only reference | Explicit user choice, 29 Oct 2026 |
| U-02 | Local-first; cloud/account later | Explicit user choice |
| U-03 | Non-AI, structured learner-facing teaching | Explicit user choice |
| U-04 | Completely new premium/modern design | Explicit user choice |
| U-05 | Simultaneous curriculum and all-system development | Explicit user choice |
| U-06 | Prefer free/OSS, approve expenses | Explicit user choice |
| U-07 | Windows `D:\Projects\PlacementOS-2`, new private GitHub repo | Explicit user choice |
| U-08 | Reconcile/preserve all research; predefined plan; change only for justified need | Explicit user choice |

The following choices are **proposed defaults**, not claimed approvals: React/Vite + TS, IndexedDB, React Router, design token palette, URL layout, 11-workstream organization, specific packages, actual host and individual skills. When approving this plan, either explicitly accept these as a change-controlled baseline or amend them; don't pretend user previously voted on them.

## 2. Historical conflict crosswalk (source → current resolution)

| Historical claim / source | Conflict | Resolution in current development plan |
|---|---|---|
| Master v1.0/C03: compulsory four-tab layout | P01 and later UX research identify UI patterns as hypotheses; new design requested | Preserve original P01–P18 *capabilities*, prototype new navigation, don't freeze four tabs |
| Master v1.0/C01/C05/C21: mandatory code runner and high-stakes auto-grade | Later user corrections prefer rich first-party teaching with authentic free tools | Non-AI authored lesson, real tools, honest manual evidence; embedded runner optional future ADR |
| Original in-repo V1 rewrite | Later greenfield study; user's explicit fresh folder/remote | V1 protected/read-only; new standalone repo, no unapproved imports |
| R08/V13: framework tests pending; early choices include Astro/Next/Vite | Prior two-track plan proposed Vite without executing benchmark | Propose React/TS/Vite as reversible build default; require measured evidence if it fails, don't claim benchmark passed |
| Cloud sync/auth roadmap vs initial local-first | User deferred accounts | Local-only with portable schema now; cloud seam only |
| Older AI tutor ideas vs current teaching decision | User explicitly wants structured non-AI teaching | No learner-facing AI service/chatbot/API; agent-assisted editorial drafting subject to QA is distinct |
| Older sequential S0→S7 small-slice-first plan | Current explicit parallel systems + curriculum choice | Eleven concurrent lanes with staged integration gates and publishable increments |
| Zero-cost hard prohibition vs budget-preferred new choice | Previous stronger rule | Zero required cost baseline, approve each spend, recheck applicable free-tier/host terms |
| P03–P10 DRAFTED vs older conversation calling research complete | Research planning completed, **empirical review not passed** | Use as specs with provisional status; complete evidence at applicable G gates |
| 150/127/427 treated as actual course | Only inventory/outline data exists | Preserve all IDs; full manuscript/QA is future development, never claim published |
| Former readiness score vs self-report | V1 diagnostic/progress ambiguity and V08/V23 evidence concerns | Explicit observed/assisted/self-reported dimensions; never show a universal predictive placement score |
| Legacy migration assumed | Browser origin and back-compat unknown | No V1 automatic migration; opt-in synthetic fixture trials and separate user authorization |
| Historical research file duplicates and cumulative snapshots | Hard to find authority; risk missing/overwriting facts | Source hash index + one current plan + original vault, not a stack of competing masters |

## 3. Authority and invariants

- Stable historical roster = 25 V IDs + P03–P10 (8), not 33 studies remaining.
- Nine gates = G0–G8; no semantic renumbering or premature PASS.
- All 26 `D-R12-01..26` original decision descriptions/metadata remain in preserved CSV. They are historical review questions, not automatically approved.
- The old approved Master v1.0 is a historical baseline. New explicit user decisions supersede its incompatible clauses for V2 development without rewriting its bytes.
- Every proposed new feature maps to one or more original requirements/IDs, or to a signed current user decision; genuinely new needs go into a change request.

## 4. Change request schema and severity

`CR-ID` / date / requester / affected docs & V/P/G IDs / old rule / observed new requirement, bug or external change / raw reproducible evidence / alternatives / learning, UX, scope, budget, privacy, graph and persisted-data impacts / implementation plan / safe rollback / affected gates/tests / direct user decision / version and release note.

- **Minor:** spelling, UI copy, test fix with no behavior or data change: reviewer log + tests.
- **Moderate:** new component, curriculum ordering, default settings or API with stable evidence interpretation: ADR and regression/UX impact.
- **Major (explicit approval):** framework/hosting/payments, learned-content semantics, evidence/remapping, persisted schema migration, cloud/AI/runner integration, account data use, production branch/domain or third-party skill with execution rights.
- Never revise history or invent a passed test as a convenient reason. An empirical failure can legitimately overturn a proposed default; the goal is avoiding **bad decisions**, not forbidding evidence-based change.

## 5. Baseline management

- v1.0 is this initial proposed engineering baseline; update after user accepts or modifies the plan (version bump with concise diff).
- Maintain `docs/PROJECT_STATUS.md`, `docs/DECISION_LOG.md`, `docs/CONTENT_COVERAGE.csv`, `docs/TEST_EVIDENCE.md` once coding begins; all reference this master and original research IDs.
- Every milestone receipt: scope → filenames/commit SHA → commands and actual outcomes → source requirements → failing tests/known issues → explanation/explain-back → approval and new baseline. Important verified milestones committed/pushed to private repo after user approves; no trivial agent auto-commit.
- Preserve old source snapshots and exact checksums. If source and new implementation disagree, record a visible delta instead of quietly replacing the source.
