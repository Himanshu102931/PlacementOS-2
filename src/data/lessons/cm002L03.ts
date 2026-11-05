import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM002_L03: LessonDefinition = {
  metadata: {
    id: 'CM-002-L03',
    moduleId: 'CM-002',
    moduleTitle: 'Editor, terminal and browser orientation',
    competencyId: 'DIG-02',
    competencyTitle: 'Find a file and interpret its absolute and relative paths',
    title: 'Finding Files and Interpreting Absolute vs. Relative Paths',
    family: 'Foundations',
    level: 'Absolute Beginner',
    estimatedMinutes: 15,
    estimatedMinutesLabel: '12–15 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-002-L02',
        title: 'Navigate a folder using an authorized terminal',
        status: 'satisfied',
        detail: 'Familiarity with moving through directories with cd and viewing contents.',
      },
    ],
    learningObjectives: [
      'Distinguish between an absolute path (from storage root) and a relative path (from current working directory).',
      'Interpret path notation including current directory (`.`), parent directory (`..`), and directory separators (`/` vs `\\`).',
      'Resolve multi-level relative navigation paths such as `../../assets/icon.png`.',
      'Identify how running a script from different working directories alters relative path resolution.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm002l03-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-002-L03',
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
        title: 'MDN Web Docs: Dealing with files and pathnames',
        url: 'https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/Dealing_with_files',
        note: 'Covers web directory structures, absolute versus relative URL paths, and file organization.',
      },
      {
        title: 'POSIX Pathname Specification (IEEE Std 1003.1)',
        url: 'https://pubs.opengroup.org/onlinepubs/9699919799/basedefs/V1_chap04.html#tag_04_13',
        note: 'Formal definitions of pathname resolution, dot, and dot-dot path segments.',
      },
    ],
  },

  epigraph: {
    quote: 'An address without an origin is just a direction; a path is only meaningful when you know where you stand.',
    citation: 'Foundational Systems Design Handbook',
  },

  why: {
    context:
      'Beginner programmers frequently encounter "File Not Found" errors when importing modules, loading images, or reading configuration files. In almost every case, the error is not due to a missing file, but because the program looked in a different location than the programmer intended.',
    importance:
      'Understanding paths is required for web development, scripting, database configuration, and container deployment. Knowing whether to specify an absolute or relative path prevents runtime errors across operating systems.',
    successCriteria: [
      'State the starting point of an absolute path versus a relative path.',
      'Explain what `.` and `..` represent in a file path.',
      'Trace a relative path across at least two parent directories without guessing.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Understanding that files are stored in nested folders (directories).',
      'Knowledge of the terminal Current Working Directory (CWD).',
    ],
    reassurance:
      'Paths are logical roadmaps. Once you know the two rules—absolute starts at the root, relative starts where you are—every path on Windows, macOS, or Linux becomes trivial to read.',
  },

  sections: [
    {
      id: 'sec-absolute-paths',
      title: '1. Absolute Paths: The Full Address from the Root',
      lead: 'An absolute path specifies the complete, unambiguous location of a file starting from the top-level filesystem root.',
      paragraphs: [
        'An absolute path (also called a full path) contains the complete chain of directories from the drive or filesystem root down to the target file. It points to the exact same file regardless of what directory your terminal or code editor is currently in.',
        'On Windows, absolute paths typically begin with a drive letter, a colon, and a backslash (for example, `C:\\Users\\Maria\\Projects\\app.py`). On Unix-based systems like Linux and macOS, absolute paths begin with a single forward slash representing the root directory (such as `/home/maria/projects/app.py`).',
        'Because absolute paths are tied to a specific computer\'s directory structure, hardcoding them inside code or web links makes projects fragile. If Maria shares her code with David, `C:\\Users\\Maria` will not exist on David\'s machine, causing immediate errors.',
      ],
      keyTerms: [
        {
          term: 'Absolute Path',
          definition: 'A file path that specifies the location of a file or directory from the root of the filesystem, independent of the current working directory.',
        },
        {
          term: 'Filesystem Root',
          definition: 'The top-most directory in a filesystem hierarchy, denoted by `C:\\` (Windows drive) or `/` (Unix-like systems).',
        },
      ],
      callout: {
        type: 'analogy',
        title: 'Postal Address vs. Turn-by-Turn Directions',
        content:
          'An absolute path is like an international postal address: "Country, State, City, PIN, Street, House 4". Anyone in the world can deliver mail to that address. A relative path is like saying: "Walk two blocks down, then turn right." Those directions only work if you are already standing at the specified intersection.',
        limitation:
          'While a postal address works everywhere, an absolute file path is still only valid within a single machine or network mount, not across different developers\' laptops.',
      },
    },
    {
      id: 'sec-relative-paths',
      title: '2. Relative Paths: Directions from Your Current Location',
      lead: 'A relative path describes how to reach a target file starting from your Current Working Directory.',
      paragraphs: [
        'A relative path does not begin with a drive letter or root slash. Instead, it starts from wherever your program or terminal is currently operating.',
        'There are two special path symbols used in every modern operating system:\n- `.` (single dot): Refers to the current directory.\n- `..` (double dot): Refers to the parent directory (one level up in the folder tree).',
        'For example, if you are working in `C:\\Projects\\Website\\css`, and you need to link an image stored in `C:\\Projects\\Website\\images\\logo.png`, the relative path is `../images/logo.png`. The `..` steps out of `css` into `Website`, and `/images/logo.png` descends into the image folder.',
      ],
      keyTerms: [
        {
          term: 'Relative Path',
          definition: 'A file path that specifies the location of a file relative to the active current working directory.',
        },
        {
          term: 'Parent Directory (`..`)',
          definition: 'A special directory entry that references the folder directly above the current one in the hierarchy.',
        },
        {
          term: 'Current Directory (`.`)',
          definition: 'A special directory entry that references the active folder itself, often used when executing local scripts (e.g., `./run.sh`).',
        },
      ],
    },
    {
      id: 'sec-separators-and-conventions',
      title: '3. Path Separators and Portability',
      lead: 'Different operating systems historically used different characters to separate folder names.',
      paragraphs: [
        'Windows historically uses backslashes (`\\`) to separate directories, such as `C:\\folder\\file.txt`. Unix, Linux, macOS, and the World Wide Web use forward slashes (`/`), such as `folder/file.txt`.',
        'Modern programming runtimes (like Node.js, Python, and modern PowerShell) comfortably accept forward slashes even on Windows. However, when writing software, it is best practice to use programming language path utilities (such as Python\'s `os.path.join` or `pathlib.Path`, and Node.js\'s `path.join`) so your application automatically uses the correct separator for the host operating system.',
      ],
    },
  ],

  diagram: {
    id: 'dia-cm002l03-tree',
    title: 'Visualizing Relative Path Navigation (`..` and `.`)',
    type: 'ascii-flow',
    content: `
+--------------------------------------------------------------+
|                    WORKSPACE ROOT (C:\\Site)                   |
|   +-----------------------+      +-----------------------+   |
|   |      src/             |      |      assets/          |   |
|   |  +-----------------+  |      |  +-----------------+  |   |
|   |  | index.html      |  |      |  | logo.svg        |  |   |
|   |  | (Current CWD)   |  |      |  | (Target file)   |  |   |
|   |  +-----------------+  |      |  +-----------------+  |   |
|   +-----------------------+      +-----------------------+   |
+--------------------------------------------------------------+

Step 1: In 'src/', start at current position.
Step 2: Use '..' to climb up to 'C:\\Site'.
Step 3: Descend into 'assets/'.
Step 4: Reach 'logo.svg'.
Resulting Relative Path: ../assets/logo.svg
`,
    caption: 'Figure: Stepping up one level with `..` allows reaching sibling directories cleanly.',
  },

  workedExample: {
    id: 'ex-cm002l03-path-trace',
    title: 'Worked Example: Tracing a Relative Path in a Web Project',
    context: 'A developer needs to link an image from a CSS file in a nested folder.',
    scenario: 'Stylesheet is at `C:\\Project\\css\\styles.css`. Image is at `C:\\Project\\images\\logo.png`.',
    steps: [
      {
        stepNumber: 1,
        title: 'Identify Starting Directory',
        action: 'Locate directory containing the CSS file.',
        explanation: 'We are in `C:\\Project\\css`.',
        codeOrStructure: 'C:\\Project\\css',
        expectedOutcome: 'Starting baseline is css folder.',
      },
      {
        stepNumber: 2,
        title: 'Climb to Common Ancestor',
        action: 'Use `..` to move up to `Project`.',
        explanation: 'Parent of `css` is `C:\\Project`.',
        codeOrStructure: '..',
        expectedOutcome: 'Now at C:\\Project.',
      },
      {
        stepNumber: 3,
        title: 'Descend to Target File',
        action: 'Navigate down into `images/logo.png`.',
        explanation: 'Append folder name and target file.',
        codeOrStructure: '../images/logo.png',
        expectedOutcome: 'Complete valid relative path.',
      },
    ],
    takeaway: 'Step up to the common ancestor folder first with `..`, then step down into the target folder.',
  },

  misconceptions: [
    {
      id: 'misc-cm002l03-1',
      misconception: 'Relative paths are resolved from where the script is stored on disk.',
      reality: 'Operating systems resolve relative paths from the active Current Working Directory of the terminal executing the command.',
      whyItMatters: 'Moving between folders before running scripts will cause "File Not Found" errors unless handled properly.',
    },
    {
      id: 'misc-cm002l03-2',
      misconception: 'Absolute paths are better because they never fail locally.',
      reality: 'Absolute paths break immediately when code is shared with another developer or deployed to a server.',
      whyItMatters: 'Projects should always use portable relative paths for assets and dependencies.',
    },
    {
      id: 'misc-cm002l03-3',
      misconception: 'You can use `..` only once in a path.',
      reality: 'You can chain `../../..` as many times as necessary to climb up multiple directory levels.',
      whyItMatters: 'Deeply nested folder structures require multi-level relative traversal.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm002-l03',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-03',
    title: 'Guided Understanding Check: Identifying Absolute vs. Relative Paths',
    prompt: 'Which of the following is an absolute path on a Windows computer?',
    codeSnippet: 'Path A: ../styles/main.css\nPath B: C:\\Users\\Alex\\Documents\\report.pdf\nPath C: ./data/users.json\nPath D: images/header.png',
    options: [
      {
        id: 'opt-a',
        text: '`../styles/main.css`',
        isCorrect: false,
        explanation: 'Incorrect: This is a relative path starting with `..`, which depends on your current directory.',
      },
      {
        id: 'opt-b',
        text: '`C:\\Users\\Alex\\Documents\\report.pdf`',
        isCorrect: true,
        explanation: 'Correct! It begins at the storage drive root (`C:\\`) and provides the complete filesystem address.',
      },
      {
        id: 'opt-c',
        text: '`./data/users.json`',
        isCorrect: false,
        explanation: 'Incorrect: The leading `./` explicitly denotes a relative path starting in the current directory.',
      },
      {
        id: 'opt-d',
        text: '`images/header.png`',
        isCorrect: false,
        explanation: 'Incorrect: Without a leading drive letter or root slash, this is relative to the active folder.',
      },
    ],
    hint: 'Look for the path that begins at the top-level drive root rather than referencing neighboring folders.',
    evidenceNote:
      'Educational Check: Formative self-check evaluated in memory for immediate feedback. Does not award persistent mastery credit or modify stored evidence.',
  },



  independentPractice: {
    id: 'prac-cm002l03-1',
    rubricRevision: '2026-11-03',
    title: 'Independent Practice: Multi-Level Relative Path Traversal',
    scenario:
      'You are editing an HTML file located at:\n`/var/www/myproject/admin/reports/summary.html`\n\nYou need to reference a stylesheet located at:\n`/var/www/myproject/static/css/theme.css`\n\nWhat is the exact relative path from `summary.html` to `theme.css`?',
    codeSnippet: 'Current file: /var/www/myproject/admin/reports/summary.html\nTarget file:  /var/www/myproject/static/css/theme.css',
    prompt:
      'Determine the minimal, correct relative path to reach `theme.css` from `summary.html`.',
    options: [
      {
        id: 'p-opt-a',
        text: '`../../static/css/theme.css`',
        isCorrect: true,
        explanation:
          'Correct! The first `..` steps from `reports` up to `admin`. The second `..` steps from `admin` up to `myproject`. From `myproject`, you descend into `static/css/theme.css`.',
      },
      {
        id: 'p-opt-b',
        text: '`../static/css/theme.css`',
        isCorrect: false,
        explanation:
          'Incorrect: One `..` only steps up to `/var/www/myproject/admin/`. There is no `static` folder inside `admin`.',
      },
      {
        id: 'p-opt-c',
        text: '`../../../static/css/theme.css`',
        isCorrect: false,
        explanation:
          'Incorrect: Three `..` steps up past `myproject` to `/var/www/`, which is one level too far.',
      },
      {
        id: 'p-opt-d',
        text: '`/static/css/theme.css`',
        isCorrect: false,
        explanation:
          'Incorrect: Starting with `/` creates an absolute path pointing to `/static` at the Linux root directory, not within `myproject`.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Counts directory hierarchy levels correctly between source directory and shared ancestor directory.',
        'Applies `..` operators corresponding to depth of nesting without under-stepping or over-stepping.',
        'Constructs descent path segment matching target directory layout.',
      ],
      evidenceMethod: 'Unfamiliar worked response with conceptual justification rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Educational Practice: Evaluated in memory for learner self-reflection. Verified independent evidence is recorded through persistent local events in later milestones.',
  },

  recap: {
    summaryPoints: [
      'Absolute paths start from the drive or filesystem root (`C:\\` or `/`) and point to the same location regardless of your CWD.',
      'Relative paths start from the Current Working Directory.',
      '`.` indicates the current directory; `..` indicates the parent directory.',
      'Hardcoding absolute paths makes code non-portable across machines.',
      'Relative paths depend on where the program is executed from, not necessarily where the code file is saved.',
    ],
    deliberatePracticePrompt:
      'Sketch a mini folder tree on a piece of paper with three folders and two nested files. Write the relative path from one file to the other, then test your answer by walking the path step by step.',
    nextSuggestedOutcome: {
      id: 'CM-002-L04',
      title: 'Inspect a webpage with browser developer tools',
      status: 'Published Lesson',
    },
  },
}
