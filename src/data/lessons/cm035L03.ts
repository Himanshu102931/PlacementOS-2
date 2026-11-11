import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM035_L03: LessonDefinition = {
  metadata: {
    id: 'CM-035-L03',
    moduleId: 'CM-035',
    moduleTitle: 'Branches and reviewed changes',
    competencyId: 'TOOL-02',
    competencyTitle: 'Create and switch branches for isolated changes',
    title: 'Non-Destructive Git Recovery: Stashing, Reverting, and Commit Restoration',
    family: 'Engineering',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-035-L01',
        title: 'Git Branching: Creating, Switching, and Isolating Feature Development',
        status: 'satisfied',
        detail: 'Branch creation and switching mechanics.',
      },
      {
        id: 'CM-035-L02',
        title: 'Merging Branches, Fast-Forward Merges, and Resolving Conflicts',
        status: 'satisfied',
        detail: 'Three-way merge commits and conflict markers.',
      },
    ],
    learningObjectives: [
      'Contrast destructive Git operations (reset --hard, force-push) with non-destructive recovery patterns.',
      'Use git stash to save and restore uncommitted changes safely during urgent context switches.',
      'Apply git revert to create forward undo commits on shared public branches without rewriting history.',
      'Inspect local repository history and restore lost commits or branches using git reflog.',
      'Explain the lightweight pointer model of Git branches and commits in the Directed Acyclic Graph (DAG).',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.1.0',
    contentRevision: 'm4-a2-cm035l03-v2',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-035-L03',
      sourceDocumentRef: 'docs/research-baseline/02_SPECIFICATIONS/data/CURRICULUM_427_LEAF_OUTLINES.csv',
      authoringMethod: 'structured_manual',
      license: 'CC-BY-4.0 (Original Educational Material)',
      rightsAttribution: 'PlacementOS Curriculum Working Group',
    },
    lastReviewed: '2026-11-09',
    author: 'PlacementOS Curriculum Working Group',
    license: 'CC-BY-4.0 (Original Educational Material)',
    references: [
      {
        title: 'Pro Git Book (Chacon & Straub): Git Tools — Stashing and Cleaning',
        url: 'https://git-scm.com/book/en/v2/Git-Tools-Stashing-and-Cleaning',
        note: 'Canonical guide to git stash, stack management, and branch stashes.',
      },
      {
        title: 'Pro Git Book: Undoing Things and Data Recovery',
        url: 'https://git-scm.com/book/en/v2/Git-Basics-Undoing-Things',
        note: 'Comprehensive overview of git revert, commit inspection, and reflog safety.',
      },
    ],
  },

  epigraph: {
    quote: 'In Git, almost nothing is truly lost if you have committed it at least once. The key to stress-free engineering is choosing non-destructive forward commands over destructive rewrites.',
    citation: 'Scott Chacon & Ben Straub, Pro Git',
  },

  why: {
    context:
      'Every developer encounters panic moments: you started working on the wrong branch, committed a broken change to main, or ran a command that made your recent code seem to disappear. Panic often leads developers to copy-paste dangerous commands from internet forums like `git reset --hard` or `git push --force`, which can permanently wipe uncommitted work or destroy colleagues’ collaborative history.',
    importance:
      'Understanding non-destructive recovery workflows—`git stash`, `git revert`, and `git reflog`—allows you to recover from any mistake calmly and safely without risking permanent data loss.',
    successCriteria: [
      'Stash unfinished working-tree edits, switch branches, and cleanly re-apply changes using `git stash pop`.',
      'Explain why `git revert` is safe for shared collaborative branches while `git reset` causes upstream divergence.',
      'Locate a detached or "lost" commit SHA using `git reflog` and restore it to a named branch.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic Git commands (`git status`, `git add`, `git commit`).',
      'The concept of branches as commit pointers.',
    ],
    reassurance:
      'Git is designed like an append-only ledger: once a commit is created, Git almost never throws it away automatically. We teach you how to read the flight recorder to restore anything.',
  },

  sections: [
    {
      id: 'sec-destructive-vs-nondestructive',
      title: '1. Destructive vs. Non-Destructive Operations',
      lead: 'Non-destructive Git commands move forward in the graph or save state safely; destructive commands erase data.',
      paragraphs: [
        'A command is **destructive** if it discards uncommitted work that Git has never stored, or rewrites history in a way that breaks other contributors\' repositories.',
        '- `git reset --hard <target>`: Moves your local branch pointer and completely wipes all unstaged and staged changes in your working tree, replacing them with the target commit. Crucially, `git reset` operates purely locally—it does NOT automatically alter the remote branch on GitHub. However, any uncommitted edits in your working directory are destroyed permanently.',
        '- `git push --force`: Overwrites the remote repository branch with your local history. If you previously reset your local branch, force-pushing overwrites the shared remote, potentially erasing teammates\' pushed commits and disrupting their workflows.',
        'A command is **non-destructive** if it preserves data integrity: `git stash` saves uncommitted work into a safe storage stack; `git revert` adds a brand-new commit that undoes prior changes; and `git reflog` lets you inspect past HEAD movements.',
      ],
      keyTerms: [
        {
          term: 'git stash',
          definition: 'A command that takes the dirty state of your working directory and saves it on a stack of unfinished changes, leaving a clean working directory.',
        },
        {
          term: 'git revert',
          definition: 'A forward-moving command that creates a new commit recording the inverse of changes from a past commit without erasing commit history.',
        },
      ],
    },
    {
      id: 'sec-stashing-workflows',
      title: '2. Emergency Context Switching with git stash',
      lead: 'Use git stash when you need to switch branches immediately without making half-baked commits.',
      paragraphs: [
        'Imagine you are halfway through editing three files on `feature-login`. Suddenly, production goes down, and you must immediately switch to `main` to hotfix a bug. Git will not allow you to switch branches if your uncommitted edits conflict with `main`.',
        'Instead of making a messy `git commit -m "wip"` or discarding your work, run `git stash push -m "wip login form"`.',
        'Git takes all your staged and unstaged edits, stores them in the `.git` directory, and resets your working tree to match `HEAD`. You can now cleanly run `git checkout main`, fix the bug, and commit.',
        'When you return to your branch, run `git stash pop` to re-apply your stashed changes and remove them from the stash stack.',
      ],
      codeBlocks: [
        {
          language: 'bash',
          code: `# 1. Stash changes with an explanatory message:
git stash push -m "WIP: login form validation"

# Working tree is now completely clean:
git status

# 2. Switch branch and do urgent work:
git checkout main
# ... fix bug and commit ...

# 3. Return to feature branch and restore edits:
git checkout feature-login
git stash pop`,
          caption: 'Safe context switching workflow with git stash.',
        },
      ],
    },
    {
      id: 'sec-git-revert',
      title: '3. Undoing Public Commits with git revert',
      lead: 'Never use git reset on shared branches; use git revert to record a clean forward undo commit.',
      paragraphs: [
        'Suppose you merged a commit `a1b2c3d` to `main`, and pushed it to GitHub. An hour later, QA reports that this commit causes an unexpected regression.',
        'If you run `git reset --hard HEAD~1` locally, your local branch moves back, but the remote branch remains unchanged. If you then force-push (`git push --force`), your teammates will face divergent histories and broken tracking branches.',
        'The professional, non-destructive solution is `git revert a1b2c3d`. Git analyzes what `a1b2c3d` changed (which lines were added or removed) and generates an inverse patch. It commits this patch as a new commit: `"Revert "Add buggy feature""`.',
        'History remains linear, all collaborators can pull cleanly without force-pushes, and the audit trail honestly documents both the mistake and the correction.',
        '**Understanding Revert Conflicts**: While `git revert` is non-destructive, it is NOT guaranteed to be conflict-free! If subsequent commits modified the exact same lines that `a1b2c3d` touched, Git cannot automatically apply the inverse patch. Git will pause and leave conflict markers in the affected files. You must resolve the conflict, stage the resolution (`git add <file>`), and complete the revert (`git revert --continue`).',
      ],
      codeBlocks: [
        {
          language: 'bash',
          code: `# Revert a bad commit cleanly on a shared branch:
git revert a1b2c3d

# Git opens your editor with a generated commit message:
# "Revert "Add broken checkout coupon""
# Save and close the editor.

# The new commit is ready to push safely:
git log --oneline -n 2
# e5f6g7h Revert "Add broken checkout coupon"
# a1b2c3d Add broken checkout coupon
git push origin main  # Normal push, no force required!`,
          caption: 'Undoing changes safely using git revert.',
        },
      ],
    },
    {
      id: 'sec-git-reflog',
      title: '4. Recovering "Lost" Commits with git reflog',
      lead: 'git reflog is Git\'s internal flight recorder, tracking every movement of the HEAD pointer.',
      paragraphs: [
        'What if you accidentally deleted a branch (`git branch -D my-feature`) or ran `git reset --hard` by mistake? Did Git delete your commits?',
        'No! Commits in Git are immutable objects stored in the object database. Even if a branch pointer is deleted, the commits themselves remain in Git\'s storage for weeks until automatic garbage collection runs.',
        'Running `git reflog` prints a chronological log of everywhere `HEAD` has pointed. You can spot the commit hash from right before the mistake (e.g. `HEAD@{2}`), and instantly resurrect your branch: `git branch restored-feature <commit-hash>`.',
        '**Limits of Reflog Recovery**: Reflog is a safety net, but it is not magic:',
        '1. **Local-only**: Reflog records are stored only in `.git/logs/HEAD` on your local machine; they never sync to GitHub or peers.',
        '2. **No uncommitted work**: Reflog only records committed snapshots. Work that was never staged or committed before running `git reset --hard` cannot be recovered.',
        '3. **Expiration**: Unreachable commits in the reflog expire after Git\'s grace period (default 30 to 90 days), after which `git gc` deletes them permanently.',
      ],
      callout: {
        type: 'analogy',
        title: 'The Bookmark and the Book',
        content:
          'Deleting a Git branch is like throwing away a bookmark, not burning the pages of the book. The chapter (the commit chain) is still right there in the book. git reflog is a record of every page number your bookmark ever rested on, allowing you to slip a new bookmark into the exact same page instantly.',
        limitation:
          'The reflog is local to your machine and is not pushed to GitHub. Furthermore, reflog records uncommitted files that were never staged or committed cannot be recovered if wiped by reset --hard.',
      },
      codeBlocks: [
        {
          language: 'bash',
          code: `# Inspect HEAD history:
git reflog
# 1a2b3c4 HEAD@{0}: reset: moving to HEAD~1
# 9f8e7d6 HEAD@{1}: commit: Add complete user registration API  <-- Found it!
# 4c5d6e7 HEAD@{2}: checkout: moving from main to feature

# Resurrect the lost commit onto a new recovery branch:
git branch recovery-registration 9f8e7d6
git checkout recovery-registration

# All work is completely restored!`,
          caption: 'Resurrecting an abandoned commit using git reflog.',
        },
      ],
    },
  ],

  workedExample: {
      id: 'ex-cm035-l03-wrong-branch',
      title: 'Rescuing Commits Made on the Wrong Branch',
      context: 'A developer committed changes directly to main instead of their assigned feature branch.',
      scenario: 'You made two commits (c1, c2) on local main. You need to move these commits to feature-analytics and restore local main to match origin/main without losing code.',
      steps: [
        {
          stepNumber: 1,
          title: 'Branch from the current position',
          action: 'Create feature-analytics pointing to current HEAD',
          explanation: 'Running git branch feature-analytics gives your new commits a permanent name.',
          codeOrStructure: 'git branch feature-analytics',
          expectedOutcome: 'feature-analytics now points to c2',
        },
        {
          stepNumber: 2,
          title: 'Reset local main to remote tracking branch',
          action: 'Reset local main to origin/main',
          explanation: 'Because feature-analytics points to c2, resetting main does not orphan any commits.',
          codeOrStructure: 'git reset --hard origin/main',
          expectedOutcome: 'main is synchronized with origin/main',
        },
        {
          stepNumber: 3,
          title: 'Switch to feature branch and continue',
          action: 'git checkout feature-analytics',
          explanation: 'Your feature branch has the commits; main is clean.',
          codeOrStructure: 'git checkout feature-analytics\ngit log --oneline -n 2',
          expectedOutcome: 'Clean branch separation with zero lost commits',
        },
      ],
      takeaway: 'Create a branch bookmark at your current commit BEFORE resetting an accidentally modified branch.',
    },

  misconceptions: [
    {
      id: 'misc-cm035-l03-stash-is-permanent-backup',
      misconception: 'git stash is a permanent backup archive for long-term storage.',
      reality: 'Stashes are temporary local shelf spaces. They can be accidentally dropped (git stash drop or clear) and do not sync to remote repositories. Use branches for long-term work.',
      whyItMatters: 'Relying on dozens of stashes across months leads to accidental loss or confusion about what each stash contains.',
    },
    {
      id: 'misc-cm035-l03-reset-safe-if-local',
      misconception: 'git reset --hard is safe if you haven\'t pushed yet.',
      reality: 'git reset --hard wipes unstaged and uncommitted changes immediately with ZERO ability to recover them via reflog.',
      whyItMatters: 'Only committed work is recorded in reflog; uncommitted edits deleted by reset --hard are destroyed permanently.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm035-l03',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Selecting Safe Git Recovery Strategies',
    prompt:
      'You are collaborating on a team project. A bad commit `deadbeef` was pushed to the shared `main` branch yesterday, breaking the nightly automated build. Two teammates have already pulled `main` to their local machines. Which command should you run to resolve the build failure?',
    options: [
      {
        id: 'opt-a',
        text: '`git revert deadbeef` followed by `git push origin main`',
        isCorrect: true,
        explanation:
          'Correct! git revert creates a new commit that inverts the changes of deadbeef without rewriting history. Teammates can pull normally with zero conflicts, and the audit history documents the correction.',
      },
      {
        id: 'opt-b',
        text: '`git reset --hard HEAD~1` followed by `git push --force origin main`',
        isCorrect: false,
        explanation:
          'Incorrect: Rewriting history and force-pushing to a shared branch will cause merge conflicts and divergent histories for every teammate who already pulled.',
      },
      {
        id: 'opt-c',
        text: '`git stash push` on the server repository',
        isCorrect: false,
        explanation: 'Incorrect: git stash operates only on local working-tree edits; it cannot undo a pushed commit on a remote branch.',
      },
      {
        id: 'opt-d',
        text: '`git branch -D main` and re-clone the repository',
        isCorrect: false,
        explanation: 'Incorrect: This deletes your local branch and does nothing to fix the broken commit on origin/main.',
      },
    ],
    hint: 'On shared public branches, the golden rule is: never rewrite history with reset or force-push. What command creates a new commit that undoes the mistake?',
    evidenceNote: 'Checks adherence to the non-destructive git revert standard on collaborative branches.',
    version: '1.0.0',
    answerKeyRevision: 'cm035l03-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm035-l03',
    title: 'Independent Practice: Rescuing an Accidentally Deleted Branch',
    scenario:
      'You finished implementing a new feature in branch `feature-payments` and made three commits. Thinking you were on a different test branch, you ran `git checkout main && git branch -D feature-payments`. Panic sets in as you realize you just deleted your local feature branch before pushing it to remote!',
    prompt:
      'Which sequence of commands reliably recovers your deleted feature branch and all its commits?',
    options: [
      {
        id: 'p-opt-a',
        text: 'Run `git reflog` to identify the commit SHA from before the deletion, then run `git branch feature-payments <commit-sha>`.',
        isCorrect: true,
        explanation:
          'Correct! The commits still exist in Git\'s object store. git reflog lists the recent HEAD commits. Re-creating the branch pointer at the identified commit hash completely resurrects the branch.',
      },
      {
        id: 'p-opt-b',
        text: 'Run `git reset --hard HEAD` and check out the deleted branch.',
        isCorrect: false,
        explanation: 'Incorrect: git reset --hard cannot recreate a deleted branch pointer; checkout will fail with "error: pathspec did not match any file".',
      },
      {
        id: 'p-opt-c',
        text: 'Run `git stash pop` to restore the deleted commits.',
        isCorrect: false,
        explanation: 'Incorrect: The changes were committed, not stashed. git stash pop will not restore deleted branch commits.',
      },
      {
        id: 'p-opt-d',
        text: 'The commits are permanently destroyed because `-D` forces unrecoverable hard deletion.',
        isCorrect: false,
        explanation: 'Incorrect: `-D` only deletes the branch pointer reference in .git/refs/heads/; the commit objects remain intact in the repository and are recoverable via reflog.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Recognizes that branch deletion removes only the reference pointer, leaving commits intact in the DAG.',
        'Uses git reflog to identify the tip commit hash of the lost branch.',
        'Recreates the branch pointer at the identified commit hash without data loss.',
      ],
      evidenceMethod: 'Command sequence selection with repository DAG mechanics analysis',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies knowledge of Git commit immutability and reflog disaster recovery.',
  },

  recap: {
    summaryPoints: [
      'Destructive commands (reset --hard, force-push) risk permanent loss; prefer non-destructive alternatives.',
      'Use git stash to shelve uncommitted work during urgent context switches, then git stash pop to restore it.',
      'On shared branches, use git revert <sha> to create a forward undo commit rather than resetting history.',
      'Branches are lightweight pointers; deleting a branch leaves commits intact in the repository.',
      'Use git reflog to inspect HEAD history and recover abandoned commits or deleted branches.',
    ],
    deliberatePracticePrompt:
      'In a disposable test repository, make a commit on a branch. Delete the branch with -D. Run `git reflog`, identify the commit hash, and recreate the branch. Verify all files are restored.',
    nextSuggestedOutcome: {
      id: 'CM-036-L01',
      title: 'Write small deterministic automated tests',
      status: 'Planned Outcome',
    },
  },
}
