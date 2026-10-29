# Source Audit, Preservation Evidence and Known Uncertainties

**Input:** `DOC(5).zip`, supplied by user for the current task, plus the earlier two-track freeze files already present in this conversation. This is a document/code-planning archive analysis; no GitHub checkout, production browser inspection, independent curriculum specialist review or Antigravity environment probe was performed.

## Audit method and results

1. Enumerated all non-directory records of `DOC(5).zip` and calculated SHA-256 from the actual ZIP member **bytes**.
2. Found **123 file records and 103 distinct content hashes**, including **20 repeated-content records**. The duplicate records are represented as multiple `original_archive_path` aliases pointing to one canonical unchanged copy. Original byte sizes and hashes are in `06_MANIFESTS/DOC5_SOURCE_INDEX_123_ENTRIES.csv`.
3. Identified **six nested `.zip` files**. These are preserved bit-for-bit as research archives in `05_RESEARCH_VAULT/09_NESTED_ORIGINAL_ARCHIVES/`; nested contents are **not** included in the 123-entry/103-hash accounting. As the user's original ZIP itself was preserved by the system, the nested ZIP bytes remain recoverable from this pack.
4. Classified distinct records by function: original blueprints/early research, Stage II and R series, historical registers/crosswalks, V cumulative studies, P cumulative drafts, later handoffs, miscellaneous documents and original nested ZIPs.
5. Checked **eight files** in the earlier `PlacementOS2_Research_Freeze_Pack`; **four new distinct byte hashes** were included in a separate `00_PREVIOUS_TWO_TRACK_FREEZE` vault class and four already existed by content hash. Earlier freeze files were supplied by the previous chat and do not change the DOC5 original count.
6. Preserved all original member bytes unchanged in canonical vault paths. Authored plan and source catalog have separate directories so historical speculation cannot silently become active engineering rules.

## What cannot honestly be called verified

- A directory or MD file mentioning a GitHub commit, 1,707/1,753 passing tests or live site behavior is a *historical report*; we have **not re-run** V1/V2 code or identified production deploy SHA in this task.
- The source inventory reports ~299 graph edges and 127/427 proposals; **no specialist verified all edges or taught lessons** here. A filled curriculum table is not a published course. The lesson CSV statuses are explicitly `OUTLINE_ONLY` or `GAP_OUTLINE_ONLY`.
- The prior research notes report a historical R12 32-scenario count whose standalone raw original CSV was not recovered. This plan preserves that limitation, not a fictitious replacement.
- Source histories report incomplete original ChatGPT histories and later corrections. The archive is complete **relative to the 123 supplied DOC5 file records plus the earlier freeze files checked**, not proof that every asset, original conversation or repository byte ever created exists in this ZIP.
- More recent V/P cumulative masters sometimes contain repeated appendices and contradictory dated conclusions. Dated user decisions and the explicit current requirements take precedence; raw archives remain immutable.
- The nine historical gates, 25 V studies and eight P specifications are **named**; source-level/draft work is real, but empirical and human trials are not passed by documentation. Their open obligations are traceable to future development gates.
- Node packages, Antigravity installed version, Windows security policy, GitHub account/remote availability, hosting eligibility and actual cost **have not been locally inspected**. The setup runbook is a proposed future human process.
- Official online docs were checked for the architecture/skills planning as of 29 October 2026, but their current versions and terms need reconfirmation when the user initiates actual installation and deployment.

## Relevance / no-repeat policy

No new blanket competitor, curriculum or tech-study phase is scheduled. When a test reveals a real failure, find its original V/P/G ID, use only the relevant vault reference, record evidence and address the defect. Do not browse or rewrite the entire historical library for each coding task.

## Manifest interpretation

`DOC5_SOURCE_INDEX_123_ENTRIES.csv` is the exact original inventory and alias lookup. `PREVIOUS_FREEZE_SUPPLEMENT_INDEX.csv` shows whether a prior artifact added distinct bytes. `AUDIT_SUMMARY.json` is machine-readable counts; `PACKAGE_SHA256.txt` is package file integrity. The new plan contains user-requested **proposals and decisions**, not altered original file copies.
