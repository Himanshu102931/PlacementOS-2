import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM021_L04: LessonDefinition = {
  metadata: {
    id: 'CM-021-L04',
    moduleId: 'CM-021',
    moduleTitle: 'Branches and loops',
    competencyId: 'PROG-PY-03',
    competencyTitle: 'Compare nested loop state on small inputs',
    title: 'Tracing Nested Loops: State Matrices, Complexity, and Invariants',
    family: 'Programming',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-021-L02',
        title: 'Implement for loops over bounded collections',
        status: 'satisfied',
        detail: 'For loops, accumulators, and range sequences.',
      },
    ],
    learningObjectives: [
      'Trace execution order in nested loop structures where the inner loop runs to completion for every single outer iteration step.',
      'Construct 2D state trace tables mapping variables (i, j) and operations step-by-step.',
      'Differentiate independent nested loops (M * N iterations) from dependent nested loops (e.g. j starting from i + 1, running N*(N-1)/2 iterations).',
      'Analyze the quadratic time complexity implications ($O(N^2)$) of nested loops on data processing pipelines.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm021l04-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-021-L04',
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
        title: 'Python Official Tutorial: Nested List Comprehensions and Loops',
        url: 'https://docs.python.org/3/tutorial/datastructures.html#nested-list-comprehensions',
        note: 'Mechanics of nested iterations and 2D matrix traversal.',
      },
    ],
  },

  epigraph: {
    quote: 'To understand the clock, you must watch the second hand spin sixty times for every single tick of the minute hand. That is the essence of nested loops.',
    citation: 'Algorithmic Analogies',
  },

  why: {
    context:
      'Many real-world computing problems operate in two dimensions: processing pixels in an image (rows and columns), comparing every pair of items in a recommendation engine, rendering a game grid, or multiplying mathematical matrices. Nested loops provide the structural mechanism to traverse multidimensional state spaces.',
    importance:
      'Tracing nested loops accurately prevents variable shadowing errors, duplicate pair processing, and unexpected performance blowups from polynomial time complexity.',
    successCriteria: [
      'Track the independent values of outer variable $i$ and inner variable $j$ across all iterations.',
      'Calculate total body executions for both rectangular ($M \\times N$) and triangular ($N(N-1)/2$) loop topologies.',
      'Avoid naming collisions between outer and inner loop variables.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Single for loops and `range()` function syntax.',
      '2D coordinate representation $(x, y)$ or $(row, col)$.',
    ],
    reassurance:
      'Nested loops look complex on screen, but mechanically they are completely straightforward: the outer loop pauses on its current value while the inner loop runs from start to finish.',
  },

  sections: [
    {
      id: 'sec-nested-mechanics',
      title: 'Outer versus Inner Loops: The Odometer Model',
      lead:
        'In a nested loop, the inner loop completes its entire sequence for each single step of the outer loop.',
      paragraphs: [
        'Think of a car odometer: the tenths digit (inner loop) must spin from 0 to 9 before the mile digit (outer loop) clicks forward by 1.',
        'Consider `for i in range(3):` containing `for j in range(2):`. For $i = 0$, $j$ evaluates to $0$ and then $1$. Then $i$ advances to $1$, and $j$ resets back to $0$ and evaluates to $1$. Then $i$ advances to $2$, and $j$ resets to $0$ and $1$. The inner body runs $3 \\times 2 = 6$ total times.',
      ],
      codeBlocks: [
        {
          language: 'python',
          caption: 'Rectangular Coordinate Traversal',
          code: `for i in range(2):
    for j in range(3):
        print(f"({i}, {j})", end=" ")
    print()  # newline after each row
# Output:
# (0, 0) (0, 1) (0, 2)
# (1, 0) (1, 1) (1, 2)`,
          expectedOutput: '(0, 0) (0, 1) (0, 2) \n(1, 0) (1, 1) (1, 2) ',
          traceTable: [
            { step: 1, line: 1, variables: { i: '0', j: '0' }, explanation: 'Outer i=0, Inner j=0: print (0, 0)' },
            { step: 2, line: 2, variables: { i: '0', j: '1' }, explanation: 'Outer i=0, Inner j=1: print (0, 1)' },
            { step: 3, line: 2, variables: { i: '0', j: '2' }, explanation: 'Outer i=0, Inner j=2: print (0, 2)' },
            { step: 4, line: 1, variables: { i: '1', j: '0' }, explanation: 'Inner finishes. Outer advances to i=1, Inner resets to j=0: print (1, 0)' },
            { step: 5, line: 2, variables: { i: '1', j: '1' }, explanation: 'Outer i=1, Inner j=1: print (1, 1)' },
            { step: 6, line: 2, variables: { i: '1', j: '2' }, explanation: 'Outer i=1, Inner j=2: print (1, 2)' },
          ],
        },
      ],
      keyTerms: [
        {
          term: 'Nested Loop',
          definition: 'A loop structure placed entirely inside the indented body of another loop.',
        },
        {
          term: 'Inner Reset',
          definition: 'The fundamental behavior where the inner loop re-initializes and executes from its beginning every time the outer loop advances.',
        },
      ],
    },
    {
      id: 'sec-dependent-loops',
      title: 'Dependent Loops and Pair Combinations',
      lead:
        'When the inner loop range depends on the outer loop variable (e.g. `range(i + 1, n)`), it traverses triangular sub-matrices.',
      paragraphs: [
        'To compare all unique pairs in a list of size $n$ without comparing an item to itself or checking reverse duplicates ($A, B$ vs $B, A$), start $j$ at $i + 1$: `for i in range(n): for j in range(i + 1, n):`.',
        'For $n = 4$, when $i = 0$, $j$ runs for $1, 2, 3$ (3 steps). When $i = 1$, $j$ runs for $2, 3$ (2 steps). When $i = 2$, $j$ runs for $3$ (1 step). Total passes = $3 + 2 + 1 = 6 = 4(3)/2$. This is the classic triangular pair topology.',
      ],
    },
  ],

  technicalNotes: [
    {
        id: 'tn-variable-shadowing',
        number: '1.1',
      title: 'Never Reuse the Same Loop Variable Name',
      content:
        'Writing `for i in range(3): for i in range(3):` overwrites the outer `i` with the inner loop value! Always use distinct meaningful names, such as `row` and `col`, or `i` and `j`.',    },
  ],

  diagram: {
    id: 'diag-nested-grid',
    title: 'Rectangular vs Triangular Nested Loop Traversal',
    caption: 'Rectangular visits all M*N cells; Triangular visits the upper diagonal N*(N-1)/2 pairs.',
    type: 'ascii-flow',
    asciiArt: `
  Rectangular: range(3) x range(3)       Triangular: range(i+1, 3)
         j=0   j=1   j=2                        j=0   j=1   j=2
    i=0 [ * ] [ * ] [ * ]                  i=0 [ . ] [ * ] [ * ]
    i=1 [ * ] [ * ] [ * ]                  i=1 [ . ] [ . ] [ * ]
    i=2 [ * ] [ * ] [ * ]                  i=2 [ . ] [ . ] [ . ]
       Total: 3 x 3 = 9 cells                 Total: 2 + 1 + 0 = 3 pairs
`,
  },

  workedExample: {
    id: 'wex-cm021-l04',
    title: 'Worked Example: Counting Inverted Pairs in an Array',
    context: 'Data analysis and sorting metrics.',
    scenario:
      'Given the small array `[4, 2, 3, 1]`, write a nested loop to count the number of inversions (pairs where i < j but array[i] > array[j]). Trace each comparison step-by-step.',
    steps: [
      {
        stepNumber: 1,
        title: 'Set up dependent nested loops',
        action: 'Outer loop runs i from 0 to len-1; Inner loop runs j from i+1 to len.',
        explanation: 'arr = [4, 2, 3, 1]; n = 4. Total pairs to check = 4*3/2 = 6.',
        codeOrStructure: 'inversions = 0\nfor i in range(4):\n    for j in range(i + 1, 4):',
        expectedOutcome: 'Triangular loop structure established.',
      },
      {
        stepNumber: 2,
        title: 'Trace outer loop pass i = 0 (val = 4)',
        action: 'Compare 4 with j=1 (2), j=2 (3), j=3 (1).',
        explanation: '4 > 2 (yes, +1); 4 > 3 (yes, +1); 4 > 1 (yes, +1). Inversions = 3.',
        codeOrStructure: 'Pairs: (4,2), (4,3), (4,1) -> 3 inversions',
        expectedOutcome: 'Inversion count is 3.',
      },
      {
        stepNumber: 3,
        title: 'Trace outer loop pass i = 1 (val = 2) and i = 2 (val = 3)',
        action: 'Compare 2 with j=2 (3), j=3 (1); then compare 3 with j=3 (1).',
        explanation: '2 > 3 (no); 2 > 1 (yes, +1 => 4). Then i=2: 3 > 1 (yes, +1 => 5). Total inversions = 5.',
        codeOrStructure: 'Pairs: (2,1), (3,1) -> +2 inversions',
        expectedOutcome: 'Final inversion count is 5.',
      },
    ],
    takeaway:
      'Starting the inner loop at i + 1 guarantees each unique pair is evaluated exactly once without self-comparison or duplicate symmetric checks.',
  },

  misconceptions: [
    {
      id: 'misc-cm021-l04-1',
      misconception: 'The inner loop variable maintains its previous value across outer loop steps.',
      reality:
        'The inner loop resets completely on every outer iteration, beginning anew from its specified initial range value.',
      whyItMatters:
        'Assuming inner loop state persists causes flawed mental simulation of algorithm state.',
    },
    {
      id: 'misc-cm021-l04-2',
      misconception: 'Doubling input size N in a nested loop doubles the execution time.',
      reality:
        'In a nested loop where both loops scale with N, doubling N quadruples ($2^2 = 4$) the number of iterations! For $N = 1000$, iterations = 1,000,000.',
      whyItMatters:
        'Quadratic explosion ($O(N^2)$) causes algorithms that pass on small unit tests to freeze in production.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm021-l04',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Total Iteration Count in Nested Loops',
    prompt:
      'How many total times is `print("*")` executed in the following code snippet?\n```python\nfor i in range(4):\n    for j in range(3):\n        print("*")\n```',
    options: [
      {
        id: 'opt-1',
        text: '12 times',
        isCorrect: true,
        explanation: 'The outer loop runs 4 times (i = 0, 1, 2, 3). For each outer pass, the inner loop runs 3 times (j = 0, 1, 2). Total executions = 4 * 3 = 12.',
      },
      {
        id: 'opt-2',
        text: '7 times',
        isCorrect: false,
        explanation: '7 is 4 + 3. Nested loops multiply their iteration counts, they do not add them.',
      },
      {
        id: 'opt-3',
        text: '16 times',
        isCorrect: false,
        explanation: '4 * 4 is 16, but the inner loop range is 3, not 4.',
      },
      {
        id: 'opt-4',
        text: '6 times',
        isCorrect: false,
        explanation: '6 would be 4 * 3 / 2, which applies only if the inner loop depends on i.',
      },
    ],
    hint: 'Multiply the outer loop iteration count by the inner loop iteration count.',
    evidenceNote: 'Demonstrates multiplication of independent nested loop iteration spaces.',
  },

  independentPractice: {
    id: 'prac-cm021-l04',
    title: 'Independent Practice: Tracing Triangular Pair Execution',
    scenario:
      'Trace the execution of this dependent pair loop:\n```python\ncount = 0\nfor i in range(3):\n    for j in range(i + 1, 3):\n        count += (i + j)\n```\nWhat is the final value of `count`?',
    prompt:
      'Evaluate the exact sequence of (i, j) pairs and compute the final value of `count`.',
    options: [
      {
        id: 'opt-p1',
        text: 'count = 8',
        isCorrect: false,
        explanation: '8 is incorrect because the evaluated pairs are (0,1), (0,2), and (1,2), yielding 1 + 2 + 3 = 6.',
      },
      {
        id: 'opt-p2',
        text: 'count = 6',
        isCorrect: true,
        explanation: 'For i=0: j=1 (i+j=1), j=2 (i+j=2). For i=1: j=2 (i+j=3). For i=2: range(3, 3) is empty. Sum: 1 + 2 + 3 = 6.',
      },
      {
        id: 'opt-p3',
        text: 'count = 9',
        isCorrect: false,
        explanation: '9 would result from a rectangular loop, not a triangular pair loop.',
      },
      {
        id: 'opt-p4',
        text: 'count = 3',
        isCorrect: false,
        explanation: '3 is the number of pairs, not the sum of (i + j).',
      },
    ],
    rubric: {
      targetDepth: 'Nested Loop Trace and State Calculation',
      observableCriteria: [
        'Enumerates pairs: (0, 1), (0, 2), (1, 2)',
        'Recognizes range(3, 3) produces 0 passes for i=2',
        'Computes sum of (i + j): 1 + 2 + 3 = 6',
      ],
      evidenceMethod: 'dependent_nested_loop_trace',
    },
    evidenceNote: 'Candidate traces dependent loop variable states and computes exact arithmetic sum.',
  },

  recap: {
    summaryPoints: [
      'In nested loops, the inner loop runs completely through its sequence for every single step of the outer loop.',
      'Independent rectangular loops execute $M \\times N$ times; dependent triangular loops execute $N(N-1)/2$ times.',
      'Always give outer and inner loop variables distinct names to avoid variable shadowing bugs.',
    ],
    deliberatePracticePrompt:
      'Write a nested loop to print a 4x4 multiplication table using range(1, 5) for both row and column.',
    nextSuggestedOutcome: {
      id: 'CM-022-L01',
      title: 'Define functions with parameters and return results',
      status: 'Published Lesson',
    },
  },
}
