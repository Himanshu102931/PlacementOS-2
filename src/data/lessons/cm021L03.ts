import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM021_L03: LessonDefinition = {
  metadata: {
    id: 'CM-021-L03',
    moduleId: 'CM-021',
    moduleTitle: 'Branches and loops',
    competencyId: 'PROG-PY-03',
    competencyTitle: 'Implement while loops and avoid infinite termination errors',
    title: 'Indefinite Iteration: while Loops and Loop Invariants in Python',
    family: 'Programming',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-021-L02',
        title: 'Implement for loops over bounded collections',
        status: 'satisfied',
        detail: 'Bounded iteration and loop accumulators.',
      },
    ],
    learningObjectives: [
      'Implement condition-driven iteration using the `while condition:` construct.',
      'Formulate explicit loop termination criteria and ensure loop variables make guaranteed progress toward termination.',
      'Diagnose and remediate infinite loops caused by missing increment steps or unreachable exit conditions.',
      'Apply `break` (early exit) and `continue` (skip iteration) intentionally without creating control flow spaghetti.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm021l03-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-021-L03',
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
        title: 'Python Official Tutorial: First Steps Towards Programming (while loops)',
        url: 'https://docs.python.org/3/tutorial/introduction.html#first-steps-towards-programming',
        note: 'Official Python introduction to while loops and termination invariants.',
      },
    ],
  },

  epigraph: {
    quote: 'A for loop runs as many times as you have items; a while loop runs until the world changes. Make sure your code actually changes the world.',
    citation: 'Programming Concepts',
  },

  why: {
    context:
      'Not all repetition is bounded by a known collection size. Consider polling a database until a transaction commits, reading network packets until a socket closes, or re-prompting a user until they type a valid password. A `while` loop continues executing as long as its condition remains True. However, if the condition never becomes False, the program locks up indefinitely.',
    importance:
      'An unintended infinite loop consumes 100% of a CPU core, exhausts server resources, and freezes user interfaces. Understanding loop invariants is the antidote to infinite loops.',
    successCriteria: [
      'Write while loops with clear, guaranteed progress steps.',
      'Identify infinite loop root causes (stagnant counter, impossible boundary).',
      'Use `break` to exit loops upon encountering sentinel values.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Boolean expressions and comparison operators.',
      'Variable mutation (`counter += 1`, `budget -= cost`).',
    ],
    reassurance:
      'To guarantee a while loop terminates, verify three things: Initial state, Condition check, and Progress step inside the body.',
  },

  sections: [
    {
      id: 'sec-while-anatomy',
      title: 'The Anatomy of a Safe while Loop',
      lead:
        'A while loop repeats its body as long as its test expression remains True.',
      paragraphs: [
        'Before entering the loop, variables tested in the condition must be initialized. At the start of each pass, Python evaluates the condition. If True, the body runs. If False, the loop terminates immediately.',
        'CRITICAL: Somewhere inside the body, state MUST be modified in a way that moves closer to making the condition False. For a counter loop, this means incrementing or decrementing: `count += 1`.',
      ],
      codeBlocks: [
        {
          language: 'python',
          caption: 'Safe Counter-Driven while Loop',
          code: `attempts = 0
max_attempts = 3

while attempts < max_attempts:
    attempts += 1
    print(f"Attempt {attempts} of {max_attempts}")

print("Verification complete.")`,
          expectedOutput: 'Attempt 1 of 3\nAttempt 2 of 3\nAttempt 3 of 3\nVerification complete.',
        },
      ],
      keyTerms: [
        {
          term: 'Loop Invariant',
          definition: 'A condition or relationship among variables that remains true before and after each execution of a loop pass.',
        },
        {
          term: 'Progress Step',
          definition: 'A state mutation within the loop body that moves the loop state strictly closer to the termination condition.',
        },
        {
          term: 'Infinite Loop',
          definition: 'A defect where a loop condition never becomes False, causing the process to execute continuously and starve CPU resources.',
        },
      ],
    },
    {
      id: 'sec-break-continue',
      title: 'Controlled Loop Interruption: break and continue',
      lead:
        '`break` immediately abandons the loop; `continue` skips the rest of the current pass and jumps to the next condition check.',
      paragraphs: [
        'A common pattern for interactive input is `while True:` combined with an explicit `break` condition when valid data or a quit sentinel is received.',
        'Use `break` judiciously: overusing `break` and `continue` across deeply nested loops makes code difficult to trace and reason about.',
      ],
    },
  ],

  technicalNotes: [
    {
        id: 'tn-infinite-loop-recovery',
        number: '1.1',
      title: 'Terminating an Infinite Loop in Terminal',
      content:
        'If a terminal process hangs in an infinite loop, press `Ctrl + C` to send `SIGINT` (KeyboardInterrupt), which forcefully breaks execution and returns control to the shell.',    },
  ],

  diagram: {
    id: 'diag-while-flow',
    title: 'The while Loop Execution and Progress Cycle',
    caption: 'Progress mutation guarantees eventual transition to the False branch.',
    type: 'ascii-flow',
    asciiArt: `
  [ Initialize: counter = 0 ]
               |
               v
  +-----> [ counter < 5 ? ] ---NO---> [ Exit Loop ]
  |            |
  |           YES
  |            v
  |    [ Action: Process Item ]
  |            |
  |            v
  |    [ Progress: counter += 1 ]
  |            |
  +------------+
`,
  },

  workedExample: {
    id: 'wex-cm021-l03',
    title: 'Worked Example: Exponential Backoff Retry Loop',
    context: 'Network resiliency engineering.',
    scenario:
      'Simulate an exponential backoff retry loop. A network request fails until retry count reaches 3. The delay doubles on each attempt, starting at 1 second. Write a while loop tracking total delay time until successful connection.',
    steps: [
      {
        stepNumber: 1,
        title: 'Initialize state variables',
        action: 'Declare retry count, max retries, current delay, and total elapsed delay.',
        explanation: 'retries = 0; max_retries = 3; delay = 1; total_delay = 0.',
        codeOrStructure: 'retries = 0\ndelay = 1\ntotal_delay = 0',
        expectedOutcome: 'Variables initialized.',
      },
      {
        stepNumber: 2,
        title: 'Construct while loop with progress step',
        action: 'Loop while retries < max_retries, accumulating delay and doubling it.',
        explanation: 'while retries < max_retries: total_delay += delay; delay *= 2; retries += 1.',
        codeOrStructure: 'while retries < 3:\n    total_delay += delay\n    delay *= 2\n    retries += 1',
        expectedOutcome: 'retries counter increments on each pass, guaranteeing termination in 3 steps.',
      },
      {
        stepNumber: 3,
        title: 'Trace execution values',
        action: 'Pass 1: delay 1, total 1, retries 1. Pass 2: delay 2, total 3, retries 2. Pass 3: delay 4, total 7, retries 3.',
        explanation: 'At retries = 3, condition 3 < 3 evaluates to False. Loop terminates with total_delay = 7.',
        codeOrStructure: 'total_delay == 7\nretries == 3',
        expectedOutcome: 'Total elapsed delay is exactly 7 seconds.',
      },
    ],
    takeaway:
      'By guaranteeing that retries strictly increases by 1 each pass, the condition retries < 3 is guaranteed to become False after exactly 3 passes.',
  },

  misconceptions: [
    {
      id: 'misc-cm021-l03-1',
      misconception: 'A while loop evaluates its condition continuously during body execution.',
      reality:
        'The condition is evaluated ONLY at the start of each iteration. If the condition becomes temporarily false in the middle of the body, execution continues to the end of the block before rechecking.',
      whyItMatters:
        'Assuming instant exit leads to logic errors when body statements modify variables midway.',
    },
    {
      id: 'misc-cm021-l03-2',
      misconception: 'Using while loops is always preferred over for loops for flexibility.',
      reality:
        'If you know the collection or count in advance, a `for` loop is always safer and more idiomatic because it eliminates manual counter increment bugs entirely.',
      whyItMatters:
        'Using while loops when for loops suffice is a leading cause of accidental infinite loops.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm021-l03',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Diagnosing an Infinite Loop',
    prompt:
      'What is the bug in the following code snippet?\n```python\ncount = 10\nwhile count > 0:\n    print(count)\n    count + 1\n```',
    options: [
      {
        id: 'opt-1',
        text: 'count + 1 does not reassign count, so count remains 10 forever, causing an infinite loop.',
        isCorrect: true,
        explanation: 'count + 1 computes 11 but discards the result. To update count and make progress toward 0, it must be count -= 1 (or count = count - 1).',
      },
      {
        id: 'opt-2',
        text: 'The loop condition count > 0 is invalid Python syntax.',
        isCorrect: false,
        explanation: 'count > 0 is completely valid Python syntax.',
      },
      {
        id: 'opt-3',
        text: 'print(count) cannot be executed inside a while loop.',
        isCorrect: false,
        explanation: 'print() is completely standard inside loop bodies.',
      },
      {
        id: 'opt-4',
        text: 'The loop runs exactly 10 times and terminates.',
        isCorrect: false,
        explanation: 'Because count is never decremented, count > 0 remains True indefinitely.',
      },
    ],
    hint: 'Inspect how count is modified on the third line. Is the variable actually updated?',
    evidenceNote: 'Demonstrates ability to identify missing progress step causing infinite loop defect.',
  },

  independentPractice: {
    id: 'prac-cm021-l03',
    title: 'Independent Practice: Implementing a Sentinel Input Loop',
    scenario:
      'You are creating a command-line utility that prompts for integers until the user enters -1 (the stop sentinel). It must sum all non-negative numbers entered. Which pattern correctly implements this without summing the sentinel?',
    prompt:
      'Select the implementation that correctly sums numbers and terminates when -1 is received without including -1 in the total.',
    options: [
      {
        id: 'opt-p1',
        text: 'total = 0\nwhile True:\n    val = int(input())\n    if val == -1:\n        break\n    total += val',
        isCorrect: true,
        explanation: 'Checks for -1 immediately before accumulation, exiting via break without adding -1 to total.',
      },
      {
        id: 'opt-p2',
        text: 'total = 0\nval = 0\nwhile val != -1:\n    val = int(input())\n    total += val',
        isCorrect: false,
        explanation: 'Adds val to total before checking the condition on the next pass, incorrectly reducing total by -1.',
      },
      {
        id: 'opt-p3',
        text: 'total = 0\nwhile val := int(input()):\n    total += val',
        isCorrect: false,
        explanation: 'Terminates on 0 (falsy) instead of -1, and does not check for -1.',
      },
      {
        id: 'opt-p4',
        text: 'total = 0\nfor val in range(-1):\n    total += val',
        isCorrect: false,
        explanation: 'range(-1) is empty and does not accept user input.',
      },
    ],
    rubric: {
      targetDepth: 'Loop Invariant and Sentinel Processing',
      observableCriteria: [
        'Implements while loop structure with termination check',
        'Inspects sentinel value -1 before updating accumulator',
        'Executes break statement to terminate cleanly',
        'Guarantees sentinel value is excluded from accumulated sum',
      ],
      evidenceMethod: 'sentinel_while_loop_implementation',
    },
    evidenceNote: 'Candidate implements sentinel termination while loop without off-by-one accumulator contamination.',
  },

  recap: {
    summaryPoints: [
      'A `while` loop executes as long as its condition remains True.',
      'Every safe while loop requires an explicit progress step that drives state toward the termination condition.',
      'Use `break` to exit loops immediately upon detecting sentinel signals or terminal error conditions.',
    ],
    deliberatePracticePrompt:
      'Write a while loop that divides an integer n by 2 repeatedly until n reaches 1, counting how many divisions were required (log2 calculation).',
    nextSuggestedOutcome: {
      id: 'CM-021-L04',
      title: 'Compare nested loop state on small inputs',
      status: 'Published Lesson',
    },
  },
}
