import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM034_L01: LessonDefinition = {
  metadata: {
    id: 'CM-034-L01',
    moduleId: 'CM-034',
    moduleTitle: 'Version-control basics',
    competencyId: 'TOOL-01',
    competencyTitle: 'Inspect Git status and changes before committing',
    title: 'Inspecting Git Status and Differences Before Committing',
    family: 'Engineering',
    level: 'Absolute Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-002-L02',
        title: 'Navigate a folder using an authorized terminal',
        status: 'satisfied',
        detail: 'Terminal navigation proficiency and executing shell commands.',
      },
    ],
    learningObjectives: [
      'Describe the three distinct Git areas: Working Directory, Staging Area (Index), and Repository (HEAD).',
      'Interpret `git status` output to identify untracked, modified, and staged files.',
      'Use `git diff` to inspect unstaged changes and `git diff --staged` to review changes queued for commit.',
      'Read and parse unified diff notation including hunk headers (`@@`), additions (`+`), and deletions (`-`).',
      'Prevent catastrophic commits of private secrets (`.env`, API tokens) or build artifacts (`node_modules`) through disciplined pre-commit inspection.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm034l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-034-L01',
      sourceDocumentRef: 'docs/research-baseline/02_SPECIFICATIONS/data/CURRICULUM_427_LEAF_OUTLINES.csv',
      authoringMethod: 'structured_manual',
      license: 'CC-BY-4.0 (Original Educational Material)',
      rightsAttribution: 'PlacementOS Curriculum Working Group',
    },
    lastReviewed: '2026-11-03',
    author: 'PlacementOS Curriculum Working Group',
    license: 'CC-BY-4.0 (Original Educational Material)',
    references: [
      {
        title: 'Pro Git Book: Git Basics - Recording Changes to the Repository (Chacon & Straub)',
        url: 'https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository',
        note: 'Authoritative guide on checking status, tracking new files, staging modified files, and viewing diffs.',
      },
      {
        title: 'Git Documentation: git-status and git-diff man pages',
        url: 'https://git-scm.com/docs/git-status',
        note: 'Official manual reference for porcelain status output and diff flags.',
      },
    ],
  },

  epigraph: {
    quote: 'A commit is a permanent historical record. Never seal an envelope without looking inside.',
    citation: 'Software Engineering Best Practices',
  },

  why: {
    context:
      'Git is the global standard for tracking software history and collaborating across teams. However, beginners often fall into the trap of running `git add .` and `git commit` blindly, accidentally committing sensitive passwords, broken code, or thousands of temporary files.',
    importance:
      'Inspecting your changes with `git status` and `git diff` before staging and committing is the single most effective habit separating professional software engineers from careless novices. It prevents security breaches and maintains a clean, bisectable history.',
    successCriteria: [
      'Explain the difference between untracked, modified, and staged files.',
      'Use `git diff` to view unstaged line changes and `git diff --staged` for staged changes.',
      'Read a unified diff and identify what lines were added, modified, or removed.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic command line navigation in a terminal.',
      'Understanding of file saving and editing.',
    ],
    reassurance:
      'Commands like `git status` and `git diff` are strictly read-only inspection commands. Running them will never alter, overwrite, or delete any of your work.',
  },

  sections: [
    {
      id: 'sec-git-three-areas',
      title: '1. The Three Trees of Git',
      lead: 'Git manages code across three distinct structural areas: the Working Directory, the Staging Area, and the Repository.',
      paragraphs: [
        'To understand Git, you must visualize its three structural areas:\n1. **Working Directory**: The actual files on your hard drive that you see and edit in your code editor.\n2. **Staging Area (Index)**: A middle staging area that holds the specific snapshot of changes you have selected and prepared to go into your next commit.\n3. **Repository (HEAD)**: The database of committed history stored inside the hidden `.git` folder. Commits here are permanent cryptographic checkpoints.',
        'When you edit a file, the change exists only in your Working Directory. Running `git add <file>` copies that change into the Staging Area. Running `git commit` creates a permanent snapshot of whatever is in the Staging Area.',
      ],
      keyTerms: [
        {
          term: 'Working Directory',
          definition: 'The active directory on your local filesystem containing the files currently checked out from Git.',
        },
        {
          term: 'Staging Area (Index)',
          definition: 'An intermediate area where Git formats and reviews changes before committing them into history.',
        },
        {
          term: 'HEAD',
          definition: 'A reference pointer in Git indicating the latest commit in your currently checked-out branch.',
        },
      ],
    },
    {
      id: 'sec-git-status-interpretation',
      title: '2. Diagnosing State with `git status`',
      lead: '`git status` reports which files have been modified, staged, or left untracked.',
      paragraphs: [
        'Running `git status` provides a structured report divided into three clear categories:\n- **Changes to be committed** (green): Files that have been staged via `git add` and will be included in the next commit.\n- **Changes not staged for commit** (red): Tracked files that have been modified in the working tree but not yet staged with `git add`.\n- **Untracked files** (red): New files in the working directory that Git has never tracked before.',
        'Always run `git status` before typing `git add` to make sure you know exactly what files you are touching.',
      ],
      keyTerms: [
        {
          term: 'Untracked File',
          definition: 'Any file in the working directory that was not present in the previous commit and has not been added to the staging area.',
        },
        {
          term: 'Modified File',
          definition: 'A tracked file whose contents differ between the working directory and the last commit.',
        },
      ],
    },
    {
      id: 'sec-git-diff-syntax',
      title: '3. Reading `git diff` and Unified Diffs',
      lead: 'While `git status` shows which filenames changed, `git diff` shows the exact line-by-line modifications.',
      paragraphs: [
        'There are two primary diff commands you must use during development:\n- **`git diff`**: Shows changes in your Working Directory that have *not* yet been staged (comparing Working Directory against Staging Index).\n- **`git diff --staged`** (or `git diff --cached`): Shows changes that are staged and about to be committed (comparing Staging Index against HEAD).',
        '**Reading Unified Diff Notation**:\n- `--- a/app.py`: The original version before the edit.\n- `+++ b/app.py`: The new version after the edit.\n- `@@ -12,4 +12,5 @@`: The **hunk header**, showing line numbers and line counts.\n- Lines starting with `-` (often colored red) were deleted.\n- Lines starting with `+` (often colored green) were added.\n- Lines with no prefix are unchanged context lines provided to orient the reader.',
      ],
      keyTerms: [
        {
          term: 'Unified Diff',
          definition: 'A standardized format for showing differences between two versions of text files using addition (+) and deletion (-) markers.',
        },
        {
          term: 'Hunk Header (`@@ ... @@`)',
          definition: 'A line in a unified diff indicating the starting line number and count of lines modified in both files.',
        },
      ],
      callout: {
        type: 'warning',
        title: 'The "Never Blindly Add" Rule',
        content:
          'Never run `git add .` or `git commit -a` without running `git status` first. If you accidentally created a `.env` file containing database passwords or AWS secret keys, `git add .` will stage that secret. Once pushed to GitHub, that secret is permanently compromised even if you delete it in a later commit.',
        limitation:
          'Using a properly configured `.gitignore` file helps prevent accidental staging of sensitive files, but vigilant use of `git status` and `git diff` remains your primary line of defense.',
      },
    },
  ],

  diagram: {
    id: 'dia-cm034l01-trees',
    title: 'The Three Areas of Git and Inspection Commands',
    type: 'ascii-flow',
    content: `
+--------------------+         +--------------------+         +--------------------+
| WORKING DIRECTORY  |         |    STAGING AREA    |         |     REPOSITORY     |
| (Files on disk)    |         |      (Index)       |         |       (HEAD)       |
+--------------------+         +--------------------+         +--------------------+
          |                              |                              |
          |-------- git add ------------>|                              |
          |                              |-------- git commit --------->|
          |                              |                              |
          |<======= git diff ===========>|                              |
          | (Unstaged modifications)     |                              |
          |                              |<==== git diff --staged =====>|
          |                              | (Changes queued for commit)  |
          +------------------------------+------------------------------+
`,
    caption: 'Figure: How `git diff` and `git diff --staged` inspect transitions across Git trees.',
  },

  workedExample: {
    id: 'ex-cm034l01-staging-workflow',
    title: 'Worked Example: Disciplined Pre-Commit Inspection Flow',
    context: 'A developer edits a configuration file and adds a new documentation note.',
    scenario: 'Inspect unstaged changes, stage only intended files, verify staged diff, and commit cleanly.',
    steps: [
      {
        stepNumber: 1,
        title: 'Check Working Directory Status',
        action: 'Run `git status`.',
        explanation: 'Shows `modified: src/config.ts` and `untracked: notes.tmp`.',
        codeOrStructure: '$ git status',
        expectedOutcome: 'Identifies intended modification and untracked scratch file.',
      },
      {
        stepNumber: 2,
        title: 'Inspect Exact Line Changes',
        action: 'Run `git diff` before staging anything.',
        explanation: 'Shows line `- timeoutMs: 5000` and `+ timeoutMs: 10000`.',
        codeOrStructure: '$ git diff',
        expectedOutcome: 'Verified line edits match architectural requirement.',
      },
      {
        stepNumber: 3,
        title: 'Stage Target File Explicitly',
        action: 'Run `git add src/config.ts` (avoiding blind `git add .`).',
        explanation: 'Staging area now holds the config update; scratch note is untouched.',
        codeOrStructure: '$ git add src/config.ts',
        expectedOutcome: 'Changes to be committed: src/config.ts.',
      },
      {
        stepNumber: 4,
        title: 'Verify Staged Commit Payload',
        action: 'Run `git diff --staged`.',
        explanation: 'Confirms exactly what will be encapsulated in the permanent commit snapshot.',
        codeOrStructure: '$ git diff --staged',
        expectedOutcome: 'Clean staged diff verified; safe to run `git commit`.',
      },
    ],
    takeaway: 'Always verify status and diff before staging, and verify staged changes before committing.',
  },

  misconceptions: [
    {
      id: 'misc-cm034l01-1',
      misconception: 'Running `git add .` is always safe if you have a .gitignore file.',
      reality: 'New temporary files, tokens, or local test dumps often lack ignore rules. Blindly staging everything frequently leads to leaked credentials.',
      whyItMatters: 'Once sensitive credentials are committed and pushed, they remain in Git history even if deleted in a later commit.',
    },
    {
      id: 'misc-cm034l01-2',
      misconception: '`git diff` shows all changes in your repository.',
      reality: '`git diff` only shows unstaged changes in the working tree. Once you run `git add`, `git diff` shows nothing! You must run `git diff --staged` to see staged changes.',
      whyItMatters: 'Confusing unstaged diff with staged diff causes engineers to commit blind changes.',
    },
    {
      id: 'misc-cm034l01-3',
      misconception: '`git status` and `git diff` alter files on disk.',
      reality: 'Both commands are strictly read-only diagnostics that never modify or delete files.',
      whyItMatters: 'You can run status and diff fearlessly at any time during development.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm034-l01',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-03',
    title: 'Guided Understanding Check: Staged Diff Inspection',
    prompt:
      'You just staged a file using `git add src/index.ts`. Which command should you run to inspect the exact line changes that are staged and will be included in the next commit?',
    options: [
      {
        id: 'opt-a',
        text: '`git diff`',
        isCorrect: false,
        explanation: 'Incorrect: `git diff` shows unstaged modifications in the working directory, not staged changes.',
      },
      {
        id: 'opt-b',
        text: '`git diff --staged` (or `git diff --cached`)',
        isCorrect: true,
        explanation: 'Correct! The `--staged` (or `--cached`) flag instructs Git to compare the staging index against the last commit (HEAD).',
      },
      {
        id: 'opt-c',
        text: '`git log`',
        isCorrect: false,
        explanation: 'Incorrect: `git log` displays previous historical commits, not currently staged uncommitted changes.',
      },
      {
        id: 'opt-d',
        text: '`git push`',
        isCorrect: false,
        explanation: 'Incorrect: `git push` sends committed history to a remote repository; it does not display diffs.',
      },
    ],
    hint: 'Look for the diff flag specifically named after the staging area.',
    evidenceNote:
      'Educational Check: Formative self-check evaluated in memory for immediate feedback. Does not award persistent mastery credit or modify stored evidence.',
  },



  independentPractice: {
    id: 'prac-cm034l01-1',
    rubricRevision: '2026-11-03',
    title: 'Independent Practice: Reading a Unified Diff Patch',
    scenario:
      'A software engineer runs `git diff` and reviews the following output snippet:\n\n```diff\n--- a/src/config.ts\n+++ b/src/config.ts\n@@ -5,3 +5,3 @@\n export const SETTINGS = {\n-  timeoutMs: 5000,\n+  timeoutMs: 10000,\n   retryCount: 3,\n```\n\nAnalyze the diff. What specific change was made to `src/config.ts`?',
    codeSnippet: '--- a/src/config.ts\n+++ b/src/config.ts\n@@ -5,3 +5,3 @@\n export const SETTINGS = {\n-  timeoutMs: 5000,\n+  timeoutMs: 10000,\n   retryCount: 3,',
    prompt:
      'Identify the exact line modification described by this unified diff.',
    options: [
      {
        id: 'p-opt-a',
        text: 'The `timeoutMs` property was changed from `5000` to `10000`; `retryCount` remains unchanged at `3`.',
        isCorrect: true,
        explanation:
          'Correct! The line `- timeoutMs: 5000` was removed, and `+ timeoutMs: 10000` was added in its place. `retryCount: 3` has no leading sign and represents unchanged context.',
      },
      {
        id: 'p-opt-b',
        text: 'Both `timeoutMs` and `retryCount` were deleted.',
        isCorrect: false,
        explanation:
          'Incorrect: `retryCount: 3` has no minus sign, so it was not deleted.',
      },
      {
        id: 'p-opt-c',
        text: 'The file `src/config.ts` was deleted from the repository.',
        isCorrect: false,
        explanation:
          'Incorrect: This is a single property modification within the file, not a file deletion.',
      },
      {
        id: 'p-opt-d',
        text: 'The timeout was reduced by 5000 milliseconds.',
        isCorrect: false,
        explanation:
          'Incorrect: The value increased from 5000 to 10000.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Interprets `-` prefix as line removal and `+` prefix as line addition.',
        'Identifies lines without prefixes as unchanged contextual code.',
        'Verifies numerical values before and after edit: 5000 replaced with 10000.',
      ],
      evidenceMethod: 'Unfamiliar worked response with conceptual justification rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Educational Practice: Evaluated in memory for learner self-reflection. Verified independent evidence is recorded through persistent local events in later milestones.',
  },

  recap: {
    summaryPoints: [
      'Git manages files across the Working Directory, Staging Area (Index), and Repository (HEAD).',
      '`git status` categorizes files as untracked, modified, or staged.',
      '`git diff` checks unstaged changes; `git diff --staged` checks changes queued for the next commit.',
      'In a unified diff, `-` indicates deleted lines and `+` indicates added lines.',
      'Never run `git add .` or commit blindly without inspecting status to prevent secret leaks.',
    ],
    deliberatePracticePrompt:
      'In any local Git test repository, edit one line in a file. Run `git status`, then `git diff`, then stage the file and run `git diff --staged` to see how the inspection view transitions.',
    nextSuggestedOutcome: {
      id: 'CM-039-L01',
      title: 'Represent numbers and text as bits and bytes',
      status: 'Published Lesson',
    },
  },
}
