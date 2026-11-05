import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM035_L01: LessonDefinition = {
  metadata: {
    id: 'CM-035-L01',
    moduleId: 'CM-035',
    moduleTitle: 'Branches and reviewed changes',
    competencyId: 'TOOL-02',
    competencyTitle: 'Create and switch branches for isolated changes',
    title: 'Git Branching: Creating, Switching, and Isolating Feature Development',
    family: 'Engineering',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-034-L02',
        title: 'Creating Atomic Git Commits and Inspecting Project History',
        status: 'satisfied',
        detail: 'Commits, commit hashes, and git history DAG.',
      },
      {
        id: 'CM-034-L03',
        title: 'Undoing Changes in Git Safely: Restoring, Unstaging, and Reverting',
        status: 'satisfied',
        detail: 'Working tree status and uncommitted change safety.',
      },
    ],
    learningObjectives: [
      'Explain Git branches as lightweight movable pointers to specific commit SHA-1 hashes.',
      'Create and switch branches using modern `git switch -c <name>` commands.',
      'Trace `HEAD` movement and understand how new commits advance only the currently checked-out branch pointer.',
      'Safely handle uncommitted working tree modifications before switching branch contexts.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm035l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-035-L01',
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
        title: 'Pro Git Book (Chacon & Straub): Git Branching - What a Branch Is',
        url: 'https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell',
        note: 'Comprehensive visual explanation of Git branch pointers, HEAD, and DAG divergence.',
      },
    ],
  },

  epigraph: {
    quote: 'Nearly every VCS has some form of branching support. Where Git stands apart is that its branches are incredibly lightweight: a 41-byte text file containing a commit hash.',
    citation: 'Scott Chacon, Pro Git',
  },

  why: {
    context:
      'In professional software teams, developers never commit experimental code directly to the main production branch. If multiple developers worked on the same branch at once, unverified changes would break the build for everyone. Git branches allow each developer to work in complete isolation on a feature or bug fix, committing experimental code safely without disturbing teammates.',
    importance:
      'Branching is the foundation of modern collaborative development, code reviews, and continuous integration pipelines.',
    successCriteria: [
      'Create and switch to a new branch in a single command.',
      'Verify which branch `HEAD` currently points to using `git branch` or `git status`.',
      'Explain why switching branches with uncommitted conflicts can fail and how to protect work.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Git repository structure (`.git` directory).',
      'Creating commits using `git add` and `git commit`.',
    ],
    reassurance:
      'A Git branch is not a full copy of your project directory on disk; it is simply a 40-character commit hash pointer. Creating a branch is virtually instantaneous.',
  },

  sections: [
    {
      id: 'sec-branch-pointers',
      title: 'What is a Branch? Pointers in the Commit Graph',
      lead:
        'In Git, a branch is simply a named pointer to a specific commit. HEAD is a special pointer that tells Git which branch is currently active.',
      paragraphs: [
        'When you initialize a repository, Git creates a default branch (typically named `main`). When you make a new commit `C2` after `C1`, Git moves the `main` pointer forward to point to `C2`.',
        'When you create a new feature branch `feature/auth` at commit `C2`, Git creates a new pointer referencing `C2`. Nothing else changes in your working directory. Both `main` and `feature/auth` point to the exact same snapshot.',
        'When you switch to `feature/auth` (`git switch feature/auth`), Git attaches the `HEAD` pointer to `feature/auth`. Now, when you make a new commit `C3`, `feature/auth` moves forward to `C3`, while `main` remains untouched at `C2`!',
      ],
      keyTerms: [
        {
          term: 'Branch Pointer',
          definition: 'A lightweight reference in .git/refs/heads/ storing the 40-character SHA-1 hash of the most recent commit on that branch.',
        },
        {
          term: 'HEAD',
          definition: 'A special symbolic reference in Git pointing to the currently checked-out branch and commit.',
        },
      ],
    },
    {
      id: 'sec-branch-commands',
      title: 'Branch Commands: git switch and Branch Naming',
      lead:
        'Modern Git introduced `git switch` to separate branch navigation from file restoration.',
      paragraphs: [
        'Historically, `git checkout` was used for both switching branches and discarding file changes. To avoid catastrophic accidents, Git 2.23+ introduced `git switch`.',
        'To create and switch to a new branch in one command: `git switch -c feature/login-page`. The `-c` flag stands for "create". To switch back to main: `git switch main`. To list all local branches: `git branch`. The active branch is marked with an asterisk `*`.',
        'Professional teams follow structured branch naming conventions: `feature/name` for new capabilities, `fix/ticket` for bug repairs, and `refactor/scope` for internal code cleanups.',
      ],
    },
  ],

  technicalNotes: [
    {
        id: 'tn-uncommitted-changes-guard',
        number: '1.1',
      title: 'Switching Branches with Dirty Working Trees',
      content:
        'If you have uncommitted changes in files that differ between your current branch and the target branch, Git refuses to switch and warns you to commit or stash your changes. This prevents Git from accidentally overwriting your uncommitted work.',    },
  ],

  diagram: {
    id: 'diag-branch-divergence',
    title: 'Git Branch Divergence DAG',
    caption: 'Commits on feature/auth advance independently without altering main.',
    type: 'ascii-flow',
    asciiArt: `
  [C1] <-- [C2] <------------- [main]
             ^
              \\
               +-- [C3] <-- [C4] <--- [feature/auth] (HEAD)
`,
  },

  workedExample: {
    id: 'wex-cm035-l01',
    title: 'Worked Example: Creating an Isolated Feature Branch Workflow',
    context: 'Standard feature development lifecycle.',
    scenario:
      'Starting on `main` at commit `b605241`, create a branch named `feature/user-profile`, add a new file `profile.py`, commit it, and verify that `main` does not contain the new commit.',
    steps: [
      {
        stepNumber: 1,
        title: 'Create and switch to feature branch',
        action: 'Run git switch -c feature/user-profile.',
        explanation: 'Creates new branch pointer feature/user-profile at current HEAD and points HEAD to it.',
        codeOrStructure: 'git switch -c feature/user-profile\nSwitched to a new branch \'feature/user-profile\'',
        expectedOutcome: 'HEAD now attached to feature/user-profile.',
      },
      {
        stepNumber: 2,
        title: 'Author file and commit on feature branch',
        action: 'Stage profile.py and create commit.',
        explanation: 'git add profile.py && git commit -m "Add profile model". Branch feature/user-profile advances to new commit hash a1b2c3d.',
        codeOrStructure: 'git add profile.py\ngit commit -m "Add profile model"\n[feature/user-profile a1b2c3d] Add profile model',
        expectedOutcome: 'New commit created on feature branch.',
      },
      {
        stepNumber: 3,
        title: 'Switch back to main and verify isolation',
        action: 'Run git switch main and verify working tree.',
        explanation: 'git switch main restores the working directory to commit b605241. profile.py disappears from disk because it only exists in feature/user-profile!',
        codeOrStructure: 'git switch main\nSwitched to branch \'main\'\nls profile.py -> File not found',
        expectedOutcome: 'Main remains clean and completely isolated from feature work.',
      },
    ],
    takeaway:
      'Git branches isolate working directory state. Switching back to main restores the clean baseline instantly.',
  },

  misconceptions: [
    {
      id: 'misc-cm035-l01-1',
      misconception: 'Creating a branch copies the entire repository folder on disk.',
      reality:
        'A branch is merely a 41-byte text file inside `.git/refs/heads/` containing a commit hash. Branch creation is instantaneous and uses negligible disk space.',
      whyItMatters:
        'Beginners often hesitate to create branches fearing repository bloat.',
    },
    {
      id: 'misc-cm035-l01-2',
      misconception: 'If I edit files on a branch, those uncommitted edits belong only to that branch.',
      reality:
        'Uncommitted changes live in your working directory and staging area, NOT on the branch! If you switch branches without conflicts, your uncommitted edits will travel with you to the other branch.',
      whyItMatters:
        'Failing to commit before switching causes edits to be mistakenly committed to the wrong branch.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm035-l01',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Modern Branch Creation Syntax',
    prompt:
      'What is the recommended modern Git command to create a new branch named `feature/analytics` and immediately switch to it?',
    options: [
      {
        id: 'opt-1',
        text: 'git switch -c feature/analytics',
        isCorrect: true,
        explanation: 'git switch -c creates the branch (-c for create) and immediately checks it out, updating HEAD.',
      },
      {
        id: 'opt-2',
        text: 'git branch feature/analytics',
        isCorrect: false,
        explanation: 'git branch creates the pointer, but leaves HEAD on the current branch without switching.',
      },
      {
        id: 'opt-3',
        text: 'git commit -b feature/analytics',
        isCorrect: false,
        explanation: 'git commit creates commits, not branches. -b is an invalid flag for git commit.',
      },
      {
        id: 'opt-4',
        text: 'git restore feature/analytics',
        isCorrect: false,
        explanation: 'git restore discards or un-stages working tree changes, it does not manage branches.',
      },
    ],
    hint: 'Use the dedicated `git switch` command with the creation flag `-c`.',
    evidenceNote: 'Demonstrates command knowledge for creating and switching Git branches safely.',
  },

  independentPractice: {
    id: 'prac-cm035-l01',
    title: 'Independent Practice: Diagnosing Branch Pointer Advancement',
    scenario:
      'A repository is on branch `main` at commit `C10`. A developer runs:\n```bash\ngit branch fix/auth\ngit commit -m "Update payment handler"\n```\nWhich commit does the `fix/auth` branch pointer point to after these two commands?',
    prompt:
      'Which commit does `fix/auth` reference, and why?',
    options: [
      {
        id: 'opt-p1',
        text: 'fix/auth still points to C10 because git branch created the branch without switching to it; the commit was made on main.',
        isCorrect: true,
        explanation: 'git branch creates the branch pointer at C10, but HEAD remained on main. The new commit advanced main to C11, while fix/auth remained stationary at C10.',
      },
      {
        id: 'opt-p2',
        text: 'fix/auth points to the new commit because creating a branch automatically switches to it.',
        isCorrect: false,
        explanation: 'git branch alone does not switch branches; git switch is required to change HEAD.',
      },
      {
        id: 'opt-p3',
        text: 'Both main and fix/auth point to the new commit.',
        isCorrect: false,
        explanation: 'A commit only advances the single branch currently referenced by HEAD.',
      },
      {
        id: 'opt-p4',
        text: 'Git throws an error and rejects the commit.',
        isCorrect: false,
        explanation: 'The commit succeeds normally on main.',
      },
    ],
    rubric: {
      targetDepth: 'Git Pointer Dynamics and HEAD Navigation',
      observableCriteria: [
        'Differentiates git branch (pointer creation) from git switch (HEAD movement)',
        'Recognizes HEAD was on main when commit was executed',
        'Identifies that only the active branch advances on commit',
        'Concludes fix/auth remains anchored at C10',
      ],
      evidenceMethod: 'git_pointer_advancement_analysis',
    },
    evidenceNote: 'Candidate correctly traces HEAD and branch pointer state during non-switching branch creation.',
  },

  recap: {
    summaryPoints: [
      'A Git branch is a lightweight movable pointer to a commit hash.',
      '`HEAD` tracks which branch pointer is currently active.',
      'Use `git switch -c <name>` to create and navigate to isolated feature branches.',
    ],
    deliberatePracticePrompt:
      'In a test repository, run git status, create branch feature/test-1 with git switch -c feature/test-1, verify with git branch, and switch back to main.',
    nextSuggestedOutcome: {
      id: 'CM-035-L02',
      title: 'Explain a pull request review and merge conflict',
      status: 'Published Lesson',
    },
  },
}
