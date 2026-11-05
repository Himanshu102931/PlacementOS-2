import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM034_L03: LessonDefinition = {
  metadata: {
    id: 'CM-034-L03',
    moduleId: 'CM-034',
    moduleTitle: 'Version-control basics',
    competencyId: 'ENG-01',
    competencyTitle: 'Undo a safe local change without erasing unrelated work',
    title: 'Undoing Changes in Git Safely: Restoring, Unstaging, and Reverting',
    family: 'Engineering',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-034-L01',
        title: 'Understand repositories, working trees, and staging',
        status: 'satisfied',
        detail: 'The three states of Git.',
      },
      {
        id: 'CM-034-L02',
        title: 'Create a local commit and inspect history',
        status: 'satisfied',
        detail: 'Atomic commits, git log, and inspection commands.',
      },
    ],
    learningObjectives: [
      'Differentiate non-destructive undo commands (`git restore`, `git restore --staged`, `git revert`) from catastrophic destructive commands (`git reset --hard`).',
      'Discard uncommitted modifications in an isolated file using `git restore <file>` without touching other active edits.',
      'Unstage files from the index using `git restore --staged <file>`, preserving all working tree code intact.',
      'Reverse a historical commit safely in shared environments using `git revert <sha>` by generating a forward-moving inverse commit.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm034l03-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-034-L03',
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
        title: 'Git Documentation: git-restore (Introduced in Git 2.23)',
        url: 'https://git-scm.com/docs/git-restore',
        note: 'Official documentation on the modern dedicated restore command.',
      },
      {
        title: 'Git Documentation: git-revert (Revert some existing commits)',
        url: 'https://git-scm.com/docs/git-revert',
        note: 'Standard reference on safe public history rollback without rewriting history.',
      },
    ],
  },

  epigraph: {
    quote: 'The cardinal rule of version control: Never use a sledgehammer to adjust a picture frame. The command git reset --hard wipes out unstaged work forever. Learn the precision scalpel of git restore.',
    citation: 'Engineering Safety Principles',
  },

  why: {
    context:
      'Every developer makes mistakes: typing unintended edits, accidentally staging a sensitive file, or realizing a recent commit introduced a regression. In panic, developers search forums and blindly paste `git reset --hard HEAD` or `git clean -fdx`, permanently destroying days of uncommitted work across their entire workspace.',
    importance:
      'Mastering safe, scoped undo operations ensures you can recover from any mistake calmly without ever risking data loss.',
    successCriteria: [
      'Unstage a file without losing its working directory edits.',
      'Discard modifications to a single file while leaving all other modified files untouched.',
      'Explain why `git revert` is safe for shared branches while `git reset` is dangerous.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'The three zones of Git: working directory, staging area, repository (CM-034-L01).',
      'Creating commits and checking git status (CM-034-L02).',
    ],
    reassurance:
      'As long as you avoid `git reset --hard` and `git clean -f`, Git will almost never delete your committed work. Everything can be recovered.',
  },

  sections: [
    {
      id: 'sec-undo-hierarchy',
      title: 'The Safe Undo Matrix: What Do You Want to Undo?',
      lead:
        'To choose the correct command, first identify where your mistake currently resides: in the working directory, in the staging area, or in the committed history.',
      paragraphs: [
        'Git 2.23 split the historically overloaded `git checkout` command into two clear, purpose-built tools: `git switch` (for branches) and **`git restore`** (for files).',
        '1. **Mistake in the Working Tree (Unstaged)**: You made experimental edits to `index.html` that you want to throw away, restoring the version from the last commit. Command: `git restore index.html`.\n2. **Mistake in the Staging Area (Staged)**: You ran `git add secret.env` by accident. You want to unstage it so it does not get committed, but keep your file content intact on disk. Command: `git restore --staged secret.env`.\n3. **Mistake in History (Committed)**: You committed bad code yesterday (commit `c4d5e6f`). You want to roll it back safely without rewriting history. Command: `git revert c4d5e6f`.',
      ],
      tables: [
        {
          id: 'tbl-undo-commands',
          caption: 'Safe Undo Operations Across the Three Git Zones',
          headers: ['Target Zone', 'Goal', 'Safe Command', 'Data Loss Risk'],
          rows: [
            ['Working Tree', 'Discard uncommitted edits in one file', 'git restore <file>', 'High for that file (edits erased); Zero for all other files'],
            ['Staging Area', 'Remove file from staging; keep disk edits', 'git restore --staged <file>', 'ZERO: Edits remain safe in working tree'],
            ['Staging Area', 'Unstage all staged files safely', 'git restore --staged .', 'ZERO: All edits remain intact in working tree'],
            ['Committed History', 'Undo an old commit in shared repo', 'git revert <commit-sha>', 'ZERO: Appends a safe inverse commit'],
            ['Latest Commit', 'Fix commit message or add forgotten file', 'git commit --amend', 'Safe for unpushed local commits'],
          ],
        },
      ],
    },
    {
      id: 'sec-unstage-safely',
      title: 'Unstaging Without Losing Work: git restore --staged',
      lead:
        'Staging a file is not a commitment. You can freely step backward from the staging area.',
      paragraphs: [
        'When you run `git add filename`, the file is registered in the Index (staging area). If you change your mind, `git restore --staged filename` copies the file entry from HEAD back into the staging index.',
        'Crucial point: `git restore --staged` does NOT touch your working directory file! Your code remains on disk with all your modifications intact. Running `git status` will show the file has moved from "Changes to be committed" back to "Changes not staged for commit".',
      ],
    },
    {
      id: 'sec-revert-vs-reset',
      title: 'git revert vs git reset: Why History Matters',
      lead:
        '`git reset` rewrites history backward; `git revert` moves history forward.',
      paragraphs: [
        'Suppose commit `B` introduced a bug. If you use `git reset --hard HEAD~1`, Git rewinds the branch pointer back to commit `A`. Commit `B` is severed from the branch history. If other developers had already pulled commit `B`, their git histories now diverge, triggering merge conflicts and chaos.',
        'In contrast, **`git revert B`** inspects the diff introduced by `B`, calculates the exact mathematical inverse (turning added lines into deleted lines and vice versa), and creates a brand-new commit `C: Revert "B"` on top of the branch.',
        'The historical record is preserved truthfully: "We tried B, discovered an issue, and applied revert C." This is 100% collision-free in team environments.',
      ],
      callout: {
        type: 'warning',
        title: 'The Destructive Trap: git reset --hard',
        content:
          'Never run `git reset --hard` when you have uncommitted work in your working directory. Git will permanently overwrite all unstaged files with the last commit snapshot. Because Git never committed those unstaged files, they cannot be recovered from the git object database.',
      },
    },
  ],

  workedExample: {
    id: 'ex-cm034-l03',
    title: 'Recovering From an Accidental git add of Sensitive Credentials',
    context:
      'A developer working on authentication accidentally ran `git add .`, staging `.env` containing a database password alongside `login.tsx`.',
    scenario:
      'Safely remove `.env` from the staging area so it will not be committed, without deleting the local file on disk.',
    steps: [
      {
        stepNumber: 1,
        title: 'Inspect current staging status',
        action: 'Run git status to see staged files.',
        explanation: '`git status` reports `.env` and `login.tsx` under "Changes to be committed".',
        codeOrStructure: `$ git status\nChanges to be committed:\n  modified:   .env\n  modified:   src/login.tsx`,
        expectedOutcome: 'Confirmed sensitive file is staged.',
      },
      {
        stepNumber: 2,
        title: 'Unstage .env non-destructively',
        action: 'Execute git restore --staged .env.',
        explanation:
          'This restores the staging index entry for `.env` from HEAD without modifying the `.env` file on disk.',
        codeOrStructure: `$ git restore --staged .env`,
        expectedOutcome: '.env is removed from staging.',
      },
      {
        stepNumber: 3,
        title: 'Verify status',
        action: 'Check git status again.',
        explanation:
          '`login.tsx` remains staged. `.env` is listed as unstaged. The password in `.env` is safe.',
        codeOrStructure: `$ git status\nChanges to be committed:\n  modified:   src/login.tsx\n\nChanges not staged for commit:\n  modified:   .env`,
        expectedOutcome: 'Staged payload is clean.',
      },
      {
        stepNumber: 4,
        title: 'Safely commit the intended feature',
        action: 'Commit login.tsx cleanly.',
        explanation: 'The resulting commit includes only the intended feature code, completely omitting the unstaged credentials.',
        codeOrStructure: `$ git commit -m "feat(auth): add login form validation"`,
        expectedOutcome: 'Commit created with zero credentials leaked.',
      },
    ],
    takeaway:
      'git restore --staged is completely non-destructive. It alters only the index, preserving working tree edits so you can fix mistakes without stress.',
  },

  misconceptions: [
    {
      id: 'misc-cm034-l03-1',
      misconception: 'Running git restore --staged deletes my file.',
      reality:
        'It only removes the file from the staging area. The file on disk remains completely intact with all your edits.',
      whyItMatters:
        'Fear of losing code leads beginners to avoid staging or commit bad code rather than unstaging it.',
    },
    {
      id: 'misc-cm034-l03-2',
      misconception: 'git revert rewrites or erases the bad commit from history.',
      reality:
        'git revert does not delete or change the bad commit. It creates a new commit that applies the exact opposite changes.',
      whyItMatters:
        'Understanding that revert is a forward commit explains why it is the standard safe approach for public branches.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm034-l03',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Choosing the Right Undo Command',
    prompt:
      'You are editing `app.tsx` and `styles.css`. You realize your recent experimental edits in `styles.css` are broken and you want to discard them completely, restoring `styles.css` to the clean version from the last commit. However, you want to KEEP your changes in `app.tsx` intact.\n\nWhich command achieves this safely?',
    options: [
      {
        id: 'opt-a',
        text: '`git restore styles.css`',
        isCorrect: true,
        explanation:
          'Correct! git restore styles.css discards uncommitted changes to styles.css ONLY, leaving app.tsx completely untouched.',
      },
      {
        id: 'opt-b',
        text: '`git reset --hard HEAD`',
        isCorrect: false,
        explanation:
          'Incorrect! git reset --hard HEAD wipes out unstaged modifications across ALL files in the entire workspace, permanently destroying your work in app.tsx!',
      },
      {
        id: 'opt-c',
        text: '`git restore --staged styles.css`',
        isCorrect: false,
        explanation:
          'Incorrect. styles.css was not staged, so restoring staged index does not discard working tree edits.',
      },
      {
        id: 'opt-d',
        text: '`git revert styles.css`',
        isCorrect: false,
        explanation:
          'Incorrect. git revert takes a commit hash to reverse a committed snapshot, not a filename for working directory edits.',
      },
    ],
    hint: 'Which command targets an individual file in the working directory to restore it from the repository without affecting other files?',
    evidenceNote:
      'Verifies the learner avoids destructive reset --hard and uses targeted git restore on individual files.',
    version: '1.0.0',
    answerKeyRevision: 'cm034-l03-chk-v1',
  },

  independentPractice: {
    id: 'prac-cm034-l03',
    title: 'Independent Practice: Triage and Resolution of Erroneous Local Git States',
    scenario:
      'A colleague ran `git add .` on a repository containing 15 edited files. They realize that two of the staged files (`config/database.json` and `logs/debug.log`) should NOT be committed. The other 13 files are good and should be committed immediately.',
    prompt:
      'What is the precise command sequence to remove the two unwanted files from staging while preserving their local disk contents, followed by committing the remaining 13 files?',
    options: [
      {
        id: 'opt-prac-a',
        text: '`git restore --staged config/database.json logs/debug.log`\n`git commit -m "feat: complete data ingestion pipeline"`',
        isCorrect: true,
        explanation:
          'Correct! git restore --staged explicitly un-stages only those two specific files, leaving their contents safe on disk and leaving the other 13 files staged. The subsequent git commit commits only the 13 intended files.',
      },
      {
        id: 'opt-prac-b',
        text: '`git rm config/database.json logs/debug.log`\n`git commit -m "feat: complete pipeline"`',
        isCorrect: false,
        explanation:
          'Incorrect. git rm stages a deletion and deletes the files from the working directory on disk!',
      },
      {
        id: 'opt-prac-c',
        text: '`git reset --hard`\n`git add .`',
        isCorrect: false,
        explanation:
          'Incorrect. git reset --hard wipes out all 15 modified files permanently!',
      },
      {
        id: 'opt-prac-d',
        text: '`git checkout HEAD -- config/database.json logs/debug.log`',
        isCorrect: false,
        explanation:
          'Incorrect. In legacy git, git checkout HEAD -- <file> overwrites working tree contents with HEAD, erasing local edits.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Selects git restore --staged to unstage specific files without deleting on-disk content.',
        'Leaves the remaining 13 staged files intact for the commit.',
        'Avoids destructive commands (git rm, git reset --hard).',
      ],
      evidenceMethod: 'git_safety_triage',
      targetDepth: 'Applied non-destructive staging management in multi-file workspaces',
    },
    evidenceNote:
      'Assesses independent formulation of non-destructive un-staging workflows.',
    version: '1.0.0',
    rubricRevision: 'cm034-l03-prac-v1',
  },

  recap: {
    summaryPoints: [
      'To discard uncommitted changes in a single file: git restore <file>. Never use git reset --hard.',
      'To unstage a file without losing its edits: git restore --staged <file>.',
      'git revert <sha> creates a new commit that inverses an old commit, making it safe for shared branches.',
      'Always check git status before and after undo operations to confirm the exact state of each zone.',
    ],
    deliberatePracticePrompt:
      'In a test repository, edit two files. Stage one with git add, then unstage it with git restore --staged. Verify with git status that your edits remained completely intact.',
    nextSuggestedOutcome: {
      id: 'CM-039-L02',
      title: 'Compare CPU, RAM, storage and basic instruction execution',
      status: 'published',
    },
  },
}
