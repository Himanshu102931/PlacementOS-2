import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM063_L03: LessonDefinition = {
  metadata: {
    id: 'CM-063-L03',
    moduleId: 'CM-063',
    moduleTitle: 'Heaps and priority',
    competencyId: 'DSA-09',
    competencyTitle: 'Compare heap selection with sorting alternatives',
    title: 'Selection Algorithms: Top-K Extraction, Bounded Heaps, and Sorting Trade-Offs',
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-063-L02',
        title: 'Priority Queues: Dynamic Scheduling, Priority Invariants, and Tie-Breaking',
        status: 'satisfied',
        detail: 'Priority queues and heap operations.',
      },
    ],
    learningObjectives: [
      'Contrast full sorting ($O(N \\log N)$) with bounded-heap selection ($O(N \\log K)$) for the Top-K problem.',
      'Implement the canonical bounded min-heap pattern to find the K largest elements in a collection.',
      'Explain the space complexity advantage of bounded heaps ($O(K)$ auxiliary space) over full array sorting ($O(N)$ space) in streaming scenarios.',
      'Contrast heap selection with Quickselect ($O(N)$ average time) regarding memory modification and worst-case performance ($O(N^2)$).',
      'Select the optimal selection algorithm based on constraints: $K$ magnitude, dataset size, memory limits, and streaming availability.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm063l03-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-063-L03',
      sourceDocumentRef: 'docs/research-baseline/02_SPECIFICATIONS/data/CURRICULUM_427_LEAF_OUTLINES.csv',
      authoringMethod: 'structured_manual',
      license: 'CC-BY-4.0 (Original Educational Material)',
      rightsAttribution: 'PlacementOS Curriculum Working Group',
    },
    lastReviewed: '2026-11-10',
    author: 'PlacementOS Curriculum Working Group',
    license: 'CC-BY-4.0 (Original Educational Material)',
    references: [
      {
        title: 'Cormen, Leiserson, Rivest, Stein (CLRS). Introduction to Algorithms (Chapter 9: Medians and Order Statistics)',
        url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/',
        note: 'Theoretical analysis of selection in expected linear time versus heap-based selection.',
      },
      {
        title: 'Bentley, Jon. Programming Pearls (Column 2: Aha! Algorithms — The Selection Problem)',
        url: 'https://archive.org/details/programmingpearl0000bent',
        note: 'Classic discussion on space-efficient selection algorithms on massive datasets.',
      },
    ],
  },

  epigraph: {
    quote: 'To find the ten brightest stars in the night sky, you do not need to measure the distance to every star in the universe.',
    citation: 'Algorithmic Selection Maxim',
  },

  why: {
    context:
      'A search engine wants to display the "Top 10" most relevant results out of 100 million indexed pages. An e-commerce dashboard wants to show the 5 highest-grossing products today out of 2 million sales. Fully sorting 100 million items just to discard 99.99% of them is a massive waste of CPU time and memory.',
    importance:
      'The "Top-K" selection problem appears constantly in software engineering and technical interviews. Choosing between full sorting ($O(N \\log N)$), a bounded heap ($O(N \\log K)$), and Quickselect ($O(N)$ expected) requires balancing time complexity, memory footprint, streaming capability, and worst-case guarantees.',
    successCriteria: [
      'Implement the bounded min-heap pattern to extract the K largest elements from an array or stream.',
      'Explain why a min-heap (not a max-heap) is used to find the K largest elements.',
      'Select the best algorithm based on data size $N$, target count $K$, and memory constraints.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic sorting time complexity: Python `sorted()` uses Timsort, running in $O(N \\log N)$ time.',
      'Min-heap push and pop mechanics from CM-063-L01.',
    ],
    reassurance:
      'Finding the top 10 elements feels like a sorting problem, but it is actually a filtering problem. A bounded heap acts like a bouncer that only lets the biggest contenders into the room.',
  },

  sections: [
    {
      id: 'sec-top-k-approaches',
      title: '1. Three Strategies for the Top-K Problem',
      lead: 'Solving Top-K involves trade-offs between sorting everything, partitioning, or maintaining a sliding window.',
      paragraphs: [
        'Suppose we have an array of $N$ numbers and want to find the $K$ largest elements:',
        '1. **Full Sorting**: Sort the entire array descending and slice the first $K$ items (`arr.sort(reverse=True)[:k]`). Time is $O(N \\log N)$, space is $O(N)$ or $O(1)$ depending on sort algorithm. Wasteful when $K \\ll N$.',
        '2. **Bounded Heap**: Maintain a min-heap of maximum size $K$. Iterate through all $N$ elements. Time is $O(N \\log K)$, auxiliary space is strictly $O(K)$. Highly efficient when $K$ is small and works seamlessly on live unbounded streams.',
        '3. **Quickselect (Hoare\'s Selection Algorithm)**: Uses recursive partitioning around a pivot (like Quicksort). Average time is $O(N)$ linear time! However, it mutates the input array in-place, has a worst-case of $O(N^2)$, and CANNOT be used on streaming data where the entire array is not in memory.',
      ],
      tables: [
        {
          id: 'tbl-cm063-l03-strategies',
          caption: 'Comparison of Top-K Selection Strategies',
          headers: ['Strategy', 'Time Complexity', 'Auxiliary Space', 'Supports Streams?', 'Worst-Case Guarantee'],
          rows: [
            ['Full Sort', 'O(N log N)', 'O(1) to O(N)', 'No (requires full array)', 'O(N log N)'],
            ['Bounded Heap', 'O(N log K)', 'O(K)', 'Yes (optimal for streams)', 'O(N log K) guaranteed'],
            ['Quickselect', 'O(N) average', 'O(1) in-place', 'No (requires random access)', 'O(N^2) worst case'],
          ],
        },
      ],
    },
    {
      id: 'sec-bounded-heap-pattern',
      title: '2. The Bounded Min-Heap Pattern for K Largest Elements',
      lead: 'To find the K largest elements, use a MIN-heap of size K.',
      paragraphs: [
        'A frequent beginner mistake is using a max-heap to find the $K$ largest elements. But in a max-heap, the root is the *maximum*. You cannot easily tell which element is the smallest among the top candidates.',
        '**Why a Min-Heap Works**:',
        'In a min-heap of size $K$, the **root holds the smallest of the top $K$ candidates** (the "gatekeeper"):',
        '1. Initialize an empty min-heap `H`.',
        '2. For each number `x` in the stream:',
        '   - If `len(H) < K`: simply push `x` (`heapq.heappush(H, x)`).',
        '   - Else if `x > H[0]` (greater than the gatekeeper): the current minimum is no longer in the top $K$! Pop the root and push `x` (`heapq.heappushpop(H, x)`).',
        '   - Else: `x <= H[0]`, so `x` cannot be in the top $K$; discard it in $O(1)$ time.',
        '3. At the end, the heap contains exactly the $K$ largest elements of the entire dataset!',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `import heapq

def find_k_largest(nums: list[int], k: int) -> list[int]:
    if k <= 0:
        return []
    # Bounded min-heap of size K:
    min_heap = []

    for num in nums:
        if len(min_heap) < k:
            heapq.heappush(min_heap, num)
        elif num > min_heap[0]:
            heapq.heappushpop(min_heap, num)

    # Returns the K largest elements in ascending order:
    return sorted(min_heap)`,
          caption: 'Bounded min-heap pattern running in O(N log K) time and O(K) space.',
        },
      ],
    },
    {
      id: 'sec-when-heap-wins',
      title: '3. When Does Bounded Heap Beat Full Sorting?',
      lead: 'When K is significantly smaller than N, O(N log K) drastically outperforms O(N log N).',
      paragraphs: [
        'Consider finding the top $K = 10$ elements from $N = 1,000,000$ items:',
        '- **Full Sort**: $\\log_2(1,000,000) \\approx 20$. Total operations $\\approx 1,000,000 \\times 20 = 20,000,000$.',
        '- **Bounded Heap**: $\\log_2(10) \\approx 3.3$. Total operations $\\approx 1,000,000 \\times 3.3 \\approx 3,300,000$. Furthermore, most elements are smaller than the gatekeeper and are rejected in a single $O(1)$ comparison without any heap operations!',
        '- **Memory**: Full sort requires allocating memory for 1,000,000 items. Bounded heap allocates an array of only 10 integers ($O(K)$ space)!',
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm063-l03-top-k-trace',
    title: 'Tracing Bounded Min-Heap on a Stream of Numbers',
    context: 'Finding the 3 highest scores in a continuous gaming session.',
    scenario: 'Stream: [7, 2, 9, 4, 8, 1, 10]. Find the 3 largest elements (K = 3).',
    steps: [
      {
        stepNumber: 1,
        title: 'Fill initial heap of size 3',
        action: 'Push 7, 2, 9 into min-heap',
        explanation: 'Min-heap array: [2, 7, 9]. Gatekeeper (root) is 2.',
        codeOrStructure: 'heap: [2, 7, 9]',
        expectedOutcome: 'Capacity K reached',
      },
      {
        stepNumber: 2,
        title: 'Process 4: 4 > root(2)',
        action: 'heappushpop(heap, 4)',
        explanation: '4 > 2, so 2 is evicted. 4 is inserted and sifted down. New heap: [4, 7, 9]. Gatekeeper is 4.',
        codeOrStructure: 'heap: [4, 7, 9]',
        expectedOutcome: '2 replaced by 4',
      },
      {
        stepNumber: 3,
        title: 'Process 8: 8 > root(4)',
        action: 'heappushpop(heap, 8)',
        explanation: '8 > 4, so 4 is evicted. 8 is inserted. New heap: [7, 8, 9]. Gatekeeper is 7.',
        codeOrStructure: 'heap: [7, 8, 9]',
        expectedOutcome: '4 replaced by 8',
      },
      {
        stepNumber: 4,
        title: 'Process 1: 1 <= root(7)',
        action: 'Discard 1 immediately',
        explanation: '1 is less than gatekeeper 7. Ignored in O(1) time without modifying heap!',
        codeOrStructure: 'heap: [7, 8, 9]',
        expectedOutcome: 'No change',
      },
      {
        stepNumber: 5,
        title: 'Process 10: 10 > root(7)',
        action: 'heappushpop(heap, 10)',
        explanation: '10 > 7, so 7 is evicted. 10 is inserted. Final heap: [8, 10, 9].',
        codeOrStructure: 'Final 3 largest: [8, 9, 10]',
        expectedOutcome: 'Top 3 extracted successfully',
      },
    ],
    takeaway: 'A min-heap of size K keeps the K largest elements by constantly evicting the weakest candidate.',
  },

  misconceptions: [
    {
      id: 'misc-cm063-l03-max-heap-for-max-elements',
      misconception: 'To find the K largest elements, you should use a max-heap.',
      reality: 'A max-heap puts the LARGEST element at the root. When a new number arrives, comparing it to the maximum tells you nothing about whether it beats the smallest of the top K! You must use a MIN-heap so the root is the minimum threshold (the gatekeeper).',
      whyItMatters: 'Using a max-heap forces you to store all N elements, losing the O(K) space advantage.',
    },
    {
      id: 'misc-cm063-l03-quickselect-always-better',
      misconception: 'Quickselect is always better than bounded heaps because its time complexity is O(N).',
      reality: 'Quickselect requires the entire dataset to reside in memory so it can swap elements in-place. If data arrives as an infinite stream or from a multi-gigabyte disk file, Quickselect is unusable. A bounded heap needs only O(K) memory.',
      whyItMatters: 'System architecture requires matching data constraints (streaming vs in-memory) to the right algorithm.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm063-l03',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Selecting Algorithm for Streaming Top-K',
    prompt:
      'You are building a real-time analytics microservice on an embedded IoT device with only 64 MB of RAM. The service monitors a continuous live network sensor stream of 50,000,000 packets per day and must constantly report the **Top 50** most frequent IP addresses.\n\nWhich algorithm is best suited for this streaming requirement?',
    options: [
      {
        id: 'opt-a',
        text: 'A bounded min-heap of size $K = 50$, using $O(K)$ constant auxiliary memory.',
        isCorrect: true,
        explanation:
          'Correct! A bounded min-heap stores only 50 IP counters in memory at any time ($O(K)$ space), easily fitting within 64 MB of RAM. It processes each arriving packet in at most $O(\\log 50) \\approx 6$ comparisons without needing to store the 50,000,000 packets.',
      },
      {
        id: 'opt-b',
        text: 'Quickselect, because it achieves $O(N)$ expected linear time.',
        isCorrect: false,
        explanation: 'Incorrect: Quickselect requires holding all 50,000,000 packets in memory simultaneously to partition them, causing an Out-Of-Memory crash on an embedded device.',
      },
      {
        id: 'opt-c',
        text: 'Full Timsort (`arr.sort()`), because it is implemented in C in Python.',
        isCorrect: false,
        explanation: 'Incorrect: Timsort requires storing all 50,000,000 items in an array, blowing past the 64 MB RAM limit.',
      },
      {
        id: 'opt-d',
        text: 'A max-heap storing all 50,000,000 packets.',
        isCorrect: false,
        explanation: 'Incorrect: An unbounded heap storing all N packets consumes O(N) memory, exhausting device RAM.',
      },
    ],
    hint: 'Consider the memory constraint: the device has only 64 MB of RAM and the stream has 50,000,000 items. Which algorithm requires only O(K) memory?',
    evidenceNote: 'Verifies selection of space-efficient bounded heaps for streaming data.',
    version: '1.0.0',
    answerKeyRevision: 'cm063l03-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm063-l03',
    title: 'Independent Practice: Finding the Kth Smallest Element',
    scenario:
      'You are asked to implement a function `find_kth_smallest(stream, k)` that finds the $K$-th smallest element from an incoming stream of numbers.',
    prompt:
      'To find the $K$-th **smallest** element using a bounded heap of size $K$, which heap type should be used and why?',
    options: [
      {
        id: 'p-opt-a',
        text: 'A **max-heap** of size $K$; the root holds the largest of the $K$ smallest elements, acting as the eviction threshold.',
        isCorrect: true,
        explanation:
          'Correct! By duality: to find the $K$ smallest elements, we maintain a max-heap of size $K$. The root of the max-heap is the greatest among the current $K$ smallest candidates. When a new number arrives, if it is smaller than the root, we evict the root and insert the new number. At the end, the root is exactly the $K$-th smallest element!',
      },
      {
        id: 'p-opt-b',
        text: 'A **min-heap** of size $K$; the root holds the smallest element overall.',
        isCorrect: false,
        explanation: 'Incorrect: In a min-heap, the root is the 1st smallest, which does not allow evicting numbers that are too large to be in the K smallest.',
      },
      {
        id: 'p-opt-c',
        text: 'A min-heap storing all $N$ elements.',
        isCorrect: false,
        explanation: 'Incorrect: Storing all N elements wastes O(N) memory instead of O(K).',
      },
      {
        id: 'p-opt-d',
        text: 'Heaps cannot be used to find the Kth smallest element.',
        isCorrect: false,
        explanation: 'Incorrect: Bounded heaps are the canonical data structure for Kth smallest selection.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Applies the dual bounded heap pattern: max-heap for K smallest elements.',
        'Identifies the root as the gatekeeper holding the maximum of the smallest subset.',
        'Contrasts bounded O(K) space with unconstrained O(N) memory allocation.',
      ],
      evidenceMethod: 'Heap selection duality and threshold eviction logic validation',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies comprehension of bounded heap duality for smallest vs largest selection.',
  },

  recap: {
    summaryPoints: [
      'Full sorting costs $O(N \\log N)$ time and $O(N)$ space; wasteful when $K \\ll N$.',
      'Bounded heap costs $O(N \\log K)$ time and strictly $O(K)$ space, ideal for streaming data.',
      'To find the $K$ largest elements, use a MIN-heap of size $K$ (root is the minimum gatekeeper).',
      'To find the $K$ smallest elements, use a MAX-heap of size $K$ (root is the maximum gatekeeper).',
      'Quickselect provides $O(N)$ expected time but requires full in-memory random access and has $O(N^2)$ worst case.',
    ],
    deliberatePracticePrompt:
      'Given the list [12, 3, 5, 7, 19, 1, 4, 26], trace finding the 3 largest numbers using a bounded min-heap of size 3 on paper.',
    nextSuggestedOutcome: {
      id: 'CM-064-L01',
      title: 'Represent graphs as adjacency lists',
      status: 'Planned Outcome',
    },
  },
}
