import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM056_L02: LessonDefinition = {
  metadata: {
    id: 'CM-056-L02',
    moduleId: 'CM-056',
    moduleTitle: 'Collections and complexity',
    competencyId: 'DSA-01',
    competencyTitle: 'Estimate time and space for simple loops',
    title: 'Estimating Time and Space Complexity for Iterative Loops',
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-056-L01',
        title: 'Comparing Core Data Structure Operations and Complexity Costs',
        status: 'satisfied',
        detail: 'Familiarity with Big-O definitions and basic operation bounds.',
      },
      {
        id: 'CM-017-L02',
        title: 'Tracing Control Flow: Selection, Iteration, and Call Stacks',
        status: 'satisfied',
        detail: 'Understanding loop counter progression and termination conditions.',
      },
    ],
    learningObjectives: [
      'Count fundamental operations executed by single linear loops and derive $O(N)$ time complexity.',
      'Analyze loop counters with non-unit constant step sizes ($i += 2$, $i += k$) and demonstrate why they remain $O(N)$.',
      'Analyze geometric loop counters ($i *= 2$, $i /= 2$) and derive logarithmic $O(\\log N)$ time complexity.',
      'Calculate the total operation count of nested loops ($O(N^2)$ and rectangular $O(N \\times M)$), identifying dependent inner loop bounds (triangular loops $\\sum i = N(N+1)/2$).',
      'Distinguish auxiliary space complexity from time complexity, recognizing when scalar loop variables require $O(1)$ space versus collection allocations inside loop bodies requiring $O(N)$ space.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm056l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-056-L02',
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
        title: 'Introduction to Algorithms (Cormen, Leiserson, Rivest, Stein - CLRS)',
        url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/',
        note: 'Chapter 2: Getting Started - Analyzing Algorithms and Loop Invariants.',
      },
      {
        title: 'Algorithms, 4th Edition (Robert Sedgewick and Kevin Wayne)',
        url: 'https://algs4.cs.princeton.edu/14analysis/',
        note: 'Section 1.4: Analysis of Algorithms, Order-of-growth classifications.',
      },
    ],
  },

  epigraph: {
    quote: 'An algorithm must be seen to be believed, and the best way to understand its cost is to count its steps.',
    citation: 'Donald E. Knuth, The Art of Computer Programming',
  },

  why: {
    context:
      'In technical interviews and production software engineering, algorithms are evaluated immediately on how their execution time and memory footprint scale with growing data volumes. Guessing whether code runs in linear time or quadratic time leads to performance disasters.',
    importance:
      'Engineers who cannot analyze iterative loops write algorithms that work during small tests with 10 records, but lock up servers and freeze user interfaces when deployed against 100,000 production records.',
    successCriteria: [
      'Accurately identify time complexity of additive ($O(N)$) vs multiplicative ($O(\\log N)$) loops.',
      'Calculate operation totals for triangular and rectangular nested loops.',
      'Separate auxiliary space allocations from input data structures.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic `for` and `while` loop syntax from CM-017-L02.',
      'Big-O complexity intuition from CM-056-L01.',
    ],
    reassurance:
      'Estimating loop complexity is not abstract mathematics; it is simply counting how many times the loop body executes as a function of the input size $N$.',
  },

  sections: [
    {
      id: 'sec-single-loops',
      title: 'Counting Primitive Operations in Single Loops',
      lead: 'The pacing of the loop counter toward its boundary determines its asymptotic growth.',
      paragraphs: [
        'A single loop iterating from $0$ to $N - 1$ performs constant work $c$ per iteration. The total execution time is $T(N) = c \\cdot N + c_0$. In asymptotic Big-O notation, constant multipliers and lower-order terms are discarded, giving $O(N)$ (linear time).',
        '**Constant Step Sizes ($i += k$)**:\nIf a loop increments by a constant step (e.g. `i += 2` or `i += 5`), the loop body executes $\\lceil N / k \\rceil$ times. Because $1/k$ is a constant multiplier, $\\frac{1}{k} N$ scales at the exact same linear rate as $N$. Both are strictly $O(N)$.',
        '**Multiplicative Step Sizes ($i *= 2$)**:\nIf a loop doubles its counter on each step (`for (let i = 1; i < N; i *= 2)`), the counter takes values $1, 2, 4, 8, \\dots, 2^k$. The loop terminates when $2^k \\ge N \\implies k = \\lceil \\log_2 N \\rceil$. Thus its time complexity is $O(\\log N)$ (logarithmic time).',
      ],
      keyTerms: [
        {
          term: 'Linear Time $O(N)$',
          definition: 'An execution profile where operations scale in direct proportion to input size $N$.',
        },
        {
          term: 'Logarithmic Time $O(\\log N)$',
          definition: 'An execution profile where problem size or distance is divided or multiplied geometrically at each step.',
        },
      ],
    },
    {
      id: 'sec-nested-loops',
      title: 'Nested Loops: Rectangular vs. Triangular',
      lead: 'Nested loops multiply their iteration counts together, but dependent loop bounds require summation.',
      paragraphs: [
        '**Rectangular Loops**:\nWhen an outer loop runs $N$ times and an inner loop independently runs $M$ times, the inner loop body executes $N \\times M$ times ($O(N \\times M)$). If $M = N$, this is quadratic $O(N^2)$.',
        '**Triangular Loops**:\nWhen the inner loop boundary depends on the outer counter (`for (let j = i + 1; j < N; j++)`), the inner loop runs $N - 1, N - 2, \\dots, 1, 0$ times.\nThe total operations equal the sum of integers: $\\sum_{i=1}^{N-1} i = \\frac{N(N - 1)}{2} = \\frac{1}{2}N^2 - \\frac{1}{2}N$. In asymptotic analysis, we drop the constant $1/2$ and the lower-order term $N/2$, proving that triangular loops are strictly $O(N^2)$.',
      ],
      callout: {
        type: 'warning',
        title: 'The "Half of N Squared" Fallacy',
        content:
          'Do not write $O(N^2 / 2)$. Big-O notation suppresses all constant multipliers. $\\frac{1}{2} N^2$ is classified as $O(N^2)$.',
      },
    },
    {
      id: 'sec-auxiliary-space',
      title: 'Auxiliary Space vs. Total Space',
      lead: 'Space complexity measures the additional memory allocated during execution, excluding the input.',
      paragraphs: [
        'A loop that mutates an array in place using only a few scalar index variables (`let i = 0, sum = 0`) uses $O(1)$ auxiliary memory regardless of how large $N$ is.',
        'However, if a loop creates new array elements on each iteration (`result.push(arr[i] * 2)`), it consumes $O(N)$ auxiliary memory because memory scales linearly with input size.',
      ],
    },
  ],

  workedExample: {
    id: 'wex-cm056-l02',
    title: 'Worked Example: Analyzing a Nested Deduplication Loop',
    context: 'Analyzing algorithmic loops for scalable systems.',
    scenario:
      'A developer writes a function to find duplicate numbers in an array by comparing every element with every other subsequent element.',
    steps: [
      {
        stepNumber: 1,
        title: 'Identify outer and inner loop bounds',
        action: 'Inspect loop conditions.',
        explanation: 'Outer loop runs from $i = 0$ to $N - 1$ ($N$ iterations). Inner loop runs from $j = i + 1$ to $N - 1$.',
        codeOrStructure: `for (let i = 0; i < n; i++) {\n  for (let j = i + 1; j < n; j++) {\n    if (arr[i] === arr[j]) return true;\n  }\n}`,
        expectedOutcome: 'Triangular dependency recognized.',
      },
      {
        stepNumber: 2,
        title: 'Set up arithmetic summation',
        action: 'Sum inner loop executions across all outer iterations.',
        explanation: 'When $i = 0$, inner runs $N - 1$ times. When $i = N - 1$, inner runs $0$ times.',
        codeOrStructure: `Total steps = (n - 1) + (n - 2) + ... + 1 + 0 = n(n - 1) / 2`,
        expectedOutcome: 'Exact formula derived: 0.5 n^2 - 0.5 n.',
      },
      {
        stepNumber: 3,
        title: 'Apply asymptotic reduction',
        action: 'Suppress constant factor 0.5 and lower term 0.5 n.',
        explanation: 'As $N \\to \\infty$, the $N^2$ term completely dominates the computation cost.',
        codeOrStructure: `Time Complexity: O(N^2)\nAuxiliary Space Complexity: O(1) (only scalar loop pointers i, j)`,
        expectedOutcome: 'Quadratic time $O(N^2)$ and constant space $O(1)$ verified.',
      },
    ],
    takeaway:
      'Even though the inner loop runs only half as many times as a rectangular grid, its asymptotic time complexity remains quadratic $O(N^2)$.',
  },

  misconceptions: [
    {
      id: 'misc-cm056-l02-1',
      misconception: 'A loop incrementing by 2 (i += 2) is O(N/2), which is faster than O(N).',
      reality:
        'Big-O notation discards constant multipliers: $O(N/2) = O(0.5 \\cdot N) = O(N)$. While it takes fewer CPU cycles, its rate of growth is strictly linear.',
      whyItMatters:
        'Confusing constant factors with asymptotic complexity causes candidates to fail technical interviews.',
    },
    {
      id: 'misc-cm056-l02-2',
      misconception: 'Any function that receives an array of length N takes O(N) auxiliary space.',
      reality:
        'Auxiliary space measures only newly allocated memory. Reading an array in place without creating new collections uses $O(1)$ auxiliary space.',
      whyItMatters:
        'Distinguishing input space from auxiliary space is essential for evaluating in-place sorting and scanning algorithms.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm056-l02',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Multiplicative Loop Counting',
    prompt:
      'How many times does the loop body execute for `for (let i = 1; i < 32; i *= 2)`?',
    options: [
      {
        id: 'opt-a',
        text: '31 times',
        isCorrect: false,
        explanation: 'Incorrect. The counter doubles on each step rather than incrementing by 1.',
      },
      {
        id: 'opt-b',
        text: '5 times',
        isCorrect: true,
        explanation:
          'Correct! The counter i takes values 1, 2, 4, 8, 16. When i reaches 32, 32 < 32 is false and the loop terminates. That is exactly 5 iterations ($2^0, 2^1, 2^2, 2^3, 2^4$).',
      },
      {
        id: 'opt-c',
        text: '6 times',
        isCorrect: false,
        explanation: 'Incorrect. If the condition were <= 32 it would be 6, but with < 32 it stops at 16.',
      },
      {
        id: 'opt-d',
        text: '4 times',
        isCorrect: false,
        explanation: 'Incorrect. 1, 2, 4, 8, 16 consists of 5 values.',
      },
    ],
    hint: 'List the powers of 2 starting at 1 that are strictly less than 32.',
    evidenceNote:
      'Verifies the learner understands logarithmic progression in geometric loops.',
    version: '1.0.0',
    answerKeyRevision: 'cm056-l02-chk-v1',
  },

  independentPractice: {
    id: 'prac-cm056-l02',
    title: 'Independent Practice: Analyzing Nested Matrix Processing',
    scenario:
      'Consider the following algorithm processing an $N \\times N$ grid:\n\n```typescript\nfunction processMatrix(matrix: number[][]): number[] {\n  const n = matrix.length;\n  const result: number[] = [];\n  for (let i = 0; i < n; i++) {\n    for (let j = 0; j < n; j++) {\n      result.push(matrix[i][j] * 2);\n    }\n  }\n  return result;\n}\n```',
    prompt:
      'What are the exact time complexity and auxiliary space complexity of `processMatrix`?',
    options: [
      {
        id: 'opt-prac-a',
        text: 'Time: O(N^2), Auxiliary Space: O(N^2)',
        isCorrect: true,
        explanation:
          'Correct! The nested loops execute $N \\times N = N^2$ times, giving $O(N^2)$ time. The `result` array stores $N^2$ numbers allocated during execution, consuming $O(N^2)$ auxiliary memory.',
      },
      {
        id: 'opt-prac-b',
        text: 'Time: O(N^2), Auxiliary Space: O(1)',
        isCorrect: false,
        explanation:
          'Incorrect. The function allocates a new array storing $N^2$ elements, so auxiliary space is not $O(1)$.',
      },
      {
        id: 'opt-prac-c',
        text: 'Time: O(N), Auxiliary Space: O(N)',
        isCorrect: false,
        explanation:
          'Incorrect. The outer loop runs N times and inner runs N times, totaling $N^2$ operations.',
      },
      {
        id: 'opt-prac-d',
        text: 'Time: O(N log N), Auxiliary Space: O(N^2)',
        isCorrect: false,
        explanation:
          'Incorrect. Neither loop has logarithmic step progression.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Correctly calculates total inner loop iterations for an $N \\times N$ rectangular structure ($N^2$).',
        'Distinguishes scalar loop variables from newly allocated auxiliary output arrays.',
        'Expresses both dimensions in standard Big-O notation.',
      ],
      evidenceMethod: 'loop_complexity_estimation',
      targetDepth: 'Applied complexity estimation for nested iterations and dynamic memory allocation',
    },
    evidenceNote:
      'Assesses independent calculation of time and space complexity in nested iteration scenarios.',
    version: '1.0.0',
    rubricRevision: 'cm056-l02-prac-v1',
  },

  recap: {
    summaryPoints: [
      'A loop stepping by a constant $k$ executes $N/k$ times, which scales linearly as $O(N)$.',
      'A loop multiplying or dividing its counter by a constant $k$ executes in $O(\\log N)$ time.',
      'Triangular nested loops execute $N(N-1)/2$ operations, yielding quadratic $O(N^2)$ time complexity.',
      'Auxiliary space accounts only for additional memory allocated by the algorithm during execution.',
    ],
    deliberatePracticePrompt:
      'Write a function that counts how many operations occur in a triangular loop for $N = 100$, and verify that the count matches $100 \\times 99 / 2 = 4,950$.',
    nextSuggestedOutcome: {
      id: 'CM-056-L03',
      title: 'Relate input growth to asymptotic notation',
      status: 'published',
    },
  },
}
