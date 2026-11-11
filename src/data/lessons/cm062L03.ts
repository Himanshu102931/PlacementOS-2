import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM062_L03: LessonDefinition = {
  metadata: {
    id: 'CM-062-L03',
    moduleId: 'CM-062',
    moduleTitle: 'Trees',
    competencyId: 'DSA-08',
    competencyTitle: 'Reason about depth, balance and empty-tree cases',
    title: 'Tree Metrics & Structural Invariants: Depth, Height, Balance, and Edge Cases',
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-062-L02',
        title: 'Binary Search Trees: Maintaining Ordering Invariants Through Searches and Lookups',
        status: 'satisfied',
        detail: 'Tree height and search path length.',
      },
    ],
    learningObjectives: [
      'Distinguish precisely between node depth (edges from root) and node height (edges to deepest leaf).',
      'Establish consistent conventions for tree height (empty tree = -1 edges, single node = 0 edges).',
      'Define height-balance: a binary tree is balanced if and only if for every node, $|height(left) - height(right)| \\le 1$.',
      'Calculate theoretical height bounds: minimum height $\\lfloor \\log_2 N \\rfloor$ versus maximum height $N - 1$.',
      'Implement recursive algorithms to calculate tree height and detect balance in $O(N)$ time with graceful empty-tree handling.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm062l03-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-062-L03',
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
        title: 'Cormen, Leiserson, Rivest, Stein (CLRS). Introduction to Algorithms (Appendix B: Trees)',
        url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/',
        note: 'Formal mathematical definitions of tree depth, height, and complete trees.',
      },
      {
        title: 'Adelson-Velsky & Landis (1962). An Algorithm for the Organization of Information',
        url: 'https://dl.acm.org/doi/10.1145/321127.321138',
        note: 'Original landmark paper defining AVL height-balance invariants.',
      },
    ],
  },

  epigraph: {
    quote: 'In computer science, measuring depth looks upward toward origins, while measuring height looks downward toward potential.',
    citation: 'Algorithmic Metric Principle',
  },

  why: {
    context:
      'Understanding the geometry of trees is essential for analyzing algorithms. Whether calculating how much call stack memory a traversal needs or proving that a database index can answer queries in sub-millisecond time, performance depends directly on tree depth, height, and balance.',
    importance:
      'Confusing depth and height, or failing to handle the empty tree edge case (`root == null`), is one of the most common causes of off-by-one errors and null-pointer crashes in technical interviews. Mastering these structural metrics provides the tools to reason about worst-case and best-case algorithm bounds.',
    successCriteria: [
      'Calculate the depth and height of any specified node in a binary tree.',
      'Determine whether a binary tree is height-balanced.',
      'Write a recursive height function that handles `null` roots cleanly.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic binary tree terminology (root, leaf, parent, child).',
      'Postorder traversal (bottom-up calculation) from CM-062-L01.',
    ],
    reassurance:
      'The difference between depth and height is just direction: depth counts steps down from the top root; height counts steps up from the bottom leaves.',
  },

  sections: [
    {
      id: 'sec-depth-vs-height',
      title: '1. Depth vs. Height: Direction and Conventions',
      lead: 'Depth measures distance from the root; height measures distance to the deepest descendant leaf.',
      paragraphs: [
        'To reason clearly about trees, we must establish standard edge-based definitions:',
        '1. **Depth of a Node**: The number of edges on the unique path from the root down to that node. The root node is at depth 0. Its children are at depth 1, and so on.',
        '2. **Height of a Node**: The number of edges on the longest downward path from that node to a leaf. A leaf node (having no children) has height 0.',
        '3. **Height of a Tree**: The height of its root node, which equals the maximum depth among all nodes in the tree.',
        '**The Edge-Case Conventions**:',
        '- **Empty Tree (`root is None`)**: By the standard edge-count definition, an empty tree has height **-1**. (This preserves the recurrence relation $height = 1 + \\max(h_{left}, h_{right})$: a single-node leaf has $1 + \\max(-1, -1) = 0$).',
        '- **Single-Node Tree**: A tree with only one node (the root) has height **0**.',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def tree_height(root: TreeNode | None) -> int:
    """Calculates height using edge count convention (empty tree = -1)."""
    if root is None:
        return -1
    return 1 + max(tree_height(root.left), tree_height(root.right))`,
          caption: 'Recursive calculation of tree height with the edge-count standard.',
        },
      ],
    },
    {
      id: 'sec-height-balance',
      title: '2. Height-Balance: The AVL Invariant',
      lead: 'A binary tree is height-balanced if at every node, the left and right subtrees differ in height by at most 1.',
      paragraphs: [
        'A tree does not have to be completely full to be fast. The standard definition of **height-balance** (introduced by Adelson-Velsky and Landis in AVL trees) requires that for **every node** $u$ in the tree:',
        '$$\\text{Balance Factor}(u) = |\\text{height}(u.\\text{left}) - \\text{height}(u.\\text{right})| \\le 1$$',
        'Crucial property: balance is a recursive property that must hold at *every* subtree, not just the root! A tree whose root has equal-height subtrees is NOT balanced if one of those subtrees is internally a degenerate stick.',
        'When a tree with $N$ nodes is height-balanced, its height is strictly bounded by $O(\\log_2 N)$, guaranteeing that lookups, insertions, and deletions take at most $O(\\log N)$ steps.',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `def is_balanced(root: TreeNode | None) -> bool:
    """Bottom-up O(N) balance check returning (is_balanced, height)."""
    def check(node: TreeNode | None) -> tuple[bool, int]:
        if node is None:
            return (True, -1)

        left_bal, left_h = check(node.left)
        if not left_bal:
            return (False, 0)  # Early pruning

        right_bal, right_h = check(node.right)
        if not right_bal:
            return (False, 0)

        current_bal = abs(left_h - right_h) <= 1
        current_h = 1 + max(left_h, right_h)
        return (current_bal, current_h)

    balanced, _ = check(root)
    return balanced`,
          caption: 'Bottom-up O(N) verification of height balance using postorder traversal.',
        },
      ],
    },
    {
      id: 'sec-height-bounds-extremes',
      title: '3. Height Extremes for N Nodes',
      lead: 'For any binary tree with N nodes, height is bounded between log2(N) and N - 1.',
      paragraphs: [
        'Consider building a binary tree with $N = 7$ nodes:',
        '1. **Minimum Height (Bushy / Complete Tree)**: Every level is filled before starting the next. Depth 0 has 1 node, depth 1 has 2 nodes, depth 2 has 4 nodes. Height is $\\lfloor \\log_2 7 \\rfloor = 2$.',
        '2. **Maximum Height (Degenerate Stick)**: Every node has only one child. The 7 nodes form a single path of length 6. Height is $7 - 1 = 6$.',
        'This enormous difference—height 2 versus height 6—illustrates why balancing algorithms are so critical when $N$ scales to millions of records in production software.',
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm062-l03-balance-audit',
    title: 'Auditing Balance Factors Across an Unbalanced Tree',
    context: 'Evaluating candidate tree shapes during a database index benchmark.',
    scenario: 'Given a tree with root 1, left child 2 (which has left child 3 and left grandchild 4), and right child 5 (a single leaf), determine if the tree is balanced.',
    steps: [
      {
        stepNumber: 1,
        title: 'Calculate heights of leaf nodes',
        action: 'Leaves have height 0',
        explanation: 'Node 4 is a leaf -> height = 0. Node 5 is a leaf -> height = 0.',
        codeOrStructure: 'h(4) = 0, h(5) = 0',
        expectedOutcome: 'Leaf heights established',
      },
      {
        stepNumber: 2,
        title: 'Calculate heights of internal nodes moving upward',
        action: 'Apply 1 + max(left, right)',
        explanation: 'Node 3 has left child 4 and right null (-1) -> h(3) = 1 + max(0, -1) = 1. Node 2 has left child 3 and right null (-1) -> h(2) = 1 + max(1, -1) = 2.',
        codeOrStructure: 'h(3) = 1, h(2) = 2',
        expectedOutcome: 'Subtree heights computed',
      },
      {
        stepNumber: 3,
        title: 'Calculate balance factor at node 2 and root 1',
        action: 'Check |h(left) - h(right)| <= 1',
        explanation: 'At node 2: left is h(3)=1, right is null=-1. Difference: |1 - (-1)| = 2 > 1! Node 2 is already unbalanced. At root 1: left is h(2)=2, right is h(5)=0. Difference: |2 - 0| = 2 > 1.',
        codeOrStructure: 'BalanceFactor(2) = 2, BalanceFactor(1) = 2',
        expectedOutcome: 'Tree is NOT balanced',
      },
    ],
    takeaway: 'Balance must hold at every individual node; a violation anywhere makes the entire tree unbalanced.',
  },

  misconceptions: [
    {
      id: 'misc-cm062-l03-root-balance-sufficient',
      misconception: 'If the root node has equal-height left and right subtrees, the tree is guaranteed to be balanced.',
      reality: 'Balance is a local-and-global requirement: every single node in the tree must have $|h_L - h_R| \\le 1$. If the left subtree has height 3 but is internally skewed, while the right subtree has height 3 and is balanced, the overall tree is NOT balanced.',
      whyItMatters: 'Only checking balance at the root allows deeply skewed subtrees to degrade lookup performance.',
    },
    {
      id: 'misc-cm062-l03-empty-tree-height-zero',
      misconception: 'An empty tree has height 0.',
      reality: 'Under the standard edge-count convention, a single-node tree has height 0 (0 edges), which means an empty tree must have height -1. Confusing this leads to off-by-one errors in recursive balance calculations.',
      whyItMatters: 'Using height 0 for empty trees incorrectly makes a single node appear to have height 1.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm062-l03',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Calculating Node Height and Depth',
    prompt:
      'Consider the following binary tree:\n\n```\n        A (root)\n       / \\\n      B   C\n     /\n    D\n```\n\nUnder the standard edge-count convention, what are the **depth** and **height** of node B?',
    options: [
      {
        id: 'opt-a',
        text: 'Depth = 1, Height = 1',
        isCorrect: true,
        explanation:
          'Correct! Depth of B is 1 because it is 1 edge away from root A (A -> B). Height of B is 1 because the longest path down to a leaf is 1 edge (B -> D).',
      },
      {
        id: 'opt-b',
        text: 'Depth = 2, Height = 2',
        isCorrect: false,
        explanation: 'Incorrect: Depth is counted from the root (1 edge), not from the leaves.',
      },
      {
        id: 'opt-c',
        text: 'Depth = 1, Height = 0',
        isCorrect: false,
        explanation: 'Incorrect: A node with height 0 must be a leaf with no children; B has child D, so its height is 1.',
      },
      {
        id: 'opt-d',
        text: 'Depth = 0, Height = 1',
        isCorrect: false,
        explanation: 'Incorrect: Only root A has depth 0.',
      },
    ],
    hint: 'Depth counts downward from root A. Height counts upward from deepest descendant D.',
    evidenceNote: 'Verifies precise distinction between node depth and node height.',
    version: '1.0.0',
    answerKeyRevision: 'cm062l03-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm062-l03',
    title: 'Independent Practice: Theoretical Minimum and Maximum Tree Heights',
    scenario:
      'You are sizing an in-memory cache that will store exactly $N = 31$ unique records in a binary tree structure. The engineering lead wants to know the best-case (minimum) height if the tree is kept completely balanced, and the worst-case (maximum) height if items are inserted in already-sorted order without balancing.',
    prompt:
      'Under the standard edge-count convention, what are the minimum and maximum possible heights for a binary tree with 31 nodes?',
    options: [
      {
        id: 'p-opt-a',
        text: 'Minimum height = 4 edges; Maximum height = 30 edges',
        isCorrect: true,
        explanation:
          'Correct! A completely balanced binary tree with $N = 31$ nodes fills levels 0, 1, 2, 3, and 4 ($1 + 2 + 4 + 8 + 16 = 31$ nodes), giving minimum height $\\lfloor \\log_2 31 \\rfloor = 4$. In the worst-case degenerate stick, 31 nodes form a single chain of 30 edges, giving maximum height $31 - 1 = 30$.',
      },
      {
        id: 'p-opt-b',
        text: 'Minimum height = 5 edges; Maximum height = 31 edges',
        isCorrect: false,
        explanation: 'Incorrect: Confuses node count with edge count; level 4 has 4 edges from root.',
      },
      {
        id: 'p-opt-c',
        text: 'Minimum height = 1 edge; Maximum height = 15 edges',
        isCorrect: false,
        explanation: 'Incorrect: A tree of height 1 can hold at most 3 nodes.',
      },
      {
        id: 'p-opt-d',
        text: 'Minimum height = 4 edges; Maximum height = 15 edges',
        isCorrect: false,
        explanation: 'Incorrect: A degenerate stick with 31 nodes has 30 edges, not 15.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Calculates theoretical minimum height for a full binary tree using floor(log2(N)).',
        'Calculates theoretical maximum height for a degenerate skewed chain using N - 1.',
        'Uses standard edge-count definitions consistently.',
      ],
      evidenceMethod: 'Tree height theoretical bounds calculation and edge-count verification',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies calculation of asymptotic best and worst case tree heights.',
  },

  recap: {
    summaryPoints: [
      'Node depth is the number of edges from the root down to the node (root depth = 0).',
      'Node height is the number of edges on the longest path down to a leaf (leaf height = 0).',
      'By standard convention, an empty tree has height -1, and a single-node tree has height 0.',
      'A tree is height-balanced if at every node, $|h_{left} - h_{right}| \\le 1$, bounding height to $O(\\log N)$.',
      'For $N$ nodes, height ranges from $\\lfloor \\log_2 N \\rfloor$ (balanced) to $N - 1$ (skewed).',
    ],
    deliberatePracticePrompt:
      'Draw a binary tree with 4 nodes that is height-balanced, and another with 4 nodes that is unbalanced. Verify the height of each node.',
    nextSuggestedOutcome: {
      id: 'CM-063-L01',
      title: 'Implement heap insertion and extraction conceptually',
      status: 'Planned Outcome',
    },
  },
}
