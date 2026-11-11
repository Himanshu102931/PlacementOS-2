import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM018_L01: LessonDefinition = {
  metadata: {
    id: 'CM-018-L01',
    moduleId: 'CM-018',
    moduleTitle: 'Algorithms as code',
    competencyId: 'PROG-02',
    competencyTitle: 'Translate algorithmic designs and pseudocode into verified procedural code',
    title: 'Converting Pseudocode into Callable Functions',
    family: 'Programming',
    level: 'Beginner',
    estimatedMinutes: 15,
    estimatedMinutesLabel: '12–15 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-005-L03',
        title: 'Explaining State Changes in Loops and Conditionals',
        status: 'satisfied',
        detail: 'Assumes ability to trace loop counters, accumulators, and if-statements.',
      },
      {
        id: 'CM-017-L01',
        title: 'Distinguish values, variables, expressions and state',
        status: 'satisfied',
        detail: 'Assumes basic understanding of variables and control flow.',
      },
    ],
    learningObjectives: [
      'Interpret standard procedural pseudocode conventions: INPUT, OUTPUT, INITIALIZE, FOR, WHILE, IF/ELSE, and RETURN.',
      'Map abstract pseudocode constructs into concrete, callable Python function definitions.',
      'Distinguish returning a value from printing a value to the console.',
      'Verify loop termination conditions and off-by-one index boundaries during code translation.',
      'Construct unit test assertions to verify that the implemented function conforms to the pseudocode algorithm specification.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm018l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-018-L01',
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
        title: 'Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C.: Introduction to Algorithms (CLRS, Chapter 2)',
        url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/',
        note: 'The global academic benchmark for algorithmic pseudocode conventions and loop invariants.',
      },
      {
        title: 'ACM/IEEE CS2023 Curriculum Guidelines: Software Development Fundamentals (Algorithms & Implementation)',
        url: 'https://csed.acm.org/',
        note: 'Bridging algorithmic specification with concrete implementation and testing.',
      },
      {
        title: 'Python Software Foundation: Defining Functions',
        url: 'https://docs.python.org/3/tutorial/controlflow.html#defining-functions',
        note: 'Official syntax and execution model for Python function definitions and return statements.',
      },
    ],
  },

  epigraph: {
    quote: 'Pseudocode is the blueprint; a function is the building. You cannot live in a blueprint, but you should never build without one.',
    citation: 'Software Architecture Maxim',
  },

  why: {
    context:
      'Computer science textbooks, academic papers, and technical job interviews rarely present algorithms in a specific programming language. Instead, they use pseudocode: an English-like, language-agnostic representation of an algorithm. A developer who cannot convert pseudocode into working, testable code is cut off from the entire body of computer science knowledge.',
    importance:
      'Translating abstract algorithms into clean, reusable functions is a core software engineering qualification. It requires mapping mathematical 1-based indexing to 0-based programming languages, converting abstract loops into idiomatic code, and returning values properly.',
    successCriteria: [
      'Translate a 10-line pseudocode algorithm into a working Python function.',
      'Explain the difference between `return result` and `print(result)`.',
      'Correctly convert 1-based pseudocode indices into 0-based Python indices.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic loops and conditionals from CM-005-L03.',
      'Basic concept of variables and assignments.',
    ],
    reassurance:
      'Pseudocode has no strict grammar compiler; its goal is human clarity. We teach you a simple step-by-step translation checklist that works for any programming language.',
  },

  sections: [
    {
      id: 'sec-pseudocode-conventions',
      title: '1. Anatomy of Algorithmic Pseudocode',
      lead: 'Pseudocode expresses algorithmic logic without the clutter of language-specific syntax.',
      paragraphs: [
        'Pseudocode uses capitalized keywords to represent procedural control structures:',
        '• **ALGORITHM / FUNCTION name(parameters)**: Declares the procedure and its required inputs.\n• **INPUT / OUTPUT**: States the preconditions and expected postconditions.\n• **INITIALIZE / SET variable = value**: Declares local variables.\n• **FOR each item IN collection DO / END FOR**: Iterates over a sequence.\n• **WHILE condition DO / END WHILE**: Loops until the condition becomes False.\n• **IF condition THEN ... ELSE ... END IF**: Conditional branching.\n• **RETURN value**: Hands the computed answer back to the caller.',
        'Because pseudocode is meant for human reading, it avoids language quirks (like semicolons, curly braces, or import statements) and focuses purely on algorithmic steps.',
      ],
      keyTerms: [
        {
          term: 'Pseudocode',
          definition: 'A plain-language description of the steps in an algorithm, using structured programming conventions without language-specific syntax.',
        },
        {
          term: 'Precondition',
          definition: 'A condition that must be true prior to the execution of an algorithm or function for it to work correctly.',
        },
        {
          term: 'Postcondition',
          definition: 'A condition or guarantee that is true after the execution of an algorithm or function.',
        },
      ],
      callout: {
        type: 'analogy',
        title: 'Analogy: The Cooking Recipe vs. The Commercial Kitchen Machine',
        content:
          'A cookbook recipe says: "Whisk 3 eggs until frothy, then slowly fold in flour." This is pseudocode: clear human instructions. To program an automated industrial baking robot, you must translate those instructions into specific robotic arm angles, motor speeds, and bowl dimensions. The recipe is the algorithm; the robot script is the Python function.',
        limitation:
          'In human recipes, a cook can infer missing details. In computer code, every boundary, index, and return value must be explicitly declared.',
      },
    },
    {
      id: 'sec-translation-rules',
      title: '2. The Translation Bridge: From Abstract Steps to Concrete Code',
      lead: 'Converting pseudocode to code requires handling indexing, scope, and function contracts.',
      paragraphs: [
        'When converting pseudocode to Python (or any modern language), follow these translation rules:',
        '1. **The Function Declaration**: `ALGORITHM find_max(A)` translates directly to `def find_max(arr):`. Function names should follow language conventions (e.g. `snake_case` in Python).',
        '2. **The 1-Based vs. 0-Based Indexing Shift**: Most academic pseudocode (like CLRS) uses **1-based indexing** (the first element is $A[1]$, and the last is $A[n]$). Python and JavaScript use **0-based indexing** (the first element is `arr[0]`, and the last is `arr[n - 1]`). Failing to adjust for this produces `IndexError: list index out of range` or misses the first element!',
        '3. **`RETURN` vs. `PRINT` (The Black Hole Bug)**:\n   • `return result`: Passes the value back to the caller so other functions or tests can use it.\n   • `print(result)`: Merely draws pixels of text on the terminal screen. If you print instead of return, the function returns `None` by default. Never replace a `RETURN` in pseudocode with a `print()` in your function!',
      ],
      keyTerms: [
        {
          term: '0-Based Indexing',
          definition: 'An array indexing convention where the initial element of a sequence is assigned index 0 rather than index 1.',
        },
        {
          term: 'Return Value',
          definition: 'The value that a function hands back to the calling environment upon completion, specified by the return statement.',
        },
      ],
    },
  ],

  diagram: {
    id: 'dia-cm018-translation-map',
    type: 'ascii-flow',
    title: 'Figure 18.1 — Mapping Pseudocode to Python Constructs',
    caption:
      'Direct mapping between abstract pseudocode conventions on the left and concrete Python syntax on the right.',
    ariaLabel:
      'Table showing mapping: ALGORITHM -> def; INPUT -> parameters; SET -> =; FOR i = 1 TO n -> for i in range(len(arr)); RETURN -> return.',
    plateLabelEditorial: 'Plate 18.1 — Algorithmic Specification to Procedural Syntax Translation Map',
  },

  workedExample: {
    id: 'ex-cm018-linear-search',
    title: 'Worked Example: Translating a Linear Search Algorithm into Python',
    context:
      'We are given the standard pseudocode for Linear Search with 1-based indexing from an algorithms textbook.',
    scenario:
      'Given Pseudocode:\n```text\nALGORITHM linear_search(A, target):\n    INPUT: List A of n elements, target value\n    OUTPUT: Index of target if found, else -1\n    FOR i = 1 TO length(A) DO:\n        IF A[i] == target THEN:\n            RETURN i\n        END IF\n    END FOR\n    RETURN -1\n```',
    steps: [
      {
        stepNumber: 1,
        title: 'Declare the Python Function Signature',
        action: 'Map ALGORITHM to def with descriptive parameter names',
        explanation:
          '`ALGORITHM linear_search(A, target)` becomes `def linear_search(arr, target):`. Add a docstring describing inputs and return value.',
        codeOrStructure: 'def linear_search(arr, target):',
        expectedOutcome: 'Function signature established.',
      },
      {
        stepNumber: 2,
        title: 'Translate the Loop and Adjust 1-based Indexing',
        action: 'Convert FOR loop to Python range() or enumerate()',
        explanation:
          'In pseudocode, $i$ runs from $1$ to $n$. In Python, indices run from $0$ to $n - 1$. We can write `for i in range(len(arr)):` or idiomatic `for index, value in enumerate(arr):`. Let us use `for i in range(len(arr)):` to stay close to the pseudocode structure.',
        codeOrStructure: 'for i in range(len(arr)):',
        expectedOutcome: 'Zero-based loop index configured.',
      },
      {
        stepNumber: 3,
        title: 'Translate Conditional and Early Return',
        action: 'Check array element and return index',
        explanation:
          '`IF A[i] == target THEN RETURN i` translates to:\n`if arr[i] == target:\n    return i`\nWhen target is found, the function exits immediately, returning the index.',
        codeOrStructure: 'if arr[i] == target:\n    return i',
        expectedOutcome: 'Match check and early return implemented.',
      },
      {
        stepNumber: 4,
        title: 'Translate Default Fallthrough Return',
        action: 'Place fallback return outside the loop',
        explanation:
          'If the loop completes without finding the target, the pseudocode specifies `RETURN -1`. Place `return -1` directly after the loop block.',
        codeOrStructure: 'return -1',
        expectedOutcome: 'Fallback return configured.',
      },
      {
        stepNumber: 5,
        title: 'Complete Translated Function and Test',
        action: 'Assemble and verify with test inputs',
        explanation:
          '```python\ndef linear_search(arr, target):\n    for i in range(len(arr)):\n        if arr[i] == target:\n            return i\n    return -1\n\n# Verification tests\nassert linear_search([10, 20, 30], 20) == 1\nassert linear_search([10, 20, 30], 99) == -1\n```',
        codeOrStructure: 'assert linear_search([10, 20, 30], 20) == 1',
        expectedOutcome: 'Function verified against test cases.',
      },
    ],
    takeaway:
      'Translating pseudocode is systematic: match the signature, convert loops to 0-based indices, ensure conditions return values rather than printing, and verify with assertions.',
  },

  misconceptions: [
    {
      id: 'misc-cm018-1-1',
      misconception: 'Printing a value using print() is the same as returning it with return.',
      reality:
        'Printing outputs characters to the screen for a human to view; it produces no data for the program. If you write `print(result)` without `return`, calling `output = my_function()` assigns `None` to `output`. Other functions cannot use the result.',
      whyItMatters:
        'Using print instead of return breaks unit test harnesses and prevents function composability.',
    },
    {
      id: 'misc-cm018-1-2',
      misconception: 'Pseudocode loops starting at 1 can be translated directly into Python without changes.',
      reality:
        'Academic pseudocode uses 1-based indexing: the first item is `A[1]`. In Python, the first item is `arr[0]`. If you translate `for i in range(1, len(arr)):` you will accidentally skip the very first element of the list!',
      whyItMatters:
        'Off-by-one index conversion errors are the most frequent source of bugs when implementing textbook algorithms.',
    },
    {
      id: 'misc-cm018-1-3',
      misconception: 'Pseudocode has one official standard syntax enforced by computers.',
      reality:
        'Pseudocode is an informal human convention. Different authors and textbooks use slightly different keywords (e.g. `WHILE...DO` vs `REPEAT...UNTIL`). You must read the logic and intent, not look for a rigid grammar.',
      whyItMatters:
        'Expecting rigid syntax makes developers rigid; understanding logic allows you to read any pseudocode format.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm018-l01',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-05',
    title: 'Guided Understanding Check: Pseudocode Translation and Return Semantics',
    prompt:
      'Consider the following algorithm specification:\n```text\nALGORITHM count_greater(A, threshold):\n    SET count = 0\n    FOR each x IN A DO:\n        IF x > threshold THEN:\n            SET count = count + 1\n        END IF\n    END FOR\n    RETURN count\n```\nWhich of the following Python implementations correctly converts this pseudocode into a callable, testable function?',
    options: [
      {
        id: 'opt-a',
        text: '```python\ndef count_greater(arr, threshold):\n    count = 0\n    for x in arr:\n        if x > threshold:\n            count += 1\n    return count\n```',
        isCorrect: true,
        explanation:
          'Correct! This accurately translates the function name, parameter list, accumulator initialization (`count = 0`), sequence iteration (`for x in arr`), conditional increment (`count += 1`), and returns the final integer value so callers can use it.',
      },
      {
        id: 'opt-b',
        text: '```python\ndef count_greater(arr, threshold):\n    count = 0\n    for x in arr:\n        if x > threshold:\n            count += 1\n            return count\n```',
        isCorrect: false,
        explanation:
          'Incorrect: The `return count` is indented inside the `if` statement! This would terminate the loop on the very first number greater than threshold, returning 1 instead of counting all numbers.',
      },
      {
        id: 'opt-c',
        text: '```python\ndef count_greater(arr, threshold):\n    count = 0\n    for x in arr:\n        if x > threshold:\n            count += 1\n    print(count)\n```',
        isCorrect: false,
        explanation:
          'Incorrect: This uses `print(count)` instead of `return count`. The function returns `None` to the caller.',
      },
      {
        id: 'opt-d',
        text: '```python\ndef count_greater(arr, threshold):\n    for x in arr:\n        count = 0\n        if x > threshold:\n            count += 1\n    return count\n```',
        isCorrect: false,
        explanation:
          'Incorrect: `count = 0` is inside the loop body, resetting the count on every pass.',
      },
    ],
    hint: 'Check where `return count` is placed: is it inside the loop, inside the if, or after the entire loop finishes?',
    evidenceNote:
      'Formative understanding check. Evaluates translation of pseudocode loops, accumulator patterns, and return semantics.',
  },

  independentPractice: {
    id: 'prac-cm018-l01',
    version: '1.0.0',
    rubricRevision: '2026-11-05',
    title: 'Independent Practice: Implementing and Testing an Accumulator Filter Algorithm',
    scenario:
      'An academic paper publishes an algorithm to compute the sum of squares of positive numbers:\n```text\nALGORITHM sum_of_positive_squares(A):\n    INPUT: List A of real numbers\n    OUTPUT: Sum of x^2 for all x > 0\n    SET total = 0\n    FOR each num IN A DO:\n        IF num > 0 THEN:\n            SET total = total + (num * num)\n        END IF\n    END FOR\n    RETURN total\n```',
    prompt:
      'Write the complete Python function implementation, state what `sum_of_positive_squares([-2, 3, -1, 4])` returns, and supply an assertion test case.',
    options: [
      {
        id: 'p-opt-a',
        text: '```python\ndef sum_of_positive_squares(arr):\n    total = 0\n    for num in arr:\n        if num > 0:\n            total += num * num\n    return total\n\nassert sum_of_positive_squares([-2, 3, -1, 4]) == 25\n```\nExplanation: Positive numbers are 3 and 4. $3^2 + 4^2 = 9 + 16 = 25$. Non-positive numbers (-2, -1) are skipped by the condition.',
        isCorrect: true,
        explanation:
          'Correct! The translation accurately maps the algorithm into a callable function with clean control flow, computes $3^2 + 4^2 = 25$, and provides a passing unit test assertion.',
      },
      {
        id: 'p-opt-b',
        text: 'The function returns 30 because $(-2)^2 = 4$ and $(-1)^2 = 1$, so $4 + 9 + 1 + 16 = 30$.',
        isCorrect: false,
        explanation:
          'Incorrect: The algorithm specifies `IF num > 0`, so negative numbers must be skipped entirely.',
      },
      {
        id: 'p-opt-c',
        text: 'The function returns 0 because negative numbers in the list trigger an automated exception in Python.',
        isCorrect: false,
        explanation:
          'Incorrect: Numbers in Python lists can be negative without error; the if-condition handles them gracefully.',
      },
      {
        id: 'p-opt-d',
        text: '```python\ndef sum_of_positive_squares(arr):\n    return sum(x for x in arr)\n```',
        isCorrect: false,
        explanation:
          'Incorrect: This sums the original numbers without squaring them and includes negative numbers.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Implements the function signature and accumulator pattern correctly.',
        'Filters positive elements (`num > 0`) and computes squares (`num * num`).',
        'Calculates the correct numerical output for `[-2, 3, -1, 4]`: $3^2 + 4^2 = 9 + 16 = 25$.',
        'Provides a valid unit test assertion verifying expected behavior.',
      ],
      evidenceMethod: 'Unfamiliar worked response with pseudocode translation rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Session-evaluated formative practice. Measures end-to-end algorithmic translation, arithmetic calculation, and test assertion design.',
  },

  recap: {
    summaryPoints: [
      'Pseudocode communicates algorithms clearly without getting bogged down in language-specific syntax.',
      'Always adjust 1-based textbook indices to 0-based language indices when translating arrays.',
      '`return` hands a value to the caller; `print()` only displays text on screen. Always translate `RETURN` to `return`.',
      'Watch indentation: return statements must be placed outside the loop body unless intentionally designing an early exit.',
      'Verify every translated function with automated `assert` statements testing both typical and edge-case inputs.',
    ],
    deliberatePracticePrompt:
      'Write down on paper an algorithm to find the smallest number in a list of numbers. Write it in pseudocode first, then translate it into a Python function using `def find_min(arr):`. Test it with an assert statement.',
    nextSuggestedOutcome: {
      id: 'CM-022-L02',
      title: 'Explain local variables and call scope at beginner level',
      status: 'Planned Outcome',
    },
  },
}
