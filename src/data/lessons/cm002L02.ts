import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM002_L02: LessonDefinition = {
  metadata: {
    id: 'CM-002-L02',
    moduleId: 'CM-002',
    moduleTitle: 'Editor, terminal and browser orientation',
    competencyId: 'DIG-02',
    competencyTitle: 'Navigate a folder using an authorized terminal',
    title: 'Navigating Folders in an Authorized Terminal',
    family: 'Foundations',
    level: 'Absolute Beginner',
    estimatedMinutes: 15,
    estimatedMinutesLabel: '12–15 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-001',
        title: 'File and device literacy',
        status: 'satisfied',
        detail: 'Understanding files, folders, and filesystem hierarchies.',
      },
      {
        id: 'CM-002-L01',
        title: 'Distinguish editor, shell, runtime and browser',
        status: 'satisfied',
        detail: 'Recognizing the terminal shell as an operating system command interpreter.',
      },
    ],
    learningObjectives: [
      'Interpret the command prompt and identify the current working directory.',
      'Navigate into child folders and step upward into parent folders using `cd` and `..`.',
      'List folder contents safely using `dir` in Windows PowerShell and `ls` in Unix environments.',
      'Differentiate between PowerShell aliases and native POSIX commands.',
      'Maintain terminal safety by avoiding destructive deletion flags.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm002l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-002-L02',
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
        title: 'Microsoft Learn: PowerShell Navigation and Working Directory',
        url: 'https://learn.microsoft.com/en-us/powershell/scripting/samples/managing-current-location',
        note: 'Covers Get-Location, Set-Location (cd), and directory listing in modern PowerShell.',
      },
      {
        title: 'The Linux Information Project: The cd and ls Commands',
        url: 'http://www.linfo.org/cd.html',
        note: 'Standard POSIX directory traversal and permission standards.',
      },
    ],
  },

  epigraph: {
    quote: 'The command line is not an archaic relic of the past; it is the most direct, precise instrument for speaking with an operating system.',
    citation: 'Command-Line Literacy Foundation',
  },

  why: {
    context:
      'Many beginners feel anxiety when faced with a plain, black terminal window. Without graphical icons or clickable folders, it is easy to feel lost. However, mastering three basic terminal commands gives you total control over any server, cloud instance, or developer workstation in the world.',
    importance:
      'Every major programming tool—Git version control, package managers like npm or pip, automated test runners, and deployment engines—operates through the terminal. If you cannot navigate to your project directory in the shell, you cannot run your software.',
    successCriteria: [
      'Identify your active directory from the terminal prompt or using `pwd` / `Get-Location`.',
      'Move up one folder level using `cd ..` without error.',
      'List all files and subfolders in your active directory using `dir` or `ls`.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Understanding that files live inside hierarchical folders.',
      'No memorized command-line flags required.',
    ],
    reassurance:
      'Navigating with `cd` and `dir` is completely safe: reading folder names and changing locations will never delete, alter, or damage your files.',
  },

  sections: [
    {
      id: 'sec-prompt-and-cwd',
      title: '1. The Command Prompt and Current Working Directory',
      lead: 'The terminal always executes commands from a specific location called the Current Working Directory.',
      paragraphs: [
        'When you open a terminal, it greets you with a text prompt. On Windows PowerShell, it usually looks like `PS C:\\Users\\Maria>`. On macOS or Linux, it might look like `maria@macbook:~$`.',
        'This prompt tells you where you are standing right now in your computer’s filesystem. In software engineering, this is called the **Current Working Directory (CWD)**. Whenever you run a command or name a file without an absolute path, the terminal looks for it strictly inside this active folder.',
        'To ask the terminal to print your exact current location at any time:\n- In PowerShell: type `Get-Location` or `pwd`\n- In macOS/Linux Bash: type `pwd` (Print Working Directory)',
      ],
      keyTerms: [
        {
          term: 'Current Working Directory (CWD)',
          definition: 'The active directory within the filesystem where the terminal shell is currently operating.',
        },
        {
          term: 'Command Prompt',
          definition: 'The text indicator in a terminal showing the user that the shell is ready to receive input, usually displaying the active username and path.',
        },
      ],
      callout: {
        type: 'analogy',
        title: 'Analogy: You Are Standing in a Room',
        content:
          'Think of the filesystem as a huge house with hundreds of rooms (folders). The current working directory is the room you are currently standing in. If you say "pick up the pencil from the table", someone in the same room can do it. If the pencil is in a different room, you have to walk there first.',
        limitation:
          'Crucial limitation: A human has peripheral vision and can look out a hallway window to see adjacent rooms. A terminal has zero peripheral vision: it only inspects the room you explicitly tell it to examine.',
      },
    },
    {
      id: 'sec-moving-with-cd',
      title: '2. Changing Directories with `cd`',
      lead: 'The `cd` (Change Directory) command moves your terminal into another folder.',
      paragraphs: [
        'To move into a subfolder located directly inside your current room, type `cd` followed by the folder name:\n`cd Projects`\nYour prompt updates to show your new location: `PS C:\\Users\\Maria\\Projects>`.',
        'To step backward or upward into the parent folder, type `cd ..` (with a space before the two dots):\n`cd ..`\nTwo dots (`..`) universally represent the parent directory. Typing `cd ..` brings you back out to `PS C:\\Users\\Maria>`.',
        'If a folder name contains spaces, always wrap it in quotation marks:\n`cd "My Project Files"`\nWithout quotes, the shell treats the space as an argument separator and reports an error.',
      ],
      keyTerms: [
        {
          term: '`cd` (Change Directory)',
          definition: 'The shell command used to navigate to a different directory location.',
        },
        {
          term: 'Parent Directory (`..`)',
          definition: 'A standard filesystem shorthand referring to the directory that directly contains the current directory.',
        },
      ],
    },
    {
      id: 'sec-listing-contents',
      title: '3. Inspecting Folder Contents: `dir` vs. `ls`',
      lead: 'To see what files and subfolders exist in your current room, use directory listing commands.',
      paragraphs: [
        'To view everything inside your current folder:\n\n- On **Windows PowerShell**: Type `dir` (or `Get-ChildItem`). PowerShell displays a formatted table showing file creation dates, lengths in bytes, and filenames.\n- On **macOS / Linux**: Type `ls` (List). It displays the filenames and directories.',
        'PowerShell Compatibility Note: In Windows PowerShell, Microsoft created convenient built-in aliases so that typing `ls` or `pwd` works just like in Linux! However, under the hood, PowerShell is running its native cmdlet `Get-ChildItem`.',
      ],
      keyTerms: [
        {
          term: '`dir` / `ls`',
          definition: 'Shell commands used to list files, folders, and metadata inside a directory.',
        },
        {
          term: 'Shell Alias',
          definition: 'A shortcut name that points to another command or cmdlet within a shell.',
        },
      ],
    },
    {
      id: 'sec-terminal-safety',
      title: '4. Terminal Safety: Avoiding Destructive Commands',
      lead: 'Unlike graphical trash cans, terminal deletions are permanent by default.',
      paragraphs: [
        'In graphical file managers (like Windows Explorer or macOS Finder), deleting a file moves it to the Recycle Bin or Trash, where it can easily be restored.',
        'In the terminal, deletion commands (such as `Remove-Item` on Windows, or `rm` on Unix) permanently erase files from storage without passing through the Trash! Dangerous flags like `rm -rf` or `Remove-Item -Recurse -Force` delete entire directory trees without asking for confirmation.',
        'Safety Invariant: PlacementOS will NEVER instruct you to run recursive force deletion commands on your personal system. Always double-check your current working directory (`pwd`) before issuing any file modification command.',
      ],
    },
  ],

  diagram: {
    id: 'dia-cm002-cd-tree',
    type: 'ascii-flow',
    title: 'Figure 2.2 — Navigating Up and Down a Directory Hierarchy',
    content: `
+-------------------------------------------------------------+
|               ROOT DIRECTORY (C:\\ or /)                      |
|                      |                                      |
|                      v cd Users                             |
|               +--------------+                              |
|               |    Users     |                              |
|               +--------------+                              |
|                 |          ^                                |
|       cd Alex   |          | cd ..                          |
|                 v          |                                |
|               +--------------+                              |
|               |     Alex     |                              |
|               +--------------+                              |
|                      |                                      |
|                      v cd Dev                               |
|               +--------------+                              |
|               |     Dev      |                              |
|               +--------------+                              |
+-------------------------------------------------------------+
`,
    caption:
      'Navigation mechanics: `cd folder` descends deeper into the hierarchy; `cd ..` steps upward to the parent container.',
    ariaLabel:
      'Diagram illustrating a parent folder Users with arrows descending into Maria via cd Maria and ascending back up via cd ..',
    plateLabelEditorial: 'Plate 2.2 — Directory Traversal and Location State Transitions',
  },

  workedExample: {
    id: 'ex-cm002-cd-walkthrough',
    title: 'Worked Example: Navigating into a Web Project Folder',
    context:
      'You just booted your computer and opened PowerShell. You need to reach your portfolio project to start coding.',
    scenario:
      'Initial Prompt: `PS C:\\Users\\Alex>`\nTarget Directory: `C:\\Users\\Alex\\Dev\\portfolio`',
    steps: [
      {
        stepNumber: 1,
        title: 'Verifying Initial Location',
        action: 'Check current location.',
        explanation: 'The prompt says `C:\\Users\\Alex`. Running `pwd` confirms our location.',
        codeOrStructure: 'PS C:\\Users\\Alex> pwd\nPath: C:\\Users\\Alex',
        expectedOutcome: 'Confirmed: currently in user home folder.',
      },
      {
        stepNumber: 2,
        title: 'Listing Available Folders',
        action: 'Run `dir` to see subfolders.',
        explanation: 'We look for our developer folder in the output table.',
        codeOrStructure: 'PS C:\\Users\\Alex> dir\nMode   Name\n----   ----\nd----- Desktop\nd----- Dev\nd----- Documents',
        expectedOutcome: 'Folder `Dev` is visible.',
      },
      {
        stepNumber: 3,
        title: 'Entering the Developer Folder',
        action: 'Run `cd Dev`.',
        explanation: 'Terminal moves into `Dev`. The prompt updates.',
        codeOrStructure: 'PS C:\\Users\\Alex> cd Dev\nPS C:\\Users\\Alex\\Dev>',
        expectedOutcome: 'Working directory is now C:\\Users\\Alex\\Dev.',
      },
      {
        stepNumber: 4,
        title: 'Entering the Project Folder',
        action: 'Run `cd portfolio`.',
        explanation: 'Terminal enters the project root folder.',
        codeOrStructure: 'PS C:\\Users\\Alex\\Dev> cd portfolio\nPS C:\\Users\\Alex\\Dev\\portfolio>',
        expectedOutcome: 'Target reached: ready to inspect files or launch tools.',
      },
    ],
    takeaway:
      'Navigation is a sequence of small, verifiable steps. Check where you are, list what is available, and step forward into your project.',
  },

  misconceptions: [
    {
      id: 'misc-cm002-cd1',
      misconception: 'Typing `cd ..` requires knowing the parent folder’s name.',
      reality:
        'The two dots `..` are a universal shortcut understood by all operating systems. It always steps up to whatever folder contains your current directory without needing to type its name.',
      whyItMatters:
        'Using `..` makes your terminal workflows fast, portable, and error-free.',
    },
    {
      id: 'misc-cm002-cd2',
      misconception: 'The terminal searches your whole drive if you type `cd portfolio` from anywhere.',
      reality:
        'The terminal only looks for `portfolio` inside your Current Working Directory. If you are in `C:\\Windows`, typing `cd portfolio` fails with an error.',
      whyItMatters:
        'You must navigate step-by-step or provide a complete path to reach your files.',
    },
    {
      id: 'misc-cm002-cd3',
      misconception: 'Terminal deletions can be easily undone from the Recycle Bin.',
      reality:
        'Command-line deletions bypass the trash bin on most operating systems by default, immediately freeing the disk sectors.',
      whyItMatters:
        'Never run deletion commands casually or copy deletion commands from untrusted websites.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm002-l02',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-03',
    title: 'Guided Understanding Check: Ascending Directory Hierarchies',
    prompt:
      'Your terminal prompt currently displays:\n`PS C:\\Users\\Student\\Projects\\web-app>`\n\nYou need to move up to `C:\\Users\\Student\\Projects`. Which command achieves this in one step?',
    codeSnippet: 'Current location: C:\\Users\\Student\\Projects\\web-app\nTarget location:  C:\\Users\\Student\\Projects\n\nWhich command moves upward one level?',
    options: [
      {
        id: 'opt-a',
        text: 'cd ..',
        isCorrect: true,
        explanation:
          'Correct! The command `cd ..` instructs the terminal to change directory to the parent folder (`..`), moving you from `web-app` up into `Projects`.',
      },
      {
        id: 'opt-b',
        text: 'cd .',
        isCorrect: false,
        explanation:
          'Incorrect: A single dot `.` represents the CURRENT directory, so `cd .` leaves you in the exact same folder.',
      },
      {
        id: 'opt-c',
        text: 'dir Projects',
        isCorrect: false,
        explanation:
          'Incorrect: `dir` lists folder contents; it does NOT change your working directory.',
      },
      {
        id: 'opt-d',
        text: 'cd /back',
        isCorrect: false,
        explanation:
          'Incorrect: `/back` is not a valid filesystem command or directory indicator.',
      },
    ],
    hint: 'Remember the two-dot shortcut: single dot (.) is here, two dots (..) is one level up.',
    evidenceNote:
      'Educational Check: Formative self-check evaluated in memory for immediate feedback. Does not award persistent mastery credit or modify stored evidence.',
  },

  independentPractice: {
    id: 'prac-cm002-l02',
    version: '1.0.0',
    rubricRevision: '2026-11-03',
    title: 'Independent Practice: Multi-Step Terminal Navigation Audit',
    scenario:
      'A developer is in `C:\\Workspace\\backend\\src`. They need to reach `C:\\Workspace\\frontend\\assets`.\n\nThey issue the following command sequence:\n1. cd ..\n2. cd ..\n3. cd frontend\n4. cd assets',
    codeSnippet: 'Start:  C:\\Workspace\\backend\\src\nStep 1: cd ..\nStep 2: cd ..\nStep 3: cd frontend\nStep 4: cd assets',
    prompt:
      'Trace the working directory after each step. Did the developer successfully reach the target destination?',
    options: [
      {
        id: 'p-opt-a',
        text: 'Yes: Step 1 moved up to `C:\\Workspace\\backend`; Step 2 moved up to `C:\\Workspace`; Step 3 entered `frontend`; Step 4 entered `assets`. Perfect navigation trace.',
        isCorrect: true,
        explanation:
          'Correct! Step 1 moved up one level to `backend`. Step 2 moved up to `Workspace`. From `Workspace`, step 3 descended into `frontend`, and step 4 descended into `assets`. The final location is exactly `C:\\Workspace\\frontend\\assets`.',
      },
      {
        id: 'p-opt-b',
        text: 'No: Step 2 exited the computer storage drive completely.',
        isCorrect: false,
        explanation:
          'Incorrect: Stepping up from `backend` reaches `Workspace`, which is still two levels below the drive root `C:\\`.',
      },
      {
        id: 'p-opt-c',
        text: 'No: The command `cd ..` cannot be used twice in succession.',
        isCorrect: false,
        explanation:
          'Incorrect: `cd ..` can be used as many times as needed to navigate up the folder tree.',
      },
      {
        id: 'p-opt-d',
        text: 'No: The terminal ended up in `C:\\Workspace\\backend\\frontend`.',
        isCorrect: false,
        explanation:
          'Incorrect: Two `cd ..` commands moved completely out of `backend` before entering `frontend`.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Accurately calculates working directory state transitions across consecutive `cd ..` commands.',
        'Tracks ascending and descending folder tree movements without skipping parent levels.',
        'Verifies final target path match against initial destination requirement.',
      ],
      evidenceMethod: 'Unfamiliar worked response with conceptual justification rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Educational Practice: Evaluated in memory for learner self-reflection. Verified independent evidence is recorded through persistent local events in later milestones.',
  },

  recap: {
    summaryPoints: [
      'The Current Working Directory (CWD) is the folder where your terminal is currently located.',
      'Check your location with `pwd` or `Get-Location`.',
      'Use `cd foldername` to enter a child directory and `cd ..` to move to the parent directory.',
      'Use quotes if folder names contain spaces: `cd "my folder"`.',
      'List files with `dir` (PowerShell) or `ls` (Unix/macOS).',
      'Terminal deletions are permanent; avoid recursive force deletion commands.',
    ],
    deliberatePracticePrompt:
      'Open your terminal. Run `pwd` to check your starting folder. Move up one folder with `cd ..`, list its contents with `dir` or `ls`, and then `cd` back into your original folder.',
    nextSuggestedOutcome: {
      id: 'CM-002-L03',
      title: 'Find a file and interpret its absolute and relative paths',
      status: 'Published Lesson',
    },
  },
}
