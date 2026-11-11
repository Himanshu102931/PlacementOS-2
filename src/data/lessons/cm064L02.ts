import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM064_L02: LessonDefinition = {
  metadata: {
    id: 'CM-064-L02',
    moduleId: 'CM-064',
    moduleTitle: 'Graphs and traversal',
    competencyId: 'DSA-10',
    competencyTitle: 'Implement BFS with a queue and visited structure',
    title: 'Breadth-First Search: Queue Mechanics, Visited Placement, and Shortest Paths',
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-064-L01',
        title: 'Graph Representation: Vertices, Edges, Adjacency Lists, and Memory Complexity',
        status: 'satisfied',
        detail: 'Adjacency list representation.',
      },
      {
        id: 'CM-061-L01',
        title: 'Linear Data Structures: Implementing Stack (LIFO) and Queue (FIFO) Operations',
        status: 'satisfied',
        detail: 'FIFO queues (collections.deque).',
      },
    ],
    learningObjectives: [
      'Trace Breadth-First Search (BFS) step-by-step using a FIFO queue and a visited set.',
      'Explain the critical invariant of visited-set placement: mark nodes visited immediately upon enqueueing, not upon dequeuing.',
      'Prove why BFS guarantees the shortest path (minimum edge count) on unweighted graphs.',
      'Contrast unweighted BFS shortest paths with weighted graphs where Dijkstra\'s algorithm is required.',
      'Analyze the time complexity $O(V + E)$ and auxiliary space complexity $O(V)$ of BFS.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm064l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-064-L02',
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
        title: 'Moore, Edward F. (1959). The shortest path through a maze',
        url: 'https://en.wikipedia.org/wiki/Breadth-first_search',
        note: 'Foundational paper introducing BFS for shortest-path exploration.',
      },
      {
        title: 'Cormen, Leiserson, Rivest, Stein (CLRS). Introduction to Algorithms (Section 22.2: Breadth-first search)',
        url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/',
        note: 'Rigorous proof of BFS shortest-path distance property and O(V + E) complexity.',
      },
    ],
  },

  epigraph: {
    quote: 'Breadth-First Search radiates outward like ripples on water, guaranteeing that the closest shore is reached first.',
    citation: 'Algorithmic Search Principle',
  },

  why: {
    context:
      'Imagine navigating a subway system to find the route with the fewest transfers, or finding the degree of separation between two LinkedIn users. Exploring one deep path to the end might take you hundreds of stops away from your goal. Breadth-First Search solves this by exploring all immediate 1-hop neighbors first, then 2-hop neighbors, then 3-hop neighbors.',
    importance:
      'BFS is the standard algorithmic tool for finding the shortest path on any unweighted graph or grid. However, a widespread implementation bug—marking nodes as visited when they are dequeued instead of when they are enqueued—can cause duplicate insertions that blow up memory exponentially. Mastering BFS mechanics and visited-set placement is essential for passing technical interviews.',
    successCriteria: [
      'Write a BFS traversal using `collections.deque` and a `set`.',
      'Explain the duplicate-enqueue bug that occurs when visited marking is delayed until dequeue.',
      'Trace the shortest path between two nodes in an unweighted graph.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'FIFO queue operations (`append` and `popleft`) in Python using `collections.deque`.',
      'Adjacency list representation from CM-064-L01.',
    ],
    reassurance:
      'BFS is completely systematic: visit where you are, put your unseen neighbors in line, and take the next person in line.',
  },

  sections: [
    {
      id: 'sec-bfs-algorithm-visited-placement',
      title: '1. The BFS Algorithm and Visited Placement',
      lead: 'BFS explores layer by layer. Nodes MUST be marked visited when enqueued to prevent exponential duplicate queues.',
      paragraphs: [
        'Breadth-First Search (BFS) starts at a `start_node` and explores concentric frontiers outward. It requires two data structures:',
        '1. A **FIFO Queue** (using `collections.deque`) to store nodes waiting to be explored.',
        '2. A **Visited Set** to track nodes that have already been discovered, preventing infinite loops in cyclic graphs.',
        '**The Critical Invariant: When to Mark Visited?**',
        'You MUST add a node to the `visited` set **the moment it is placed into the queue (on enqueue)**!',
        '- **Why?** Consider a diamond graph: $A$ connects to $B$ and $C$, and both $B$ and $C$ connect to $D$.',
        '- If you wait until dequeue to mark visited: When exploring $B$, $D$ is enqueued. When exploring $C$, $D$ has not been dequeued yet, so $D$ is enqueued AGAIN! On large dense graphs or grids, this delay causes the same node to be enqueued millions of times, exhausting system memory.',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `from collections import deque

def bfs(graph: dict[str, list[str]], start: str) -> list[str]:
    if start not in graph:
        return []

    order = []
    queue = deque([start])
    visited = {start}  # CRUCIAL: mark start visited on enqueue!

    while queue:
        current = queue.popleft()
        order.append(current)

        for neighbor in graph.get(current, []):
            if neighbor not in visited:
                visited.add(neighbor)  # CRUCIAL: mark visited IMMEDIATELY on enqueue!
                queue.append(neighbor)

    return order`,
          caption: 'Standard Breadth-First Search with defensive visited-set placement.',
        },
      ],
    },
    {
      id: 'sec-shortest-path-unweighted',
      title: '2. Shortest Path Property on Unweighted Graphs',
      lead: 'BFS explores nodes in increasing order of hop distance from the start, guaranteeing the shortest unweighted path.',
      paragraphs: [
        'A fundamental mathematical property of BFS is that it visits nodes in strictly non-decreasing order of their distance (number of edges) from the starting vertex:',
        '- All nodes at distance 0 (the start node itself) are explored first.',
        '- All nodes at distance 1 are explored next.',
        '- All nodes at distance 2 are explored after that, and so on.',
        'Therefore, the first time BFS reaches a target vertex $T$, the path taken is guaranteed to be the **shortest possible path** in terms of edge count!',
        '**The Weight Trap**: This guarantee holds ONLY when all edges have equal weight (unweighted graphs). If edges represent road tolls or travel minutes with different values, BFS does NOT find the shortest path; you must use **Dijkstra\'s Algorithm** instead.',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `def shortest_path_bfs(graph: dict[str, list[str]], start: str, target: str) -> list[str] | None:
    if start == target:
        return [start]

    queue = deque([[start]])  # Store paths in queue
    visited = {start}

    while queue:
        path = queue.popleft()
        node = path[-1]

        for neighbor in graph.get(node, []):
            if neighbor == target:
                return path + [neighbor]  # First time reaching target = SHORTEST!
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(path + [neighbor])

    return None  # No path exists (disconnected)`,
          caption: 'Finding the shortest unweighted path between two nodes using BFS.',
        },
      ],
    },
    {
      id: 'sec-complexity-analysis',
      title: '3. Complexity Analysis: O(V + E)',
      lead: 'BFS visits every vertex once and inspects every edge once, achieving linear time.',
      paragraphs: [
        'The time complexity of BFS using an adjacency list is strictly $O(V + E)$:',
        '- Every vertex enters the queue at most once: $O(V)$ total queue operations.',
        '- For each dequeued vertex, we iterate over its outgoing edges. Across all vertices, every edge is examined at most once (or twice in an undirected graph): $O(E)$ total edge inspections.',
        '- Total Time: $O(V + E)$.',
        '- Auxiliary Space: $O(V)$ memory to store the `visited` set and the `queue` (in the worst case, the queue holds $O(V)$ frontier nodes).',
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm064-l02-trace-shortest-path',
    title: 'Tracing BFS Shortest Path Across a Social Network',
    context: 'Finding the degrees of separation between Alice and Dave.',
    scenario: 'Graph: Alice -> [Bob, Carol]; Bob -> [Alice, Dave]; Carol -> [Alice, Dave, Eve]; Dave -> [Bob, Carol]. Start: Alice, Target: Dave.',
    steps: [
      {
        stepNumber: 1,
        title: 'Initialize BFS from Alice (distance 0)',
        action: 'queue = [Alice], visited = {Alice}',
        explanation: 'Alice is at distance 0. Visited marks Alice.',
        codeOrStructure: 'queue: [Alice], visited: {Alice}',
        expectedOutcome: 'Frontier initialized',
      },
      {
        stepNumber: 2,
        title: 'Explore distance 1 neighbors of Alice',
        action: 'popleft Alice, inspect Bob and Carol',
        explanation: 'Bob not in visited -> mark visited, append Bob. Carol not in visited -> mark visited, append Carol. Both Bob and Carol are at distance 1 from Alice.',
        codeOrStructure: 'queue: [Bob, Carol], visited: {Alice, Bob, Carol}',
        expectedOutcome: 'Distance 1 explored',
      },
      {
        stepNumber: 3,
        title: 'Explore distance 2 from Bob',
        action: 'popleft Bob, inspect neighbors Alice and Dave',
        explanation: 'Alice is already in visited -> skip. Dave is unvisited. Dave is our TARGET! Since Dave was discovered from distance 1 node Bob, the shortest path length is 2 hops: [Alice, Bob, Dave].',
        codeOrStructure: 'Target Dave discovered at distance 2',
        expectedOutcome: 'Shortest path found: Alice -> Bob -> Dave',
      },
    ],
    takeaway: 'Because BFS explores in layers of increasing distance, the first path found to the target is guaranteed to be shortest.',
  },

  misconceptions: [
    {
      id: 'misc-cm064-l02-dequeue-visited-bug',
      misconception: 'Marking a node as visited when it is dequeued is equivalent to marking it when enqueued.',
      reality: 'Marking on dequeue allows multiple paths to enqueue the same node repeatedly before it is processed. On dense graphs, this causes exponential queue duplication and memory exhaustion.',
      whyItMatters: 'Always mark nodes visited immediately when enqueueing them.',
    },
    {
      id: 'misc-cm064-l02-bfs-weighted-graphs',
      misconception: 'BFS finds the shortest path on road networks with distances in kilometers.',
      reality: 'BFS only finds the shortest path when all edges have identical weight (hop count). If edge weights vary, a path with 3 short edges can be faster than a path with 1 long edge; Dijkstra is required for weighted graphs.',
      whyItMatters: 'Using BFS on weighted graphs produces incorrect, suboptimal routes.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm064-l02',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Consequence of Delayed Visited Marking',
    prompt:
      'Consider the following code snippet from a junior developer\'s BFS implementation:\n\n```python\nwhile queue:\n    node = queue.popleft()\n    visited.add(node)  # <-- Marked on DEQUEUE\n    for neighbor in graph[node]:\n        if neighbor not in visited:\n            queue.append(neighbor)\n```\n\nWhat is the primary bug in this implementation when executed on a graph where multiple nodes connect to the same neighbor $D$?',
    options: [
      {
        id: 'opt-a',
        text: 'Node $D$ will be enqueued multiple times before it is dequeued, causing redundant queue duplication and potential memory bloat.',
        isCorrect: true,
        explanation:
          'Correct! If nodes B and C both connect to D, and B is processed first, D is added to the queue. But because D is not added to `visited` until it is popped, when C is processed, `D not in visited` is still TRUE! Thus D is appended to the queue a second time. Marking visited on enqueue completely prevents this duplication.',
      },
      {
        id: 'opt-b',
        text: 'The function will raise a syntax error.',
        isCorrect: false,
        explanation: 'Incorrect: The syntax is valid Python.',
      },
      {
        id: 'opt-c',
        text: 'The function will skip node D entirely and never visit it.',
        isCorrect: false,
        explanation: 'Incorrect: D will be visited, but redundantly multiple times.',
      },
      {
        id: 'opt-d',
        text: 'The queue will turn into a LIFO stack.',
        isCorrect: false,
        explanation: 'Incorrect: popleft still provides FIFO ordering.',
      },
    ],
    hint: 'If neighbor D is enqueued by node B, is D in `visited` yet while node C is processing its neighbors?',
    evidenceNote: 'Verifies comprehension of visited-set placement mechanics and queue duplication prevention.',
    version: '1.0.0',
    answerKeyRevision: 'cm064l02-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm064-l02',
    title: 'Independent Practice: Tracing BFS Output on an Unweighted Graph',
    scenario:
      'Given an undirected graph with adjacency list:\n\n`graph = {"A": ["B", "C"], "B": ["A", "D"], "C": ["A", "D", "E"], "D": ["B", "C", "F"], "E": ["C"], "F": ["D"]}`\n\nNeighbor lists are processed in alphabetical order.',
    prompt:
      'What is the exact BFS traversal order starting from vertex `"A"`, and what is the minimum hop distance to reach vertex `"F"`?',
    options: [
      {
        id: 'p-opt-a',
        text: 'Traversal order: `["A", "B", "C", "D", "E", "F"]`; distance to F is 3 hops.',
        isCorrect: true,
        explanation:
          'Correct! Level 0: [A] (dist 0). Level 1: [B, C] (dist 1). Level 2: from B -> D (dist 2); from C -> E (dist 2). Level 3: from D -> F (dist 3). Traversal order: A, B, C, D, E, F. Path to F: A -> B -> D -> F (3 hops).',
      },
      {
        id: 'p-opt-b',
        text: 'Traversal order: `["A", "B", "D", "F", "C", "E"]`; distance to F is 3 hops.',
        isCorrect: false,
        explanation: 'Incorrect: This is a Depth-First Search order, not Breadth-First Search.',
      },
      {
        id: 'p-opt-c',
        text: 'Traversal order: `["A", "C", "B", "E", "D", "F"]`; distance to F is 2 hops.',
        isCorrect: false,
        explanation: 'Incorrect: Neighbors are processed alphabetically (B before C), and F cannot be reached in 2 hops.',
      },
      {
        id: 'p-opt-d',
        text: 'Traversal order: `["A", "B", "C", "D", "F", "E"]`; distance to F is 4 hops.',
        isCorrect: false,
        explanation: 'Incorrect: E (distance 2 from C) is enqueued before F (distance 3 from D).',
      },
    ],
    rubric: {
      observableCriteria: [
        'Correctly traces FIFO queue levels (Level 0: A, Level 1: B, C, Level 2: D, E, Level 3: F).',
        'Applies alphabetical tie-breaking consistently across neighbors.',
        'Determines exact shortest hop distance to target node.',
      ],
      evidenceMethod: 'BFS queue simulation and unweighted distance verification',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies step-by-step BFS queue tracing and shortest-path calculation.',
  },

  recap: {
    summaryPoints: [
      'Breadth-First Search (BFS) uses a FIFO queue to explore graphs layer by layer in $O(V + E)$ time.',
      'Always add vertices to `visited` on ENQUEUE to prevent duplicate queue bloat.',
      'BFS guarantees the shortest path (minimum edge count) on unweighted graphs.',
      'For weighted graphs where edges have costs or lengths, Dijkstra\'s algorithm must be used instead.',
      'BFS auxiliary space is $O(V)$ to maintain the queue and visited set.',
    ],
    deliberatePracticePrompt:
      'Draw a 6-node grid (2x3). Trace BFS from top-left to bottom-right, writing down the queue state at every step.',
    nextSuggestedOutcome: {
      id: 'CM-064-L03',
      title: 'Implement DFS with explicit stack or recursion',
      status: 'Planned Outcome',
    },
  },
}
