import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM034_L02: LessonDefinition = {
  metadata: {
    id: 'CM-034-L02',
    moduleId: 'CM-034',
    moduleTitle: 'Version-control basics',
    competencyId: 'ENG-01',
    competencyTitle: 'Create a local commit and inspect history',
    title: 'Creating Atomic Git Commits and Inspecting Project History',
    family: 'Engineering',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-034-L01',
        title: 'Understand repositories, working trees, and staging',
        status: 'satisfied',
        detail: 'The three states of Git: working directory, staging area, repository.',
      },
      {
        id: 'CM-002-L02',
        title: 'Run terminal commands and navigate directories',
        status: 'satisfied',
        detail: 'Executing CLI tools in terminal shells.',
      },
    ],
    learningObjectives: [
      'Deconstruct a Git commit object into its constituent elements: snapshot tree, parent commit hash, author metadata, and message.',
      'Construct atomic commits using selective staging with `git add` to group related changes logically.',
      'Formulate clear, professional commit messages following conventional imperative standards.',
      'Inspect repository commit history using `git log`, `git log --oneline --graph`, and inspect changes with `git show` and `git diff --staged`.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm034l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-034-L02',
      sourceDocumentRef: 'docs/planning/M4_242_CORE_THREE_COMMIT_PLAN.csv',
      authoringMethod: 'structured_manual',
      license: 'CC-BY-4.0 (Original Educational Material)',
      rightsAttribution: 'PlacementOS Curriculum Working Group',
    },
    lastReviewed: '2026-11-04',
    author: 'PlacementOS Curriculum Working Group',
    license: 'CC-BY-4.0 (Original Educational Material)',
    references: [
      {
        title: 'Pro Git Book (Chacon & Straub, Chapter 2: Git Basics - Recording Changes to the Repository)',
        url: 'https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository',
        note: 'Complete guide on staging, viewing status, committing, and viewing history.',
      },
      {
        title: 'Conventional Commits Specification v1.0.0',
        url: 'https://www.conventionalcommits.org/en/v1.0.0/',
        note: 'Standard industry convention for structured commit messages (feat, fix, docs, chore).',
      },
    ],
  },

  epigraph: {
    quote: 'A commit is not a chore to be completed at the end of the day; it is a permanent checkpoint in time. Make each commit a single logical step, and your history will read like a clear narrative.',
    citation: 'Pro Git Architecture Principles',
  },

  why: {
    context:
      'Beginner developers often make changes to 20 different files across 6 unrelated features, type `git add .`, and commit with the message `"updates"`. Weeks later, when a bug appears or a feature needs to be rolled back, nobody can tell which change broke the build, and rolling back undoes weeks of good work.',
    importance:
      'Professional engineering teams rely on atomic commits and structured git histories to perform code reviews, automate semantic releases, bisect bugs, and maintain stable deployments.',
    successCriteria: [
      'Stage specific files selectively rather than blindly staging everything.',
      'Compose commit messages in the imperative mood explaining *why* the change occurred.',
      'Use `git log --oneline` and `git show <sha>` to inspect historical changes and diffs.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Navigating directories in a terminal (`cd`, `ls` / `dir`).',
      'The three zones of Git from CM-034-L01.',
    ],
    reassurance:
      'Committing in Git is entirely local. It does not touch GitHub or the internet. You have full freedom to inspect and shape your local history safely.',
  },

  sections: [
    {
      id: 'sec-anatomy-commit',
      title: 'The Anatomy of a Git Commit Object',
      lead:
        'A Git commit is not a list of file differences; it is a complete cryptographic snapshot of your project directory.',
      paragraphs: [
        'Under the hood in the `.git/objects` directory, Git stores content as immutable objects identified by a 40-character SHA-1 (or SHA-256) hexadecimal hash.',
        'A **Commit Object** is a small text record containing:\n1. **Tree**: A pointer to the root directory snapshot listing all files (blobs) and subdirectories (trees) at that moment.\n2. **Parent**: The SHA hash of the previous commit (or commits, if a merge). This forms the historical chain.\n3. **Author & Committer**: Name, email, and timestamp of who created and committed the snapshot.\n4. **Commit Message**: A human-readable description of why the changes were made.',
      ],
      codeBlocks: [
        {
          language: 'text',
          caption: 'Raw internal representation of a Git commit object (git cat-file -p HEAD)',
          code: `tree 7a94f09d8e5c1b2a4e8d2e3f5a1c9b8e7d6f5a4b
parent b605241a8c9e0d1f2e3a4b5c6d7e8f9a0b1c2d3e
author Jane Developer <jane@example.com> 1793729341 +0530
committer Jane Developer <jane@example.com> 1793729341 +0530

feat: add safe input conversion for shopping cart totals`,
        },
      ],
    },
    {
      id: 'sec-atomic-staging',
      title: 'Atomic Commits and Selective Staging with git add',
      lead:
        'An atomic commit encapsulates a single logical unit of work that can be applied or reverted independently.',
      paragraphs: [
        'An **atomic commit** adheres to two rules:\n1. It does one thing well (e.g., fixes one bug, implements one endpoint, refactors one component). It does not mix bug fixes with styling tweaks or unrelated dependencies.\n2. The project builds cleanly and all tests pass at that commit. Never commit broken, half-finished code to history.',
        'The staging area (`git add`) is your curation canvas. If you modified five files, but only two belong to the bug fix, stage only those two files: `git add src/utils.ts src/utils.test.ts`. Inspect the staged changes using `git diff --staged` before running `git commit`.',
      ],
      callout: {
        type: 'tip',
        title: 'Checking Staged vs Unstaged Diffs',
        content:
          '`git diff` shows modifications in your working directory that are NOT yet staged. `git diff --staged` (or `git diff --cached`) shows the exact changes that WILL be included in your next commit. Always run `git diff --staged` right before committing.',
      },
    },
    {
      id: 'sec-commit-messages',
      title: 'Crafting Professional Commit Messages',
      lead:
        'Commit messages are the documentation of your codebase over time.',
      paragraphs: [
        'Industry standard commit format (Conventional Commits):\n- **Subject Line**: A short summary of 50 characters or less, written in the **imperative mood** (e.g., "Add user authentication check", NOT "Added" or "Adds"). A rule of thumb: complete the sentence: *"If applied, this commit will..."*.\n- **Prefix Convention**: Use standard prefixes: `feat:` (new feature), `fix:` (bug fix), `docs:` (documentation), `test:` (adding tests), `refactor:` (code change that neither fixes a bug nor adds a feature).\n- **Body**: If context is needed, separate the subject from the body with a blank line. Explain *why* the change was necessary and what alternatives were considered.',
      ],
    },
    {
      id: 'sec-inspecting-history',
      title: 'Navigating History with git log and git show',
      lead:
        'Git provides powerful commands to audit what changed, who changed it, and when.',
      paragraphs: [
        '1. **`git log`**: Displays full historical commit records in reverse chronological order.\n2. **`git log --oneline`**: Compresses each commit into its short 7-character SHA and subject line—ideal for scanning progress.\n3. **`git log --graph --oneline --decorate --all`**: Renders an ASCII tree visualizer showing branch divergences, merges, and head pointers.\n4. **`git show <sha>`**: Displays the full metadata and unified diff for a specific historical commit.\n5. **`git log -p <file>`**: Traces the entire historical diff sequence of an individual file through time.',
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm034-l02',
    title: 'Staging and Committing a Bug Fix Selectively While Preserving Work-in-Progress',
    context:
      'A developer is working on a new feature in `profile.tsx`, but discovers an urgent bug in `auth.ts`. They fix the bug in `auth.ts` and add a test in `auth.test.ts`.',
    scenario:
      'Create an atomic commit containing only the bug fix without accidentally committing the unfinished work in `profile.tsx`.',
    steps: [
      {
        stepNumber: 1,
        title: 'Check working directory status',
        action: 'Run git status to inspect modified files.',
        explanation: '`git status` reports 3 modified files: `auth.ts`, `auth.test.ts`, and `profile.tsx`.',
        codeOrStructure: `$ git status\nChanges not staged for commit:\n  modified:   src/auth.ts\n  modified:   src/auth.test.ts\n  modified:   src/profile.tsx`,
        expectedOutcome: 'Working directory state identified.',
      },
      {
        stepNumber: 2,
        title: 'Selectively stage only the bug fix files',
        action: 'Run git add on auth.ts and auth.test.ts, ignoring profile.tsx.',
        explanation: 'Selective staging separates independent changes into atomic units.',
        codeOrStructure: `$ git add src/auth.ts src/auth.test.ts`,
        expectedOutcome: 'auth.ts and auth.test.ts are staged; profile.tsx remains unstaged.',
      },
      {
        stepNumber: 3,
        title: 'Verify the staged diff',
        action: 'Execute git diff --staged to verify the commit payload.',
        explanation:
          'Confirm that only the auth changes appear in the diff, and no profile code leaked into staging.',
        codeOrStructure: `$ git diff --staged`,
        expectedOutcome: 'Unified diff displays only the auth bug fix.',
      },
      {
        stepNumber: 4,
        title: 'Commit with a conventional imperative message',
        action: 'Execute git commit with a clear subject.',
        explanation: 'Writing an imperative message documents the rationale for future engineers.',
        codeOrStructure: `$ git commit -m "fix(auth): prevent null token crash during session refresh"`,
        expectedOutcome: 'New commit created; working directory still cleanly contains unstaged profile.tsx.',
      },
      {
        stepNumber: 5,
        title: 'Verify history with git log --oneline',
        action: 'Run git log -n 2 --oneline.',
        explanation:
          'Check that HEAD points to the new commit SHA with the parent linked to the previous baseline.',
        codeOrStructure: `$ git log -n 2 --oneline\na1b2c3d fix(auth): prevent null token crash during session refresh\nb605241 feat: complete Milestone 3 local progress`,
        expectedOutcome: 'Clean linear history verified.',
      },
    ],
    takeaway:
      'Selective staging (`git add <file>`) allows you to decouple distinct tasks and craft clean, atomic commits even when multiple files in your working directory are in progress.',
  },

  misconceptions: [
    {
      id: 'misc-cm034-l02-1',
      misconception: 'Running git add . before every commit is standard practice.',
      reality:
        'Blinded git add . frequently stages accidental test files, debug logs, secrets, and unrelated unfinished edits. Always stage files intentionally by path or inspect git status first.',
      whyItMatters:
        'Committing credentials or half-finished code breaks main branches and compromises security.',
    },
    {
      id: 'misc-cm034-l02-2',
      misconception: 'Commits are automatically uploaded to GitHub when you run git commit.',
      reality:
        'git commit is 100% local. It writes to your local .git database. The remote repository knows nothing about your commit until an explicit git push command is executed.',
      whyItMatters:
        'Knowing commits are local allows developers to commit frequently without fear of breaking team repositories.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm034-l02',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: git diff vs git diff --staged',
    prompt:
      'You edit `config.ts` and stage it with `git add config.ts`. Then you open `server.ts` and make edits, but you do NOT stage it.\n\nWhich command displays the changes in `config.ts`, and which displays the changes in `server.ts`?',
    options: [
      {
        id: 'opt-a',
        text: '`git diff --staged` shows `config.ts`; `git diff` shows `server.ts`.',
        isCorrect: true,
        explanation:
          'Correct! git diff --staged (or --cached) inspects changes that are staged for the next commit (config.ts). git diff without flags inspects unstaged modifications in your working directory (server.ts).',
      },
      {
        id: 'opt-b',
        text: '`git diff` shows `config.ts`; `git diff --staged` shows `server.ts`.',
        isCorrect: false,
        explanation:
          'Incorrect. Once a file is added to staging, plain git diff ignores it and reports no changes for that file.',
      },
      {
        id: 'opt-c',
        text: 'Both commands show changes across all files combined.',
        isCorrect: false,
        explanation:
          'Incorrect. Git strictly isolates staged changes from unstaged working tree changes.',
      },
      {
        id: 'opt-d',
        text: '`git log` shows `config.ts`; `git status` shows `server.ts`.',
        isCorrect: false,
        explanation:
          'Incorrect. git log only shows committed historical snapshots, not staged changes.',
      },
    ],
    hint: 'Which flag instructs git diff to look at the index/staging area instead of the working tree?',
    evidenceNote:
      'Verifies the learner distinguishes staged vs unstaged inspection commands in Git.',
    version: '1.0.0',
    answerKeyRevision: 'cm034-l02-chk-v1',
  },

  independentPractice: {
    id: 'prac-cm034-l02',
    title: 'Independent Practice: Structuring Conventional Atomic Commits',
    scenario:
      'You modified three files in a repository:\n1. `src/math.ts`: Fixed an off-by-one bug in the fibonacci algorithm.\n2. `src/math.test.ts`: Added unit tests verifying the fix.\n3. `README.md`: Added personal notes about an upcoming conference.',
    prompt:
      'Which sequence of commands creates a clean, atomic bug-fix commit adhering to industry standards while keeping personal notes out of the repository history?',
    options: [
      {
        id: 'opt-prac-a',
        text: '`git add src/math.ts src/math.test.ts`\n`git commit -m "fix(math): resolve off-by-one boundary in fibonacci calculation"`',
        isCorrect: true,
        explanation:
          'Correct! Stages only the code fix and its corresponding test suite. Uses conventional commit prefix fix(math): and imperative mood describing the solution, leaving README.md untouched in the working directory.',
      },
      {
        id: 'opt-prac-b',
        text: '`git add .`\n`git commit -m "fixed bugs and updated readme"`',
        isCorrect: false,
        explanation:
          'Incorrect. Pollutes the commit with unrelated personal notes in README.md and uses past tense non-atomic description.',
      },
      {
        id: 'opt-prac-c',
        text: '`git commit -a -m "fix: math"`',
        isCorrect: false,
        explanation:
          'Incorrect. git commit -a automatically stages all modified files, including README.md, violating atomicity.',
      },
      {
        id: 'opt-prac-d',
        text: '`git add README.md`\n`git commit -m "WIP"`',
        isCorrect: false,
        explanation:
          'Incorrect. Commits the personal notes instead of the bug fix and uses an uninformative "WIP" message.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Selectively stages only the source code change and its matching test file.',
        'Leaves unrelated modifications (README.md) unstaged.',
        'Formulates a conventional commit message with clear scope and imperative description.',
      ],
      evidenceMethod: 'git_workflow_audit',
      targetDepth: 'Applied atomic staging and conventional commit message authoring',
    },
    evidenceNote:
      'Assesses independent formulation of atomic Git staging workflows.',
    version: '1.0.0',
    rubricRevision: 'cm034-l02-prac-v1',
  },

  recap: {
    summaryPoints: [
      'A Git commit is an immutable cryptographic snapshot containing a tree pointer, parent hash, author metadata, and message.',
      'An atomic commit encapsulates a single logical change where all tests pass and no unrelated edits are mixed in.',
      'Use git add selectively to curate your staging area. Inspect staged changes with git diff --staged before committing.',
      'Write commit messages in the imperative mood (e.g., "Add feature", "Fix bug") following conventional commit standards.',
    ],
    deliberatePracticePrompt:
      'In a test git repository, create a file, stage it with git add, make a second edit without staging it, and run both git diff and git diff --staged. Observe the difference.',
    nextSuggestedOutcome: {
      id: 'CM-034-L03',
      title: 'Undo a safe local change without erasing unrelated work',
      status: 'published',
    },
  },
}
