import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM061_L02: LessonDefinition = {
  metadata: {
    id: 'CM-061-L02',
    moduleId: 'CM-061',
    moduleTitle: 'Lists, stacks and queues',
    competencyId: 'DSA-07',
    competencyTitle: 'Use linked structures and explain pointer updates',
    title: 'Linked Structures: Node Pointers, Memory Discontinuity, and Pointer Updates',
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-061-L01',
        title: 'Linear Data Structures: Implementing Stack (LIFO) and Queue (FIFO) Operations',
        status: 'satisfied',
        detail: 'Stack and queue fundamentals.',
      },
    ],
    learningObjectives: [
      'Define a linked structure as a sequence of independent node objects connected by memory pointers/references.',
      'Contrast contiguous array memory (cache locality, $O(1)$ random access by index) with discontinuous linked memory ($O(N)$ traversal).',
      'Execute step-by-step pointer updates for singly linked list insertion (at head, tail, and intermediate positions).',
      'Execute step-by-step pointer updates for node deletion without losing references or causing memory leaks.',
      'Implement in-place linked list reversal by manipulating three pointers: prev, current, and next.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm061l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-061-L02',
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
        title: 'Cormen, Leiserson, Rivest, Stein (CLRS). Introduction to Algorithms (Chapter 10: Linked Lists)',
        url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/',
        note: 'Authoritative algorithmic reference on singly and doubly linked list pointer manipulations.',
      },
      {
        title: 'Sedgewick & Wayne. Algorithms (4th Edition, Section 1.3: Bags, Queues, and Stacks)',
        url: 'https://algs4.cs.princeton.edu/13stacks/',
        note: 'Visual diagrams of node memory links, pointer updates, and boundary conditions.',
      },
    ],
  },

  epigraph: {
    quote: 'In an array, memory is a continuous highway. In a linked list, memory is a treasure hunt: each clue points you to where the next treasure is buried.',
    citation: 'Computer Architecture and Data Structure Maxim',
  },

  why: {
    context:
      'Dynamic arrays (like Python lists) store items in one contiguous chunk of memory. When arrays grow, they must allocate a larger block and copy all elements over. Linked structures take a completely different architectural approach: each item lives in its own node anywhere in RAM, connected solely by reference pointers.',
    importance:
      'Understanding linked structures is the gateway to mastering trees, graphs, LRU caches, memory allocators, and operating system kernels. Furthermore, pointer update bugs (accidentally severing a list and losing data) are classic technical interview hurdles.',
    successCriteria: [
      'Draw and trace node pointers during linked list insertions and deletions.',
      'Explain why linked lists allow $O(1)$ insertions at the head without memory shifting.',
      'Implement in-place singly linked list reversal using `prev`, `curr`, and `next` pointers.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Object references in Python: assigning `a = b` points `a` to the same object in memory as `b`.',
      'Classes with attributes (`self.val`, `self.next`).',
    ],
    reassurance:
      'Pointer manipulation can feel slippery at first. We will follow a strict rule: never overwrite a pointer until you have saved a reference to whatever it was pointing to!',
  },

  sections: [
    {
      id: 'sec-contiguous-vs-linked',
      title: '1. Contiguous Arrays vs. Discontinuous Linked Nodes',
      lead: 'Arrays sacrifice insertion flexibility for instant index lookups; linked lists do the exact opposite.',
      paragraphs: [
        'To understand linked structures, compare their physical memory layout with arrays:',
        '- **Contiguous Array (Python `list`)**: Elements are placed side-by-side in adjacent RAM addresses. Because memory is contiguous, calculating the address of element index $i$ takes a single CPU addition: $\\text{address} = \\text{base} + i \\times \\text{element\\_size}$. This gives $O(1)$ instant random access. However, inserting at the front forces shifting all $N$ elements ($O(N)$ time).',
        '- **Linked Structure (Singly Linked List)**: Each element is wrapped inside a **`Node`** containing two fields: `val` (the payload data) and `next` (a pointer/reference to the next Node object). Nodes can be scattered anywhere in RAM.',
        'Because nodes are not indexed contiguously, accessing the 100th element requires starting at `head` and following 100 pointers ($O(N)$ time). However, inserting a new node at the `head` takes $O(1)$ time—simply point the new node to `head` and reassign `head`!',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next  # Reference to the next ListNode (or None)

# Creating a 3-node list: 10 -> 20 -> 30 -> None
node3 = ListNode(30)
node2 = ListNode(20, node3)
head = ListNode(10, node2)

# Traversing the linked list:
curr = head
while curr is not None:
    print(curr.val)
    curr = curr.next  # Advance pointer to next node`,
          caption: 'Basic Node definition and linear traversal in Python.',
        },
      ],
    },
    {
      id: 'sec-pointer-updates-insert-delete',
      title: '2. Pointer Updates: Insertion and Deletion Mechanics',
      lead: 'The cardinal rule of pointer updates: always connect the new node before severing the old link.',
      paragraphs: [
        'Suppose you have `A -> B -> C` and want to insert node `X` between `A` and `B`:',
        '**The Fatal Mistake**: If you immediately write `A.next = X`, you have overwritten `A`\'s pointer to `B`! `B` and `C` are now lost in memory forever (an orphaned chain / memory leak).',
        '**The Correct 2-Step Sequence**:',
        '1. **Step 1**: Point the new node to the downstream node: `X.next = A.next` (now `X` points to `B`).',
        '2. **Step 2**: Point the upstream node to the new node: `A.next = X` (now `A` points to `X`, forming `A -> X -> B -> C`).',
        '**Deleting a Node**:',
        'To delete node `B` from `A -> B -> C`, we bypass it: `A.next = A.next.next` (pointing `A` directly to `C`). In Python, because nothing references `B` anymore, Python\'s automatic garbage collector frees `B` from memory.',
      ],
      callout: {
        type: 'warning',
        title: 'Golden Rule of Pointer Updates',
        content:
          'Always link the new node to its successor BEFORE modifying the predecessor\'s next pointer. If you change predecessor.next first, you lose access to the rest of the list.',
      },
    },
    {
      id: 'sec-reversing-linked-list',
      title: '3. Reversing a Linked List In-Place (The Three-Pointer Algorithm)',
      lead: 'Reversing a linked list requires three sliding pointers: prev, curr, and next_temp.',
      paragraphs: [
        'Reversing a singly linked list `1 -> 2 -> 3 -> None` into `3 -> 2 -> 1 -> None` in-place (without creating new nodes) is a foundational algorithm.',
        'We maintain three pointers that advance together along the list:',
        '- `prev`: points to the reversed chain (initially `None`).',
        '- `curr`: points to the node we are currently flipping (initially `head`).',
        '- `next_temp`: temporarily saves `curr.next` before we overwrite it.',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `def reverse_linked_list(head: ListNode | None) -> ListNode | None:
    prev = None
    curr = head

    while curr is not None:
        # 1. Save the next node before breaking the link:
        next_temp = curr.next

        # 2. Reverse the pointer:
        curr.next = prev

        # 3. Advance pointers forward:
        prev = curr
        curr = next_temp

    # prev is now the new head of the reversed list:
    return prev`,
          caption: 'In-place singly linked list reversal with O(N) time and O(1) space.',
        },
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm061-l02-trace-reversal',
    title: 'Tracing Reversal of a 3-Node List',
    context: 'Understanding pointer states during in-place linked list reversal.',
    scenario: 'Trace reverse_linked_list on: 1 -> 2 -> 3 -> None.',
    steps: [
      {
        stepNumber: 1,
        title: 'Initial State',
        action: 'Setup pointers',
        explanation: 'prev = None, curr = Node(1). next_temp = None.',
        codeOrStructure: 'prev: None, curr: 1 -> 2 -> 3',
        expectedOutcome: 'Initialized',
      },
      {
        stepNumber: 2,
        title: 'Iteration 1 (Processing Node 1)',
        action: 'Flip Node 1 pointer',
        explanation: 'next_temp = Node(2). curr.next = prev (None). prev = Node(1). curr = Node(2). List state: 1 -> None.',
        codeOrStructure: 'Node(1).next = None; prev = 1; curr = 2',
        expectedOutcome: 'Node 1 is now tail',
      },
      {
        stepNumber: 3,
        title: 'Iteration 2 (Processing Node 2)',
        action: 'Flip Node 2 pointer',
        explanation: 'next_temp = Node(3). curr.next = prev (Node 1). prev = Node(2). curr = Node(3). List state: 2 -> 1 -> None.',
        codeOrStructure: 'Node(2).next = 1; prev = 2; curr = 3',
        expectedOutcome: 'Node 2 points to Node 1',
      },
      {
        stepNumber: 4,
        title: 'Iteration 3 & Return',
        action: 'Flip Node 3 pointer and terminate',
        explanation: 'next_temp = None. curr.next = prev (Node 2). prev = Node(3). curr = None. Loop terminates. Return prev (Node 3). Result: 3 -> 2 -> 1 -> None.',
        codeOrStructure: 'Node(3).next = 2; return prev',
        expectedOutcome: 'Entire list reversed in-place',
      },
    ],
    takeaway: 'Three pointers (prev, curr, next_temp) allow safe in-place pointer reversal without losing references.',
  },

  misconceptions: [
    {
      id: 'misc-cm061-l02-arrays-always-better',
      misconception: 'Linked lists are always slower than arrays in practice.',
      reality: 'While arrays have superior CPU cache locality for sequential scans, linked structures shine when you need guaranteed O(1) worst-case insertions and deletions at arbitrary positions once a node reference is held (e.g. implementing LRU caches with doubly linked lists).',
      whyItMatters: 'Recognize the performance trade-offs: arrays excel at random access; linked lists excel at pointer-splicing without element shifting.',
    },
    {
      id: 'misc-cm061-l02-lose-head',
      misconception: 'Assigning curr = curr.next modifies the original list structure.',
      reality: 'curr is just a reference variable holding the memory address of a node. Moving curr along the list (curr = curr.next) does NOT alter any node. Only assigning to curr.next (curr.next = ...) mutates the linked structure.',
      whyItMatters: 'Distinguish between traversing an existing chain and mutating pointer links.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm061-l02',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Identifying Pointer Update Sequences',
    prompt:
      'Given a singly linked list where `nodeA.next` currently points to `nodeB`: `nodeA -> nodeB`.\n\nYou want to insert a new node `nodeNew` between `nodeA` and `nodeB`. Which of the following two-line code sequences correctly completes the insertion without losing access to `nodeB`?',
    options: [
      {
        id: 'opt-a',
        text: '```python\nnodeA.next = nodeNew\nnodeNew.next = nodeB\n```',
        isCorrect: false,
        explanation: 'Incorrect: If you run `nodeA.next = nodeNew` first, and you only had access to `nodeB` via `nodeA.next`, you have severed your link to `nodeB` before saving it!',
      },
      {
        id: 'opt-b',
        text: '```python\nnodeNew.next = nodeA.next\nnodeA.next = nodeNew\n```',
        isCorrect: true,
        explanation:
          'Correct! First, `nodeNew.next` is assigned `nodeA.next` (which points to `nodeB`). `nodeNew` is now securely linked to `nodeB`. Second, `nodeA.next` is updated to point to `nodeNew`. The chain `nodeA -> nodeNew -> nodeB` is safely established.',
      },
      {
        id: 'opt-c',
        text: '```python\nnodeNew.next = nodeA\nnodeA.next = nodeB\n```',
        isCorrect: false,
        explanation: 'Incorrect: This creates a circular reference between nodeNew and nodeA and leaves nodeNew detached.',
      },
      {
        id: 'opt-d',
        text: '```python\nnodeA = nodeNew\nnodeB = nodeNew\n```',
        isCorrect: false,
        explanation: 'Incorrect: This merely overwrites local variable references and does not update any .next pointers in the linked list.',
      },
    ],
    hint: 'Which node must be connected first? Remember the rule: connect the new node to its downstream neighbor before severing the upstream link.',
    evidenceNote: 'Verifies understanding of pointer assignment ordering during linked node insertion.',
    version: '1.0.0',
    answerKeyRevision: 'cm061l02-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm061-l02',
    title: 'Independent Practice: Deleting a Node with a Specific Target Value',
    scenario:
      'You are building a linked list utility. You have a singly linked list and a target integer `val`. You must write a function `delete_first_occurrence(head, val)` that deletes the first node matching `val` and returns the new `head` of the list. The function must handle edge cases where the target value is at the head node, inside the list, or not present at all.',
    prompt:
      'Which implementation correctly handles all pointer updates and edge cases (including head deletion)?',
    options: [
      {
        id: 'p-opt-a',
        text: '```python\ndef delete_first_occurrence(head: ListNode | None, val: int) -> ListNode | None:\n    # 1. Edge case: Target is at the head\n    if head is not None and head.val == val:\n        return head.next  # New head\n\n    curr = head\n    # 2. Search for the node whose NEXT node matches val\n    while curr is not None and curr.next is not None:\n        if curr.next.val == val:\n            curr.next = curr.next.next  # Bypass target node\n            return head\n        curr = curr.next\n\n    return head  # Target not found or list empty\n```',
        isCorrect: true,
        explanation:
          'Correct! Properly checks if `head` itself contains the target value (returning `head.next`). If not, it traverses using `curr.next` so that `curr` remains positioned at the predecessor of the node to be deleted, executing `curr.next = curr.next.next` cleanly.',
      },
      {
        id: 'p-opt-b',
        text: '```python\ndef delete_first_occurrence(head, val):\n    curr = head\n    while curr.val != val:\n        curr = curr.next\n    curr.next = None\n    return head\n```',
        isCorrect: false,
        explanation: 'Incorrect: Crashes with AttributeError if val is not in the list, and setting curr.next = None truncates the rest of the list instead of bypassing the target node!',
      },
      {
        id: 'p-opt-c',
        text: '```python\ndef delete_first_occurrence(head, val):\n    return head.next\n```',
        isCorrect: false,
        explanation: 'Incorrect: Blindly deletes the head without checking the target value.',
      },
      {
        id: 'p-opt-d',
        text: '```python\ndef delete_first_occurrence(head, val):\n    head = None\n    return head\n```',
        isCorrect: false,
        explanation: 'Incorrect: Wipes the entire list.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Handles head deletion edge case (head.val == val).',
        'Maintains reference to predecessor node during traversal.',
        'Updates pointers cleanly (curr.next = curr.next.next) without throwing AttributeError on missing values.',
      ],
      evidenceMethod: 'Linked list node deletion and boundary condition evaluation',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies correct pointer updates and edge-case handling for linked list node deletion.',
  },

  recap: {
    summaryPoints: [
      'Linked lists store elements in separate Node objects scattered in memory, connected by pointers.',
      'Arrays offer O(1) indexed random access; linked lists offer O(1) insertions at the head.',
      'Always connect the new node to its successor BEFORE modifying the predecessor pointer.',
      'To reverse a singly linked list in-place, slide three pointers: prev, curr, and next_temp.',
      'Use dummy head nodes or explicit head checks to handle boundary conditions gracefully.',
    ],
    deliberatePracticePrompt:
      'Create 3 nodes by hand: 10 -> 20 -> 30. Write a 4-line script that reverses them using the prev/curr/next_temp pattern and verify that printing starting from the new head displays 30, 20, 10.',
    nextSuggestedOutcome: {
      id: 'CM-061-L03',
      title: 'Solve a task using FIFO or LIFO behavior',
      status: 'Planned Outcome',
    },
  },
}
