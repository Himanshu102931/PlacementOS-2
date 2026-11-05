import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM059_L02: LessonDefinition = {
  metadata: {
    id: 'CM-059-L02',
    moduleId: 'CM-059',
    moduleTitle: 'Two pointers and windows',
    competencyId: 'DSA-05',
    competencyTitle: 'Apply two-pointer, sliding-window and prefix-sum sequence algorithms',
    title: 'The Sliding Window Technique: Fixed-Length and Variable-Length Dynamic Windows',
    family: 'DSA',
    level: 'Intermediate',
    estimatedMinutes: 25,
    estimatedMinutesLabel: '20–25 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-059-L01',
        title: 'Two-Pointer Search: Converging Pointers, Invariants, and Search Space Reduction',
        status: 'satisfied',
      },
    ],
    learningObjectives: [
      'Implement the Fixed-Length Sliding Window pattern in $O(N)$ time by adding the incoming element and subtracting the outgoing element.',
      'Implement the Variable-Length Dynamic Window pattern using Expand (`right++`) and Contract (`left++`) phases.',
      'Maintain window state efficiently using running sums, counters, and hash frequency tables.',
      'Explain the fundamental limitation of sliding window algorithms: why the technique fails on arrays with negative numbers (requiring prefix sums instead).',
    ],
    status: 'PUBLISHED',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm059l02-v1',
    qaStatus: 'published',
    lastReviewed: '2026-11-04',
    author: 'PlacementOS Curriculum Architecture Team',
    license: 'CC-BY-4.0',
    references: [
      {
        title: 'Algorithms Illuminated (Tim Roughgarden) — Greedy and Dynamic Sequence Windows',
        note: 'Theoretical treatment of amortized linear sliding window operations.',
      },
      {
        title: 'Competitive Programmer\'s Handbook (Antti Laaksonen) — Chapter 8: Amortized Analysis',
        note: 'Two-pointer sliding window amortized time complexity proof.',
      },
    ],
  },

  why: {
    context:
      'Finding contiguous subarrays or substrings that satisfy specific conditions (e.g. maximum average score over $K$ days, or shortest substring containing all vowels) is a frequent requirement in data processing. Recomputing sums from scratch across all subarrays requires $O(N \\times K)$ or $O(N^2)$ time.',
    importance:
      'The Sliding Window technique transforms expensive repeated calculations into an incremental $O(1)$ update per step. Both endpoints move monotonically forward, resulting in guaranteed $O(N)$ total execution time.',
    successCriteria: [
      'Write a bug-free fixed-window maximum subarray algorithm that updates the sum in $O(1)$ per step.',
      'Prove that the inner while-loop of a dynamic sliding window executes at most $N$ times overall (amortized $O(N)$).',
      'Articulate why sliding windows require monotonicity and fail when negative values are present.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Understanding of two-pointer index movement (from CM-059-L01).',
      'Basic dictionary/hash map frequency tracking in Python (from CM-057-L02).',
    ],
    reassurance:
      'Think of a sliding window like a magnifying glass moving along a strip of film: you slide it one frame to the right by looking at the new frame entering on the right and forgetting the old frame exiting on the left.',
  },

  sections: [
    {
      id: 'sec-fixed-window',
      title: '1. The Fixed-Length Sliding Window Pattern',
      paragraphs: [
        'A fixed-length sliding window solves problems where the window size $K$ is constant (e.g., "Find the maximum sum of any contiguous subarray of length $K$").',
        'Instead of recalculating the sum of all $K$ numbers at every position (which takes $O(N \\times K)$ operations):',
        '1. Compute the sum of the first $K$ elements once ($O(K)$).',
        '2. Slide the window one position right: add the incoming element `arr[i]` and subtract the outgoing element `arr[i - K]`.',
        '3. Update the maximum sum in $O(1)$ time per step. Total time for the entire array is strictly $O(N)$.',
      ],
      keyTerms: [
        {
          term: 'Fixed Sliding Window',
          definition:
            'A technique where an interval of constant width $K$ advances across an array, updating its state in $O(1)$ time by subtracting the departing element and adding the arriving element.',
        },
        {
          term: 'Amortized O(N) Complexity',
          definition:
            'An analysis showing that although individual steps may perform multiple operations, the total operations across all $N$ steps is bounded by a constant multiple of $N$.',
        },
      ],
      codeBlocks: [
        {
          language: 'python',
          caption: 'Fixed-Size Sliding Window: Max Sum of Subarray of Size K',
          code: `def max_subarray_sum_fixed(arr: list[int], k: int) -> int:
    if len(arr) < k or k <= 0:
        return 0

    # 1. Compute initial window sum
    window_sum = sum(arr[:k])
    max_sum = window_sum

    # 2. Slide the window from index k to len(arr) - 1
    for i in range(k, len(arr)):
        incoming = arr[i]
        outgoing = arr[i - k]
        window_sum += incoming - outgoing  # O(1) state update!
        if window_sum > max_sum:
            max_sum = window_sum

    return max_sum

# Example: arr = [2, 1, 5, 1, 3, 2], k = 3
# Window [2, 1, 5] -> 8
# Window [1, 5, 1] -> 8 - 2 + 1 = 7
# Window [5, 1, 3] -> 7 - 1 + 3 = 9 (MAX!)
# Window [1, 3, 2] -> 9 - 5 + 2 = 6`,
        },
      ],
    },
    {
      id: 'sec-dynamic-window',
      title: '2. The Variable-Length Dynamic Window Pattern',
      paragraphs: [
        'In dynamic sliding windows, the window size expands and contracts based on whether the current subarray satisfies a constraint (e.g. "Find the shortest subarray with sum $\\ge S$").',
        'The algorithm follows a two-phase loop structure:',
        '• Expansion Phase: Advance `right += 1` to include new elements until the condition is met.',
        '• Contraction Phase: While the condition remains satisfied, record the valid window size `(right - left + 1)` and advance `left += 1` to find the minimal possible length.',
        'Although there is a nested `while` loop inside the `for` loop, each pointer (`left` and `right`) advances at most $N$ times. Because neither pointer ever moves backwards, the total work across the entire algorithm is at most $2N$ steps, proving linear $O(N)$ amortized time.',
      ],
      codeBlocks: [
        {
          language: 'python',
          caption: 'Dynamic Sliding Window: Minimum Size Subarray Sum >= S',
          code: `def min_sub_array_len(target: int, nums: list[int]) -> int:
    left = 0
    current_sum = 0
    min_len = float('inf')

    for right in range(len(nums)):
        current_sum += nums[right]  # Expand window

        # Contract window as long as condition is satisfied
        while current_sum >= target:
            window_len = right - left + 1
            if window_len < min_len:
                min_len = window_len
            current_sum -= nums[left]  # Shrink from left
            left += 1

    return min_len if min_len != float('inf') else 0`,
        },
      ],
    },
    {
      id: 'sec-monotonicity-limitation',
      title: '3. When Sliding Window FAILS: The Monotonicity Requirement',
      paragraphs: [
        'A sliding window depends on a fundamental mathematical property: Monotonicity.',
        'Specifically, expanding the window must strictly increase (or keep non-decreasing) the property being measured (e.g. sum, character count), and shrinking the window must strictly decrease it.',
        'If the array contains NEGATIVE NUMBERS, adding an element might decrease the sum, and removing an element might increase the sum! In that case, you cannot know whether to expand or shrink the window, and the sliding window technique fails completely. For arrays with negative numbers, you MUST use Prefix Sums with Hash Maps instead.',
      ],
      callout: {
        type: 'warning',
        title: 'The Negative Number Trap',
        content:
          'If an interview question asks for "subarray sum equals K" and the numbers can be negative, DO NOT USE A SLIDING WINDOW! Sliding window will give wrong answers. Use Prefix Sums + Hash Map.',
      },
    },
  ],

  technicalNotes: [
    {
      id: 'tn-hash-window',
      number: '1.1',
      title: 'Character Frequency Sliding Windows',
      content:
        'When tracking string substrings (e.g., Longest Substring Without Repeating Characters), a hash table or 128-element integer array tracks `char -> last_seen_index`. When a duplicate is seen, `left` can instantly jump to `last_seen_index + 1`.',
    },
  ],

  diagram: {
    id: 'diag-sliding-window-phases',
    title: 'Dynamic Sliding Window: Expand and Contract Cycle',
    caption: 'Right pointer expands window; Left pointer contracts window to find minimal valid length.',
    type: 'ascii-flow',
    asciiArt: `
Array: [  2  ,  3  ,  1  ,  2  ,  4  ,  3  ], Target Sum >= 7
          ▲                 ▲
        left              right
       [  2  +  3  +  1  +  2  ]  Sum = 8 >= 7 (Valid! Length = 4)
          │
          └── Now CONTRACT from left:
              subtract 2, move left -> 1
              [  3  +  1  +  2  ]  Sum = 6 < 7 (Invalid! Stop contracting)
                                ▲
                                └── Now EXPAND right -> 4:
                                    [  3  +  1  +  2  +  4  ] Sum = 10 >= 7
`,
  },

  workedExample: {
    id: 'we-trace-longest-substring',
    title: 'Longest Substring Without Repeating Characters',
    context: 'Find the length of the longest substring with all unique characters in `s = "abcabcbb"`.',
    scenario: 'We use a dynamic sliding window with a set `seen`.',
    steps: [
      {
        stepNumber: 1,
        title: 'Expand Until Duplicate',
        action: 'Add \'a\', \'b\', \'c\' into window.',
        codeOrStructure: `window = {'a', 'b', 'c'}, len = 3`,
        explanation: 'Characters are distinct. Max length is 3.',
        expectedOutcome: 'right at index 2.',
      },
      {
        stepNumber: 2,
        title: 'Duplicate Encountered',
        action: 'At index 3, incoming character is \'a\' (already in window!).',
        codeOrStructure: `while s[right] in seen:\n    seen.remove(s[left])\n    left += 1`,
        explanation: 'Contract from left until the duplicate \'a\' is removed.',
        expectedOutcome: 'left moves past index 0; duplicate resolved.',
      },
    ],
    takeaway: 'Each character enters the window once and leaves at most once: $O(N)$ total time.',
  },

  misconceptions: [
    {
      id: 'misc-nested-loop-o-n2',
      misconception: 'Because there is a while loop inside a for loop, dynamic sliding window is O(N^2).',
      reality:
        'The outer loop advances `right` from 0 to N-1 (N steps). The inner loop advances `left` from 0 to N-1 (at most N steps across the ENTIRE program). The total number of iterations of the inner loop cannot exceed N.',
      whyItMatters:
        'Understanding amortized analysis is essential for proving $O(N)$ efficiency in algorithm interviews.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm059-l02',
    type: 'multiple-choice',
    title: 'Guided Check: Sliding Window Preconditions',
    prompt:
      'Why does the sliding window technique fail to find the longest subarray with sum $\\le K$ when the array contains both positive and negative integers?',
    options: [
      {
        id: 'opt-a',
        text: 'Because negative numbers break monotonicity: expanding the window can decrease the sum, and shrinking the window can increase the sum, making it impossible to decide which pointer to advance.',
        isCorrect: true,
        explanation:
          'Correct! Sliding window requires that adding an element monotonically increases the sum. With negative numbers, adding an element might make the sum smaller, invalidating the decision to shrink or expand.',
      },
      {
        id: 'opt-b',
        text: 'Because computer hardware cannot add negative numbers in memory.',
        isCorrect: false,
        explanation: 'Hardware performs signed addition routinely.',
      },
      {
        id: 'opt-c',
        text: 'Because sliding windows only work on strings, not arrays.',
        isCorrect: false,
        explanation: 'Sliding window works equally well on arrays and strings.',
      },
    ],
    evidenceNote: 'Verifies understanding of monotonicity precondition for sliding windows.',
  },

  independentPractice: {
    id: 'prac-cm059-l02',
    title: 'Fixed Window Complexity Calculation',
    scenario:
      'You are analyzing a data stream of $N = 10,000,000$ stock prices and need to calculate the moving average over a window of $K = 1,000$ prices.',
    prompt:
      'Compare the number of addition/subtraction operations required by the brute-force approach vs. the sliding window approach:',
    options: [
      {
        id: 'opt-1',
        text: 'Brute-force requires ~10 billion operations ($N \\times K$); Sliding window requires ~10 million operations ($N \\times 1$).',
        isCorrect: true,
        explanation:
          'Correct! Brute-force sums all 1,000 elements at each of the 10 million positions ($10^7 \\times 10^3 = 10^{10}$ ops). Sliding window only does 1 add and 1 subtract per position ($10^7$ ops), a 1,000x speedup.',
      },
      {
        id: 'opt-2',
        text: 'Both approaches require the exact same number of operations.',
        isCorrect: false,
        explanation: 'Sliding window avoids recomputing the interior elements.',
      },
      {
        id: 'opt-3',
        text: 'Brute force is faster because it does not maintain an extra variable.',
        isCorrect: false,
        explanation: 'Re-adding 1,000 numbers at every step is dramatically slower.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Correctly calculates operational complexity differences between brute-force and sliding window.',
        'Demonstrates mastery of incremental state updates in sequence processing.',
      ],
      evidenceMethod: 'Quantitative operational complexity comparison.',
      targetDepth: 'Algorithm analysis, sequence processing, and amortized complexity.',
    },
    evidenceNote: 'Candidate quantitatively proves 1000x speedup of sliding window over brute-force.',
  },

  recap: {
    summaryPoints: [
      'Fixed-length sliding windows update state in $O(1)$ by adding incoming and subtracting outgoing elements.',
      'Dynamic sliding windows use an Expand (`right++`) and Contract (`left++`) cycle.',
      'Both pointers move only forward, delivering $O(N)$ amortized time.',
      'Sliding window requires monotonicity; use Prefix Sums when negative numbers are present.',
    ],
    deliberatePracticePrompt:
      'Implement `max_consecutive_ones_iii(nums, k)` where you can flip at most `k` zeros using a dynamic sliding window.',
    nextSuggestedOutcome: {
      id: 'CM-059-L03',
      title: 'Compute prefix sums and explain correctness',
      status: 'Planned Lesson',
    },
  },
}
