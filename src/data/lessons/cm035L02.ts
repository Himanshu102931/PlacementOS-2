import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM035_L02: LessonDefinition = {
  metadata: {
    id: 'CM-035-L02',
    moduleId: 'CM-035',
    moduleTitle: 'Branches and reviewed changes',
    competencyId: 'TOOL-02',
    competencyTitle: 'Explain a pull request review and merge conflict',
    title: 'Collaborative Git: Pull Requests, Code Review, and Resolving Merge Conflicts',
    family: 'Engineering',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-035-L01',
        title: 'Git Branching: Creating, Switching, and Isolating Feature Development',
        status: 'satisfied',
        detail: 'Branch pointers, HEAD, and branch divergence.',
      },
    ],
    learningObjectives: [
      'Explain the purpose and lifecycle of a Pull Request (PR) in collaborative software engineering.',
      'Identify what causes Git merge conflicts (competing edits to identical lines since branch divergence).',
      'Interpret Git conflict markers (`<<<<<<< HEAD`, `=======`, `>>>>>>> feature`) inside conflicting files.',
      'Resolve merge conflicts manually by editing files, removing conflict markers, staging resolved files, and finalizing merge commits.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm035l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-035-L02',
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
        title: 'Pro Git Book (Chacon & Straub): Basic Branching and Merging - Basic Merge Conflicts',
        url: 'https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging#_basic_merge_conflicts',
        note: 'Authoritative description of 3-way merge algorithms and conflict marker anatomy.',
      },
      {
        title: 'GitHub Docs: About pull request reviews and resolving merge conflicts',
        url: 'https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/addressing-merge-conflicts',
        note: 'Industry standard peer review and merge conflict resolution practices.',
      },
    ],
  },

  epigraph: {
    quote: 'A merge conflict is not an error; it is Git politely refusing to guess what you and your teammate intended, asking for human clarification.',
    citation: 'Version Control Wisdom',
  },

  why: {
    context:
      'In a team of 10 engineers, developers work concurrently. Two developers might edit the same configuration file or function simultaneously on different branches. When they merge their branches back into `main`, Git can automatically combine changes to different files or different lines. But when both developers modified the exact same line, Git stops and asks: Which version is correct? This is a merge conflict.',
    importance:
      'Understanding how to read conflict markers and resolve conflicts cleanly is an essential daily skill for every software engineer.',
    successCriteria: [
      'Explain the relationship between a feature branch and a target main branch in a Pull Request.',
      'Identify the three sections of a Git merge conflict marker block.',
      'Execute the step-by-step resolution workflow: inspect, edit, remove markers, stage, and commit.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Branch divergence from CM-035-L01.',
      'Basic staging (`git add`) and commit inspection (`git status`).',
    ],
    reassurance:
      'Merge conflicts are completely normal and occur every day in professional engineering. Git never deletes code during a conflict; it pauses and preserves both versions for you to review.',
  },

  sections: [
    {
      id: 'sec-pr-lifecycle',
      title: 'The Pull Request: Code Review and Automated Verification',
      lead:
        'A Pull Request (PR) is a formal proposal to merge a feature branch into a base branch.',
      paragraphs: [
        'A Pull Request does not exist in core Git itself; it is a collaborative platform feature (GitHub, GitLab, Bitbucket). The author describes what was changed and why.',
        'Teammates review the code for security defects, architectural alignment, and clarity. Meanwhile, Continuous Integration (CI) bots automatically run test suites, linters, and type checkers. Only when peer approval and automated tests pass is the PR merged.',
      ],
      keyTerms: [
        {
          term: 'Pull Request (Merge Request)',
          definition: 'A web-based interface for reviewing, discussing, and verifying branch commits before merging into a target branch.',
        },
        {
          term: 'Continuous Integration (CI)',
          definition: 'Automated test and build verification pipelines triggered automatically whenever new commits are pushed to a branch.',
        },
      ],
    },
    {
      id: 'sec-conflict-anatomy',
      title: 'Anatomy of a Merge Conflict: The Conflict Markers',
      lead:
        'When Git encounters competing edits to the same line, it writes explicit conflict markers directly into the file.',
      paragraphs: [
        'The conflicting region is bounded by three distinct marker lines:',
        '`<<<<<<< HEAD`: Marks the start of the conflicting block. Everything between this line and `=======` is the version from your current active branch (`HEAD`).',
        '`=======`: The separator divider between the two competing versions.',
        '`>>>>>>> feature/new-port`: Marks the end of the conflicting block. Everything between `=======` and this line is the version from the incoming branch being merged.',
      ],
      codeBlocks: [
        {
          language: 'markdown',
          caption: 'Git Conflict Marker Block in config.env',
          code: [
            '<<<<<<< HEAD',
            'SERVER_PORT=8000',
            '=======',
            'SERVER_PORT=8080',
            '>>>>>>> feature/new-port',
          ].join('\n'),
          expectedOutput: 'Conflict markers indicating conflicting port definitions.',
        },
      ],
      keyTerms: [
        {
          term: 'Conflict Markers',
          definition: 'Special comment lines (<<<<<<<, =======, >>>>>>>) inserted by Git to delineate competing edits.',
        },
        {
          term: '3-Way Merge',
          definition: 'A merge algorithm that compares the common ancestor commit with the two divergent branch tips to combine non-overlapping changes.',
        },
      ],
    },
    {
      id: 'sec-conflict-resolution-steps',
      title: 'The 4-Step Resolution Procedure',
      lead:
        'Resolving a conflict requires human judgment, followed by staging and committing.',
      paragraphs: [
        'Step 1: Open the conflicting file in your editor. Inspect both versions and consult with teammates if necessary.',
        'Step 2: Edit the file to contain the desired final code, and completely delete the `<<<<<<<`, `=======`, and `>>>>>>>` marker lines.',
        'Step 3: Stage the resolved file with `git add config.env`. Staging tells Git: "The conflict in this file has been resolved."',
        'Step 4: Finalize the merge by running `git commit` (without `-m` to preserve the automatic merge message, or with a clear descriptive message).',
      ],
    },
  ],

  technicalNotes: [
    {
        id: 'tn-never-commit-markers',
        number: '1.1',
      title: 'Never Commit Conflict Markers to Production',
      content:
        'If you accidentally commit conflict markers (`<<<<<<<`), your code will fail to parse or compile (`SyntaxError: invalid syntax`), breaking CI and production deployments. Always verify `git diff` before committing!',    },
  ],

  diagram: {
    id: 'diag-conflict-divergence',
    title: 'How Merge Conflicts Arise from Divergent Histories',
    caption: 'Branch A changes line 10 to PORT=8000; Branch B changes line 10 to PORT=8080.',
    type: 'ascii-flow',
    asciiArt: `
                [ Common Ancestor: PORT=3000 ]
                           /     \\
                          /       \\
  [ main: PORT=8000 ] <--+         +--> [ feature: PORT=8080 ]
          |                                  |
          +-----------> MERGE ATTEMPT <------+
                              |
                     [ MERGE CONFLICT! ]
              (Both changed line 10 differently)
`,
  },

  workedExample: {
    id: 'wex-cm035-l02',
    title: 'Worked Example: Resolving a Merge Conflict in Settings',
    context: 'Collaborative repository maintenance.',
    scenario:
      'You are on `main` and run `git merge feature/timeout`. Git reports `CONFLICT (content): Merge conflict in settings.py. Automatic merge failed; fix conflicts and then commit the result.` Resolve the conflict by selecting the 30-second timeout from the feature branch.',
    steps: [
      {
        stepNumber: 1,
        title: 'Inspect conflict status',
        action: 'Run git status to identify unmerged paths.',
        explanation: 'git status shows: both modified: settings.py.',
        codeOrStructure: 'git status\nUnmerged paths:\n  both modified:   settings.py',
        expectedOutcome: 'Confirmed settings.py is in conflict state.',
      },
      {
        stepNumber: 2,
        title: 'Inspect and edit conflicting lines',
        action: 'Open settings.py and examine conflict block.',
        explanation: 'File contains:\n<<<<<<< HEAD\nTIMEOUT_SECONDS = 10\n=======\nTIMEOUT_SECONDS = 30\n>>>>>>> feature/timeout',
        codeOrStructure: '<<<<<<< HEAD\nTIMEOUT_SECONDS = 10\n=======\nTIMEOUT_SECONDS = 30\n>>>>>>> feature/timeout',
        expectedOutcome: 'Conflict identified.',
      },
      {
        stepNumber: 3,
        title: 'Resolve and remove markers',
        action: 'Choose TIMEOUT_SECONDS = 30 and delete all marker lines.',
        explanation: 'File now cleanly contains just: TIMEOUT_SECONDS = 30.',
        codeOrStructure: 'TIMEOUT_SECONDS = 30',
        expectedOutcome: 'Clean file without conflict markers.',
      },
      {
        stepNumber: 4,
        title: 'Stage and finalize merge commit',
        action: 'Stage settings.py and run git commit.',
        explanation: 'git add settings.py marks conflict resolved. git commit finalizes merge commit.',
        codeOrStructure: 'git add settings.py\ngit commit -m "Merge feature/timeout: update timeout to 30s"',
        expectedOutcome: 'Merge completed successfully.',
      },
    ],
    takeaway:
      'Resolving a conflict is simply editing the file to the desired state, deleting all marker lines, staging with git add, and running git commit.',
  },

  misconceptions: [
    {
      id: 'misc-cm035-l02-1',
      misconception: 'Git automatically chooses the newest commit when two branches conflict.',
      reality:
        'Git NEVER silently guesses when lines conflict. Doing so could cause silent data corruption or security bugs. Git always halts and requires human resolution.',
      whyItMatters:
        'Understanding that Git prioritizes safety over automatic guessing builds confidence in version control.',
    },
    {
      id: 'misc-cm035-l02-2',
      misconception: 'If two developers touch the same file, a merge conflict is guaranteed to happen.',
      reality:
        'If developers touch DIFFERENT lines or functions in the same file, Git merges them cleanly and automatically using 3-way merge without any conflict!',
      whyItMatters:
        'Conflicts occur only when competing edits overlap on the exact same lines.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm035-l02',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Reading Git Conflict Markers',
    prompt:
      'In a file with Git conflict markers, which section represents the code from the currently checked-out branch (`HEAD`)?',
    options: [
      {
        id: 'opt-1',
        text: 'The code between `<<<<<<< HEAD` and `=======`',
        isCorrect: true,
        explanation: 'HEAD represents the current branch. Its version is always placed between the opening <<<<<<< HEAD marker and the ======= divider.',
      },
      {
        id: 'opt-2',
        text: 'The code between `=======` and `>>>>>>> feature-branch`',
        isCorrect: false,
        explanation: 'That section represents the incoming branch being merged into HEAD.',
      },
      {
        id: 'opt-3',
        text: 'The common ancestor version before divergence',
        isCorrect: false,
        explanation: 'Standard conflict markers show only the two divergent branch tips, not the ancestor.',
      },
      {
        id: 'opt-4',
        text: 'The version that Git decided was newer',
        isCorrect: false,
        explanation: 'Git does not rank or choose versions; it presents both impartially for human review.',
      },
    ],
    hint: 'Look at the label attached to the opening `<<<<<<<` marker: it says `HEAD`.',
    evidenceNote: 'Demonstrates ability to decode Git conflict marker structure.',
  },

  independentPractice: {
    id: 'prac-cm035-l02',
    title: 'Independent Practice: Ordering Conflict Resolution Steps',
    scenario:
      'You are merging `feature/api-v2` into `main` and Git pauses on a merge conflict in `routes.ts`. What is the exact sequence of terminal actions required to finish the merge correctly?',
    prompt:
      'Identify the correct step sequence to resolve the conflict and complete the merge.',
    options: [
      {
        id: 'opt-p1',
        text: '1. Edit routes.ts to resolve conflicting code; 2. Delete <<<<<<<, =======, >>>>>>> markers; 3. Run git add routes.ts; 4. Run git commit',
        isCorrect: true,
        explanation: 'Correct standard sequence: resolve code, remove markers, stage to mark resolved, and commit to finalize merge.',
      },
      {
        id: 'opt-p2',
        text: '1. Run git commit; 2. Delete markers; 3. Run git push',
        isCorrect: false,
        explanation: 'Git will refuse to commit while unmerged conflicts remain in the working tree.',
      },
      {
        id: 'opt-p3',
        text: '1. Run git restore routes.ts; 2. Run git merge --continue',
        isCorrect: false,
        explanation: 'git restore discards changes back to HEAD, wiping out the incoming feature work.',
      },
      {
        id: 'opt-p4',
        text: '1. Delete routes.ts; 2. Run git switch feature/api-v2',
        isCorrect: false,
        explanation: 'Deleting files does not resolve the logical conflict and leaves the repository in an inconsistent state.',
      },
    ],
    rubric: {
      targetDepth: 'Merge Conflict Remediation Workflow',
      observableCriteria: [
        'Edits source code to reconcile competing intentions',
        'Removes all Git conflict marker tags',
        'Stages file with git add to signal resolution',
        'Finalizes merge commit with git commit',
      ],
      evidenceMethod: 'merge_conflict_resolution_protocol',
    },
    evidenceNote: 'Candidate demonstrates complete end-to-end command sequence for resolving Git merge conflicts.',
  },

  recap: {
    summaryPoints: [
      'A Pull Request enables peer code review and automated CI test verification before merging.',
      'Merge conflicts happen when divergent branches modify the exact same lines of a file.',
      'To resolve: edit the file, remove all `<<<<<<<`, `=======`, `>>>>>>>` markers, run `git add`, and run `git commit`.',
    ],
    deliberatePracticePrompt:
      'Explain to a peer what the `=======` symbol in a merge conflict represents and why conflict markers must never be committed.',
    nextSuggestedOutcome: {
      id: 'CM-040-L02',
      title: 'Trace a simple scheduling timeline',
      status: 'Published Lesson',
    },
  },
}
