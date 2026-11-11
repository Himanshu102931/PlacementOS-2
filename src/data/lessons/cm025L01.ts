import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM025_L01: LessonDefinition = {
  metadata: {
    id: 'CM-025-L01',
    moduleId: 'CM-025',
    moduleTitle: 'Files and JSON data',
    competencyId: 'PROG-PY-07',
    competencyTitle: 'Read, write, and serialize persistent files and structured JSON data defensively',
    title: 'Reading and Writing Text Files Safely with UTF-8 and Context Managers',
    family: 'Python',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-023-L02',
        title: 'Traversing and Transforming Lists and Strings',
        status: 'satisfied',
        detail: 'String iteration and accumulator patterns.',
      },
      {
        id: 'CM-001-L01',
        title: 'Files, Folders, and Project Organization',
        status: 'satisfied',
        detail: 'File paths and file extension concepts.',
      },
    ],
    learningObjectives: [
      'Explain why omitting encoding="utf-8" causes platform-dependent Unicode crashes and mojibake.',
      'Use the with open(...) context manager to guarantee automatic file handle closure.',
      'Distinguish write ("w"), append ("a"), and exclusive creation ("x") file modes.',
      'Stream large files line-by-line using memory-efficient for line in f: iteration.',
      'Clean file input strings using .strip() to remove trailing newline characters.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm025l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-025-L01',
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
        title: 'Python Official Documentation: Reading and Writing Files',
        url: 'https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files',
        note: 'Canonical guide to open(), context managers, and file methods.',
      },
      {
        title: 'PEP 597: Use UTF-8 for default encoding',
        url: 'https://peps.python.org/pep-0597/',
        note: 'Comprehensive rationale for explicit UTF-8 encoding across operating systems.',
      },
    ],
  },

  epigraph: {
    quote: 'Always specify encoding="utf-8" when opening text files. Relying on system defaults is the primary cause of cross-platform Unicode bugs.',
    citation: 'PEP 597 (Python Enhancement Proposal on UTF-8 Mode)',
  },

  why: {
    context:
      'Beginner tutorials often show `f = open("data.txt")` without specifying an encoding or closing the file. On Windows, this defaults to legacy code pages like CP1252, while on Linux or macOS it defaults to UTF-8. The program works fine on one machine, but crashes with a cryptic `UnicodeDecodeError` as soon as a user enters an accented character or emoji on another machine.',
    importance:
      'Every real-world application interacts with external files: configuration, dataset inputs, logs, and user reports. Using context managers and explicit UTF-8 encoding ensures your software runs reliably and leak-free across all operating systems.',
    successCriteria: [
      'Write `with open(filepath, "r", encoding="utf-8") as f:` instinctively without omitting the encoding.',
      'Explain the difference between `"w"`, `"a"`, and `"x"` modes, and prevent accidental data truncation.',
      'Process a 10 GB file in constant $O(1)$ memory using generator iteration.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic file concepts (paths, directories, text files).',
      'Python strings and error handling basics.',
    ],
    reassurance:
      'We strip away the mystery of character encodings and file handles. By following two simple rules (always use `with`, always specify `utf-8`), your file code will be rock-solid.',
  },

  sections: [
    {
      id: 'sec-utf8-encoding',
      title: '1. Why Explicit UTF-8 Encoding is Mandatory',
      lead: 'Files on disk store raw binary bytes; an encoding is the dictionary that translates bytes into characters.',
      paragraphs: [
        'A text file on your hard drive does not store the letter "A" or the emoji "🚀". It stores a sequence of numbers (bytes) from 0 to 255. When a program reads the file, it must know which character encoding rulebook to apply.',
        '**UTF-8** is the universal standard encoding of the modern web and software industry. It efficiently encodes ASCII characters in 1 byte, while encoding international characters, accents, and emojis in 2 to 4 bytes.',
        'Historically, Python\'s `open()` function defaulted to the operating system’s regional setting if no encoding was specified. On Windows, this was often `windows-1252` (CP1252). If a file written with UTF-8 contains an emoji or accent, opening it on Windows without specifying encoding raises `UnicodeDecodeError: "charmap" codec can\'t decode byte...`.',
        '**Rule**: In professional Python code, ALWAYS explicitly pass `encoding="utf-8"` whenever reading or writing text files.',
      ],
      keyTerms: [
        {
          term: 'UTF-8',
          definition: 'A variable-width character encoding capable of encoding all 1,112,064 valid character code points in Unicode using one to four 8-bit bytes.',
        },
        {
          term: 'UnicodeDecodeError',
          definition: 'An exception raised when a byte sequence cannot be decoded into characters using the specified character encoding.',
        },
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `# ❌ Dangerous: relies on platform default (breaks on Windows with Unicode):
# with open("notes.txt", "r") as f:
#     content = f.read()

# ✅ Safe, cross-platform standard:
with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("PlacementOS 2.0 supports multilingual text: café, résumé, 🚀\n")

with open("notes.txt", "r", encoding="utf-8") as f:
    text = f.read()
    print(text.strip())`,
          caption: 'Always specifying encoding="utf-8" prevents cross-platform encoding failures.',
        },
      ],
    },
    {
      id: 'sec-context-manager',
      title: '2. The with Statement and Context Managers',
      lead: 'The with statement guarantees that operating system file handles are released immediately, even if errors occur.',
      paragraphs: [
        'When an operating system opens a file, it allocates an internal tracking token called a **file descriptor**. Operating systems limit the number of open file descriptors allowed per process (often 1024).',
        'If you use manual `f = open(...)` and `f.close()`, any exception that occurs between open and close bypasses `f.close()`. The file descriptor leaks, remaining locked in memory.',
        'Python\'s `with open(...) as f:` construct is a **context manager**. It automatically calls `f.close()` the instant execution exits the indented block—regardless of whether the block finished normally, hit a `return`, or crashed with an unexpected exception.',
      ],
      callout: {
        type: 'analogy',
        title: 'Borrowing a Library Book',
        content:
          'Opening a file without a context manager is like borrowing a reference book from a restricted library archive and hoping you remember to return it when you leave. Using a "with" block is like a library with an automated gate: the moment you step outside the study room, the gate safely returns and shelves the book for you.',
        limitation:
          'Context managers handle resource acquisition and cleanup; they do not automatically catch or suppress exceptions raised inside the block unless explicitly designed to do so.',
      },
    },
    {
      id: 'sec-file-modes',
      title: '3. File Modes: "r", "w", "a", and "x"',
      lead: 'The mode parameter controls whether a file is read, overwritten, appended to, or protected from collision.',
      paragraphs: [
        '- `"r"` (**Read**, default): Opens an existing file for reading. Raises `FileNotFoundError` if the file does not exist.',
        '- `"w"` (**Write**): Opens a file for writing. **CAUTION**: If the file already exists, `"w"` immediately erases its contents (truncation to 0 bytes)! If it does not exist, a new empty file is created.',
        '- `"a"` (**Append**): Opens a file for writing, placing the write cursor at the very end of the file. Existing data is preserved.',
        '- `"x"` (**Exclusive Creation**): Creates a new file for writing. If the file ALREADY exists, it raises `FileExistsError`, preventing accidental overwriting.',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `# Appending a log line safely:
with open("app.log", "a", encoding="utf-8") as log_file:
    log_file.write("[INFO] Service started at 12:00:00 UTC\n")

# Protecting against accidental overwrites with mode "x":
try:
    with open("config.json", "x", encoding="utf-8") as f:
        f.write('{"initialized": true}')
except FileExistsError:
    print("config.json already exists! Preserved existing settings.")`,
          caption: 'Demonstration of append mode ("a") and exclusive creation mode ("x").',
        },
      ],
    },
    {
      id: 'sec-streaming-lines',
      title: '4. Memory-Efficient Line Streaming',
      lead: 'Calling f.read() loads the entire file into RAM; iterating over f streams line by line in constant memory.',
      paragraphs: [
        'If a file is 5 gigabytes and you call `f.read()`, your computer must allocate 5 gigabytes of RAM all at once, risking an `OutOfMemoryError`.',
        'In Python, an open file object is an iterator. Writing `for line in f:` buffers a few kilobytes at a time from disk, yielding one line per iteration. The memory consumed is strictly proportional to the length of a single line, allowing you to process massive gigabyte-scale logs effortlessly.',
        'Each line yielded by `f` includes the trailing newline character (`"\\n"`). Use `line.strip()` or `line.rstrip("\\r\\n")` to clean line endings.',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `# Memory-efficient processing of huge files:
error_count = 0
with open("server.log", "r", encoding="utf-8") as f:
    for line in f:
        clean_line = line.strip()
        if "[ERROR]" in clean_line:
            error_count += 1

print(f"Total error events: {error_count}")`,
          caption: 'Streaming a file line-by-line in O(1) memory.',
        },
      ],
    },
  ],

  workedExample: {
      id: 'ex-cm025-l01-csv-filter',
      title: 'Filtering a UTF-8 Delimited Log File',
      context: 'Processing a transaction report without loading the whole file into RAM.',
      scenario: 'Given an input file "transactions.csv", filter rows where status is "SUCCESS" and write them to "clean_transactions.csv".',
      steps: [
        {
          stepNumber: 1,
          title: 'Open input and output with dual context managers',
          action: 'Use with open(...) as src, open(...) as dst:',
          explanation: 'Python allows managing multiple files in a single with statement.',
          codeOrStructure: 'with open("tx.csv", "r", encoding="utf-8") as src, open("clean_tx.csv", "w", encoding="utf-8") as dst:\n    pass',
          expectedOutcome: 'Both file streams safely initialized',
        },
        {
          stepNumber: 2,
          title: 'Preserve the header row',
          action: 'Read first line with src.readline()',
          explanation: 'readline() consumes exactly one line, advancing the file cursor.',
          codeOrStructure: 'header = src.readline()\ndst.write(header)',
          expectedOutcome: 'Header transferred directly',
        },
        {
          stepNumber: 3,
          title: 'Stream and filter rows',
          action: 'Iterate over remaining lines',
          explanation: 'Check if row satisfies condition and write to destination.',
          codeOrStructure: 'for line in src:\n    if "SUCCESS" in line:\n        dst.write(line)',
          expectedOutcome: 'Filtered output written line-by-line',
        },
      ],
      takeaway: 'Dual context managers paired with line-by-line streaming provide resilient, zero-leak file transformations.',
    },

  misconceptions: [
    {
      id: 'misc-cm025-l01-write-truncation',
      misconception: 'Opening an existing file in "w" mode lets you edit lines inside it.',
      reality: 'Mode "w" immediately empties the file to 0 bytes the millisecond it is opened. To add to a file, use mode "a".',
      whyItMatters: 'Using "w" when intending to append causes accidental irreversible data loss.',
    },
    {
      id: 'misc-cm025-l01-auto-utf8',
      misconception: 'Modern Python 3 automatically uses UTF-8 everywhere, so specifying encoding is optional.',
      reality: 'On Windows, standard Python installations still default to the ANSI/OEM code page unless Python is run in strict PEP 540 UTF-8 mode. Omitting encoding is always a bug.',
      whyItMatters: 'Code without encoding="utf-8" will pass tests on developer Macs/Linux and fail in production Windows environments.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm025-l01',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: File Mode Selection and Data Safety',
    prompt:
      'You are writing an error telemetry logger for a web server. Every time an uncaught exception occurs, your function writes a timestamped error message to `errors.log`. You must preserve all past error messages and ensure the file is closed even if writing fails. Which pattern is correct?',
    options: [
      {
        id: 'opt-a',
        text: '```python\nwith open("errors.log", "a", encoding="utf-8") as f:\n    f.write(error_msg + "\\n")\n```',
        isCorrect: true,
        explanation:
          'Correct! Mode "a" (append) appends new entries to the end of the file without erasing past errors. `encoding="utf-8"` ensures international characters and emojis are supported. The `with` statement guarantees the file handle is flushed and closed.',
      },
      {
        id: 'opt-b',
        text: '```python\nwith open("errors.log", "w", encoding="utf-8") as f:\n    f.write(error_msg + "\\n")\n```',
        isCorrect: false,
        explanation: 'Incorrect: Mode "w" truncates the file, erasing all past error history on every single new error!',
      },
      {
        id: 'opt-c',
        text: '```python\nf = open("errors.log", "a")\nf.write(error_msg + "\\n")\nf.close()\n```',
        isCorrect: false,
        explanation: 'Incorrect: Omits encoding="utf-8" (risking UnicodeDecodeError on Windows) and leaks file descriptors if write() throws an exception.',
      },
      {
        id: 'opt-d',
        text: '```python\nwith open("errors.log", "r+", encoding="utf-8") as f:\n    f.write(error_msg + "\\n")\n```',
        isCorrect: false,
        explanation: 'Incorrect: Mode "r+" starts writing at byte offset 0, overwriting the beginning of existing log entries rather than appending to the end.',
      },
    ],
    hint: 'Which mode preserves existing file contents and writes at the end? And what construct guarantees cleanup?',
    evidenceNote: 'Checks learner selection of append mode, UTF-8 encoding, and context manager safety.',
    version: '1.0.0',
    answerKeyRevision: 'cm025l01-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm025-l01',
    title: 'Independent Practice: Safe Configuration File Initialization',
    scenario:
      'You are writing a setup script for a new project. You need a function `init_config(path, default_content)` that creates `path` with `default_content` ONLY IF the file does not already exist. If the file exists, it must NOT touch or overwrite it, and should return `False`. If it creates the file, it should return `True`.',
    prompt:
      'Which implementation meets these safety requirements using standard Python file mechanisms?',
    options: [
      {
        id: 'p-opt-a',
        text: '```python\ndef init_config(path, default_content):\n    try:\n        with open(path, "x", encoding="utf-8") as f:\n            f.write(default_content)\n        return True\n    except FileExistsError:\n        return False\n```',
        isCorrect: true,
        explanation:
          'Correct! Mode "x" performs atomic exclusive creation. If the file exists, the OS immediately raises FileExistsError before any truncation can occur. The exception is caught and returns False cleanly.',
      },
      {
        id: 'p-opt-b',
        text: '```python\ndef init_config(path, default_content):\n    with open(path, "w", encoding="utf-8") as f:\n        f.write(default_content)\n    return True\n```',
        isCorrect: false,
        explanation: 'Incorrect: Mode "w" immediately wipes any existing file, destroying user configurations.',
      },
      {
        id: 'p-opt-c',
        text: '```python\ndef init_config(path, default_content):\n    import os\n    if not os.path.exists(path):\n        with open(path, "w") as f:\n            f.write(default_content)\n        return True\n    return False\n```',
        isCorrect: false,
        explanation: 'Incorrect: Checking exists() before opening introduces a Time-Of-Check to Time-Of-Use (TOCTOU) race condition and omits encoding="utf-8".',
      },
      {
        id: 'p-opt-d',
        text: '```python\ndef init_config(path, default_content):\n    with open(path, "a", encoding="utf-8") as f:\n        f.write(default_content)\n    return True\n```',
        isCorrect: false,
        explanation: 'Incorrect: Mode "a" appends duplicate content to existing files instead of preserving them intact.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Utilizes atomic exclusive creation mode ("x") to eliminate race conditions.',
        'Specifies explicit UTF-8 encoding.',
        'Properly manages exceptions with try/except around the context manager.',
      ],
      evidenceMethod: 'Defensive file creation pattern selection with crash immunity',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies knowledge of exclusive file creation modes and exception handling.',
  },

  recap: {
    summaryPoints: [
      'Always pass encoding="utf-8" to open() to prevent cross-platform encoding failures.',
      'Always use "with open(...) as f:" context managers to ensure file descriptors are closed.',
      'Mode "r" reads; mode "w" erases and writes; mode "a" appends; mode "x" exclusively creates.',
      'Stream large files line by line (for line in f:) in constant memory rather than calling f.read().',
      'Use line.strip() to remove trailing newline characters when processing lines.',
    ],
    deliberatePracticePrompt:
      'Create a small script that reads a text file containing names with accents (e.g., "José", "Renée", "Müller"), strips whitespace, and writes a numbered list to an output file using explicit UTF-8 encoding.',
    nextSuggestedOutcome: {
      id: 'CM-025-L02',
      title: 'Serialize and deserialize simple JSON data',
      status: 'Planned Outcome',
    },
  },
}
