import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM002_L01: LessonDefinition = {
  metadata: {
    id: 'CM-002-L01',
    moduleId: 'CM-002',
    moduleTitle: 'Editor, terminal and browser orientation',
    competencyId: 'DIG-02',
    competencyTitle: 'Distinguish editor, shell, runtime and browser',
    title: 'Distinguishing Editor, Shell, Runtime, and Browser',
    family: 'Foundations',
    level: 'Absolute Beginner',
    estimatedMinutes: 15,
    estimatedMinutesLabel: '12–15 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-001',
        title: 'File and device literacy',
        status: 'satisfied',
        detail: 'Understanding files, folders, and extensions.',
      },
    ],
    learningObjectives: [
      'Differentiate the core responsibilities of a code editor, command shell, language runtime, and web browser.',
      'Explain how source code transitions from text files on disk to active execution in an operating system process.',
      'Identify the appropriate tool for composing code, issuing system commands, executing scripts, and rendering user interfaces.',
      'Avoid common beginner conflations such as expecting a text editor to execute scripts without an underlying runtime.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm002l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-002-L01',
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
        title: 'ACM/IEEE CS2023 Curriculum Guidelines: System Fundamentals and Tooling',
        url: 'https://csed.acm.org/knowledge-areas/',
        note: 'Covers developer workspace architecture, runtime execution environments, and interface tools.',
      },
      {
        title: 'MDN Web Docs: Web Development Overview and Tools',
        url: 'https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web',
        note: 'Explains the separation between text editors, terminal command shells, and browser rendering engines.',
      },
    ],
  },

  epigraph: {
    quote: 'A craftsperson knows not only which tool to select, but the exact boundary where one tool yields to the next.',
    citation: 'Software Engineering Craftsmanship Principle',
  },

  why: {
    context:
      'Beginners entering programming often see modern IDEs (Integrated Development Environments) like VS Code as a single monolithic black box. When an error occurs, they do not know whether the editor failed to save, the terminal failed to find the file, the runtime crashed on a syntax bug, or the browser failed to render.',
    importance:
      'Disentangling the editor, shell, runtime, and browser provides a clear mental map of the software lifecycle. This clarity eliminates frustration, speeds up troubleshooting, and prepares you for collaborative development.',
    successCriteria: [
      'State the primary responsibility and boundary of each tool in the four-part developer stack.',
      'Predict which tool generates a given error message (e.g. editor unsaved warning vs. shell command not found vs. runtime syntax error).',
      'Explain why an editor alone cannot execute application logic without an underlying runtime engine.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic concept of files and directories from Module CM-001.',
      'No terminal syntax or programming language experience required.',
    ],
    reassurance:
      'We define every tool from scratch using plain language and visual boundary maps. You will never be asked to memorize obscure flags.',
  },

  sections: [
    {
      id: 'sec-four-tools-overview',
      title: '1. The Four Pillars of the Developer Workspace',
      lead: 'Modern software development relies on four specialized programs working together in harmony.',
      paragraphs: [
        'When you create software, information flows across four distinct tools:\n\n1. **The Code Editor** (e.g., VS Code, Antigravity IDE, Sublime Text): A specialized text editor designed for writing plain-text code. It provides syntax highlighting, line numbers, and file exploration, but it does NOT execute code on its own.\n2. **The Command Shell** (e.g., PowerShell on Windows, Bash or Zsh on macOS/Linux): A command-line program that interacts with your operating system, launching processes, managing directories, and passing arguments to compilers.\n3. **The Language Runtime / Interpreter** (e.g., Python `python.exe`, Node.js `node.exe`): The engine that reads your saved source code files, translates them into machine instructions, and manages memory on your CPU.\n4. **The Web Browser** (e.g., Chrome, Firefox, Edge): An application that retrieves HTML, CSS, and client-side JavaScript, parses the DOM, calculates layout geometry, and renders visual interactive pixels to your screen.',
        'Knowing which tool is responsible for what prevents wasted hours trying to "fix" an editor when the true issue is an uninstalled runtime or an incorrect terminal directory.',
      ],
      keyTerms: [
        {
          term: 'Code Editor',
          definition: 'A software application tailored for composing and editing human-readable plain-text source code.',
        },
        {
          term: 'Command Shell',
          definition: 'A text-based command interpreter that issues commands directly to the underlying operating system.',
        },
        {
          term: 'Language Runtime',
          definition: 'The executable environment that parses, compiles, or interprets source code instructions and manages program execution on the CPU.',
        },
        {
          term: 'Web Browser',
          definition: 'A client software program that parses HTML, CSS, and JavaScript to render visual web pages and applications.',
        },
      ],
      callout: {
        type: 'analogy',
        title: 'Analogy: The Architect, The Dispatcher, The Factory, and The Showroom',
        content:
          'Writing code is like drafting an architectural blueprint on paper (the Editor). The terminal shell is the dispatcher who picks up the blueprint and hands it to the factory. The runtime is the factory machinery that builds the physical product. The browser is the public showroom where clients view and interact with the finished display.',
        limitation:
          'Crucial limitation: In physical construction, an architect can hand-deliver blueprints directly to the showroom. In software, a browser cannot execute raw Python or C++ backend code directly: each language requires its specific runtime and communication protocols.',
      },
    },
    {
      id: 'sec-lifecycle-and-boundaries',
      title: '2. The Flow of Execution and Tool Boundaries',
      lead: 'Source code moves across clear technical boundaries from disk to CPU to screen.',
      paragraphs: [
        'Consider what happens when you write a script `app.py`:\n\n1. You type code into the **Editor** and press Save. The editor writes bytes to a file on your permanent storage drive.\n2. You open the **Shell** (Terminal) and type `python app.py`. The shell parses your text, finds the Python executable in your system PATH, and starts a new process.\n3. The **Runtime** opens `app.py`, parses syntax, allocates memory, executes instructions, and prints output to `stdout`.\n4. If your application is a web server, it sends HTTP responses over a local network port to the **Browser**, which renders the resulting HTML.',
        'If you click "Run" inside an editor like VS Code, the editor is merely running a shell command behind the scenes on your behalf. The editor itself is not the engine.',
      ],
      keyTerms: [
        {
          term: 'Process',
          definition: 'An executing instance of a computer program allocated memory and CPU time by the operating system.',
        },
        {
          term: 'Standard Output (stdout)',
          definition: 'The default text stream where a program writes its status, results, and messages, displayed in the terminal.',
        },
      ],
    },
    {
      id: 'sec-diagnosing-tool-failures',
      title: '3. Identifying Which Tool Caused an Error',
      lead: 'Every error message carries clues that reveal which tool in the stack generated it.',
      paragraphs: [
        "Diagnosing bugs begins by asking: *Who is talking to me?*\n\n- If your file shows red squiggles but saves fine, the **Editor**'s language extension is flagging potential syntax warnings.\n- If your terminal says `command not found: python` or `'node' is not recognized`, the **Shell** failed to locate the runtime executable.\n- If your terminal says `SyntaxError: invalid syntax` or `ZeroDivisionError`, the **Runtime** started running your code and encountered an illegal instruction.\n- If your webpage displays a blank white screen or 404 Not Found, the **Browser** failed to fetch or render the resource.",
      ],
    },
  ],

  diagram: {
    id: 'dia-cm002-toolchain',
    type: 'ascii-flow',
    title: 'Figure 2.1 — The Four-Part Developer Architecture Pipeline',
    content: `
+--------------------+       +--------------------+       +--------------------+       +--------------------+
|       EDITOR       | ----> |       SHELL        | ----> |      RUNTIME       | ----> |      BROWSER       |
| (VS Code, Cursor)  | Saves | (PowerShell, Bash) | Spawns| (Node.js, Python)  | Renders| (Chrome, Firefox)  |
| Writes source text | file  | Executes commands  | engine| Executes bytecodes | HTML  | Displays Web UI    |
+--------------------+       +--------------------+       +--------------------+       +--------------------+
`,
    caption:
      'Source text is written in the Editor, orchestrated through the Shell, executed on the CPU by the Runtime, and visually rendered by the Browser.',
    ariaLabel:
      'Flowchart showing Editor saving source files to disk, Shell invoking the Runtime, Runtime executing CPU instructions, and Browser rendering web output.',
    plateLabelEditorial: 'Plate 2.1 — Structural Taxonomy of Modern Developer Tooling',
  },

  workedExample: {
    id: 'ex-cm002-tool-trace',
    title: 'Worked Example: Tracing a "Script Won’t Run" Troubleshooting Scenario',
    context:
      'A student creates a simple Python script `test.py` containing `print("Hello")` but cannot get it to display in their browser.',
    scenario:
      'The student dragged `test.py` into Chrome. Chrome displayed the raw text `print("Hello")` instead of running the code. They then typed `test.py` into their editor search bar, which only opened the file again.',
    steps: [
      {
        stepNumber: 1,
        title: 'Diagnosing the Browser Mistake',
        action: 'Analyze why dropping `test.py` into Chrome failed.',
        explanation:
          'A web browser only understands HTML, CSS, images, and client-side JavaScript. It does NOT possess a Python interpreter runtime. When given a `.py` file, Chrome simply displays the raw source code text as an unformatted document.',
        codeOrStructure: 'Browser: renders text literally; does not execute Python.',
        expectedOutcome: 'Raw code text displayed; script does not execute.',
      },
      {
        stepNumber: 2,
        title: 'Selecting the Correct Execution Tool',
        action: 'Identify the proper execution chain.',
        explanation:
          'To execute Python, we must pass the file to the Python Runtime engine via the Terminal Command Shell.',
        codeOrStructure: 'Shell: Open terminal -> Type: python test.py',
        expectedOutcome: 'Command shell invokes python.exe process.',
      },
      {
        stepNumber: 3,
        title: 'Observing Runtime Output',
        action: 'Execute the command in the shell.',
        explanation:
          'The Python runtime reads the file, executes the `print()` function, and writes `Hello` to the terminal’s standard output stream.',
        codeOrStructure: '$ python test.py\nHello',
        expectedOutcome: 'Terminal displays `Hello` and cleanly exits.',
      },
    ],
    takeaway:
      'Files do not execute themselves. You must invoke the specific runtime designed for that language through your terminal shell.',
  },

  misconceptions: [
    {
      id: 'misc-cm002-1',
      misconception: 'The code editor runs your program.',
      reality:
        'The editor is essentially an advanced text composition tool. When you press a "Run" button in VS Code, the editor simply forwards a command to your system terminal behind the scenes.',
      whyItMatters:
        'Relying blindly on editor GUI buttons leaves you unable to deploy applications to remote cloud servers where no graphical editor exists.',
    },
    {
      id: 'misc-cm002-2',
      misconception: 'Web browsers can run any programming language.',
      reality:
        'Standard browsers natively execute only HTML, CSS, JavaScript, and WebAssembly. Python, Java, C++, and SQL require separate native runtimes or compilation pipelines.',
      whyItMatters:
        'Attempting to run backend scripts directly inside a browser causes confusing MIME-type and raw text download errors.',
    },
    {
      id: 'misc-cm002-3',
      misconception: 'The terminal and the programming language are the same thing.',
      reality:
        'The terminal shell (like PowerShell or Bash) is an operating system utility for managing files and launching programs. Python, Node.js, and Java are independent programming engines launched BY the terminal.',
      whyItMatters:
        'Confusing shell commands (like `cd` or `dir`) with programming syntax (like `print` or `def`) leads to invalid command errors.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm002-l01',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-03',
    title: 'Guided Understanding Check: Identifying Error Origins',
    prompt:
      'A developer opens PowerShell and enters the command `python script.py`. The terminal immediately prints:\n\n`python : The term \'python\' is not recognized as the name of a cmdlet, function, script file, or operable program.`\n\nWhich tool in the developer stack generated this specific message?',
    codeSnippet: 'PS C:\\Projects> python script.py\npython : The term \'python\' is not recognized...',
    options: [
      {
        id: 'opt-a',
        text: 'The code editor (such as VS Code), because the syntax theme is missing.',
        isCorrect: false,
        explanation:
          'Incorrect: The editor only edits text; it did not produce this terminal message.',
      },
      {
        id: 'opt-b',
        text: 'The command shell (PowerShell), because it searched the system PATH and could not locate any executable named "python".',
        isCorrect: true,
        explanation:
          'Correct! The message "The term \'python\' is not recognized..." is generated directly by the PowerShell command interpreter when it cannot find the named executable in any directory listed in the system PATH environment variable.',
      },
      {
        id: 'opt-c',
        text: 'The Python runtime, because line 1 of script.py has an error.',
        isCorrect: false,
        explanation:
          'Incorrect: The Python runtime never started! The shell failed to find the interpreter before any code could be opened.',
      },
      {
        id: 'opt-d',
        text: 'The web browser, because it was not configured as the default viewer.',
        isCorrect: false,
        explanation:
          'Incorrect: The browser is not involved in command-line shell execution.',
      },
    ],
    hint: 'Look closely at the error phrasing: "The term ... is not recognized". Who looked for the program and failed to find it?',
    evidenceNote:
      'Educational Check: Formative self-check evaluated in memory for immediate feedback. Does not award persistent mastery credit or modify stored evidence.',
  },

  independentPractice: {
    id: 'prac-cm002-l01',
    version: '1.0.0',
    rubricRevision: '2026-11-03',
    title: 'Independent Practice: Architecture Classification Challenge',
    scenario:
      'A software company is onboarding an apprentice. The mentor describes four tasks:\n\nTask 1: Add a red border to all warning buttons on the landing page.\nTask 2: Automate a scheduled backup script that runs at 2:00 AM on the server operating system.\nTask 3: Refactor the business tax calculation algorithm written in Python.\nTask 4: Rename twenty image files in bulk using a terminal loop.\n\nYou are asked to assign the primary execution tool for each task.',
    codeSnippet: 'Tasks: [Button styling, Scheduled backup, Tax algorithm, Bulk file rename]',
    prompt:
      'Which pairing correctly maps each task to its primary tool domain?',
    options: [
      {
        id: 'p-opt-a',
        text: 'Task 1: Browser (CSS rendering); Task 2: Command Shell / OS scheduler; Task 3: Python Runtime; Task 4: Command Shell.',
        isCorrect: true,
        explanation:
          'Correct! Button visual styling is rendered by the browser; scheduled OS tasks and file renaming are handled by the command shell; and the tax calculation logic executes inside the Python language runtime. Excellent architectural classification!',
      },
      {
        id: 'p-opt-b',
        text: 'All four tasks are executed by the Code Editor.',
        isCorrect: false,
        explanation:
          'Incorrect: The code editor only edits text files; it does not render CSS, schedule OS tasks, execute algorithms, or rename files on disk by itself.',
      },
      {
        id: 'p-opt-c',
        text: 'Task 1: Runtime; Task 2: Editor; Task 3: Browser; Task 4: Browser.',
        isCorrect: false,
        explanation:
          'Incorrect: Browsers cannot rename filesystem files, and runtimes do not render button CSS.',
      },
      {
        id: 'p-opt-d',
        text: 'Task 1: Shell; Task 2: Browser; Task 3: Shell; Task 4: Runtime.',
        isCorrect: false,
        explanation:
          'Incorrect: Mismatches all four tool responsibilities completely.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Accurately classifies visual interface rendering as a browser responsibility.',
        'Identifies filesystem batch operations as command shell responsibilities.',
        'Distinguishes computational business logic as a language runtime responsibility.',
      ],
      evidenceMethod: 'Unfamiliar worked response with conceptual justification rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Educational Practice: Evaluated in memory for learner self-reflection. Verified independent evidence is recorded through persistent local events in later milestones.',
  },

  recap: {
    summaryPoints: [
      'The Editor is where you write text; the Shell is where you issue commands; the Runtime executes code; the Browser renders web interfaces.',
      'Runtimes must be invoked explicitly through the shell or automated scripts; files do not run on their own.',
      'Error messages reveal who is speaking: shell path errors, runtime logic crashes, or browser rendering failures.',
      'Professional developers understand tool boundaries to isolate and solve bugs rapidly.',
    ],
    deliberatePracticePrompt:
      'Open your computer. Identify your code editor (e.g. Antigravity or VS Code), your command shell (PowerShell or Terminal), an installed runtime (like Python or Node), and your browser. Sketch a quick diagram showing how a script moves from your editor to your CPU.',
    nextSuggestedOutcome: {
      id: 'CM-002-L02',
      title: 'Navigate a folder using an authorized terminal',
      status: 'Published Lesson',
    },
  },
}
