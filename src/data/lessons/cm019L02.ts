import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM019_L02: LessonDefinition = {
  metadata: {
    id: 'CM-019-L02',
    moduleId: 'CM-019',
    moduleTitle: 'Python first run and expressions',
    competencyId: 'PROG-PY-01',
    competencyTitle: 'Evaluate Python literals, variables and expressions',
    title: 'Evaluating Python Literals, Variables, and Expressions',
    family: 'Python',
    level: 'Absolute Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-019-L01',
        title: 'Verify a trusted Python interpreter and run a first script',
        status: 'satisfied',
        detail: 'Running Python scripts and using the interactive REPL.',
      },
      {
        id: 'CM-017-L01',
        title: 'Distinguish values, variables, expressions and state',
        status: 'satisfied',
        detail: 'Understanding theoretical distinctions between values, variables, and expressions.',
      },
    ],
    learningObjectives: [
      'Recognize and create Python primitive literals: integers (`int`), floats (`float`), strings (`str`), and booleans (`bool`).',
      'Inspect runtime types using Python\'s built-in `type()` function.',
      'Evaluate arithmetic expressions using `+`, `-`, `*`, `/`, `//`, `%`, and `**` according to operator precedence.',
      'Differentiate true division (`/`) from floor division (`//`) and remainder modulo (`%`).',
      'Handle string concatenation and repetition without triggering implicit conversion `TypeError`s.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm019l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-019-L02',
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
        title: 'The Python Tutorial: An Informal Introduction to Python (Numbers and Strings)',
        url: 'https://docs.python.org/3/tutorial/introduction.html',
        note: 'Covers Python interactive mode, numeric operators, division semantics, and string operations.',
      },
      {
        title: 'Python Documentation: Built-in Types (Numeric and Sequence Types)',
        url: 'https://docs.python.org/3/library/stdtypes.html',
        note: 'Formal specifications for int, float, bool, str, and precedence tables.',
      },
    ],
  },

  epigraph: {
    quote: 'In Python, everything is an object, and every expression is a question asked of the interpreter that demands a precise answer.',
    citation: 'The Pythonic Way',
  },

  why: {
    context:
      'Writing Python software begins with combining data and operators. Whether calculating bounding boxes in computer vision, filtering financial records, or transforming text, you must know exactly how Python evaluates numbers and text.',
    importance:
      'Unlike languages that silently coerce strings to numbers (like JavaScript), Python enforces strict type checking while retaining dynamic typing. Understanding how Python handles division, modulo, and string types avoids subtle numerical and runtime bugs.',
    successCriteria: [
      'Identify the type of any Python primitive literal.',
      'Predict the exact output of `/` versus `//` and `%`.',
      'Explain why `"Score: " + 10` raises a `TypeError` and how to format it properly.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Ability to launch the Python interpreter in a terminal.',
      'Basic arithmetic order of operations.',
    ],
    reassurance:
      'Python has one of the cleanest, most intuitive expression syntaxes in all of computer science. We will explore each operator one by one with live REPL examples.',
  },

  sections: [
    {
      id: 'sec-python-literals-types',
      title: '1. Python Primitive Literals and `type()`',
      lead: 'Python provides four fundamental primitive data types: int, float, str, and bool.',
      paragraphs: [
        'When you write data directly into Python code, the interpreter automatically determines its type:\n- **`int` (Integer)**: Whole positive or negative numbers with arbitrary precision (e.g., `42`, `-7`, `0`). Python integers never overflow 64-bit limits!\n- **`float` (Floating-point)**: Numbers with a decimal point represented via IEEE-754 binary floats (e.g., `3.14159`, `-0.5`, `2.0`).\n- **`str` (String)**: Text enclosed in single (`\'...\'`) or double (`"..."`) quotes (e.g., `"hello"`, `\'PlacementOS\'`).\n- **`bool` (Boolean)**: Truth values, strictly capitalized as `True` or `False`.',
        'You can check the type of any object using the built-in function `type()`:\n```python\n>>> type(42)\n<class \'int\'>\n>>> type(3.14)\n<class \'float\'>\n>>> type("code")\n<class \'str\'>\n>>> type(True)\n<class \'bool\'>\n```',
      ],
      keyTerms: [
        {
          term: 'Integer (`int`)',
          definition: 'A Python numeric type representing unbounded whole numbers.',
        },
        {
          term: 'Float (`float`)',
          definition: 'A Python numeric type representing real numbers using IEEE-754 double-precision floating point.',
        },
        {
          term: '`type()` function',
          definition: 'A built-in Python function that returns the type/class of any given object or expression result.',
        },
      ],
    },
    {
      id: 'sec-arithmetic-operators-precedence',
      title: '2. Arithmetic Operators and Division Semantics',
      lead: 'Python provides powerful arithmetic operators, including separate operators for true division and floor division.',
      paragraphs: [
        'Python\'s arithmetic operators follow standard algebraic precedence (PEMDAS: parentheses first, exponentiation next, multiplication/division, addition/subtraction last):\n- Exponentiation: `2 ** 3` evaluates to `8`.\n- Multiplication and Addition: `2 + 3 * 4` evaluates to `14` (multiplication occurs before addition).\n- Parentheses override default precedence: `(2 + 3) * 4` evaluates to `20`.',
        '**Division in Python 3**:\n- **True Division (`/`)**: Always returns a `float`, even if the numbers divide evenly! `10 / 2` evaluates to `5.0` (not the integer `5`). `7 / 2` evaluates to `3.5`.\n- **Floor Division (`//`)**: Rounds down toward negative infinity, discarding the fractional part. `7 // 2` evaluates to `3`. `-7 // 2` evaluates to `-4`.\n- **Modulo (`%`)**: Returns the remainder of division. `7 % 2` evaluates to `1` (since 7 = 3 * 2 + 1). The modulo operator is frequently used to test for even/odd numbers (`n % 2 == 0`).',
      ],
      keyTerms: [
        {
          term: 'True Division (`/`)',
          definition: 'An arithmetic operator in Python that always produces a float result representing the exact mathematical quotient.',
        },
        {
          term: 'Floor Division (`//`)',
          definition: 'An operator that returns the largest integer less than or equal to the quotient (rounding down towards negative infinity).',
        },
        {
          term: 'Modulo (`%`)',
          definition: 'An operator that computes the remainder after floor division.',
        },
      ],
    },
    {
      id: 'sec-string-operations-and-typeerror',
      title: '3. String Operations and Strong Typing',
      lead: 'Python allows concise string operations, but enforces strict type discipline with no silent type coercion.',
      paragraphs: [
        'Strings can be concatenated using the `+` operator, and repeated using the `*` operator:\n```python\n>>> "Py" + "thon"\n\'Python\'\n>>> "ha" * 3\n\'hahaha\'\n```',
        '**The Strong Typing Rule**: In JavaScript, writing `"Score: " + 10` automatically converts the number `10` into a string. In Python, this is strictly forbidden! Python raises a `TypeError: can only concatenate str (not "int") to str`.',
        'To combine strings with numbers in Python, you must either:\n1. Explicitly convert the number using `str()`: `"Score: " + str(10)`.\n2. Use an **f-string** (formatted string literal): `f"Score: {score}"`. F-strings are the modern, standard Pythonic way to format text.',
      ],
      keyTerms: [
        {
          term: 'String Concatenation',
          definition: 'The operation of joining two or more text strings end-to-end using the `+` operator.',
        },
        {
          term: 'Formatted String Literal (f-string)',
          definition: 'A string literal prefixed with `f` that allows embedding Python expressions directly inside curly braces `{}`.',
        },
        {
          term: '`TypeError`',
          definition: 'An exception raised when an operation is applied to an object of an inappropriate or incompatible data type.',
        },
      ],
    },
  ],

  diagram: {
    id: 'dia-cm019l02-division',
    title: 'Python Division Operator Comparison (7 divided by 2)',
    type: 'ascii-flow',
    content: `
   EXPRESSION       OPERATOR NAME           RESULT      RESULT TYPE
+----------------+-----------------------+-----------+----------------+
|    7 / 2       | True Division         |    3.5    | float          |
|    7 // 2      | Floor Division        |    3      | int            |
|    7 % 2       | Modulo (Remainder)    |    1      | int            |
+----------------+-----------------------+-----------+----------------+

Relationship Check: (divisor * quotient) + remainder == dividend
                   (   2    *    3     ) +     1     ==    7   [VERIFIED]
`,
    caption: 'Figure: Mathematical relationship between integer floor quotient and modulo remainder.',
  },

  workedExample: {
    id: 'ex-cm019l02-precedence-eval',
    title: 'Worked Example: Evaluating Operator Precedence and Types in Python',
    context: 'Calculating a weighted algorithm score using arithmetic operators.',
    scenario: 'Evaluate the expression step by step:\n`result = 10 + 2 * 3 ** 2 // 4`',
    steps: [
      {
        stepNumber: 1,
        title: 'Evaluate Exponentiation (**)',
        action: 'Compute `3 ** 2`.',
        explanation: 'Exponentiation has the highest precedence. 3 ** 2 = 9.',
        codeOrStructure: '10 + 2 * 9 // 4',
        expectedOutcome: 'Sub-expression evaluated to 9.',
      },
      {
        stepNumber: 2,
        title: 'Evaluate Multiplication (*)',
        action: 'Compute `2 * 9`.',
        explanation: 'Multiplication and floor division associate left-to-right. 2 * 9 = 18.',
        codeOrStructure: '10 + 18 // 4',
        expectedOutcome: 'Sub-expression evaluated to 18.',
      },
      {
        stepNumber: 3,
        title: 'Evaluate Floor Division (//)',
        action: 'Compute `18 // 4`.',
        explanation: 'Floor division discards the remainder: 18 // 4 = 4.',
        codeOrStructure: '10 + 4',
        expectedOutcome: 'Sub-expression evaluated to 4.',
      },
      {
        stepNumber: 4,
        title: 'Evaluate Addition (+)',
        action: 'Compute `10 + 4`.',
        explanation: 'Addition evaluates last: 10 + 4 = 14.',
        codeOrStructure: 'result = 14 (type: int)',
        expectedOutcome: 'Final integer value 14.',
      },
    ],
    takeaway: 'Python evaluates expressions following strict PEMDAS precedence. Parentheses can override default ordering.',
  },

  misconceptions: [
    {
      id: 'misc-cm019l02-1',
      misconception: 'The `/` operator returns an integer if the numbers divide evenly (e.g. 10 / 2 = 5).',
      reality: 'In Python 3, `/` always performs true division and always returns a `float` (10 / 2 returns 5.0). Use `//` for integer division.',
      whyItMatters: 'Using `/` when indexing an array causes a `TypeError: slice indices must be integers or None`.',
    },
    {
      id: 'misc-cm019l02-2',
      misconception: 'Python automatically converts numbers to strings during concatenation like JavaScript does.',
      reality: 'Python enforces strong typing; `"Score: " + 10` raises a `TypeError`. You must explicitly format with f-strings `f"Score: {10}"`.',
      whyItMatters: 'Understanding Python strong typing prevents runtime exceptions during string formatting and logging.',
    },
    {
      id: 'misc-cm019l02-3',
      misconception: 'Floor division `//` simply cuts off decimal digits (truncation toward zero).',
      reality: 'Floor division rounds down toward negative infinity. For positive numbers 7 // 2 = 3; but for negative numbers -7 // 2 = -4.',
      whyItMatters: 'Floor division with negative numbers behaves differently than C-style truncation.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm019-l02',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-03',
    title: 'Guided Understanding Check: Python Floor Division Semantics',
    prompt: 'What is the exact result and type of the Python expression `16 // 3`?',
    options: [
      {
        id: 'opt-a',
        text: '`5.333333333333333` (float)',
        isCorrect: false,
        explanation: 'Incorrect: `16 / 3` (single slash) produces `5.333...`, but `//` is floor division.',
      },
      {
        id: 'opt-b',
        text: '`5` (int)',
        isCorrect: true,
        explanation: 'Correct! 16 // 3 computes floor division, discarding the fraction to return the integer `5`.',
      },
      {
        id: 'opt-c',
        text: '`1` (int)',
        isCorrect: false,
        explanation: 'Incorrect: 1 is the modulo remainder (`16 % 3`), not the quotient.',
      },
      {
        id: 'opt-d',
        text: '`5.0` (float)',
        isCorrect: false,
        explanation: 'Incorrect: Dividing two integers with `//` returns an `int`, not a float.',
      },
    ],
    hint: 'Floor division `//` discards the fractional part and returns the whole integer quotient.',
    evidenceNote:
      'Educational Check: Formative self-check evaluated in memory for immediate feedback. Does not award persistent mastery credit or modify stored evidence.',
  },



  independentPractice: {
    id: 'prac-cm019l02-1',
    rubricRevision: '2026-11-03',
    title: 'Independent Practice: Multi-Operator Expression Evaluation',
    scenario:
      'A developer writes the following Python expression to compute an array offset index:\n\n```python\nindex = 4 + 3 * 2 ** 3 // 6 % 5\n```\n\nApply Python\'s operator precedence rules to evaluate `index` step by step.',
    codeSnippet: '4 + 3 * 2 ** 3 // 6 % 5',
    prompt:
      'What is the final integer value assigned to `index`?',
    options: [
      {
        id: 'p-opt-a',
        text: '`8`',
        isCorrect: true,
        explanation:
          'Correct! Step-by-step precedence:\n1. Exponentiation (`**`): `2 ** 3` = `8`.\n   Expression is now: `4 + 3 * 8 // 6 % 5`.\n2. Multiplication, Floor Division, Modulo have equal precedence and associate left-to-right:\n   - `3 * 8` = `24`\n   - `24 // 6` = `4`\n   - `4 % 5` = `4`.\n   Expression is now: `4 + 4`.\n3. Addition: `4 + 4` = `8`. Final value is `8`.',
      },
      {
        id: 'p-opt-b',
        text: '`5`',
        isCorrect: false,
        explanation:
          'Incorrect: Check the left-to-right association of `*`, `//`, and `%`.',
      },
      {
        id: 'p-opt-c',
        text: '`24`',
        isCorrect: false,
        explanation:
          'Incorrect: Exponentiation has higher precedence than multiplication.',
      },
      {
        id: 'p-opt-d',
        text: '`14`',
        isCorrect: false,
        explanation:
          'Incorrect: Did you add 4 before completing the multiplication and division?',
      },
    ],
    rubric: {
      observableCriteria: [
        'Applies highest precedence to exponentiation operator: 2**3 = 8.',
        'Executes equal-precedence operators left-to-right: 3*8 = 24, 24//6 = 4, 4%5 = 4.',
        'Computes final addition step last: 4 + 4 = 8.',
      ],
      evidenceMethod: 'Unfamiliar worked response with conceptual justification rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Educational Practice: Evaluated in memory for learner self-reflection. Verified independent evidence is recorded through persistent local events in later milestones.',
  },

  recap: {
    summaryPoints: [
      'Python primitives include `int` (unbounded integers), `float` (doubles), `str` (text), and `bool` (`True`/`False`).',
      '`type(x)` inspects the runtime type of any value or variable.',
      '`/` produces a `float` (true division); `//` produces an `int` (floor quotient); `%` computes remainder.',
      'Exponentiation is `**`, with precedence higher than multiplication and addition.',
      'Python will not silently convert numbers into strings on `+`; use f-strings `f"{variable}"` for formatting.',
    ],
    deliberatePracticePrompt:
      'Open the Python REPL. Run `type(10 / 2)` and `type(10 // 2)`. Observe that the first is a float and the second is an int.',
    nextSuggestedOutcome: {
      id: 'CM-030-L01',
      title: 'Run JavaScript in a browser developer console',
      status: 'Published Lesson',
    },
  },
}
