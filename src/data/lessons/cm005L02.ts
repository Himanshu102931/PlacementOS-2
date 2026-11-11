import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM005_L02: LessonDefinition = {
  metadata: {
    id: 'CM-005-L02',
    moduleId: 'CM-005',
    moduleTitle: 'Execution tracing and state',
    competencyId: 'LOG-01',
    competencyTitle: 'Trace sequential variable assignments by hand',
    title: 'Predicting Outputs of Arithmetic and String Operations',
    family: 'Foundations',
    level: 'Absolute Beginner',
    estimatedMinutes: 15,
    estimatedMinutesLabel: '12–15 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-005-L01',
        title: 'Tracing Sequential Variable Assignments',
        status: 'satisfied',
        detail: 'Assumes understanding of variable assignment, right-hand evaluation, and trace tables.',
      },
    ],
    learningObjectives: [
      'Evaluate expressions using strict operator precedence rules: parentheses, exponents, multiplication/division, and addition/subtraction.',
      'Differentiate integer floor division (`//`), true float division (`/`), and modulus/remainder (`%`).',
      'Distinguish numeric addition (`3 + 4 = 7`) from string concatenation (`"3" + "4" = "34"`).',
      'Apply string repetition semantics (`"echo " * 3 = "echo echo echo "`).',
      'Predict type mismatches and TypeErrors caused by adding strings and numbers without explicit conversion.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm005l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-005-L02',
      sourceDocumentRef: 'docs/research-baseline/02_SPECIFICATIONS/data/CURRICULUM_427_LEAF_OUTLINES.csv',
      authoringMethod: 'structured_manual',
      license: 'CC-BY-4.0 (Original Educational Material)',
      rightsAttribution: 'PlacementOS Curriculum Working Group',
    },
    lastReviewed: '2026-11-05',
    author: 'PlacementOS Curriculum Working Group',
    license: 'CC-BY-4.0 (Original Educational Material)',
    references: [
      {
        title: 'Python Software Foundation: Built-in Numeric Types & Precedence',
        url: 'https://docs.python.org/3/reference/expressions.html#operator-precedence',
        note: 'Complete formal operator precedence table and numeric promotion rules.',
      },
      {
        title: 'ACM CS2023 Curriculum Guidelines: Foundations of Programming (Data Types & Expressions)',
        url: 'https://csed.acm.org/',
        note: 'Mental models of data types, type conversions, and binary operators.',
      },
      {
        title: 'IEEE 754 Standard for Floating-Point Arithmetic',
        url: 'https://ieeexplore.ieee.org/document/8766229',
        note: 'The foundational standard for computer representation of real numbers.',
      },
    ],
  },

  epigraph: {
    quote: 'The symbol is not the meaning. The plus sign means addition to a mathematician, but to a computer it means concatenation if the operands wear quotes.',
    citation: 'Foundational Programming Axiom',
  },

  why: {
    context:
      'Beginners frequently get baffled when a computer program reports that "10" + "20" equals "1020" instead of 30, or when 7 / 2 produces 3.5 while 7 // 2 produces 3. A computer does not guess human intent; it follows exact, deterministic operator rules governed by data types.',
    importance:
      'Predicting operation outputs and data types without running code is essential for writing bug-free logic, building calculations, and preparing for technical interview tracing assessments.',
    successCriteria: [
      'Correctly evaluate mixed expressions respecting operator precedence.',
      'Differentiate `/`, `//`, and `%` across positive and negative integers.',
      'Predict whether an operation results in an integer, a float, a string, or raises a TypeError.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic arithmetic (addition, subtraction, multiplication, division).',
      'The concept of variables and assignments from CM-005-L01.',
    ],
    reassurance:
      'We walk through every operator with clear step-by-step arithmetic tables and side-by-side type comparisons.',
  },

  sections: [
    {
      id: 'sec-numeric-operators',
      title: '1. Numeric Arithmetic: Division, Floor Division, and Modulo',
      lead: 'Computers distinguish true real-number division from integer quotient and remainder.',
      paragraphs: [
        'In mathematics, dividing two numbers produces a rational number. In programming, computers provide three distinct division-related operators:',
        '1. **True Division (`/`)**: Always produces a floating-point number (a number with a decimal point), even if the numbers divide evenly.\n   Example: `7 / 2 = 3.5`, and `8 / 2 = 4.0` (notice the `.0` float representation).',
        '2. **Floor Division (`//`)**: Divides and rounds down to the nearest integer below or equal to the mathematical quotient.\n   Example: `7 // 2 = 3`. For negative numbers: `-7 // 2 = -4` (since -3.5 rounds down to -4).',
        '3. **Modulus / Remainder (`%`)**: Returns the remainder left over after integer division.\n   Example: `7 % 2 = 1` (because 2 goes into 7 three times, with 1 left over). The modulus operator is widely used in computing to check divisibility (e.g., `x % 2 == 0` checks if a number is even) and to cycle numbers within bounds (e.g., clock arithmetic).',
        '4. **Exponentiation (`**`)**: Raises a base to a power.\n   Example: `2 ** 3 = 8`, `3 ** 2 = 9`.',
      ],
      keyTerms: [
        {
          term: 'Float (Floating-Point Number)',
          definition: 'A computer representation of a real number containing a fractional component with a decimal point.',
        },
        {
          term: 'Floor Division (`//`)',
          definition: 'An operation that divides two numbers and rounds the quotient downward to the nearest integer.',
        },
        {
          term: 'Modulus (`%`)',
          definition: 'An operation that returns the remainder after dividing one integer by another.',
        },
      ],
      callout: {
        type: 'analogy',
        title: 'Analogy: Dividing Cookies into Jars',
        content:
          'Suppose you have 7 cookies to divide among 2 children without breaking any cookies. Floor division (`7 // 2`) tells you that each child receives 3 whole cookies. Modulus (`7 % 2`) tells you that 1 cookie is left over in the jar. True division (`7 / 2`) is taking a knife and cutting the leftover cookie so each child gets 3.5 cookies.',
        limitation:
          'In physical cookies you cannot have negative numbers. In programming, floor division on negative numbers rounds toward negative infinity.',
      },
    },
    {
      id: 'sec-precedence-rules',
      title: '2. Operator Precedence: The Order of Evaluation',
      lead: 'When an expression contains multiple operators, the computer evaluates them by strict precedence.',
      paragraphs: [
        'Just like PEMDAS/BODMAS in school mathematics, programming languages follow strict precedence hierarchy:',
        '1. **Parentheses `()`**: Highest precedence. Sub-expressions inside parentheses are always evaluated first.',
        '2. **Exponentiation `**`**: Evaluated next, from right to left (`2 ** 3 ** 2 = 2 ** 9 = 512`).',
        '3. **Multiplication, Division, Floor Division, Modulo (`*`, `/`, `//`, `%`)**: Evaluated left to right.',
        '4. **Addition and Subtraction (`+`, `-`)**: Evaluated left to right.',
        'Consider the expression: `result = 4 + 2 * 3 ** 2`.\nStep 1: Exponent first: `3 ** 2 = 9`.\nStep 2: Multiplication: `2 * 9 = 18`.\nStep 3: Addition: `4 + 18 = 22`.\nIf you wanted addition first, you must use parentheses: `(4 + 2) * 3 ** 2 = 6 * 9 = 54`.',
      ],
      keyTerms: [
        {
          term: 'Operator Precedence',
          definition: 'The collection of rules defining which operations are performed first in an expression with multiple operators.',
        },
      ],
    },
    {
      id: 'sec-string-operations',
      title: '3. String Operations: Concatenation, Repetition, and Type Errors',
      lead: 'Operators change behavior depending on the data types of their operands.',
      paragraphs: [
        'A string is a sequence of characters surrounded by quotes (`"hello"` or `\'hello\'`). In Python, arithmetic operators are overloaded for strings:',
        '• **String Concatenation (`+`)**: When both operands are strings, the `+` operator joins them end-to-end.\n  Example: `"cat" + "fish" = "catfish"`, and `"2" + "3" = "23"`.',
        '• **String Repetition (`*`)**: When one operand is a string and the other is an integer, `*` repeats the string that many times.\n  Example: `"ha" * 3 = "hahaha"`, and `"=" * 5 = "====="`.',
        '• **The TypeError Trap**: You CANNOT use `+` between a string and a number! In Python, `"Total: " + 50` does not convert the 50 automatically; it crashes with `TypeError: can only concatenate str (not "int") to str`. You must explicitly convert the number using `str(50)` or use an f-string: `f"Total: {50}"`.',
      ],
      keyTerms: [
        {
          term: 'String Concatenation',
          definition: 'The operation of joining two or more character strings end-to-end to form a single string.',
        },
        {
          term: 'TypeError',
          definition: 'An exception raised when an operation is applied to an object of an inappropriate or incompatible data type.',
        },
        {
          term: 'Type Conversion (Casting)',
          definition: 'Explicitly converting a value from one data type to another (e.g., int("42") or str(42)).',
        },
      ],
    },
  ],

  diagram: {
    id: 'dia-cm005-operators',
    type: 'ascii-flow',
    title: 'Figure 5.2 — Arithmetic vs. String Operation Pathways',
    caption:
      'The plus operator branches: two numbers add numerically, two strings concatenate textually, while mixed types raise a TypeError.',
    ariaLabel:
      'Diagram showing operand types: (int + int) -> addition; (str + str) -> concatenation; (str + int) -> TypeError in Python.',
    plateLabelEditorial: 'Plate 5.2 — Type-Dependent Operator Dispatch and Precedence',
  },

  workedExample: {
    id: 'ex-cm005-mixed-evaluation',
    title: 'Worked Example: Step-by-Step Expression Evaluation Trace',
    context:
      'We will evaluate a complex mixed expression step-by-step, identifying the intermediate values and data types.',
    scenario:
      'Evaluate the expression:\n`val = 15 // 4 + 7 % 3 * 2 + len("code")`',
    steps: [
      {
        stepNumber: 1,
        title: 'Evaluate function call len("code")',
        action: 'Calculate string length',
        explanation:
          'The string "code" contains 4 characters. `len("code") = 4` (integer). Expression becomes: `15 // 4 + 7 % 3 * 2 + 4`.',
        codeOrStructure: 'val = 15 // 4 + 7 % 3 * 2 + 4',
        expectedOutcome: 'Function evaluated to 4.',
      },
      {
        stepNumber: 2,
        title: 'Evaluate high-precedence division, modulo, and multiplication left to right',
        action: 'Execute 15 // 4',
        explanation:
          '15 // 4 evaluates to 3 (integer floor division: 4 goes into 15 three times). Expression is now: `3 + 7 % 3 * 2 + 4`.',
        codeOrStructure: 'val = 3 + 7 % 3 * 2 + 4',
        expectedOutcome: '15 // 4 = 3.',
      },
      {
        stepNumber: 3,
        title: 'Evaluate 7 % 3',
        action: 'Calculate modulus remainder',
        explanation:
          '7 divided by 3 is 2 with remainder 1. `7 % 3 = 1`. Expression is now: `3 + 1 * 2 + 4`.',
        codeOrStructure: 'val = 3 + 1 * 2 + 4',
        expectedOutcome: '7 % 3 = 1.',
      },
      {
        stepNumber: 4,
        title: 'Evaluate 1 * 2',
        action: 'Execute multiplication before addition',
        explanation:
          'Multiplication takes precedence over addition. `1 * 2 = 2`. Expression is now: `3 + 2 + 4`.',
        codeOrStructure: 'val = 3 + 2 + 4',
        expectedOutcome: '1 * 2 = 2.',
      },
      {
        stepNumber: 5,
        title: 'Evaluate final additions left to right',
        action: 'Add integers',
        explanation:
          '3 + 2 = 5; 5 + 4 = 9. Final value of `val` is 9 (integer).',
        codeOrStructure: 'val = 9',
        expectedOutcome: 'Final result: 9.',
      },
    ],
    takeaway:
      'By breaking the expression down according to precedence rules, every step is unambiguous and yields the exact result 9.',
  },

  misconceptions: [
    {
      id: 'misc-cm005-2-1',
      misconception: 'The single slash `/` produces an integer if the division has no remainder.',
      reality:
        'In Python 3, the single slash `/` ALWAYS returns a float. `10 / 2` produces `5.0`, not `5`. If you need an integer, you must explicitly use floor division `//`.',
      whyItMatters:
        'Using `/` when an integer index or count is expected causes TypeErrors (e.g., list slicing `data[10/2]` fails because indices must be integers).',
    },
    {
      id: 'misc-cm005-2-2',
      misconception: 'Numbers inside quotation marks like `"10"` automatically add as numbers.',
      reality:
        'Anything enclosed in quotes is a text string. `"10" + "5"` evaluates to `"105"`, not `15`. To add them numerically, you must parse them with `int("10") + int("5")`.',
      whyItMatters:
        'User input from web forms or command lines always arrives as strings; forgetting to convert causes concatenation bugs.',
    },
    {
      id: 'misc-cm005-2-3',
      misconception: 'Modulus `%` calculates percentages.',
      reality:
        'In programming, `%` is the remainder operator, not a percentage calculation. `50 % 10` is `0` (the remainder of 50 divided by 10), not 5.',
      whyItMatters:
        'To calculate 10% of 50 in code, you must multiply by decimal `50 * 0.10`.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm005-l02',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-05',
    title: 'Guided Understanding Check: Operator Precedence and Type Prediction',
    prompt:
      'What is the exact output of running the following two lines of Python code?\n```python\nx = 20 // 6 + 2 ** 3 * 2\ny = "3" + str(x)\nprint(y)\n```',
    options: [
      {
        id: 'opt-a',
        text: '"319"',
        isCorrect: true,
        explanation:
          'Correct! Let us trace: Step 1: `2 ** 3 = 8`. Step 2: `20 // 6 = 3` (floor division: 6*3=18, rounded down). Step 3: `8 * 2 = 16`. Step 4: `x = 3 + 16 = 19`. Step 5: `y = "3" + str(19) = "3" + "19" = "319"`. Outstanding tracing!',
      },
      {
        id: 'opt-b',
        text: '22 (because 3 + 19 = 22)',
        isCorrect: false,
        explanation:
          'Incorrect: `y` joins the string `"3"` with the string `"19"` using string concatenation, not numeric addition.',
      },
      {
        id: 'opt-c',
        text: '"322"',
        isCorrect: false,
        explanation:
          'Incorrect: In calculating `x`, multiplication (`8 * 2`) takes precedence over addition. It is `3 + 16 = 19`, not `(3 + 8) * 2 = 22`.',
      },
      {
        id: 'opt-d',
        text: 'A TypeError is raised on line 2.',
        isCorrect: false,
        explanation:
          'Incorrect: Line 2 explicitly wrapped `x` in `str(x)`, converting 19 to `"19"`. Concatenating two strings is valid and does not raise an error.',
      },
    ],
    hint: 'Calculate x first: what is 20 // 6? What is 2 ** 3? Remember that multiplication occurs before addition. Then look at line 2: is it string concatenation or numeric addition?',
    evidenceNote:
      'Formative understanding check. Evaluates operator precedence calculation and string concatenation tracing.',
  },

  independentPractice: {
    id: 'prac-cm005-l02',
    version: '1.0.0',
    rubricRevision: '2026-11-05',
    title: 'Independent Practice: Debugging a Cart Total Calculation',
    scenario:
      'A student writes an e-commerce checkout calculation script:\n```python\nitem_price = "25"\nquantity = 3\nshipping = 5\n\ntotal = item_price * quantity + shipping\nprint("Total cost: " + total)\n```\nWhen the student runs this script, they expect to see `Total cost: 80`, but the script crashes immediately with a `TypeError` on line 5 (`total = ...`).',
    prompt:
      'Identify the exact two bugs in this script, explain why line 5 caused unexpected behavior, and provide the corrected code.',
    options: [
      {
        id: 'p-opt-a',
        text: 'Bug 1: `item_price` is a string (`"25"`), so `item_price * quantity` performed string repetition yielding `"252525"`, which then caused a `TypeError` when adding the integer `shipping` (5). Bug 2: Line 6 attempts to concatenate string `"Total cost: "` with a number without conversion. Fix: Convert price to integer (`item_price = 25` or `int(item_price)`) and use an f-string on line 6: `print(f"Total cost: {total}")`.',
        isCorrect: true,
        explanation:
          'Correct! Multiplying string `"25"` by 3 produces string `"252525"`. You cannot add integer 5 to a string. Furthermore, line 6 would fail with another TypeError without f-strings or `str()`. Converting `item_price` to a number fixes the calculation (25 * 3 + 5 = 80).',
      },
      {
        id: 'p-opt-b',
        text: 'The bug is that Python cannot perform multiplication and addition in the same file; they must be written in separate functions.',
        isCorrect: false,
        explanation:
          'Incorrect: Python handles arbitrary combinations of operators in expressions.',
      },
      {
        id: 'p-opt-c',
        text: 'The script failed because `shipping = 5` needs quotes around it like `shipping = "5"`.',
        isCorrect: false,
        explanation:
          'Incorrect: Quoting shipping would make `total` the string `"2525255"`, which is mathematically incorrect ($2,525,255 instead of $80).',
      },
      {
        id: 'p-opt-d',
        text: 'The script failed because `total` is a reserved keyword in Python and cannot be used as a variable name.',
        isCorrect: false,
        explanation:
          'Incorrect: `total` is not a Python reserved keyword (though `sum` is a built-in function).',
      },
    ],
    rubric: {
      observableCriteria: [
        'Identifies that `"25" * 3` evaluates to string repetition `"252525"` rather than arithmetic multiplication.',
        'Explains that adding an integer to a string raises a `TypeError` in Python.',
        'Identifies the secondary string-plus-number concatenation bug on print.',
        'Provides canonical solution using numeric types and formatted strings.',
      ],
      evidenceMethod: 'Unfamiliar worked response with type-trace justification rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Session-evaluated formative practice. Measures real-world debugging of type mismatch and operator overloading bugs.',
  },

  recap: {
    summaryPoints: [
      'Precedence order: Parentheses -> Exponents (`**`) -> Multiplications/Divisions (`*`, `/`, `//`, `%`) -> Additions/Subtractions (`+`, `-`).',
      'True division `/` always yields a float; floor division `//` rounds down to the nearest integer.',
      'Modulus `%` computes the integer remainder, essential for divisibility and cyclic patterns.',
      'Strings concatenate with `+` and repeat with `*`.',
      'Python strictly forbids adding strings and numbers directly; use `int()`, `str()`, or f-strings.',
    ],
    deliberatePracticePrompt:
      'Write down on paper: `17 % 5`, `17 // 5`, and `17 / 5`. Compute the exact numerical result and data type for each without touching a computer. Then verify in Python.',
    nextSuggestedOutcome: {
      id: 'CM-005-L03',
      title: 'Explain state changes in a short program',
      status: 'Planned Outcome',
    },
  },
}
