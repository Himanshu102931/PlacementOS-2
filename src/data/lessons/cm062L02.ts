import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM062_L02: LessonDefinition = {
  metadata: {
    id: 'CM-062-L02',
    moduleId: 'CM-062',
    moduleTitle: 'Trees',
    competencyId: 'DSA-08',
    competencyTitle: 'Maintain BST ordering through searches',
    title: 'Binary Search Trees: Maintaining Ordering Invariants Through Searches and Lookups',
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-062-L01',
        title: 'Binary Tree Traversals: Preorder, Inorder, Postorder, and Level-Order Exploration',
        status: 'satisfied',
        detail: 'Inorder traversal and tree node structures.',
      },
    ],
    learningObjectives: [
      'State the strict Binary Search Tree (BST) invariant across entire subtrees, not merely immediate children.',
      'Trace BST lookup paths step-by-step for both successful hits and unsuccessful search misses.',
      'Establish a clear duplicate-key policy (e.g., duplicate keys prohibited vs. stored consistently in right subtree).',
      'Explain why inorder traversal on a valid BST guarantees strictly non-decreasing sorted keys.',
      'Contrast $O(\\log N)$ average search time in balanced BSTs with $O(N)$ worst-case search time in degenerate skewed trees.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm062l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-062-L02',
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
        note: 'Covers BST definition, query operations (Search, Minimum, Maximum), and insertion properties.',
      },
      {
        title: 'Sedgewick, Robert & Wayne, Kevin. Algorithms, 4th Edition (Section 3.2: Binary Search Trees)',
        url: 'https://algs4.cs.princeton.edu/32bst/',
        note: 'Practical implementation and performance analysis of symbol tables built on BSTs.',
      },
    ],
  },

  epigraph: {
    quote: 'The power of a Binary Search Tree lies not in its branches, but in the invariant that rules them all.',
    citation: 'Data Structures Architectural Maxim',
  },

  why: {
    context:
      'Searching an unsorted array takes linear time ($O(N)$). A sorted array allows binary search in $O(\\log N)$ time, but inserting a new item requires shifting elements, which costs $O(N)$. A Binary Search Tree combines the fast $O(\\log N)$ search of binary search with dynamic, pointer-based insertions.',
    importance:
      'BSTs form the backbone of database indexes, filesystem directories, and ordered associative maps (`std::map`, `TreeMap`). However, a common beginner trap is assuming BST search is always fast: without balancing, an ordered insertion sequence degenerates into a linked list, degrading search performance to a sluggish $O(N)$.',
    successCriteria: [
      'Verify whether an arbitrary tree satisfies the global BST property.',
      'Trace the exact path of node comparisons when searching for a key.',
      'Explain the difference between best-case balanced height ($O(\\log N)$) and worst-case skewed height ($O(N)$).',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Inorder traversal (Left, Root, Right) from CM-062-L01.',
      'Binary search on sorted arrays.',
    ],
    reassurance:
      'Searching a BST is just like playing the "higher or lower" number guessing game: at every node, you compare your target key and choose left or right.',
  },

  sections: [
    {
      id: 'sec-bst-invariant',
      title: '1. The Binary Search Tree Property: A Global Invariant',
      lead: 'For any node X, EVERY key in its left subtree must be less than X.key, and EVERY key in its right subtree must be greater than X.key.',
      paragraphs: [
        'A binary tree is a valid Binary Search Tree (BST) if and only if it satisfies the following fundamental invariant for every single node $X$ in the tree:',
        '1. If $Y$ is in the **left subtree** of $X$, then $Y.\\text{key} < X.\\text{key}$.',
        '2. If $Y$ is in the **right subtree** of $X$, then $Y.\\text{key} > X.\\text{key}$.',
        '**The Subtle Trap**: It is NOT enough for a node to be greater than its immediate left child and smaller than its immediate right child! The invariant must hold for the *entire subtree*. For example, if root is 10, its left child is 5, and 5\'s right child is 12, this is **NOT a valid BST** because 12 is in the left subtree of 10 even though $12 > 5$.',
        '**Duplicate Policy**: Standard textbooks assume unique keys. In systems that permit duplicates, an explicit policy must be chosen: either duplicates are prohibited (throwing an error or updating an existing payload) or placed consistently in the right subtree ($Y.\\text{key} \\ge X.\\text{key}$). In PlacementOS, we adopt the strict unique key policy ($<$ left, $>$ right).',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `class TreeNode:
    def __init__(self, key: int, left=None, right=None):
        self.key = key
        self.left = left
        self.right = right

def is_valid_bst(root: TreeNode | None, min_val=float('-inf'), max_val=float('inf')) -> bool:
    if not root:
        return True
    # The current node must strictly satisfy the global boundary:
    if not (min_val < root.key < max_val):
        return False
    # Left subtree keys must be < root.key; right subtree keys must be > root.key:
    return (is_valid_bst(root.left, min_val, root.key) and
            is_valid_bst(root.right, root.key, max_val))`,
          caption: 'Validating the global BST invariant using bounding intervals (min_val, max_val).',
        },
      ],
    },
    {
      id: 'sec-bst-search',
      title: '2. The BST Search Algorithm',
      lead: 'Lookup in a BST eliminates half of the remaining search space at each comparison step.',
      paragraphs: [
        'Searching for a target key `target` in a BST starts at the root and proceeds iteratively or recursively:',
        '1. If the current node is `None`, the key is not in the tree (Search Miss: return `None`).',
        '2. If `target == current.key`, the key is found (Search Hit: return `current`).',
        '3. If `target < current.key`, the key can only exist in the left subtree: move to `current.left`.',
        '4. If `target > current.key`, the key can only exist in the right subtree: move to `current.right`.',
        'Notice that at each step, we make at most one comparison and branch in one direction. We never need to explore both subtrees!',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `def bst_search(root: TreeNode | None, target: int) -> TreeNode | None:
    current = root
    while current is not None:
        if target == current.key:
            return current  # Search hit!
        elif target < current.key:
            current = current.left
        else:
            current = current.right
    return None  # Search miss (target not found)`,
          caption: 'Iterative BST search running in O(h) time with O(1) auxiliary space.',
        },
      ],
    },
    {
      id: 'sec-search-complexity-height',
      title: '3. Time Complexity: Height Determines Performance',
      lead: 'BST search time is O(h), where h is the tree height. Height varies between log(N) and N.',
      paragraphs: [
        'A dangerous myth is that "BST search is always $O(\\log N)$". In reality, the number of comparisons is bounded by the tree height $h$, giving time complexity strictly $O(h)$:',
        '- **Balanced Case (Best/Average)**: If keys are inserted in random order or maintained with balancing rotations (like AVL or Red-Black trees), the tree is bushy and height $h = \\lfloor \\log_2 N \\rfloor$. Search runs in lightning-fast $O(\\log N)$ time.',
        '- **Degenerate Skewed Case (Worst)**: If keys are inserted in already-sorted order `[1, 2, 3, 4, 5]`, every node is added as a right child. The tree degenerates into a single long linked list of height $h = N - 1$. Searching for 5 takes $N$ comparisons ($O(N)$ linear time).',
        'Understanding this distinction motivates why self-balancing trees (AVL, Red-Black) are necessary in production databases.',
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm062-l02-search-trace',
    title: 'Tracing BST Search Paths for Hit and Miss',
    context: 'Looking up user IDs in a memory-cached BST.',
    scenario: 'Given a BST with keys [15, 6, 18, 3, 7, 17, 20], trace search paths for target = 7 (hit) and target = 9 (miss).',
    steps: [
      {
        stepNumber: 1,
        title: 'Trace search for target = 7',
        action: 'Compare down from root 15',
        explanation: 'Step 1: 7 < 15 -> go left to node 6. Step 2: 7 > 6 -> go right to node 7. Step 3: 7 == 7 -> search hit! Path: [15 -> 6 -> 7]. Total comparisons: 3.',
        codeOrStructure: '15 -> left(6) -> right(7) -> FOUND',
        expectedOutcome: 'Node 7 returned',
      },
      {
        stepNumber: 2,
        title: 'Trace search for target = 9',
        action: 'Compare down from root 15',
        explanation: 'Step 1: 9 < 15 -> go left to node 6. Step 2: 9 > 6 -> go right to node 7. Step 3: 9 > 7 -> go right, but 7.right is null! Search miss. Path: [15 -> 6 -> 7 -> None]. Total comparisons: 3.',
        codeOrStructure: '15 -> left(6) -> right(7) -> right(None) -> NOT FOUND',
        expectedOutcome: 'None returned',
      },
    ],
    takeaway: 'Search terminates immediately upon equality or when descending into a null pointer.',
  },

  misconceptions: [
    {
      id: 'misc-cm062-l02-local-vs-global-bst',
      misconception: 'If every node is greater than its left child and smaller than its right child, it is a valid BST.',
      reality: 'This check is local and insufficient. A node in a left subtree can never exceed ANY ancestor above it. Validating a BST requires checking global range intervals (min_val, max_val).',
      whyItMatters: 'Failing to validate the entire subtree allows corrupted trees where binary search fails to find existing keys.',
    },
    {
      id: 'misc-cm062-l02-always-log-n',
      misconception: 'A standard Binary Search Tree guarantees O(log N) search time.',
      reality: 'Unbalanced BSTs have worst-case search time of O(N). Only balanced trees (such as Red-Black or AVL trees) guarantee O(log N) worst-case bounds.',
      whyItMatters: 'Relying on plain BSTs for sorted or near-sorted input streams causes severe performance degradation.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm062-l02',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Identifying BST Violations',
    prompt:
      'Consider the following binary tree:\n\n```\n        20\n       /  \\\n     10    30\n       \\\n        25\n```\n\nIs this a valid Binary Search Tree under strict unique key ordering?',
    options: [
      {
        id: 'opt-a',
        text: 'No, because node 25 is greater than root 20 while being located in the left subtree of 20.',
        isCorrect: true,
        explanation:
          'Correct! Although 25 > 10 (satisfying the local check for node 10), 25 is in the left subtree of 20. Under the global BST invariant, every node in 20\'s left subtree must be < 20. Because 25 > 20, the invariant is violated!',
      },
      {
        id: 'opt-b',
        text: 'Yes, because 10 < 20 < 30, and 25 > 10.',
        isCorrect: false,
        explanation: 'Incorrect: This only checks immediate local children, ignoring the ancestor violation with root 20.',
      },
      {
        id: 'opt-c',
        text: 'Yes, because an inorder traversal produces [10, 25, 20, 30].',
        isCorrect: false,
        explanation: 'Incorrect: The inorder sequence [10, 25, 20, 30] is NOT sorted (25 comes before 20), proving it is NOT a BST!',
      },
      {
        id: 'opt-d',
        text: 'No, because node 10 has no left child.',
        isCorrect: false,
        explanation: 'Incorrect: Having missing or null children is completely valid in binary trees.',
      },
    ],
    hint: 'Trace the allowable interval for the right child of 10. Can any node in the left subtree of 20 ever exceed 20?',
    evidenceNote: 'Verifies detection of non-local subtree violations in Binary Search Trees.',
    version: '1.0.0',
    answerKeyRevision: 'cm062l02-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm062-l02',
    title: 'Independent Practice: BST Search Path and Worst-Case Degeneration',
    scenario:
      'You are analyzing a phone directory lookup service. The directory was initialized by inserting contact phone numbers in strictly ascending sorted order: `[101, 102, 103, 104, ..., 200]` (100 total numbers) into a standard un-balanced BST.',
    prompt:
      'What is the structure of this tree, and how many node comparisons are required to search for contact 200?',
    options: [
      {
        id: 'p-opt-a',
        text: 'The tree is a degenerate right-skewed list of height 99; searching for 200 requires exactly 100 comparisons ($O(N)$).',
        isCorrect: true,
        explanation:
          'Correct! Inserting sorted numbers sequentially causes each new number to become the right child of the previous one. The tree degenerates into a linear chain of 100 nodes. Searching for the largest element (200) requires traversing all 100 nodes from root to leaf.',
      },
      {
        id: 'p-opt-b',
        text: 'The tree is perfectly balanced of height 7; searching for 200 requires 7 comparisons ($O(\\log N)$).',
        isCorrect: false,
        explanation: 'Incorrect: A standard BST does not self-balance; sorted insertions produce a linear chain, not a balanced tree.',
      },
      {
        id: 'p-opt-c',
        text: 'The search fails with a runtime error because BSTs cannot store sorted numbers.',
        isCorrect: false,
        explanation: 'Incorrect: BSTs can store any comparable keys; sorted inputs simply result in worst-case shape.',
      },
      {
        id: 'p-opt-d',
        text: 'The tree is left-skewed of height 99; searching for 200 takes 1 comparison.',
        isCorrect: false,
        explanation: 'Incorrect: Ascending keys branch to the right, not the left.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Recognizes that sorted insertion into an un-balanced BST produces a degenerate skewed chain.',
        'Calculates exact comparison counts for worst-case leaf search.',
        'Contrasts theoretical O(log N) balanced height with practical O(N) skewed degradation.',
      ],
      evidenceMethod: 'BST insertion shape analysis and search comparison count validation',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies comprehension of BST skewing and worst-case search complexity.',
  },

  recap: {
    summaryPoints: [
      'The BST invariant is global: all keys in a node\'s left subtree are strictly smaller; all keys in its right subtree are strictly greater.',
      'Inorder traversal of a valid BST produces strictly ascending sorted order.',
      'BST search compares the target with the current key, pruning one entire subtree at each step in $O(h)$ time.',
      'Tree height $h$ ranges from $\\lfloor \\log_2 N \\rfloor$ (balanced, $O(\\log N)$ search) to $N - 1$ (skewed, $O(N)$ search).',
      'Maintaining guaranteed $O(\\log N)$ search in production requires self-balancing trees (AVL, Red-Black).',
    ],
    deliberatePracticePrompt:
      'Insert the keys [50, 30, 70, 20, 40, 60, 80] into an empty BST in order. Then insert [10, 20, 30, 40]. Compare the shapes and heights of both trees.',
    nextSuggestedOutcome: {
      id: 'CM-062-L03',
      title: 'Reason about depth, balance and empty-tree cases',
      status: 'Planned Outcome',
    },
  },
}
