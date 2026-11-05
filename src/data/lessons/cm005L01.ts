import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM005_L01: LessonDefinition = {
  metadata: {
    id: 'CM-005-L01',
    moduleId: 'CM-005',
    moduleTitle: 'Execution tracing and state',
    competencyId: 'LOG-01',
    competencyTitle: 'Trace sequential variable assignments by hand',
    title: 'Tracing Sequential Variable Assignments',
    family: 'Foundations',
    level: 'Absolute Beginner',
    estimatedMinutes: 15,
    estimatedMinutesLabel: '12–15 minutes (estimated)',
    prerequisites: [
      {
        id: 'NONE',
        title: 'Zero prior programming experience required',
        status: 'satisfied',
        detail: 'Assumes basic arithmetic (addition, subtraction, multiplication).',
      },
    ],
    learningObjectives: [
      'Understand variables as named references or identifiers bound to values in computer memory.',
      'Distinguish imperative assignment (`=`) from mathematical equality.',
      'Trace sequential code statements step by step from top to bottom.',
      'Construct a trace table tracking variable state changes across successive lines of code.',
      'Avoid retrograde tracing errors caused by retrofitting final variable values into earlier statements.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm005l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-005-L01',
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
        title: 'ACM/IEEE CS2023 Curriculum Guidelines: Programming Fundamentals (State & Tracing)',
        url: 'https://csed.acm.org/knowledge-areas/',
        note: 'Foundational mental models of variable bindings and state machines.',
      },
      {
        title: 'Python Software Foundation: Execution Model & Naming and Binding',
        url: 'https://docs.python.org/3/reference/executionmodel.html#naming-and-binding',
        note: 'Authoritative description of name-to-object bindings in modern dynamic languages.',
      },
    ],
  },

  epigraph: {
    quote: 'To understand a program, you must become the machine: executing each step strictly in order without jumping forward in time.',
    citation: 'Foundational Programming Pedagogy Maxim',
  },

  why: {
    context:
      'Novice programmers frequently struggle because they read code like algebra equations rather than chronological recipes. When they see a statement like `x = x + 1`, they see an algebraic contradiction ($x = x + 1 \\implies 0 = 1$) rather than a sequence of actions: read the current value, add one, and store the result.',
    importance:
      'Every debugging session in your career relies on manual execution tracing. When code behaves unexpectedly, tools and automated debuggers cannot fix the problem if the engineer cannot mentally trace how variable values evolve step by step across consecutive lines.',
    successCriteria: [
      'Explain why the assignment operator `=` is an action, not an equality assertion.',
      'Construct a trace table accurately tracking variable state at every line of a program.',
      'Correctly predict output values without peeking at the end of the script.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic arithmetic: addition, subtraction, multiplication.',
      'No specific programming language syntax required.',
    ],
    reassurance:
      'If you have never written a line of software before, this lesson teaches the core mental model that all programming languages share. Every concept is accompanied by explicit trace tables.',
  },

  sections: [
    {
      id: 'sec-variables-and-binding',
      title: '1. Variables as Named References and State',
      lead: 'A variable is a human-readable identifier associated with a value in computer memory.',
      paragraphs: [
        'When a program runs, it stores numbers, words, and data in memory. Because raw memory addresses are long binary or hexadecimal numbers that humans cannot easily remember, programming languages allow us to assign names (identifiers) to these values.',
        'In languages like Python, a variable is a named reference (or binding) pointing to an object in memory. In lower-level languages like C, a variable represents a named storage container at a fixed address holding raw bytes directly. In both models, the current values of all active variables at any instant constitute the program’s state.',
      ],
      keyTerms: [
        {
          term: 'Variable',
          definition: 'A named identifier that refers to a value stored in computer memory.',
        },
        {
          term: 'Name Binding',
          definition: 'The association between an identifier name and a specific value or object in memory.',
        },
        {
          term: 'Program State',
          definition: 'The complete snapshot of all active variables and their current values at a specific moment during execution.',
        },
      ],
      callout: {
        type: 'analogy',
        title: 'Analogy: The Name Tag / Luggage Tag Model',
        content:
          'Imagine attaching a luggage tag labeled "score" to a physical briefcase containing 100 dollars. When you read the tag "score", you look at the briefcase it hangs from to find 100.',
        limitation:
          'Crucial limitation: In the physical world, luggage tags have physical weight, and moving a tag does not destroy the briefcase. In software (especially in Python), if you reassign the name "score" to a different briefcase containing 200, the tag moves completely. If no tags point to the original 100-dollar briefcase, the computer automatically reclaims that memory (garbage collection). Furthermore, reading a variable never consumes or depletes the value.',
      },
    },
    {
      id: 'sec-assignment-vs-equality',
      title: '2. Assignment (`=`) vs. Mathematical Equality',
      lead: 'In programming, the single equals sign `=` is an instruction to store a value, not a statement of mathematical equality.',
      paragraphs: [
        'In mathematics, the statement $x = 5$ states an eternal fact: $x$ and $5$ represent the identical quantity. In mathematics, writing $x = x + 1$ is an impossible equation because subtracting $x$ from both sides yields $0 = 1$.',
        'In computer programming, the single equals symbol `=` is the assignment operator. It is an imperative verb: an action to be performed right now. The computer always evaluates the entire right-hand expression first, using whatever values variables currently have, and only then updates or re-binds the name on the left-hand side to that new result.',
      ],
      keyTerms: [
        {
          term: 'Assignment Operator (`=`)',
          definition: 'An operation that evaluates the expression on its right-hand side and binds the result to the identifier on its left-hand side.',
        },
        {
          term: 'Right-Hand Evaluation',
          definition: 'The rule that an expression to the right of `=` is completely computed using existing state before any variable update occurs.',
        },
      ],
    },
    {
      id: 'sec-trace-tables',
      title: '3. Sequential Execution and the Trace Table',
      lead: 'Code executes strictly top-to-bottom, line-by-line, unless altered by control flow.',
      paragraphs: [
        'A computer executes statements in sequence. When line 1 runs, line 2 has not occurred yet. When line 3 runs, it sees only the state produced by lines 1 and 2.',
        'A trace table is an essential tool used by computer scientists to track program execution by hand. It consists of columns for the execution step number, the line number, the code statement executed, and a separate column for each variable showing its updated value.',
      ],
      keyTerms: [
        {
          term: 'Sequential Execution',
          definition: 'The linear processing of instructions one after another in the order they appear in source code.',
        },
        {
          term: 'Trace Table',
          definition: 'A structured matrix recording statement-by-statement changes to variable values during execution.',
        },
      ],
    },
    {
      id: 'sec-retrograde-trap',
      title: '4. The Retrograde Tracing Trap (Counterexample)',
      lead: 'Looking ahead to the final value of a variable and applying it backward is the single most common tracing error.',
      paragraphs: [
        'Consider the sequence:\n1: `x = 10`\n2: `y = 5`\n3: `x = x + y`\n4: `y = x * 2`\n5: `x = x - 5`',
        'At the end of this script, `x` ends up as `10`. A beginner who looks at the end of the script and thinks "x is 10" might look back at Line 4 (`y = x * 2`) and calculate `10 * 2 = 20`. This is completely wrong! When Line 4 executes, Line 3 has already updated `x` to `15`. Therefore, `y` receives `15 * 2 = 30`.',
        'Variables do not know their future. They hold strictly what was last assigned to them. You must never peek ahead or retrofit future values into previous statements.',
      ],
    },
  ],

  diagram: {
    id: 'dia-cm005-trace-flow',
    type: 'ascii-flow',
    title: 'Figure 5.1 — Visual Trace Table and Sequential State Machine',
    caption:
      'Execution proceeds downward step by step. Each assignment calculates the right-hand side using the active state, producing a new snapshot of memory.',
    ariaLabel:
      'Trace table diagram showing sequential lines of code on the left and evolving memory boxes for variables x and y on the right at each step.',
    plateLabelEditorial: 'Plate 5.1 — Sequential Execution and Variable State Evolution',
  },

  workedExample: {
    id: 'ex-trace-sequential-state',
    title: 'Worked Example: Complete Hand-Trace of a Two-Variable Script',
    context:
      'We will trace a five-line script step by step, recording every intermediate state in a formal trace table.',
    scenario:
      'Here is the complete source code:\n\n1: score = 10\n2: bonus = 5\n3: score = score + bonus\n4: multiplier = score * 2\n5: score = score - 5',
    steps: [
      {
        stepNumber: 1,
        title: 'Line 1: Initial assignment to score',
        action: 'Execute `score = 10`',
        explanation:
          'The name `score` is bound to the integer `10`. Variable `bonus` and `multiplier` do not yet exist.',
        codeOrStructure: 'score: 10 | bonus: (undefined) | multiplier: (undefined)',
        expectedOutcome: 'State: score = 10',
      },
      {
        stepNumber: 2,
        title: 'Line 2: Initial assignment to bonus',
        action: 'Execute `bonus = 5`',
        explanation:
          'The name `bonus` is bound to the integer `5`. The value of `score` remains `10`.',
        codeOrStructure: 'score: 10 | bonus: 5 | multiplier: (undefined)',
        expectedOutcome: 'State: score = 10, bonus = 5',
      },
      {
        stepNumber: 3,
        title: 'Line 3: Updating score using its current value and bonus',
        action: 'Execute `score = score + bonus`',
        explanation:
          'Right-hand side evaluated first: `score` (10) + `bonus` (5) = 15. The result 15 is then bound to `score`. The previous value (10) is replaced.',
        codeOrStructure: 'score: 15 | bonus: 5 | multiplier: (undefined)',
        expectedOutcome: 'State: score = 15, bonus = 5',
      },
      {
        stepNumber: 4,
        title: 'Line 4: Calculating multiplier using updated score',
        action: 'Execute `multiplier = score * 2`',
        explanation:
          'Right-hand side evaluated: `score` is currently 15 (NOT its original 10, and NOT its future 10!). Therefore, 15 * 2 = 30. Name `multiplier` is bound to 30.',
        codeOrStructure: 'score: 15 | bonus: 5 | multiplier: 30',
        expectedOutcome: 'State: score = 15, bonus = 5, multiplier = 30',
      },
      {
        stepNumber: 5,
        title: 'Line 5: Decrementing score',
        action: 'Execute `score = score - 5`',
        explanation:
          'Right-hand side evaluated: current `score` (15) - 5 = 10. `score` is updated to 10. `bonus` remains 5. `multiplier` remains 30.',
        codeOrStructure: 'score: 10 | bonus: 5 | multiplier: 30',
        expectedOutcome: 'Final State: score = 10, bonus = 5, multiplier = 30',
      },
    ],
    takeaway:
      'Notice that even though `score` ended up as 10, at line 4 it was 15! If you had mistakenly used 10 at line 4, `multiplier` would be 20 instead of the true value 30.',
  },

  misconceptions: [
    {
      id: 'misc-cm005-1',
      misconception: 'Assignment sets up a permanent mathematical relationship like a spreadsheet formula.',
      reality:
        'In a spreadsheet, if cell C1 is `=A1+B1`, modifying A1 later automatically recalculates C1. In standard programming, assignment is a one-time snapshot action. If you write `c = a + b` and later change `a`, `c` does NOT change unless you explicitly execute another assignment to `c`.',
      whyItMatters:
        'Variables store static values at rest, not dynamic formulas that recompute automatically behind your back.',
    },
    {
      id: 'misc-cm005-2',
      misconception: 'Variables remember their entire history of previous values.',
      reality:
        'Unless you explicitly store previous values in a list or history data structure, reassigning a variable overwrites the previous binding completely. The old value is discarded.',
      whyItMatters:
        'If you need a previous value later, you must store it in a separate variable (e.g., `previous_score = score`) before overwriting it.',
    },
    {
      id: 'misc-cm005-3',
      misconception: 'Code can look forward in time to know what a variable will become later.',
      reality:
        'Computers have no foresight. An expression is computed strictly from the values currently present in memory at that microsecond.',
      whyItMatters:
        'Always trace code in top-to-bottom order without anticipating future assignments.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm005-l01',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-03',
    title: 'Guided Understanding Check: Sequential Variable Tracing',
    prompt:
      'Consider the following sequence of statements:\n\n1: a = 4\n2: b = 3\n3: a = a * 2\n4: b = a + b\n5: a = 1\n\nWhat is the value of variable `b` after all five statements execute?',
    codeSnippet: 'a = 4\nb = 3\na = a * 2\nb = a + b\na = 1',
    options: [
      {
        id: 'opt-a',
        text: 'b = 4 (because line 5 sets a = 1, so b = 1 + 3 = 4)',
        isCorrect: false,
        explanation:
          'Incorrect: This is the classic retrograde tracing error! Line 5 occurs AFTER line 4. When line 4 (`b = a + b`) executed, `a` was 8 (from 4 * 2), not 1. Line 5 has zero backward effect on `b`.',
      },
      {
        id: 'opt-b',
        text: 'b = 11',
        isCorrect: true,
        explanation:
          'Correct! Let us trace step by step: Line 1: a=4. Line 2: b=3. Line 3: a becomes 4 * 2 = 8. Line 4: b becomes 8 + 3 = 11. Line 5: a becomes 1, but b remains 11. Excellent tracing!',
      },
      {
        id: 'opt-c',
        text: 'b = 7 (because a was 4 and b was 3)',
        isCorrect: false,
        explanation:
          'Incorrect: This missed line 3 (`a = a * 2`). When line 4 executed, `a` had already been doubled from 4 to 8.',
      },
      {
        id: 'opt-d',
        text: 'b = 14',
        isCorrect: false,
        explanation:
          'Incorrect: At line 4, `b = a + b` evaluates to 8 + 3 = 11, not 14.',
      },
    ],
    hint: 'Build a trace table row by row. What is the value of variable `a` immediately after Line 3 runs? Use that value when executing Line 4.',
    evidenceNote:
      'Educational Check: Formative self-check evaluated in memory for immediate feedback. Does not award persistent mastery credit or modify stored evidence.',
  },

  independentPractice: {
    id: 'prac-cm005-l01',
    version: '1.0.0',
    rubricRevision: '2026-11-03',
    title: 'Independent Practice: Multi-Variable State Evolution and Swapping',
    scenario:
      'A student writes the following four lines of code intending to swap the values of two variables `p` and `q`:\n\n1: p = 20\n2: q = 50\n3: p = q\n4: q = p\n\nThe student expected `p` to be 50 and `q` to be 20. When they inspect the variables, they find that both `p` and `q` equal 50.',
    codeSnippet: 'p = 20\nq = 50\np = q\nq = p\n# What happened to the original value of p?',
    prompt:
      'Why did the student’s swap logic fail, and what is the exact state of variables after line 4?',
    options: [
      {
        id: 'p-opt-a',
        text: 'Line 3 overwrote `p` with 50 before saving the original 20. When line 4 ran (`q = p`), `p` was already 50, so both variables became 50.',
        isCorrect: true,
        explanation:
          'Correct! In line 3, `p = q` immediately replaces the value of `p` with 50. The original value (20) is permanently lost. At line 4, `q = p` copies 50 back into `q`. To properly swap values in standard sequential languages, a temporary variable (e.g. `temp = p`) is required to preserve the original value.',
      },
      {
        id: 'p-opt-b',
        text: 'The code failed because variable names in software must always be at least three characters long.',
        isCorrect: false,
        explanation:
          'Incorrect: Single-letter variable names are completely valid in all major programming languages.',
      },
      {
        id: 'p-opt-c',
        text: 'Line 4 executed before Line 3 because assignment operators execute in reverse alphabetical order.',
        isCorrect: false,
        explanation:
          'Incorrect: Statements always execute strictly in top-to-bottom source code order.',
      },
      {
        id: 'p-opt-d',
        text: 'Both variables became 20 because the first assigned value in a script takes permanent precedence.',
        isCorrect: false,
        explanation:
          'Incorrect: Variables are mutable by default; later assignments overwrite earlier ones.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Accurately identifies the destruction of previous variable state upon reassignment.',
        'Explains why sequential execution causes data loss without an intermediate temporary holding variable.',
        'Distinguishes between simultaneous parallel swap vs. sequential execution steps.',
      ],
      evidenceMethod: 'Unfamiliar worked response with conceptual justification rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Educational Practice: Evaluated in memory for learner self-reflection. Verified independent evidence is recorded through persistent local events in later milestones.',
  },

  recap: {
    summaryPoints: [
      'Variables are named identifiers pointing to values in memory; active variable values constitute program state.',
      'Assignment (`=`) is an action: evaluate the right side first using current state, then bind to the left identifier.',
      'Code executes strictly from top to bottom, one statement at a time.',
      'Trace tables provide a systematic method to track variable changes and diagnose bugs by hand.',
      'Never use future values to calculate past lines (avoid the retrograde tracing trap).',
    ],
    deliberatePracticePrompt:
      'Take a sheet of paper. Write down three variables: x = 2, y = 8, z = 1. Create three more lines modifying each one using arithmetic. Draw a 4-column trace table (Line, Code, x, y, z) and fill in every single cell by hand.',
    nextSuggestedOutcome: {
      id: 'CM-005-L02',
      title: 'Predict outputs after arithmetic and string operations',
      status: 'Planned Outcome',
    },
  },
}
