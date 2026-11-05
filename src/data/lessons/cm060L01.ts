import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM060_L01: LessonDefinition = {
  metadata: {
    id: 'CM-060-L01',
    moduleId: 'CM-060',
    moduleTitle: 'Recursion',
    competencyId: 'DSA-06',
    competencyTitle: 'Trace recursive calls and base cases',
    title: 'Tracing Recursive Calls: Base Cases, State Transitions, and Call Tree Visualization',
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-058-L03',
        title: 'Binary Search Variants: Lower Bound, Upper Bound, and Eliminating Off-by-One Errors',
        status: 'satisfied',
        detail: 'Logarithmic search and divide-and-conquer reasoning.',
      },
      {
        id: 'CM-020-L01',
        title: 'Function Signatures and Pure Functions',
        status: 'satisfied',
        detail: 'Functions, parameters, and return values.',
      },
    ],
    learningObjectives: [
      'Deconstruct recursive functions into their mandatory base cases and inductive recursive steps.',
      'Trace recursive execution through parent-to-child state transitions and call trees.',
      'Differentiate between linear recursive traces and branching tree executions.',
      'Audit termination invariants to guarantee recursive convergence and prevent infinite descent.',
    ],
    status: 'PUBLISHED',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm060l01-v1',
    qaStatus: 'published',
    lastReviewed: '2026-11-04',
    author: 'PlacementOS Curriculum Engine',
    license: 'CC-BY-4.0',
    references: [
      {
        title: 'Introduction to Algorithms (CLRS) - Chapter 4: Divide-and-Conquer and Recurrences',
        note: 'Comprehensive formal analysis of recursive decomposition.',
      },
      {
        title: 'Structure and Interpretation of Computer Programs (SICP) - Section 1.2: Procedures and Processes',
        note: 'Foundational concepts of linear vs tree recursive processes.',
      },
    ],
  },

  epigraph: {
    quote: 'To understand recursion, one must first understand recursion... but more importantly, one must understand when to stop.',
    citation: 'Classic Computer Science Proverb',
  },

  why: {
    context:
      'Many fundamental data structures (trees, graphs, JSON payloads) and algorithms (divide-and-conquer, backtracking, dynamic programming) are inherently recursive. Without a disciplined method to trace execution, recursion feels mysterious and error-prone.',
    importance:
      'Tracing recursive functions systematically by visualizing call trees and auditing base cases separates engineers who write dependable tree and divide-and-conquer code from those who trigger stack overflows and hard-to-reproduce bugs in production.',
    successCriteria: [
      'Draw or trace the complete evaluation tree for any single-parameter or branching recursive function.',
      'Verify that every recursive invocation strictly moves arguments closer to a terminating base condition.',
      'Calculate the exact number of invocations and maximum recursion depth for a given input.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Understanding function call mechanics, argument passing, and return values.',
      'Familiarity with conditional branching (if/else statements).',
    ],
    reassurance:
      'Recursion does not require supernatural visualization. It is simply a function that solves a small slice of a task and passes the remaining strictly smaller slice to a child invocation of itself.',
  },

  sections: [
    {
      id: 'section-anatomy',
      title: 'The Anatomy of a Recursive Function',
      lead: 'Every valid recursive routine is composed of two irreducible pillars: the Base Case and the Recursive Step.',
      paragraphs: [
        'A recursive function is a function whose definition invokes itself. However, self-invocation without a halting contract results in infinite loops and fatal stack exhaustion. Therefore, every recursive solution must be structured around two distinct operational phases.',
        '1. The Base Case (Stopping Condition): One or more explicit guards that handle the simplest, irreducible inputs directly without initiating any further recursive calls. For example, computing the factorial of 0 or 1 returns 1 immediately.',
        '2. The Recursive Step (Inductive Transition): The logic that breaks the current problem down into one or more strictly smaller instances of the exact same problem, invokes itself on those smaller inputs, and combines their return values to produce the solution.',
      ],
      keyTerms: [
        {
          term: 'Base Case',
          definition: 'The terminating condition in a recursive algorithm that returns a concrete result without making any further self-invocations.',
        },
        {
          term: 'Inductive Step',
          definition: 'The portion of a recursive algorithm that reduces the problem size by at least one unit and invokes the function recursively.',
        },
        {
          term: 'Infinite Recursion',
          definition: 'A defect where recursive calls fail to reach a base case, causing continuous allocation of stack frames until memory exhaustion.',
        },
      ],
      callout: {
        type: 'warning',
        title: 'The Invariant of Strict Reduction',
        content:
          'If a recursive invocation does not strictly reduce the state toward the base case under all branches, the function will loop forever or crash. For example, calling f(n) -> f(n) or f(n) -> f(n + 1) when the base case is n <= 0 will never terminate for positive n.',
      },
    },
    {
      id: 'section-linear-trace',
      title: 'Tracing Linear Recursion: Call Stacks and Return Unwinding',
      lead: 'Linear recursion produces a chain of calls with depth N, where each frame awaits the return of its child.',
      paragraphs: [
        'Consider computing the sum of digits of a non-negative integer N. For instance, sumDigits(345) = 5 + sumDigits(34) = 5 + 4 + sumDigits(3) = 5 + 4 + 3 = 12.',
        'Execution unfolds in two distinct chronological phases: Winding (Pushing frames onto the call stack while descending toward the base case) and Unwinding (Resolving return values and popping frames in reverse order as child results bubble back up to parents).',
      ],
      codeBlocks: [
        {
          language: 'typescript',
          caption: 'sumDigits recursive implementation and call order',
          code: `function sumDigits(n: number): number {
  // Base case: a single-digit integer sums to itself
  if (n < 10) {
    return n;
  }
  // Recursive step: extract last digit, recurse on remaining prefix
  const lastDigit = n % 10;
  const remaining = Math.floor(n / 10);
  return lastDigit + sumDigits(remaining);
}

// Trace for sumDigits(345):
// 1. sumDigits(345) -> 5 + sumDigits(34)   [Winding: Frame 1 pauses]
// 2.   sumDigits(34) -> 4 + sumDigits(3)   [Winding: Frame 2 pauses]
// 3.     sumDigits(3) -> returns 3         [Base case reached: Frame 3 returns]
// 4.   sumDigits(34) <- 4 + 3 = 7          [Unwinding: Frame 2 completes]
// 5. sumDigits(345) <- 5 + 7 = 12          [Unwinding: Frame 1 completes]`,
          expectedOutput: '12',
        },
      ],
      tables: [
        {
          id: 'table-winding-unwinding',
          caption: 'Execution Phases of sumDigits(345)',
          headers: ['Phase', 'Active Call', 'Local Variables', 'Action / Return Value'],
          rows: [
            ['Winding', 'sumDigits(345)', 'lastDigit = 5, remaining = 34', 'Suspends execution, calls sumDigits(34)'],
            ['Winding', 'sumDigits(34)', 'lastDigit = 4, remaining = 3', 'Suspends execution, calls sumDigits(3)'],
            ['Base Case', 'sumDigits(3)', 'n = 3 (< 10)', 'Returns 3 immediately'],
            ['Unwinding', 'sumDigits(34)', 'lastDigit = 4, child returned 3', 'Computes 4 + 3 = 7, returns 7'],
            ['Unwinding', 'sumDigits(345)', 'lastDigit = 5, child returned 7', 'Computes 5 + 7 = 12, returns 12'],
          ],
        },
      ],
    },
    {
      id: 'section-tree-recursion',
      title: 'Branching Recursion and Call Trees',
      lead: 'When a function invokes itself two or more times in a single frame, execution branches into a call tree.',
      paragraphs: [
        'In linear recursion, each step spawns at most one child call. But in divide-and-conquer or combinatorial problems, a single call spawns multiple children. A classic example is the naive Fibonacci sequence: F(N) = F(N-1) + F(N-2).',
        'Visualizing a call tree requires drawing each invocation as a node. The left child executes first down to its base case; once the left subtree fully unwinds, the right subtree executes. Notice that naive Fibonacci calculates identical states repeatedly, demonstrating why recursion trees reveal both algorithm structure and inefficiency.',
      ],
    },
  ],

  diagram: {
    id: 'fib-tree-diagram',
    title: 'Binary Call Tree for fib(4)',
    caption: 'Depth-first traversal order of recursive tree evaluation',
    asciiArt: `
                fib(4)
               /      \\
          fib(3)        fib(2)
          /    \\        /    \\
      fib(2)  fib(1)  fib(1) fib(0)
      /    \\
   fib(1) fib(0)
`,
  },

  technicalNotes: [
    {
      id: 'tn-recursion-1',
      number: '1.1',
      title: 'Call Stack Memory Overhead',
      content:
        'Every recursive invocation consumes a stack frame storing return addresses, argument values, and local registers. A recursive depth of $D$ incurs $O(D)$ auxiliary memory regardless of whether heap allocations occur.',
    },
    {
      id: 'tn-recursion-2',
      number: '1.2',
      title: 'The Leap of Faith Mental Model',
      content:
        'When authoring recursive steps, assume child calls $f(\\text{smaller})$ already compute the strictly correct result. Verify only that combining the child result with the current element correctly satisfies the overarching postcondition.',
    },
  ],

  workedExample: {
    id: 'worked-example-recursion-trace',
    title: 'Worked Example: Tracing a Recursive Binary Array Sum',
    context: 'Computing the sum of elements in an array slice using divide-and-conquer recursion.',
    scenario:
      'We have an array [2, 5, 8, 3] and evaluate recursiveSliceSum(arr, 0, 3) where base case is left === right.',
    steps: [
      {
        stepNumber: 1,
        title: 'Identify Base and Split Logic',
        action: 'Inspect function contract',
        explanation:
          'If left === right, return arr[left]. Otherwise, compute mid = Math.floor((left + right) / 2) and return recursiveSliceSum(arr, left, mid) + recursiveSliceSum(arr, mid + 1, right).',
        codeOrStructure: 'function sliceSum(arr, l, r) { if (l === r) return arr[l]; const m = Math.floor((l+r)/2); return sliceSum(arr, l, m) + sliceSum(arr, m+1, r); }',
        expectedOutcome: 'Base case returns element; recursive step divides interval evenly.',
      },
      {
        stepNumber: 2,
        title: 'Trace Root Node [0..3]',
        action: 'Calculate mid and spawn left child',
        explanation: 'l=0, r=3 -> mid = 1. Left child is sliceSum(arr, 0, 1). Right child is sliceSum(arr, 2, 3). Stack descends left.',
        expectedOutcome: 'Left branch sliceSum(arr, 0, 1) begins evaluation.',
      },
      {
        stepNumber: 3,
        title: 'Evaluate Left Branch [0..1]',
        action: 'Calculate mid and split into leaves [0..0] and [1..1]',
        explanation:
          'l=0, r=1 -> mid = 0. sliceSum(arr, 0, 0) returns arr[0] = 2. Then sliceSum(arr, 1, 1) returns arr[1] = 5. Left child returns 2 + 5 = 7.',
        expectedOutcome: 'sliceSum(arr, 0, 1) returns 7.',
      },
      {
        stepNumber: 4,
        title: 'Evaluate Right Branch [2..3]',
        action: 'Calculate mid and split into leaves [2..2] and [3..3]',
        explanation:
          'l=2, r=3 -> mid = 2. sliceSum(arr, 2, 2) returns arr[2] = 8. sliceSum(arr, 3, 3) returns arr[3] = 3. Right child returns 8 + 3 = 11.',
        expectedOutcome: 'sliceSum(arr, 2, 3) returns 11.',
      },
      {
        stepNumber: 5,
        title: 'Combine Subproblem Results at Root',
        action: 'Compute final sum',
        explanation: 'Root combines left return (7) + right return (11) = 18.',
        expectedOutcome: 'Total sum 18 returned to caller.',
      },
    ],
    takeaway:
      'Divide-and-conquer recursion halves problem size at each step, forming a balanced binary tree of depth $\\log_2 N$ with $2N - 1$ total invocations.',
  },

  misconceptions: [
    {
      id: 'misc-magic-backwards',
      misconception: 'Recursion works backwards by magically knowing the base case before running.',
      reality:
        'Recursion executes strictly forwards. Arguments are reduced step-by-step down to the base case, and values only flow backwards during the return unwinding phase.',
      whyItMatters:
        'Believing recursion works backwards leads developers to write base cases that check future states instead of validating current arguments.',
    },
    {
      id: 'misc-depth-vs-calls',
      misconception: 'The maximum recursion depth is always equal to the total number of function calls.',
      reality:
        'Total calls can be exponential ($2^N$), while maximum depth on the stack at any single instant is only $O(N)$ because frames are popped as soon as subtrees complete.',
      whyItMatters:
        'Failing to distinguish stack depth from total work causes incorrect memory complexity estimations during technical interviews.',
    },
  ],

  guidedCheck: {
    id: 'gc-cm060-01',
    type: 'multiple-choice',
    title: 'Checking Recursive Termination',
    prompt: 'Consider the following recursive function:\n\nfunction countdown(n: number): void {\n  if (n === 0) return;\n  console.log(n);\n  countdown(n - 2);\n}\n\nWhat happens when calling countdown(5)?',
    options: [
      {
        id: 'opt-1',
        text: 'It logs 5, 3, 1 and then enters infinite recursion / stack overflow because n skips 0 to -1, -3, ...',
        isCorrect: true,
        explanation:
          'Correct. Starting at 5, n decreases by 2: 5 -> 3 -> 1 -> -1 -> -3. Because the guard strictly checks n === 0 instead of n <= 0, the base case is bypassed, causing infinite recursion.',
      },
      {
        id: 'opt-2',
        text: 'It logs 5, 3, 1 and cleanly terminates because odd numbers halt at 1.',
        isCorrect: false,
        explanation: 'The base condition is n === 0. For n = 1, 1 === 0 is false, so it calls countdown(-1).',
      },
      {
        id: 'opt-3',
        text: 'It immediately throws a TypeError on compile.',
        isCorrect: false,
        explanation: 'The TypeScript syntax is completely valid; the bug is a runtime termination flaw.',
      },
      {
        id: 'opt-4',
        text: 'It logs 5, 4, 3, 2, 1, 0.',
        isCorrect: false,
        explanation: 'The step subtracts 2, not 1.',
      },
    ],
    evidenceNote: 'Candidate identifies exact condition under which recursive guards miss the base value and cause infinite recursion.',
  },

  independentPractice: {
    id: 'ip-cm060-01',
    title: 'Independent Practice: Tree Call Count and Max Depth Audit',
    scenario:
      'A candidate implements a recursive tree function: \nfunction f(n: number): number {\n  if (n <= 1) return 1;\n  return f(n - 1) + f(n - 1);\n}\nHow many total calls to f are made when evaluating f(3), and what is the maximum call stack depth?',
    prompt: 'Determine the exact total call count and maximum stack depth for f(3).',
    options: [
      {
        id: 'opt-ip-1',
        text: '7 total calls, maximum stack depth of 3 (excluding global frame)',
        isCorrect: true,
        explanation:
          'f(3) calls f(2) twice. Each f(2) calls f(1) twice. Call tree: 1 call at level 3, 2 calls at level 2, 4 calls at level 1. Total = 1 + 2 + 4 = 7 calls. Maximum depth is the longest path from root to leaf: f(3) -> f(2) -> f(1), which is 3 frames.',
      },
      {
        id: 'opt-ip-2',
        text: '3 total calls, maximum stack depth of 3',
        isCorrect: false,
        explanation: '3 is only the depth, not the total number of branching invocations.',
      },
      {
        id: 'opt-ip-3',
        text: '8 total calls, maximum stack depth of 4',
        isCorrect: false,
        explanation: 'A complete binary tree of depth 3 has $2^3 - 1 = 7$ nodes, not 8.',
      },
      {
        id: 'opt-ip-4',
        text: '15 total calls, maximum stack depth of 2',
        isCorrect: false,
        explanation: 'Incorrect tree calculation.',
      },
    ],
    rubric: {
      targetDepth: 'Recursive Tree Analysis and Depth Metrics',
      observableCriteria: [
        'Recognizes binary branching structure: $2^{3-1} = 4$ leaves and 3 internal nodes',
        'Calculates total invocations as $1 + 2 + 4 = 7$',
        'Calculates maximum simultaneous stack depth as 3 frames along the descent path',
      ],
      evidenceMethod: 'call_tree_node_count_and_depth',
    },
    evidenceNote: 'Candidate derives call tree total invocations and stack frame limits accurately.',
  },

  recap: {
    summaryPoints: [
      'Every recursive function requires an explicit base case and an inductive reduction step.',
      'Linear recursion consumes $O(N)$ stack frames during winding and resolves values during unwinding.',
      'Tree recursion produces exponential calls if overlapping subproblems are recomputed, but its memory footprint is bounded by the tree maximum depth.',
    ],
    deliberatePracticePrompt:
      'Draw the call tree for a binary search function on an 8-element array and count the maximum number of recursive stack frames active at any one time.',
    nextSuggestedOutcome: {
      id: 'CM-060-L02',
      title: 'Explain recursion stack frames, activation records, and termination invariants',
      status: 'Published Lesson',
    },
  },
}
