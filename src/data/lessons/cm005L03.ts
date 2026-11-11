import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM005_L03: LessonDefinition = {
  metadata: {
    id: 'CM-005-L03',
    moduleId: 'CM-005',
    moduleTitle: 'Execution tracing and state',
    competencyId: 'LOG-01',
    competencyTitle: 'Trace sequential variable assignments by hand',
    title: 'Explaining State Changes in Loops and Conditionals',
    family: 'Foundations',
    level: 'Absolute Beginner',
    estimatedMinutes: 15,
    estimatedMinutesLabel: '12–15 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-005-L01',
        title: 'Tracing Sequential Variable Assignments',
        status: 'satisfied',
        detail: 'Assumes understanding of trace tables and sequential execution.',
      },
      {
        id: 'CM-005-L02',
        title: 'Predicting Outputs of Arithmetic and String Operations',
        status: 'satisfied',
        detail: 'Assumes familiarity with operators, precedence, and integer arithmetic.',
      },
    ],
    learningObjectives: [
      'Trace how program state evolves across iterative loops (for, while) and conditional branches (if/else).',
      'Construct formal trace tables tracking loop counters, accumulators, and condition evaluations.',
      'Explain the accumulator pattern (initializing a total, updating per iteration, inspecting the result).',
      'Identify off-by-one errors and loop termination boundary conditions.',
      'Explain why variable state inside loop bodies must be evaluated chronologically at every iteration.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm005l03-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-005-L03',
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
        title: 'ACM CS2023 Curriculum Guidelines: Control Structures and Program State',
        url: 'https://csed.acm.org/',
        note: 'Pedagogical models of iteration, invariants, and state space exploration.',
      },
      {
        title: 'Python Software Foundation: Control Flow Tools',
        url: 'https://docs.python.org/3/tutorial/controlflow.html',
        note: 'Official tutorial on if-statements, for-loops, range(), and break/continue statements.',
      },
      {
        title: 'Dijkstra, E. W.: A Discipline of Programming (Loop Invariants)',
        url: 'https://www.cs.utexas.edu/users/EWD/',
        note: 'Foundational computer science theory on program state correctness and loop invariants.',
      },
    ],
  },

  epigraph: {
    quote: 'A loop does not run all at once; it is a film reel, repeating the same frames while the characters’ state quietly changes in each cycle.',
    citation: 'Programming Pedagogy Maxim',
  },

  why: {
    context:
      'In basic linear code, statements execute once and finish. But real programs make decisions (`if`) and repeat tasks (`while`, `for`). Novices often look at a loop and try to guess the final answer in one leap. When state changes across multiple iterations, guessing fails. A disciplined trace table is the only reliable way to master loops.',
    importance:
      'Every algorithm—from sorting an array to training a neural network—is fundamentally a state machine evolving through iterations. Engineers who can trace loop state changes effortlessly find bugs in minutes that take others days to uncover.',
    successCriteria: [
      'Build a multi-iteration trace table tracking loop variables and conditional decisions.',
      'Correctly identify loop termination states and boundary conditions.',
      'Explain the exact state of all variables at any intermediate iteration step.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic concept of variable assignments and trace tables from CM-005-L01.',
      'Basic arithmetic operations from CM-005-L02.',
    ],
    reassurance:
      'We will not use complicated syntax. We trace simple, short programs line by line so you can see the clockwork mechanism of iteration clearly.',
  },

  sections: [
    {
      id: 'sec-state-and-branches',
      title: '1. Program State and Conditional Branching (`if`/`else`)',
      lead: 'A conditional statement branches execution based on the truth value of the active state.',
      paragraphs: [
        'Recall that **program state** is the complete snapshot of all variables and their current values in memory.',
        'A conditional statement (`if condition:`) evaluates a Boolean expression against the active state. If the expression evaluates to `True`, the code block beneath the `if` runs. If `False`, execution skips to the `elif` or `else` branch (or skips past the block entirely if no alternative exists).',
        'State does not change merely by evaluating a condition (`x > 5` inspects `x`, but leaves `x` unchanged). State only changes when an assignment statement (`=`) or mutating operation is executed inside the taken branch.',
      ],
      keyTerms: [
        {
          term: 'Conditional Branching',
          definition: 'A control flow construct that chooses which code block to execute based on whether a condition evaluates to True or False.',
        },
        {
          term: 'Boolean Expression',
          definition: 'An expression that evaluates strictly to either True or False.',
        },
      ],
      callout: {
        type: 'analogy',
        title: 'Analogy: The Railroad Switch',
        content:
          'Think of an `if/else` statement as a railroad switch track. The train (execution flow) arrives at the junction. A sensor checks the temperature (state). If below zero, the switch clicks to Track A (run heater code); otherwise, it directs the train onto Track B (run normal code). The train never travels down both tracks simultaneously.',
        limitation:
          'In physical trains, inertia carries the train forward. In code, execution can loop back and re-enter the junction multiple times with different states.',
      },
    },
    {
      id: 'sec-accumulator-pattern',
      title: '2. The Accumulator Pattern in Loops',
      lead: 'An accumulator is a variable initialized before a loop that gathers state across successive iterations.',
      paragraphs: [
        'One of the most universal patterns in computer science is the **accumulator pattern**:',
        '1. **Initialization**: Before the loop begins, set an accumulator variable to a starting value (e.g. `total = 0` for summing, or `count = 0` for counting).',
        '2. **Iteration**: Inside the loop body, update the accumulator by combining its current value with new information (e.g., `total = total + value` or `count = count + 1`).',
        '3. **Result**: After the loop terminates, the accumulator holds the aggregated final state across all cycles.',
        'If you forget to initialize the accumulator before the loop, the program crashes with a `NameError`. If you accidentally initialize the accumulator *inside* the loop body, it resets to zero on every iteration, destroying your progress!',
      ],
      keyTerms: [
        {
          term: 'Accumulator',
          definition: 'A variable used in a loop to accumulate intermediate results, progressively updated at each iteration.',
        },
        {
          term: 'Loop Iteration',
          definition: 'A single complete execution of the block of statements enclosed within a loop.',
        },
      ],
    },
    {
      id: 'sec-tracing-loops',
      title: '3. Constructing an Iteration Trace Table',
      lead: 'To trace a loop, create a table where every row represents one pass through the loop body.',
      paragraphs: [
        'Consider this short program:\n```python\n1: total = 0\n2: for i in [1, 2, 3]:\n3:     if i % 2 != 0:\n4:         total = total + i\n5: print(total)\n```',
        'To trace this systematically, list the loop variable (`i`), the condition (`i % 2 != 0`), the assignment (`total`), and the resulting state after each iteration:',
        '• **Iteration 1**: `i = 1`. Condition `1 % 2 != 0` is `True`. Line 4 runs: `total = 0 + 1 = 1`.\n• **Iteration 2**: `i = 2`. Condition `2 % 2 != 0` is `False`. Line 4 is skipped: `total` remains `1`.\n• **Iteration 3**: `i = 3`. Condition `3 % 2 != 0` is `True`. Line 4 runs: `total = 1 + 3 = 4`.\n• **Termination**: List has no more items. Loop exits. Line 5 prints `4`.',
      ],
      keyTerms: [
        {
          term: 'Loop Termination',
          definition: 'The point at which a loop’s continuation condition becomes False or its sequence of items is exhausted, allowing execution to proceed past the loop.',
        },
        {
          term: 'Off-by-One Error',
          definition: 'A common logic error where an iterative loop iterates one time too many or one time too few (e.g., confusing < with <=).',
        },
      ],
    },
  ],

  diagram: {
    id: 'dia-cm005-loop-flow',
    type: 'ascii-flow',
    title: 'Figure 5.3 — Iterative State Machine Lifecycle',
    caption:
      'Execution cycles through condition check, body execution, and state update until the exit condition terminates the loop.',
    ariaLabel:
      'Flowchart showing Start -> Initialize Accumulator -> Check Loop Condition -> True -> Execute Body & Update State -> Loop Back -> False -> Exit Loop -> Print Result.',
    plateLabelEditorial: 'Plate 5.3 — State Evolution and Control Flow Cycling in Loops',
  },

  workedExample: {
    id: 'ex-cm005-while-trace',
    title: 'Worked Example: Complete Hand-Trace of a While-Loop State Machine',
    context:
      'We will trace a while-loop that decrements a counter while multiplying a product accumulator.',
    scenario:
      'Source code to trace:\n```python\n1: count = 3\n2: product = 1\n3: while count > 0:\n4:     product = product * count\n5:     count = count - 1\n6: print(product)\n```',
    steps: [
      {
        stepNumber: 1,
        title: 'Initial State before Loop',
        action: 'Execute Lines 1 and 2',
        explanation:
          '`count` is initialized to 3. `product` is initialized to 1.',
        codeOrStructure: 'State: count = 3, product = 1',
        expectedOutcome: 'Pre-loop state established.',
      },
      {
        stepNumber: 2,
        title: 'Iteration 1',
        action: 'Check condition: count > 0 (3 > 0 is True)',
        explanation:
          'Line 4: `product = 1 * 3 = 3`.\nLine 5: `count = 3 - 1 = 2`.',
        codeOrStructure: 'End of Iteration 1: count = 2, product = 3',
        expectedOutcome: 'State after pass 1: count = 2, product = 3.',
      },
      {
        stepNumber: 3,
        title: 'Iteration 2',
        action: 'Check condition: count > 0 (2 > 0 is True)',
        explanation:
          'Line 4: `product = 3 * 2 = 6`.\nLine 5: `count = 2 - 1 = 1`.',
        codeOrStructure: 'End of Iteration 2: count = 1, product = 6',
        expectedOutcome: 'State after pass 2: count = 1, product = 6.',
      },
      {
        stepNumber: 4,
        title: 'Iteration 3',
        action: 'Check condition: count > 0 (1 > 0 is True)',
        explanation:
          'Line 4: `product = 6 * 1 = 6`.\nLine 5: `count = 1 - 1 = 0`.',
        codeOrStructure: 'End of Iteration 3: count = 0, product = 6',
        expectedOutcome: 'State after pass 3: count = 0, product = 6.',
      },
      {
        stepNumber: 5,
        title: 'Termination Check',
        action: 'Check condition: count > 0 (0 > 0 is False)',
        explanation:
          'Condition evaluates to False! The while loop terminates immediately. Execution jumps to line 6.',
        codeOrStructure: 'Line 6: print(6)',
        expectedOutcome: 'Loop terminated. Final output printed: 6 (which is 3! factorial).',
      },
    ],
    takeaway:
      'Notice that at the moment of loop exit, `count` is 0, not 1! Tracing the condition check explicitly prevents termination confusion.',
  },

  misconceptions: [
    {
      id: 'misc-cm005-3-1',
      misconception: 'A while loop exits the instant a variable inside changes to zero.',
      reality:
        'A while loop does not continuously monitor variables like an electrical tripwire. It checks the condition ONLY at the very top of each iteration. Even if `count` becomes 0 on line 5, any remaining lines in that iteration body still execute before the loop checks again.',
      whyItMatters:
        'Believing loops exit mid-body causes subtle bugs when processing lists or closing files.',
    },
    {
      id: 'misc-cm005-3-2',
      misconception: 'Initializing an accumulator variable inside the loop body is the same as initializing it outside.',
      reality:
        'If you place `total = 0` inside the loop, the variable is reset back to zero every single iteration, obliterating all accumulated data.',
      whyItMatters:
        'Misplaced accumulator initialization is one of the most common beginner syntax errors.',
    },
    {
      id: 'misc-cm005-3-3',
      misconception: 'In a for-loop, the loop variable retains its initial value.',
      reality:
        'The for-loop automatically reassigns the loop variable to the next element of the iterable at the start of each cycle.',
      whyItMatters:
        'Recognizing that loop variables are re-bound automatically helps developers trace iteration accurately.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm005-l03',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-05',
    title: 'Guided Understanding Check: Tracing Loop State and Accumulation',
    prompt:
      'What is the final value of variable `x` printed by the following script?\n```python\nx = 10\nfor step in [1, 2, 3]:\n    if step == 2:\n        x = x + 5\n    else:\n        x = x - 2\nprint(x)\n```',
    options: [
      {
        id: 'opt-a',
        text: '11',
        isCorrect: true,
        explanation:
          'Correct! Let us trace iteration by iteration: Initial: x = 10. Pass 1 (step = 1): step == 2 is False -> else runs: x = 10 - 2 = 8. Pass 2 (step = 2): step == 2 is True -> if runs: x = 8 + 5 = 13. Pass 3 (step = 3): step == 2 is False -> else runs: x = 13 - 2 = 11. Final output is 11.',
      },
      {
        id: 'opt-b',
        text: '15 (because 10 + 5 = 15)',
        isCorrect: false,
        explanation:
          'Incorrect: This missed the `else` branch executions on steps 1 and 3, which each subtract 2 from `x`.',
      },
      {
        id: 'opt-c',
        text: '7',
        isCorrect: false,
        explanation:
          'Incorrect: At step 2, `x` increased by 5 (8 + 5 = 13), so it did not continually decrease.',
      },
      {
        id: 'opt-d',
        text: '10 (because the loop has no net effect)',
        isCorrect: false,
        explanation:
          'Incorrect: Net change is (-2) + (+5) + (-2) = +1. 10 + 1 = 11.',
      },
    ],
    hint: 'Build a small 3-row trace table with columns: step, branch taken (if or else), and new x value.',
    evidenceNote:
      'Formative understanding check. Evaluates multi-pass loop tracing with branching logic.',
  },

  independentPractice: {
    id: 'prac-cm005-l03',
    version: '1.0.0',
    rubricRevision: '2026-11-05',
    title: 'Independent Practice: Debugging an Infinite Loop and Accumulator Scope',
    scenario:
      'A student writes the following program to compute the sum of even numbers from 2 up to 6:\n```python\n# Target sum: 2 + 4 + 6 = 12\nnum = 2\nwhile num <= 6:\n    total = 0\n    total = total + num\n    num = num + 2\nprint(total)\n```\nWhen the student runs this program, it prints `6` instead of `12`.',
    prompt:
      'Explain the exact structural bug causing the program to output 6 instead of 12, and provide the corrected trace table showing how the fix achieves the target sum of 12.',
    options: [
      {
        id: 'p-opt-a',
        text: 'The bug is that `total = 0` is placed INSIDE the while-loop body (line 4). Every iteration resets `total` back to 0, so on the final iteration (when num = 6), `total` becomes 0 + 6 = 6, discarding the previous sums (2 and 4). Fix: Move `total = 0` outside, before the while-loop. Trace with fix: Iter 1 (num=2): total=2; Iter 2 (num=4): total=2+4=6; Iter 3 (num=6): total=6+6=12. Termination (num=8 > 6): prints 12.',
        isCorrect: true,
        explanation:
          'Correct! Accumulators must be initialized before the loop starts. Reinitializing inside the loop causes catastrophic data loss on each iteration, leaving only the contribution of the final pass.',
      },
      {
        id: 'p-opt-b',
        text: 'The while condition `num <= 6` should be `num == 12` so the loop knows the target answer.',
        isCorrect: false,
        explanation:
          'Incorrect: The loop condition controls the loop counter (`num`), not the desired accumulator sum.',
      },
      {
        id: 'p-opt-c',
        text: 'The bug is that `num = num + 2` should be `num = num * 2`.',
        isCorrect: false,
        explanation:
          'Incorrect: Multiplying by 2 would skip 6 (2 -> 4 -> 8). Even numbers progress by adding 2.',
      },
      {
        id: 'p-opt-d',
        text: 'Python does not allow while-loops to compute sums; only for-loops can perform arithmetic.',
        isCorrect: false,
        explanation:
          'Incorrect: While-loops and for-loops are both Turing-complete control structures capable of any computation.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Diagnoses the accumulator initialization scope bug (resetting to 0 inside the loop body).',
        'Explains why the final output reflected only the last iteration (0 + 6 = 6).',
        'Provides step-by-step trace showing the corrected accumulation reaching 12.',
      ],
      evidenceMethod: 'Unfamiliar worked response with scope and iteration trace rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Session-evaluated formative practice. Measures identification of accumulator scoping errors and loop state tracing.',
  },

  recap: {
    summaryPoints: [
      'Program state is the complete snapshot of variable values in memory at any instant.',
      'Conditionals (`if/else`) select which branch runs based on state; evaluating a condition does not mutate state.',
      'The accumulator pattern requires initializing outside before the loop, updating inside during each pass, and reading after termination.',
      'Loops check their continuation condition only at the boundary (top of the loop), not continuously mid-iteration.',
      'Trace tables allow you to verify complex loops without guessing.',
    ],
    deliberatePracticePrompt:
      'Write down on paper a while-loop that starts with `n = 5` and decrements `n` by 1 until `n == 0`. Add an accumulator `s = 0` that adds `n` each time. Fill out a trace table by hand. What is the final value of `s`?',
    nextSuggestedOutcome: {
      id: 'CM-011-L02',
      title: 'Translate plain-language claims into Boolean logic',
      status: 'Planned Outcome',
    },
  },
}
