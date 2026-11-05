import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM058_L01: LessonDefinition = {
  metadata: {
    id: 'CM-058-L01',
    moduleId: 'CM-058',
    moduleTitle: 'Sorting and binary search',
    competencyId: 'DSA-04',
    competencyTitle: 'Compare elementary sort strategies',
    title: 'Elementary Sorting Algorithms: Bubble Sort, Selection Sort, and Insertion Sort',
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-021-L04',
        title: 'Compare nested loop state on small inputs',
        status: 'satisfied',
        detail: 'Nested loop mechanics and quadratic step counts.',
      },
      {
        id: 'CM-056-L03',
        title: 'Asymptotic Notation: Formalizing Big-O, Big-Omega, and Big-Theta Bounds',
        status: 'satisfied',
        detail: 'Best-case, average-case, and worst-case bounds.',
      },
    ],
    learningObjectives: [
      'Trace execution passes and compare operations for Bubble Sort, Selection Sort, and Insertion Sort.',
      'Differentiate algorithm mechanics: adjacent bubbling vs minimum selection vs sorted subarray insertion.',
      'Analyze time and space complexity trade-offs, identifying why Insertion Sort achieves $O(n)$ time on nearly sorted data.',
      'Define algorithm stability and explain why preserving the relative order of duplicate elements matters in multi-column sorting.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm058l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-058-L01',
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
        title: 'Introduction to Algorithms (CLRS) - Chapter 2: Getting Started (Insertion Sort)',
        url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/',
        note: 'Canonical analysis of insertion sort, loop invariants, and worst-case vs best-case bounds.',
      },
      {
        title: 'Algorithms, 4th Edition (Sedgewick & Wayne) - Elementary Sorts',
        url: 'https://algs4.cs.princeton.edu/21elementary/',
        note: 'Visual comparison of selection sort and insertion sort stability and swap counts.',
      },
    ],
  },

  epigraph: {
    quote: 'Sorting is the classic pedagogical laboratory of computer science. Through three simple approaches, we see how subtle changes in mechanical strategy alter efficiency, stability, and adaptability.',
    citation: 'Robert Sedgewick, Algorithms',
  },

  why: {
    context:
      'Sorting is one of the most fundamental operations in software. Every e-commerce catalog, search results page, and database query index relies on sorted orders. While modern standard libraries use hybrid algorithms like Timsort (combining Merge Sort and Insertion Sort), understanding the three elementary sorts—Bubble, Selection, and Insertion—provides the mental foundation for analyzing algorithm invariants, stability, and comparison-based sorting bounds.',
    importance:
      'Comparing elementary sorts teaches engineers to recognize adaptive algorithms (Insertion Sort running in $O(n)$ on nearly sorted data) and stability invariants.',
    successCriteria: [
      'Trace one complete pass of Bubble, Selection, and Insertion sort on a small array.',
      'Identify which elementary sort is adaptive to pre-sorted input.',
      'Identify which elementary sorts are stable and which are unstable.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Swapping array elements: `temp = a[i]; a[i] = a[j]; a[j] = temp`.',
      'Nested loops and Big-O notation ($O(n)$ vs $O(n^2)$).',
    ],
    reassurance:
      'All three elementary sorts use nested loops and $O(1)$ auxiliary space. The difference is simply in how they choose and place elements.',
  },

  sections: [
    {
      id: 'sec-the-three-sorts',
      title: 'Mechanics: Bubble, Selection, and Insertion',
      lead:
        'Each elementary sort applies a different mechanical intuition to organize an unsorted array.',
      paragraphs: [
        '1. Bubble Sort: Repeatedly sweeps through the array, comparing adjacent pairs $(A[j], A[j+1])$ and swapping them if out of order. Larger elements "bubble" to the end of the array like air bubbles in water. With an early termination flag, it stops if a complete pass makes zero swaps.',
        '2. Selection Sort: Divides the array into sorted (left) and unsorted (right) regions. In each pass, it scans the unsorted region to find the absolute minimum element, and swaps it once into its final position at the boundary. It minimizes the total number of swaps (exactly $n - 1$ swaps), but always performs $\\sim n^2 / 2$ comparisons regardless of input order.',
        '3. Insertion Sort: Analogous to sorting playing cards in your hand. It assumes the first element is sorted, then takes each subsequent element and slides it leftward into its correct position among the already-sorted cards, shifting larger elements right. If the array is already sorted, it does zero shifts, running in $O(n)$ time!',
      ],
      tables: [
        {
          id: 'table-elementary-sort-matrix',
          caption: 'Comprehensive Comparison Matrix for Elementary Sorts',
          headers: ['Algorithm', 'Best Time', 'Average Time', 'Worst Time', 'Space', 'Stable?', 'Adaptive?'],
          rows: [
            ['Bubble Sort', 'O(n) (with flag)', 'O(n²)', 'O(n²)', 'O(1)', 'Yes', 'Yes'],
            ['Selection Sort', 'O(n²)', 'O(n²)', 'O(n²)', 'O(1)', 'No (unstable swaps)', 'No'],
            ['Insertion Sort', 'O(n)', 'O(n²)', 'O(n²)', 'O(1)', 'Yes', 'Yes (Fastest on nearly sorted)'],
          ],
        },
      ],
      keyTerms: [
        {
          term: 'Algorithm Stability',
          definition: 'A sorting algorithm is stable if elements with identical keys appear in the output array in the exact same relative order as in the input.',
        },
        {
          term: 'Adaptive Algorithm',
          definition: 'An algorithm whose time complexity improves when the input exhibits existing order or partial structure (e.g. Insertion Sort on nearly sorted inputs).',
        },
      ],
    },
    {
      id: 'sec-why-stability-matters',
      title: 'Why Algorithm Stability Matters',
      lead:
        'In real-world data systems, records are sorted by multiple criteria sequentially.',
      paragraphs: [
        'Suppose you have a list of students sorted alphabetically by Name. Now you want to sort them by Grade (1st, 2nd, 3rd).',
        'With a STABLE sort (like Insertion Sort or Merge Sort), students with the same Grade retain their original alphabetical order. With an UNSTABLE sort (like standard Selection Sort or Quicksort), long-range swaps can arbitrarily jumble the secondary alphabetical order!',
      ],
    },
  ],

  technicalNotes: [
    {
        id: 'tn-timsort-connection',
        number: '1.1',
      title: 'Why Insertion Sort is Used in Modern Engines',
      content:
        'Both Python (`sorted()`) and Java (`Arrays.sort()`) use Timsort. Timsort divides large arrays into small "runs" of 32 to 64 elements and sorts each small run using Insertion Sort because Insertion Sort has tiny overhead and cache-friendly contiguous memory access.',    },
  ],

  diagram: {
    id: 'diag-sort-mechanisms',
    title: 'Visualizing Elementary Sorting Strategies',
    caption: 'Bubble compares adjacent pairs; Selection finds minimum; Insertion slides into sorted subarray.',
    type: 'ascii-flow',
    asciiArt: `
  Bubble Sort:      [ 5 <-> 2 ]   8     1    (swap adjacent out-of-order pairs)
  Selection Sort:   [ 1 ] <===============>  (find minimum 1, swap to front)
  Insertion Sort:   [ 2   5 ] <-- 3          (slide 3 left into sorted portion)
`,
  },

  workedExample: {
    id: 'wex-cm058-l01',
    title: 'Worked Example: Tracing Insertion Sort on [7, 3, 5, 2]',
    context: 'Step-by-step sorting trace.',
    scenario:
      'Trace each step of Insertion Sort on the 4-element array `[7, 3, 5, 2]`. Show the state of the array after inserting each element.',
    steps: [
      {
        stepNumber: 1,
        title: 'Initial state (i = 0)',
        action: 'Consider first element [7] as already sorted.',
        explanation: 'Sorted subarray: [7]. Unsorted portion: [3, 5, 2].',
        codeOrStructure: '[7] | 3, 5, 2',
        expectedOutcome: 'Subarray of length 1 is sorted.',
      },
      {
        stepNumber: 2,
        title: 'Insert element 3 (i = 1)',
        action: 'Compare 3 with 7. Since 3 < 7, shift 7 right and insert 3.',
        explanation: 'Sorted subarray becomes [3, 7]. Unsorted portion: [5, 2].',
        codeOrStructure: '[3, 7] | 5, 2',
        expectedOutcome: 'Array after pass 1: [3, 7, 5, 2].',
      },
      {
        stepNumber: 3,
        title: 'Insert element 5 (i = 2)',
        action: 'Compare 5 with 7 (5 < 7, shift 7). Compare 5 with 3 (5 > 3, stop shift). Insert 5.',
        explanation: 'Sorted subarray becomes [3, 5, 7]. Unsorted portion: [2].',
        codeOrStructure: '[3, 5, 7] | 2',
        expectedOutcome: 'Array after pass 2: [3, 5, 7, 2].',
      },
      {
        stepNumber: 4,
        title: 'Insert element 2 (i = 3)',
        action: 'Compare 2 with 7, 5, 3 (all greater). Shift all right and insert 2 at index 0.',
        explanation: 'Final sorted array: [2, 3, 5, 7].',
        codeOrStructure: '[2, 3, 5, 7]',
        expectedOutcome: 'Complete array fully sorted.',
      },
    ],
    takeaway:
      'Insertion sort maintains the invariant that the subarray to the left of the current index is always sorted at the start of each pass.',
  },

  misconceptions: [
    {
      id: 'misc-cm058-l01-1',
      misconception: 'All O(n²) sorting algorithms have the same performance in practice.',
      reality:
        'On an already sorted or nearly sorted array of 10,000 items, Selection Sort still does ~50,000,000 comparisons, while Insertion Sort does only ~10,000 comparisons (5,000x faster!).',
      whyItMatters:
        'Choosing the right elementary sort for partially sorted streaming data dramatically impacts real-world latency.',
    },
    {
      id: 'misc-cm058-l01-2',
      misconception: 'Selection sort is stable because it finds the minimum.',
      reality:
        'Selection Sort performs long-distance swaps that jump over equal elements. For example, sorting `[2a, 2b, 1]` swaps `1` with `2a`, producing `[1, 2b, 2a]`, inverting the relative order of `2a` and `2b`!',
      whyItMatters:
        'Selection sort must never be used when key stability is required.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm058-l01',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Best Sort for Nearly-Sorted Data',
    prompt:
      'Which sorting algorithm achieves $O(n)$ linear time complexity when given an array that is already sorted (or nearly sorted)?',
    options: [
      {
        id: 'opt-1',
        text: 'Insertion Sort',
        isCorrect: true,
        explanation: 'When data is already sorted, Insertion Sort compares each element to its predecessor once and performs zero shifts, running in O(n) linear time.',
      },
      {
        id: 'opt-2',
        text: 'Selection Sort',
        isCorrect: false,
        explanation: 'Selection Sort always performs n*(n-1)/2 comparisons regardless of whether the array is sorted, remaining strictly O(n²).',
      },
      {
        id: 'opt-3',
        text: 'Standard Quicksort with first-element pivot',
        isCorrect: false,
        explanation: 'Standard Quicksort on an already sorted array degrades to worst-case O(n²) time due to completely unbalanced partitions.',
      },
      {
        id: 'opt-4',
        text: 'Heap Sort',
        isCorrect: false,
        explanation: 'Heap Sort always runs in O(n log n) time.',
      },
    ],
    hint: 'Think about which algorithm stops its inner loop immediately if the adjacent predecessor is already smaller.',
    evidenceNote: 'Demonstrates knowledge of adaptive sorting properties and linear best-case bounds.',
  },

  independentPractice: {
    id: 'prac-cm058-l01',
    title: 'Independent Practice: Algorithm Selection Under Hardware Constraints',
    scenario:
      'You are programming an embedded microcontroller with Flash memory where flash write operations are extremely slow and degrade hardware lifespan, while read operations are virtually free. You must sort small arrays of 20 items. Which algorithm is best, and why?',
    prompt:
      'Which elementary sort minimizes write operations (swaps) to flash memory?',
    options: [
      {
        id: 'opt-p1',
        text: 'Selection Sort because it performs at most n - 1 memory writes (swaps), compared to O(n²) potential writes in Bubble or Insertion Sort.',
        isCorrect: true,
        explanation: 'Selection Sort guarantees at most O(n) total write operations (one swap per outer pass), making it optimal when memory writes are physically expensive or destructive.',
      },
      {
        id: 'opt-p2',
        text: 'Bubble Sort because it only swaps adjacent elements.',
        isCorrect: false,
        explanation: 'Bubble Sort can perform up to n*(n-1)/2 writes in the worst case, causing extreme flash wear.',
      },
      {
        id: 'opt-p3',
        text: 'Insertion Sort because it is adaptive.',
        isCorrect: false,
        explanation: 'Insertion Sort shifts elements repeatedly, incurring O(n²) writes in the worst case.',
      },
      {
        id: 'opt-p4',
        text: 'Merge Sort because it is O(n log n).',
        isCorrect: false,
        explanation: 'Merge Sort requires auxiliary O(n) RAM buffer writes, exceeding the microcontroller budget.',
      },
    ],
    rubric: {
      targetDepth: 'Hardware Constraint and Algorithm Characteristic Analysis',
      observableCriteria: [
        'Recognizes flash memory constraint prioritizes minimizing write operations',
        'Identifies Selection Sort performs exactly n - 1 swaps (O(n) writes)',
        'Contrasts with Insertion/Bubble sort worst-case O(n²) write operations',
        'Selects Selection Sort as optimal for write-constrained hardware',
      ],
      evidenceMethod: 'write_constrained_algorithm_selection',
    },
    evidenceNote: 'Candidate applies deep algorithmic trade-offs (comparisons vs swaps/writes) to embedded hardware scenario.',
  },

  recap: {
    summaryPoints: [
      'Bubble Sort swaps adjacent pairs; Selection Sort selects the minimum; Insertion Sort slides into place.',
      'Insertion Sort is adaptive: it runs in $O(n)$ time on already sorted or nearly sorted arrays.',
      'Selection Sort minimizes memory writes ($O(n)$ swaps), but is strictly $O(n^2)$ comparisons and unstable.',
    ],
    deliberatePracticePrompt:
      'Trace one pass of Selection Sort on [64, 25, 12, 22, 11] and identify the single swap performed.',
    nextSuggestedOutcome: {
      id: 'CM-058-L02',
      title: 'Trace binary search and its sorted-data invariant',
      status: 'Published Lesson',
    },
  },
}
