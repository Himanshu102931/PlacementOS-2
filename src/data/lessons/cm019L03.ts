import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM019_L03: LessonDefinition = {
  metadata: {
    id: 'CM-019-L03',
    moduleId: 'CM-019',
    moduleTitle: 'Python first run and expressions',
    competencyId: 'PROG-PY-01',
    competencyTitle: 'Read console output and distinguish save from run',
    title: 'Reading Console Output and the Edit-Save-Run Lifecycle',
    family: 'Python',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-019-L01',
        title: 'Verify a trusted Python interpreter and run a first script',
        status: 'satisfied',
        detail: 'Running Python scripts from terminal shells.',
      },
      {
        id: 'CM-019-L02',
        title: 'Evaluate arithmetic expressions and literal values in Python',
        status: 'satisfied',
        detail: 'Understanding expressions, types, and print statements.',
      },
    ],
    learningObjectives: [
      'Deconstruct the Edit-Save-Run lifecycle, recognizing that interpreters execute files strictly from disk, not from unsaved editor memory buffers.',
      'Diagnose the classic "Phantom Code" confusion where terminal output reflects an older disk state due to unsaved editor buffers.',
      'Deconstruct Python error tracebacks systematically, reading from bottom to top to identify exception type, explanation message, line number, and caller context.',
      'Differentiate standard output (stdout) from standard error (stderr) streams in terminal consoles.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm019l03-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-019-L03',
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
        title: 'Python Official Documentation: Errors and Exceptions (Tutorial Chapter 8)',
        url: 'https://docs.python.org/3/tutorial/errors.html',
        note: 'Authoritative guide on traceback reading, syntax errors, and runtime exception anatomy.',
      },
      {
        title: 'PEP 657 -- Include Fine-Grained Error Locations in Tracebacks',
        url: 'https://peps.python.org/pep-0657/',
        note: 'Python 3.11+ enhanced tracebacks showing exact AST node underlines.',
      },
    ],
  },

  epigraph: {
    quote: 'The computer is not running what is on your screen; it is running what you have written to the magnetic platter or flash silicon of your storage drive. The distance between editor RAM and filesystem disk is the birthplace of a thousand phantom bugs.',
    citation: 'Software Engineering Diagnostics Maxim',
  },

  why: {
    context:
      'Beginner programmers spend hours modifying code, adding print statements, and tearing their hair out wondering why the console output never changes. Almost invariably, the file in the text editor was never saved to disk before `python script.py` was invoked in the terminal. When errors do occur, learners often panic at the wall of red text instead of reading the final line where Python explicitly names the problem.',
    importance:
      'Mastering the edit-save-run cycle and reading tracebacks calmly transforms debugging from panicked guesswork into a systematic, confident diagnostic process.',
    successCriteria: [
      'Identify whether an open editor file is saved or dirty from the tab dot indicator.',
      'Read a multi-line Python traceback and pinpoint the exact file, line number, and error type within 10 seconds.',
      'Distinguish SyntaxErrors (failed compile/parse phase) from runtime exceptions (failed execution phase).',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Creating and executing `.py` files in a terminal from CM-019-L01.',
      'Files, filenames, and extensions from CM-001.',
      'The concept of terminal prompts and command output.',
    ],
    reassurance:
      'A traceback is not an insult from the computer; it is a stack of clues handed to you for free. Once you learn where to look, it tells you exactly what went wrong and where.',
  },

  sections: [
    {
      id: 'sec-edit-save-run',
      title: 'The Three-Tier Reality: Editor Buffer, Disk File, and Runtime',
      lead:
        'Your code exists in three completely distinct physical states throughout its lifecycle.',
      paragraphs: [
        'When you type code into an editor (such as VS Code, Antigravity, or Sublime), your keystrokes are stored strictly in **volatile editor memory (RAM)**. The editor displays this buffer on your monitor with a small circle (the "dirty dot") on the file tab indicating unsaved changes.',
        'The **filesystem on your storage drive** does NOT know you typed anything until you explicitly invoke a save operation (`Ctrl+S` or `Cmd+S`). Only then are the bytes transferred across the operating system file APIs to overwrite the physical file.',
        'When you switch to your terminal and execute `python app.py`, the Python interpreter requests the operating system to open `app.py` from disk. The interpreter has zero access to the unsaved memory buffer inside your editor. If you did not save, Python executes the previous version on disk, producing the baffling **"Phantom Code"** bug where your newly typed logic appears to be completely ignored.',
      ],
      callout: {
        type: 'warning',
        title: 'The Phantom Code Rule',
        content:
          'Before you run any terminal command or test, look at your editor tabs. If any tab displays a solid dot instead of an "x", that file is dirty and unsaved. The terminal will NOT execute your newest code.',
      },
    },
    {
      id: 'sec-traceback-anatomy',
      title: 'Anatomy of a Traceback: How to Read the Stack of Clues',
      lead:
        'When Python crashes, it prints a traceback. Professional developers read it from bottom to top.',
      paragraphs: [
        'A traceback shows the call stack leading up to an unhandled exception. Because errors happen at the point of failure, Python prints the most recent call last.',
        '1. **The Bottom Line (The Verdict)**: The final line is always formatted as `ExceptionType: Detailed message`. For example, `ZeroDivisionError: division by zero` or `NameError: name "prnt" is not defined`. This tells you *what* went wrong.',
        '2. **The Line Above the Verdict (The Crime Scene)**: The preceding lines provide the context: `File "main.py", line 14, in calculate_average`. This tells you *where* the crash occurred and *which function* was executing.',
        '3. **The Preceding Stack Frames (The Culprit Chain)**: If the error occurred inside a helper function called by other functions, the traceback displays every caller in sequence, starting from the main script at the top down to the innermost helper at the bottom.',
      ],
      codeBlocks: [
        {
          language: 'python',
          caption: 'Representative Python Traceback Anatomy',
          code: `Traceback (most recent call last):
  File "app.py", line 18, in <module>
    process_batch(data)
  File "app.py", line 12, in process_batch
    normalized = normalize_score(item)
  File "app.py", line 4, in normalize_score
    return total / count
ZeroDivisionError: division by zero`,
        },
      ],
    },
    {
      id: 'sec-syntax-vs-runtime',
      title: 'Syntax Errors versus Runtime Exceptions',
      lead:
        'Python evaluates code in two distinct phases: parsing and execution.',
      paragraphs: [
        'A **SyntaxError** occurs before any code runs. The Python parser scans your file to verify grammatical rules (matching parentheses, colons after `if`/`for`, valid indentation). If a syntax rule is broken, Python halts immediately with a caret (`^`) pointing to the offending token. Not a single line of your program executes.',
        'A **Runtime Exception** (such as `TypeError`, `ValueError`, `IndexError`, or `KeyError`) occurs after the program successfully parses and begins executing. Lines before the crash execute normally and produce real side effects (e.g., printing messages, writing files) until the interpreter encounters a statement that cannot be evaluated.',
      ],
      tables: [
        {
          id: 'tbl-common-exceptions',
          caption: 'Frequent Beginner Python Exceptions & Root Causes',
          headers: ['Exception Name', 'Category', 'Typical Cause', 'Remedy'],
          rows: [
            ['SyntaxError', 'Parse Phase', 'Missing colon, unclosed quote or parenthesis', 'Check punctuation right before the caret (^)'],
            ['IndentationError', 'Parse Phase', 'Mixing tabs and spaces, irregular block indent', 'Use 4 spaces consistently for indentation'],
            ['NameError', 'Runtime Phase', 'Using a variable or function before defining it, or typo', 'Check spelling of identifiers and imports'],
            ['TypeError', 'Runtime Phase', 'Applying an operator to incompatible types (e.g., "5" + 2)', 'Convert types explicitly with int(), float(), str()'],
            ['ZeroDivisionError', 'Runtime Phase', 'Dividing a number by zero or empty count', 'Guard divisor with an if check before dividing'],
            ['IndexError', 'Runtime Phase', 'Accessing an array/list index that does not exist', 'Check list length using len(items)'],
          ],
        },
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm019-l03',
    title: 'Diagnosing a Phantom Code Bug and Reading a Traceback',
    context:
      'A learner is writing a program in `calculator.py` to compute a grade average. They noticed a bug in line 8, edited the line in their editor to fix it, ran `python calculator.py`, but the console output produced the exact same crash as before.',
    scenario:
      'Analyze the console output and determine whether the issue is a code logic defect or an unsaved editor buffer.',
    steps: [
      {
        stepNumber: 1,
        title: 'Inspect the terminal traceback output',
        action: 'Read the traceback from bottom to top.',
        explanation: 'The terminal displays:\n```text\nTraceback (most recent call last):\n  File "calculator.py", line 8, in <module>\n    avg = total / total_items\nNameError: name "total_items" is not defined\n```',
        expectedOutcome: 'Bottom line identifies NameError: "total_items" is not defined on line 8.',
      },
      {
        stepNumber: 2,
        title: 'Examine the code in the editor tab',
        action: 'Look at line 8 in the editor window.',
        explanation:
          'In the editor, line 8 reads: `avg = total / count`, and variable `count` was initialized to 4 on line 2. The variable `total_items` does not exist in the editor text!',
        expectedOutcome: 'The text in the editor does not match the text printed in the traceback!',
      },
      {
        stepNumber: 3,
        title: 'Inspect the editor tab status indicator',
        action: 'Look at the tab bar header for `calculator.py`.',
        explanation:
          'The tab for `calculator.py` has a solid white circle next to the filename. This proves the file has unsaved in-memory changes.',
        expectedOutcome: 'Unsaved buffer confirmed. The disk still contains `avg = total / total_items`.',
      },
      {
        stepNumber: 4,
        title: 'Execute the save operation and re-run',
        action: 'Press Ctrl+S (or Cmd+S), verify the dot disappears, and run `python calculator.py`.',
        explanation:
          'The file on disk is updated with `avg = total / count`. When re-run, Python executes the updated file successfully and prints `Average: 82.5`.',
        codeOrStructure: 'Average: 82.5',
        expectedOutcome: 'Bug resolved without touching the code logic further.',
      },
    ],
    takeaway:
      'When your terminal output contradicts the text you see on screen, do not doubt your sanity. Look at the tab header: an unsaved buffer is the root cause of 90% of phantom bugs.',
  },

  misconceptions: [
    {
      id: 'misc-cm019-l03-1',
      misconception: 'Tracebacks are random gibberish that only senior developers can understand.',
      reality:
        'Tracebacks follow a rigid, predictable template. Reading the very last line reveals the error name and explanation in plain English.',
      whyItMatters:
        'Learners who ignore tracebacks waste hours guessing random code changes instead of fixing the exact line identified by the interpreter.',
    },
    {
      id: 'misc-cm019-l03-2',
      misconception: 'Typing code into an editor automatically updates the file on your hard drive in real time.',
      reality:
        'Unless your editor has an active Auto Save setting, editors keep your edits in volatile RAM. Files on disk only change when an explicit save event occurs.',
      whyItMatters:
        'Understanding storage tiers prevents phantom code bugs and data loss during sudden crashes or power loss.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm019-l03',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Reading Python Tracebacks',
    prompt:
      'A developer runs `python billing.py` and receives the following terminal output:\n\n```text\nTraceback (most recent call last):\n  File "billing.py", line 22, in <module>\n    charge_customer(user_id, amount)\n  File "billing.py", line 9, in charge_customer\n    formatted = "Amount: $" + amount\nTypeError: can only concatenate str (not "int") to str\n```\n\nWhat is the exact root cause of the crash, and on which line did the failure occur?',
    options: [
      {
        id: 'opt-a',
        text: 'A TypeError occurred on line 9 because the program tried to concatenate an integer to a string without converting it.',
        isCorrect: true,
        explanation:
          'Correct! The bottom line specifies `TypeError: can only concatenate str (not "int") to str`. The line directly above identifies `File "billing.py", line 9, in charge_customer` where `+ amount` failed.',
      },
      {
        id: 'opt-b',
        text: 'A SyntaxError occurred on line 22 because charge_customer was invoked with invalid syntax.',
        isCorrect: false,
        explanation:
          'Incorrect. This is a runtime TypeError, not a SyntaxError. Line 22 is simply the call site in main that invoked charge_customer.',
      },
      {
        id: 'opt-c',
        text: 'A NameError occurred on line 9 because formatted was not defined.',
        isCorrect: false,
        explanation:
          'Incorrect. The error is a TypeError, not a NameError.',
      },
      {
        id: 'opt-d',
        text: 'An IndexError occurred on line 22 because user_id was out of range.',
        isCorrect: false,
        explanation:
          'Incorrect. No IndexError or collection access was involved.',
      },
    ],
    hint: 'Look at the very last line of the output to find the error type and explanation, then check the line number immediately preceding it.',
    evidenceNote:
      'Verifies the learner reads Python tracebacks bottom-to-top to isolate error type, explanation, and offending line.',
    version: '1.0.0',
    answerKeyRevision: 'cm019-l03-chk-v1',
  },

  independentPractice: {
    id: 'prac-cm019-l03',
    title: 'Independent Practice: Diagnosing Terminal Execution Failure Scenarios',
    scenario:
      'During a classroom coding session, four students report issues when running their Python scripts from the terminal shell. You must match the symptom to the verified engineering diagnostic.',
    prompt:
      'Student Maya reports: "I spent 20 minutes adding `print(\'DEBUG\')` statements across my script `test.py`, but when I run `python test.py` in the terminal, none of the debug messages appear in the output. The terminal just outputs `Hello World` as it did an hour ago."\n\nWhat is the most probable cause of Maya\'s issue?',
    options: [
      {
        id: 'opt-prac-a',
        text: 'Maya made changes in an editor tab with unsaved in-memory buffers; Python is repeatedly executing the older saved file on disk.',
        isCorrect: true,
        explanation:
          'Correct! This is the hallmark "Phantom Code" defect. Python reads the physical file from disk. Because the editor buffer was not saved, the newly added print statements exist only in the editor RAM, and Python continues executing the stale disk file.',
      },
      {
        id: 'opt-prac-b',
        text: 'The Python interpreter has cached the bytecode in memory and refuses to execute new statements until Python is reinstalled.',
        isCorrect: false,
        explanation:
          'Incorrect. Python checks file timestamps and recompiles `.pyc` automatically when files on disk change.',
      },
      {
        id: 'opt-prac-c',
        text: 'The print function is disabled in Python scripts when executed from a terminal.',
        isCorrect: false,
        explanation:
          'Incorrect. The print function prints directly to standard output (stdout) by default.',
      },
      {
        id: 'opt-prac-d',
        text: 'Maya\'s computer has run out of file descriptors.',
        isCorrect: false,
        explanation:
          'Incorrect. Running out of file descriptors produces an OSError, not silent execution of older code.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Recognizes the distinction between in-memory editor buffer state and on-disk filesystem state.',
        'Diagnoses the phantom code defect from symptoms where code modifications fail to reflect in terminal execution.',
        'Recommends saving the file explicitly or checking editor tab dirty indicators.',
      ],
      evidenceMethod: 'diagnostic_scenario_triage',
      targetDepth: 'Applied diagnosis of the Edit-Save-Run lifecycle and terminal runtime execution',
    },
    evidenceNote:
      'Assesses independent diagnosis of editor buffer vs filesystem execution discrepancies.',
    version: '1.0.0',
    rubricRevision: 'cm019-l03-prac-v1',
  },

  recap: {
    summaryPoints: [
      'The Python interpreter reads files strictly from your storage drive, not from unsaved editor memory.',
      'Always verify that the file tab in your editor is saved (no dirty dot) before running terminal commands.',
      'Read tracebacks from bottom to top: the last line gives the error type and reason; the lines above give the file and line number.',
      'SyntaxErrors halt execution during the parse phase before anything runs; runtime exceptions halt execution during statement evaluation.',
    ],
    deliberatePracticePrompt:
      'Intentionally create a deliberate NameError in a Python script (e.g. type `priint("test")`). Save the file, run it in your terminal, and practice identifying the exact line number and error name from the traceback in under 5 seconds.',
    nextSuggestedOutcome: {
      id: 'CM-020-L01',
      title: 'Create and transform strings using indexing and methods',
      status: 'published',
    },
  },
}
