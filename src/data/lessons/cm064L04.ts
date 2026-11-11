import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM064_L04: LessonDefinition = {
  metadata: {
    id: 'CM-064-L04',
    moduleId: 'CM-064',
    moduleTitle: 'Graphs and traversal',
    competencyId: 'DSA-10',
    competencyTitle: 'Diagnose traversal cycles and disconnected components',
    title: 'Graph Diagnostics: Cycle Detection, 3-Coloring, and Disconnected Components',
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-064-L03',
        title: 'Depth-First Search: Recursive Exploration, Explicit Stack, and Order Conventions',
        status: 'satisfied',
        detail: 'DFS recursive exploration and backtracking.',
      },
    ],
    learningObjectives: [
      'Iterate over all vertices $v \\in V$ in an outer loop to discover all disconnected components in a disconnected graph.',
      'Detect cycles in undirected graphs by tracking the immediate parent vertex during DFS.',
      'Detect cycles in directed graphs using 3-state node coloring (Unvisited, Visiting / Active on Stack, Visited).',
      'Diagnose circular dependencies in build pipelines, package management, and financial transaction graphs.',
      'Count the number of connected components in an undirected network in $O(V + E)$ time.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm064l04-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-064-L04',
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
        title: 'Cormen, Leiserson, Rivest, Stein (CLRS). Introduction to Algorithms (Section 22.3: Depth-first search & cycle detection)',
        url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/',
        note: 'Classification of tree edges, back edges, forward edges, and cross edges in DFS.',
      },
      {
        title: 'Tarjan, Robert E. (1972). Depth-First Search and Linear Graph Algorithms',
        url: 'https://epubs.siam.org/doi/10.1137/0201010',
        note: 'Formal cycle detection and connected component decomposition.',
      },
    ],
  },

  epigraph: {
    quote: 'In a directed graph, a cycle is not merely a closed loop—it is a perpetual motion machine that prevents time from advancing.',
    citation: 'Dependency Resolution Maxim',
  },

  why: {
    context:
      'Package managers like `npm`, `pip`, and `cargo` construct directed graphs of software libraries. If library A requires library B, and library B requires library A, the build engine enters a deadly circular dependency deadlock. In database transactions, cycles in wait-for graphs cause permanent deadlocks. In road networks, disconnected islands prevent travel.',
    importance:
      'Beginner implementations of BFS/DFS often assume a single continuous connected graph starting from vertex 0, completely missing disconnected islands! Furthermore, detecting cycles in directed graphs is fundamentally different from undirected graphs: a simple `visited` set does not work for directed cycles. Mastering 3-state coloring and component loops is vital for real-world graph engineering.',
    successCriteria: [
      'Write a component-loop wrapper that traverses all disconnected islands in a graph.',
      'Detect cycles in an undirected graph by excluding the immediate parent.',
      'Implement 3-state coloring (0=unvisited, 1=visiting, 2=visited) to detect cycles in directed graphs.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'DFS recursion and backtracking from CM-064-L03.',
      'Difference between directed and undirected edges from CM-064-L01.',
    ],
    reassurance:
      'Detecting a cycle in a directed graph is simple: if while exploring, you run into a node that is currently in your active exploration path (an ancestor), you have found a cycle.',
  },

  sections: [
    {
      id: 'sec-disconnected-components',
      title: '1. Disconnected Graphs: The Outer Component Loop',
      lead: 'Calling DFS/BFS once only explores the reachable component. An outer loop over all vertices is required to discover disconnected islands.',
      paragraphs: [
        'A graph is **disconnected** if there are pairs of vertices with no path between them. For example, islands in an archipelago or separate user friend networks.',
        'If you run `dfs(graph, "A")`, the search only visits nodes connected to "A". If an isolated node "Z" exists, it will never be reached!',
        '**The Universal Outer Loop Pattern**:',
        'To guarantee 100% coverage of all vertices and count the number of connected components:',
        '1. Maintain a global `visited` set.',
        '2. Loop over every vertex $v \\in V$ in the graph.',
        '3. If $v$ is not in `visited`, a **new disconnected component** has been found! Increment the component count and initiate a full traversal starting from $v$.',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `def count_connected_components(graph: dict[str, list[str]]) -> int:
    visited = set()
    component_count = 0

    def dfs(u: str) -> None:
        visited.add(u)
        for v in graph.get(u, []):
            if v not in visited:
                dfs(v)

    # Outer loop guarantees all disconnected components are found:
    for node in graph:
        if node not in visited:
            component_count += 1
            dfs(node)

    return component_count

# Example: {A: [B], B: [A], C: [D], D: [C], E: []} -> 3 components!`,
          caption: 'Outer component loop discovering all disconnected components in O(V + E) time.',
        },
      ],
    },
    {
      id: 'sec-undirected-cycle-detection',
      title: '2. Undirected Cycle Detection: The Parent Check',
      lead: 'In an undirected graph, an edge back to your immediate parent is NOT a cycle. Any other visited neighbor IS a cycle.',
      paragraphs: [
        'Because undirected edges are bidirectional, when you travel from $A \\rightarrow B$, the adjacency list of $B$ naturally lists $A$ as a neighbor.',
        'If you simply checked `if neighbor in visited: return True`, you would falsely report a cycle between every single pair of connected nodes!',
        '**The Solution: Pass the Parent Parameter**:',
        'When calling `dfs(u, parent)`:',
        '- For each neighbor $v$ of $u$:',
        '  - If $v == parent$: skip it! This is just the bidirectional edge you arrived on.',
        '  - If $v \\in visited$ and $v \\neq parent$: a **cycle exists**! You have reached an already-visited vertex through a completely different path.',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `def has_cycle_undirected(graph: dict[str, list[str]]) -> bool:
    visited = set()

    def dfs(u: str, parent: str | None) -> bool:
        visited.add(u)
        for v in graph.get(u, []):
            if v not in visited:
                if dfs(v, u):
                    return True
            elif v != parent:
                # Reached a visited node that is NOT the parent -> CYCLE!
                return True
        return False

    for node in graph:
        if node not in visited:
            if dfs(node, None):
                return True
    return False`,
          caption: 'Undirected cycle detection using parent pointer verification.',
        },
      ],
    },
    {
      id: 'sec-directed-cycle-3coloring',
      title: '3. Directed Cycle Detection: 3-State Coloring',
      lead: 'In a directed graph, a cycle exists if and only if an edge points to an active ancestor on the recursion stack.',
      paragraphs: [
        'In a directed graph, running into an already-visited node does NOT necessarily mean there is a cycle! Consider the diamond graph: $A \\rightarrow B$, $A \\rightarrow C$, $B \\rightarrow D$, $C \\rightarrow D$. There is NO cycle here (all arrows point forward).',
        'To detect cycles in directed graphs, we categorize each node into one of **3 states**:',
        '- **0 = UNVISITED**: Node has not been touched yet.',
        '- **1 = VISITING (Active on Recursion Stack)**: Currently being explored; its descendants are still being traversed.',
        '- **2 = VISITED (Fully Explored)**: All descendants have been completely explored and backtracked from.',
        '**The Rule**: If a directed edge points to a node that is currently in state **1 (VISITING)**, that node is an ancestor on the active call stack! This is a **back-edge**, which proves the existence of a circular directed cycle.',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `def has_cycle_directed(graph: dict[str, list[str]]) -> bool:
    # 0 = UNVISITED, 1 = VISITING (on stack), 2 = VISITED (done)
    state = {u: 0 for u in graph}

    def dfs(u: str) -> bool:
        state[u] = 1  # Mark as VISITING (active on recursion stack)

        for v in graph.get(u, []):
            if state.get(v, 0) == 1:
                return True  # Back-edge to an active ancestor -> CYCLE FOUND!
            if state.get(v, 0) == 0:
                if dfs(v):
                    return True

        state[u] = 2  # Mark as VISITED (backtracking complete)
        return False

    for node in graph:
        if state[node] == 0:
            if dfs(node):
                return True
    return False`,
          caption: 'Directed cycle detection using 3-state node coloring (white, gray, black).',
        },
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm064-l04-cycle-trace',
    title: 'Tracing Directed Cycle Detection on a Build Graph',
    context: 'Auditing a build dependency graph for circular references.',
    scenario: 'Packages: A -> [B]; B -> [C]; C -> [A]. Trace 3-state coloring from A.',
    steps: [
      {
        stepNumber: 1,
        title: 'Start at A: mark VISITING',
        action: 'state[A] = 1',
        explanation: 'Active recursion stack: [A]. Next neighbor is B.',
        codeOrStructure: 'state: {A: 1, B: 0, C: 0}',
        expectedOutcome: 'A is visiting',
      },
      {
        stepNumber: 2,
        title: 'Explore B: mark VISITING',
        action: 'state[B] = 1',
        explanation: 'Active recursion stack: [A, B]. Next neighbor is C.',
        codeOrStructure: 'state: {A: 1, B: 1, C: 0}',
        expectedOutcome: 'B is visiting',
      },
      {
        stepNumber: 3,
        title: 'Explore C: mark VISITING',
        action: 'state[C] = 1',
        explanation: 'Active recursion stack: [A, B, C]. Neighbor of C is A.',
        codeOrStructure: 'state: {A: 1, B: 1, C: 1}',
        expectedOutcome: 'C is visiting',
      },
      {
        stepNumber: 4,
        title: 'Inspect neighbor A from C: detect cycle',
        action: 'Check state[A]',
        explanation: 'State of A is 1 (VISITING)! A is on the active call stack. An edge from C to A creates a closed directed loop A -> B -> C -> A. Cycle detected!',
        codeOrStructure: 'state[A] == 1 -> return True',
        expectedOutcome: 'Circular dependency reported',
      },
    ],
    takeaway: 'Encountering a node in state 1 (VISITING) proves the edge points back to an ancestor on the current path, confirming a cycle.',
  },

  misconceptions: [
    {
      id: 'misc-cm064-l04-simple-visited-for-directed',
      misconception: 'You can detect cycles in directed graphs by checking if a neighbor is in a simple visited set.',
      reality: 'In directed graphs, converging paths (like diamond graphs A -> B, A -> C, B -> D, C -> D) visit D twice, but contain NO cycles! A cycle only exists if the neighbor is on the CURRENT ACTIVE call stack (state 1), not just previously visited in another branch (state 2).',
      whyItMatters: 'Using a simple visited set falsely flags valid DAGs (Directed Acyclic Graphs) as cyclic.',
    },
    {
      id: 'misc-cm064-l04-single-dfs-sees-all',
      misconception: 'Running DFS from node 0 visits all nodes in the graph.',
      reality: 'If the graph has multiple disconnected components (or isolated nodes), a single DFS call will only visit the component containing node 0. An outer loop over all vertices is required to explore every component.',
      whyItMatters: 'Failing to loop over all vertices leaves disconnected sub-graphs uninspected.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm064-l04',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Identifying Cycles in Directed Graphs',
    prompt:
      'Consider the directed graph with edges:\n\n- `1 -> 2`\n- `1 -> 3`\n- `2 -> 4`\n- `3 -> 4`\n\nWhen running the 3-state cycle detection algorithm starting from node `1` (exploring path `1 -> 2 -> 4` first), node `4` is marked as `state = 2` (VISITED). When DFS backtracks and explores `3 -> 4`, does the algorithm flag this as a cycle?',
    options: [
      {
        id: 'opt-a',
        text: 'No, because node `4` is in `state = 2` (fully explored), not `state = 1` (actively on the recursion stack).',
        isCorrect: true,
        explanation:
          'Correct! An edge to a node in state 2 (cross-edge or forward-edge) simply means an alternative path converges on an already-finished node. Because 4 is NOT in state 1 (it is not an ancestor on the current call stack), there is no cycle!',
      },
      {
        id: 'opt-b',
        text: 'Yes, because node 4 was already visited, which always indicates a cycle.',
        isCorrect: false,
        explanation: 'Incorrect: A node in state 2 does not cause a cycle; only a node in state 1 (active ancestor) causes a cycle.',
      },
      {
        id: 'opt-c',
        text: 'Yes, because the graph contains 4 nodes and 4 edges.',
        isCorrect: false,
        explanation: 'Incorrect: Having |E| == |V| does not imply a cycle in a directed graph.',
      },
      {
        id: 'opt-d',
        text: 'The algorithm crashes with a KeyError.',
        isCorrect: false,
        explanation: 'Incorrect: All nodes are initialized in the state dictionary.',
      },
    ],
    hint: 'State 1 means the node is an ancestor on the current recursion path. State 2 means the node was already completed in an earlier branch. Which state triggers a cycle?',
    evidenceNote: 'Verifies comprehension of 3-state directed cycle detection and cross-edge handling.',
    version: '1.0.0',
    answerKeyRevision: 'cm064l04-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm064-l04',
    title: 'Independent Practice: Counting Connected Components in an Undirected Network',
    scenario:
      'You are auditing an IoT sensor network to see how many disconnected radio clusters exist. The sensors and their bidirectional radio links are:\n\n- Sensors: `{"S1", "S2", "S3", "S4", "S5", "S6"}`\n- Links: `(S1, S2)`, `(S2, S3)`, `(S4, S5)`\n- `S6` is an isolated sensor that has zero radio links to any other sensor.',
    prompt:
      'How many connected components exist in this sensor network, and what are their member groupings?',
    options: [
      {
        id: 'p-opt-a',
        text: '3 connected components: `{"S1", "S2", "S3"}`, `{"S4", "S5"}`, and `{"S6"}`.',
        isCorrect: true,
        explanation:
          'Correct! Component 1 consists of the connected cluster {S1, S2, S3}. Component 2 consists of the connected pair {S4, S5}. Component 3 consists of the standalone isolated node {S6}. Total connected components = 3.',
      },
      {
        id: 'p-opt-b',
        text: '2 connected components: `{"S1", "S2", "S3"}` and `{"S4", "S5"}`; S6 is ignored.',
        isCorrect: false,
        explanation: 'Incorrect: An isolated vertex with degree 0 is a valid connected component of size 1 and cannot be ignored.',
      },
      {
        id: 'p-opt-c',
        text: '1 connected component containing all 6 sensors.',
        isCorrect: false,
        explanation: 'Incorrect: There are no edges connecting S1/S2/S3 to S4/S5 or S6.',
      },
      {
        id: 'p-opt-d',
        text: '6 connected components, one for each sensor.',
        isCorrect: false,
        explanation: 'Incorrect: Sensors with links belong to the same component.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Correctly partitions an undirected graph into connected components.',
        'Treats isolated vertices (degree 0) as valid components of size 1.',
        'Accurately calculates total component count.',
      ],
      evidenceMethod: 'Connected component decomposition and isolated vertex handling verification',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies connected component counting with isolated nodes in undirected graphs.',
  },

  recap: {
    summaryPoints: [
      'To explore all nodes in a disconnected graph, use an outer loop over all $v \\in V$ initiating a traversal for every unvisited node.',
      'In undirected graphs, detect cycles by checking if a visited neighbor is NOT the immediate parent.',
      'In directed graphs, detect cycles using 3-state coloring: 0=unvisited, 1=visiting, 2=visited.',
      'A back-edge to a node in state 1 (active on recursion stack) proves a directed cycle.',
      'Both component counting and cycle detection execute in optimal $O(V + E)$ linear time.',
    ],
    deliberatePracticePrompt:
      'Draw a directed graph with 4 nodes that contains a cycle, and one with 4 nodes that has converging paths but NO cycle. Trace the 3-state array for both.',
    nextSuggestedOutcome: {
      id: 'CM-072-L02',
      title: 'Solve syllogisms and logical deductions',
      status: 'Planned Outcome',
    },
  },
}
