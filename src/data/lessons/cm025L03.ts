import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM025_L03: LessonDefinition = {
  metadata: {
    id: 'CM-025-L03',
    moduleId: 'CM-025',
    moduleTitle: 'Files and JSON data',
    competencyId: 'PROG-PY-07',
    competencyTitle: 'Read, write, and serialize persistent files and structured JSON data defensively',
    title: 'Defensive File Handling: Absent Files, Malformed JSON, and Path Traversal',
    family: 'Python',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-025-L01',
        title: 'Reading and Writing Text Files Safely with UTF-8 and Context Managers',
        status: 'satisfied',
        detail: 'Context managers and basic file reading/writing.',
      },
      {
        id: 'CM-025-L02',
        title: 'Serializing and Deserializing Data with JSON',
        status: 'satisfied',
        detail: 'json.load and json.loads semantics.',
      },
    ],
    learningObjectives: [
      'Catch and recover gracefully from FileNotFoundError and PermissionError without crashing.',
      'Diagnose and intercept json.JSONDecodeError caused by truncated files or syntax anomalies.',
      'Use modern pathlib.Path for cross-platform, filesystem-safe path manipulation.',
      'Prevent directory traversal vulnerabilities (CWE-22) using path resolution and containment checks.',
      'Construct hierarchical try-except recovery pipelines that avoid catching general exceptions blindly.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.1.0',
    contentRevision: 'm4-a2-cm025l03-v2',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-025-L03',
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
        title: 'Python Official Documentation: pathlib — Object-oriented filesystem paths',
        url: 'https://docs.python.org/3/library/pathlib.html',
        note: 'Canonical standard library specification for cross-platform filesystem path objects.',
      },
      {
        title: 'OWASP Top 10: Path Traversal Vulnerability (CWE-22)',
        url: 'https://owasp.org/www-community/attacks/Path_Traversal',
        note: 'Security analysis of directory traversal vulnerabilities and remediation protocols.',
      },
    ],
  },

  epigraph: {
    quote: 'Never trust external files to exist, to contain valid syntax, or to remain within their intended directory. Validate boundaries before processing bytes.',
    citation: 'Defensive Systems Programming Axiom',
  },

  why: {
    context:
      'In production, the external filesystem is unpredictable: files get deleted by users, network drives drop connections, power outages corrupt JSON midway through writing, and malicious user inputs attempt to read "../../../etc/shadow". Applications that assume files are always present and valid crash constantly and expose security holes.',
    importance:
      'Defensive file and path handling transforms fragile prototype scripts into robust, production-grade systems capable of surviving disk errors, corrupt data, and security attacks.',
    successCriteria: [
      'Catch specific I/O and JSON exceptions in proper hierarchical order without bare except statements.',
      'Replace string path concatenation (`dir + "/" + file`) with `pathlib.Path` slash composition.',
      'Verify that a requested user path resolves within a designated base directory using `is_relative_to()`.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic Python try/except exception handling.',
      'Using json.load() and json.dump().',
    ],
    reassurance:
      'We demonstrate each real-world failure mode (missing file, bad syntax, rogue path) alongside its exact, production-tested defense pattern.',
  },

  sections: [
    {
      id: 'sec-io-exceptions',
      title: '1. The I/O and JSON Exception Hierarchy',
      lead: 'Python provides specific exception subclasses for filesystem and JSON decoding failures.',
      paragraphs: [
        'When working with files and JSON, three primary exceptions must be guarded against:',
        '1. **`FileNotFoundError`**: Raised when the specified file path does not exist on disk.',
        '2. **`PermissionError`**: Raised when the operating system denies access (e.g. attempting to write to a read-only directory or modifying a file locked by another process). Both `FileNotFoundError` and `PermissionError` inherit from `OSError`.',
        '3. **`json.JSONDecodeError`**: Raised by `json.load()` or `json.loads()` when the input is malformed text—such as unquoted keys, trailing commas, single quotes, or zero-byte empty files.',
        'Always catch these specific exceptions individually rather than catching a generic `except Exception:`. Catching specific errors allows you to take distinct recovery actions (such as generating default settings for a missing file vs. reporting a parse error for corrupt data).',
      ],
      keyTerms: [
        {
          term: 'FileNotFoundError',
          definition: 'A built-in exception raised when a file or directory is requested but does not exist.',
        },
        {
          term: 'JSONDecodeError',
          definition: 'A subclass of ValueError raised when deserializing text that violates RFC 8259 JSON grammar.',
        },
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `import json

def load_user_profile(filepath):
    try:
        with open(filepath, "r", encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        print(f"Warning: {filepath} not found. Initializing default profile.")
        return {"id": "default", "theme": "system"}
    except json.JSONDecodeError as err:
        print(f"Error: {filepath} is corrupt at line {err.lineno}, column {err.colno}: {err.msg}")
        return None
    except PermissionError:
        print(f"Error: Access denied reading {filepath}.")
        return None`,
          caption: 'Specific exception handling for file presence, syntax validity, and permissions.',
        },
      ],
    },
    {
      id: 'sec-pathlib-modern',
      title: '2. Modern Path Handling with pathlib.Path',
      lead: 'Avoid manual string path concatenation; use pathlib.Path for bulletproof cross-platform code.',
      paragraphs: [
        'Historically, Python programmers built file paths with string concatenation (`folder + "/" + filename`) or `os.path.join()`. This is error-prone: Windows uses backslashes (`\\`) while POSIX systems use forward slashes (`/`), and missing delimiters cause accidental filename collisions.',
        'Python 3.4+ provides `pathlib.Path`. Paths are treated as first-class objects rather than raw strings. You combine directories using the intuitive division operator: `path = base_dir / "reports" / "summary.json"`.',
        '`Path` objects provide built-in methods for inspection and directory creation without separate `os` module calls:',
        '- `p.exists()`: Checks if the path exists on disk.',
        '- `p.is_file()`: Verifies that the path points to a file, not a directory.',
        '- `p.parent.mkdir(parents=True, exist_ok=True)`: Creates all parent directories automatically if they do not already exist, without erroring if they exist.',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `from pathlib import Path
import json

# Define directory and file paths using / operator:
output_dir = Path("data") / "exports" / "2026"
file_path = output_dir / "metrics.json"

# Automatically create missing parent directories:
output_dir.mkdir(parents=True, exist_ok=True)

# Write using the Path object directly:
with open(file_path, "w", encoding="utf-8") as f:
    json.dump({"status": "healthy", "uptime_pct": 99.98}, f, indent=2)

print(f"File created successfully: {file_path.resolve()}")`,
          caption: 'Cross-platform directory creation and file paths using pathlib.',
        },
      ],
    },
    {
      id: 'sec-path-traversal-defense',
      title: '3. Defending Against Path Traversal (CWE-22) and Security Boundaries',
      lead: 'Unsanitized user-supplied filenames can escape the target directory using dot-dot-slash (../).',
      paragraphs: [
        'Suppose your web app allows users to view report files by name: `filename = request.get("name")`. If a malicious user supplies `"../../../../etc/passwd"`, a naive path concatenation `base_dir / filename` resolves outside your app directory, leaking sensitive operating system files.',
        'This vulnerability is classified as **Path Traversal (CWE-22)** and is among the most common web security flaws.',
        'To properly defend against path traversal, beginners must understand four distinct security layers:',
        '1. **Normalization (`Path.resolve()`)**: Resolves all relative dot segments (`.` and `..`) and symbolic links to compute a canonical absolute path. Crucially, calling `resolve()` alone does NOT protect your application; it simply reveals the true target on disk.',
        '2. **Containment Validation (`target.is_relative_to(allowed_root)`)**: Compares the resolved target against an authorized directory root. If `target.is_relative_to(base.resolve())` returns `False`, the request attempts to escape the root boundary and must be immediately rejected.',
        '3. **Filesystem Permissions**: Operating system access controls determine whether the application process has permission to read or write the resolved file.',
        '4. **Concurrency and Race Conditions (TOCTOU)**: In high-concurrency multi-tenant environments, a symlink can theoretically be swapped between the time a path is validated and the time it is opened (Time-of-Check to Time-of-Use). While containment validation stops user-input traversal, production server systems also configure sandboxed root directories or open files with restrictive directory file descriptors.',
      ],
      callout: {
        type: 'warning',
        title: 'Security Boundary: Resolution vs. Containment',
        content:
          'Path.resolve() computes the true path on disk, but does NOT confine it. You must pair resolve() with an explicit containment check like target.is_relative_to(allowed_root.resolve()). Never rely on naive string checks like \'".." in path\', which can be bypassed by URL encoding or alternate encodings.',
      },
      codeBlocks: [
        {
          language: 'python',
          code: `from pathlib import Path

def get_safe_file_content(base_folder, requested_name):
    base = Path(base_folder).resolve()
    target = (base / requested_name).resolve()

    # 1. Strictly enforce directory boundary containment:
    if not target.is_relative_to(base):
        raise ValueError(f"Security Alert: Path traversal attempt detected ({requested_name})")

    # 2. Verify target is a genuine file before reading:
    if not target.is_file():
        raise FileNotFoundError(f"Requested file does not exist: {requested_name}")

    with open(target, "r", encoding="utf-8") as f:
        return f.read()`,
          caption: 'Robust path traversal defense combining resolution and explicit root containment.',
        },
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm025-l03-corrupt-json-backup',
    title: 'Atomic Safe Save with Corrupt JSON Recovery',
    context: 'Saving mission-critical application state without risking file corruption during power cuts.',
    scenario: 'Writing state.json. If the write fails or the process is killed midway, the previous valid state.json must not be corrupted.',
    steps: [
      {
        stepNumber: 1,
        title: 'Write to a temporary sibling file',
        action: 'Use Path.with_suffix to create a .tmp file',
        explanation: 'Writing to a temporary file ensures existing valid state is never touched during the write operation.',
        codeOrStructure: 'target = Path("state.json")\ntemp_target = target.with_suffix(".tmp")\nwith open(temp_target, "w", encoding="utf-8") as f:\n    json.dump(data, f, indent=2)',
        expectedOutcome: 'Complete new JSON safely written to .tmp file',
      },
      {
        stepNumber: 2,
        title: 'Atomically replace the destination file',
        action: 'Call temp_target.replace(target)',
        explanation: 'On modern filesystems, Path.replace() is an atomic operating system rename. It either succeeds completely or leaves the original file untouched.',
        codeOrStructure: 'temp_target.replace(target)',
        expectedOutcome: 'Original file replaced instantaneously with zero corruption window',
      },
      {
        stepNumber: 3,
        title: 'Handle fallback read on startup',
        action: 'Wrap json.load in try/except JSONDecodeError',
        explanation: 'If a corrupt file is somehow found, back it up to .corrupt and initialize fresh state.',
        codeOrStructure: 'try:\n    with open(target, "r", encoding="utf-8") as f:\n        return json.load(f)\nexcept (FileNotFoundError, json.JSONDecodeError):\n    return {}',
        expectedOutcome: 'Zero crash on startup even with missing or zero-byte files',
      },
    ],
    takeaway: 'Atomic replacement (write to temp, then rename) is the gold standard for crash-proof persistent file writes.',
  },

  misconceptions: [
    {
      id: 'misc-cm025-l03-bare-except',
      misconception: 'Using except: or except Exception: is good practice because it catches everything.',
      reality: 'Bare except clauses swallow KeyboardInterrupt (Ctrl+C), out-of-memory errors, and typo NameErrors, making code impossible to debug or terminate.',
      whyItMatters: 'Always name the exact exception types you expect and know how to recover from (e.g., FileNotFoundError, JSONDecodeError).',
    },
    {
      id: 'misc-cm025-l03-empty-file-valid-json',
      misconception: 'An empty 0-byte file deserializes to an empty dictionary {} in json.load().',
      reality: 'An empty string is NOT valid JSON. Calling json.loads("") or json.load() on an empty file raises json.JSONDecodeError: Expecting value: line 1 column 1 (char 0).',
      whyItMatters: 'Functions that read files must anticipate empty files and guard against JSONDecodeError.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm025-l03',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Identifying Path Traversal Vulnerabilities',
    prompt:
      'A developer writes this helper function to read user avatars from disk:\n\n```python\nimport os\n\ndef read_avatar(username):\n    path = os.path.join("storage/avatars", username + ".png")\n    with open(path, "rb") as f:\n        return f.read()\n```\n\nWhat security vulnerability exists in this code?',
    options: [
      {
        id: 'opt-a',
        text: 'Path Traversal: An attacker can pass `../../etc/shadow` as the `username`, causing the function to read sensitive operating system files outside `storage/avatars`.',
        isCorrect: true,
        explanation:
          'Correct! os.path.join does not sanitize ".." components. If username is "../../etc/shadow", the path resolves to reading outside the intended avatar directory. The code must resolve the canonical path and check is_relative_to().',
      },
      {
        id: 'opt-b',
        text: 'Encoding Error: Mode "rb" does not specify encoding="utf-8".',
        isCorrect: false,
        explanation: 'Incorrect: Mode "rb" reads raw binary bytes (like image files); encoding is only passed for text modes.',
      },
      {
        id: 'opt-c',
        text: 'Memory leak: os.path.join leaves unclosed file descriptors in memory.',
        isCorrect: false,
        explanation: 'Incorrect: os.path.join is purely a string manipulation function and does not open files or touch file descriptors.',
      },
      {
        id: 'opt-d',
        text: 'The function is completely secure because os.path.join automatically strips ".." from paths.',
        isCorrect: false,
        explanation: 'Incorrect: os.path.join does NOT strip ".." or prevent directory traversal.',
      },
    ],
    hint: 'What happens if a user submits a username containing "../"? Does os.path.join stop them from escaping storage/avatars?',
    evidenceNote: 'Checks ability to spot CWE-22 directory traversal vulnerabilities in filesystem code.',
    version: '1.0.0',
    answerKeyRevision: 'cm025l03-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm025-l03',
    title: 'Independent Practice: Defensive JSON Cache Loader',
    scenario:
      'You are creating a cache manager for an analytics dashboard. You need a function `safe_load_cache(cache_file_path)` that returns a dictionary. If the cache file does not exist, it returns `{}`. If the cache file exists but contains malformed JSON or is completely empty (0 bytes), it renames the corrupt file to `<filename>.corrupt` for later inspection, and returns `{}`. If permissions are denied, it logs an error and returns `{}`.',
    prompt:
      'Which implementation correctly accomplishes this defensive recovery sequence?',
    options: [
      {
        id: 'p-opt-a',
        text: '```python\nimport json\nfrom pathlib import Path\n\ndef safe_load_cache(filepath):\n    p = Path(filepath)\n    try:\n        with open(p, "r", encoding="utf-8") as f:\n            return json.load(f)\n    except FileNotFoundError:\n        return {}\n    except json.JSONDecodeError:\n        corrupt_target = p.with_suffix(p.suffix + ".corrupt")\n        p.replace(corrupt_target)\n        return {}\n    except PermissionError:\n        return {}\n```',
        isCorrect: true,
        explanation:
          'Correct! Handles FileNotFoundError cleanly by returning {}; intercepts JSONDecodeError (which catches both syntax errors and empty 0-byte files), safely renames the corrupt file using p.replace() with a .corrupt suffix, and handles PermissionError gracefully.',
      },
      {
        id: 'p-opt-b',
        text: '```python\nimport json\n\ndef safe_load_cache(filepath):\n    try:\n        return json.load(open(filepath))\n    except:\n        return {}\n```',
        isCorrect: false,
        explanation: 'Incorrect: Bare except swallows interrupts, leaks file descriptors, ignores renaming corrupt files, and omits encoding="utf-8".',
      },
      {
        id: 'p-opt-c',
        text: '```python\nimport json\nimport os\n\ndef safe_load_cache(filepath):\n    if os.path.exists(filepath):\n        return json.load(open(filepath))\n    return {}\n```',
        isCorrect: false,
        explanation: 'Incorrect: Crashes with JSONDecodeError if the file is empty or malformed; does not rename corrupt files.',
      },
      {
        id: 'p-opt-d',
        text: '```python\nimport json\n\ndef safe_load_cache(filepath):\n    with open(filepath, "r", encoding="utf-8") as f:\n        try:\n            return json.load(f)\n        except ValueError:\n            return {}\n```',
        isCorrect: false,
        explanation: 'Incorrect: If filepath does not exist, open() raises FileNotFoundError BEFORE entering the try block, crashing the app.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Places try block outside with open() to catch FileNotFoundError.',
        'Catches json.JSONDecodeError to handle both truncated/empty files and invalid JSON grammar.',
        'Renames corrupt files to preserve forensic evidence without breaking runtime execution.',
        'Uses pathlib.Path with UTF-8 encoding.',
      ],
      evidenceMethod: 'Defensive exception handling and forensic recovery pattern validation',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies defensive file handling against missing, corrupt, and permission-denied conditions.',
  },

  recap: {
    summaryPoints: [
      'Catch specific exceptions: FileNotFoundError, PermissionError, and json.JSONDecodeError.',
      'Never use bare "except:" or indiscriminately catch all Exceptions.',
      'An empty 0-byte file is NOT valid JSON; it raises json.JSONDecodeError.',
      'Use pathlib.Path with the / operator for cross-platform, robust path manipulation.',
      'Defend against Path Traversal (CWE-22) using p.resolve() and resolved.is_relative_to(base).',
      'For crash-proof writes, write to a temporary file and atomically rename with p.replace().',
    ],
    deliberatePracticePrompt:
      'Write a small script that creates an empty 0-byte file and passes it to json.loads. Observe the exact JSONDecodeError raised. Then wrap it in a try/except block that recovers cleanly.',
    nextSuggestedOutcome: {
      id: 'CM-031-L02',
      title: 'Design a function with parameters and return values',
      status: 'Planned Outcome',
    },
  },
}
