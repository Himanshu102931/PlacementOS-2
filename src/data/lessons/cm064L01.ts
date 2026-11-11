import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM064_L01: LessonDefinition = {
  metadata: {
    id: 'CM-064-L01',
    moduleId: 'CM-064',
    moduleTitle: 'Graphs and traversal',
    competencyId: 'DSA-10',
    competencyTitle: 'Represent graphs as adjacency lists',
    title: 'Graph Representation: Vertices, Edges, Adjacency Lists, and Memory Complexity',
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-024-L01',
        title: 'Choosing Appropriate Data Structures: Lists, Tuples, Sets, and Dictionaries',
        status: 'satisfied',
        detail: 'Hash maps (dictionaries) and lists.',
      },
    ],
    learningObjectives: [
      'Define graphs formally using vertex sets $V$ and edge sets $E$, distinguishing directed from undirected edges.',
      'Construct adjacency list representations in Python using dictionaries of lists/sets (`dict[Node, list[Node]]`).',
      'Contrast adjacency lists with adjacency matrices regarding space complexity ($O(V + E)$ vs. $O(V^2)$) and neighbor lookup efficiency.',
      'Represent edge cases accurately: isolated vertices (degree 0), sink vertices (no outgoing edges), self-loops, and parallel edges.',
      'Calculate the exact degree (in-degree and out-degree) of vertices from an adjacency list representation.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm064l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-064-L01',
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
        title: 'Cormen, Leiserson, Rivest, Stein (CLRS). Introduction to Algorithms (Chapter 22: Elementary Graph Algorithms)',
        url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/',
        note: 'Authoritative specification of graph representations, adjacency lists, and adjacency matrices.',
      },
      {
        title: 'Sedgewick, Robert & Wayne, Kevin. Algorithms, 4th Edition (Section 4.1: Undirected Graphs)',
        url: 'https://algs4.cs.princeton.edu/41graph/',
        note: 'Practical implementation patterns for sparse graphs in software systems.',
      },
    ],
  },

  epigraph: {
    quote: 'A graph is the most liberating structure in computer science: it has no root, no parent, and no rules except connection.',
    citation: 'Graph Theory Maxim',
  },

  why: {
    context:
      'Unlike trees—which are restricted to strict hierarchy with one root and no cycles—a graph can connect any entity to any other entity. Social networks model users as vertices and friendships as edges. Web crawlers model pages as vertices and hyperlinks as directed edges. Road maps model intersections as vertices and streets as edges.',
    importance:
      'Choosing how to represent a graph in computer memory is the first and most critical architectural decision. Storing a sparse graph with 1,000,000 vertices as an adjacency matrix requires a staggering 1 trillion memory cells (terabytes), whereas an adjacency list requires only a few megabytes. Knowing when to use an adjacency list is fundamental for all graph programming.',
    successCriteria: [
      'Translate a network diagram or edge list into a Python adjacency list.',
      'Differentiate directed graphs from undirected graphs in edge storage.',
      'Represent isolated nodes with empty neighbor lists so they are not silently dropped.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Python dictionaries (`dict`) and lists (`list`).',
      'Basic concept of vertices (nodes) and edges (links).',
    ],
    reassurance:
      'An adjacency list sounds sophisticated, but in Python it is literally just a dictionary where each key is a node name, and its value is a list of its immediate neighbors.',
  },

  sections: [
    {
      id: 'sec-graph-formalism',
      title: '1. What is a Graph? Vertices, Edges, and Direction',
      lead: 'A graph G = (V, E) is defined by a set of vertices V and a set of edges E.',
      paragraphs: [
        'A graph consists of two components:',
        '- **Vertices ($V$)**: The entities or nodes (e.g., cities, users, computers).',
        '- **Edges ($E$)**: The connections or links between pairs of vertices.',
        '**Directionality Matters**:',
        '1. **Undirected Graph**: Edges are two-way symmetric streets. If an edge exists between $A$ and $B$, you can travel from $A$ to $B$ AND from $B$ to $A$. In an adjacency list, this edge must be stored in both directions: $A \\rightarrow B$ and $B \\rightarrow A$.',
        '2. **Directed Graph (Digraph)**: Edges are one-way arrows. An edge from $A \\rightarrow B$ means you can travel from $A$ to $B$, but NOT from $B$ to $A$ unless an explicit reverse edge $(B \\rightarrow A)$ also exists.',
        '- **Out-Degree**: The number of outgoing edges leaving a vertex.',
        '- **In-Degree**: The number of incoming edges entering a vertex.',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `# Building an undirected graph from an edge list:
edges = [("A", "B"), ("A", "C"), ("B", "D")]
adj_list = {}

for u, v in edges:
    if u not in adj_list: adj_list[u] = []
    if v not in adj_list: adj_list[v] = []
    # Both directions recorded for undirected graph:
    adj_list[u].append(v)
    adj_list[v].append(u)

# Result:
# {'A': ['B', 'C'], 'B': ['A', 'D'], 'C': ['A'], 'D': ['B']}`,
          caption: 'Constructing an undirected adjacency list from an edge list in Python.',
        },
      ],
    },
    {
      id: 'sec-adj-list-vs-matrix',
      title: '2. Adjacency List vs. Adjacency Matrix',
      lead: 'Adjacency lists are optimal for sparse graphs; adjacency matrices are only practical for dense graphs.',
      paragraphs: [
        'There are two canonical ways to represent a graph in memory:',
        '1. **Adjacency Matrix**: A 2D boolean array $M$ of size $|V| \\times |V|$, where $M[u][v] = 1$ if an edge exists from $u$ to $v$.',
        '   - **Space**: Strictly $O(V^2)$ memory, regardless of how few edges exist.',
        '   - **Edge Check**: Checking if $(u, v)$ exists takes $O(1)$ time.',
        '   - **Finding Neighbors**: Finding all neighbors of $u$ requires scanning all $V$ columns, taking $O(V)$ time.',
        '2. **Adjacency List**: An array or hash map of length $|V|$, where entry $u$ contains a list of only its adjacent neighbors.',
        '   - **Space**: Strictly $O(V + E)$ memory.',
        '   - **Finding Neighbors**: Takes $O(\\text{degree}(u))$ time, which is optimal.',
        'Because almost all real-world graphs (social networks, road maps, web links) are **sparse** (where $|E| \\ll |V|^2$), the adjacency list is the undisputed standard in modern software engineering.',
      ],
      tables: [
        {
          id: 'tbl-cm064-l01-adj-comparison',
          caption: 'Complexity Comparison: Adjacency List vs. Adjacency Matrix',
          headers: ['Operation / Property', 'Adjacency List', 'Adjacency Matrix'],
          rows: [
            ['Memory Storage Space', 'O(V + E) (Optimal for sparse)', 'O(V^2) (Expensive)'],
            ['Iterate Over All Neighbors of u', 'O(degree(u)) (Fast)', 'O(V) (Slow for sparse)'],
            ['Check If Edge (u, v) Exists', 'O(degree(u))', 'O(1) (Instant)'],
            ['Add a New Edge', 'O(1)', 'O(1)'],
          ],
        },
      ],
    },
    {
      id: 'sec-edge-cases-isolated-sinks',
      title: '3. Critical Representation Edge Cases',
      lead: 'Handling isolated nodes, sink vertices, and self-loops defensively.',
      paragraphs: [
        'When representing graphs, always watch out for these boundary conditions:',
        '1. **Isolated Vertices (Degree 0)**: A vertex that has no edges connected to it must still appear in the adjacency list as an empty list: `adj_list[u] = []`. If you only add vertices when processing edges, isolated vertices will be lost from the graph!',
        '2. **Sink Vertices in Directed Graphs**: A vertex that has incoming edges but zero outgoing edges (out-degree 0). It must have an entry with an empty list `adj[sink] = []` to prevent `KeyError` crashes when algorithms iterate through its neighbors.',
        '3. **Self-Loops**: An edge connecting a vertex to itself $(u, u)$. In an adjacency list, $u$ simply appears in its own neighbor list: `adj[u] = [u]`.',
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm064-l01-network-modeling',
    title: 'Representing a Server Cluster with an Isolated Node',
    context: 'Modeling a cloud server cluster with connected worker nodes and a newly provisioned standby server.',
    scenario: 'Servers: S1, S2, S3, S4. Directed communication: S1 -> S2, S1 -> S3, S2 -> S3. S3 has no outgoing connections. S4 is an isolated standby node.',
    steps: [
      {
        stepNumber: 1,
        title: 'Initialize all known vertices with empty neighbor lists',
        action: 'Map every vertex in V to []',
        explanation: 'Guarantees isolated node S4 and sink node S3 are present in the graph.',
        codeOrStructure: 'adj = {"S1": [], "S2": [], "S3": [], "S4": []}',
        expectedOutcome: '4 vertices registered',
      },
      {
        stepNumber: 2,
        title: 'Add directed edges',
        action: 'Append targets to sources',
        explanation: 'S1 -> S2: adj["S1"].append("S2"). S1 -> S3: adj["S1"].append("S3"). S2 -> S3: adj["S2"].append("S3").',
        codeOrStructure: 'adj["S1"] = ["S2", "S3"]; adj["S2"] = ["S3"]',
        expectedOutcome: 'Edges mapped',
      },
      {
        stepNumber: 3,
        title: 'Inspect out-degrees and in-degrees',
        action: 'Verify counts',
        explanation: 'S1: out-degree 2, in-degree 0. S2: out-degree 1, in-degree 1. S3: out-degree 0 (sink), in-degree 2. S4: out-degree 0, in-degree 0 (isolated).',
        codeOrStructure: 'adj = {"S1": ["S2", "S3"], "S2": ["S3"], "S3": [], "S4": []}',
        expectedOutcome: 'Complete valid digraph',
      },
    ],
    takeaway: 'Always initialize all vertices first so that isolated nodes and sinks are preserved with empty neighbor lists.',
  },

  misconceptions: [
    {
      id: 'misc-cm064-l01-matrix-always-fine',
      misconception: 'Adjacency matrices are always fine to use because memory is cheap.',
      reality: 'A graph with 100,000 vertices (common in road maps or social graphs) requires a matrix of size 100,000 * 100,000 = 10,000,000,000 cells (10 GB RAM). An adjacency list for 100,000 vertices with 300,000 edges takes less than 15 MB.',
      whyItMatters: 'Using matrices on large sparse graphs triggers immediate Out-Of-Memory exceptions.',
    },
    {
      id: 'misc-cm064-l01-undirected-single-entry',
      misconception: 'In an undirected graph, storing edge (u, v) under u is sufficient.',
      reality: 'An undirected edge is bidirectional. If you only store v in u\'s list, when you traverse starting from v, you will not be able to see u as a neighbor! Both u -> v and v -> u must be recorded.',
      whyItMatters: 'Failing to record bidirectional edges causes graph traversals to miss valid paths.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm064-l01',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Calculating Space Complexity of a Sparse Graph',
    prompt:
      'A social network graph has $|V| = 500,000$ users, and each user has an average of 40 friends (undirected edges), giving $|E| = 10,000,000$ edges.\n\nWhat is the auxiliary space complexity to store this graph using an **adjacency list**, and how does it compare to an **adjacency matrix**?',
    options: [
      {
        id: 'opt-a',
        text: 'Adjacency list uses $O(V + E)$ space (proportional to $500,000 + 10,000,000$), whereas an adjacency matrix would require $O(V^2)$ space ($250,000,000,000$ cells).',
        isCorrect: true,
        explanation:
          'Correct! The adjacency list stores each vertex and each edge once (or twice for undirected), totaling $O(V + E)$ entries (around 20 million pointer entries, easily fitting in < 200 MB). An adjacency matrix would require $500,000 \\times 500,000 = 2.5 \\times 10^{11}$ entries (250 gigabytes!), which is infeasible.',
      },
      {
        id: 'opt-b',
        text: 'Both data structures consume $O(V \\times E)$ space.',
        isCorrect: false,
        explanation: 'Incorrect: Adjacency list is $O(V + E)$, not $O(V \\times E)$.',
      },
      {
        id: 'opt-c',
        text: 'Adjacency list uses $O(V^2)$ space, while adjacency matrix uses $O(V + E)$ space.',
        isCorrect: false,
        explanation: 'Incorrect: Exactly inverted.',
      },
      {
        id: 'opt-d',
        text: 'Adjacency list uses $O(1)$ space because it uses dictionaries.',
        isCorrect: false,
        explanation: 'Incorrect: Dictionaries scale linearly with the number of keys and values.',
      },
    ],
    hint: 'Adjacency list stores vertices plus edges: V + E. Adjacency matrix stores a V x V grid.',
    evidenceNote: 'Verifies calculation and comparison of graph storage complexity on sparse networks.',
    version: '1.0.0',
    answerKeyRevision: 'cm064l01-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm064-l01',
    title: 'Independent Practice: Representing Directed Graphs with Sinks and Isolated Nodes',
    scenario:
      'You are auditing a package dependency resolver. Packages are: `A`, `B`, `C`, `D`. Dependency rules: `A` imports `B`, `A` imports `C`, and `B` imports `C`. Package `C` imports nothing (a pure leaf library). Package `D` is a standalone script that imports nothing and is imported by nothing.',
    prompt:
      'What is the correct adjacency list representation of this dependency graph in Python?',
    options: [
      {
        id: 'p-opt-a',
        text: '`{"A": ["B", "C"], "B": ["C"], "C": [], "D": []}`',
        isCorrect: true,
        explanation:
          'Correct! Package A has outgoing edges to B and C. Package B has an outgoing edge to C. Package C has no outgoing edges, so its neighbor list is empty `[]`. Standalone package D has no edges, so its neighbor list is empty `[]`. All 4 packages are present as keys.',
      },
      {
        id: 'p-opt-b',
        text: '`{"A": ["B", "C"], "B": ["C"]}`',
        isCorrect: false,
        explanation: 'Incorrect: Omits sink node C and isolated node D from the graph representation!',
      },
      {
        id: 'p-opt-c',
        text: '`{"A": ["B", "C"], "B": ["C"], "C": ["A", "B"], "D": []}`',
        isCorrect: false,
        explanation: 'Incorrect: Treats the graph as undirected by adding reverse imports to C.',
      },
      {
        id: 'p-opt-d',
        text: '`{"A": ["B"], "B": ["C"], "C": ["D"], "D": []}`',
        isCorrect: false,
        explanation: 'Incorrect: Misrepresents the edges; A imports C directly and D has no connection to C.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Represents directed edges accurately without adding spurious reverse edges.',
        'Preserves sink node with empty list [] rather than omitting it.',
        'Preserves isolated node with empty list [] rather than dropping it.',
      ],
      evidenceMethod: 'Dependency graph translation and edge-case boundary verification',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies defensive adjacency list construction with isolated and sink vertices.',
  },

  recap: {
    summaryPoints: [
      'A graph $G = (V, E)$ consists of vertices $V$ and directed or undirected edges $E$.',
      'Undirected edges are bidirectional and must be stored in both directions in adjacency lists.',
      'Adjacency lists take $O(V + E)$ space, making them vastly superior to $O(V^2)$ matrices for sparse graphs.',
      'Always initialize all vertices with empty lists `[]` so that isolated vertices and sinks are preserved.',
      'Checking neighbors takes $O(\\text{degree}(u))$ time in an adjacency list.',
    ],
    deliberatePracticePrompt:
      'Given the edges [(1, 2), (2, 3), (3, 1), (4, 4)] where 4 has a self-loop, write out the adjacency list as a Python dictionary on paper.',
    nextSuggestedOutcome: {
      id: 'CM-064-L02',
      title: 'Implement BFS with a queue and visited structure',
      status: 'Planned Outcome',
    },
  },
}
