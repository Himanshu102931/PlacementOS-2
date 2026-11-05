import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM056_L01: LessonDefinition = {
  metadata: {
    id: 'CM-056-L01',
    moduleId: 'CM-056',
    moduleTitle: 'Collections and complexity',
    competencyId: 'DSA-01',
    competencyTitle: 'Compare core data structure operations and costs',
    title: 'Comparing Core Data Structure Operations and Complexity Costs',
    family: 'DSA',
    level: 'Absolute Beginner',
    estimatedMinutes: 25,
    estimatedMinutesLabel: '20–25 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-057-L01',
        title: 'Traverse an array or string within legal bounds',
        status: 'satisfied',
        detail: 'Understanding 0-indexed memory buffers and sequential traversal loops.',
      },
    ],
    learningObjectives: [
      'Define Big-O asymptotic notations: O(1), O(log n), O(n), and O(n^2).',
      'Compare time complexities for Access, Search, Insert, and Delete across Arrays, Linked Lists, Hash Tables, and Binary Search Trees.',
      'Explain the memory layout differences between contiguous buffers (arrays) and node-pointer chains (linked lists).',
      'Identify why "O(1) insertion" in linked lists often requires O(n) traversal to locate the insertion target.',
      'Select the appropriate data structure given specific access, search, and insertion workload constraints.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm056l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-056-L01',
      sourceDocumentRef: 'docs/research-baseline/02_SPECIFICATIONS/data/CURRICULUM_427_LEAF_OUTLINES.csv',
      authoringMethod: 'structured_manual',
      license: 'CC-BY-4.0 (Original Educational Material)',
      rightsAttribution: 'PlacementOS Curriculum Working Group',
    },
    lastReviewed: '2026-11-03',
    author: 'PlacementOS Curriculum Working Group',
    license: 'CC-BY-4.0 (Original Educational Material)',
    references: [
      {
        title: 'Introduction to Algorithms (Cormen, Leiserson, Rivest, Stein - CLRS)',
        url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/',
        note: 'Part III: Data Structures (Elementary Data Structures, Hash Tables, Binary Search Trees).',
      },
      {
        title: 'Algorithms, 4th Edition (Sedgewick & Wayne)',
        url: 'https://algs4.cs.princeton.edu/13stacks/',
        note: 'Analysis of algorithms, memory representation of arrays versus linked data structures.',
      },
    ],
  },

  epigraph: {
    quote: 'Bad programmers worry about the code. Good programmers worry about data structures and their relationships.',
    citation: 'Linus Torvalds',
  },

  why: {
    context:
      'In computer science and placement coding interviews, you will rarely be asked to reinvent a data structure from scratch. Instead, you are tested on choosing the right tool for the job. Choosing the wrong collection can cause an algorithm that handles 1,000 items in milliseconds to grind to a halt on 100,000 items.',
    importance:
      'Every major system component—from database indexes (B-Trees) to cache layers (Hash Maps) and audio buffers (Queues)—depends on matching data structure operational trade-offs to workload requirements.',
    successCriteria: [
      'Identify the time complexity for indexing an array versus a linked list.',
      'Explain why hash tables achieve O(1) average lookup while arrays require O(n) value searches.',
      'State the trade-off between contiguous memory locality and pointer-based flexibility.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Understanding of sequential loops and arrays.',
      'Basic familiarity with powers of 2 and linear scaling.',
    ],
    reassurance:
      'Data structure complexity is not about intimidating calculus. It is simple common sense about how many physical steps the computer must take to find or move data.',
  },

  sections: [
    {
      id: 'sec-big-o-primitives',
      title: '1. Big-O Complexity: Measuring How Operations Scale',
      lead: 'Big-O notation describes how execution time or memory space grows as the input size n increases.',
      paragraphs: [
        'Rather than measuring runtime in seconds (which varies depending on CPU speed), computer scientists evaluate algorithms using **asymptotic Big-O notation**.\n- **$O(1)$ Constant Time**: The operation takes the exact same number of steps regardless of whether $n$ is 10 or 10,000,000 (e.g. jumping directly to an array index).\n- **$O(\\log n)$ Logarithmic Time**: The problem is halved at each step (e.g. binary search on a sorted phone book). For $n = 1,000,000$, $\\log_2(n) \\approx 20$ operations.\n- **$O(n)$ Linear Time**: Runtime scales proportionally with input size. Scanning an unsorted list of $n$ elements takes $n$ checks.\n- **$O(n^2)$ Quadratic Time**: Nested loops where processing each item requires examining all other items (e.g. naive bubble sort).',
      ],
      keyTerms: [
        {
          term: 'Big-O Notation',
          definition: 'A mathematical notation describing the upper bound of an algorithm\'s runtime or space requirements as input size n grows to infinity.',
        },
        {
          term: 'Constant Time $O(1)$',
          definition: 'An operation whose execution duration does not depend on the number of elements stored in the data structure.',
        },
      ],
    },
    {
      id: 'sec-arrays-vs-linked-lists',
      title: '2. Arrays vs. Linked Lists: Contiguity vs. Pointers',
      lead: 'The fundamental trade-off between contiguous buffers and pointer-linked nodes.',
      paragraphs: [
        '**Dynamic Arrays (Vectors)**:\n- **Access**: $O(1)$ instant random access by index via formula `base_address + index * element_size`.\n- **Search**: $O(n)$ linear scan (unless sorted, which allows $O(\\log n)$ binary search).\n- **Insertion/Deletion**: $O(n)$ in general. Inserting at the beginning requires shifting all $n$ subsequent elements rightward in memory by one slot. Appending at the end is $O(1)$ amortized.\n- **Hardware Advantage**: Elements sit side-by-side in contiguous RAM, making arrays blazing fast on modern CPU cache lines.',
        '**Linked Lists**:\n- **Access**: $O(n)$. Because nodes are scattered randomly across heap memory, you cannot jump to index 5 without traversing through nodes 0 -> 1 -> 2 -> 3 -> 4.\n- **Search**: $O(n)$ linear traversal.\n- **Insertion/Deletion**: $O(1)$ *if you already hold a pointer to the target node*, because only two memory pointers need to be updated. However, finding that node first takes $O(n)$!',
        '**Memory Overhead**: Each linked list node requires additional pointer bytes (4 or 8 bytes per link), consuming substantially more total memory than a compact flat array.',
      ],
      keyTerms: [
        {
          term: 'Contiguous Memory Buffer',
          definition: 'A solid, uninterrupted block of sequential memory addresses used by arrays for constant-time indexing and CPU cache locality.',
        },
        {
          term: 'Pointer Chasing',
          definition: 'The performance penalty of repeatedly traversing scattered memory addresses in heap memory via references or pointers.',
        },
      ],
    },
    {
      id: 'sec-hash-tables-and-trees',
      title: '3. Hash Tables and Binary Search Trees',
      lead: 'Advanced structures provide faster search, retrieval, and sorting guarantees.',
      paragraphs: [
        '**Hash Tables (Hash Maps / Dictionaries)**:\n- Use a **hash function** to convert an arbitrary key (like `"user_102"`) into an array bucket index.\n- **Average Cost**: $O(1)$ constant time for Search, Insert, and Delete by key.\n- **Worst Case**: $O(n)$ if all keys hash to the same bucket (hash collisions), though modern balanced hashing makes this rare.\n- **Limitation**: Keys are unordered. You cannot ask for "the minimum key" or "the next sorted element" without scanning all entries.',
        '**Binary Search Trees (BST)**:\n- Nodes maintain the invariant: all left descendants are smaller than the node, and all right descendants are larger.\n- **Balanced Trees (AVL, Red-Black)**: Guarantee $O(\\log n)$ Search, Insertion, and Deletion while keeping elements in sorted order.\n- **Unbalanced Worst Case**: If items are inserted in sorted order (1, 2, 3, 4, 5), an unmanaged BST degenerates into an $O(n)$ linked list.',
      ],
      keyTerms: [
        {
          term: 'Hash Function',
          definition: 'An algorithm that computes a fixed-size integer index from arbitrary key data.',
        },
        {
          term: 'Binary Search Tree (BST)',
          definition: 'A hierarchical node-based data structure where each node has at most two children, maintaining sorted order between left and right subtrees.',
        },
      ],
    },
  ],

  diagram: {
    id: 'dia-cm056l01-matrix',
    title: 'Data Structure Complexity Comparison Matrix',
    type: 'ascii-flow',
    content: `
+-------------------+------------+------------+------------+------------+--------------------+
| DATA STRUCTURE    | ACCESS     | SEARCH     | INSERTION  | DELETION   | MEMORY / CACHE     |
+-------------------+------------+------------+------------+------------+--------------------+
| Array (Static)    | O(1)       | O(n)       | N/A (Fixed)| N/A (Fixed)| Minimal, Best Cache|
| Dynamic Array     | O(1)       | O(n)       | O(n)       | O(n)       | Contiguous, Fast   |
| Singly Linked List| O(n)       | O(n)       | O(1)*      | O(1)*      | Extra pointer/node |
| Hash Table (Avg)  | N/A (Key)  | O(1) [Avg] | O(1) [Avg] | O(1) [Avg] | Bucket load factor |
| Balanced BST      | O(log n)   | O(log n)   | O(log n)   | O(log n)   | 2 pointers/node    |
+-------------------+------------+------------+------------+------------+--------------------+
* Note: Linked list insertion is O(1) only when holding the exact node reference; finding it takes O(n).
`,
    caption: 'Figure: Time complexity trade-offs across common foundational data structures.',
  },

  workedExample: {
    id: 'ex-cm056l01-array-indexing',
    title: 'Worked Example: Mathematical Address Resolution in Contiguous Buffers',
    context: 'Understanding why array index access operates in strictly O(1) time.',
    scenario: 'An array of 64-bit integers starts at memory address 1000. Access element at index 450.',
    steps: [
      {
        stepNumber: 1,
        title: 'Determine Base Address and Element Size',
        action: 'Identify base pointer and element byte width.',
        explanation: 'Base address = 1000; 64-bit integer = 8 bytes per slot.',
        codeOrStructure: 'base = 1000, size = 8 bytes',
        expectedOutcome: 'Constants configured for CPU address computation.',
      },
      {
        stepNumber: 2,
        title: 'Apply Offset Arithmetic Formula',
        action: 'Calculate memory address: base + (index * size).',
        explanation: '1000 + (450 * 8) = 1000 + 3600 = 4600.',
        codeOrStructure: 'target_address = 1000 + 3600 = 4600',
        expectedOutcome: 'Target address computed in 1 single instruction cycle.',
      },
      {
        stepNumber: 3,
        title: 'Contrast with Linked List Traversal',
        action: 'Compare against traversing a singly linked list to node 450.',
        explanation: 'A linked list requires following 450 consecutive heap memory pointers: 450 sequential hops.',
        codeOrStructure: 'Linked List: 450 pointer dereferences (O(n))',
        expectedOutcome: 'Direct proof of O(1) array access versus O(n) linked list traversal.',
      },
    ],
    takeaway: 'Arrays achieve O(1) access because contiguous physical memory allows direct mathematical address calculation.',
  },

  misconceptions: [
    {
      id: 'misc-cm056l01-1',
      misconception: 'Linked lists have O(1) insertion, making them always faster for inserting items than arrays.',
      reality: 'Inserting into an arbitrary position in a linked list requires traversing to that position first, which costs O(n) steps. Only insertions at a known node reference (like the head) are O(1).',
      whyItMatters: 'Believing linked lists are faster everywhere leads to poor data structure selection and memory fragmentation.',
    },
    {
      id: 'misc-cm056l01-2',
      misconception: 'Hash tables guarantee O(1) time in all possible scenarios.',
      reality: 'Hash tables achieve O(1) time on average. In the worst case where multiple keys hash to identical buckets (hash collisions), operations degrade to O(n).',
      whyItMatters: 'Designing systems resilient to worst-case load requires understanding collision resolution and load factors.',
    },
    {
      id: 'misc-cm056l01-3',
      misconception: 'Big-O notation tells you the exact number of seconds a program will take to run.',
      reality: 'Big-O describes how runtime or space scales as input size grows to infinity, ignoring constant factors and hardware speed.',
      whyItMatters: 'On small inputs, an O(n) array scan can easily outperform an O(log n) tree due to hardware cache locality.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm056-l01',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-03',
    title: 'Guided Understanding Check: Contiguous Index Access Complexity',
    prompt:
      'Which data structure allows accessing an element at a known numerical index (e.g. index 450) in strictly $O(1)$ constant time?',
    options: [
      {
        id: 'opt-a',
        text: 'Array (Contiguous Buffer)',
        isCorrect: true,
        explanation: 'Correct! Arrays use simple base address arithmetic (`base + index * size`) to jump to any index in $O(1)$ constant time.',
      },
      {
        id: 'opt-b',
        text: 'Singly Linked List',
        isCorrect: false,
        explanation: 'Incorrect: A linked list must traverse each node from head sequentially, taking $O(n)$ steps.',
      },
      {
        id: 'opt-c',
        text: 'Binary Search Tree',
        isCorrect: false,
        explanation: 'Incorrect: Finding the k-th element in a tree requires logarithmic $O(\\log n)$ traversal.',
      },
      {
        id: 'opt-d',
        text: 'Stack using linked nodes',
        isCorrect: false,
        explanation: 'Incorrect: Stacks only provide access to the top element; accessing arbitrary interior elements requires popping $O(n)$ items.',
      },
    ],
    hint: 'Think about which structure stores its elements directly side-by-side in physical RAM.',
    evidenceNote:
      'Educational Check: Formative self-check evaluated in memory for immediate feedback. Does not award persistent mastery credit or modify stored evidence.',
  },



  independentPractice: {
    id: 'prac-cm056l01-1',
    rubricRevision: '2026-11-03',
    title: 'Independent Practice: Architecture and Data Structure Selection',
    scenario:
      'You are designing a high-throughput user session registry for an API gateway that handles 50,000 requests per second. Each incoming request carries a unique `session_token` string (e.g., `"sess_9f81a7b"`).\n\nRequirements:\n1. Look up user permissions associated with `session_token` in $O(1)$ average time.\n2. Add new user sessions in $O(1)$ average time.\n3. Delete expired sessions by token in $O(1)$ average time.\n4. Sequential ordered traversal is NOT needed.\n\nWhich data structure best fits these architectural constraints?',
    codeSnippet: 'Requirements:\n- Key: String token\n- Search: O(1) average\n- Insert: O(1) average\n- Delete: O(1) average\n- Ordering: Unnecessary',
    prompt:
      'Select the optimal data structure for this workload.',
    options: [
      {
        id: 'p-opt-a',
        text: 'A Hash Table (Hash Map / Key-Value Dictionary)',
        isCorrect: true,
        explanation:
          'Correct! A Hash Table achieves $O(1)$ average time for key-based search, insertion, and deletion. Because sorted order is not required, it is the optimal choice.',
      },
      {
        id: 'p-opt-b',
        text: 'A Sorted Array with Binary Search',
        isCorrect: false,
        explanation:
          'Incorrect: While search is $O(\\log n)$, inserting or deleting tokens requires shifting elements in $O(n)$ time, which would bottleneck at 50,000 req/s.',
      },
      {
        id: 'p-opt-c',
        text: 'A Singly Linked List',
        isCorrect: false,
        explanation:
          'Incorrect: Searching for a token requires $O(n)$ linear traversal across all active sessions.',
      },
      {
        id: 'p-opt-d',
        text: 'A Fixed-Size Circular Buffer',
        isCorrect: false,
        explanation:
          'Incorrect: Circular buffers are designed for FIFO queues, not key-value token lookups.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Matches architectural requirements ($O(1)$ key lookup, insertion, deletion) to Hash Table characteristics.',
        'Rejects sorted arrays due to $O(n)$ insertion/deletion shifting bottlenecks.',
        'Rejects linked lists due to $O(n)$ search traversal penalty.',
      ],
      evidenceMethod: 'Unfamiliar worked response with conceptual justification rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Educational Practice: Evaluated in memory for learner self-reflection. Verified independent evidence is recorded through persistent local events in later milestones.',
  },

  recap: {
    summaryPoints: [
      'Big-O notation quantifies how runtime and space scale as input size $n$ increases.',
      'Arrays provide $O(1)$ index access and cache locality, but arbitrary insertions/deletions take $O(n)$.',
      'Linked lists require $O(n)$ traversal to reach interior nodes, but insert in $O(1)$ given a node reference.',
      'Hash tables provide $O(1)$ average key lookups, insertions, and deletions, but do not maintain order.',
      'Balanced BSTs guarantee $O(\\log n)$ operations while maintaining strictly sorted keys.',
    ],
    deliberatePracticePrompt:
      'Sketch a comparison table on paper with the four operations (Access, Search, Insert, Delete) for an Array vs Hash Table. Explain to a peer why array index access is faster than linked list access.',
    nextSuggestedOutcome: {
      id: 'CM-070-L01',
      title: 'Compute ratios, averages and percent changes',
      status: 'Published Lesson',
    },
  },
}
