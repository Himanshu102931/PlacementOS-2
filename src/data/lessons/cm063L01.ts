import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM063_L01: LessonDefinition = {
  metadata: {
    id: 'CM-063-L01',
    moduleId: 'CM-063',
    moduleTitle: 'Heaps and priority',
    competencyId: 'DSA-09',
    competencyTitle: 'Implement heap insertion and extraction conceptually',
    title: 'Binary Heaps: Invariants, Array Indexing, Sift-Up, and Sift-Down',
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-062-L03',
        title: 'Tree Metrics & Structural Invariants: Depth, Height, Balance, and Edge Cases',
        status: 'satisfied',
        detail: 'Tree height and complete binary trees.',
      },
    ],
    learningObjectives: [
      'Define the complete binary tree structural property and the min-heap / max-heap ordering invariants.',
      'Map complete binary trees to zero-indexed arrays using the canonical indexing formulas: parent = floor((i-1)/2), left = 2i+1, right = 2i+2.',
      'Trace heap insertion using sift-up (bubble-up) in $O(\\log N)$ time.',
      'Trace root extraction (extract-min / extract-max) using sift-down (bubble-down) in $O(\\log N)$ time.',
      'Contrast heap organization with full sorting, recognizing that heaps are partially ordered, not globally sorted.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm063l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-063-L01',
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
        title: 'Williams, J. W. J. (1964). Algorithm 232: Heapsort',
        url: 'https://dl.acm.org/doi/10.1145/512274.512284',
        note: 'Original publication introducing binary heaps and in-place array indexing.',
      },
      {
        title: 'Cormen, Leiserson, Rivest, Stein (CLRS). Introduction to Algorithms (Chapter 6: Heapsort)',
        url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/',
        note: 'Authoritative treatment of heapify, sift-up, and sift-down mechanics.',
      },
    ],
  },

  epigraph: {
    quote: 'A heap does not waste time ordering the future; it only guarantees the best element right now.',
    citation: 'Algorithmic Efficiency Principle',
  },

  why: {
    context:
      'Many real-time systems do not need to sort millions of items completely. An operating system task scheduler only needs to know which process has highest priority next. A hospital emergency room only needs to treat the most critical patient next. Fully sorting an array costs $O(N \\log N)$, but a binary heap allows finding the extreme element in $O(1)$ and extracting it in $O(\\log N)$.',
    importance:
      'Binary heaps are elegant because they are logical complete binary trees stored compactly in standard contiguous arrays without any pointers! Understanding how sift-up and sift-down restore the heap invariant is essential for implementing priority queues, heapsort, and graph algorithms like Dijkstra and Prim.',
    successCriteria: [
      'Compute the array index of parent, left child, and right child for any zero-indexed position.',
      'Simulate inserting an element into a min-heap and sifting it up.',
      'Simulate extracting the root element from a min-heap and sifting down.',
      'Explain why heaps are partially ordered, not globally sorted.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic array indexing and swapping elements.',
      'Complete binary tree concept (all levels fully filled except possibly the last, which is filled from left to right).',
    ],
    reassurance:
      'Even though we talk about "trees", in code a heap is just a flat array with three simple arithmetic formulas.',
  },

  sections: [
    {
      id: 'sec-heap-invariants-array-mapping',
      title: '1. Complete Trees and Array Indexing',
      lead: 'A binary heap is a complete binary tree stored in an array without pointers.',
      paragraphs: [
        'A binary heap satisfies two strict rules:',
        '1. **Shape Property (Complete Binary Tree)**: Every level of the tree is completely filled, except possibly the last level, which is filled sequentially from left to right with no gaps.',
        '2. **Heap Property (Ordering Invariant)**:',
        '   - **Min-Heap**: For every node $i$ (other than root), $\\text{parent}(i) \\le \\text{child}(i)$. The minimum element is always at the root ($i=0$).',
        '   - **Max-Heap**: For every node $i$ (other than root), $\\text{parent}(i) \\ge \\text{child}(i)$. The maximum element is always at the root ($i=0$).',
        'Because a complete binary tree has zero gaps, we store it directly in a zero-indexed array `H` without pointer overhead:',
        '- **Parent of index $i$**: $\\lfloor (i - 1) / 2 \\rfloor$ (for $i > 0$).',
        '- **Left child of index $i$**: $2i + 1$.',
        '- **Right child of index $i$**: $2i + 2$.',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `# Zero-indexed array mapping formulas:
def parent(i: int) -> int:
    return (i - 1) // 2

def left_child(i: int) -> int:
    return 2 * i + 1

def right_child(i: int) -> int:
    return 2 * i + 2

# Example: Array [10, 20, 15, 30, 40]
# Index 0 (10) -> left child at 1 (20), right child at 2 (15)
# Index 1 (20) -> left child at 3 (30), right child at 4 (40)
# Index 4 (40) -> parent is (4 - 1) // 2 = 1 (20)`,
          caption: 'Array indexing arithmetic for zero-indexed binary heaps.',
        },
      ],
    },
    {
      id: 'sec-heap-insert-siftup',
      title: '2. Heap Insertion: Sift-Up (Bubble-Up)',
      lead: 'Insert new elements at the end of the array, then bubble them up until the heap invariant is restored.',
      paragraphs: [
        'To insert a new value into a min-heap without violating the complete tree shape:',
        '1. **Append to End**: Add the new value at index `len(H)`. This preserves the complete tree shape property.',
        '2. **Sift-Up**: Compare the new element with its parent. If the new element is smaller than its parent, swap them. Repeat this comparison up the tree until either:',
        '   - The element reaches the root ($i = 0$), or',
        '   - The parent is less than or equal to the element ($\text{parent} \\le \\text{element}$).',
        'Because a complete binary tree of $N$ nodes has height $\\lfloor \\log_2 N \\rfloor$, sift-up makes at most $O(\\log N)$ swaps.',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `def heap_push(heap: list[int], val: int) -> None:
    heap.append(val)
    i = len(heap) - 1
    # Sift-up:
    while i > 0:
        p = (i - 1) // 2
        if heap[i] < heap[p]:
            heap[i], heap[p] = heap[p], heap[i]
            i = p
        else:
            break`,
          caption: 'Min-heap push inserting an element and sifting up in O(log N) time.',
        },
      ],
    },
    {
      id: 'sec-heap-extract-siftdown',
      title: '3. Extracting the Root: Sift-Down (Bubble-Down)',
      lead: 'Extracting the root replaces it with the last leaf, then trickles the replacement down.',
      paragraphs: [
        'In a min-heap, the minimum element is always at index 0. To remove it without creating a hole:',
        '1. **Capture Minimum**: Save `H[0]`.',
        '2. **Move Last Leaf to Root**: Pop the last element of the array `H.pop()` and place it at index 0 (`H[0] = last_element`).',
        '3. **Sift-Down**: Compare the new root with its children. To satisfy the min-heap property, find the *smaller* of the left and right children. If the parent is greater than the smaller child, swap them. Repeat this process down the tree until:',
        '   - The element has no children (is a leaf), or',
        '   - The element is smaller than or equal to both of its children.',
        'Sift-down also takes at most height $\\lfloor \\log_2 N \\rfloor$ steps, giving $O(\\log N)$ time.',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `def heap_pop(heap: list[int]) -> int:
    if not heap:
        raise IndexError("pop from empty heap")
    if len(heap) == 1:
        return heap.pop()

    min_val = heap[0]
    heap[0] = heap.pop()  # Move last leaf to root
    i = 0
    n = len(heap)

    # Sift-down:
    while True:
        left = 2 * i + 1
        right = 2 * i + 2
        smallest = i

        if left < n and heap[left] < heap[smallest]:
            smallest = left
        if right < n and heap[right] < heap[smallest]:
            smallest = right

        if smallest != i:
            heap[i], heap[smallest] = heap[smallest], heap[i]
            i = smallest
        else:
            break

    return min_val`,
          caption: 'Extract-min implementation with sift-down restoration in O(log N) time.',
        },
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm063-l01-trace-heap',
    title: 'Tracing Insertion and Extraction on a Min-Heap',
    context: 'Managing an emergency room priority intake system.',
    scenario: 'Start with min-heap [10, 20, 15, 30, 40]. Trace inserting 5, then trace extracting the minimum.',
    steps: [
      {
        stepNumber: 1,
        title: 'Insert 5 at the end',
        action: 'Append 5 to index 5',
        explanation: 'Array becomes [10, 20, 15, 30, 40, 5]. Index 5 has parent at index (5 - 1) // 2 = 2 (value 15).',
        codeOrStructure: '[10, 20, 15, 30, 40, 5]',
        expectedOutcome: 'Appended at end',
      },
      {
        stepNumber: 2,
        title: 'Sift-up 5',
        action: 'Swap with parent 15, then root 10',
        explanation: '5 < 15 -> swap -> [10, 20, 5, 30, 40, 15]. Now 5 is at index 2. Parent of 2 is (2 - 1) // 2 = 0 (value 10). 5 < 10 -> swap -> [5, 20, 10, 30, 40, 15]. 5 reached index 0 (root). Sift-up terminates.',
        codeOrStructure: '[5, 20, 10, 30, 40, 15]',
        expectedOutcome: '5 is new root',
      },
      {
        stepNumber: 3,
        title: 'Extract root 5',
        action: 'Swap with last leaf 15 and pop',
        explanation: 'Extract 5. Move last leaf 15 to index 0: [15, 20, 10, 30, 40]. Sift-down 15: children are index 1 (20) and index 2 (10). Smaller child is 10 at index 2. 15 > 10 -> swap with 10 -> [10, 20, 15, 30, 40]. At index 2, left child would be 2*2 + 1 = 5 (out of bounds). Terminate!',
        codeOrStructure: '[10, 20, 15, 30, 40]',
        expectedOutcome: 'Heap invariant restored',
      },
    ],
    takeaway: 'Insertion and extraction preserve the complete tree shape while maintaining the heap ordering invariant in O(log N) time.',
  },

  misconceptions: [
    {
      id: 'misc-cm063-l01-heap-is-sorted',
      misconception: 'A binary heap array is completely sorted in ascending or descending order.',
      reality: 'A heap is only PARTIALLY ordered. The only guarantee is that a parent is smaller than (or equal to) its children. Sibling nodes have no ordering relation with each other. In min-heap `[5, 20, 10]`, index 1 (20) is greater than index 2 (10).',
      whyItMatters: 'Assuming an array is sorted just because it is a valid heap leads to incorrect linear search and binary search attempts.',
    },
    {
      id: 'misc-cm063-l01-siftdown-swap-any-child',
      misconception: 'During sift-down, you can swap the parent with whichever child violates the condition first.',
      reality: 'You MUST swap with the SMALLEST child in a min-heap (or LARGEST in a max-heap). If you swapped with the larger child, that larger child would become the parent of the smaller child, immediately breaking the min-heap invariant!',
      whyItMatters: 'Swapping with the wrong child corrupts heap ordering.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm063-l01',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Calculating Heap Array Relationships',
    prompt:
      'In a zero-indexed array representation of a binary heap, an element is stored at index `i = 6`.\n\nWhat are the array index of its **parent** and the array index of its **left child**?',
    options: [
      {
        id: 'opt-a',
        text: 'Parent index = 2, Left child index = 13',
        isCorrect: true,
        explanation:
          'Correct! Parent is floor((i - 1) / 2) = floor((6 - 1) / 2) = floor(2.5) = 2. Left child is 2*i + 1 = 2*6 + 1 = 13.',
      },
      {
        id: 'opt-b',
        text: 'Parent index = 3, Left child index = 12',
        isCorrect: false,
        explanation: 'Incorrect: floor((6 - 1) / 2) is 2, not 3.',
      },
      {
        id: 'opt-c',
        text: 'Parent index = 2, Left child index = 14',
        isCorrect: false,
        explanation: 'Incorrect: Index 14 is the right child (2*6 + 2), not the left child.',
      },
      {
        id: 'opt-d',
        text: 'Parent index = 3, Left child index = 13',
        isCorrect: false,
        explanation: 'Incorrect: Parent index formula is floor((i - 1) / 2), which yields 2.',
      },
    ],
    hint: 'Use the zero-indexed formulas: parent = (i - 1) // 2 and left child = 2 * i + 1.',
    evidenceNote: 'Verifies correct arithmetic mapping between tree nodes and array indices in heaps.',
    version: '1.0.0',
    answerKeyRevision: 'cm063l01-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm063-l01',
    title: 'Independent Practice: Tracing Sift-Up on Insertion',
    scenario:
      'You are maintaining an event logging buffer stored as a zero-indexed min-heap. The current heap array is `[4, 8, 12, 16, 20]`. A new log event with timestamp `6` arrives and is inserted using standard heap push.',
    prompt:
      'What is the final state of the heap array after `6` is inserted and sift-up finishes?',
    options: [
      {
        id: 'p-opt-a',
        text: '`[4, 8, 6, 16, 20, 12]`',
        isCorrect: true,
        explanation:
          'Correct! 1) Append 6 at index 5: `[4, 8, 12, 16, 20, 6]`. 2) Parent of index 5 is (5 - 1) // 2 = 2 (value 12). Since 6 < 12, swap: `[4, 8, 6, 16, 20, 12]`. 3) 6 is now at index 2. Parent of index 2 is (2 - 1) // 2 = 0 (value 4). Since 6 >= 4, the min-heap invariant holds and sift-up stops.',
      },
      {
        id: 'p-opt-b',
        text: '`[4, 6, 8, 12, 16, 20]`',
        isCorrect: false,
        explanation: 'Incorrect: A heap does not sort the entire array; it only swaps along the parent path.',
      },
      {
        id: 'p-opt-c',
        text: '`[6, 4, 8, 12, 16, 20]`',
        isCorrect: false,
        explanation: 'Incorrect: 6 is greater than 4, so it does not swap with root 4.',
      },
      {
        id: 'p-opt-d',
        text: '`[4, 8, 12, 16, 20, 6]`',
        isCorrect: false,
        explanation: 'Incorrect: 6 is smaller than its parent 12, so sift-up cannot terminate without swapping.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Appends new element at the end of the array to maintain complete tree shape.',
        'Computes parent index accurately using integer division.',
        'Performs sift-up swaps strictly along the ancestor path until invariant is satisfied.',
      ],
      evidenceMethod: 'Heap insertion array trace and sift-up invariant verification',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies algorithmic tracing of heap insertion and sift-up.',
  },

  recap: {
    summaryPoints: [
      'A binary heap is a complete binary tree satisfying the heap property (parent <= child for min-heap).',
      'Heaps are stored in contiguous zero-indexed arrays: parent = (i-1)//2, left = 2i+1, right = 2i+2.',
      'Insertion appends to the end and sifts up in $O(\\log N)$ time.',
      'Extraction removes the root, moves the last leaf to the root, and sifts down in $O(\\log N)$ time.',
      'Heaps are partially ordered, not globally sorted, providing extreme efficiency for priority tracking.',
    ],
    deliberatePracticePrompt:
      'Starting with an empty min-heap, insert the numbers [15, 10, 20, 5, 8] one by one. Draw the array after each insertion.',
    nextSuggestedOutcome: {
      id: 'CM-063-L02',
      title: 'Use a priority queue for ordered processing',
      status: 'Planned Outcome',
    },
  },
}
