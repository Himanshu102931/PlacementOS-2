import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM001_L01: LessonDefinition = {
  metadata: {
    id: 'CM-001-L01',
    moduleId: 'CM-001',
    moduleTitle: 'File and device literacy',
    competencyId: 'DIG-01',
    competencyTitle: 'Navigate files folders extensions downloads and safe backups',
    title: 'Files, Folders, and Project Organization',
    family: 'Foundations',
    level: 'Absolute Beginner',
    estimatedMinutes: 15,
    estimatedMinutesLabel: '12–15 minutes (estimated)',
    prerequisites: [
      {
        id: 'NONE',
        title: 'Zero prior computing knowledge required',
        status: 'satisfied',
        detail: 'This is the canonical entry point to computer science foundations.',
      },
    ],
    learningObjectives: [
      'Understand why software projects require a dedicated, self-contained project root folder.',
      'Differentiate between absolute filesystem paths and relative project paths.',
      'Predict how relative path navigation (current directory and parent directory) resolves between project files.',
      'Avoid common beginner directory pitfalls such as scattered downloads and spaces in filenames that complicate terminal workflows.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm001l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-001-L01',
      sourceDocumentRef: 'docs/research-baseline/02_SPECIFICATIONS/data/CURRICULUM_427_LEAF_OUTLINES.csv',
      authoringMethod: 'structured_manual',
      license: 'CC-BY-4.0 (Original Educational Material)',
      rightsAttribution: 'PlacementOS Curriculum Working Group',
    },
    lastReviewed: '2026-11-02',
    author: 'PlacementOS Curriculum Working Group',
    license: 'CC-BY-4.0 (Original Educational Material)',
    references: [
      {
        title: 'ACM/IEEE CS2023 Curriculum Guidelines: Foundations & System Fundamentals',
        url: 'https://csed.acm.org/knowledge-areas/',
        note: 'Covers core device literacy, filesystem hierarchies, and execution context.',
      },
      {
        title: 'MDN Web Docs: Dealing with files and paths',
        url: 'https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/Dealing_with_files',
        note: 'Authoritative guide on relative file path resolution for web projects.',
      },
    ],
  },

  epigraph: {
    quote: 'A place for everything, and everything in its place.',
    citation: 'Traditional Engineering Maxim',
  },

  why: {
    context:
      'When new programmers start writing code, the most frequent failure is not complex mathematical logic or intricate language syntax. It is a missing file error. A browser fails to show an image, a Python script reports `FileNotFoundError`, or a stylesheet fails to load.',
    importance:
      'Computers do not guess where your files live. Every tool you will ever use—compilers, text editors, Git, terminal shells, and web servers—locates resources strictly through structured directory paths. Organizing your code inside a disciplined project folder is the foundational habit upon which all professional software engineering rests.',
    successCriteria: [
      'Identify the project root folder for any multi-file workspace.',
      'Correctly construct relative paths using `./` and `../` notation.',
      'Explain why saving code randomly on the Desktop or in the Downloads folder breaks portability.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic ability to use a keyboard, mouse, or touchscreen.',
      'No programming language experience or terminal commands required.',
    ],
    reassurance:
      'If you have never opened a terminal, edited HTML, or written a line of Python, you are in the right place. Every technical term introduced here is defined immediately in plain language.',
  },

  sections: [
    {
      id: 'sec-foundations',
      title: '1. Files, Folders, and the Filesystem Tree',
      lead: 'Every computer stores information as files inside a hierarchical tree of folders.',
      paragraphs: [
        'A file is a named collection of bytes stored on permanent storage (such as a hard drive or solid-state drive). Whether it is a text file containing Python code, a stylesheet containing design rules, or an image file, it has a name, a location, and an extension that hints at its format.',
        'A folder (often called a directory in software engineering) is a special filesystem record whose purpose is to hold files and other folders. Because folders can contain subfolders, computer filesystems form an upside-down tree: starting from a single system root drive and branching outward into thousands of specific locations.',
      ],
      keyTerms: [
        {
          term: 'File',
          definition: 'A named sequence of bytes stored permanently on a storage device.',
        },
        {
          term: 'Directory (Folder)',
          definition: 'A container within a filesystem that groups files and other directories hierarchically.',
        },
        {
          term: 'Filesystem Tree',
          definition: 'The overall organizational hierarchy of files and folders spanning from the storage root to individual documents.',
        },
      ],
    },
    {
      id: 'sec-project-root',
      title: '2. The Concept of the Project Root Folder',
      lead: 'A project root folder is the single top-level container that holds everything belonging to a specific piece of software.',
      paragraphs: [
        'When you create a software project—whether it is a simple website or an entire operating system—you do not scatter its files across different folders on your computer. Instead, you create one dedicated folder called the Project Root.',
        'Inside this root folder, you place all source code files, media assets (like images and sounds), stylesheets, and configuration settings. When you share your project with a teammate, move it to another computer, or upload it to a web hosting server, you copy the root folder as a single unit. Because all internal references are relative to that folder, the project continues to work without missing pieces.',
      ],
      callout: {
        type: 'analogy',
        title: 'Analogy: The Mobile Office Box vs. Fixed Room Addresses',
        content:
          'Imagine packaging everything required for a new business branch into a single shipping container. Inside the container, you label desks and shelves relative to the container entrance ("Shelf 2 on the Left"). No matter which city that container is shipped to, anyone stepping inside finds the documents exactly where expected.',
        limitation:
          'Crucial limitation: In a physical container, a human can notice a misplaced folder on the floor and pick it up. A computer program cannot. If an asset is misnamed or placed outside the project root, the computer has zero peripheral vision or intuition; it will fail immediately with a "File Not Found" error.',
      },
    },
    {
      id: 'sec-paths',
      title: '3. Absolute Paths vs. Relative Paths',
      lead: 'Software connects files using paths. Understanding the difference between absolute and relative paths is essential.',
      paragraphs: [
        'An absolute path specifies the complete, unambiguous location of a file starting from the very top of your operating system drive. On Windows, this might look like `C:\\Users\\Maria\\Projects\\portfolio\\index.html`. On macOS or Linux, it might look like `/Users/maria/projects/portfolio/index.html`.',
        'While absolute paths work on your own machine today, they are fragile. If you send that project to a colleague named Alex, their computer will not have a `C:\\Users\\Maria` folder! The project immediately breaks.',
        'A relative path, by contrast, describes how to navigate from the current file\'s folder to the target file. It never mentions your username or your hard drive letter. It only describes the steps through the local project folders: "look inside the `images` folder" or "step up one level to the parent folder".',
      ],
      keyTerms: [
        {
          term: 'Absolute Path',
          definition: 'A file path that begins at the filesystem storage root (e.g., C:\\ on Windows or / on Linux) and specifies the exact location regardless of the current working directory.',
        },
        {
          term: 'Relative Path',
          definition: 'A file path that specifies a target location relative to the directory where the current file is executing or being viewed.',
        },
        {
          term: 'Current Directory (`.`)',
          definition: 'A single dot (`./`) representing the folder where the current document or script is currently situated.',
        },
        {
          term: 'Parent Directory (`..`)',
          definition: 'Two dots (`../`) representing the folder directly above the current directory in the hierarchy.',
        },
      ],
    },
  ],

  technicalNotes: [
    {
      id: 'note-root',
      number: '1.1',
      title: 'The Filesystem Root',
      content:
        'In operating systems derived from Unix, the root is written as a single slash `/`. Windows distinguishes multiple drive roots using letters like `C:\\` or `D:\\`.',
    },
    {
      id: 'note-multics',
      number: '1.2',
      title: 'Multics Heritage',
      content:
        'The dot notation (`.` for current, `..` for parent) was introduced by the Multics operating system in the late 1960s and adopted by Unix in 1971. It remains standard across all modern operating systems.',
    },
    {
      id: 'note-slashes',
      number: '1.3',
      title: 'Forward Slash Universality',
      content:
        'While Windows internally supports backslashes (`\\`), the Internet and web browsers strictly mandate forward slashes (`/`) in URLs and relative links.',
    },
    {
      id: 'note-zero-goal',
      number: '1.4',
      title: 'Foundations Portability',
      content:
        'Foundations study is deliberately self-contained. Mastery of directory organization enables all paths—web development, systems programming, and data science alike.',
    },
  ],

  diagram: {
    id: 'dia-project-structure',
    title: 'Figure 1.1: Project Root Directory and Relative Path Resolution',
    type: 'project-structure',
    caption:
      'The project root folder `portfolio-site/` contains `index.html` at its top level, with subdirectories for `styles/` and `assets/`. Files resolve relative paths by either looking downward into subfolders (`assets/profile.svg`) or stepping upward to parent directories (`../assets/profile.svg`).',
    ariaLabel:
      'Hierarchical tree diagram showing a project root folder named portfolio-site containing index.html, a styles folder containing style.css, and an assets folder containing profile.svg, with arrows demonstrating relative path resolution between them.',
    plateLabelEditorial: 'Plate 1.1 — The Anatomy of a Self-Contained Project Workspace',
  },

  workedExample: {
    id: 'ex-relative-path-trace',
    title: 'Worked Example: Resolving Paths Across Project Subfolders',
    context:
      'You are building a personal portfolio site with three files organized in clean folders.',
    scenario:
      'Here is the directory structure on disk:\n\nportfolio-site/\n├── index.html\n├── styles/\n│   └── style.css\n└── assets/\n    └── avatar.png',
    steps: [
      {
        stepNumber: 1,
        title: 'Linking an asset from the root document',
        action: 'In `index.html`, display the avatar image.',
        explanation:
          'Because `index.html` lives directly in the `portfolio-site/` root folder, it can see the `assets/` subfolder directly beside it. To reach `avatar.png`, it names the subfolder followed by a forward slash and the filename.',
        codeOrStructure: '<img src="assets/avatar.png" alt="Profile avatar">',
        expectedOutcome:
          'Path resolves to `portfolio-site/assets/avatar.png`. The image displays correctly.',
      },
      {
        stepNumber: 2,
        title: 'Linking the stylesheet from the root document',
        action: 'In `index.html`, link the CSS stylesheet.',
        explanation:
          'Similarly, `styles/` is directly visible from `portfolio-site/`. The relative path descends into `styles/` to find `style.css`.',
        codeOrStructure: '<link rel="stylesheet" href="styles/style.css">',
        expectedOutcome:
          'Path resolves to `portfolio-site/styles/style.css`. Styles load cleanly.',
      },
      {
        stepNumber: 3,
        title: 'Referencing an asset from inside a subfolder (Stepping Up)',
        action: 'In `styles/style.css`, set `avatar.png` as a background pattern.',
        explanation:
          'The file `style.css` is currently inside `portfolio-site/styles/`. If it wrote `assets/avatar.png`, the browser would look for `portfolio-site/styles/assets/avatar.png`, which does NOT exist!\n\nTo find the image, `style.css` must first step UP one level into `portfolio-site/` using `../`. From there, it can step DOWN into `assets/avatar.png`.',
        codeOrStructure: 'background-image: url("../assets/avatar.png");',
        expectedOutcome:
          'The `../` steps up to `portfolio-site/`, and `assets/avatar.png` finds the image. Path resolves successfully.',
      },
    ],
    takeaway:
      'Relative paths are always calculated from the location of the file making the reference, not from your personal viewpoint or the root of the hard drive.',
  },

  misconceptions: [
    {
      id: 'misc-1',
      misconception: 'Saving all project files on the Desktop or in Downloads is fine for beginners.',
      reality:
        'Desktop and Downloads folders contain unrelated files, installers, and automatic system backups. When files are scattered, version control systems cannot track your work, and moving the project breaks every file reference.',
      whyItMatters:
        'Always create a dedicated project folder (e.g. `projects/my-first-app`) before creating your first file.',
    },
    {
      id: 'misc-2',
      misconception: 'The web browser or programming language will search my computer if a path is slightly wrong.',
      reality:
        'Software engines execute paths literally. If an image is in `assets/logo.png` but you write `logo.png`, the computer only checks the current folder and immediately gives up with an error.',
      whyItMatters:
        'Precise spelling, correct casing, and exact folder hierarchies are mandatory in software engineering.',
    },
    {
      id: 'misc-3',
      misconception: 'Using spaces in folder names like "My Project Files" causes no problems.',
      reality:
        'Modern filesystems permit spaces in names, but command-line terminals and web URLs treat spaces as delimiters (separators between distinct commands or parameters). In a shell or web address, a space in a path requires quotes or URL-escaping (`%20`), which frequently introduces subtle bugs.',
      whyItMatters:
        'Professional developers use lowercase letters and hyphens or underscores (e.g., `my-portfolio` or `project_files`) to make tool automation frictionless.',
    },
  ],

  guidedCheck: {
    id: 'chk-relative-path',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-02',
    title: 'Guided Understanding Check: Navigating Between Folders',
    prompt:
      'Consider the following project directory tree on a developer’s computer:\n\nlearning-app/\n├── index.html\n├── scripts/\n│   └── main.js\n└── data/\n    └── config.json\n\nYou are writing code inside `scripts/main.js` and need to read data from `config.json`. Which relative path correctly points to the configuration file?',
    codeSnippet: 'learning-app/\n├── index.html\n├── scripts/\n│   └── main.js   <-- You are here\n└── data/\n    └── config.json  <-- Target file',
    options: [
      {
        id: 'opt-a',
        text: 'data/config.json',
        isCorrect: false,
        explanation:
          'Incorrect: Because `main.js` is inside the `scripts/` folder, writing `data/config.json` looks for `learning-app/scripts/data/config.json`, which does not exist.',
      },
      {
        id: 'opt-b',
        text: '../data/config.json',
        isCorrect: true,
        explanation:
          'Correct! The `../` prefix instructs the filesystem to step up out of `scripts/` into `learning-app/`. From the project root, `data/config.json` enters the `data/` folder and successfully locates `config.json`.',
      },
      {
        id: 'opt-c',
        text: './config.json',
        isCorrect: false,
        explanation:
          'Incorrect: `./config.json` looks in the same folder where `main.js` lives (`learning-app/scripts/config.json`), where no such file exists.',
      },
      {
        id: 'opt-d',
        text: '/learning-app/data/config.json',
        isCorrect: false,
        explanation:
          'Incorrect: A leading single slash `/` creates a root-relative or drive-absolute path, which attempts to start from the root of the computer’s storage rather than the portable project root.',
      },
    ],
    hint: 'Ask yourself: What folder is main.js currently sitting in? What step must it take first to get back out into the project root before going into the data folder?',
    evidenceNote:
      'Educational Check: Formative self-check evaluated in memory for immediate feedback. Does not award persistent mastery credit or modify stored evidence.',
  },

  independentPractice: {
    id: 'prac-multi-level-transfer',
    version: '1.0.0',
    rubricRevision: '2026-11-02',
    title: 'Independent Practice: Multi-Level Directory Traversal',
    scenario:
      'You are inspecting a documentation project that has nested guide chapters:\n\ndocs-workspace/\n├── index.html\n├── content/\n│   └── guides/\n│       └── installation.html   <-- Current document\n└── static/\n    └── images/\n        └── system-diagram.svg   <-- Target image\n\nInside `installation.html`, the developer wrote:\n<img src="../static/images/system-diagram.svg" alt="Diagram">\n\nThe image fails to appear in the browser and reports a 404 Not Found error.',
    codeSnippet: '<img src="../static/images/system-diagram.svg" alt="Diagram">  <!-- 404 Not Found -->',
    prompt:
      'Why did this image fail to load, and what is the exact relative path needed to fix it?',
    options: [
      {
        id: 'p-opt-a',
        text: 'The path used `../` which only stepped up one level to `content/`. The correct path requires `../../static/images/system-diagram.svg` to step up two levels into `docs-workspace/`.',
        isCorrect: true,
        explanation:
          'Correct reasoning! `installation.html` is nested two levels deep (`content/guides/`). A single `../` only brings you into `content/`, where no `static/` folder exists. Two sets of `../../` are required to reach `docs-workspace/` before entering `static/images/`.',
      },
      {
        id: 'p-opt-b',
        text: 'The path used forward slashes `/`, but web browsers require backslashes `\\` for image files.',
        isCorrect: false,
        explanation:
          'Incorrect: Web browsers and URL standards universally use forward slashes (`/`). Backslashes are a legacy Windows filesystem separator and are invalid in web URLs.',
      },
      {
        id: 'p-opt-c',
        text: 'The path should be `static/images/system-diagram.svg` because the browser automatically knows where the root folder is.',
        isCorrect: false,
        explanation:
          'Incorrect: Relative paths resolve relative to the current file (`installation.html`), not the project root. Without stepping up, the browser looks for `content/guides/static/images/...`.',
      },
      {
        id: 'p-opt-d',
        text: 'The image name `system-diagram.svg` has a hyphen, which is prohibited in project filenames.',
        isCorrect: false,
        explanation:
          'Incorrect: Hyphens are standard, safe, and recommended for web filenames and folder names.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Accurately calculates directory nesting depth from a sub-subfolder.',
        'Correctly chains parent directory operators (`../../`) to reach the project root.',
        'Identifies why single-step traversal failed based on the actual folder hierarchy.',
      ],
      evidenceMethod: 'Unfamiliar worked response with conceptual justification rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Educational Practice: Evaluated in memory for learner self-reflection. Verified independent evidence is recorded through persistent local events in later milestones.',
  },

  recap: {
    summaryPoints: [
      'A project root folder holds all code, styles, and assets belonging to a software project in one self-contained unit.',
      'Absolute paths depend on your specific computer drive and break when shared or deployed.',
      'Relative paths are portable and calculate location from the perspective of the referencing file.',
      'Use `./` to refer to the current folder and `../` to step upward into the parent folder.',
      'Stick to lowercase letters, numbers, and hyphens to avoid command-line and web server path bugs.',
    ],
    deliberatePracticePrompt:
      'Before moving to the next lesson, open your computer’s file manager and create a new folder named `my-first-project`. Inside it, create two subfolders: `notes` and `images`. Notice how the path address in your file manager changes as you enter and leave each folder.',
    nextSuggestedOutcome: {
      id: 'CM-001-L02',
      title: 'Recognize filenames, extensions and misleading file types',
      status: 'Published Lesson',
    },
  },
}
