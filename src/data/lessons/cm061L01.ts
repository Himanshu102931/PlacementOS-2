import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM061_L01: LessonDefinition = {
  metadata: {
    id: 'CM-061-L01',
    moduleId: 'CM-061',
    moduleTitle: 'Lists, stacks and queues',
    competencyId: 'DSA-07',
    competencyTitle: 'Implement stack and queue operations',
    title: 'Linear Data Structures: Implementing Stack (LIFO) and Queue (FIFO) Operations',
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-024-L01',
        title: 'Choosing Appropriate Data Structures: Lists, Tuples, Sets, and Dictionaries',
        status: 'satisfied',
        detail: 'Dynamic arrays and list indexing.',
      },
      {
        id: 'CM-049-L01',
        title: 'Object-Oriented Programming: Abstraction and Encapsulation in Practice',
        status: 'satisfied',
        detail: 'Encapsulating state and methods in a class.',
      },
    ],
    learningObjectives: [
      'Define the core access disciplines: LIFO (Last-In, First-Out) for stacks and FIFO (First-In, First-Out) for queues.',
      'Implement an encapsulated Stack class with push, pop, peek, is_empty, and size in $O(1)$ time.',
      'Explain the $O(N)$ shift performance pitfall of using `list.pop(0)` for queue dequeuing in Python.',
      'Implement an efficient Queue class using `collections.deque` with $O(1)$ enqueue and dequeue operations.',
      'Handle boundary conditions defensively (raising IndexError on pop from empty structures).',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm061l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-061-L01',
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
        title: 'Cormen, Leiserson, Rivest, Stein (CLRS). Introduction to Algorithms (Chapter 10: Elementary Data Structures)',
        url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/',
        note: 'Formal mathematical definition and pointer representations of stacks and FIFO queues.',
      },
      {
        title: 'Python Official Documentation: collections.deque — Double-ended Queue',
        url: 'https://docs.python.org/3/library/collections.html#collections.deque',
        note: 'Specification and asymptotic complexity guarantees of Python doubly linked block deque.',
      },
    ],
  },

  epigraph: {
    quote: 'A stack is like a stack of cafeteria trays: the last one put on top is the first one taken off. A queue is like a line at the supermarket: the first one to arrive is the first one served.',
    citation: 'Classic Computer Science Data Structure Analogy',
  },

  why: {
    context:
      'Stacks and queues are fundamental building blocks in computer systems. Stacks power browser Back button navigation, text editor Undo histories, and function call stacks. Queues power printer spoolers, web server request buffers, background job processors, and asynchronous task scheduling.',
    importance:
      'Using the wrong underlying data structure for a queue (such as using a standard Python list with `list.pop(0)`) turns an $O(1)$ operation into an $O(N)$ memory copy, causing web applications handling thousands of requests to slow to a crawl.',
    successCriteria: [
      'Implement a Stack class with $O(1)$ `push`, `pop`, and `peek`.',
      'Explain why `list.pop(0)` is $O(N)$ and replace it with `collections.deque.popleft()`.',
      'Implement a Queue class with $O(1)$ `enqueue` and `dequeue`.',
      'Handle empty stack and queue operations defensively with proper error checks.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Python classes and lists (`list.append`, `list.pop`).',
      'Big-O notation basics: $O(1)$ constant time vs $O(N)$ linear time.',
    ],
    reassurance:
      'Stacks and queues are restricted versions of lists: they restrict WHERE you are allowed to add and remove items. This restriction is what makes them both simple and blazingly fast.',
  },

  sections: [
    {
      id: 'sec-stack-lifo',
      title: '1. The Stack: Last-In, First-Out (LIFO)',
      lead: 'A stack restricts access so items are inserted and removed exclusively from the "top".',
      paragraphs: [
        'A **Stack** operates under the **LIFO (Last-In, First-Out)** principle: the most recently added item is the first one removed.',
        'Standard Stack Operations (all must be $O(1)$ time complexity):',
        '- **`push(item)`**: Place a new item on the top of the stack.',
        '- **`pop()`**: Remove and return the top item. If the stack is empty, raise an error.',
        '- **`peek()`**: Return the top item without removing it.',
        '- **`is_empty()`**: Return `True` if the stack contains no items, else `False`.',
        '- **`size()`**: Return the number of items on the stack.',
        'In Python, a standard dynamic array (`list`) is already an excellent stack: `list.append(item)` pushes in $O(1)$ amortized time, and `list.pop()` removes from the end in $O(1)$ time.',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `class Stack:
    def __init__(self):
        self._items = []

    def push(self, item):
        self._items.append(item)

    def pop(self):
        if self.is_empty():
            raise IndexError("pop from empty stack")
        return self._items.pop()

    def peek(self):
        if self.is_empty():
            raise IndexError("peek from empty stack")
        return self._items[-1]

    def is_empty(self) -> bool:
        return len(self._items) == 0

    def size(self) -> int:
        return len(self._items)`,
          caption: 'Complete, encapsulated Stack implementation in Python.',
        },
      ],
    },
    {
      id: 'sec-queue-fifo-pitfall',
      title: '2. The Queue: First-In, First-Out (FIFO) and the list.pop(0) Pitfall',
      lead: 'A queue inserts items at the back and removes them from the front.',
      paragraphs: [
        'A **Queue** operates under the **FIFO (First-In, First-Out)** principle: items leave in the exact order they arrived.',
        'Core Queue Operations:',
        '- **`enqueue(item)`**: Add an item to the back (tail) of the queue.',
        '- **`dequeue()`**: Remove and return the item from the front (head) of the queue.',
        '**The Fatal Python List Pitfall**:',
        'A common beginner mistake is using a Python list: `queue.append(item)` to enqueue, and `queue.pop(0)` to dequeue.',
        'In a dynamic array, elements are stored contiguously in memory. When you call `pop(0)`, removing the first element forces Python to shift **every single remaining element** one position to the left in memory! For a queue of 100,000 items, every `pop(0)` takes $O(N)$ time (moving 99,999 memory addresses). Calling `pop(0)` 100,000 times takes $O(N^2)$ quadratic time—taking minutes instead of milliseconds!',
      ],
      callout: {
        type: 'warning',
        title: 'Never Use list.pop(0) for Queues in Python',
        content:
          'list.pop(0) is an O(N) linear-time operation. Always use collections.deque, which provides guaranteed O(1) constant-time pops from both ends.',
      },
    },
    {
      id: 'sec-efficient-queue-deque',
      title: '3. Implementing an Efficient Queue with collections.deque',
      lead: 'collections.deque uses a doubly linked block structure guaranteeing O(1) operations at both ends.',
      paragraphs: [
        'Python standard library provides `collections.deque` (double-ended queue). Under the hood, `deque` is implemented as a doubly linked list of fixed-size memory blocks.',
        'This architecture guarantees that appending to the right (`append()`) and removing from the left (`popleft()`) are always **$O(1)$ constant time**, regardless of whether the queue contains 10 items or 10,000,000 items!',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `from collections import deque

class Queue:
    def __init__(self):
        self._items = deque()

    def enqueue(self, item) -> None:
        """Add item to the rear of the queue - O(1) time."""
        self._items.append(item)

    def dequeue(self):
        """Remove and return front item - O(1) time."""
        if self.is_empty():
            raise IndexError("dequeue from empty queue")
        return self._items.popleft()

    def peek(self):
        """View the front item without removing - O(1) time."""
        if self.is_empty():
            raise IndexError("peek from empty queue")
        return self._items[0]

    def is_empty(self) -> bool:
        return len(self._items) == 0

    def size(self) -> int:
        return len(self._items)`,
          caption: 'Production-ready, O(1) Queue implementation using collections.deque.',
        },
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm061-l01-benchmarking-queue',
    title: 'Benchmarking list.pop(0) vs deque.popleft()',
    context: 'A background task worker processing 50,000 messages is running slowly.',
    scenario: 'Compare execution time of dequeuing 50,000 items using list.pop(0) versus deque.popleft().',
    steps: [
      {
        stepNumber: 1,
        title: 'Simulate list.pop(0) queue',
        action: 'Enqueue 50,000 integers into a list and dequeue all',
        explanation: 'Each pop(0) shifts the remaining elements left. Total operations: 50,000 + 49,999 + ... = 1.25 billion memory copies! Takes ~1.8 seconds in Python.',
        codeOrStructure: 'lst = list(range(50000))\nwhile lst: lst.pop(0)',
        expectedOutcome: 'Time complexity: O(N^2) quadratic - 1.8 seconds',
      },
      {
        stepNumber: 2,
        title: 'Simulate deque.popleft() queue',
        action: 'Enqueue 50,000 integers into deque and dequeue all',
        explanation: 'Each popleft() updates block pointers in O(1) time without moving elements. Takes ~0.003 seconds (over 500x faster)!',
        codeOrStructure: 'from collections import deque\nd = deque(range(50000))\nwhile d: d.popleft()',
        expectedOutcome: 'Time complexity: O(N) linear - 0.003 seconds',
      },
      {
        stepNumber: 3,
        title: 'Verify defensive empty queue error',
        action: 'Call dequeue on empty structure',
        explanation: 'Both raise IndexError when popping an empty container.',
        codeOrStructure: 'try:\n    d.popleft()\nexcept IndexError:\n    print("Empty queue handled safely")',
        expectedOutcome: 'Defensive exception confirmed',
      },
    ],
    takeaway: 'collections.deque delivers 500x faster queue performance by avoiding array memory shifts.',
  },

  misconceptions: [
    {
      id: 'misc-cm061-l01-list-is-queue',
      misconception: 'Python list is a queue because it has append() and pop().',
      reality: 'A Python list is a dynamic array. It is an excellent stack (append and pop at the end are O(1)), but a terrible queue (pop(0) at the front is O(N)).',
      whyItMatters: 'Using list as a queue creates hidden quadratic performance bottlenecks in backend services.',
    },
    {
      id: 'misc-cm061-l01-empty-check-none',
      misconception: 'An empty queue should return None when dequeued.',
      reality: 'Standard data structure contracts raise an exception (like IndexError) on pop/dequeue from an empty structure, because None might be a legitimate data payload stored in the queue!',
      whyItMatters: 'Returning None prevents callers from storing None values inside the queue and causes silent NoneType errors downstream.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm061-l01',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Tracing Stack and Queue Operations',
    prompt:
      'We perform the following operations on an initially empty Stack $S$ and an initially empty Queue $Q$:\n\n```python\n# Operations:\nS.push(10)\nS.push(20)\nQ.enqueue(S.pop())\nS.push(30)\nQ.enqueue(S.pop())\nQ.enqueue(S.pop())\n```\n\nWhat are the items returned by two consecutive `Q.dequeue()` calls?',
    options: [
      {
        id: 'opt-a',
        text: '`10`, then `20`',
        isCorrect: false,
        explanation: 'Incorrect: 20 was pushed after 10, so S.pop() popped 20 first.',
      },
      {
        id: 'opt-b',
        text: '`20`, then `30`',
        isCorrect: true,
        explanation:
          'Correct! Trace:\n1. S has [10, 20].\n2. S.pop() yields 20. Q has [20].\n3. S.push(30) -> S has [10, 30].\n4. S.pop() yields 30. Q has [20, 30].\n5. S.pop() yields 10. Q has [20, 30, 10].\nBecause Q is FIFO, Q.dequeue() returns 20 first, followed by 30!',
      },
      {
        id: 'opt-c',
        text: '`30`, then `20`',
        isCorrect: false,
        explanation: 'Incorrect: 20 was enqueued into Q before 30, and Q is FIFO.',
      },
      {
        id: 'opt-d',
        text: '`30`, then `10`',
        isCorrect: false,
        explanation: 'Incorrect: 20 is at the front of the queue.',
      },
    ],
    hint: 'Track the contents of S (LIFO) and Q (FIFO) step by step. Remember that Queue removes items in the order they were inserted.',
    evidenceNote: 'Verifies ability to trace combined LIFO stack and FIFO queue state transitions.',
    version: '1.0.0',
    answerKeyRevision: 'cm061l01-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm061-l01',
    title: 'Independent Practice: Implementing an Undo/Redo Action Manager with Stacks',
    scenario:
      'You are building a text editor feature that manages user text edits. When a user types text, the action is added to an `undo_stack`. When the user clicks "Undo", the most recent action is popped from `undo_stack` and pushed onto a `redo_stack`. When the user clicks "Redo", the action is popped from `redo_stack` and pushed back onto `undo_stack`. If the user performs a brand-new edit, `redo_stack` must be cleared.',
    prompt:
      'Which class implementation correctly manages Undo and Redo operations using encapsulated LIFO stacks?',
    options: [
      {
        id: 'p-opt-a',
        text: '```python\nclass ActionManager:\n    def __init__(self):\n        self._undo_stack = []\n        self._redo_stack = []\n\n    def perform_action(self, action: str) -> None:\n        self._undo_stack.append(action)\n        self._redo_stack.clear()  # New action invalidates redo history\n\n    def undo(self) -> str | None:\n        if not self._undo_stack:\n            return None\n        action = self._undo_stack.pop()\n        self._redo_stack.append(action)\n        return action\n\n    def redo(self) -> str | None:\n        if not self._redo_stack:\n            return None\n        action = self._redo_stack.pop()\n        self._undo_stack.append(action)\n        return action\n```',
        isCorrect: true,
        explanation:
          'Correct! Uses two LIFO stacks: `_undo_stack` and `_redo_stack`. Correctly moves actions between stacks during undo/redo, and clears `_redo_stack` when a new action is performed.',
      },
      {
        id: 'p-opt-b',
        text: '```python\nclass ActionManager:\n    def __init__(self):\n        self.history = []\n    def perform_action(self, a):\n        self.history.append(a)\n    def undo(self):\n        return self.history.pop(0)  # FIFO\n```',
        isCorrect: false,
        explanation: 'Incorrect: Uses FIFO queue behavior instead of LIFO stack behavior, undoing the oldest edit instead of the most recent!',
      },
      {
        id: 'p-opt-c',
        text: '```python\nclass ActionManager:\n    def undo(self): return "undo"\n    def redo(self): return "redo"\n```',
        isCorrect: false,
        explanation: 'Incorrect: Stub with zero state storage.',
      },
      {
        id: 'p-opt-d',
        text: '```python\nclass ActionManager:\n    def __init__(self):\n        self.stack = []\n    def undo(self):\n        self.stack.pop()\n        self.stack.pop()\n```',
        isCorrect: false,
        explanation: 'Incorrect: Arbitrarily pops two items and lacks redo support.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Maintains two distinct LIFO stacks for undo and redo states.',
        'Implements correct state transfer between undo and redo stacks on undo/redo actions.',
        'Invalidates redo stack upon performing a new action.',
      ],
      evidenceMethod: 'LIFO stack application and dual-stack state machine evaluation',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies mastery of applying LIFO stack data structures to solve the classic undo/redo problem.',
  },

  recap: {
    summaryPoints: [
      'Stack is LIFO (Last-In, First-Out); Queue is FIFO (First-In, First-Out).',
      'All stack operations (push, pop, peek) run in O(1) time using Python list append/pop.',
      'Never use list.pop(0) for queues; it causes an O(N) memory shift.',
      'Always use collections.deque for queues to guarantee O(1) append and popleft operations.',
      'Defensive containers raise IndexError when attempting to remove from empty structures.',
    ],
    deliberatePracticePrompt:
      'Implement a function is_valid_parentheses(s) that uses a Stack to verify if brackets like "({[]})" are properly balanced.',
    nextSuggestedOutcome: {
      id: 'CM-061-L02',
      title: 'Use linked structures and explain pointer updates',
      status: 'Planned Outcome',
    },
  },
}
