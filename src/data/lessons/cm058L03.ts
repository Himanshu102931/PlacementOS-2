import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM058_L03: LessonDefinition = {
  metadata: {
    id: 'CM-058-L03',
    moduleId: 'CM-058',
    moduleTitle: 'Sorting and binary search',
    competencyId: 'DSA-04',
    competencyTitle: 'Apply comparison sorts, binary search and logarithmic divide-and-conquer',
    title: 'Binary Search Variants: Lower Bound, Upper Bound, and Eliminating Off-by-One Errors',
    family: 'DSA',
    level: 'Intermediate',
    estimatedMinutes: 25,
    estimatedMinutesLabel: '20–25 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-058-L02',
        title: 'Binary Search: Invariants, Boundary Calculations, and Logarithmic Scaling',
        status: 'satisfied',
      },
    ],
    learningObjectives: [
      'Implement and debug the three canonical binary search variants: Exact Match, Lower Bound, and Upper Bound.',
      'Eliminate off-by-one errors by proving loop invariants across `left <= right` vs `left < right` loop conditions.',
      'Prevent integer overflow in midpoint calculations using `mid = left + (right - left) // 2`.',
      'Handle edge cases safely: empty arrays, missing targets, target out-of-range, and arrays with duplicate values.',
    ],
    status: 'PUBLISHED',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm058l03-v1',
    qaStatus: 'published',
    lastReviewed: '2026-11-04',
    author: 'PlacementOS Curriculum Architecture Team',
    license: 'CC-BY-4.0',
    references: [
      {
        title: 'Introduction to Algorithms (CLRS) — Chapter 2 & Chapter 12: Binary Search Trees',
        note: 'Formal mathematical formulation of search intervals and loop invariants.',
      },
      {
        title: 'Extra, Extra - Read All About It: Nearly All Binary Searches and Mergesorts are Broken (Joshua Bloch)',
        url: 'https://research.google/blog/extra-extra-read-all-about-it-nearly-all-binary-searches-and-mergesorts-are-broken/',
        note: 'Famous post explaining the 32-bit signed integer overflow bug in (low + high) / 2.',
      },
    ],
  },

  why: {
    context:
      'Binary search is famously deceptive: the core concept is taught in every intro CS class, yet Turing Award winner Donald Knuth noted that while the first binary search was published in 1946, the first completely bug-free version did not appear until 1962.',
    importance:
      'Off-by-one errors and infinite loops in binary search plague technical coding interviews and production search engines. Mastering lower bound (first index where `arr[i] >= target`) and upper bound (first index where `arr[i] > target`) unlocks solutions to complex optimization problems.',
    successCriteria: [
      'Write a flawless `lower_bound` implementation that returns the first insertion position in a duplicated array.',
      'Explain why `(left + right) // 2` overflows in fixed-width integers and use the safe midpoint formula.',
      'Verify loop termination by showing that the search space strictly decreases on every iteration.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic binary search on sorted arrays (from CM-058-L02).',
      'Understanding of loop invariants and asymptotic time complexity (from CM-056-L03).',
    ],
    reassurance:
      'Binary search bugs happen when developers guess whether to use `<` or `<=`, or whether to set `right = mid` or `mid - 1`. By maintaining an explicit search interval invariant, the boundary updates become strictly mechanical.',
  },

  sections: [
    {
      id: 'sec-exact-vs-bounds',
      title: '1. Exact Match vs. Lower Bound vs. Upper Bound',
      paragraphs: [
        'A basic binary search looks for an exact target and returns its index or -1. However, real-world problems often have duplicate elements or need range queries (e.g., finding all numbers between 10 and 50):',
        '• Exact Match: Returns any index `i` where `arr[i] == target`. If duplicates exist (e.g., `[2, 5, 5, 5, 8]`), it returns an arbitrary 5, without guaranteeing the first or last occurrence.',
        '• Lower Bound (`bisect_left`): Finds the FIRST index `i` such that `arr[i] >= target`. If the target is present, it returns the index of the first occurrence. If absent, it returns the index where the target could be inserted while preserving sorted order.',
        '• Upper Bound (`bisect_right`): Finds the FIRST index `i` such that `arr[i] > target`. It returns the index immediately after the last occurrence of the target.',
      ],
      keyTerms: [
        {
          term: 'Lower Bound',
          definition:
            'The smallest index `i` in a sorted array where `arr[i] >= target`.',
        },
        {
          term: 'Upper Bound',
          definition:
            'The smallest index `i` in a sorted array where `arr[i] > target`.',
        },
      ],
      callout: {
        type: 'note',
        title: 'Counting Occurrences in O(log N)',
        content:
          'In a sorted array with duplicates, the total count of elements equal to `target` is exactly `upper_bound(target) - lower_bound(target)` in $O(\\log N)$ time, without linear scanning!',
      },
    },
    {
      id: 'sec-loop-invariants',
      title: '2. The Half-Open Interval Invariant [left, right)',
      paragraphs: [
        'The cleanest, most bug-free pattern for boundary search uses a half-open interval `[left, right)`, where `left` is inclusive and `right` is exclusive:',
        '• Initialization: `left = 0`, `right = len(arr)`. The search space has `right - left` elements.',
        '• Loop Condition: `while left < right`. The loop terminates the moment `left == right`, converging on a single exact boundary point.',
        '• Midpoint Calculation: `mid = left + (right - left) // 2`. This guarantees `left <= mid < right`, preventing infinite loops.',
        '• Shrinking the Interval: If `arr[mid] >= target`, the answer could be `mid` or to its left, so we set `right = mid`. If `arr[mid] < target`, `mid` cannot possibly be the answer, so we set `left = mid + 1`. Both branches strictly decrease `right - left`.',
      ],
      codeBlocks: [
        {
          language: 'python',
          caption: 'Canonical Lower Bound and Upper Bound Implementation',
          code: `def lower_bound(arr: list[int], target: int) -> int:
    """Finds first index where arr[i] >= target in O(log N)."""
    left, right = 0, len(arr)
    while left < right:
        mid = left + (right - left) // 2
        if arr[mid] >= target:
            right = mid       # Target is at mid or to the left
        else:
            left = mid + 1    # Target is strictly to the right
    return left  # At loop exit, left == right

def upper_bound(arr: list[int], target: int) -> int:
    """Finds first index where arr[i] > target in O(log N)."""
    left, right = 0, len(arr)
    while left < right:
        mid = left + (right - left) // 2
        if arr[mid] > target:
            right = mid       # Candidate is at mid or to the left
        else:
            left = mid + 1    # Candidate is strictly to the right
    return left

# Example:
data = [1, 2, 4, 4, 4, 6, 7]
print("lower_bound(4):", lower_bound(data, 4))  # Index 2
print("upper_bound(4):", upper_bound(data, 4))  # Index 5
print("Count of 4s:", upper_bound(data, 4) - lower_bound(data, 4))  # 3`,
        },
      ],
    },
    {
      id: 'sec-edge-cases',
      title: '3. Handling Critical Edge Cases',
      paragraphs: [
        'A robust binary search must handle boundary extremes without index out-of-range exceptions:',
        '• Empty Array (`[]`): `left=0`, `right=0`. The loop `while 0 < 0` never executes; returns index `0` immediately.',
        '• Target Smaller Than Min: If `target < arr[0]`, returns `0` (target belongs at index 0).',
        '• Target Larger Than Max: If `target > arr[-1]`, returns `len(arr)` (target belongs appended at the end). Note that `len(arr)` is not a valid index to read; callers must check `if idx < len(arr)` before accessing `arr[idx]`.',
        '• Single Element (`[5]`): Evaluates `mid = 0`. Correctly shifts `left` or `right` and terminates in 1 step.',
      ],
      callout: {
        type: 'warning',
        title: 'The Midpoint Integer Overflow Trap',
        content:
          'In languages with fixed 32-bit signed integers (C, C++, Java), writing `(low + high) / 2` causes integer overflow when `low + high > 2,147,483,647`, flipping to a negative number and causing an out-of-bounds crash! Always write `low + (high - low) / 2`.',
      },
    },
  ],

  technicalNotes: [
    {
      id: 'tn-bisect-standard',
      number: '1.1',
      title: 'Python bisect Module',
      content:
        'In Python, the standard library provides `bisect.bisect_left` (equivalent to lower_bound) and `bisect.bisect_right` (equivalent to upper_bound), implemented in optimized C with the exact same `[left, right)` half-open interval invariant.',
    },
  ],

  diagram: {
    id: 'diag-lower-upper-bound',
    title: 'Visualizing Lower Bound and Upper Bound on Duplicate Array',
    caption: 'Array with multiple 4s: lower_bound points to first 4; upper_bound points to the 6.',
    type: 'ascii-flow',
    asciiArt: `
Indices:       0      1      2      3      4      5      6
Values:     [  1  ,   2  ,   4  ,   4  ,   4  ,   6  ,   7  ]
                             ▲                    ▲
                             │                    │
                    lower_bound(4) = 2    upper_bound(4) = 5
                     (First 4 >= 4)       (First element > 4)

Count of target (4) = upper_bound(4) - lower_bound(4) = 5 - 2 = 3 elements!
`,
  },

  workedExample: {
    id: 'we-trace-lower-bound',
    title: 'Tracing lower_bound(arr, 4) on [1, 2, 4, 4, 7]',
    context: 'Demonstrating step-by-step reduction of search space on duplicates.',
    scenario: 'Array = `[1, 2, 4, 4, 7]`, target = 4.',
    steps: [
      {
        stepNumber: 1,
        title: 'Initial State',
        action: 'Set `left = 0`, `right = 5`. Calculate mid.',
        codeOrStructure: `mid = 0 + (5 - 0) // 2 = 2\narr[2] is 4. Since 4 >= 4 (target), set right = mid = 2.`,
        explanation: 'Because arr[mid] >= target, the first occurrence must be at index 2 or earlier. Search interval is now [0, 2).',
        expectedOutcome: 'left = 0, right = 2.',
      },
      {
        stepNumber: 2,
        title: 'Second Iteration',
        action: 'Calculate mid on [0, 2).',
        codeOrStructure: `mid = 0 + (2 - 0) // 2 = 1\narr[1] is 2. Since 2 < 4, set left = mid + 1 = 2.`,
        explanation: 'Because arr[1] is strictly less than target, index 1 cannot be the answer. Left moves past mid to 2.',
        expectedOutcome: 'left = 2, right = 2.',
      },
      {
        stepNumber: 3,
        title: 'Termination',
        action: 'Check loop condition: `left < right` (2 < 2) is False.',
        codeOrStructure: `Loop exits. Return left = 2.`,
        explanation: 'The search converged cleanly on index 2, which is the exact first occurrence of 4.',
        expectedOutcome: 'Return 2.',
      },
    ],
    takeaway: 'The half-open interval [left, right) cleanly converges without off-by-one errors.',
  },

  misconceptions: [
    {
      id: 'misc-right-mid-minus-one',
      misconception: 'In lower_bound, when arr[mid] == target, you should set right = mid - 1.',
      reality:
        'If you set `right = mid - 1` when `arr[mid] == target`, you might discard the very first occurrence of the target! You must set `right = mid` to keep `mid` inside the candidate space.',
      whyItMatters:
        'Setting `right = mid - 1` when searching for duplicates causes lower_bound to return the wrong index or miss the element entirely.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm058-l03',
    type: 'multiple-choice',
    title: 'Guided Check: Upper Bound Return on Missing Element',
    prompt:
      'Given the sorted array `arr = [10, 20, 30, 40]`, what will `upper_bound(arr, 25)` return?',
    options: [
      {
        id: 'opt-a',
        text: 'Index 2 (pointing to value 30)',
        isCorrect: true,
        explanation:
          'Correct! Upper bound finds the first element strictly greater than target (25). In `[10, 20, 30, 40]`, the first element greater than 25 is 30, located at index 2.',
      },
      {
        id: 'opt-b',
        text: 'Index 1 (pointing to value 20)',
        isCorrect: false,
        explanation: '20 is less than 25, so it cannot be the upper bound.',
      },
      {
        id: 'opt-c',
        text: '-1 because 25 is not in the array',
        isCorrect: false,
        explanation:
          'Lower and upper bounds never return -1; they return the valid insertion index (0 to len(arr)).',
      },
    ],
    evidenceNote: 'Verifies correct return index of upper_bound on missing elements.',
  },

  independentPractice: {
    id: 'prac-cm058-l03',
    title: 'Range Query using Binary Search Bounds',
    scenario:
      'Given a sorted array of exam scores `scores = [35, 42, 50, 50, 50, 68, 75, 88, 92]`. You need to count how many students scored strictly between 45 and 80 (inclusive of 45 and 80).',
    prompt:
      'Using `lower_bound` and `upper_bound`, what is the correct formula to compute the count of students scoring in the range [45, 80]?',
    options: [
      {
        id: 'opt-1',
        text: '`upper_bound(scores, 80) - lower_bound(scores, 45)`',
        isCorrect: true,
        explanation:
          'Correct! `lower_bound(45)` finds the first score >= 45 (index 2, score 50). `upper_bound(80)` finds the first score > 80 (index 7, score 88). The count of qualifying scores is `7 - 2 = 5` students (scores 50, 50, 50, 68, 75).',
      },
      {
        id: 'opt-2',
        text: '`upper_bound(scores, 80) - upper_bound(scores, 45)`',
        isCorrect: false,
        explanation: 'This would exclude any student who scored exactly 45.',
      },
      {
        id: 'opt-3',
        text: '`lower_bound(scores, 80) - lower_bound(scores, 45)`',
        isCorrect: false,
        explanation: 'This would exclude any student who scored exactly 80.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Correctly composes `lower_bound` and `upper_bound` to solve inclusive range query problems.',
        'Calculates exact subarray counts in $O(\\log N)$ time without linear scanning.',
      ],
      evidenceMethod: 'Algorithm design and range query composition.',
      targetDepth: 'Algorithms, binary search variants, and range query design.',
    },
    evidenceNote: 'Candidate uses bounds difference for inclusive range queries.',
  },

  recap: {
    summaryPoints: [
      'Exact binary search finds any match; lower_bound finds the first `>= target`; upper_bound finds the first `> target`.',
      'The half-open interval `[left, right)` with `left < right` eliminates off-by-one errors and infinite loops.',
      'Always calculate midpoint using `left + (right - left) // 2` to prevent integer overflow.',
      'Range counts of duplicates take $O(\\log N)$ time using `upper_bound - lower_bound`.',
    ],
    deliberatePracticePrompt:
      'Implement `search_range(arr, target)` returning `[first_idx, last_idx]` using only `lower_bound` and `upper_bound`.',
    nextSuggestedOutcome: {
      id: 'CM-059-L01',
      title: 'Use two pointers to narrow a search space',
      status: 'Planned Lesson',
    },
  },
}
