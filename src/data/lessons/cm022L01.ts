import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM022_L01: LessonDefinition = {
  metadata: {
    id: 'CM-022-L01',
    moduleId: 'CM-022',
    moduleTitle: 'Functions and modular tasks',
    competencyId: 'PROG-PY-04',
    competencyTitle: 'Define functions with parameters and return results',
    title: 'Modular Python Functions: Parameters, Arguments, and Return Values',
    family: 'Programming',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-021-L01',
        title: 'Trace if, elif and else decisions',
        status: 'satisfied',
        detail: 'Conditional logic and guard clauses.',
      },
    ],
    learningObjectives: [
      'Define modular reusable functions using the `def function_name(params):` syntax.',
      'Differentiate function parameters (placeholders in definition) from arguments (actual values passed at call time).',
      'Contrast returning values with `return` versus printing values to console with `print()`.',
      'Implement early returns as guard clauses to simplify complex conditional logic.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm022l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-022-L01',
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
        title: 'Python Official Tutorial: Defining Functions',
        url: 'https://docs.python.org/3/tutorial/controlflow.html#defining-functions',
        note: 'Official guide to Python function definitions, parameter passing, and return statements.',
      },
    ],
  },

  epigraph: {
    quote: 'Functions are the fundamental building blocks of program organization. They turn repeated, tangled code into named, testable ideas.',
    citation: 'Structure and Interpretation of Computer Programs',
  },

  why: {
    context:
      'Without functions, programs become giant monolithic scripts where the same 10 lines of code are copied and pasted twenty times. When a bug is found, you have to find and fix all twenty copies. A function packages a specific computational recipe into a named, reusable unit that accepts inputs, performs a task, and yields an output.',
    importance:
      'Functions are the primary abstraction boundary in software engineering. They enable unit testing, code reuse, modular architecture, and team collaboration.',
    successCriteria: [
      'Declare functions with appropriate parameter lists and docstrings.',
      'Use `return` to send data back to caller functions without side-effects.',
      'Differentiate functions that compute values from procedures that produce console output.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Python variables and expression evaluation.',
      'Indented blocks (4 spaces) defining statement bodies.',
    ],
    reassurance:
      'A function is like a mathematical machine: you feed arguments into its parameter slots, it runs its internal steps, and hands you back a result with `return`.',
  },

  sections: [
    {
      id: 'sec-function-definition',
      title: 'Defining Functions and Parameter Slots',
      lead:
        'A function is declared with `def`, followed by the function name, parentheses enclosing parameters, and a colon.',
      paragraphs: [
        'Parameters are the variable names listed in the function definition header: `def calculate_tax(subtotal, rate=0.05):`. They act as local placeholders for incoming data.',
        'Arguments are the actual data values supplied when invoking the function: `tax = calculate_tax(100.0, 0.08)`. Inside the function, `subtotal` becomes `100.0` and `rate` becomes `0.08`.',
      ],
      codeBlocks: [
        {
          language: 'python',
          caption: 'Basic Function with Return Value',
          code: `def calculate_bmi(weight_kg, height_m):
    """Calculate Body Mass Index given weight in kg and height in meters."""
    if height_m <= 0:
        return None  # guard against division by zero
    return round(weight_kg / (height_m ** 2), 1)

patient_bmi = calculate_bmi(70, 1.75)
print(f"Patient BMI: {patient_bmi}")`,
          expectedOutput: 'Patient BMI: 22.9',
        },
      ],
      keyTerms: [
        {
          term: 'Parameter',
          definition: 'A variable named in the function definition header that receives input data.',
        },
        {
          term: 'Argument',
          definition: 'The concrete value or expression passed to the function when it is invoked.',
        },
        {
          term: 'Return Value',
          definition: 'The data value sent back to the calling code by the return statement.',
        },
      ],
    },
    {
      id: 'sec-return-vs-print',
      title: 'The Vital Difference: return versus print()',
      lead:
        '`print()` displays text on the human terminal screen; `return` hands data back to the program.',
      paragraphs: [
        'A function that only calls `print()` produces terminal output, but returns `None` to the program. If you write `result = print_total(10, 20)`, `result` will hold `None`, preventing further calculation.',
        'A function that uses `return` sends data directly to the caller, allowing results to be saved into variables, passed to other functions, or composed into complex expressions.',
      ],
    },
  ],

  technicalNotes: [
    {
        id: 'tn-implicit-none',
        number: '1.1',
      title: 'Functions Without return Hand Back None',
      content:
        'In Python, if execution reaches the end of a function body without encountering a `return` statement, Python implicitly returns `None`.',    },
  ],

  diagram: {
    id: 'diag-function-blackbox',
    title: 'Function Input-Processing-Output Model',
    caption: 'Arguments map to parameters; internal logic computes; return yields output.',
    type: 'ascii-flow',
    asciiArt: `
  [ Caller: calculate_bmi(70, 1.75) ]
                 |
      Arguments: (70, 1.75)
                 v
  +---------------------------------------+
  | def calculate_bmi(weight_kg, height_m)|
  |   weight_kg = 70                      |
  |   height_m  = 1.75                    |
  |   bmi = 70 / (1.75 ** 2) -> 22.857    |
  |   return 22.9                         |
  +---------------------------------------+
                 |
      Return Value: 22.9
                 v
  [ Caller: patient_bmi = 22.9 ]
`,
  },

  workedExample: {
    id: 'wex-cm022-l01',
    title: 'Worked Example: Guard Clauses and Currency Formatter',
    context: 'Financial reporting utility.',
    scenario:
      'Write a function `format_currency(amount, currency_symbol="$")` that formats numbers into strings like "$1,250.00". If amount is negative, return "-$1,250.00". If amount is not a valid number (None), return "N/A" immediately using a guard clause.',
    steps: [
      {
        stepNumber: 1,
        title: 'Define function signature with default parameter',
        action: 'Declare def format_currency with amount and default currency_symbol="$".',
        explanation: 'def format_currency(amount, currency_symbol="$"):',
        codeOrStructure: 'def format_currency(amount, currency_symbol="$"):',
        expectedOutcome: 'Function signature declared.',
      },
      {
        stepNumber: 2,
        title: 'Add guard clause for missing data',
        action: 'If amount is None, return "N/A" immediately.',
        explanation: 'if amount is None: return "N/A"',
        codeOrStructure: 'if amount is None:\n    return "N/A"',
        expectedOutcome: 'Missing data handled at top of function.',
      },
      {
        stepNumber: 3,
        title: 'Format amount with sign handling',
        action: 'Format absolute value with 2 decimal places and prepend sign.',
        explanation: 'sign = "-" if amount < 0 else ""; abs_amt = abs(amount); return f"{sign}{currency_symbol}{abs_amt:,.2f}"',
        codeOrStructure: 'sign = "-" if amount < 0 else ""\nreturn f"{sign}{currency_symbol}{abs(amount):,.2f}"',
        expectedOutcome: 'Formatted currency string returned.',
      },
    ],
    takeaway:
      'Guard clauses at the top of a function eliminate nested if-else structures by exiting early on invalid or edge-case inputs.',
  },

  misconceptions: [
    {
      id: 'misc-cm022-l01-1',
      misconception: 'Calling `print()` inside a function is the same as returning a value.',
      reality:
        'Print sends characters to standard output for human eyes; return transfers data back into program memory. A function that only prints returns `None`.',
      whyItMatters:
        'Attempting to perform arithmetic on the return value of a print-only function causes `TypeError: unsupported operand type(s) for +: NoneType and int`.',
    },
    {
      id: 'misc-cm022-l01-2',
      misconception: 'Statements after a `return` statement will still execute.',
      reality:
        'A `return` statement immediately terminates execution of the function and exits. Any code placed after a return in the same block is unreachable dead code.',
      whyItMatters:
        'Placing cleanup or logging after a return statement results in silently skipped code.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm022-l01',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Return vs Print Value',
    prompt:
      'What is stored in variable `z` after executing the following code?\n```python\ndef add_numbers(a, b):\n    print(a + b)\n\nz = add_numbers(5, 7)\n```',
    options: [
      {
        id: 'opt-1',
        text: 'None',
        isCorrect: true,
        explanation: 'add_numbers prints 12 to the console, but contains no return statement. In Python, functions without a return statement implicitly return None.',
      },
      {
        id: 'opt-2',
        text: '12',
        isCorrect: false,
        explanation: '12 is printed to standard output, but is not returned to z.',
      },
      {
        id: 'opt-3',
        text: '"12"',
        isCorrect: false,
        explanation: 'The function does not return a string representation.',
      },
      {
        id: 'opt-4',
        text: 'Raises a TypeError',
        isCorrect: false,
        explanation: 'Defining and calling a function with print is completely valid syntax; it simply returns None.',
      },
    ],
    hint: 'Does add_numbers contain the keyword `return`? What does Python return when no return statement is present?',
    evidenceNote: 'Demonstrates understanding of implicit None return vs console printing side-effect.',
  },

  independentPractice: {
    id: 'prac-cm022-l01',
    title: 'Independent Practice: Implementing a Clamp Utility Function',
    scenario:
      'You are asked to write a utility function `clamp(val, min_val, max_val)` that restricts a number `val` to lie within `[min_val, max_val]`. If val < min_val, return min_val. If val > max_val, return max_val. Otherwise, return val. Which implementation is correct?',
    prompt:
      'Select the correct implementation of the clamp function using early returns.',
    options: [
      {
        id: 'opt-p1',
        text: 'def clamp(val, min_val, max_val):\n    if val < min_val:\n        return min_val\n    if val > max_val:\n        return max_val\n    return val',
        isCorrect: true,
        explanation: 'Correctly guards both lower and upper bounds with early returns, falling through to return val when within range.',
      },
      {
        id: 'opt-p2',
        text: 'def clamp(val, min_val, max_val):\n    if val < min_val:\n        print(min_val)\n    elif val > max_val:\n        print(max_val)\n    return val',
        isCorrect: false,
        explanation: 'Prints min_val and max_val instead of returning them, always returning the original un-clamped val.',
      },
      {
        id: 'opt-p3',
        text: 'def clamp(val, min_val, max_val):\n    return min_val\n    if val > max_val:\n        return max_val\n    return val',
        isCorrect: false,
        explanation: 'Exits immediately on the first line, always returning min_val and making the rest dead code.',
      },
      {
        id: 'opt-p4',
        text: 'def clamp(val, min_val, max_val):\n    return max(min_val, max_val)',
        isCorrect: false,
        explanation: 'Compares min_val and max_val, completely ignoring the input val.',
      },
    ],
    rubric: {
      targetDepth: 'Function Implementation and Return Semantics',
      observableCriteria: [
        'Defines function signature with 3 parameters',
        'Implements lower bound guard returning min_val',
        'Implements upper bound guard returning max_val',
        'Returns unmutated val when within range boundaries',
      ],
      evidenceMethod: 'clamp_function_implementation',
    },
    evidenceNote: 'Candidate implements modular function with parameters and verified return logic.',
  },

  recap: {
    summaryPoints: [
      'Functions encapsulate reusable algorithms into named, callable blocks declared with `def`.',
      'Parameters are variable placeholders in the definition; arguments are concrete values passed at call time.',
      '`return` sends data back to the program; `print()` displays text on the human terminal screen.',
    ],
    deliberatePracticePrompt:
      'Write a function is_even(n) that returns True if n is divisible by 2 and False otherwise using return n % 2 == 0.',
    nextSuggestedOutcome: {
      id: 'CM-031-L01',
      title: 'Implement conditions and loops in JavaScript',
      status: 'Published Lesson',
    },
  },
}
