import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM020_L03: LessonDefinition = {
  metadata: {
    id: 'CM-020-L03',
    moduleId: 'CM-020',
    moduleTitle: 'Python strings and input',
    competencyId: 'PROG-PY-02',
    competencyTitle: 'Handle missing and invalid user input',
    title: 'Handling Missing, Empty, and Malformed User Input in Python',
    family: 'Programming',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-020-L02',
        title: 'Safe Numeric Conversion and Input Validation in Python',
        status: 'satisfied',
        detail: 'Type conversion and ValueError exception handling.',
      },
    ],
    learningObjectives: [
      'Clean raw user input strings using `.strip()`, `.lower()`, and `.split()` before validation checks.',
      'Detect empty strings, whitespace-only entries, and missing input cleanly using truthiness and length checks.',
      'Implement defensive validation guards for required fields and fallback default values.',
      'Construct a robust re-prompt loop that continues prompting until valid input is supplied without crashing.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm020l03-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-020-L03',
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
        title: 'Python Official Documentation: Built-in Types (str methods)',
        url: 'https://docs.python.org/3/library/stdtypes.html#string-methods',
        note: 'Authoritative specification for strip, isdigit, and string validation helpers.',
      },
      {
        title: 'Real Python: Basic Input and Output in Python',
        note: 'Best practices for handling console user input and input sanitization.',
      },
    ],
  },

  epigraph: {
    quote: 'Rule Number One of Software Security: Never trust user input. Assume it is missing, malformed, or malicious until proven otherwise.',
    citation: 'Secure Coding Principles',
  },

  why: {
    context:
      'In real programs, users do unexpected things: they press Enter without typing anything, paste trailing spaces, type letters into numeric fields, or enter special characters. A fragile program crashes with an unhandled exception; a professional program sanitizes input, validates boundaries, and provides clear corrective prompts.',
    importance:
      'Robust input sanitization prevents silent data corruption, crashes, and fundamental security vulnerabilities like SQL injection or command injection.',
    successCriteria: [
      'Strip leading and trailing whitespace from raw input.',
      'Differentiate truly empty or whitespace-only inputs from valid values.',
      'Provide sensible default fallback values when non-critical input is omitted.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Python strings, `input()` function, and variables.',
      '`try` and `except ValueError` blocks from CM-020-L02.',
    ],
    reassurance:
      'Handling invalid input does not require complex regular expressions; standard Python string methods and simple conditional guards handle 95% of real-world scenarios.',
  },

  sections: [
    {
      id: 'sec-sanitization',
      title: 'Sanitizing Input: Trimming and Normalization',
      lead:
        'Raw input from users or external files often contains invisible whitespace, accidental carriage returns, and erratic capitalization.',
      paragraphs: [
        'The first step in input processing is normalization. The `.strip()` method returns a new string with all leading and trailing whitespace characters (spaces, tabs, newlines) removed. Internal spaces between words are preserved.',
        'Consider `raw_name = "  Alice Smith \\n"`. Calling `cleaned = raw_name.strip()` produces `"Alice Smith"`. Calling `.lower()` or `.upper()` ensures case-insensitive matching: `cleaned.lower() == "alice smith"`.',
        'In Python, an empty string `""` evaluates to `False` in a boolean context, while any non-empty string evaluates to `True`. After stripping, you can detect missing input directly with `if not cleaned:` or `if len(cleaned) == 0:`.',
      ],
      codeBlocks: [
        {
          language: 'python',
          caption: 'Sanitizing and Checking for Empty Input',
          code: `raw_input = "   "
cleaned = raw_input.strip()

if not cleaned:
    print("Error: Input cannot be empty!")
else:
    print(f"Valid entry: {cleaned}")`,
          expectedOutput: 'Error: Input cannot be empty!',
        },
      ],
      keyTerms: [
        {
          term: 'Whitespace Sanitization',
          definition: 'Removing extraneous spaces, tabs, and newline characters from string boundaries using .strip().',
        },
        {
          term: 'String Truthiness',
          definition: 'In Python, empty strings "" evaluate to False, while non-empty strings evaluate to True in conditional expressions.',
        },
      ],
    },
    {
      id: 'sec-default-fallbacks',
      title: 'Default Fallback Values and Guard Clauses',
      lead:
        'When optional configuration or inputs are omitted, provide predictable defaults.',
      paragraphs: [
        'Python allows elegant default assignments using the `or` operator. If the left operand is falsy (such as an empty stripped string), Python returns the right operand: `port = input("Port [8080]: ").strip() or "8080"`.',
        'If the user simply presses Enter, `input().strip()` is `""` (falsy), so `port` safely defaults to `"8080"`.',
      ],
    },
  ],

  technicalNotes: [
    {
      id: 'tn-strip-immutability',
      number: '1.1',
      title: 'Strings are Immutable in Python',
      content:
        'Remember that `user_text.strip()` does NOT modify `user_text` in place. It returns a brand-new string. You must reassign it: `user_text = user_text.strip()`.',
    },
  ],

  diagram: {
    id: 'diag-input-validation-pipeline',
    title: 'The Defensive Input Validation Pipeline',
    caption: 'Every input passes through sanitization, existence check, and type validation before acceptance.',
    type: 'ascii-flow',
    asciiArt: `
  [ Raw User Input: "  120  " ]
                |
                v  .strip()
  [ Sanitized String: "120" ]
                |
                v  if not text?
        [ Empty? ] ----YES----> [ Reject / Apply Default ]
                |
               NO
                |
                v  try int(text)?
        [ Numeric? ] ---FAIL---> [ Reprompt User ]
                |
             SUCCESS
                |
                v
  [ Accepted Valid Quantity: 120 ]
`,
  },

  workedExample: {
    id: 'wex-cm020-l03',
    title: 'Worked Example: Robust Age Input Collector with Fallback',
    context: 'Interactive console application form validation.',
    scenario:
      'Write a function to collect a user age. The user may enter whitespace or non-numeric text. If the user submits an empty string, default age to 18. If the user enters invalid characters, catch the error and reject with a descriptive message.',
    steps: [
      {
        stepNumber: 1,
        title: 'Receive and strip raw input',
        action: 'Capture string from input and remove boundary whitespace.',
        explanation: 'raw = "   25   "; cleaned = raw.strip() produces "25".',
        codeOrStructure: 'cleaned = raw_input.strip()',
        expectedOutcome: 'cleaned contains no leading or trailing whitespace.',
      },
      {
        stepNumber: 2,
        title: 'Check for empty input and apply default',
        action: 'If cleaned string is empty, apply default age.',
        explanation: 'if not cleaned: return 18',
        codeOrStructure: 'if not cleaned: age = 18',
        expectedOutcome: 'Missing input handled gracefully with default 18.',
      },
      {
        stepNumber: 3,
        title: 'Defensively convert to integer',
        action: 'Use try-except block to guard int() conversion.',
        explanation: 'try: age = int(cleaned); if age < 0: raise ValueError; except ValueError: return "Invalid age".',
        codeOrStructure: 'try:\n    age = int(cleaned)\nexcept ValueError:\n    return "Invalid age"',
        expectedOutcome: 'Non-numeric text caught without program crash.',
      },
    ],
    takeaway:
      'Sanitize first with strip(), check for empty strings, and wrap type casting in try-except to guarantee program resilience.',
  },

  misconceptions: [
    {
      id: 'misc-cm020-l03-1',
      misconception: 'Checking `user_input != ""` is sufficient to detect blank entries.',
      reality:
        'If the user enters spaces (e.g. `"   "`), `user_input != ""` evaluates to True! You must call `.strip()` first: `user_input.strip() != ""`.',
      whyItMatters:
        'Whitespace-only strings bypass naive equality checks and cause downstream conversion failures.',
    },
    {
      id: 'misc-cm020-l03-2',
      misconception: 'Calling `.strip()` alters the original string variable.',
      reality:
        'Python strings are strictly immutable. `.strip()` returns a new string; without reassigning, the variable remains uncleaned.',
      whyItMatters:
        'Failing to reassign cleaned strings is one of the most common beginner Python bugs.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm020-l03',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Whitespace Truthiness and Sanitization',
    prompt:
      'What does the expression `bool("   ".strip())` evaluate to in Python?',
    options: [
      {
        id: 'opt-1',
        text: 'False',
        isCorrect: true,
        explanation: '"   ".strip() removes all whitespace, returning the empty string "". In Python, bool("") is False.',
      },
      {
        id: 'opt-2',
        text: 'True',
        isCorrect: false,
        explanation: 'While bool("   ") is True, calling .strip() leaves an empty string, which is falsy.',
      },
      {
        id: 'opt-3',
        text: 'None',
        isCorrect: false,
        explanation: 'bool() always returns a boolean True or False, never None.',
      },
      {
        id: 'opt-4',
        text: 'Raises a ValueError',
        isCorrect: false,
        explanation: 'Stripping whitespace and converting to boolean never raises an error.',
      },
    ],
    hint: 'First evaluate what "   ".strip() produces. Then consider the truthiness of an empty string.',
    evidenceNote: 'Demonstrates understanding of whitespace stripping and string boolean evaluation.',
  },

  independentPractice: {
    id: 'prac-cm020-l03',
    title: 'Independent Practice: Implementing Safe Port Configuration Parser',
    scenario:
      'Implement an input parser for server port configuration. If user input is empty or whitespace, return default 8000. If user enters "9000 ", strip and return 9000. If user enters "eighty", catch ValueError and return -1.',
    prompt:
      'Which code pattern correctly implements this input sanitization, default fallback, and exception guard?',
    options: [
      {
        id: 'opt-p1',
        text: 'cleaned = raw.strip(); if not cleaned: return 8000; try: return int(cleaned) except ValueError: return -1',
        isCorrect: true,
        explanation: 'Correctly strips whitespace, detects empty entries to return default 8000, and safely parses integers while handling malformed input with -1.',
      },
      {
        id: 'opt-p2',
        text: 'if raw == "": return 8000; return int(raw)',
        isCorrect: false,
        explanation: 'Fails if input contains trailing spaces ("9000 ") or if non-numeric text crashes the program.',
      },
      {
        id: 'opt-p3',
        text: 'raw.strip(); return int(raw) or 8000',
        isCorrect: false,
        explanation: 'raw.strip() does not mutate raw in place, and int("") crashes before or can execute.',
      },
      {
        id: 'opt-p4',
        text: 'return int(raw.strip() or 8000)',
        isCorrect: false,
        explanation: 'While elegant for numbers, if the user inputs "eighty", int("eighty") crashes without try-except.',
      },
    ],
    rubric: {
      targetDepth: 'Defensive Input Processing',
      observableCriteria: [
        'Strips boundary whitespace from raw string',
        'Provides default fallback 8000 for empty or whitespace-only inputs',
        'Guards int() conversion inside try-except block',
        'Returns error sentinel -1 on ValueError without crashing',
      ],
      evidenceMethod: 'defensive_input_parser_validation',
    },
    evidenceNote: 'Candidate independently combines string sanitization, truthiness checking, and exception handling.',
  },

  recap: {
    summaryPoints: [
      'Always sanitize raw input using `.strip()` before checking validity.',
      'An empty string `""` evaluates to `False`, making `if not text.strip():` the canonical emptiness check.',
      'Wrap type conversions like `int()` and `float()` in `try...except ValueError` blocks to catch malformed input.',
    ],
    deliberatePracticePrompt:
      'Write a small script that asks for a username. Strip whitespace, verify it is at least 3 characters long, and re-prompt if empty.',
    nextSuggestedOutcome: {
      id: 'CM-021-L01',
      title: 'Trace if, elif and else decisions',
      status: 'Published Lesson',
    },
  },
}
