import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM058_L02: LessonDefinition = {
  metadata: {
    id: 'CM-058-L02',
    moduleId: 'CM-058',
    moduleTitle: 'Sorting and binary search',
    competencyId: 'DSA-04',
    competencyTitle: 'Trace binary search and its sorted-data invariant',
    title: 'Binary Search: Invariants, Boundary Calculations, and Logarithmic Scaling',
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-058-L01',
        title: 'Elementary Sorting Algorithms: Bubble Sort, Selection Sort, and Insertion Sort',
        status: 'satisfied',
        detail: 'Sorting invariants and comparison models.',
      },
      {
        id: 'CM-021-L03',
        title: 'Indefinite Iteration: while Loops and Loop Invariants in Python',
        status: 'satisfied',
        detail: 'While loops and loop termination progress.',
      },
    ],
    learningObjectives: [
      'Trace binary search step-by-step across low, mid, and high pointers on sorted arrays.',
      'Explain the fundamental prerequisite invariant: Binary search requires data to be strictly ordered.',
      'Compute midpoints safely using `mid = low + (high - low) // 2` to prevent 32-bit integer overflow.',
      'Explain why binary search achieves $O(\\log n)$ logarithmic time complexity by halving the search space at each iteration.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm058l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-058-L02',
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
        title: 'Introduction to Algorithms (CLRS) - Binary Search Analysis',
        url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/',
        note: 'Recurrence relation T(n) = T(n/2) + O(1) yielding O(log n).',
      },
      {
        title: 'Joshua Bloch (Google Research): Extra, Extra - Read All About It: Nearly All Binary Searches and Mergesorts are Broken',
        url: 'https://ai.googleblog.com/2006/06/extra-extra-read-all-about-it-nearly.html',
        note: 'Famous analysis of the integer overflow bug in (low + high) / 2.',
      },
    ],
  },

  epigraph: {
    quote: 'Although the basic idea of binary search is comparatively straightforward, the details can be surprisingly tricky. Donald Knuth points out that while the first binary search was published in 1946, the first bug-free version was not published until 1962.',
    citation: 'Jon Bentley, Programming Pearls',
  },

  why: {
    context:
      'Imagine searching for a word in an Oxford English Dictionary with 500,000 entries. A linear search checks word 1, word 2, word 3... taking up to 500,000 steps. A human opens the book to the exact middle, sees whether the target word comes alphabetically before or after, and discards half the book in one step. Doing this repeatedly finds any word in at most 19 checks ($2^{19} = 524,288$). That is the exponential power of Binary Search ($O(\\log n)$).',
    importance:
      'Binary search is the conceptual engine behind database B-tree indexing, Git bisect bug isolation, and technical interview search optimizations.',
    successCriteria: [
      'Maintain correct `low <= high` loop invariant.',
      'Adjust boundaries correctly: `low = mid + 1` or `high = mid - 1` without off-by-one infinite loops.',
      'Calculate the maximum steps required to search an array of size $N$ ($\\,\\lceil \\log_2 N \\rceil$).',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Zero-based array indexing (`arr[0]` to `arr[n - 1]`).',
      'Integer division (`//` in Python, discarding remainders).',
    ],
    reassurance:
      'Binary search is not magic; it is simply the game of "High or Low" played with mathematical precision on a sorted array.',
  },

  sections: [
    {
      id: 'sec-binary-search-algorithm',
      title: 'The Binary Search Algorithm and Invariant',
      lead:
        'Binary search repeatedly halves the search space by inspecting the midpoint element.',
      paragraphs: [
        'Prerequisite Invariant: The array must be sorted in ascending (or descending) order. If the array is unsorted, binary search produces incorrect results and cannot be used.',
        'We maintain two pointers: `low = 0` (leftmost possible index) and `high = len - 1` (rightmost possible index). The target element, if present, is guaranteed to lie within `arr[low...high]`.',
        'In each pass: Compute `mid = low + (high - low) // 2`. If `arr[mid] == target`, we found it! If `arr[mid] < target`, the target must lie to the right, so advance `low = mid + 1`. If `arr[mid] > target`, the target must lie to the left, so retreat `high = mid - 1`.',
        'Termination: The loop continues while `low <= high`. If `low > high`, the search space has shrunk to zero without finding the target; return -1 (not found).',
      ],
      codeBlocks: [
        {
          language: 'python',
          caption: 'Standard Bug-Free Binary Search in Python',
          code: `def binary_search(arr, target):
    low = 0
    high = len(arr) - 1

    while low <= high:
        mid = low + (high - low) // 2
        if arr[mid] == target:
            return mid  # target found at index mid
        elif arr[mid] < target:
            low = mid + 1  # search right half
        else:
            high = mid - 1  # search left half

    return -1  # target not present in array`,
          expectedOutput: 'Function returns index of target or -1.',
        },
      ],
      keyTerms: [
        {
          term: 'Search Space',
          definition: 'The sub-array range [low...high] currently known to potentially contain the target value.',
        },
        {
          term: 'Logarithmic Time O(log n)',
          definition: 'A time complexity where execution time grows proportionally to the logarithm of input size; doubling N adds only one single step.',
        },
      ],
    },
    {
      id: 'sec-overflow-bug',
      title: 'The Famous Midpoint Overflow Bug',
      lead:
        'For decades, standard textbooks wrote `mid = (low + high) / 2`. In 2006, Joshua Bloch discovered this broke Java standard library.',
      paragraphs: [
        'In languages with fixed 32-bit signed integers (C, C++, Java), if `low + high` exceeds $2^{31} - 1$ (about 2.14 billion), the addition wraps around to a negative number! Dividing by 2 yields a negative index, causing an `ArrayIndexOutOfBoundsException`.',
        'The mathematically equivalent formula `mid = low + (high - low) // 2` never overflows because `high - low` is always non-negative and smaller than `high`. Always use this safe formula.',
      ],
    },
  ],

  technicalNotes: [
    {
        id: 'tn-binary-search-scaling',
        number: '1.1',
      title: 'Logarithmic Scaling Table',
      content:
        'For N = 1,000, max checks = 10. For N = 1,000,000, max checks = 20. For N = 1,000,000,000 (1 billion items!), max checks = only 30! This makes binary search practical for planetary-scale datasets.',    },
  ],

  diagram: {
    id: 'diag-halving-search-space',
    title: 'Halving the Search Space at Each Step',
    caption: 'Searching for 23 in an array of 7 elements.',
    type: 'ascii-flow',
    asciiArt: `
  Step 1: low=0, high=6, mid=3 (val=16)
   Indices:  [ 0    1    2    3    4    5    6 ]
   Values:   [ 2    5    8   16   23   38   56 ]
                          ^ mid (16 < 23 -> low = mid + 1 = 4)

  Step 2: low=4, high=6, mid=5 (val=38)
   Values:                   [23   38   56 ]
                                   ^ mid (38 > 23 -> high = mid - 1 = 4)

  Step 3: low=4, high=4, mid=4 (val=23)
   Values:                   [23 ]
                              ^ mid (23 == 23 -> FOUND at index 4!)
`,
  },

  workedExample: {
    id: 'wex-cm058-l02',
    title: 'Worked Example: Tracing Binary Search for Missing Element',
    context: 'Unsuccessful search termination trace.',
    scenario:
      'Trace binary search for target = 15 in the sorted array `[3, 8, 12, 20, 31]`. Show pointers and values at each pass until termination.',
    steps: [
      {
        stepNumber: 1,
        title: 'Pass 1 (low = 0, high = 4)',
        action: 'Compute mid = 0 + (4 - 0)//2 = 2. Inspect arr[2].',
        explanation: 'arr[2] = 12. 12 < 15, so target must lie to right: low = mid + 1 = 3.',
        codeOrStructure: 'low = 3, high = 4',
        expectedOutcome: 'Search space reduced to indices [3, 4].',
      },
      {
        stepNumber: 2,
        title: 'Pass 2 (low = 3, high = 4)',
        action: 'Compute mid = 3 + (4 - 3)//2 = 3. Inspect arr[3].',
        explanation: 'arr[3] = 20. 20 > 15, so target must lie to left: high = mid - 1 = 2.',
        codeOrStructure: 'low = 3, high = 2',
        expectedOutcome: 'high is now less than low (low=3, high=2).',
      },
      {
        stepNumber: 3,
        title: 'Evaluate loop termination condition',
        action: 'Check while low <= high with low = 3, high = 2.',
        explanation: '3 <= 2 evaluates to False. The loop terminates cleanly. Return -1.',
        codeOrStructure: '3 <= 2 is False -> return -1',
        expectedOutcome: 'Algorithm returns -1 in exactly 2 passes.',
      },
    ],
    takeaway:
      'When an element is absent, low and high cross (low > high), terminating the search in O(log n) time without searching every item.',
  },

  misconceptions: [
    {
      id: 'misc-cm058-l02-1',
      misconception: 'Binary search can be used on any array if you check the middle first.',
      reality:
        'Binary search works ONLY if the array is sorted. On an unsorted array, discarding half the elements discards valid data, producing wrong results.',
      whyItMatters:
        'Running binary search on unsorted data produces silent data loss bugs.',
    },
    {
      id: 'misc-cm058-l02-2',
      misconception: 'Updating boundaries to `low = mid` and `high = mid` is safe.',
      reality:
        'If you write `low = mid` instead of `low = mid + 1`, when `low + 1 == high`, `mid` evaluates to `low`. The range never shrinks, causing an infinite loop!',
      whyItMatters:
        'Off-by-one boundary adjustment is the most common bug in interview implementations.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm058-l02',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Maximum Steps for 1,000,000 Elements',
    prompt:
      'What is the maximum number of comparisons binary search will make to find an element (or confirm it is absent) in a sorted array of 1,000,000 elements?',
    options: [
      {
        id: 'opt-1',
        text: '20 comparisons',
        isCorrect: true,
        explanation: '2^19 = 524,288 and 2^20 = 1,048,576. Since 1,000,000 < 2^20, binary search takes at most ceil(log2(1,000,000)) = 20 steps.',
      },
      {
        id: 'opt-2',
        text: '500,000 comparisons',
        isCorrect: false,
        explanation: '500,000 is the average number of steps for a linear search, not a binary search.',
      },
      {
        id: 'opt-3',
        text: '1,000 comparisons',
        isCorrect: false,
        explanation: '1,000 is sqrt(1,000,000), which corresponds to jump search, not binary search.',
      },
      {
        id: 'opt-4',
        text: '10 comparisons',
        isCorrect: false,
        explanation: '2^10 = 1,024, which covers only about 1,000 elements.',
      },
    ],
    hint: 'Find the power of 2 that is just greater than 1,000,000 ($2^k \\ge 1,000,000$).',
    evidenceNote: 'Demonstrates calculation of logarithmic search bounds on large datasets.',
  },

  independentPractice: {
    id: 'prac-cm058-l02',
    title: 'Independent Practice: Boundary Condition and Infinite Loop Diagnosis',
    scenario:
      'A candidate writes the following binary search snippet:\n```python\nwhile low < high:\n    mid = (low + high) // 2\n    if arr[mid] == target:\n        return mid\n    elif arr[mid] < target:\n        low = mid\n    else:\n        high = mid\n```\nWhat occurs when searching for target `7` in `arr = [3, 7]` with `low = 0, high = 1`?',
    prompt:
      'What is the execution behavior of this code snippet on `[3, 7]` searching for `7`?',
    options: [
      {
        id: 'opt-p1',
        text: 'It enters an infinite loop because mid = 0, arr[0] < 7 sets low = mid = 0, leaving low and high unchanged forever.',
        isCorrect: true,
        explanation: 'mid = (0 + 1) // 2 = 0. arr[0] is 3 < 7. It sets low = mid = 0. On the next pass, low is still 0 and high is 1. mid is still 0. The pointers never change, causing an infinite loop.',
      },
      {
        id: 'opt-p2',
        text: 'It successfully returns index 1.',
        isCorrect: false,
        explanation: 'low is never incremented past 0, so index 1 is never checked.',
      },
      {
        id: 'opt-p3',
        text: 'It returns -1 immediately.',
        isCorrect: false,
        explanation: 'low < high remains True, so it does not exit the loop.',
      },
      {
        id: 'opt-p4',
        text: 'It raises an IndexError.',
        isCorrect: false,
        explanation: 'mid remains 0, which is a valid index.',
      },
    ],
    rubric: {
      targetDepth: 'Binary Search Invariant and Boundary Failure Analysis',
      observableCriteria: [
        'Calculates mid = (0 + 1) // 2 = 0',
        'Evaluates arr[0] = 3 < 7 branch',
        'Identifies low = mid resets low to 0',
        'Concludes search space does not shrink, causing infinite loop',
      ],
      evidenceMethod: 'binary_search_boundary_invariant_trace',
    },
    evidenceNote: 'Candidate identifies missing +1 boundary advancement causing binary search infinite loop.',
  },

  recap: {
    summaryPoints: [
      'Binary search requires the input array to be strictly sorted.',
      'It achieves $O(\\log n)$ time by halving the search space at each iteration.',
      'Always advance boundaries strictly: `low = mid + 1` and `high = mid - 1` to prevent infinite loops.',
    ],
    deliberatePracticePrompt:
      'Trace binary search for target = 4 in [1, 2, 4, 8, 16], writing down low, high, and mid at each pass.',
    nextSuggestedOutcome: {
      id: 'CM-070-L04',
      title: 'Solve mixtures and weighted-average cases',
      status: 'Published Lesson',
    },
  },
}
