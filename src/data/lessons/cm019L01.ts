import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM019_L01: LessonDefinition = {
  metadata: {
    id: 'CM-019-L01',
    moduleId: 'CM-019',
    moduleTitle: 'Python first run and expressions',
    competencyId: 'PROG-PY-01',
    competencyTitle: 'Verify a trusted Python interpreter and run a first script',
    title: 'Verifying a Python Interpreter and Running Your First Script',
    family: 'Python',
    level: 'Absolute Beginner',
    estimatedMinutes: 15,
    estimatedMinutesLabel: '12–15 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-001',
        title: 'File and device literacy',
        status: 'satisfied',
        detail: 'Understanding files, extensions (.py), and directory paths.',
      },
    ],
    learningObjectives: [
      'Differentiate between the source code editor, the command terminal shell, and the Python interpreter engine.',
      'Verify a trusted Python interpreter installation using official version commands (`py --version` or `python3 --version`).',
      'Create a simple UTF-8 Python source script file within a dedicated project directory.',
      'Execute the script from the command-line interface and interpret standard output (`stdout`).',
      'Troubleshoot common environment issues such as `FileNotFoundError` and unrecognized command PATH errors safely without compromising system security.',
      'Utilize the alternative read-and-trace pathway when local environment installation is restricted.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm019l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-019-L01',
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
        title: 'Python Software Foundation: Using Python on Windows (The Python Launcher `py.exe`)',
        url: 'https://docs.python.org/3/using/windows.html',
        note: 'Official documentation for Windows interpreter discovery, PATH handling, and script execution.',
      },
      {
        title: 'Python Software Foundation: The Python Tutorial — Using the Python Interpreter',
        url: 'https://docs.python.org/3/tutorial/interpreter.html',
        note: 'Covers command invocation, script argument processing, and standard output streams.',
      },
    ],
  },

  epigraph: {
    quote: 'A computer language is not just a way of getting a computer to perform operations... it is a novel formal medium for expressing ideas about methodology.',
    citation: 'Harold Abelson & Gerald Jay Sussman, Structure and Interpretation of Computer Programs',
  },

  why: {
    context:
      'For beginner programmers, the most frustrating barrier is rarely writing code; it is getting code to run. When a terminal displays "command not found" or "No such file or directory", novices often conclude that programming is too difficult. In reality, these errors are simple configuration or directory mismatches.',
    importance:
      'Understanding how the text editor, operating system shell, and Python interpreter communicate is the foundational skill required for all automated software engineering, data science, and backend development.',
    successCriteria: [
      'Successfully check your Python version using `py --version` (Windows) or `python3 --version` (macOS/Linux).',
      'Save a `.py` text file in a known project folder and execute it from your terminal.',
      'Diagnose and resolve `FileNotFoundError` by checking the terminal working directory.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic familiarity with opening files and folders on your computer.',
      'No previous programming language knowledge or syntax memorization required.',
    ],
    reassurance:
      'Every command in this lesson is explicit. If you cannot install Python on your machine right now (for instance, on a school or locked corporate laptop), we provide a complete read-and-trace pathway so you master the exact concepts without needing local administrator rights.',
  },

  sections: [
    {
      id: 'sec-editor-terminal-interpreter',
      title: '1. The Three Tools: Editor, Terminal, and Interpreter',
      lead: 'Writing and running Python involves three distinct software tools working together.',
      paragraphs: [
        'To write software, developers rely on three separate pieces of software:\n\n1. **The Code Editor** (e.g. VS Code, Antigravity, or Notepad): A text editor where you type and save plain-text human-readable instructions into a file with a `.py` extension.\n2. **The Terminal Shell** (e.g. PowerShell on Windows, Terminal on macOS/Linux): The command-line window where you issue instructions to your operating system.\n3. **The Python Interpreter** (e.g. `python.exe` or `py.exe`): A specialized computer program that reads your `.py` source text file, converts it into internal bytecode, and instructs your computer’s CPU to execute those instructions.',
        'A common beginner misunderstanding is expecting the code editor to magically know what to do without telling the terminal which file the interpreter should run.',
      ],
      keyTerms: [
        {
          term: 'Source Code File',
          definition: 'A plain-text document containing programming instructions, saved with a language-specific extension such as .py.',
        },
        {
          term: 'Terminal Shell',
          definition: 'A text-based interface used to control the operating system and execute command-line programs.',
        },
        {
          term: 'Python Interpreter',
          definition: 'The executable engine that reads, analyzes, and executes Python code instructions.',
        },
      ],
      callout: {
        type: 'analogy',
        title: 'Analogy: The Recipe, The Kitchen, and The Chef',
        content:
          'Writing code is writing a culinary recipe on paper (the editor). The terminal is the kitchen intercom where you call out orders. The Python interpreter is the chef who reads the recipe line by line and prepares the dish.',
        limitation:
          'Crucial limitation: A human chef can improvise if a recipe says "add 1 pinsh of salt" despite a typo. The Python interpreter cannot improvise: if you misspell a keyword or function (like `prin("hello")`), it will stop immediately and report an error.',
      },
    },
    {
      id: 'sec-safe-verification',
      title: '2. Safe Installation and Verification',
      lead: 'Always obtain Python from official sources and verify its presence from the command line.',
      paragraphs: [
        'Security Rule #1: Only install Python from official, trusted sources: either `https://www.python.org/downloads/` or your operating system’s verified package repository (such as the official Microsoft Store on Windows, or Homebrew/apt on macOS/Linux). Never download executable installers from random forum links or disable system security controls (such as Windows UAC or Antivirus protections).',
        'To verify that Python is installed and accessible from your terminal, open your command terminal and enter one of the following commands:\n\nOn Windows:\n`py --version`\n\nOn macOS / Linux:\n`python3 --version`\n\nIf properly installed, the terminal responds with the version string, for example: `Python 3.14.4` (or `Python 3.12.x`). This confirms the operating system knows where to find the interpreter.',
      ],
      keyTerms: [
        {
          term: 'Python Launcher (`py`)',
          definition: 'A lightweight Windows utility that automatically locates and launches the latest installed Python interpreter.',
        },
        {
          term: 'PATH Environment Variable',
          definition: 'An operating system configuration setting that lists directories where command-line programs are located.',
        },
      ],
    },
    {
      id: 'sec-first-script-run',
      title: '3. Creating and Running Your First Script',
      lead: 'Create a dedicated project folder and run your first Python script.',
      paragraphs: [
        'Step 1: In your file manager or terminal, create a clean project directory (e.g. `placement-python/`). Never save scripts directly in your crowded Downloads folder or desktop.',
        'Step 2: Inside this folder, create a new file named `first_script.py` using your editor. In this file, write a single line:\n`print("Hello from PlacementOS!")`',
        'Step 3: Open your terminal and navigate into your project directory using the `cd` (change directory) command:\n`cd path/to/placement-python`',
        'Step 4: Execute the script by invoking the interpreter and passing the filename:\nOn Windows: `py first_script.py`\nOn macOS/Linux: `python3 first_script.py`',
        'Step 5: Inspect the output. The terminal prints `Hello from PlacementOS!` and immediately returns your prompt. Congratulations: you have executed your first Python program.',
      ],
    },
    {
      id: 'sec-troubleshooting-and-trace-path',
      title: '4. Troubleshooting Common Errors & The Read-and-Trace Pathway',
      lead: 'Diagnosing common startup errors and alternative study pathways for restricted environments.',
      paragraphs: [
        'Error 1: `FileNotFoundError: [Errno 2] No such file or directory: \'first_script.py\'`.\nThis error means Python is running, but it cannot find the file you named. Ninety-nine percent of the time, this happens because your terminal is sitting in a different folder (for example, `C:\\Users\\Maria`) while your file is saved in `C:\\Users\\Maria\\Documents\\placement-python`. Fix: Type `dir` (Windows) or `ls` (macOS/Linux) to see the files in your current folder, and use `cd` to move into the correct directory.',
        'Error 2: `\'python\' is not recognized as an internal or external command`.\nThis means the terminal does not have Python in its system PATH. On Windows, try typing `py` instead. If that also fails, reinstall Python from python.org and ensure the checkbox "Add Python to PATH" is ticked.',
        'The Read-and-Trace Pathway: If you are using a locked device (such as a library or school computer where you cannot install software), do not worry. You can follow along with all theoretical and tracing lessons using mental execution and manual trace tables. Note that PlacementOS does not run Python inside your browser; scripts are executed locally in your operating system terminal, and we will never falsely claim that you ran code on your machine when you followed the read-and-trace model.',
      ],
    },
  ],

  diagram: {
    id: 'dia-cm019-pipeline',
    type: 'ascii-flow',
    title: 'Figure 19.1 — The Code Execution Pipeline: Editor, Terminal, Interpreter',
    caption:
      'Flow of code execution: Source text (.py) is saved by the editor, invoked from the terminal shell, and compiled and executed by the Python interpreter to produce standard output.',
    ariaLabel:
      'Diagram illustrating three stages: Editor saving first_script.py, Terminal issuing command py first_script.py, and Python Interpreter producing standard output text.',
    plateLabelEditorial: 'Plate 19.1 — Architecture of Script Execution and the Standard Output Stream',
  },

  workedExample: {
    id: 'ex-python-first-run',
    title: 'Worked Example: Full Terminal Lifecycle from Version Check to Output',
    context:
      'We will walk through the exact terminal commands to check version, execute a script, and modify its output.',
    scenario:
      'You have created a folder `my-python-lab/` containing `first_script.py` with:\nprint("Hello from PlacementOS!")',
    steps: [
      {
        stepNumber: 1,
        title: 'Verifying the Interpreter Version',
        action: 'In the terminal, run: `py --version` (or `python3 --version`)',
        explanation:
          'The system looks up the Python launcher and reports the version installed.',
        codeOrStructure: 'py --version',
        expectedOutcome: 'Terminal outputs: `Python 3.14.4` (or similar 3.x version).',
      },
      {
        stepNumber: 2,
        title: 'Navigating to the Script Folder',
        action: 'In the terminal, navigate to the project directory: `cd my-python-lab`',
        explanation:
          'The terminal working directory changes. Running `dir` (or `ls`) shows `first_script.py`.',
        codeOrStructure: 'cd my-python-lab\ndir',
        expectedOutcome: 'Terminal displays first_script.py in the directory listing.',
      },
      {
        stepNumber: 3,
        title: 'Executing the Script',
        action: 'In the terminal, run: `py first_script.py`',
        explanation:
          'The Python interpreter opens the file, reads the `print` function instruction, and directs the string to the standard output stream.',
        codeOrStructure: 'py first_script.py',
        expectedOutcome: 'Terminal displays: `Hello from PlacementOS!`',
      },
      {
        stepNumber: 4,
        title: 'Modifying the Script (Guided Exercise)',
        action: 'In your editor, add a second line to `first_script.py`:\nprint("Environment verified successfully.")',
        explanation:
          'Save the file. Re-run `py first_script.py` in your terminal.',
        codeOrStructure: 'py first_script.py',
        expectedOutcome: 'Terminal displays two lines:\nHello from PlacementOS!\nEnvironment verified successfully.',
      },
    ],
    takeaway:
      'Whenever you modify a script in your editor, you must save the file before running it in the terminal, otherwise Python executes the previous saved version on disk.',
  },

  misconceptions: [
    {
      id: 'misc-cm019-1',
      misconception: 'Double-clicking a .py file in File Explorer is the right way to run code.',
      reality:
        'When you double-click a `.py` file on Windows, the system launches the interpreter, runs the code in a fraction of a millisecond, and immediately closes the window. Running from the terminal keeps the terminal open so you can read outputs, diagnostics, and error messages.',
      whyItMatters:
        'Professional software engineering and automated deployment workflows are managed through the terminal, not GUI desktop clicks.',
    },
    {
      id: 'misc-cm019-2',
      misconception: 'If Python is not recognized, you should disable your computer’s security or Antivirus.',
      reality:
        'Never disable operating system protections to bypass an installation error. Missing command errors are caused by PATH configuration or permissions, which can be solved safely.',
      whyItMatters:
        'Security hygiene is an essential engineering responsibility. Disabling security leaves your device vulnerable to real malware.',
    },
    {
      id: 'misc-cm019-3',
      misconception: 'Editing a file in your editor automatically updates what the terminal runs without saving.',
      reality:
        'The Python interpreter reads files directly from the storage disk. Until you press Save (`Ctrl+S` or `Cmd+S`), your edits exist only in the editor’s temporary memory, and Python will run the old code.',
      whyItMatters:
        'Beginners often spend hours wondering why code changes are not having any effect simply because the file was not saved.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm019-l01',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-03',
    title: 'Guided Understanding Check: Diagnosing Script Execution Failures',
    prompt:
      'A student writes a script named `greeting.py` and saves it in `C:\\Projects\\python-starter`. They open a new command terminal, which defaults to `C:\\Users\\Alex`. They type:\n\npy greeting.py\n\nThe terminal immediately reports:\npython: can\'t open file \'greeting.py\': [Errno 2] No such file or directory\n\nWhat is the exact reason for this error, and how should Alex resolve it?',
    codeSnippet: 'C:\\Users\\Alex> py greeting.py\npython: can\'t open file \'greeting.py\': [Errno 2] No such file or directory',
    options: [
      {
        id: 'opt-a',
        text: 'The terminal’s current working directory is `C:\\Users\\Alex`, but `greeting.py` is in `C:\\Projects\\python-starter`. Alex should run `cd C:\\Projects\\python-starter` first before running `py greeting.py`.',
        isCorrect: true,
        explanation:
          'Correct! The Python interpreter looks for files relative to where the terminal shell is currently located. Because Alex is in `C:\\Users\\Alex`, Python cannot find a file named `greeting.py` there. Changing directories (`cd`) to the project folder fixes the issue immediately.',
      },
      {
        id: 'opt-b',
        text: 'Python is not installed properly on Alex\'s machine and must be reinstalled.',
        isCorrect: false,
        explanation:
          'Incorrect: Python IS installed and running! We know this because the error message comes directly from Python (`python: can\'t open file...`).',
      },
      {
        id: 'opt-c',
        text: 'The file extension `.py` is prohibited on Windows operating systems.',
        isCorrect: false,
        explanation:
          'Incorrect: `.py` is the standard, universal extension for all Python source code files.',
      },
      {
        id: 'opt-d',
        text: 'Alex must disable Windows Defender and User Account Control to run local scripts.',
        isCorrect: false,
        explanation:
          'Incorrect and dangerous: Disabling security protections is never required or acceptable for running local Python scripts.',
      },
    ],
    hint: 'Look at the prompt path: `C:\\Users\\Alex>`. Where was the file actually saved? Does Python look in the active directory?',
    evidenceNote:
      'Educational Check: Formative self-check evaluated in memory for immediate feedback. Does not award persistent mastery credit or modify stored evidence.',
  },

  independentPractice: {
    id: 'prac-cm019-l01',
    version: '1.0.0',
    rubricRevision: '2026-11-03',
    title: 'Independent Practice: Multi-Line Execution and Trace Analysis',
    scenario:
      'Consider the following two-line Python script named `metrics.py`:\n\nprint("Active Users:", 100 + 25)\nprint("System Ready")\n\nYou run this script from your terminal using: `py metrics.py`.',
    codeSnippet: 'print("Active Users:", 100 + 25)\nprint("System Ready")',
    prompt:
      'What exact lines will appear in standard output (`stdout`), and what would happen if line 1 had an unclosed parenthesis like `print("Active Users:", 100 + 25`?',
    options: [
      {
        id: 'p-opt-a',
        text: 'The terminal will display:\nActive Users: 125\nSystem Ready\nIf the parenthesis was unclosed, the interpreter would raise a SyntaxError and stop execution before running any print statements.',
        isCorrect: true,
        explanation:
          'Correct! Python evaluates expressions inside function calls (`100 + 25` evaluates to `125`) and prints each statement on a new line. If syntax is invalid (such as an unclosed parenthesis), Python’s parser halts execution immediately with a SyntaxError before any statements execute.',
      },
      {
        id: 'p-opt-b',
        text: 'The terminal will display:\nActive Users: 100 + 25\nSystem Ready\nbecause Python does not compute math inside print statements.',
        isCorrect: false,
        explanation:
          'Incorrect: Python evaluates all expressions before passing arguments to `print()`. Unquoted arithmetic `100 + 25` is computed to `125`.',
      },
      {
        id: 'p-opt-c',
        text: 'The terminal will run line 1 successfully and only fail when reaching line 2.',
        isCorrect: false,
        explanation:
          'Incorrect: Python parses the entire file for syntax errors before executing bytecode. A syntax error prevents the program from starting at all.',
      },
      {
        id: 'p-opt-d',
        text: 'The terminal will output both lines on the identical line with no space.',
        isCorrect: false,
        explanation:
          'Incorrect: By default, each `print()` call appends a newline character (`\\n`), producing distinct output lines.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Accurately predicts output of unquoted arithmetic expressions within print function calls.',
        'Distinguishes between standard output line generation and syntax validation phases.',
        'Explains why syntax errors prevent execution before runtime output occurs.',
      ],
      evidenceMethod: 'Unfamiliar worked response with conceptual justification rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Educational Practice: Evaluated in memory for learner self-reflection. Verified independent evidence is recorded through persistent local events in later milestones.',
  },

  recap: {
    summaryPoints: [
      'The code editor is where you write code; the terminal shell is where you issue commands; the Python interpreter executes code.',
      'Check Python version with `py --version` (Windows) or `python3 --version` (macOS/Linux).',
      'Always save files before running them in the terminal.',
      'A `FileNotFoundError` almost always indicates the terminal working directory does not match where the script was saved.',
      'Never compromise system security or disable protections to run software.',
      'Learners on restricted computers can follow the read-and-trace pathway with full conceptual rigor.',
    ],
    deliberatePracticePrompt:
      'Open your terminal and verify your Python version. Create a test folder `python-check/` and write a script that prints three lines describing your computer. Run it and verify each line appears in your terminal as expected.',
    nextSuggestedOutcome: {
      id: 'CM-019-L02',
      title: 'Evaluate arithmetic expressions and data types in Python',
      status: 'Planned Outcome',
    },
  },
}
