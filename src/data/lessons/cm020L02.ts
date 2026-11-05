import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM020_L02: LessonDefinition = {
  metadata: {
    id: 'CM-020-L02',
    moduleId: 'CM-020',
    moduleTitle: 'Python strings and input',
    competencyId: 'PROG-PY-02',
    competencyTitle: 'Convert textual input to numbers safely',
    title: 'Safe Numeric Conversion and Input Validation in Python',
    family: 'Python',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-020-L01',
        title: 'Create and transform strings using indexing and methods',
        status: 'satisfied',
        detail: 'Using strip() and string methods for sanitation.',
      },
      {
        id: 'CM-019-L03',
        title: 'Read console output and distinguish save from run',
        status: 'satisfied',
        detail: 'Understanding runtime exceptions and tracebacks.',
      },
    ],
    learningObjectives: [
      'Recognize that `input()` in Python returns text (`str`) by definition, requiring explicit numeric type casting.',
      'Anticipate and diagnose `ValueError` exceptions caused by passing non-numeric characters, empty strings, or symbols into `int()` or `float()`.',
      'Evaluate the limitations of `str.isdigit()` (which falsely rejects negative signs and decimal points).',
      'Implement robust, defensive type conversion using the Pythonic `try ... except ValueError` pattern with graceful fallback defaults.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm020l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-020-L02',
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
        title: 'Python Official Documentation: Built-in Functions - int() and float()',
        url: 'https://docs.python.org/3/library/functions.html#int',
        note: 'Complete specification of radix bases, whitespace handling, and ValueError raising.',
      },
      {
        title: 'PEP 8 -- Style Guide for Python Code: Programming Recommendations (EAFP vs LBYL)',
        url: 'https://peps.python.org/pep-0008/',
        note: 'Authoritative guidance on exception handling and defensive conversions in Python.',
      },
    ],
  },

  epigraph: {
    quote: 'All input is guilty until proven innocent. The software engineer who assumes a user will enter numbers when prompted for numbers is an engineer whose software will crash on day one.',
    citation: 'Defensive Programming Axiom',
  },

  why: {
    context:
      'In Python, the built-in `input()` function ALWAYS returns a string. If a user types `42`, Python produces the text `"42"`, not the integer `42`. If you attempt to calculate `age + 1`, Python crashes with `TypeError: can only concatenate str (not "int") to str`. If you blindly wrap it in `int(input())` and the user presses Enter or types `"twenty"`, Python crashes with `ValueError`.',
    importance:
      'Production software must never crash when handed malformed user input. Safe input parsing is a non-negotiable requirement for web APIs, CLI utilities, and robust data pipelines.',
    successCriteria: [
      'Explain why `int(" 42 ")` works but `int("42.5")` and `int("forty")` crash.',
      'Explain why `" -5 ".strip().isdigit()` evaluates to `False`.',
      'Write a reusable `safe_int(text, default)` and `safe_float(text, default)` function using `try-except`.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic Python types: `int`, `float`, `str`.',
      'Exception tracebacks from CM-019-L03.',
      'String methods such as `.strip()` from CM-020-L01.',
    ],
    reassurance:
      'Handling errors in Python is not a sign of failure; it is standard language design. Python encourages handling exceptions gracefully.',
  },

  sections: [
    {
      id: 'sec-input-is-string',
      title: 'The Invariant of Input: Everything Starts as Text',
      lead:
        'Terminals, web forms, and standard input streams transfer bytes and characters, never raw integers.',
      paragraphs: [
        'When you call `user_input = input("Enter quantity: ")`, the return value is guaranteed to be of type `str`. Even if the user types `100`, the variable holds `"100"`.',
        'Attempting arithmetic directly on strings produces catastrophic bugs:\n- `"100" + "50"` evaluates to `"10050"` (string concatenation), NOT `150`.\n- `"100" * 3` evaluates to `"100100100"`, NOT `300`.\n- `"100" - 10` raises an immediate `TypeError: unsupported operand type(s) for -: \'str\' and \'int\'`.',
        'To perform mathematical operations, you must explicitly convert (cast) the string to a numeric type using `int()` for whole numbers or `float()` for real numbers.',
      ],
    },
    {
      id: 'sec-value-error-anatomy',
      title: 'The Anatomy of a ValueError',
      lead:
        'Casting functions are unforgiving. If a string cannot be parsed as a valid numeric literal, Python raises a ValueError.',
      paragraphs: [
        'Both `int()` and `float()` automatically ignore leading and trailing whitespace: `int("  42  ")` succeeds and returns `42`.',
        'However, `int()` raises `ValueError: invalid literal for int() with base 10` if the string contains:\n1. Letters or punctuation: `int("abc")`, `int("12a")`, `int("$50")`.\n2. An empty string or whitespace only: `int("")`, `int("   ")`.\n3. A decimal point: `int("42.0")` halts with a ValueError! `int()` only parses pure integer strings. To parse `"42.0"`, you must convert it to a float first (`int(float("42.0"))`) or parse it directly as `float("42.0")`.',
      ],
      callout: {
        type: 'warning',
        title: 'The Decimal Point Surprise',
        content:
          'Many beginners expect `int("3.14")` to truncate to `3`. It does not! Passing a string containing a period to `int()` raises an immediate `ValueError`. You must use `float("3.14")`.',
      },
    },
    {
      id: 'sec-isdigit-pitfall',
      title: 'The str.isdigit() Pitfall (Look Before You Leap)',
      lead:
        'A common beginner approach is to test `if text.isdigit():` before calling `int()`. While intuitive, `isdigit()` has severe blind spots.',
      paragraphs: [
        'The method `str.isdigit()` returns `True` ONLY if all characters in the string are digits ($0..9$) and there is at least one character.',
        'Consider these valid numeric inputs:\n- Negative numbers: `"-42".isdigit()` is `False` because the minus sign `"-"` is not a digit!\n- Decimals: `"3.14".isdigit()` is `False` because the period `"."` is not a digit!\n- Whitespace: `" 42 ".isdigit()` is `False` because spaces are not digits.\n- Unicode subscripts and superscripts: `"²".isdigit()` returns `True`, yet `int("²")` crashes with a ValueError!',
        'Relying on `isdigit()` rejects valid negative numbers and decimal values while occasionally accepting characters that crash `int()`.',
      ],
    },
    {
      id: 'sec-try-except-eafp',
      title: 'The Pythonic Solution: try ... except ValueError (EAFP)',
      lead:
        'In Python, the recommended philosophy is EAFP: "Easier to Ask for Forgiveness than Permission."',
      paragraphs: [
        'Instead of writing dozens of fragile `if` checks to inspect every character, attempt the conversion inside a `try` block. If a `ValueError` occurs, catch it in the `except` block and handle it gracefully without crashing.',
        'This pattern is robust, handles leading signs (`+`, `-`), scientific notation (`1e5`), and arbitrary whitespace automatically.',
      ],
      codeBlocks: [
        {
          language: 'python',
          caption: 'Production-ready safe conversion helpers',
          code: `def safe_int(value_str, default=0):
    try:
        return int(value_str)
    except (ValueError, TypeError):
        return default

def safe_float(value_str, default=0.0):
    try:
        return float(value_str)
    except (ValueError, TypeError):
        return default

# Tests
print(safe_int("  42  "))       # 42
print(safe_int("-15"))          # -15
print(safe_int("invalid", -1))  # -1 (graceful default)
print(safe_float("3.14159"))    # 3.14159
print(safe_float("", 0.0))       # 0.0 (empty string handled)`,
          expectedOutput: "42\n-15\n-1\n3.14159\n0.0",
        },
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm020-l02',
    title: 'Building a Resilient Command-Line Age Verification Prompt',
    context:
      'A console onboarding tool asks the user for their age. If the user enters an invalid value (negative, non-numeric, or blank), the program must explain the issue and re-prompt rather than crash.',
    scenario:
      'Construct a resilient input validation loop using try-except that guarantees a valid integer age between 1 and 120.',
    steps: [
      {
        stepNumber: 1,
        title: 'Structure an indefinite while loop',
        action: 'Use while True to keep prompting until valid input is received.',
        explanation: 'An interactive prompt must repeat until a valid value is returned.',
        codeOrStructure: `while True:\n    raw = input("Enter your age: ").strip()`,
        expectedOutcome: 'Prompt repeats seamlessly on each cycle.',
      },
      {
        stepNumber: 2,
        title: 'Attempt type conversion inside a try-except block',
        action: 'Wrap int(raw) in a try block catching ValueError.',
        explanation:
          'If the user enters `"twenty"` or presses Enter without typing, the exception is caught immediately.',
        codeOrStructure: `    try:\n        age = int(raw)\n    except ValueError:\n        print("Invalid input: Please enter numbers only (e.g., 25).")\n        continue`,
        expectedOutcome: 'Non-numeric input is intercepted cleanly without a traceback.',
      },
      {
        stepNumber: 3,
        title: 'Validate domain-specific range constraints',
        action: 'Verify that age is realistic (1 <= age <= 120).',
        explanation:
          'Even if the user types a valid integer like `-5` or `999`, it must be rejected by business logic.',
        codeOrStructure: `    if 1 <= age <= 120:\n        break\n    print("Age must be between 1 and 120. Try again.")`,
        expectedOutcome: 'Domain constraints enforced.',
      },
      {
        stepNumber: 4,
        title: 'Proceed with verified integer',
        action: 'Return or print the validated age.',
        explanation: 'Once the loop terminates, the integer is verified to be within legal domain limits.',
        codeOrStructure: `print(f"Verified age: {age}")`,
        expectedOutcome: 'Guaranteed valid integer available for downstream logic.',
      },
    ],
    takeaway:
      'Defensive input validation separates lexical conversion (is it an integer?) from semantic range verification (is it a plausible age?). The try-except block guarantees stability.',
  },

  misconceptions: [
    {
      id: 'misc-cm020-l02-1',
      misconception: 'str.isdigit() is the safest way to validate that a string can be converted to an integer.',
      reality:
        'str.isdigit() rejects all negative integers (e.g. "-10") and any string with whitespace. It is far safer to use try: int(s) except ValueError.',
      whyItMatters:
        'Using isdigit() silently breaks software when legitimate negative inputs are supplied by users or financial systems.',
    },
    {
      id: 'misc-cm020-l02-2',
      misconception: 'Catching all exceptions with a bare `except:` is good practice.',
      reality:
        'A bare `except:` intercepts SystemExit, KeyboardInterrupt (Ctrl+C), and MemoryError, making it impossible to stop a running script. Always catch specific exceptions: `except (ValueError, TypeError):`.',
      whyItMatters:
        'Catching specific exceptions prevents masking serious programming bugs while cleanly handling expected input parsing failures.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm020-l02',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Evaluating Type Conversions and isdigit()',
    prompt:
      'Consider the following two Python expressions:\n\n1. `"-25".isdigit()`\n2. `int("10.5")`\n\nWhat are the exact results of evaluating (1) and (2)?',
    options: [
      {
        id: 'opt-a',
        text: '(1) evaluates to `False`; (2) raises a `ValueError`.',
        isCorrect: true,
        explanation:
          'Correct! (1) isdigit() checks if ALL characters are digits; the minus sign "-" is not a digit, so it returns False. (2) int() does not accept strings with decimal points, raising ValueError: invalid literal for int() with base 10: \'10.5\'.',
      },
      {
        id: 'opt-b',
        text: '(1) evaluates to `True`; (2) evaluates to `10`.',
        isCorrect: false,
        explanation:
          'Incorrect. isdigit() does not recognize negative signs, and int() on a float string does not truncate automatically.',
      },
      {
        id: 'opt-c',
        text: '(1) evaluates to `False`; (2) evaluates to `10`.',
        isCorrect: false,
        explanation:
          'Incorrect. int("10.5") raises an immediate ValueError; it does not truncate to 10.',
      },
      {
        id: 'opt-d',
        text: '(1) raises a `TypeError`; (2) raises a `TypeError`.',
        isCorrect: false,
        explanation:
          'Incorrect. Both operations receive valid strings, so no TypeError occurs.',
      },
    ],
    hint: 'Does isdigit() consider the "-" character a digit? What happens when int() encounters a period in a string literal?',
    evidenceNote:
      'Verifies the learner understands isdigit() limitations and int() string conversion rules.',
    version: '1.0.0',
    answerKeyRevision: 'cm020-l02-chk-v1',
  },

  independentPractice: {
    id: 'prac-cm020-l02',
    title: 'Independent Practice: Implementing a Resilient CSV Number Parser',
    scenario:
      'You are importing a CSV column containing transaction amounts. In raw data, entries may contain valid numbers (`"100.50"`), integers (`"25"`), negative values (`"-12.75"`), empty cells (`""`), or corrupted strings (`"N/A"`, `"PENDING"`).',
    prompt:
      'Which implementation of `parse_transaction(raw_text)` guarantees that valid positive and negative numbers are returned as `float`, while empty or corrupted text returns `0.0` without crashing?',
    options: [
      {
        id: 'opt-prac-a',
        text: 'def parse_transaction(raw_text):\n    try:\n        return float(raw_text.strip())\n    except (ValueError, TypeError, AttributeError):\n        return 0.0',
        isCorrect: true,
        explanation:
          'Correct! Stripping whitespace and wrapping float() in a try-except block handling ValueError, TypeError, and AttributeError (in case None is passed) cleanly parses all valid signed floats and safely returns 0.0 for corrupted or empty inputs.',
      },
      {
        id: 'opt-prac-b',
        text: 'def parse_transaction(raw_text):\n    if raw_text.isdigit():\n        return float(raw_text)\n    return 0.0',
        isCorrect: false,
        explanation:
          'Incorrect. isdigit() returns False for all decimal numbers (e.g. "100.50") and negative numbers (e.g. "-12.75"), causing valid transactions to be erroneously wiped out to 0.0.',
      },
      {
        id: 'opt-prac-c',
        text: 'def parse_transaction(raw_text):\n    return float(raw_text) if raw_text != "" else 0.0',
        isCorrect: false,
        explanation:
          'Incorrect. If raw_text is "N/A" or "PENDING", float(raw_text) executes and crashes with a ValueError.',
      },
      {
        id: 'opt-prac-d',
        text: 'def parse_transaction(raw_text):\n    return int(float(raw_text))',
        isCorrect: false,
        explanation:
          'Incorrect. Truncates fractional cents ($100.50 becomes 100) and crashes with ValueError on non-numeric strings.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Recognizes the failure modes of isdigit() with signed and floating-point inputs.',
        'Uses try-except to catch ValueError during numeric casting.',
        'Strips leading/trailing whitespace before parsing.',
        'Returns a safe, typed default fallback on corrupted input.',
      ],
      evidenceMethod: 'defensive_conversion_audit',
      targetDepth: 'Applied defensive parsing of textual numeric streams with exception recovery',
    },
    evidenceNote:
      'Assesses independent implementation of robust numeric parsing from unstructured textual inputs.',
    version: '1.0.0',
    rubricRevision: 'cm020-l02-prac-v1',
  },

  recap: {
    summaryPoints: [
      'input() always returns text (str). You must explicitly convert text to int or float before performing arithmetic.',
      'int() and float() raise ValueError if the string contains non-numeric characters, empty strings, or mismatched decimal points.',
      'str.isdigit() fails on negative numbers and decimals. Never rely on isdigit() alone to validate numbers.',
      'Use the Pythonic try ... except ValueError pattern to catch conversion failures gracefully and assign safe defaults.',
    ],
    deliberatePracticePrompt:
      'Write a 5-line script that prompts a user for their hourly rate and hours worked. Use safe conversion helpers so that if the user enters letters or symbols, the script reprompts rather than crashing with an unhandled exception.',
    nextSuggestedOutcome: {
      id: 'CM-030-L02',
      title: 'Compare declarations, values and type conversions',
      status: 'published',
    },
  },
}
