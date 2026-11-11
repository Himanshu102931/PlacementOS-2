import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM064_L03: LessonDefinition = {
  metadata: {
    id: 'CM-064-L03',
    moduleId: 'CM-064',
    moduleTitle: 'Graphs and traversal',
    competencyId: 'DSA-10',
    competencyTitle: 'Implement DFS with explicit stack or recursion',
    title: 'Depth-First Search: Recursive Exploration, Explicit Stack, and Order Conventions',
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-064-L02',
        title: 'Breadth-First Search: Queue Mechanics, Visited Placement, and Shortest Paths',
        status: 'satisfied',
        detail: 'Graph representation and visited sets.',
      },
      {
        id: 'CM-060-L03',
        title: 'Algorithmic Transformations: Converting Recursion to Iteration',
        status: 'satisfied',
        detail: 'Explicit stacks for recursion conversion.',
      },
    ],
    learningObjectives: [
      'Implement Depth-First Search (DFS) recursively using the runtime call stack in $O(V + E)$ time.',
      'Implement DFS iteratively using an explicit LIFO heap stack to prevent operating system stack overflow on deep graphs.',
      'Explain the reverse-push convention: pushing neighbors in reverse order onto an explicit stack guarantees identical visit order to forward recursion.',
      'Trace backtracking behavior as DFS retreats from dead ends to explore alternative branches.',
      'Compare DFS and BFS trade-offs for connectivity, cycle detection, path finding, and memory consumption.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm064l03-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-064-L03',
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
        title: 'Tarjan, Robert E. (1972). Depth-First Search and Linear Graph Algorithms',
        url: 'https://epubs.siam.org/doi/10.1137/0201010',
        note: 'Landmark foundational paper formalizing DFS exploration and tree edge classifications.',
      },
      {
        title: 'Cormen, Leiserson, Rivest, Stein (CLRS). Introduction to Algorithms (Section 22.3: Depth-first search)',
        url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/',
        note: 'Comprehensive coverage of DFS discovery times, finishing times, and backtracking.',
      },
    ],
  },

  epigraph: {
    quote: 'Depth-First Search explores to the very edge of the world before it takes a single step back.',
    citation: 'Algorithmic Exploration Maxim',
  },

  why: {
    context:
      'Imagine navigating an unfamiliar maze. You follow a single hallway as far as it goes until you hit a dead end, then back up to the most recent junction to try the next door. This is Depth-First Search (DFS). While BFS explores all immediate neighbors first, DFS dives along a single branch until it can go no further.',
    importance:
      'DFS is the workhorse of advanced graph algorithms. It powers topological sorting (resolving build dependencies), strongly connected component analysis (Tarjan\'s algorithm), maze solving, and cycle detection. Understanding how to express DFS both recursively and with an explicit stack is critical for writing robust software that avoids call stack overflow.',
    successCriteria: [
      'Write recursive DFS with a visited set.',
      'Write iterative DFS using an explicit list stack, applying the reverse-push neighbor convention.',
      'Trace backtracking step-by-step through a graph with multiple branches and dead ends.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Recursion base cases and call stack execution.',
      'LIFO Stack operations (`append` and `pop`).',
    ],
    reassurance:
      'DFS is just like the maze game: walk forward until you hit a wall, then take one step back and try the other door.',
  },

  sections: [
    {
      id: 'sec-recursive-dfs',
      title: '1. Recursive DFS and Backtracking',
      lead: 'Recursive DFS dives down each neighbor path, using the runtime call stack to remember where to backtrack.',
      paragraphs: [
        'In recursive DFS, when we arrive at vertex $u$:',
        '1. Mark $u$ as `visited`.',
        '2. Process / record $u$.',
        '3. For each neighbor $v$ of $u$: if $v$ is not in `visited`, immediately make a recursive call `dfs(v)`.',
        '4. When all neighbors of $u$ have been explored, the function returns (**backtracks**), handing control back to the caller so it can explore its next neighbor.',
        '**Backtracking**: When a path reaches a dead end (a node with no unvisited neighbors), the call stack automatically pops the current frame and resumes execution at the previous decision junction.',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `def dfs_recursive(graph: dict[str, list[str]], start: str) -> list[str]:
    visited = set()
    order = []

    def explore(u: str) -> None:
        visited.add(u)
        order.append(u)
        for v in graph.get(u, []):
            if v not in visited:
                explore(v)  # Dive deeper immediately!

    explore(start)
    return order`,
          caption: 'Recursive Depth-First Search implementation in Python.',
        },
      ],
    },
    {
      id: 'sec-explicit-stack-dfs',
      title: '2. Iterative DFS: The Reverse-Push Convention',
      lead: 'To match recursive visit order using an explicit LIFO stack, neighbors must be pushed in reverse order.',
      paragraphs: [
        'On massive graphs (such as a chain of 10,000 vertices), deep recursion crashes Python with `RecursionError: maximum recursion depth exceeded`. We convert DFS to iteration using an **explicit heap stack** (`list`).',
        '**The Reverse-Push Convention**:',
        '- In recursive DFS, iterating `for v in neighbors:` visits the first neighbor $v_1$ first, diving into its subtree before ever looking at $v_2$.',
        '- A LIFO stack pops the *most recently pushed* item. If we pushed neighbors forward ($v_1$, then $v_2$), $v_2$ would be on top and popped first!',
        '- **Rule**: To visit neighbors in the exact forward order $v_1, v_2, \\dots$, we must push them onto the stack in **reverse order** (`reversed(neighbors)`). That places $v_1$ on top of the stack, so it is popped and explored first!',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `def dfs_iterative(graph: dict[str, list[str]], start: str) -> list[str]:
    if start not in graph:
        return []

    visited = set()
    order = []
    stack = [start]

    while stack:
        u = stack.pop()
        if u not in visited:
            visited.add(u)
            order.append(u)
            # CRUCIAL: push neighbors in REVERSE order so first neighbor is popped first!
            for v in reversed(graph.get(u, [])):
                if v not in visited:
                    stack.append(v)

    return order`,
          caption: 'Iterative DFS using an explicit stack with the reverse-push convention.',
        },
      ],
    },
    {
      id: 'sec-dfs-vs-bfs-comparison',
      title: '3. Comparing DFS and BFS Trade-Offs',
      lead: 'DFS is ideal for exhaustive exploration and structure; BFS is ideal for shortest paths.',
      paragraphs: [
        'Both DFS and BFS visit every reachable vertex and edge in $O(V + E)$ time, but their search topologies differ fundamentally:',
        '- **Shortest Path**: BFS guarantees shortest paths in unweighted graphs. DFS does **NOT**; it might take a convoluted 10-edge path to reach a node that was only 1 edge away.',
        '- **Memory / Space**: In a balanced tree of branching factor $b$ and depth $d$, BFS stores the entire frontier ($O(b^d)$ nodes in the queue), while DFS stores only the current path ($O(d)$ nodes on the stack). For deep wide trees, DFS uses exponentially less memory!',
        '- **Applications**: DFS is required for Topological Sort, detecting strongly connected components, finding bridges/articulation points, and exhaustive puzzle backtracking (Sudoku, N-Queens).',
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm064-l03-dfs-trace',
    title: 'Tracing DFS Exploration and Backtracking',
    context: 'Navigating a labyrinth modeled as a directed graph.',
    scenario: 'Graph: A -> [B, C]; B -> [D, E]; C -> [F]; D -> []; E -> []; F -> []. Neighbors processed alphabetically. Trace DFS from A.',
    steps: [
      {
        stepNumber: 1,
        title: 'Start at A, visit first neighbor B',
        action: 'Visit A, dive into B',
        explanation: 'Visited: {A}. First neighbor of A is B. Call explore(B). Visited: {A, B}.',
        codeOrStructure: 'Call stack: [A, B]',
        expectedOutcome: 'A -> B',
      },
      {
        stepNumber: 2,
        title: 'Explore from B: visit first neighbor D',
        action: 'Dive into D',
        explanation: 'First neighbor of B is D. Call explore(D). Visited: {A, B, D}. D has no neighbors (dead end)!',
        codeOrStructure: 'Call stack: [A, B, D]',
        expectedOutcome: 'D reached (dead end)',
      },
      {
        stepNumber: 3,
        title: 'Backtrack from D to B, explore next neighbor E',
        action: 'explore(D) returns; explore(E) called',
        explanation: 'Backtrack to B. Next neighbor of B is E. Call explore(E). Visited: {A, B, D, E}. E has no neighbors (dead end)!',
        codeOrStructure: 'Call stack: [A, B, E]',
        expectedOutcome: 'E reached (dead end)',
      },
      {
        stepNumber: 4,
        title: 'Backtrack from E, backtrack from B, explore neighbor C of A',
        action: 'explore(E) and explore(B) return; explore(C) called',
        explanation: 'All neighbors of B are exhausted. Backtrack to A. Next neighbor of A is C. Call explore(C). Visited: {A, B, D, E, C}. C visits F -> {A, B, D, E, C, F}.',
        codeOrStructure: 'Final traversal order: ["A", "B", "D", "E", "C", "F"]',
        expectedOutcome: 'Exhaustive exploration completed',
      },
    ],
    takeaway: 'DFS dives deep to dead ends (D, E), then systematically backtracks to explore remaining branches (C, F).',
  },

  misconceptions: [
    {
      id: 'misc-cm064-l03-dfs-shortest-path',
      misconception: 'DFS finds the shortest path to a target if you terminate as soon as the target is found.',
      reality: 'DFS finds A path, but almost never the SHORTEST path! Because DFS dives deep along the first branch it sees, it may follow a winding 20-node path to reach a node that was directly adjacent to the start. Only BFS guarantees shortest unweighted paths.',
      whyItMatters: 'Using DFS for shortest-path queries returns bloated, inefficient routes.',
    },
    {
      id: 'misc-cm064-l03-stack-push-order',
      misconception: 'Pushing neighbors in forward order onto a LIFO stack produces the same sequence as recursive DFS.',
      reality: 'A stack reverses whatever you push into it. If neighbors are [1, 2], pushing 1 then 2 leaves 2 on top, so 2 is explored first! To match forward recursive order, you must push neighbors in reverse order [2, 1].',
      whyItMatters: 'Ignoring push order causes iterative and recursive DFS to produce different traversal sequences.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm064-l03',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Comparing Stack Push Order and Traversal Sequence',
    prompt:
      'Consider vertex $U$ with neighbors `["X", "Y", "Z"]`. In recursive DFS, neighbors are explored in the order `for v in ["X", "Y", "Z"]: ...`.\n\nIn what order must `["X", "Y", "Z"]` be pushed onto an iterative LIFO stack so that `"X"` is popped and explored first?',
    options: [
      {
        id: 'opt-a',
        text: 'Push in reverse order: push `"Z"`, then `"Y"`, then `"X"` (`for v in reversed(neighbors): stack.append(v)`).',
        isCorrect: true,
        explanation:
          'Correct! Because a LIFO stack pops the most recently pushed item, pushing Z first, then Y, then X leaves X at the top of the stack. When `stack.pop()` is called next, X is removed and explored first, exactly matching the recursive order!',
      },
      {
        id: 'opt-b',
        text: 'Push in forward order: push `"X"`, then `"Y"`, then `"Z"`.',
        isCorrect: false,
        explanation: 'Incorrect: Pushing forward leaves Z on top, meaning Z would be explored first instead of X.',
      },
      {
        id: 'opt-c',
        text: 'Push only `"X"` and discard `"Y"` and `"Z"`.',
        isCorrect: false,
        explanation: 'Incorrect: Discarding neighbors would leave parts of the graph unexplored.',
      },
      {
        id: 'opt-d',
        text: 'The push order does not matter because stacks are FIFO.',
        isCorrect: false,
        explanation: 'Incorrect: Stacks are LIFO (Last-In, First-Out), not FIFO.',
      },
    ],
    hint: 'A stack is Last-In, First-Out. What item must be pushed LAST if you want it to come out FIRST?',
    evidenceNote: 'Verifies understanding of LIFO stack mechanics in iterative DFS.',
    version: '1.0.0',
    answerKeyRevision: 'cm064l03-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm064-l03',
    title: 'Independent Practice: Tracing Recursive DFS Output and Backtracking',
    scenario:
      'Given the directed graph represented by:\n\n`graph = {"1": ["2", "4"], "2": ["3"], "3": [], "4": ["5"], "5": []}`\n\nNeighbor lists are processed in numerical order.',
    prompt:
      'What is the exact Depth-First Search traversal sequence starting from vertex `"1"`?',
    options: [
      {
        id: 'p-opt-a',
        text: '`["1", "2", "3", "4", "5"]`',
        isCorrect: true,
        explanation:
          'Correct! Start at 1. First neighbor of 1 is 2. 2 dives to its neighbor 3. 3 has no neighbors, so DFS backtracks from 3 to 2, then from 2 to 1. 1 then visits its second neighbor 4. 4 dives to its neighbor 5. Traversal sequence: 1 -> 2 -> 3 -> 4 -> 5.',
      },
      {
        id: 'p-opt-b',
        text: '`["1", "2", "4", "3", "5"]`',
        isCorrect: false,
        explanation: 'Incorrect: This is a Breadth-First Search sequence (visiting 2 and 4 before diving to 3).',
      },
      {
        id: 'p-opt-c',
        text: '`["1", "4", "5", "2", "3"]`',
        isCorrect: false,
        explanation: 'Incorrect: Neighbors are processed in numerical order, so 2 must be explored before 4.',
      },
      {
        id: 'p-opt-d',
        text: '`["3", "2", "5", "4", "1"]`',
        isCorrect: false,
        explanation: 'Incorrect: This is a post-order / topological order, not the DFS discovery sequence.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Traces recursive DFS diving into branch 1 -> 2 -> 3 before exploring branch 4 -> 5.',
        'Observes numerical ordering across adjacent neighbors.',
        'Demonstrates backtracking from dead-end leaf node 3 to root 1.',
      ],
      evidenceMethod: 'DFS recursive branch tracing and backtracking verification',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies step-by-step tracing of recursive DFS with backtracking.',
  },

  recap: {
    summaryPoints: [
      'Depth-First Search (DFS) dives deeply down each branch before backtracking in $O(V + E)$ time.',
      'Recursive DFS uses the operating system call stack to store active search paths.',
      'To prevent stack overflow on deep graphs, use an explicit heap stack with the reverse-push convention.',
      'DFS does not find the shortest path; use BFS for shortest unweighted paths.',
      'DFS is the foundation of topological sorting, cycle detection, and maze backtracking.',
    ],
    deliberatePracticePrompt:
      'Given a 4-node diamond graph (1 -> [2, 3], 2 -> [4], 3 -> [4], 4 -> []), write down both the BFS and DFS traversal sequences from 1 on paper.',
    nextSuggestedOutcome: {
      id: 'CM-064-L04',
      title: 'Diagnose traversal cycles and disconnected components',
      status: 'Planned Outcome',
    },
  },
}
