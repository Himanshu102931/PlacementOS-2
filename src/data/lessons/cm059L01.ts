import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM059_L01: LessonDefinition = {
  metadata: {
    id: 'CM-059-L01',
    moduleId: 'CM-059',
    moduleTitle: 'Two pointers and windows',
    competencyId: 'DSA-05',
    competencyTitle: 'Apply two-pointer, sliding-window and prefix-sum sequence algorithms',
    title: 'Two-Pointer Search: Converging Pointers, Invariants, and Search Space Reduction',
    family: 'DSA',
    level: 'Intermediate',
    estimatedMinutes: 25,
    estimatedMinutesLabel: '20–25 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-058-L03',
        title: 'Binary Search Variants: Lower Bound, Upper Bound, and Eliminating Off-by-One Errors',
        status: 'satisfied',
      },
    ],
    learningObjectives: [
      'Apply the two-pointer converging technique to reduce an $O(N^2)$ search space down to $O(N)$ linear time.',
      'Prove the pointer movement invariant: explain why discarding an element never eliminates a valid solution.',
      'Implement the canonical Two Sum problem on sorted sequences with duplicate handling.',
      'Recognize problems solvable via two pointers (palindromes, container with most water, Dutch national flag).',
    ],
    status: 'PUBLISHED',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm059l01-v1',
    qaStatus: 'published',
    lastReviewed: '2026-11-04',
    author: 'PlacementOS Curriculum Architecture Team',
    license: 'CC-BY-4.0',
    references: [
      {
        title: 'Elements of Programming Interviews (Azad, Lee, Prakash) — Arrays and Two Pointers',
        note: 'Canonical exposition of converging pointer invariants and search space pruning.',
      },
      {
        title: 'Algorithms (Sedgewick & Wayne) — Searching and Sorting Applications',
        note: 'Covers two-pointer partitioning and linear-time multi-element matching.',
      },
    ],
  },

  why: {
    context:
      'Many pair-matching or search problems have an intuitive brute-force solution: compare every element with every other element using nested loops ($O(N^2)$ time). On an array of 100,000 items, nested loops require 10 billion operations and freeze the CPU.',
    importance:
      'The Two-Pointer pattern is one of the most frequently tested algorithm techniques in technical interviews. By leveraging the sorted property of data, two pointers can discard an entire row or column of candidate pairs in a single step, slashing execution time from quadratic to linear $O(N)$ with zero extra memory ($O(1)$ space).',
    successCriteria: [
      'Trace pointer convergence on a sorted array without missing target pairs.',
      'Mathematically prove why moving `left` or `right` preserves the search invariant.',
      'Solve the 2-Sum problem on sorted arrays in $O(N)$ time and $O(1)$ space.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Understanding of array indexing and bounded iteration (from CM-021-L02).',
      'Big-O time complexity analysis of nested loops (from CM-056-L02).',
    ],
    reassurance:
      'Two pointers work like squeezing a clamp: one pointer starts at the far left (minimum value), the other at the far right (maximum value), and they take turns stepping inward based on a simple comparison.',
  },

  sections: [
    {
      id: 'sec-search-space-reduction',
      title: '1. The Two-Pointer Invariant: Pruning an N x N Search Space',
      paragraphs: [
        'Consider the classic Two Sum problem on a sorted array: given sorted `arr` and target `T`, find two elements that sum to `T`. The brute-force approach inspects all $N \\times (N-1) / 2$ pairs in $O(N^2)$ time.',
        'The converging two-pointer technique initializes `left = 0` (smallest value) and `right = len(arr) - 1` (largest value). On each iteration, compute `current_sum = arr[left] + arr[right]`:',
        '• If `current_sum == T`: We found the solution!',
        '• If `current_sum < T`: Because `arr` is sorted, `arr[left]` paired with ANY element in the array (even the largest possible element, `arr[right]`) is too small to reach `T`. Therefore, `arr[left]` cannot be part of ANY valid pair! We safely increment `left += 1`, discarding an entire row of $N$ candidate pairs in one step.',
        '• If `current_sum > T`: By symmetric logic, `arr[right]` paired with even the smallest element (`arr[left]`) is too large. Therefore, `arr[right]` cannot be part of any valid pair. We safely decrement `right -= 1`.',
      ],
      keyTerms: [
        {
          term: 'Converging Pointers',
          definition:
            'A search technique where two index variables start at opposite ends of a sequence and move towards each other until they meet.',
        },
        {
          term: 'Search Space Pruning',
          definition:
            'The process of discarding large subsets of candidate solutions that are mathematically proven incapable of satisfying the target condition.',
        },
      ],
      callout: {
        type: 'note',
        title: 'The Search Invariant',
        content:
          'Invariant: If a solution exists, it is guaranteed to reside within the sub-interval `arr[left ... right]`. No valid pair is ever discarded.',
      },
    },
    {
      id: 'sec-two-sum-implementation',
      title: '2. Implementing Sorted Two Sum in O(N) Time and O(1) Space',
      paragraphs: [
        'Because each step either increments `left` or decrements `right`, the distance `right - left` decreases by at least 1 on every iteration. The loop runs at most $N$ times, guaranteeing $O(N)$ linear time complexity.',
        'Furthermore, because we only maintain two integer index variables, the algorithm requires $O(1)$ auxiliary memory—far superior to hash map approaches that consume $O(N)$ extra RAM.',
      ],
      codeBlocks: [
        {
          language: 'python',
          caption: 'Converging Two-Pointer Algorithm for Sorted Arrays',
          code: `def two_sum_sorted(arr: list[int], target: int) -> tuple[int, int] | None:
    """Finds 0-indexed positions of two numbers summing to target.
    Time Complexity: O(N)
    Space Complexity: O(1)
    """
    left = 0
    right = len(arr) - 1

    while left < right:
        current_sum = arr[left] + arr[right]
        if current_sum == target:
            return (left, right)
        elif current_sum < target:
            left += 1   # Too small: discard left
        else:
            right -= 1  # Too large: discard right

    return None  # No valid pair exists

# Example execution:
numbers = [2, 7, 11, 15, 20, 25]
target = 32
result = two_sum_sorted(numbers, target)
print("Pair indices:", result)  # (1, 5) -> numbers[1] + numbers[5] = 7 + 25 = 32`,
        },
      ],
    },
    {
      id: 'sec-patterns-and-variations',
      title: '3. Common Two-Pointer Problem Patterns',
      paragraphs: [
        'The converging pointer pattern extends to numerous algorithmic challenges:',
        '• Palindrome Verification: Compare `s[left] == s[right]`. If characters match, increment `left` and decrement `right`. If mismatch, return False.',
        '• Container With Most Water: Given wall heights, calculate area `(right - left) * min(h[left], h[right])`. Move the pointer pointing to the shorter wall, because moving the taller wall can never increase the area.',
        '• Reversing an Array in-place: Swap `arr[left]` and `arr[right]` as pointers move inward until they cross.',
        '• Dutch National Flag: Three-pointer partitioning separating 0s, 1s, and 2s in linear time.',
      ],
      callout: {
        type: 'warning',
        title: 'Prerequisite for Two Sum',
        content:
          'Converging two-pointer search on Two Sum requires the input array to be SORTED. If the array is unsorted, you must either sort it first ($O(N \\log N)$) or use a Hash Set ($O(N)$ time, $O(N)$ memory).',
      },
    },
  ],

  technicalNotes: [
    {
      id: 'tn-pointer-overflow',
      number: '1.1',
      title: 'Preventing Sum Overflow',
      content:
        'In languages like C++ or Java with fixed 32-bit integers, adding `arr[left] + arr[right]` can overflow if both values are large (e.g. `1.5 * 10^9 + 1.5 * 10^9`). Cast to 64-bit `long long` before summing.',
    },
  ],

  diagram: {
    id: 'diag-two-pointer-convergence',
    title: 'Two-Pointer Search Step Trace on [2, 7, 11, 15, 20, 25], Target = 32',
    caption: 'Each comparison safely prunes either the left element or right element.',
    type: 'ascii-flow',
    asciiArt: `
Step 1:  left=0 (2)                    right=5 (25)
         Sum = 2 + 25 = 27 < 32  ──►  Sum too small! Increment left -> 1

Step 2:         left=1 (7)             right=5 (25)
         Sum = 7 + 25 = 32 == 32 ──►  TARGET FOUND! Return indices (1, 5)
`,
  },

  workedExample: {
    id: 'we-trace-palindrome',
    title: 'Verifying a Valid Palindrome with Two Pointers',
    context: 'Determine if a string is a palindrome ignoring non-alphanumeric characters.',
    scenario: 'Input string: `"A man, a plan, a canal: Panama"`.',
    steps: [
      {
        stepNumber: 1,
        title: 'Initialize Outer Pointers',
        action: 'Set `left = 0`, `right = len(s) - 1`.',
        codeOrStructure: `left = 0 ('A'), right = 29 ('a')`,
        explanation: 'Both pointers start at the outer boundaries.',
        expectedOutcome: 'Pointers initialized.',
      },
      {
        stepNumber: 2,
        title: 'Skip Non-Alphanumeric Punctuation',
        action: 'Advance pointers past spaces and punctuation marks.',
        codeOrStructure: `while not s[left].isalnum(): left += 1\nwhile not s[right].isalnum(): right -= 1`,
        explanation: 'Ensure we only compare meaningful alphanumeric characters.',
        expectedOutcome: 'Pointers aligned on valid characters.',
      },
      {
        stepNumber: 3,
        title: 'Compare Characters Case-Insensitively',
        action: 'Compare lowercase representations and step inward.',
        codeOrStructure: `s[left].lower() == s[right].lower() ('a' == 'a') -> True\nleft += 1, right -= 1`,
        explanation: 'Characters match; search space contracts inward.',
        expectedOutcome: 'Continues until pointers cross without discrepancy.',
      },
    ],
    takeaway: 'Two pointers verify symmetry in $O(N)$ time with zero string allocation.',
  },

  misconceptions: [
    {
      id: 'misc-unsorted-twopointer',
      misconception: 'You can use the converging two-pointer technique on any unsorted array.',
      reality:
        'If the array is unsorted, `arr[left] + arr[right] < target` does NOT prove that `arr[left]` is too small to pair with other elements, because larger numbers might exist elsewhere in the array.',
      whyItMatters:
        'Using converging two pointers on an unsorted array produces incorrect results and missed pairs.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm059-l01',
    type: 'multiple-choice',
    title: 'Guided Check: Two-Pointer Pruning Logic',
    prompt:
      'In a sorted array, `arr[left] = 4` and `arr[right] = 20`. We are searching for `target = 30`. What is the correct next step and why?',
    options: [
      {
        id: 'opt-a',
        text: 'Increment `left += 1`, because `4 + 20 = 24 < 30`. Since 20 is the largest available element, 4 cannot possibly sum to 30 with any number.',
        isCorrect: true,
        explanation:
          'Correct! Since the array is sorted, pairing 4 with any other element (< 20) will produce a sum strictly less than 24, which is even further from 30. Therefore, 4 is mathematically eliminated.',
      },
      {
        id: 'opt-b',
        text: 'Decrement `right -= 1`, because 20 is too large.',
        isCorrect: false,
        explanation: 'Decrementing right would make the sum even smaller!',
      },
      {
        id: 'opt-c',
        text: 'Terminate the search and report target not found.',
        isCorrect: false,
        explanation: 'Other pairs in the array may sum to 30 (e.g. 10 + 20).',
      },
    ],
    evidenceNote: 'Verifies deduction of pointer direction based on sorted array invariant.',
  },

  independentPractice: {
    id: 'prac-cm059-l01',
    title: 'Container With Most Water Pointer Movement',
    scenario:
      'In the "Container With Most Water" problem, you are given an array of heights `h = [1, 8, 6, 2, 5, 4, 8, 3, 7]`. The volume between `left` and `right` is `(right - left) * min(h[left], h[right])`.',
    prompt:
      'When `h[left] = 3` and `h[right] = 7`, why MUST the algorithm advance `left += 1` rather than decrementing `right`?',
    options: [
      {
        id: 'opt-1',
        text: 'Because the height is limited by the shorter line (`h[left] = 3`). Moving `right` would decrease the width `(right - left)` without any possibility of increasing the height limit beyond 3.',
        isCorrect: true,
        explanation:
          'Correct! The height of the water is constrained by the shorter wall. Decreasing width while keeping the same or shorter wall can only decrease total area. The only chance of finding a larger area is to move the shorter wall.',
      },
      {
        id: 'opt-2',
        text: 'Because `right` is not allowed to move in two-pointer algorithms.',
        isCorrect: false,
        explanation: 'Both pointers move dynamically based on condition.',
      },
      {
        id: 'opt-3',
        text: 'Because 7 is greater than 3.',
        isCorrect: false,
        explanation: 'Incomplete explanation; fails to account for width contraction.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Explains why the shorter line limits capacity in area optimization.',
        'Demonstrates how moving the shorter pointer prunes strictly inferior candidate solutions.',
      ],
      evidenceMethod: 'Algorithm optimization invariant analysis.',
      targetDepth: 'Advanced two-pointer algorithms and greedy invariants.',
    },
    evidenceNote: 'Candidate proves greedy pointer movement in container water problem.',
  },

  recap: {
    summaryPoints: [
      'Two pointers reduce $O(N^2)$ search spaces to $O(N)$ linear time by pruning impossible candidates.',
      'The array MUST be sorted for two-pointer sum searches to maintain correctness.',
      'If sum < target: increment left; if sum > target: decrement right.',
      'Two pointers require $O(1)$ space, avoiding extra memory allocation.',
    ],
    deliberatePracticePrompt:
      'Implement `three_sum(arr)` using a fixed outer loop and a two-pointer inner search in $O(N^2)$ time with duplicate skipping.',
    nextSuggestedOutcome: {
      id: 'CM-059-L02',
      title: 'Apply a sliding window to a sequence',
      status: 'Planned Lesson',
    },
  },
}
