import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM063_L02: LessonDefinition = {
  metadata: {
    id: 'CM-063-L02',
    moduleId: 'CM-063',
    moduleTitle: 'Heaps and priority',
    competencyId: 'DSA-09',
    competencyTitle: 'Use a priority queue for ordered processing',
    title: 'Priority Queues: Dynamic Scheduling, Priority Invariants, and Tie-Breaking',
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-063-L01',
        title: 'Binary Heaps: Invariants, Array Indexing, Sift-Up, and Sift-Down',
        status: 'satisfied',
        detail: 'Heap insertion and extraction.',
      },
    ],
    learningObjectives: [
      'Differentiate the Priority Queue Abstract Data Type (ADT) from a standard FIFO queue.',
      'Model real-world scheduling tasks using (priority, payload) tuples backed by a binary heap.',
      'Implement deterministic tie-breaking strategies (such as sequence counters) to guarantee FIFO ordering among equal-priority tasks.',
      'Analyze the time complexity of priority queue operations: $O(\\log N)$ enqueue, $O(\\log N)$ dequeue, and $O(1)$ peek.',
      'Apply priority queues to solve classic streaming problems like task scheduling and merging sorted streams.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm063l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-063-L02',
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
        title: 'Python Software Foundation: heapq — Heap queue algorithm',
        url: 'https://docs.python.org/3/library/heapq.html',
        note: 'Official documentation covering tuple comparisons, priority queues, and tie-breaking patterns.',
      },
      {
        title: 'Sedgewick, Robert & Wayne, Kevin. Algorithms, 4th Edition (Section 2.4: Priority Queues)',
        url: 'https://algs4.cs.princeton.edu/24pq/',
        note: 'Comprehensive overview of priority queue applications in event-driven simulation.',
      },
    ],
  },

  epigraph: {
    quote: 'In an ordinary queue, the first to arrive is served first. In a priority queue, the most important is served first, regardless of arrival.',
    citation: 'Systems Architecture Principle',
  },

  why: {
    context:
      'In many computational workflows, items do not arrive pre-sorted, and they cannot be processed in simple arrival order. A cloud compute cluster has urgent high-paying client requests arriving alongside background batch backups. A medical triage unit evaluates arriving trauma patients ahead of routine walk-ins.',
    importance:
      'The Priority Queue is one of the most widely used abstract data types in systems programming. It enables operating systems to schedule threads, video games to manage animated events, network routers to prioritize voice packets over file downloads, and shortest-path algorithms (like Dijkstra) to select the next nearest node.',
    successCriteria: [
      'Contrast FIFO queue behavior with priority queue behavior.',
      'Construct a heap-backed priority queue that handles duplicate priority values cleanly.',
      'Trace task processing order in an event-driven scheduler.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Min-heap push and pop mechanics from CM-063-L01.',
      'Tuple comparison in Python: `(a, b) < (c, d)` compares `a` first, and if `a == c`, compares `b`.',
    ],
    reassurance:
      'A Priority Queue is an idea (an interface), while a Binary Heap is the engine (the data structure) that makes it fast.',
  },

  sections: [
    {
      id: 'sec-fifo-vs-priority',
      title: '1. FIFO Queue vs. Priority Queue ADT',
      lead: 'A FIFO queue serves in arrival order; a priority queue serves by importance.',
      paragraphs: [
        'An ordinary **FIFO Queue** operates on first-come, first-served: whichever element was added first is removed first. Arrival time is the sole determinant of service order.',
        'A **Priority Queue (PQ)** associates every item with a **priority key**. When an element is extracted, the item with the highest priority (or lowest numerical rank in a min-PQ) is always removed first, regardless of when it was enqueued.',
        '**Underlying Implementation Trade-offs**:',
        '- **Unsorted List**: Enqueue is $O(1)$, but finding/extracting the highest priority takes $O(N)$ scanning every time.',
        '- **Sorted Array**: Extracting is $O(1)$, but inserting in sorted order takes $O(N)$ shifting elements.',
        '- **Binary Heap**: Enqueue is $O(\\log N)$ and Dequeue is $O(\\log N)$. This logarithmic balance makes binary heaps the standard engine for priority queues.',
      ],
      tables: [
        {
          id: 'tbl-cm063-l02-tradeoffs',
          caption: 'Priority Queue Implementation Trade-offs',
          headers: ['Implementation', 'Enqueue (Insert)', 'Dequeue (Extract Extreme)', 'Peek (View Extreme)'],
          rows: [
            ['Unsorted List', 'O(1)', 'O(N)', 'O(N)'],
            ['Sorted Array', 'O(N)', 'O(1)', 'O(1)'],
            ['Binary Heap', 'O(log N)', 'O(log N)', 'O(1)'],
          ],
        },
      ],
    },
    {
      id: 'sec-tie-breaking-stability',
      title: '2. Handling Duplicate Priorities: The Tie-Breaking Problem',
      lead: 'When tasks share identical priorities, use a sequence counter to preserve FIFO arrival order.',
      paragraphs: [
        'What happens when two tasks have the exact same priority? For example, two emergency tasks both have priority 1.',
        'In Python, storing `(priority, task_object)` in `heapq` triggers a comparison of `task_object` if priorities are equal. If the task object does not define `<` (or is a dictionary), Python crashes with `TypeError: "<" not supported between instances`.',
        '**The Canonical Solution: 3-Element Tuples with Sequence Counter**:',
        'Store elements as `(priority, entry_count, task)`. The `entry_count` is an incrementing integer ($0, 1, 2, \\dots$) incremented upon every push:',
        '1. Python compares `priority` first. The task with higher priority wins.',
        '2. If priorities are identical, Python compares `entry_count`. Since earlier arrivals have smaller counter values, the earlier task wins, automatically providing **FIFO stability**!',
        '3. The `task` payload is never compared, eliminating `TypeError` hazards.',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `import heapq

class PriorityQueue:
    def __init__(self):
        self._heap = []
        self._counter = 0

    def push(self, item: str, priority: int) -> None:
        # Lower numerical value = higher priority (min-heap)
        heapq.heappush(self._heap, (priority, self._counter, item))
        self._counter += 1

    def pop(self) -> str:
        if not self._heap:
            raise IndexError("pop from empty priority queue")
        priority, count, item = heapq.heappop(self._heap)
        return item

    def is_empty(self) -> bool:
        return len(self._heap) == 0`,
          caption: 'Production-ready priority queue with tie-breaking sequence counter.',
        },
      ],
    },
    {
      id: 'sec-applications-streaming',
      title: '3. Real-World Application: Merging Sorted Streams',
      lead: 'Priority queues enable merging K sorted streams in O(N log K) time.',
      paragraphs: [
        'Suppose you have $K$ sorted log files containing a combined total of $N$ entries. You want to merge them into a single sorted timeline.',
        'A naive approach—reading all $N$ entries into an array and sorting them—takes $O(N \\log N)$ time and $O(N)$ memory.',
        'With a min-priority queue of size $K$:',
        '1. Insert the first element of each of the $K$ streams into the PQ ($O(K)$ space).',
        '2. Extract the minimum element, write it to output, and insert the *next* element from that same stream into the PQ.',
        '3. Repeat until all streams are exhausted.',
        'This runs in $O(N \\log K)$ time and requires only $O(K)$ auxiliary memory, allowing you to merge gigabytes of data on a machine with modest RAM.',
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm063-l02-scheduler-trace',
    title: 'Simulating a Task Scheduler with Tie-Breaking',
    context: 'A background worker queue processing incoming webhook events.',
    scenario: 'Three tasks arrive: Task A (priority 2), Task B (priority 1), and Task C (priority 1). Trace execution order.',
    steps: [
      {
        stepNumber: 1,
        title: 'Enqueue Task A (priority 2)',
        action: 'counter = 0, push (2, 0, "Task A")',
        explanation: 'Heap has 1 item: [(2, 0, "Task A")].',
        codeOrStructure: 'heap: [(2, 0, "Task A")]',
        expectedOutcome: 'Task A enqueued',
      },
      {
        stepNumber: 2,
        title: 'Enqueue Task B (priority 1)',
        action: 'counter = 1, push (1, 1, "Task B")',
        explanation: '1 < 2, so Task B bubbles up to root. Heap: [(1, 1, "Task B"), (2, 0, "Task A")].',
        codeOrStructure: 'heap: [(1, 1, "Task B"), (2, 0, "Task A")]',
        expectedOutcome: 'Task B is new root',
      },
      {
        stepNumber: 3,
        title: 'Enqueue Task C (priority 1)',
        action: 'counter = 2, push (1, 2, "Task C")',
        explanation: 'Task C has priority 1 (ties with Task B). But Task B has counter 1 and Task C has counter 2. Since (1, 1) < (1, 2), Task B remains at the root.',
        codeOrStructure: 'heap: [(1, 1, "Task B"), (2, 0, "Task A"), (1, 2, "Task C")]',
        expectedOutcome: 'Task C enqueued',
      },
      {
        stepNumber: 4,
        title: 'Dequeue all items',
        action: 'Pop items sequentially',
        explanation: '1st pop: Task B (priority 1, counter 1). 2nd pop: Task C (priority 1, counter 2). 3rd pop: Task A (priority 2, counter 0). Execution sequence: B -> C -> A.',
        codeOrStructure: 'Output: ["Task B", "Task C", "Task A"]',
        expectedOutcome: 'FIFO preserved for equal priorities',
      },
    ],
    takeaway: 'The sequence counter guarantees that tasks with identical priorities are served in strict arrival order.',
  },

  misconceptions: [
    {
      id: 'misc-cm063-l02-pq-is-fifo',
      misconception: 'A priority queue is just a FIFO queue with extra metadata.',
      reality: 'A priority queue extracts elements strictly by priority key, completely disregarding arrival order unless an explicit secondary tie-breaker is coded.',
      whyItMatters: 'Assuming FIFO behavior without tie-breaking causes older tasks to be starved or executed out of order.',
    },
    {
      id: 'misc-cm063-l02-heap-contains-sorted-list',
      misconception: 'You can iterate over `pq._heap` to process elements in priority order.',
      reality: 'The underlying array of a binary heap is only partially ordered. Iterating over the array does NOT yield sorted order; you MUST call `heappop()` repeatedly to retrieve items in true priority sequence.',
      whyItMatters: 'Direct array iteration produces incorrect orderings and subtle algorithm bugs.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm063-l02',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Predicting Priority Queue Extraction Sequence',
    prompt:
      'A print server uses a min-priority queue (where lower number = higher urgency). Tasks arrive in the following chronological sequence:\n\n1. `Job 1`: priority 3\n2. `Job 2`: priority 1\n3. `Job 3`: priority 2\n4. `Job 4`: priority 1\n\nIf the server uses a sequence counter for FIFO tie-breaking, in what exact order will the four jobs be printed?',
    options: [
      {
        id: 'opt-a',
        text: '`Job 2`, `Job 4`, `Job 3`, `Job 1`',
        isCorrect: true,
        explanation:
          'Correct! Priority 1 is most urgent. Between Job 2 and Job 4 (both priority 1), Job 2 arrived first (counter 1 vs counter 3) so Job 2 prints first, then Job 4. Next is priority 2 (Job 3). Finally priority 3 (Job 1).',
      },
      {
        id: 'opt-b',
        text: '`Job 1`, `Job 2`, `Job 3`, `Job 4`',
        isCorrect: false,
        explanation: 'Incorrect: This is standard FIFO arrival order, ignoring priorities.',
      },
      {
        id: 'opt-c',
        text: '`Job 4`, `Job 2`, `Job 3`, `Job 1`',
        isCorrect: false,
        explanation: 'Incorrect: Job 4 arrived after Job 2, so tie-breaking serves Job 2 first.',
      },
      {
        id: 'opt-d',
        text: '`Job 1`, `Job 3`, `Job 2`, `Job 4`',
        isCorrect: false,
        explanation: 'Incorrect: Higher numbers represent lower urgency in a min-priority queue.',
      },
    ],
    hint: 'Filter by priority first (1 is most urgent). For the two jobs with priority 1, use their arrival order.',
    evidenceNote: 'Verifies understanding of priority extraction and tie-breaking order.',
    version: '1.0.0',
    answerKeyRevision: 'cm063l02-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm063-l02',
    title: 'Independent Practice: Priority Queue vs Sorted Array Trade-offs',
    scenario:
      'You are architecting an in-memory event dispatching engine that receives 100,000 live streaming events per second. Each event must be inserted into an ordered structure, and worker threads continuously extract the highest-priority event.',
    prompt:
      'Why is a binary-heap-backed Priority Queue preferred over keeping a flat sorted array for this high-throughput streaming engine?',
    options: [
      {
        id: 'p-opt-a',
        text: 'Binary heap insertion costs $O(\\log N)$ vs $O(N)$ for sorted array insertion; shifting 100,000 array elements per insert would cause a massive latency bottleneck.',
        isCorrect: true,
        explanation:
          'Correct! Inserting into a sorted array requires shifting on average $N/2$ elements ($O(N)$ time), which is fatal for high-frequency streams. A binary heap inserts in $O(\\log N)$ time (at most $\\approx 17$ comparisons for 100,000 items) and extracts in $O(\\log N)$, sustaining massive throughput.',
      },
      {
        id: 'p-opt-b',
        text: 'Binary heaps use $O(1)$ memory while sorted arrays use $O(N^2)$ memory.',
        isCorrect: false,
        explanation: 'Incorrect: Both data structures use linear $O(N)$ memory.',
      },
      {
        id: 'p-opt-c',
        text: 'Sorted arrays cannot store duplicate priority values.',
        isCorrect: false,
        explanation: 'Incorrect: Sorted arrays can store duplicates without issue.',
      },
      {
        id: 'p-opt-d',
        text: 'Binary heaps allow $O(1)$ search for arbitrary elements.',
        isCorrect: false,
        explanation: 'Incorrect: Binary heaps do NOT support O(1) arbitrary search; finding an arbitrary key requires O(N) scanning.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Contrasts O(log N) heap insertion with O(N) sorted array element shifting.',
        'Identifies why O(N) insertion creates a throughput bottleneck in streaming workloads.',
        'Accurately states memory complexity of both structures as linear O(N).',
      ],
      evidenceMethod: 'Algorithmic complexity comparison and streaming architecture trade-off analysis',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies architectural decision-making for priority queue implementations.',
  },

  recap: {
    summaryPoints: [
      'A Priority Queue extracts the element with highest priority, regardless of insertion order.',
      'Binary heaps provide the optimal balance for priority queues: $O(\\log N)$ push and $O(\\log N)$ pop.',
      'To handle duplicate priorities cleanly and preserve FIFO arrival order, store `(priority, counter, task)` tuples.',
      'Directly iterating over a heap array does not yield sorted order; elements must be popped sequentially.',
      'Priority queues are ideal for dynamic workloads where the full dataset is not known in advance.',
    ],
    deliberatePracticePrompt:
      'Implement a small PriorityQueue class in Python using heapq. Insert 4 tasks with mixed priorities, then pop them all to verify the extracted order.',
    nextSuggestedOutcome: {
      id: 'CM-063-L03',
      title: 'Compare heap selection with sorting alternatives',
      status: 'Planned Outcome',
    },
  },
}
