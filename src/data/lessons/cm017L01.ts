import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM017_L01: LessonDefinition = {
  metadata: {
    id: 'CM-017-L01',
    moduleId: 'CM-017',
    moduleTitle: 'Program semantics in any chosen language',
    competencyId: 'PROG-01',
    competencyTitle: 'Distinguish values, variables, expressions and state',
    title: 'Distinguishing Values, Variables, Expressions, and State',
    family: 'Programming',
    level: 'Absolute Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-005-L01',
        title: 'Trace sequential variable assignments by hand',
        status: 'satisfied',
        detail: 'Understanding step-by-step sequential assignment execution.',
      },
    ],
    learningObjectives: [
      'Define a value as a concrete, typed piece of data residing in memory.',
      'Define an expression as a syntactic combination of literals, operators, and identifiers that evaluates to a value.',
      'Define a variable as a named identifier bound to a value or storage location.',
      'Define program state as the complete snapshot of all active variable bindings at a specific instant in execution.',
      'Contrast how different programming languages model variables (Python object references vs C memory cells).',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm017l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-017-L01',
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
        title: 'Structure and Interpretation of Computer Programs (Abelson & Sussman)',
        url: 'https://mitp-content-server.mit.edu/books/content/sectbyfn/books_pres_0/6515/sicp.zip/index.html',
        note: 'Section 1.1: The elements of programming, expressions, naming and the environment, evaluating combinations.',
      },
      {
        title: 'Concepts, Techniques, and Models of Computer Programming (Van Roy & Haridi)',
        url: 'https://mitpress.mit.edu/9780262220699/concepts-techniques-and-models-of-computer-programming/',
        note: 'Definitive treatment of declarative computation, value creation, variable binding, and explicit state.',
      },
    ],
  },

  epigraph: {
    quote: 'Expressions evaluate to values; statements mutate state; the art of programming is knowing the boundary between the two.',
    citation: 'Semantic Foundations of Computation',
  },

  why: {
    context:
      'Beginners often use the terms "variable", "value", and "expression" interchangeably. This linguistic confusion makes it impossible to debug code systematically. When a compiler or interpreter emits an error like "Expression has no value" or "Cannot assign to literal", knowing the precise grammatical role of each construct is required to fix it.',
    importance:
      'Every major programming paradigm—functional, imperative, or object-oriented—revolves around managing expressions and state. Understanding state as a time-indexed snapshot demystifies bugs and prepares you for concurrency and architecture.',
    successCriteria: [
      'Classify code fragments into values, expressions, variable names, and statements.',
      'Explain what happens during the evaluation of an expression.',
      'Describe how program state evolves statement by statement.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic arithmetic operations (+, -, *, /).',
      'Awareness that programs run instructions sequentially line by line.',
    ],
    reassurance:
      'These four concepts are the fundamental grammar of all software. Once you learn to separate the name (variable), the computation (expression), the result (value), and the environment (state), programming languages will no longer feel mysterious.',
  },

  sections: [
    {
      id: 'sec-values-and-literals',
      title: '1. Values: The Ground Truth of Data',
      lead: 'A value is a concrete, immutable piece of data with an explicit type that cannot be reduced further.',
      paragraphs: [
        'A **value** is the fundamental unit of data in a program. Examples of values include the integer `42`, the floating-point number `3.14159`, the text string `"PlacementOS"`, and the boolean flag `true`.',
        'When you write a value directly in source code, it is called a **literal**. For instance, typing `100` is an integer literal; typing `"hello"` is a string literal. A value cannot be computed further: `5` is already in its final form.',
        'Every value belongs to a **data type**, which defines what operations can be performed on it. You can add two numbers (`2 + 3`), but you cannot divide a string by a boolean.',
      ],
      keyTerms: [
        {
          term: 'Value',
          definition: 'A concrete, typed piece of data stored in computer memory that cannot be simplified or evaluated further.',
        },
        {
          term: 'Literal',
          definition: 'A source code representation of a fixed value directly written into the program text.',
        },
      ],
    },
    {
      id: 'sec-expressions-and-evaluation',
      title: '2. Expressions: Computations that Produce Values',
      lead: 'An expression is any syntactic construct that can be evaluated to yield a single value.',
      paragraphs: [
        'An **expression** is a phrase of code that combines literals, variables, and operators to produce a value through a process called **evaluation**.',
        'Examples of expressions:\n- `40 + 2` evaluates to the value `42`.\n- `len("hello") > 3` evaluates to the boolean value `True`.\n- A single literal like `7` is also a trivial expression (evaluating immediately to itself).\n- A variable name like `score` is an expression (evaluating to the current value bound to `score`).',
        'Crucial distinction: An expression **computes** a value, but an expression alone does not permanently alter computer memory. For example, calculating `score + 10` evaluates to a new number, but unless you store it in a variable, `score` itself remains unchanged.',
      ],
      keyTerms: [
        {
          term: 'Expression',
          definition: 'A valid combination of literals, variables, operators, and function calls that can be evaluated to yield a single value.',
        },
        {
          term: 'Evaluation',
          definition: 'The mechanical process by which an interpreter or runtime computes the resulting value of an expression according to semantic precedence rules.',
        },
      ],
    },
    {
      id: 'sec-variables-and-models',
      title: '3. Variables: Named Identifiers Across Languages',
      lead: 'A variable is an identifier that associates a human-readable name with a value or a memory location.',
      paragraphs: [
        'In mathematics, a variable represents an unknown constant in an equation (e.g. solve for x in x + 2 = 5). In programming, a variable is an association created by the programmer that can change over time.',
        'Different languages implement variables using different internal mechanisms:\n- **Python (Name Binding Model)**: A variable is an identifier tag (a sticky label) bound to an object living in heap memory. When you execute `x = 5`, Python creates an integer object `5` and attaches the tag `x` to it.\n- **C / C++ (Memory Slot Model)**: A variable represents a fixed-size contiguous slot of physical memory bytes at a specific RAM address. When you declare `int x = 5;`, the CPU reserves 4 bytes in memory and copies the binary pattern for 5 directly into those bytes.\n- **JavaScript**: Primitive values (numbers, booleans, strings) are stored directly in bindings, while objects and arrays are held by reference.',
      ],
      keyTerms: [
        {
          term: 'Variable',
          definition: 'A named identifier in code that references a value or storage location in memory.',
        },
        {
          term: 'Name Binding',
          definition: 'The association of an identifier name with a runtime object or memory location.',
        },
      ],
    },
    {
      id: 'sec-program-state',
      title: '4. Program State: The Snapshot of Time',
      lead: 'State is the total configuration of all variables and their values at a given moment in program execution.',
      paragraphs: [
        'If you could pause a running computer program between two lines of code, the set of all active variables and their current values in memory is the **program state**.',
        'Each assignment statement modifies the state. A program begins in an initial state, undergoes a sequence of state transformations as instructions execute, and concludes in a final state.',
        'Almost all software bugs are **state bugs**: a variable ended up holding an unexpected value because a preceding line executed in a different order or with unexpected data. Debugging is the disciplined art of inspecting state transitions to find where reality diverged from intention.',
      ],
      keyTerms: [
        {
          term: 'Program State',
          definition: 'The complete snapshot of all active variable bindings, memory contents, and execution pointers at a specific moment in time.',
        },
        {
          term: 'State Mutation',
          definition: 'The act of altering existing program state by reassigning a variable or modifying in-place data structures.',
        },
      ],
    },
  ],

  diagram: {
    id: 'dia-cm017l01-state-flow',
    title: 'The Relationship Between Expressions, Values, Variables, and State',
    type: 'ascii-flow',
    content: `
+-------------------------------------------------------------+
| 1. EXPRESSION:              radius * 2 * 3.14               |
|                             |                               |
|                             v (Evaluation)                  |
| 2. VALUE:                   31.4                            |
|                             |                               |
|                             v (Assignment: circumference =) |
| 3. VARIABLE:                circumference ----> [ 31.4 ]    |
|                             |                               |
|                             v (Stored into memory)          |
| 4. PROGRAM STATE at Line 3:                                 |
|    { radius: 5, pi: 3.14, circumference: 31.4 }             |
+-------------------------------------------------------------+
`,
    caption: 'Figure: Expressions evaluate to values, which are assigned to variables, modifying program state.',
  },

  workedExample: {
    id: 'ex-cm017l01-state-trace',
    title: 'Worked Example: Tracing State Transitions in Sequential Assignments',
    context: 'Dissecting a 4-line computation into values, variables, expressions, and evolving state snapshots.',
    scenario: 'Trace variable values after each statement:\n1: a = 10\n2: b = a * 2\n3: a = a + 5\n4: b = b - a',
    steps: [
      {
        stepNumber: 1,
        title: 'Initialize Variable a',
        action: 'Bind identifier `a` to integer value 10.',
        explanation: 'Initial state has only one binding.',
        codeOrStructure: 'State: { a: 10 }',
        expectedOutcome: 'a is 10.',
      },
      {
        stepNumber: 2,
        title: 'Evaluate Expression for b',
        action: 'Evaluate `a * 2` (10 * 2 = 20) and bind to `b`.',
        explanation: 'Current value of a (10) is substituted into expression.',
        codeOrStructure: 'State: { a: 10, b: 20 }',
        expectedOutcome: 'b is 20.',
      },
      {
        stepNumber: 3,
        title: 'Mutate State of a',
        action: 'Evaluate `a + 5` (10 + 5 = 15) and rebind to `a`.',
        explanation: 'Expression evaluates using old value of a (10), resulting in 15.',
        codeOrStructure: 'State: { a: 15, b: 20 }',
        expectedOutcome: 'a is updated to 15; b remains 20.',
      },
      {
        stepNumber: 4,
        title: 'Mutate State of b using Updated a',
        action: 'Evaluate `b - a` (20 - 15 = 5) and rebind to `b`.',
        explanation: 'Crucial: expression uses the UPDATED value of a (15), not the original 10.',
        codeOrStructure: 'State: { a: 15, b: 5 }',
        expectedOutcome: 'Final state: { a: 15, b: 5 }.',
      },
    ],
    takeaway: 'Expressions evaluate using current state snapshots. Variable reassignments mutate state forward in time.',
  },

  misconceptions: [
    {
      id: 'misc-cm017l01-1',
      misconception: 'Evaluating an expression automatically modifies the variable (e.g. score + 10 updates score).',
      reality: 'Expressions produce new values in memory, but have no side effects on variables unless explicitly stored with an assignment statement.',
      whyItMatters: 'Writing orphaned expressions without assignment is a classic beginner bug that leaves state unchanged.',
    },
    {
      id: 'misc-cm017l01-2',
      misconception: 'Variables in code behave like algebraic unknowns in math equations.',
      reality: 'In programming, variables are temporal references or storage locations that change over time; `=` is an imperative assignment command, not an assertion of mathematical equality.',
      whyItMatters: 'Statements like `x = x + 1` are mathematically impossible but standard programming reassignment.',
    },
    {
      id: 'misc-cm017l01-3',
      misconception: 'All programming languages implement variables as memory boxes.',
      reality: 'Languages like Python use reference/name binding models where variables are identifier tags pointing to heap objects; languages like C allocate fixed physical memory cells.',
      whyItMatters: 'Understanding reference semantics prevents unexpected bugs when dealing with mutable objects and data structures.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm017-l01',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-03',
    title: 'Guided Understanding Check: Identifying Expressions vs Variables',
    prompt:
      'Consider the line of code: `total = price * (1 + tax_rate)`. Which part of this line is the expression being evaluated?',
    options: [
      {
        id: 'opt-a',
        text: '`price * (1 + tax_rate)`',
        isCorrect: true,
        explanation: 'Correct! The right-hand side `price * (1 + tax_rate)` is the expression that gets evaluated to produce a single value before assignment.',
      },
      {
        id: 'opt-b',
        text: '`total`',
        isCorrect: false,
        explanation: 'Incorrect: `total` is the variable identifier receiving the result.',
      },
      {
        id: 'opt-c',
        text: '`=`',
        isCorrect: false,
        explanation: 'Incorrect: `=` is the assignment operator statement token, not an expression.',
      },
      {
        id: 'opt-d',
        text: 'Only the number `1`',
        isCorrect: false,
        explanation: 'Incorrect: While `1` is a sub-expression literal, the full expression being evaluated is the entire right-hand side.',
      },
    ],
    hint: 'Look for the mathematical computation that calculates the number to be stored.',
    evidenceNote:
      'Educational Check: Formative self-check evaluated in memory for immediate feedback. Does not award persistent mastery credit or modify stored evidence.',
  },



  independentPractice: {
    id: 'prac-cm017l01-1',
    rubricRevision: '2026-11-03',
    title: 'Independent Practice: Program State Trace Analysis',
    scenario:
      'Examine the following sequential program execution:\n\nLine 1: a = 10\nLine 2: b = a * 2\nLine 3: a = a + 5\nLine 4: b = b - a\n\nWhat is the exact program state (values of variables `a` and `b`) immediately after Line 4 completes?',
    codeSnippet: 'Line 1: a = 10\nLine 2: b = a * 2\nLine 3: a = a + 5\nLine 4: b = b - a',
    prompt:
      'Trace the state transitions line by line and identify the final values of `a` and `b`.',
    options: [
      {
        id: 'p-opt-a',
        text: 'a = 15, b = 5',
        isCorrect: true,
        explanation:
          'Correct! Step-by-step state trace:\nAfter Line 1: { a: 10 }\nAfter Line 2: { a: 10, b: 20 } (b = 10 * 2 = 20)\nAfter Line 3: { a: 15, b: 20 } (a = 10 + 5 = 15)\nAfter Line 4: { a: 15, b: 5 } (b = 20 - 15 = 5). Final state: a = 15, b = 5.',
      },
      {
        id: 'p-opt-b',
        text: 'a = 15, b = 10',
        isCorrect: false,
        explanation:
          'Incorrect: Line 4 subtracts the updated `a` (which is 15), so 20 - 15 = 5, not 10.',
      },
      {
        id: 'p-opt-c',
        text: 'a = 10, b = 10',
        isCorrect: false,
        explanation:
          'Incorrect: Line 3 updated `a` to 15, so `a` cannot be 10.',
      },
      {
        id: 'p-opt-d',
        text: 'a = 15, b = 20',
        isCorrect: false,
        explanation:
          'Incorrect: Line 4 mutated `b`, so `b` cannot remain 20.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Maintains sequential state record across four consecutive assignment steps.',
        'Evaluates expressions using current variable values at each line of execution.',
        'Correctly substitutes updated value of `a` (15) into Line 4 evaluation: 20 - 15 = 5.',
      ],
      evidenceMethod: 'Unfamiliar worked response with conceptual justification rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Educational Practice: Evaluated in memory for learner self-reflection. Verified independent evidence is recorded through persistent local events in later milestones.',
  },

  recap: {
    summaryPoints: [
      'A value is a concrete, immutable piece of typed data (e.g., 42, "hello").',
      'An expression is code that evaluates to a value (e.g., 3 + 4, x > 10).',
      'A variable is an identifier bound to a value or storage location.',
      'Program state is the snapshot of all variable bindings in memory at an instant in time.',
      'Evaluating an expression does not alter state; assigning or mutating data modifies state.',
    ],
    deliberatePracticePrompt:
      'Write a 3-line code snippet on paper that computes the area of a triangle. Label each token: value, variable, expression, operator, and statement.',
    nextSuggestedOutcome: {
      id: 'CM-019-L02',
      title: 'Evaluate Python literals, variables and expressions',
      status: 'Published Lesson',
    },
  },
}
