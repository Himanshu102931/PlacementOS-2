import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM062_L01: LessonDefinition = {
  metadata: {
    id: 'CM-062-L01',
    moduleId: 'CM-062',
    moduleTitle: 'Trees',
    competencyId: 'DSA-08',
    competencyTitle: 'Traverse binary trees in multiple orders',
    title: 'Binary Tree Traversals: Preorder, Inorder, Postorder, and Level-Order Exploration',
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-060-L01',
        title: 'Tracing Recursive Calls: Base Cases, State Transitions, and Call Tree Visualization',
        status: 'satisfied',
        detail: 'Recursive call tracing and base cases.',
      },
      {
        id: 'CM-061-L01',
        title: 'Linear Data Structures: Implementing Stack (LIFO) and Queue (FIFO) Operations',
        status: 'satisfied',
        detail: 'FIFO queues and LIFO stacks.',
      },
    ],
    learningObjectives: [
      'Trace recursive preorder traversal (root, left, right) on sample binary trees.',
      'Trace recursive inorder traversal (left, root, right) and explain why it sorts keys in a BST.',
      'Trace recursive postorder traversal (left, right, root) and identify bottom-up evaluation use cases (deleting nodes, subtree sizes).',
      'Implement iterative level-order traversal using a FIFO queue to visit nodes level by level from left to right.',
      'Safely handle tree traversal edge cases including empty trees (null root) and single-node trees.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm062l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-062-L01',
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
        title: 'Cormen, Leiserson, Rivest, Stein (CLRS). Introduction to Algorithms (Chapter 12: Binary Search Trees)',
        url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/',
        note: 'Covers recursive and iterative tree traversal algorithms and time complexity.',
      },
      {
        title: 'Knuth, Donald. The Art of Computer Programming, Volume 1: Fundamental Algorithms (Section 2.3: Trees)',
        url: 'https://www-cs-faculty.stanford.edu/~knuth/taocp.html',
        note: 'Classic mathematical formulation of tree traversals and structural properties.',
      },
    ],
  },

  epigraph: {
    quote: 'Trees are the natural language of hierarchical data. How you walk them determines what reality you discover.',
    citation: 'Algorithmic Structure Principle',
  },

  why: {
    context:
      'Unlike linear structures (arrays and linked lists) that have only one natural sequence from start to finish, a binary tree branches into two directions at every node. Processing hierarchical data—such as file system folders, JSON documents, or syntax trees—requires systematically visiting every node in a deterministic order.',
    importance:
      'Understanding depth-first orders (preorder, inorder, postorder) and breadth-first order (level-order) is the foundation of tree algorithms. In technical interviews, identifying which traversal matches a problem—such as inorder for sorted outputs or postorder for subtree calculations—is crucial for writing correct, linear-time $O(N)$ solutions.',
    successCriteria: [
      'Write the visited sequence for preorder, inorder, and postorder traversals on any binary tree.',
      'Simulate level-order traversal using a queue step by step.',
      'Handle empty trees (`root === null`) gracefully without null-pointer crashes.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Binary tree node structure: each node has a value, a left child pointer, and a right child pointer.',
      'Basic recursion: a function calling itself on sub-problems until reaching a base case.',
    ],
    reassurance:
      'Tree traversal is completely mechanical. Each depth-first order simply changes the position of one single action: when you visit the current node relative to its children.',
  },

  sections: [
    {
      id: 'sec-dft-three-orders',
      title: '1. Depth-First Traversals: Preorder, Inorder, and Postorder',
      lead: 'Depth-first traversals dive down a branch before backtracking. The name describes when the root node is processed relative to its left and right subtrees.',
      paragraphs: [
        'Consider a binary tree node with a value `val`, `left` child, and `right` child. The three canonical depth-first orders follow identical recursive pathways, differing only in the exact moment the node\'s own value is recorded:',
        '1. **Preorder (Root, Left, Right)**: Visit the root first, then recursively traverse the left subtree, then the right subtree. Used for cloning a tree or serializing it into an export string.',
        '2. **Inorder (Left, Root, Right)**: Recursively traverse the left subtree, then visit the root, then the right subtree. In a Binary Search Tree (BST), this visits keys in strictly ascending sorted order.',
        '3. **Postorder (Left, Right, Root)**: Recursively traverse the left subtree, then the right subtree, and visit the root last. Used when a parent depends on calculations from both children (e.g., computing subtree sizes, directory disk usage, or safely freeing memory).',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def preorder(root: TreeNode | None) -> list[int]:
    if not root:
        return []
    # Root -> Left -> Right
    return [root.val] + preorder(root.left) + preorder(root.right)

def inorder(root: TreeNode | None) -> list[int]:
    if not root:
        return []
    # Left -> Root -> Right
    return inorder(root.left) + [root.val] + inorder(root.right)

def postorder(root: TreeNode | None) -> list[int]:
    if not root:
        return []
    # Left -> Right -> Root
    return postorder(root.left) + postorder(root.right) + [root.val]`,
          caption: 'Recursive implementation of preorder, inorder, and postorder traversals in Python.',
        },
      ],
    },
    {
      id: 'sec-level-order-bft',
      title: '2. Breadth-First Traversal: Level-Order Exploration',
      lead: 'Level-order traversal visits nodes horizontal layer by layer, top to bottom, using a FIFO queue.',
      paragraphs: [
        'While recursive depth-first traversals explore deeply into subtrees before returning, **level-order traversal** visits all nodes at depth 0 (the root), then all nodes at depth 1, then depth 2, and so on.',
        'Because recursion uses a LIFO call stack, it cannot natively produce level-order traversal. Instead, we use an explicit **FIFO queue**:',
        '1. If `root` is null, return an empty list.',
        '2. Enqueue the `root` into the queue.',
        '3. While the queue is not empty: dequeue the front node, record its value, and enqueue its non-null `left` and `right` children.',
        'Both depth-first and level-order traversals visit each of the $N$ nodes exactly once, giving a time complexity of strictly $O(N)$.',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `from collections import deque

def level_order(root: TreeNode | None) -> list[int]:
    if not root:
        return []
    result = []
    queue = deque([root])

    while queue:
        node = queue.popleft()
        result.append(node.val)
        if node.left:
            queue.append(node.left)
        if node.right:
            queue.append(node.right)

    return result`,
          caption: 'Iterative level-order traversal using an efficient deque (FIFO queue).',
        },
      ],
    },
    {
      id: 'sec-visual-walkthrough',
      title: '3. Visual Walkthrough on a Concrete Sample Tree',
      lead: 'Tracing all four traversals on a concrete 5-node binary tree.',
      paragraphs: [
        'Consider the following binary tree structure:',
        '```\n      4\n     / \\\n    2   5\n   / \\\n  1   3\n```',
        '- **Preorder**: Start at 4 $\\rightarrow$ visit left child 2 $\\rightarrow$ visit 1 $\\rightarrow$ visit 3 $\\rightarrow$ visit right child 5. Sequence: `[4, 2, 1, 3, 5]`.',
        '- **Inorder**: Deepest left is 1 $\\rightarrow$ visit 2 $\\rightarrow$ visit 3 $\\rightarrow$ visit root 4 $\\rightarrow$ visit 5. Sequence: `[1, 2, 3, 4, 5]` (notice this is sorted because the tree is a BST!).',
        '- **Postorder**: Left children 1, 3 $\\rightarrow$ their parent 2 $\\rightarrow$ right child 5 $\\rightarrow$ finally root 4. Sequence: `[1, 3, 2, 5, 4]`.',
        '- **Level-Order**: Level 0 is `[4]`, Level 1 is `[2, 5]`, Level 2 is `[1, 3]`. Sequence: `[4, 2, 5, 1, 3]`.',
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm062-l01-traversal-trace',
    title: 'Tracing Postorder Traversal on an Expression Tree',
    context: 'Evaluating an arithmetic expression tree where operations must be evaluated after their operands.',
    scenario: 'Given the expression tree for (3 + 5) * 2, trace the postorder traversal to obtain Reverse Polish Notation (RPN).',
    steps: [
      {
        stepNumber: 1,
        title: 'Draw the binary tree',
        action: 'Map expression to tree nodes',
        explanation: 'Root is "*". Left child is "+", which has left child "3" and right child "5". Right child of "*" is "2".',
        codeOrStructure: 'Root: *, LeftSubtree: (3 + 5), RightSubtree: 2',
        expectedOutcome: 'Tree with 5 nodes defined',
      },
      {
        stepNumber: 2,
        title: 'Execute postorder traversal rule: Left, Right, Root',
        action: 'Visit left subtree first',
        explanation: 'Left subtree has root "+": postorder on left gives "3", on right gives "5", then root "+". Result of left subtree: [3, 5, "+"].',
        codeOrStructure: 'postorder(left) -> [3, 5, "+"]',
        expectedOutcome: 'Subtree evaluated',
      },
      {
        stepNumber: 3,
        title: 'Traverse right subtree and append root',
        action: 'Complete postorder sequence',
        explanation: 'Right subtree is leaf "2" -> [2]. Finally visit root "*" -> append "*". Combined: [3, 5, "+", 2, "*"].',
        codeOrStructure: '[3, 5, "+"] + [2] + ["*"]',
        expectedOutcome: 'Result: ["3", "5", "+", "2", "*"]',
      },
    ],
    takeaway: 'Postorder traversal naturally produces postfix (Reverse Polish Notation) because operators are visited after their operands.',
  },

  misconceptions: [
    {
      id: 'misc-cm062-l01-inorder-always-sorted',
      misconception: 'Inorder traversal always returns values in ascending sorted order for any binary tree.',
      reality: 'Inorder traversal ONLY returns sorted values if the tree satisfies the Binary Search Tree (BST) ordering property. On arbitrary binary trees, inorder traversal simply visits left, root, right without any numerical sorting guarantee.',
      whyItMatters: 'Assuming an arbitrary tree will produce sorted keys leads to failed search logic and incorrect invariants.',
    },
    {
      id: 'misc-cm062-l01-level-order-recursion',
      misconception: 'Level-order traversal can be implemented with a simple single recursive function without auxiliary data structures.',
      reality: 'Standard recursion follows depth-first paths via the call stack. Achieving level-order traversal requires either an explicit FIFO queue or repeated depth-limited passes.',
      whyItMatters: 'Using a queue is the canonical $O(N)$ approach; trying to hack recursion without depth tracking leads to $O(N^2)$ inefficient passes.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm062-l01',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Identifying Traversal Orders',
    prompt:
      'Consider the following binary tree:\n\n```\n      10\n     /  \\\n    5    15\n     \\     \\\n      7    20\n```\n\nWhat is the **preorder** traversal sequence of this tree?',
    options: [
      {
        id: 'opt-a',
        text: '`[10, 5, 7, 15, 20]`',
        isCorrect: true,
        explanation:
          'Correct! Preorder visits Root first (10), then explores the entire left subtree (visits 5, has no left child, visits right child 7), then explores the entire right subtree (visits 15, has no left child, visits right child 20).',
      },
      {
        id: 'opt-b',
        text: '`[5, 7, 10, 15, 20]`',
        isCorrect: false,
        explanation: 'Incorrect: This is the inorder traversal (Left, Root, Right).',
      },
      {
        id: 'opt-c',
        text: '`[7, 5, 20, 15, 10]`',
        isCorrect: false,
        explanation: 'Incorrect: This is the postorder traversal (Left, Right, Root).',
      },
      {
        id: 'opt-d',
        text: '`[10, 5, 15, 7, 20]`',
        isCorrect: false,
        explanation: 'Incorrect: This is the level-order traversal (horizontal layers).',
      },
    ],
    hint: 'Preorder rule: Visit the current root node BEFORE visiting its children. Start with 10, then immediately visit its left child 5.',
    evidenceNote: 'Verifies correct tracing of preorder traversal on an asymmetrical binary tree.',
    version: '1.0.0',
    answerKeyRevision: 'cm062l01-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm062-l01',
    title: 'Independent Practice: Postorder Traversal and Edge-Case Handling',
    scenario:
      'You are building a memory cleanup routine for a game engine scene graph represented as a binary tree. To safely deallocate nodes without leaving dangling pointers, a parent node must only be deleted after BOTH its left and right children have been safely deleted and freed.',
    prompt:
      'Which traversal order must the deallocation routine use, and what is the output sequence when executed on a tree with root 8, left child 3, right child 10, where 3 has left child 1 and right child 6?',
    options: [
      {
        id: 'p-opt-a',
        text: 'Postorder traversal; sequence: `[1, 6, 3, 10, 8]`',
        isCorrect: true,
        explanation:
          'Correct! Postorder (Left, Right, Root) ensures both child subtrees are completely processed before the parent node is visited. For node 3, left child 1 and right child 6 are visited before 3 -> `[1, 6, 3]`. Then right child 10 is visited -> `[10]`. Finally root 8 is visited -> `[1, 6, 3, 10, 8]`.',
      },
      {
        id: 'p-opt-b',
        text: 'Preorder traversal; sequence: `[8, 3, 1, 6, 10]`',
        isCorrect: false,
        explanation: 'Incorrect: Preorder visits the root first, which would delete the parent before its children are freed!',
      },
      {
        id: 'p-opt-c',
        text: 'Inorder traversal; sequence: `[1, 3, 6, 8, 10]`',
        isCorrect: false,
        explanation: 'Incorrect: Inorder visits the root before the right subtree, leaving right children un-freed when the parent is deleted.',
      },
      {
        id: 'p-opt-d',
        text: 'Level-order traversal; sequence: `[8, 3, 10, 1, 6]`',
        isCorrect: false,
        explanation: 'Incorrect: Level-order visits parents before children.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Identifies Postorder (Left, Right, Root) as the required order for bottom-up parent-child dependencies.',
        'Correctly traces the postorder sequence on a multi-level binary tree.',
        'Demonstrates understanding of bottom-up node deallocation safety.',
      ],
      evidenceMethod: 'Binary tree traversal tracing and bottom-up dependency validation',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies correct application of postorder traversal to bottom-up resource deallocation.',
  },

  recap: {
    summaryPoints: [
      'Preorder (Root, Left, Right) is used for cloning, serialization, and prefix notation.',
      'Inorder (Left, Root, Right) produces sorted order on Binary Search Trees.',
      'Postorder (Left, Right, Root) is used for bottom-up calculations (subtree size, height, memory deallocation).',
      'Level-order traversal visits nodes layer by layer using a FIFO queue in $O(N)$ time.',
      'All four traversals visit every node exactly once and handle empty trees (`root == null`) with an immediate base case return.',
    ],
    deliberatePracticePrompt:
      'Draw a binary tree with 6 nodes. Write down its preorder, inorder, and postorder traversals on paper, then verify with the Python functions.',
    nextSuggestedOutcome: {
      id: 'CM-062-L02',
      title: 'Maintain BST ordering through searches',
      status: 'Planned Outcome',
    },
  },
}
