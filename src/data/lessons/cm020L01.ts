import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM020_L01: LessonDefinition = {
  metadata: {
    id: 'CM-020-L01',
    moduleId: 'CM-020',
    moduleTitle: 'Python strings and input',
    competencyId: 'PROG-PY-02',
    competencyTitle: 'Create and transform strings using indexing and methods',
    title: 'Python String Operations: Indexing, Slicing, Immutability, and Methods',
    family: 'Python',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-019-L02',
        title: 'Evaluate arithmetic expressions and literal values in Python',
        status: 'satisfied',
        detail: 'Understanding string literals and variables.',
      },
      {
        id: 'CM-019-L03',
        title: 'Read console output and distinguish save from run',
        status: 'satisfied',
        detail: 'Interpreting tracebacks and TypeError exceptions.',
      },
    ],
    learningObjectives: [
      'Access individual characters in Python strings using zero-based and negative indexing without off-by-one errors.',
      'Extract substrings using half-open slicing syntax `[start:stop:step]`, identifying non-inclusive boundaries.',
      'Explain string immutability in Python, recognizing why attempting in-place character assignment raises a TypeError.',
      'Apply standard string transformation methods (`strip()`, `replace()`, `split()`, `join()`, `lower()`) to sanitize raw text.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm020l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-020-L01',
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
        title: 'Python Official Documentation: Text Sequence Type - str',
        url: 'https://docs.python.org/3/library/stdtypes.html#text-sequence-type-str',
        note: 'Complete documentation for str methods, slicing semantics, and Unicode support.',
      },
      {
        title: 'Fluent Python (2nd Edition, Chapter 4: Unicode Text versus Bytes)',
        note: 'Authoritative treatment of Python string immutability, encoding, and slicing.',
      },
    ],
  },

  epigraph: {
    quote: 'In computer science, strings are not merely letters typed on a screen; they are immutable ordered sequences of symbols. You cannot change a word by repainting one letter; you carve an entirely new inscription.',
    citation: 'Foundations of Programming Languages',
  },

  why: {
    context:
      'Nearly all external data arriving at a program—web requests, database records, CSV files, user terminal input—arrives as text. If you cannot parse strings, clean whitespace, extract subfields, or format outputs, your software cannot communicate with the real world.',
    importance:
      'String manipulation is the bedrock of input validation, web development, data engineering, and technical coding interviews. Understanding indexing and immutability prevents subtle performance leaks and runtime crashes.',
    successCriteria: [
      'Extract characters and substrings using both positive and negative index offsets.',
      'Explain why `s[0] = "H"` fails and how to correctly produce an updated string.',
      'Chain string methods (`strip().lower().replace()`) to clean unformatted user inputs.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Declaring variables and printing strings in Python (`CM-019-L02`).',
      'The concept of zero-based counting.',
    ],
    reassurance:
      'String indexing follows strict mathematical rules. Once you understand the "fencepost" model of slicing, you will never get confused by boundaries again.',
  },

  sections: [
    {
      id: 'sec-indexing',
      title: 'Zero-Based and Negative Indexing',
      lead:
        'Strings are ordered sequences of characters. Each position has both a forward and a reverse index.',
      paragraphs: [
        'Python strings are **zero-indexed**: the very first character resides at index `0`, the second at index `1`, and the $N$-th character at index $N-1$. If a string has length $N$ (checked via `len(s)`), attempting to access index `N` raises an `IndexError: string index out of range` because the valid forward range is $0$ to $N-1$.',
        'Python also supports **negative indexing** for convenience: index `-1` refers to the final character, `-2` refers to the second-to-last character, down to `-N` which refers back to the first character. This eliminates awkward expressions like `s[len(s) - 1]`.',
      ],
      codeBlocks: [
        {
          language: 'python',
          caption: 'Forward and negative indexing in Python',
          code: `text = "PYTHON"
# Index:    0   1   2   3   4   5
# Neg:     -6  -5  -4  -3  -2  -1

print(text[0])   # 'P'
print(text[5])   # 'N'
print(text[-1])  # 'N' (last character)
print(text[-2])  # 'O' (second-to-last)`,
          expectedOutput: "P\nN\nN\nO",
        },
      ],
    },
    {
      id: 'sec-slicing',
      title: 'String Slicing: The Half-Open Interval [start:stop:step]',
      lead:
        'Slicing extracts a substring using the formula `s[start:stop:step]`.',
      paragraphs: [
        'The most critical rule of Python slicing is that the **`stop` boundary is non-inclusive**. A slice `s[start:stop]` includes character `start` and continues up to, but does NOT include, character `stop`. In mathematical notation, it is the half-open interval $[\\text{start}, \\text{stop})$.',
        'For example, in `text = "PYTHON"`, the slice `text[0:2]` extracts indices 0 and 1, producing `"PY"`. The character at index 2 (`"T"`) is excluded. A helpful mental rule: the number of characters in `s[i:j]` is simply $j - i$ ($2 - 0 = 2$).',
        'Defaults: If `start` is omitted (`s[:3]`), it defaults to 0. If `stop` is omitted (`s[2:]`), it defaults to the end of the string. The optional third parameter is `step`: `s[::2]` takes every second character, while `s[::-1]` reverses the string.',
      ],
      codeBlocks: [
        {
          language: 'python',
          caption: 'Slicing patterns and boundaries',
          code: `code = "REF-9824-US"

prefix = code[:3]       # From start up to index 3 -> 'REF'
number = code[4:8]      # Indices 4, 5, 6, 7 -> '9824'
country = code[-2:]     # Last two characters -> 'US'
reversed_code = code[::-1] # 'SU-4289-FER'

print(prefix, number, country)`,
          expectedOutput: 'REF 9824 US',
        },
      ],
    },
    {
      id: 'sec-immutability',
      title: 'String Immutability: You Cannot Mutate in Place',
      lead:
        'In Python, strings are immutable objects. Once created in memory, their contents can never be changed.',
      paragraphs: [
        'If you attempt to modify a character in place via assignment (`text[0] = "J"`), Python halts with `TypeError: \'str\' object does not support item assignment`.',
        'When you call a string method like `text.lower()` or `text.replace("cat", "dog")`, Python does NOT modify the original string. It constructs a brand-new string in memory and returns it. If you do not assign the returned result to a variable (e.g., `text = text.lower()`), the transformation is immediately discarded.',
      ],
      callout: {
        type: 'warning',
        title: 'The Discarded Return Trap',
        content:
          'Writing `s.strip()` on its own does nothing to `s`! You must rebind the result: `s = s.strip()`. Always remember that string methods produce new strings; they never mutate the original in place.',
      },
    },
    {
      id: 'sec-string-methods',
      title: 'Essential String Transformation Methods',
      lead:
        'Python provides a rich built-in library of methods for cleaning and splitting text.',
      paragraphs: [
        '1. **`strip()`**: Removes leading and trailing whitespace (spaces, tabs, newlines). Essential for sanitizing user terminal inputs.',
        '2. **`lower()` / `upper()`**: Normalizes case so comparisons are case-insensitive (`email.strip().lower()`).',
        '3. **`replace(old, new)`**: Substitutes all occurrences of a substring with replacement text.',
        '4. **`split(delimiter)`**: Breaks a string into a list of substrings along a separator (e.g., `"a,b,c".split(",")` produces `["a", "b", "c"]`).',
        '5. **`join(iterable)`**: Concatenates a list of strings using the caller string as the delimiter (e.g., `"-".join(["2026", "11", "04"])` produces `"2026-11-04"`).',
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm020-l01',
    title: 'Sanitizing and Parsing a Raw User Registration Record',
    context:
      'A web application receives a messy input record from a form: `raw_record = "  USER_ID:94821;EMAIL:Alex.DEV@EXAMPLE.COM;ROLE:admin  "`.',
    scenario:
      'Clean the record, extract the sanitized email in lowercase, and isolate the 5-digit user ID.',
    steps: [
      {
        stepNumber: 1,
        title: 'Strip outer whitespace and split into fields',
        action: 'Chain strip() and split(";") to create a clean list of key-value pairs.',
        explanation:
          'Calling `.strip()` removes leading/trailing spaces. `.split(";")` breaks it into `[\'USER_ID:94821\', \'EMAIL:Alex.DEV@EXAMPLE.COM\', \'ROLE:admin\']`.',
        codeOrStructure: `fields = raw_record.strip().split(";")`,
        expectedOutcome: 'A list of 3 clean field strings.',
      },
      {
        stepNumber: 2,
        title: 'Extract and parse the user ID field',
        action: 'Isolate the first field and use slicing or split to retrieve the numeric string.',
        explanation:
          'The first item is `"USER_ID:94821"`. Slicing `fields[0][8:]` or splitting by `":"` extracts `"94821"`.',
        codeOrStructure: `user_id = fields[0].split(":")[1]  # '94821'`,
        expectedOutcome: 'user_id is successfully isolated as "94821".',
      },
      {
        stepNumber: 3,
        title: 'Extract and normalize the email address',
        action: 'Isolate the second field, extract the email text, and convert it to lowercase.',
        explanation:
          '`fields[1]` is `"EMAIL:Alex.DEV@EXAMPLE.COM"`. Splitting by `":"` yields `"Alex.DEV@EXAMPLE.COM"`. Calling `.lower()` normalizes it.',
        codeOrStructure: `raw_email = fields[1].split(":")[1]\nclean_email = raw_email.lower()  # 'alex.dev@example.com'`,
        expectedOutcome: 'clean_email is normalized to "alex.dev@example.com".',
      },
    ],
    takeaway:
      'By combining strip(), split(), and lower(), complex unstructured text is reliably parsed into clean, deterministic data fields.',
  },

  misconceptions: [
    {
      id: 'misc-cm020-l01-1',
      misconception: 'The slice s[1:4] includes character at index 4.',
      reality:
        'Slices in Python are half-open: [start:stop). Index 4 is strictly excluded. s[1:4] extracts indices 1, 2, and 3 only.',
      whyItMatters:
        'Assuming stop is inclusive causes off-by-one errors where the final character is accidentally included or missed.',
    },
    {
      id: 'misc-cm020-l01-2',
      misconception: 'Calling text.replace("a", "b") modifies the variable text.',
      reality:
        'Strings are immutable. text.replace() returns a new string in memory. Unless assigned back (text = text.replace("a", "b")), text remains unchanged.',
      whyItMatters:
        'Calling methods without capturing their return value is a rampant source of silent bugs in beginner code.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm020-l01',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Slicing Indices and Immutability',
    prompt:
      'Given the string `filepath = "/usr/local/bin/python"`:\n\n1. What does `filepath[5:10]` evaluate to?\n2. What happens if you execute `filepath[0] = "~"`?',
    options: [
      {
        id: 'opt-a',
        text: '`filepath[5:10]` evaluates to `"local"`; `filepath[0] = "~"` raises a TypeError.',
        isCorrect: true,
        explanation:
          'Correct! Indices: 0:\'/\', 1:\'u\', 2:\'s\', 3:\'r\', 4:\'/\', 5:\'l\', 6:\'o\', 7:\'c\', 8:\'a\', 9:\'l\', 10:\'/\'. Slice [5:10] takes indices 5..9 which spells "local". Assigning to filepath[0] raises a TypeError because Python strings are immutable.',
      },
      {
        id: 'opt-b',
        text: '`filepath[5:10]` evaluates to `"/local"`; `filepath[0] = "~"` mutates the string to `"~usr/local/bin/python"`.',
        isCorrect: false,
        explanation:
          'Incorrect. Index 4 is \'/\', index 5 is \'l\'. Strings cannot be mutated in place in Python.',
      },
      {
        id: 'opt-c',
        text: '`filepath[5:10]` evaluates to `"local/"`; `filepath[0] = "~"` raises an IndexError.',
        isCorrect: false,
        explanation:
          'Incorrect. The stop index 10 (\'/\') is not included in the slice. Mutating raises a TypeError, not an IndexError.',
      },
      {
        id: 'opt-d',
        text: '`filepath[5:10]` evaluates to `"usr/l"`; `filepath[0] = "~"` creates a new variable.',
        isCorrect: false,
        explanation:
          'Incorrect. Index 5 is not where "usr" begins.',
      },
    ],
    hint: 'Count the characters starting from index 0 for the leading slash. Remember that the stop index 10 is excluded. What exception is raised when modifying an immutable object?',
    evidenceNote:
      'Verifies the learner applies zero-based slicing boundaries and recognizes string immutability.',
    version: '1.0.0',
    answerKeyRevision: 'cm020-l01-chk-v1',
  },

  independentPractice: {
    id: 'prac-cm020-l01',
    title: 'Independent Practice: Parsing Log Data and Sanitizing Fields',
    scenario:
      'You are building a log parser for web traffic. An incoming log entry is formatted as:\n`raw_log = "  TIMESTAMP:2026-11-04T12:00:00Z | STATUS:404 | PATH:/API/V1/USERS/  "`\n\nYou need to extract the status code as a clean string and the normalized path in lowercase without trailing slashes.',
    prompt:
      'Which sequence of operations correctly extracts `status` as `"404"` and `clean_path` as `"/api/v1/users"`?',
    options: [
      {
        id: 'opt-prac-a',
        text: 'Split by `"|"`, extract status via `.strip().split(":")[1]`, and extract path via `.strip().split(":")[1].lower().rstrip("/")`.',
        isCorrect: true,
        explanation:
          'Correct! Splitting by "|" gives 3 chunks. For chunk 1 (`" STATUS:404 "`), strip() removes spaces, split(":") gives ["STATUS", "404"]. For chunk 2 (`" PATH:/API/V1/USERS/  "`), strip() removes spaces, split(":") gives ["PATH", "/API/V1/USERS/"], lower() produces "/api/v1/users/", and rstrip("/") removes the trailing slash yielding "/api/v1/users".',
      },
      {
        id: 'opt-prac-b',
        text: '`status = raw_log[40:43]; clean_path = raw_log[52:].lower()`',
        isCorrect: false,
        explanation:
          'Incorrect. Hardcoded magic character offsets are extremely brittle and fail if timestamps or status lengths shift.',
      },
      {
        id: 'opt-prac-c',
        text: '`raw_log.split(":"); status = raw_log[2]; clean_path = raw_log[3].lower()`',
        isCorrect: false,
        explanation:
          'Incorrect. raw_log.split(":") without delimiter consideration creates an unmanaged array; also split returns a new list and does not mutate raw_log.',
      },
      {
        id: 'opt-prac-d',
        text: '`status = raw_log.replace("STATUS:", ""); clean_path = raw_log.lower()`',
        isCorrect: false,
        explanation:
          'Incorrect. This does not isolate the status or path fields from the timestamp or other log elements.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Uses robust string splitting by delimiters instead of fragile hardcoded index offsets.',
        'Strips whitespace from isolated field tokens.',
        'Normalizes path case using .lower().',
        'Strips trailing slashes using .rstrip("/").',
      ],
      evidenceMethod: 'string_transformation_audit',
      targetDepth: 'Applied text parsing, case normalization, and whitespace sanitation',
    },
    evidenceNote:
      'Assesses independent formulation of multi-step string parsing and cleaning workflows.',
    version: '1.0.0',
    rubricRevision: 'cm020-l01-prac-v1',
  },

  recap: {
    summaryPoints: [
      'Strings are zero-indexed from the left (0 to N-1) and negatively indexed from the right (-1 to -N).',
      'Slices use the half-open interval [start:stop) where the stop index is excluded. The length of s[i:j] is j - i.',
      'Strings are immutable. Methods like replace() and strip() return new string instances and never mutate the original in place.',
      'Methods can be chained (e.g. s.strip().lower().split()) for fluent data cleaning.',
    ],
    deliberatePracticePrompt:
      'In a Python interactive shell, take the string `"PlacementOS-2026"`. Extract `"Placement"`, extract `"2026"`, extract `"OS"`, and reverse the entire string using a slice `[::-1]`. Verify your results.',
    nextSuggestedOutcome: {
      id: 'CM-020-L02',
      title: 'Convert textual input to numbers safely',
      status: 'published',
    },
  },
}
