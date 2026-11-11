import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM022_L03: LessonDefinition = {
  metadata: {
    id: 'CM-022-L03',
    moduleId: 'CM-022',
    moduleTitle: 'Functions and modular tasks',
    competencyId: 'PROG-PY-04',
    competencyTitle: 'Write modular Python programs using functions, scope, and clean abstraction',
    title: 'Refactoring Repeated Program Logic into Reusable Functions',
    family: 'Python',
    level: 'Beginner',
    estimatedMinutes: 15,
    estimatedMinutesLabel: '12–15 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-022-L01',
        title: 'Define functions with parameters and return results',
        status: 'satisfied',
        detail: 'Assumes understanding of function definitions and return values.',
      },
      {
        id: 'CM-022-L02',
        title: 'Understanding Local Variables, Call Stack Frames, and Scope',
        status: 'satisfied',
        detail: 'Assumes understanding of local variable scope and parameter passing.',
      },
    ],
    learningObjectives: [
      'Apply the DRY (Don’t Repeat Yourself) principle to identify duplicated code patterns.',
      'Extract duplicate procedural blocks into parameterized, reusable functions.',
      'Apply the Single Responsibility Principle: design functions that perform one cohesive task.',
      'Refactor repetitive data validation, formatting, and calculation scripts into clean modular pipelines.',
      'Verify that refactored code preserves identical observable behavior using regression test assertions.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm022l03-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-022-L03',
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
        title: 'Fowler, M.: Refactoring: Improving the Design of Existing Code (2nd Edition, Chapter 1 & 6: Extract Function)',
        url: 'https://martinfowler.com/books/refactoring.html',
        note: 'The authoritative engineering guide to code smells, the Extract Function refactoring, and test preservation.',
      },
      {
        title: 'Hunt, A., & Thomas, D.: The Pragmatic Programmer (The DRY Principle)',
        url: 'https://pragprog.com/titles/tpp20/the-pragmatic-programmer-20th-anniversary-edition/',
        note: 'Foundational philosophy of "Don\'t Repeat Yourself" across systems, schemas, and logic.',
      },
      {
        title: 'ACM/IEEE CS2023 Curriculum Guidelines: Software Design & Code Refactoring',
        url: 'https://csed.acm.org/',
        note: 'Decomposition, functional abstraction, and test-driven regression safety.',
      },
    ],
  },

  epigraph: {
    quote: 'Duplication is the primary enemy of a well-designed system. When code is duplicated, every bug must be fixed twice.',
    citation: 'Robert C. Martin (Clean Code)',
  },

  why: {
    context:
      'Beginner code often grows by copy-pasting: a developer writes a 5-line calculation, needs it again for a different user, copies the block, changes one variable name, and repeats this five times. If a bug is discovered in that calculation, the developer must find and fix all five copies. When one copy is missed, production breaks.',
    importance:
      'Refactoring duplicated code into clean, parameterized functions is the fundamental skill of software design. It makes programs easier to read, test, maintain, and extend.',
    successCriteria: [
      'Identify duplicated code patterns with slight parameter variations in a script.',
      'Refactor duplicated blocks into a single parameterized function.',
      'Prove that the refactored code produces identical outputs across all test cases.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Defining functions with parameters and return values from CM-022-L01.',
      'Local variable scope from CM-022-L02.',
    ],
    reassurance:
      'Refactoring is not rewriting from scratch. It is a safe, mechanical process of identifying patterns, giving them clear names, and replacing copy-pasted blocks step by step.',
  },

  sections: [
    {
      id: 'sec-dry-principle',
      title: '1. The DRY Principle and the Cost of Duplication',
      lead: 'The DRY principle states that every piece of knowledge must have a single, authoritative representation.',
      paragraphs: [
        '**DRY** stands for **Don\'t Repeat Yourself**. The opposite of DRY is **WET** ("We Enjoy Typing" or "Write Everything Twice").',
        'Duplicated code creates three severe engineering costs:',
        '1. **Multiplied Maintenance**: If business logic changes (e.g. tax rate updates from 5% to 7%), an engineer must update every copy. In large projects, finding every copy is almost impossible.',
        '2. **Inconsistent Bugs**: A bug fixed in copy #1 often remains broken in copy #3.',
        '3. **Cognitive Overhead**: Readers must inspect dozens of lines to see if there is any subtle difference between two nearly identical blocks.',
        'When you find yourself copy-pasting a block of code, stop immediately. Ask: "What is identical here, and what changes?" The identical parts become the function body; the changing parts become the parameters.',
      ],
      keyTerms: [
        {
          term: 'DRY Principle (Don’t Repeat Yourself)',
          definition: 'A software development principle aimed at reducing repetition of software patterns, replacing duplicated logic with abstractions.',
        },
        {
          term: 'Code Smell',
          definition: 'A surface indication in source code that typically corresponds to a deeper design problem, such as duplicated blocks or long functions.',
        },
        {
          term: 'Refactoring',
          definition: 'The process of restructuring existing computer code without changing its external observable behavior, improving readability and maintainability.',
        },
      ],
      callout: {
        type: 'analogy',
        title: 'Analogy: The Rubber Stamp vs. Hand-Drawing',
        content:
          'If a clerk needs to put the company logo, date, and official signature on 500 documents, hand-drawing the logo 500 times is exhausting and error-prone (every drawing looks slightly different). A rubber stamp encapsulates the design. The clerk stamps the document (the function body) and fills in only the changing date and signature (the parameters).',
        limitation:
          'In code, functions can perform dynamic calculations and transformations that static physical stamps cannot.',
      },
    },
    {
      id: 'sec-extract-function',
      title: '2. The "Extract Function" Refactoring Pattern',
      lead: 'Extract Function is the primary tool to turn monolithic scripts into modular pipelines.',
      paragraphs: [
        'The step-by-step Extract Function procedure:',
        '1. **Identify the Duplicated Chunk**: Look for blocks of 3 to 10 lines that perform a distinct, cohesive task (e.g. validating an email, calculating discounts, formatting names).',
        '2. **Identify the Inputs (Parameters)**: What variables does this block read from the outside? These become the function\'s parameters.',
        '3. **Identify the Outputs (Return Values)**: What new information does this block produce that subsequent code needs? This becomes the function\'s `return` value.',
        '4. **Give the Function an Honest Verb-Noun Name**: Name the function after *what* it does: `calculate_discount()`, `validate_email()`, `format_currency()`. A good function name makes comments unnecessary.',
        '5. **Replace the Original Blocks with Calls**: Delete the duplicated blocks and replace each one with a call to your new function.',
        '6. **Verify with Regression Tests**: Run your tests to prove the outputs have not changed.',
      ],
      keyTerms: [
        {
          term: 'Extract Function',
          definition: 'A fundamental refactoring technique where a code fragment is lifted out of a larger block and turned into its own named function.',
        },
        {
          term: 'Single Responsibility Principle (SRP)',
          definition: 'A software design principle stating that a function or module should have one, and only one, reason to change.',
        },
      ],
    },
    {
      id: 'sec-pure-functions',
      title: '3. Designing Pure Functions for Testability',
      lead: 'A pure function depends only on its arguments and causes no external side effects.',
      paragraphs: [
        'When refactoring code into functions, aim for **pure functions** whenever possible:',
        '• **Pure Function**: Given the same inputs, it ALWAYS returns the exact same output, and it has NO side effects (it does not modify global variables, write to disk, or alter external mutable objects).\n  *Example*: `def add(a, b): return a + b`. Pure and deterministic.',
        '• **Impure Function**: Depends on hidden external state (like reading the current time, reading random numbers, or modifying an external global list).\n  *Example*: A function that reads from a global list and appends to it.',
        'Pure functions are vastly easier to test with automated `assert` statements because you can test them in complete isolation without setting up global state or complex mocks.',
      ],
      keyTerms: [
        {
          term: 'Pure Function',
          definition: 'A function where the return value is determined solely by its input arguments, with zero observable side effects on external program state.',
        },
        {
          term: 'Side Effect',
          definition: 'Any modification of state outside the local function environment, such as mutating a global variable, modifying an argument, or writing to disk.',
        },
      ],
    },
  ],

  diagram: {
    id: 'dia-cm022-refactoring-flow',
    type: 'ascii-flow',
    title: 'Figure 22.2 — The Extract Function Refactoring Workflow',
    caption:
      'Three repetitive copy-pasted blocks are consolidated into a single reusable function called with distinct arguments.',
    ariaLabel:
      'Diagram showing: Before (Block A, Block B, Block C duplicate code) -> Extract common pattern into def helper(arg) -> After (helper(A), helper(B), helper(C)).',
    plateLabelEditorial: 'Plate 22.2 — Procedural Consolidation and Parameterized Abstraction Pipeline',
  },

  workedExample: {
    id: 'ex-cm022-invoice-refactor',
    title: 'Worked Example: Refactoring a Repetitive Tax and Total Calculation Script',
    context:
      'A beginner writes an e-commerce order billing script that calculates subtotal, 8% tax, and a shipping charge ($5 standard, free if subtotal > $100) for three separate customers.',
    scenario:
      'Original Repetitive Code:\n```python\n# Customer 1\nsub1 = 50.0\ntax1 = sub1 * 0.08\nship1 = 0.0 if sub1 > 100 else 5.0\ntotal1 = sub1 + tax1 + ship1\n\n# Customer 2\nsub2 = 120.0\ntax2 = sub2 * 0.08\nship2 = 0.0 if sub2 > 100 else 5.0\ntotal2 = sub2 + tax2 + ship2\n\n# Customer 3\nsub3 = 80.0\ntax3 = sub3 * 0.08\nship3 = 0.0 if sub3 > 100 else 5.0\ntotal3 = sub3 + tax3 + ship3\n```',
    steps: [
      {
        stepNumber: 1,
        title: 'Identify the Duplicated Pattern and Parameters',
        action: 'Isolate constant logic vs variable inputs',
        explanation:
          'In all three blocks, the logic is identical: calculate 8% tax, check if subtotal > 100 for free shipping, and sum total. The only changing value is the `subtotal`.',
        expectedOutcome: 'Single parameter identified: `subtotal`.',
      },
      {
        stepNumber: 2,
        title: 'Extract and Name the Helper Function',
        action: 'Write the clean function definition',
        explanation:
          '```python\ndef calculate_order_total(subtotal):\n    tax = subtotal * 0.08\n    shipping = 0.0 if subtotal > 100 else 5.0\n    return round(subtotal + tax + shipping, 2)\n```',
        codeOrStructure: 'def calculate_order_total(subtotal): ...',
        expectedOutcome: 'Function extracted with single responsibility.',
      },
      {
        stepNumber: 3,
        title: 'Replace the Repetitive Blocks with Calls',
        action: 'Invoke the function with each customer’s subtotal',
        explanation:
          '```python\ntotal1 = calculate_order_total(50.0)   # 50 + 4 + 5 = 59.0\ntotal2 = calculate_order_total(120.0)  # 120 + 9.6 + 0 = 129.6\ntotal3 = calculate_order_total(80.0)   # 80 + 6.4 + 5 = 91.4\n```',
        codeOrStructure: 'total1 = calculate_order_total(50.0)',
        expectedOutcome: 'Replaced 12 lines of messy repetition with 3 clean calls.',
      },
      {
        stepNumber: 4,
        title: 'Verify Behavior with Unit Assertions',
        action: 'Verify exact outputs match original expectations',
        explanation:
          '```python\nassert calculate_order_total(50.0) == 59.0\nassert calculate_order_total(120.0) == 129.6\nassert calculate_order_total(80.0) == 91.4\n```',
        codeOrStructure: 'assert calculate_order_total(50.0) == 59.0',
        expectedOutcome: 'Zero regression verified across all test cases.',
      },
    ],
    takeaway:
      'If the tax rate ever changes to 9%, we now edit exactly ONE line of code inside `calculate_order_total()`, instead of editing dozens of places across the codebase.',
  },

  misconceptions: [
    {
      id: 'misc-cm022-3-1',
      misconception: 'Refactoring means adding brand new features to a program.',
      reality:
        'By definition, refactoring changes ONLY internal code structure, never observable external behavior. If you add new features or change outputs, you are not refactoring; you are modifying functionality.',
      whyItMatters:
        'Confusing refactoring with feature addition makes it hard to test whether existing code was broken.',
    },
    {
      id: 'misc-cm022-3-2',
      misconception: 'Small 3-line calculations are too simple to put into a function.',
      reality:
        'A 3-line function with a clear name (e.g. `is_eligible_for_discount(user)`) replaces opaque boolean math with human-readable intent. Naming code via functions is a primary form of living documentation.',
      whyItMatters:
        'Dismissing small functions leads to massive monolithic functions with duplicated boolean expressions.',
    },
    {
      id: 'misc-cm022-3-3',
      misconception: 'You should only refactor when a project is completely finished.',
      reality:
        'Refactoring is a continuous, daily practice. The best time to refactor is the moment you find yourself about to paste a block of code a second time ("The Rule of Three").',
      whyItMatters:
        'Postponing refactoring accumulates technical debt until the codebase becomes unmaintainable.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm022-l03',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-05',
    title: 'Guided Understanding Check: Identifying Refactoring Opportunities',
    prompt:
      'A student writes the following code to clean user names:\n```python\nuser1 = "  Alice Smith  "\nclean1 = user1.strip().title()\n\nuser2 = "  BOB JONES  "\nclean2 = user2.strip().title()\n\nuser3 = "carol white  "\nclean3 = user3.strip().title()\n```\nWhich of the following represents the cleanest refactoring of this repetitive logic?',
    options: [
      {
        id: 'opt-a',
        text: 'Extract a pure function:\n```python\ndef format_name(raw_name):\n    return raw_name.strip().title()\n\nclean1 = format_name(user1)\nclean2 = format_name(user2)\nclean3 = format_name(user3)\n```',
        isCorrect: true,
        explanation:
          'Correct! The logic `.strip().title()` is identical across all users. Extracting it into `format_name(raw_name)` encapsulates the string cleaning rule in one place. If the formatting rule changes in the future (e.g. to handle hyphens or middle names), only `format_name` needs to be updated.',
      },
      {
        id: 'opt-b',
        text: 'Keep the code as-is because three copies of two lines is too short to bother refactoring.',
        isCorrect: false,
        explanation:
          'Incorrect: Repeating the transformation creates code smells and violates the DRY principle.',
      },
      {
        id: 'opt-c',
        text: 'Combine all user strings into one massive string separated by commas and run `.strip().title()` once.',
        isCorrect: false,
        explanation:
          'Incorrect: Concatenating independent records into a single string mangles data structures and makes individual user retrieval difficult.',
      },
      {
        id: 'opt-d',
        text: 'Create a global variable `global_format = ".strip().title()"` and evaluate it with eval().',
        isCorrect: false,
        explanation:
          'Incorrect: Using `eval()` on strings is dangerous, inefficient, and an extreme antipattern.',
      },
    ],
    hint: 'Look for the option that extracts the common `.strip().title()` action into a named, testable function taking a single parameter.',
    evidenceNote:
      'Formative understanding check. Evaluates recognition of repeated string transformation patterns and function extraction.',
  },

  independentPractice: {
    id: 'prac-cm022-l03',
    version: '1.0.0',
    rubricRevision: '2026-11-05',
    title: 'Independent Practice: Refactoring Redundant Grade Evaluation Logic',
    scenario:
      'A university instructor maintains a script that calculates a final grade from midterm (40% weight) and final exam (60% weight), returning "PASS" if the weighted score is >= 60, else "FAIL":\n```python\n# Student 1\nscore1 = (70 * 0.4) + (80 * 0.6)  # 28 + 48 = 76\nstatus1 = "PASS" if score1 >= 60 else "FAIL"\n\n# Student 2\nscore2 = (50 * 0.4) + (55 * 0.6)  # 20 + 33 = 53\nstatus2 = "PASS" if score2 >= 60 else "FAIL"\n```',
    prompt:
      'Refactor this logic into a pure function `evaluate_student(midterm, final)`. State what `evaluate_student(60, 60)` returns, and write a test assertion verifying student 2.',
    options: [
      {
        id: 'p-opt-a',
        text: '```python\ndef evaluate_student(midterm, final):\n    weighted = (midterm * 0.4) + (final * 0.6)\n    return "PASS" if weighted >= 60 else "FAIL"\n\n# evaluate_student(60, 60) returns "PASS" (24 + 36 = 60 >= 60)\nassert evaluate_student(50, 55) == "FAIL"\nassert evaluate_student(70, 80) == "PASS"\n```',
        isCorrect: true,
        explanation:
          'Correct! The refactoring extracts the weighting formula and threshold check into a clean pure function with two parameters, accurately evaluates 60/60 to "PASS", and provides unit test assertions for both students.',
      },
      {
        id: 'p-opt-b',
        text: '`evaluate_student(60, 60)` returns "FAIL" because students need strictly greater than 60 to pass.',
        isCorrect: false,
        explanation:
          'Incorrect: The specification is `>= 60`, so 60 is an exact passing score.',
      },
      {
        id: 'p-opt-c',
        text: '```python\ndef evaluate_student(m, f):\n    print("PASS" if (m*0.4 + f*0.6) >= 60 else "FAIL")\n```',
        isCorrect: false,
        explanation:
          'Incorrect: This prints instead of returning the value, returning `None` to the caller.',
      },
      {
        id: 'p-opt-d',
        text: 'Refactoring cannot be done because midterm and final exam weights are different.',
        isCorrect: false,
        explanation:
          'Incorrect: Different weights are easily expressed in mathematical expressions inside a function.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Extracts the weighted formula and ternary threshold into a reusable function with parameters.',
        'Calculates `evaluate_student(60, 60)` accurately ($24 + 36 = 60 \\ge 60 \\implies$ "PASS").',
        'Provides passing unit test assertions for test cases.',
      ],
      evidenceMethod: 'Unfamiliar worked response with function extraction and testing rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Session-evaluated formative practice. Measures application of the Extract Function pattern and test assertion verification.',
  },

  recap: {
    summaryPoints: [
      'The DRY principle (Don’t Repeat Yourself) eliminates duplicated logic, preventing multi-location maintenance bugs.',
      'Extract Function: Identify identical code, make variable differences into parameters, and return the computed result.',
      'The Single Responsibility Principle (SRP) states that each function should perform one cohesive task.',
      'Aim for pure functions (deterministic output, zero external side effects) for effortless unit testing.',
      'Always verify refactored functions with unit test assertions to prove zero behavioral regressions.',
    ],
    deliberatePracticePrompt:
      'Look at an old script you wrote. Can you find 3 or more lines that appear in multiple places? Refactor them into a function with parameters, and replace the old blocks with function calls.',
    nextSuggestedOutcome: {
      id: 'CM-023-L01',
      title: 'Design modular CLI scripts using command-line arguments',
      status: 'Planned Outcome',
    },
  },
}
