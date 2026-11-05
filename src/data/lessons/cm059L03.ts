import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM059_L03: LessonDefinition = {
  metadata: {
    id: 'CM-059-L03',
    moduleId: 'CM-059',
    moduleTitle: 'Two pointers and windows',
    competencyId: 'DSA-05',
    competencyTitle: 'Apply two-pointer, sliding-window and prefix-sum sequence algorithms',
    title: 'Prefix Sums: Range Sum Queries, Difference Arrays, and Mathematical Correctness',
    family: 'DSA',
    level: 'Intermediate',
    estimatedMinutes: 25,
    estimatedMinutesLabel: '20–25 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-059-L02',
        title: 'The Sliding Window Technique: Fixed-Length and Variable-Length Dynamic Windows',
        status: 'satisfied',
      },
    ],
    learningObjectives: [
      'Define a 1-indexed prefix sum array and prove mathematically why $\\text{sum}(L, R) = P[R+1] - P[L]$.',
      'Answer arbitrary range sum queries in $O(1)$ time following $O(N)$ one-time preprocessing.',
      'Combine prefix sums with hash tables to solve "Subarray Sum Equals K" in $O(N)$ time on arrays containing negative integers.',
      'Apply difference arrays to execute range updates $(L, R, +V)$ in $O(1)$ time.',
    ],
    status: 'PUBLISHED',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm059l03-v1',
    qaStatus: 'published',
    lastReviewed: '2026-11-04',
    author: 'PlacementOS Curriculum Architecture Team',
    license: 'CC-BY-4.0',
    references: [
      {
        title: 'Competitive Programmer\'s Handbook (Antti Laaksonen) — Chapter 9: Range Queries',
        note: 'Covers 1D and 2D prefix sums, difference arrays, and coordinate compression.',
      },
      {
        title: 'Algorithms (Dasgupta, Papadimitriou, Vazirani) — Precomputing Partial Sums',
        note: 'Mathematical proof of prefix-sum telescoping properties.',
      },
    ],
  },

  why: {
    context:
      'In many algorithmic tasks, an application must answer millions of questions about contiguous slices of data (e.g. "What was total revenue between day 42 and day 89?"). Scanning the slice linearly takes $O(K)$ per query, resulting in $O(Q \\times N)$ overall.',
    importance:
      'Prefix sums represent the ultimate algorithmic trade-off: spend $O(N)$ time building a precomputed array once, and answer EVERY subsequent range query in instantaneous $O(1)$ constant time. Crucially, prefix sums combined with hash maps solve subarray problems where sliding windows fail due to negative numbers.',
    successCriteria: [
      'Construct a 1-indexed prefix sum array of size $N+1$ with leading 0.',
      'Query any 0-indexed range $[L, R]$ in $O(1)$ using the formula $P[R+1] - P[L]$.',
      'Solve the Subarray Sum Equals K problem on negative arrays using a prefix frequency map.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Understanding of accumulator loops (from CM-021-L02).',
      'Hash map lookups and frequency counting (from CM-057-L02).',
    ],
    reassurance:
      'Think of a prefix sum like the odometer in a car: to find the distance driven on trip 3 (from mile 50 to mile 80), you don\'t re-measure the road; you simply subtract odometer readings: $80 - 50 = 30$ miles.',
  },

  sections: [
    {
      id: 'sec-prefix-sum-definition',
      title: '1. Defining the 1-Indexed Prefix Sum Array',
      paragraphs: [
        'Given an array $A$ of $N$ numbers, its prefix sum array $P$ is an array of size $N+1$ where each entry $P[i]$ stores the cumulative sum of the first $i$ elements of $A$:',
        '• $P[0] = 0$ (the sum of zero elements).',
        '• $P[1] = A[0]$.',
        '• $P[2] = A[0] + A[1]$.',
        '• $P[i] = P[i-1] + A[i-1]$ for all $i \\ge 1$.',
        'By including the dummy zero at $P[0]$, we eliminate clumsy boundary checks (`if L == 0`) when querying ranges that start at the beginning of the array.',
      ],
      keyTerms: [
        {
          term: 'Prefix Sum Array',
          definition:
            'An auxiliary array $P$ where $P[i]$ represents the sum of all elements from index 0 up to index $i-1$.',
        },
        {
          term: 'Range Sum Query',
          definition:
            'A request to compute the sum of elements $A[L] + A[L+1] + ... + A[R]$ in a given interval $[L, R]$.',
        },
      ],
      callout: {
        type: 'note',
        title: 'The Mathematical Telescoping Invariant',
        content:
          '$$\\text{sum}(L, R) = \\sum_{i=L}^{R} A[i] = \\left( \\sum_{i=0}^{R} A[i] \\right) - \\left( \\sum_{i=0}^{L-1} A[i] \\right) = P[R+1] - P[L]$$\nThe earlier prefix terms cancel out completely (telescoping), leaving the exact range sum in a single subtraction!',
      },
    },
    {
      id: 'sec-range-sum-implementation',
      title: '2. Range Sum Queries in O(1) Time',
      paragraphs: [
        'Building the prefix sum array takes $O(N)$ time and $O(N)$ extra space. Once built, ANY range sum query $[L, R]$ takes $O(1)$ constant time:',
      ],
      codeBlocks: [
        {
          language: 'python',
          caption: 'Prefix Sum Class with O(1) Range Queries',
          code: `class PrefixSum:
    def __init__(self, arr: list[int]):
        # Size N+1 with P[0] = 0
        self.P = [0] * (len(arr) + 1)
        for i in range(len(arr)):
            self.P[i + 1] = self.P[i] + arr[i]

    def query(self, L: int, R: int) -> int:
        """Returns sum of arr[L...R] inclusive in O(1) time."""
        return self.P[R + 1] - self.P[L]

# Example execution:
# arr:     [3,  1,  4,  1,  5,  9]
# indices:  0   1   2   3   4   5
# P:    [0, 3,  4,  8,  9, 14, 23]

ps = PrefixSum([3, 1, 4, 1, 5, 9])
# Query range [1, 3] -> 1 + 4 + 1 = 6
print("Query [1, 3]:", ps.query(1, 3))  # P[4] - P[1] = 9 - 3 = 6!
# Query range [0, 4] -> 3 + 1 + 4 + 1 + 5 = 14
print("Query [0, 4]:", ps.query(0, 4))  # P[5] - P[0] = 14 - 0 = 14!`,
        },
      ],
    },
    {
      id: 'sec-subarray-sum-equals-k',
      title: '3. Prefix Sums + Hash Maps: Handling Negative Numbers',
      paragraphs: [
        'Recall from CM-059-L02 that sliding window algorithms FAIL when arrays contain negative numbers because the sum does not increase monotonically. How can we count all contiguous subarrays whose sum equals $K$ in $O(N)$ time on arrays with negative numbers?',
        'We use the prefix identity: a subarray from $L$ to $R$ sums to $K$ if and only if:',
        '$$P[R+1] - P[L] = K \\iff P[L] = P[R+1] - K$$',
        'As we traverse the array computing the running prefix sum `current_sum`, we check a Hash Map to see how many times `current_sum - K` has appeared previously! Each prior occurrence marks a valid start index $L$.',
      ],
      codeBlocks: [
        {
          language: 'python',
          caption: 'Subarray Sum Equals K (Handles Negative Numbers) in O(N)',
          code: `def subarray_sum_equals_k(nums: list[int], k: int) -> int:
    prefix_counts = {0: 1}  # Base case: P[0] = 0 seen once
    current_sum = 0
    count = 0

    for num in nums:
        current_sum += num
        needed = current_sum - k

        # If (current_sum - k) was seen before, each instance forms a valid subarray!
        if needed in prefix_counts:
            count += prefix_counts[needed]

        # Record current prefix sum in hash table
        prefix_counts[current_sum] = prefix_counts.get(current_sum, 0) + 1

    return count

# Example with negative numbers:
# nums = [1, -1, 1, 1, 1, -1], k = 2
print("Total subarrays with sum 2:", subarray_sum_equals_k([1, -1, 1, 1, 1, -1], 2))`,
        },
      ],
    },
  ],

  technicalNotes: [
    {
      id: 'tn-difference-array',
      number: '1.1',
      title: 'The Dual of Prefix Sums: Difference Arrays',
      content:
        'A Difference Array $D[i] = A[i] - A[i-1]$ allows applying range updates "Add $V$ to all elements in $[L, R]$" in $O(1)$ time by doing $D[L] += V$ and $D[R+1] -= V$. Reconstructing the final array takes a single prefix sum pass!',
    },
  ],

  diagram: {
    id: 'diag-prefix-odometer',
    title: 'Range Query Visualization via Telescoping Subtraction',
    caption: 'Querying [L=2, R=4]: P[5] includes items 0..4; P[2] includes items 0..1. Subtracting yields items 2..4.',
    type: 'ascii-flow',
    asciiArt: `
Array A:        [ A0 | A1 | A2 | A3 | A4 | A5 ]
                          ▲          ▲
                          └── [L, R] ┘
P[5]  (0..4):   [ A0 + A1 + A2 + A3 + A4 ]
P[2]  (0..1): - [ A0 + A1 ]
               ──────────────────────────
Difference:               [ A2 + A3 + A4 ]  = Exact sum of range [2, 4] in O(1)!
`,
  },

  workedExample: {
    id: 'we-compute-prefix-math',
    title: 'Range Sum Query Calculation',
    context: 'Array `A = [5, 2, 8, 4, 1]`. Query range `[1, 3]` (elements 2, 8, 4).',
    scenario: 'Calculate expected sum and verify using the prefix array formula.',
    steps: [
      {
        stepNumber: 1,
        title: 'Compute Direct Sum',
        action: 'Sum elements $A[1] + A[2] + A[3]$.',
        codeOrStructure: `2 + 8 + 4 = 14`,
        explanation: 'Direct addition produces 14.',
        expectedOutcome: 'Direct sum = 14.',
      },
      {
        stepNumber: 2,
        title: 'Build Prefix Array P',
        action: 'Generate cumulative sums with leading 0.',
        codeOrStructure: `P = [0, 5, 7, 15, 19, 20]`,
        explanation: 'P[0]=0, P[1]=5, P[2]=7, P[3]=15, P[4]=19, P[5]=20.',
        expectedOutcome: 'Prefix array constructed.',
      },
      {
        stepNumber: 3,
        title: 'Apply Formula P[R+1] - P[L]',
        action: 'With L=1 and R=3: calculate P[4] - P[1].',
        codeOrStructure: `P[4] - P[1] = 19 - 5 = 14!`,
        explanation: 'Single subtraction produces identical answer in O(1) time.',
        expectedOutcome: 'Result matches direct sum: 14.',
      },
    ],
    takeaway: 'Prefix sum formulas eliminate loop overhead during frequent range queries.',
  },

  misconceptions: [
    {
      id: 'misc-prefix-zero-index',
      misconception: 'The prefix sum array should be the same size N as the input array.',
      reality:
        'If $P$ is size $N$ (where $P[i]$ is the sum up to $i$), querying a range starting at $L=0$ requires special handling because $L-1$ is $-1$. Using size $N+1$ with $P[0]=0$ makes the formula `P[R+1] - P[L]` work unconditionally for all $L \\ge 0$.',
      whyItMatters:
        'Size $N+1$ eliminates index-out-of-bounds errors on left-aligned range queries.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm059-l03',
    type: 'multiple-choice',
    title: 'Guided Check: Range Query Formula',
    prompt:
      'Given an array `arr = [10, 20, 30, 40, 50]` and its 1-indexed prefix sum array `P = [0, 10, 30, 60, 100, 150]`. What is the sum of elements from index 2 to index 4 inclusive (`30 + 40 + 50`), using the prefix array?',
    options: [
      {
        id: 'opt-a',
        text: '`P[5] - P[2] = 150 - 30 = 120`',
        isCorrect: true,
        explanation:
          'Correct! Formula is `P[R+1] - P[L]`. Here $L=2, R=4$, so `P[4+1] - P[2] = P[5] - P[2] = 150 - 30 = 120`. Notice that `30 + 40 + 50 = 120`.',
      },
      {
        id: 'opt-b',
        text: '`P[4] - P[2] = 100 - 30 = 70`',
        isCorrect: false,
        explanation: '`P[4]` only sums up to index 3, omitting the element at index 4.',
      },
      {
        id: 'opt-c',
        text: '`P[4] - P[1] = 100 - 10 = 90`',
        isCorrect: false,
        explanation: 'Formula uses incorrect indices.',
      },
    ],
    evidenceNote: 'Verifies correct application of 1-indexed prefix sum range query formula.',
  },

  independentPractice: {
    id: 'prac-cm059-l03',
    title: 'Subarray Sum with Negative Values',
    scenario:
      'You are given an array `nums = [3, 4, -7, 1, 3, 3, 1, -4]` and need to find the number of contiguous subarrays that sum to $K = 7$.',
    prompt:
      'Why would a standard sliding window fail on this array, and how does the Prefix Sum + Hash Map approach guarantee correct counting?',
    options: [
      {
        id: 'opt-1',
        text: 'Sliding window fails because the negative elements (`-7`, `-4`) break monotonicity. Prefix Sum + Hash Map works because it evaluates the mathematical difference equation $P[R+1] - P[L] = K$ across all historical prefix sums regardless of sign.',
        isCorrect: true,
        explanation:
          'Correct! Negative numbers mean expanding a window can decrease the sum and contracting can increase it, breaking sliding window invariants. Prefix sum difference $P[R+1] - P[L] = K$ is an exact algebraic equality that holds over all integers.',
      },
      {
        id: 'opt-2',
        text: 'Sliding window works fine if you convert all negative numbers to positive.',
        isCorrect: false,
        explanation: 'Changing signs alters the mathematical problem and yields wrong answers.',
      },
      {
        id: 'opt-3',
        text: 'Prefix sums cannot be computed on arrays containing negative numbers.',
        isCorrect: false,
        explanation: 'Prefix sums support negative numbers completely; addition and subtraction work uniformly across all signed numbers.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Explains why negative integers break sliding window monotonicity.',
        'Demonstrates how prefix sum differences accurately detect matching subarrays regardless of sign.',
      ],
      evidenceMethod: 'Algorithm paradigm comparison and algebraic justification.',
      targetDepth: 'Advanced sequence algorithms, prefix sums, and mathematical correctness.',
    },
    evidenceNote: 'Candidate proves why prefix sums + hash table succeed on negative arrays.',
  },

  recap: {
    summaryPoints: [
      'Prefix sums precompute cumulative totals in $O(N)$ time to answer range sum queries in $O(1)$.',
      'The 1-indexed formula $\\text{sum}(L, R) = P[R+1] - P[L]$ avoids boundary edge cases.',
      'Prefix sums combined with hash maps solve "Subarray Sum = K" on arrays with negative numbers.',
      'Difference arrays perform $O(1)$ range updates by tracking deltas at endpoints.',
    ],
    deliberatePracticePrompt:
      'Implement a 2D Matrix Prefix Sum class supporting $O(1)$ submatrix sum queries: `sum_region(r1, c1, r2, c2)`.',
    nextSuggestedOutcome: {
      id: 'CM-060-L01',
      title: 'Trace recursive calls and base cases',
      status: 'Planned Lesson',
    },
  },
}
