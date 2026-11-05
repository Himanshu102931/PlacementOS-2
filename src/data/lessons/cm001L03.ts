import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM001_L03: LessonDefinition = {
  metadata: {
    id: 'CM-001-L03',
    moduleId: 'CM-001',
    moduleTitle: 'File and device literacy',
    competencyId: 'DIG-01',
    competencyTitle: 'Navigate files folders extensions downloads and safe backups',
    title: 'Copy, Rename, and Safe Project Backups',
    family: 'Foundations',
    level: 'Absolute Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-001-L01',
        title: 'Locate and organize a project folder on a computer',
        status: 'satisfied',
        detail: 'Understanding project root folders and relative path hierarchies provides the foundation for project copying and backup storage.',
      },
      {
        id: 'CM-001-L02',
        title: 'Filenames, Extensions, and File Types',
        status: 'satisfied',
        detail: 'Understanding extensions and hidden files ensures that all configuration and source files are captured in backups.',
      },
    ],
    learningObjectives: [
      'Distinguish between copying (byte duplication) and moving/renaming (metadata pointer updates).',
      'Safely execute non-destructive project backups without causing accidental overwrites or filename collisions.',
      'Identify critical hidden project files (such as .gitignore) and ensure they are preserved during copy and archive operations.',
      'Verify backup completeness by auditing file counts, directory trees, and entry point files before relying on an archive.',
      'Safely restore a project from a verified backup and understand the 3-2-1 backup strategy versus version control (Git).',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm001l03-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-001-L03',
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
        title: 'CISA Cybersecurity Tip: Protecting Your Data With Safe Backups',
        url: 'https://www.cisa.gov/news-events/news/protecting-your-data-backups',
        note: 'Covers the industry-standard 3-2-1 backup architecture and data preservation practices.',
      },
      {
        title: 'IEEE Std 1003.1-2024 (POSIX): Standard Utilities cp, mv, and tar',
        url: 'https://pubs.opengroup.org/onlinepubs/9799919799/utilities/cp.html',
        note: 'Formal specification for non-destructive copying, overwrite safety flags, and directory recursion.',
      },
      {
        title: 'Pro Git Book (Chacon & Straub): About Version Control',
        url: 'https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control',
        note: 'Differentiates local snapshots, centralized backups, and distributed version control.',
      },
    ],
  },

  epigraph: {
    quote: 'There are two types of computer users: those who have lost data, and those who are about to lose data.',
    citation: 'Classic Computing Axiom',
  },

  why: {
    context:
      'Writing software is an iterative process of experimentation. You add a new feature, refactor existing functions, or update external libraries. But experimentation involves risk: a single misplaced command, a failed software upgrade, or a accidental folder deletion can instantly erase hours or weeks of focused work.',
    importance:
      'Professional engineers do not rely on luck. Before performing major code modifications, trying risky experiments, or switching development environments, they create structured, isolated backups. Knowing how operating systems duplicate data, avoiding overwrite collisions, and testing that backups can actually be restored is the hallmark of a disciplined software engineer.',
    successCriteria: [
      'Perform a complete, self-contained project backup outside the active project tree.',
      'Check file counts and directory sizes between source and target to verify integrity.',
      'Restore a project to a clean working state when an experiment fails.',
      'Differentiate between a local folder copy, a Git commit history, and an independent physical backup.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Comfort navigating folders and viewing files on your operating system.',
      'Knowledge of project roots (CM-001-L01) and file extensions (CM-001-L02).',
      'No programming language experience or destructive shell commands required.',
    ],
    reassurance:
      'All backup concepts and examples in this lesson are completely safe and non-destructive. We use small, disposable sample folders so you can practice copying and restoring without touching any of your personal files.',
  },

  sections: [
    {
      id: 'sec-copy-vs-move',
      title: '1. Copying vs. Moving: What the Operating System Actually Does',
      lead: 'Copying duplicates data bytes; moving relocates a directory entry without creating a safety duplicate.',
      paragraphs: [
        'When you copy a file or folder, the operating system reads the sequence of bytes from the source location on your storage drive and writes a brand-new, independent duplicate sequence of bytes to the destination location. You now have two separate copies. Changes made to one copy will never affect the other.',
        'When you move a file (or rename it), the operating system does NOT create duplicate data if the destination is on the same drive. Instead, it simply updates its internal filesystem index (the directory table) to point the file name to a new location. Moving takes only a fraction of a millisecond because no bytes are duplicated.',
        'A critical beginner mistake is assuming that renaming a folder creates a backup. If you rename `my-project` to `my-project-backup`, you still have only ONE copy of your data on disk. If that folder is accidentally deleted or corrupted, all your work is permanently gone.',
      ],
      keyTerms: [
        {
          term: 'Copy',
          definition: 'An operation that duplicates bytes from a source into a new, independent destination file or folder.',
        },
        {
          term: 'Move',
          definition: 'An operation that relocates a file or folder to a new path without duplicating the underlying data bytes.',
        },
        {
          term: 'Rename',
          definition: 'A specific form of moving where a file or folder receives a new name within the same directory.',
        },
      ],
    },
    {
      id: 'sec-collision-overwrite',
      title: '2. Filename Collisions and the Overwrite Hazard',
      lead: 'When copying files, destination name collisions risk permanently overwriting existing work.',
      paragraphs: [
        'A collision occurs when you copy a file named `main.py` into a destination folder that already contains a file named `main.py`.',
        'In graphical file managers (like Windows File Explorer or macOS Finder), the operating system typically pauses and asks: "Do you want to replace the file in the destination, skip this file, or compare info for both?"',
        'In command-line terminals, however, utilities like `cp` or `copy` can overwrite files silently unless passed the interactive `-i` flag! Once a file is overwritten on disk by a copy command, the previous data is replaced. There is no "Undo" or Recycle Bin recovery for terminal overwrite operations.',
      ],
      callout: {
        type: 'analogy',
        title: 'Analogy: The Office Filing Cabinet vs. The Shredder Table',
        content:
          'Imagine photocopying an important lease agreement. You take the freshly printed copy and walk over to a filing cabinet drawer labeled "Archives". If that drawer already has a document in the front slot, and you drop your new copy directly into the slot after throwing the old one away, the old document is gone forever.',
        limitation:
          'In a physical office, two papers can physically stack on top of each other in the same folder. On a computer storage disk, two files in the same folder CANNOT share the exact same name. The filesystem enforces unique names per directory; an overwrite completely replaces the previous file.',
      },
    },
    {
      id: 'sec-hidden-dotfiles',
      title: '3. Hidden Files and Project Configurations (Dotfiles)',
      lead: 'Crucial project configuration files start with a period and are often missed by casual copy operations.',
      paragraphs: [
        'In software development, configuration files frequently begin with a leading period (`.`), such as `.gitignore` (which tells Git which temporary files to ignore), `.editorconfig` (which sets coding style), and `.env` (which holds environment settings).',
        'Operating systems treat filenames starting with a dot as hidden files. If your file manager or copy command is not configured to show and copy hidden items, copying a project folder manually can result in an incomplete clone missing these essential files.',
        'When creating project backups, always confirm that hidden files are enabled so your backup captures the entire working environment.',
      ],
      keyTerms: [
        {
          term: 'Dotfile',
          definition: 'A configuration or metadata file whose name begins with a period (.) and is hidden by default in operating systems.',
        },
        {
          term: 'Backup Completeness',
          definition: 'The state where an archive contains 100% of the source files, subfolders, and hidden configurations necessary to rebuild the project.',
        },
      ],
    },
    {
      id: 'sec-backup-walkthrough',
      title: '4. The Anatomy of a Safe Project Backup Walkthrough',
      lead: 'A safe project backup is isolated, timestamped, and stored completely outside the active working folder.',
      paragraphs: [
        'Follow this disciplined three-step structure whenever creating a project backup:',
        'Step 1: Choose a dedicated backup directory located OUTSIDE your active project. For example, if your project is at `projects/weather-app/`, do NOT create a folder named `projects/weather-app/backup/`! That pollutes your working directory. Instead, create `backups/weather-app/`.',
        'Step 2: Use clear, chronological timestamp labels. Suffix the backup folder name with the date and version, such as `weather-app_2026-11-03_v1`. This prevents naming collisions and lets you pinpoint exactly when each snapshot was created.',
        'Step 3: Copy the entire project root folder as a single unit so all relative paths between subfolders remain intact.',
      ],
    },
    {
      id: 'sec-verify-restore',
      title: '5. Verification and Restoration: Testing Your Lifeboat',
      lead: 'An untested backup is merely a wish. You must verify and practice restoration before disaster strikes.',
      paragraphs: [
        'Never assume a backup succeeded just because the progress bar finished. Perform two quick verification checks:',
        '1. File Count & Size Check: Right-click the source project folder and select Properties (or Get Info). Note the total file count and size. Do the same for your newly created backup folder. The numbers should match exactly.',
        '2. Spot-Check Key Entry Points: Open the backup folder and confirm that core entry files (like `index.html` or `main.py`) and hidden files (like `.gitignore`) are present and non-empty.',
        'To restore a project when an experiment breaks your active code:',
        'First, rename or archive the broken working folder to `weather-app_broken_experiment` (never delete it immediately, in case you need to retrieve a snippet). Then, copy the clean backup folder back to your active `projects/` directory and rename it to `weather-app`. Open it and verify that the application runs cleanly.',
      ],
    },
    {
      id: 'sec-strategy-321',
      title: '6. The 3-2-1 Strategy and Version Control (Git)',
      lead: 'Local folder copies are convenient, but resilient data protection requires the 3-2-1 backup standard.',
      paragraphs: [
        'The cybersecurity industry adheres to the 3-2-1 Backup Rule:',
        '• 3 Copies of Data: Maintain your primary working copy plus two distinct backups.',
        '• 2 Different Media Types: Store copies on two different storage technologies (e.g., your computer internal SSD and an external USB hard drive). If your computer drive suffers electrical failure, the external drive survives.',
        '• 1 Copy Off-Site: Keep at least one copy in a different physical location or cloud storage provider to protect against laptop loss, theft, or physical damage.',
        'What about Git? Beginners often ask: "If I use Git, do I still need backups?" Git is an exceptional version control tool for tracking line-by-line changes and collaborating. However, a local Git repository on your laptop is still on that same single hard drive. If the laptop is lost, the Git history is lost with it. Professional developers use Git for versioning AND push to remote repositories or external drives for true backup redundancy.',
      ],
    },
  ],

  technicalNotes: [
    {
      id: 'note-timestamps',
      number: '3.1',
      title: 'Preserving Metadata and Timestamps',
      content:
        'Standard file copy operations often assign the current moment as the "date created" for copied files. Advanced command-line tools like `cp -p` (POSIX) or `robocopy` (Windows) preserve original creation timestamps and file permissions, which is critical for build tools that recompile code based on file modification times.',
    },
    {
      id: 'note-archive-formats',
      number: '3.2',
      title: 'Compressed Archives (.zip vs .tar.gz)',
      content:
        'Instead of copying loose folders, developers often bundle backups into a single compressed file. On Windows, `.zip` is universal. On Linux and macOS, `.tar.gz` (a tar archive compressed with gzip) is standard. A single archive file is faster to transfer over networks and ensures that partial file copy errors cannot silently leave files behind.',
    },
    {
      id: 'note-accidental-bloat',
      number: '3.3',
      title: 'Excluding Temporary Cache Directories',
      content:
        'Modern development projects contain massive generated directories that should NOT be backed up, such as `node_modules/` in JavaScript or `__pycache__/` in Python. These can contain tens of thousands of temporary files that can be re-installed in seconds with package managers.',
    },
  ],

  workedExample: {
    id: 'ex-backup-restore-walkthrough',
    title: 'Worked Example: Creating, Verifying, and Restoring a Project Snapshot',
    context:
      'You are about to rewrite the styling of your website project `portfolio-v1/` and want a guaranteed safety snapshot.',
    scenario:
      'Source Project Directory:\nprojects/portfolio-v1/\n├── .gitignore\n├── index.html\n├── styles/\n│   └── main.css\n└── assets/\n    └── logo.png\n\nTotal: 4 files, 2 directories.',
    steps: [
      {
        stepNumber: 1,
        title: 'Creating an External Backup Directory',
        action: 'Navigate to your dedicated backup location and create a timestamped folder.',
        explanation:
          'Create `backups/portfolio-v1_2026-11-03_pre-redesign/` completely outside of `projects/portfolio-v1/`.',
        codeOrStructure: 'Destination: backups/portfolio-v1_2026-11-03_pre-redesign/',
        expectedOutcome: 'A clean, isolated destination ready to receive copied data.',
      },
      {
        stepNumber: 2,
        title: 'Executing the Copy Operation',
        action: 'Copy all contents from `projects/portfolio-v1/` into the backup destination.',
        explanation:
          'Ensure hidden files (including `.gitignore`) are selected. The operating system duplicates all bytes.',
        codeOrStructure: 'Copy: projects/portfolio-v1/*  -->  backups/portfolio-v1_2026-11-03_pre-redesign/',
        expectedOutcome: 'All 4 files and 2 subdirectories exist independently in the backup folder.',
      },
      {
        stepNumber: 3,
        title: 'Verifying Backup Integrity',
        action: 'Audit file count and test the entry point in the backup.',
        explanation:
          'Check that the backup folder reports exactly 4 files. Open `index.html` from the backup folder in a browser to confirm it displays the logo and styling correctly.',
        codeOrStructure: 'Verification Audit: Source: 4 files | Backup: 4 files (Matches 100%)',
        expectedOutcome: 'Integrity confirmed. The backup is an authentic, functioning replica.',
      },
      {
        stepNumber: 4,
        title: 'Simulating a Failure and Restoring',
        action: 'Your redesign experiment breaks `main.css`. Restore from the backup.',
        explanation:
          'Rename the damaged project to `portfolio-v1_broken`. Copy `backups/portfolio-v1_2026-11-03_pre-redesign/` back to `projects/portfolio-v1/`.',
        codeOrStructure: 'Restore: backups/portfolio-v1_...  -->  projects/portfolio-v1/',
        expectedOutcome: 'Clean working version restored in under 30 seconds with zero lost data.',
      },
    ],
    takeaway:
      'Backing up takes seconds, but saves hours of frustration. Always back up before starting destructive or structural changes.',
  },

  misconceptions: [
    {
      id: 'misc-backup-inside-project',
      misconception: 'Creating a folder called "backup" inside my project root is a good place to keep backups.',
      reality:
        'Storing backups inside your project root causes severe problems: it pollutes your relative paths, doubles your project size, and accidentally gets tracked by version control systems and uploaded to web servers.',
      whyItMatters:
        'Always store backups in a completely separate folder outside your active project workspace.',
    },
    {
      id: 'misc-git-replaces-backup',
      misconception: 'If I initialize a Git repository, I never need to make backups.',
      reality:
        'Git is a version control tool, not an off-device backup. If your laptop hard drive fails, your laptop is stolen, or you accidentally delete the entire project folder, the local Git history is destroyed along with your code.',
      whyItMatters:
        'Use Git for tracking development changes AND push to remote repositories or external drives to satisfy the 3-2-1 backup standard.',
    },
    {
      id: 'misc-untested-backup-safe',
      misconception: 'If the copy progress bar finished with no errors, the backup is 100% guaranteed to work.',
      reality:
        'Files may have been open in another program and copied as empty zero-byte files, hidden configuration dotfiles may have been skipped, or permissions may have changed.',
      whyItMatters:
        'Always verify file counts and test opening key entry files before assuming an archive is safe.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm001-l03',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-03',
    title: 'Guided Understanding Check: Safe Project Backup Practices',
    prompt:
      'You are working on a web project located at `projects/web-store/`. You are about to refactor the entire payment processing code. Which of the following represents the safest, technically sound backup procedure?',
    options: [
      {
        id: 'opt-a',
        text: 'Create a new folder inside your project called `projects/web-store/backup_today/` and copy your files into it.',
        isCorrect: false,
        explanation:
          'Incorrect: Storing backups inside the project root pollutes the workspace, bloats version control, and risks recursive copy loops.',
      },
      {
        id: 'opt-b',
        text: 'Rename the folder to `projects/web-store-backup/` and immediately start editing the code in that same folder.',
        isCorrect: false,
        explanation:
          'Incorrect: Renaming moves the directory pointer; it does not duplicate data. You still have only one copy of the files.',
      },
      {
        id: 'opt-c',
        text: 'Create a separate timestamped folder outside the project at `backups/web-store_2026-11-03/`, copy all files including hidden dotfiles, and verify that the file count matches the source.',
        isCorrect: true,
        explanation:
          'Correct! Storing the snapshot outside the active workspace prevents clutter, timestamping provides clear chronological reference, including dotfiles preserves full configuration, and verifying the file count ensures complete integrity.',
      },
      {
        id: 'opt-d',
        text: 'Delete the `styles/` folder so the project uses less disk space during the copy operation.',
        isCorrect: false,
        explanation:
          'Incorrect: Deleting project files destroys assets. Backups should capture the complete, working project.',
      },
    ],
    hint: 'Where should a backup live relative to the project root? Does renaming create duplicate data? What check confirms nothing was missed?',
    evidenceNote:
      'Formative Practice: Evaluated locally in session memory. Self-reported practice checks have no competency evidence tier.',
  },

  independentPractice: {
    id: 'prac-cm001-l03',
    version: '1.0.0',
    rubricRevision: '2026-11-03',
    title: 'Independent Practice: Diagnosing a Failed Backup and Incomplete Restore',
    scenario:
      'A developer creates a backup of a Python web application by dragging the project folder to an external USB thumb drive. Two days later, after their computer hard drive fails, they purchase a new computer and copy the backup from the thumb drive to their new machine.\n\nWhen they run their application, it immediately crashes with: "Error: .env configuration file not found". They inspect the thumb drive backup and discover that the `.env` file (containing database passwords) is missing, even though it was present on their old machine.',
    prompt:
      'Why was the `.env` file missing from the backup, and what rule of safe backups was violated?',
    options: [
      {
        id: 'p-opt-a',
        text: 'The developer used default file manager settings that concealed hidden dotfiles (files starting with a period), so `.env` was skipped during manual selection. Furthermore, the developer violated the verification rule by failing to audit file counts before disaster occurred.',
        isCorrect: true,
        explanation:
          'Correct diagnosis! Files starting with a period are hidden by default in operating systems. When selecting files manually without enabling hidden files, dotfiles are omitted. Verifying the backup immediately after creation would have exposed the missing file before the primary drive failed.',
      },
      {
        id: 'p-opt-b',
        text: 'Files ending in `.env` automatically delete themselves after 24 hours on USB storage drives.',
        isCorrect: false,
        explanation:
          'Incorrect: Storage drives do not automatically delete files based on file extensions.',
      },
      {
        id: 'p-opt-c',
        text: 'Python applications cannot run on external thumb drives because USB ports prohibit code execution.',
        isCorrect: false,
        explanation:
          'Incorrect: USB drives hold standard filesystem data; the crash was caused strictly by the missing configuration file.',
      },
      {
        id: 'p-opt-d',
        text: 'The developer should have renamed `.env` to `.env.exe` so the operating system would preserve it as an executable.',
        isCorrect: false,
        explanation:
          'Incorrect: Mislabeling a configuration text file as an executable is dangerous and would break the application loader.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Identifies that filenames with a leading period are treated as hidden dotfiles by operating systems.',
        'Explains how hidden files can be inadvertently omitted during selective copy operations.',
        'Recognizes that verifying backup completeness (file counts and critical configurations) immediately after creation is mandatory.',
      ],
      evidenceMethod: 'Independent scenario evaluation with failure-mode analysis rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, Tier 2 Self-Checked Practice)',
    },
    evidenceNote:
      'Formative Check: Recorded locally in session memory as Tier 2 Self-Checked Practice.',
  },

  recap: {
    summaryPoints: [
      'Copying duplicates data bytes; moving or renaming updates directory pointers without duplicating data.',
      'Always store project backups in a separate directory OUTSIDE the active working project.',
      'Label backups with clear chronological timestamps (e.g., project_2026-11-03_v1) to avoid accidental overwrites.',
      'Ensure hidden files (dotfiles like .gitignore and .env) are visible and included in your copies.',
      'Verify backups immediately by auditing file counts and spot-checking entry point files.',
      'Follow the 3-2-1 strategy: 3 copies of data, on 2 different media types, with 1 copy off-site.',
    ],
    deliberatePracticePrompt:
      'Create a disposable practice folder on your computer named `backup-test`. Inside it, create two files: `notes.txt` and `.sample-config`. Now practice making a timestamped copy of this folder into a separate `my-backups` directory. Verify that both files (including the hidden dotfile) made it across cleanly.',
    nextSuggestedOutcome: {
      id: 'CM-002-L01',
      title: 'Distinguish editor, shell, runtime and browser',
      status: 'Published Lesson',
    },
  },
}
