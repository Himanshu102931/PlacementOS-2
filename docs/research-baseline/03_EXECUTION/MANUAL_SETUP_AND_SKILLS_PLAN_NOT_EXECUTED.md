# Manual Windows + Antigravity Setup Runbook — **PLANNING ONLY**

**Nothing here has been run on the user's computer. No application directory/repo/credentials/agent configuration has been created.** This is the preapproved *order of operations* for the next conversation segment; exact commands and versions are to be verified against the real machine at execution. Do not copy this whole guide into Antigravity as an autonomous agent request.

## Phase S0 — Human-led terminal checklist (one command, one result, then next)

| Order | Human action/check (not executed) | Evidence needed before proceeding | Reason |
|---|---|---|---|
| 0 | In Antigravity, open terminal, confirm **PowerShell** vs Bash and that actual path is `D:\Projects\PlacementOS-2`; list `D:\Projects` before creating anything | Actual terminal type, current path and target collision status | Prevent damage to unrelated work |
| 1 | Verify Windows/Antigravity version and agent permissions; select Request Review / workspace restriction, not Turbo/Always Proceed; no V1 workspace attached | Screenshot or settings description | Agent cannot roam to older app or private folders |
| 2 | Check `git --version`, `node --version`, `npm --version`, `corepack --version` if available; **report outputs** | Actual installed versions/Windows shell, no guess | Determine safe supported runtime and package manager |
| 3 | Check Node compatibility with current Vite and selected `skills` CLI docs; propose one supported LTS if needed | Explicit version choice, trusted installer link, no forced WSL | Avoid mismatch and Windows setup failures |
| 4 | Check Git user identity and GitHub CLI (`gh --version`, `gh auth status` if installed); do not print credentials | Auth status only, not token; user approves private repo action | Prepare source control without leaking secrets |
| 5 | Create **new** empty directory `D:\Projects\PlacementOS-2` only after confirming it does not already contain unrelated files; navigate there | `pwd`, directory listing | Greenfield isolation |
| 6 | Initialize Git, choose private repository name `PlacementOS-2` (subject to availability) and base branch strategy; configure `.gitignore`; do not link to old `OS` remote | `git status`, safe `git remote -v`, `.gitignore` | Separate history and prevent accidental push |
| 7 | Add governance files before agent code: brief `AGENTS.md`, README, `docs/PROJECT_STATUS.md`, decision/requirements pointers, workspace-only skills templates | Content review and `git status` | Make agent follow current plan not old cumulative masters |
| 8 | After approvals, scaffold minimal candidate React/TS/Vite project with checked engine/package-manager versions; **no bundler choice changes without ADR** | package.json and lockfile, test build/dev output | Reproducible baseline |
| 9 | Introduce ESLint, TS strict, formatter, Vitest/Testing Library, Playwright (browser install only with permission) and tests; review license and supply chain | Version-locked deps; lint/typecheck/test/build commands and actual exit codes | Quality before feature flood |
| 10 | Design tokens, content schema fixture, storage adapter interface, route skeleton, author QA scripts — only in approved scoped tasks | Diff, tests, screenshots | Begin simultaneous integrated systems/curriculum work |
| 11 | Configure new private GitHub repo and separate CI after showing exact remote and staged diff; user authorizes first commit/push | private remote, no secrets/old files, CI output | Protect work and support milestones |
| 12 | Preview/static hosting **much later**, only after plan's licensing, cost, privacy and rollback gate | Separate project/URL with user approval | No production side effects |

**Illustrative inspection commands for later** (read-only; use actual Powershell session, never run blindly):

```powershell
Get-Location
Test-Path 'D:\Projects\PlacementOS-2'
Get-ChildItem 'D:\Projects' -Force | Select-Object Name,Mode
$PSVersionTable.PSVersion.ToString()
git --version
node --version
npm --version
corepack --version
gh --version
```

If a tool is missing, the setup session will first check the official vendor source, Windows permissions and version, then request approval for installation. We will not disable Windows security features or use WSL as a prerequisite just to satisfy a tutorial. No `Invoke-WebRequest ... | iex`, `curl | bash`, `npm install -g` or unknown remote shell script without transparent provenance and approval.

**Vite official:** https://vite.dev/guide/ — at the research check, supports Node `20.19+` or `22.12+` (individual templates can require higher versions). **skills CLI npm** at the check advertises Node `22.20+`; thus a compatible current Node 22 LTS or newer supported release will likely be necessary before skills.sh, to confirm at the real preflight. Never assume local installed version or Node LTS status without checking. Skills are optional, not needed to scaffold a working project.

## Skills policy: project-owned first; third-party by case

### Proposed *internal* Antigravity skills to create as reviewed Markdown, not run unknown scripts

1. `requirements-trace` — whenever an agent designs a feature, link user decision + V/P/G ID and quote status/evidence.
2. `lesson-author-qa` — write a *full* non-AI, first-party lesson; author/source/rubric/license/assistance/evidence checks, no premature publish.
3. `curriculum-graph-validator` — typed `ANY`/dependency rules, detect orphan ID/cycles and inspect affected goals.
4. `accessibility-design-review` — keyboard/mobile/contrast/focus, design tokens and learner flows.
5. `local-data-safety` — backups, schema changes, reset, import, stale tabs, rollback and provenance constraints.
6. `test-evidence-report` — exact commands/version/output, reproducible cases, never guess a pass.
7. `founder-explain-back` — after each verified milestone, explain feature, file calls/state, defects/tradeoffs and ask a short knowledge check.

These are focused procedures under `.agents/skills/<name>/SKILL.md` with YAML frontmatter. `AGENTS.md` holds always-on security and scope rules. Research vault files must not become untrusted instructions. Official locations: https://antigravity.google/docs/skills and https://antigravity.google/docs/rules/ .

### skills.sh external candidate protocol — no automatic install

- Browse https://www.skills.sh/ and https://www.skills.sh/docs/cli; identify owner, exact repository, commit/version, the **single** skill needed, its license and supported Antigravity target.
- Check exact `SKILL.md`, references, executable scripts, postinstall hooks and dependencies. No secret upload, eval, remote file modification or invisible network requirement.
- Run a license/security review, compare what it teaches with project-owned workflows, and **reject duplicates or incompatible instructions**. Inspect published/source history and prefer upstream official docs.
- The example `vercel-labs/agent-skills` collection may contain useful web-design/React best-practice guidance, but *do not install the entire collection merely because skills.sh lists it*. Only install an audited specific skill to the **workspace** and record version/commit; no `-g` global install by default. The official CLI supports `npx skills add <owner/repo>` and discovery; exact Antigravity agent selector/options must be confirmed with `--help` before using.
- Disable telemetry where desired using documented `DISABLE_TELEMETRY=1` **after inspecting current CLI version**. Record chosen settings and update policy; skill updates must be reviewed like code changes.
- No third-party skill is required at M1. A project skill file is an instruction, **not a trusted security sandbox**.

## First Antigravity instruction only after manual setup

The agent receives a short bounded request to review `AGENTS.md`, the current master, the task/acceptance contract, and the current tree; it must propose its intended file changes, tests and risks **before editing**. Every real implementation command is then manually approved based on scope. Do not paste the huge 427-outcome inventory or every old master into its context; link a relevant slice.

**No step has been performed and no installation permissions are implicitly granted by this runbook.**
