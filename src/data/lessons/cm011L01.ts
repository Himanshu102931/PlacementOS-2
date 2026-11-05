import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM011_L01: LessonDefinition = {
  metadata: {
    id: 'CM-011-L01',
    moduleId: 'CM-011',
    moduleTitle: 'Discrete reasoning',
    competencyId: 'MATH-03',
    competencyTitle: 'Represent simple problems using sets and relations',
    title: 'Sets, Subsets, Operations, and Binary Relations in Discrete Reasoning',
    family: 'Math',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-009-L01',
        title: 'Propositional Logic Fundamentals: Truth Tables, Connectives, and Equivalence',
        status: 'satisfied',
        detail: 'Boolean connectives AND, OR, NOT and logical implication.',
      },
      {
        id: 'CM-010-L01',
        title: 'Number Bases, Positional Notation, and Binary Conversions',
        status: 'satisfied',
        detail: 'Discrete integers and modular counting.',
      },
    ],
    learningObjectives: [
      'Define set membership, subsets, power sets, and universal set complements.',
      'Compute set operations (union, intersection, set difference) and apply the Inclusion-Exclusion Principle.',
      'Represent binary relations as ordered pairs, matrices, and directed graphs.',
      'Evaluate relations for reflexivity, symmetry, antisymmetry, and transitivity.',
    ],
    status: 'PUBLISHED',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm011l01-v1',
    qaStatus: 'published',
    lastReviewed: '2026-11-04',
    author: 'PlacementOS Curriculum Engine',
    license: 'CC-BY-4.0',
    references: [
      {
        title: 'Discrete Mathematics and Its Applications (Rosen) - Chapter 2: Basic Structures: Sets, Functions, Sequences, Sums, and Matrices',
        note: 'Canonical formal treatise on set algebra and binary relations.',
      },
      {
        title: 'Database System Concepts (Silberschatz, Korth, Sudarshan) - Chapter 6: Formal Relational Query Languages',
        note: 'Relational algebra mapping sets and relations directly to SQL tables.',
      },
    ],
  },

  epigraph: {
    quote: 'All mathematics can be formulated in the language of sets; all computation can be formulated as relations on discrete states.',
    citation: 'Foundations of Computer Science',
  },

  why: {
    context:
      'Computer systems are built on discrete entities: unique user IDs, permission flags, graph edges, and database rows. Set theory and relations provide the mathematical bedrock that makes data querying, security access control, and schema integrity mathematically sound.',
    importance:
      'Engineers who understand set operations and relation properties can easily design bug-free SQL queries, build Role-Based Access Control (RBAC) graphs, and debug circular foreign key dependencies.',
    successCriteria: [
      'Calculate the cardinality of set unions and intersections using the Principle of Inclusion-Exclusion.',
      'Construct Cartesian products $A \\times B$ and model system interactions as subsets of products.',
      'Classify a given relation as an Equivalence Relation, a Partial Order, or neither based on its formal properties.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Boolean logic operations: AND ($\\land$), OR ($\\lor$), and NOT ($\\neg$).',
      'Basic algebraic manipulation and counting.',
    ],
    reassurance:
      'Set theory is not dry abstraction. If you have ever filtered a list in JavaScript or joined two tables in SQL, you are already using sets and relations every day.',
  },

  sections: [
    {
      id: 'section-set-basics',
      title: 'Sets, Subsets, and Cardinality',
      lead: 'A set is an unordered collection of distinct elements with no duplicates.',
      paragraphs: [
        'In discrete mathematics, a set $S$ contains elements $x$. We write $x \\in S$ to denote that $x$ is an element of $S$, and $x \\notin S$ if it is not. The cardinality $|S|$ denotes the total count of distinct elements in $S$.',
        'A set $A$ is a subset of $B$ (written $A \\subseteq B$) if every element in $A$ is also in $B$: $\\forall x (x \\in A \\implies x \\in B)$. If $A \\subseteq B$ and $A \\neq B$, $A$ is a proper subset ($A \\subset B$).',
        'The empty set $\\emptyset = \\{\\}$ contains zero elements ($|\\emptyset| = 0$). For any set $S$, $\\emptyset \\subseteq S$ and $S \\subseteq S$. The Power Set $\\mathcal{P}(S)$ is the set of all subsets of $S$, with cardinality $|\\mathcal{P}(S)| = 2^{|S|}$.',
      ],
      keyTerms: [
        {
          term: 'Set Membership ($x \\in S$)',
          definition: 'The assertion that an object $x$ is contained within the collection $S$.',
        },
        {
          term: 'Cardinality ($|S|$)',
          definition: 'The number of distinct elements contained in a finite set $S$.',
        },
        {
          term: 'Power Set ($\\mathcal{P}(S)$)',
          definition: 'The set containing all possible subsets of $S$, having size $2^{|S|}$.',
        },
      ],
      callout: {
        type: 'tip',
        title: 'JavaScript Set Analogy',
        content:
          'In JavaScript, `new Set([1, 2, 2, 3])` automatically dedupes elements to `{1, 2, 3}`. The `.size` property is its cardinality $|S| = 3$, and `.has(x)` computes $x \\in S$ in $O(1)$ expected time.',
      },
    },
    {
      id: 'section-set-operations',
      title: 'Fundamental Set Operations and Inclusion-Exclusion',
      lead: 'Set operations combine collections to model filtering, aggregation, and overlapping populations.',
      paragraphs: [
        'Given sets $A$ and $B$ within a universe $U$:',
        '1. Union ($A \\cup B$): Elements in $A$ or $B$ or both: $\\{x \\mid x \\in A \\lor x \\in B\\}$.',
        '2. Intersection ($A \\cap B$): Elements present in both $A$ and $B$: $\\{x \\mid x \\in A \\land x \\in B\\}$. If $A \\cap B = \\emptyset$, the sets are disjoint.',
        '3. Set Difference ($A \\setminus B$): Elements in $A$ that are not in $B$: $\\{x \\mid x \\in A \\land x \\notin B\\}$.',
        '4. Complement ($A^c$ or $\\overline{A}$): All elements in the universe $U$ not in $A$: $U \\setminus A$.',
        'The Principle of Inclusion-Exclusion guarantees that when adding cardinalities $|A| + |B|$, overlapping elements in the intersection are counted twice and must be subtracted once:',
      ],
      mathExpressions: [
        {
          id: 'pie-formula',
          title: 'Principle of Inclusion-Exclusion for Two Sets',
          expression: '|A \\cup B| = |A| + |B| - |A \\cap B|',
          ariaLabel: 'Cardinality of A union B equals cardinality of A plus cardinality of B minus cardinality of A intersection B',
          explanation: 'Subtracting the intersection eliminates duplicate counting of shared elements.',
        },
      ],
      tables: [
        {
          id: 'table-set-algebra',
          caption: 'Correspondence Between Set Operations and Logic Connectives',
          headers: ['Set Operation', 'Notation', 'Logic Connective', 'SQL Equivalent'],
          rows: [
            ['Union', 'A ∪ B', 'OR (∨)', 'UNION / FULL OUTER JOIN'],
            ['Intersection', 'A ∩ B', 'AND (∧)', 'INTERSECT / INNER JOIN'],
            ['Difference', 'A \\ B', 'AND NOT (∧ ¬)', 'EXCEPT / LEFT JOIN WHERE right IS NULL'],
            ['Complement', 'Aᶜ', 'NOT (¬)', 'NOT EXISTS / NOT IN'],
          ],
        },
      ],
    },
    {
      id: 'section-binary-relations',
      title: 'Binary Relations and Their Structural Properties',
      lead: 'A binary relation models pairings, constraints, dependencies, and equivalence between entities.',
      paragraphs: [
        'The Cartesian Product $A \\times B$ is the set of all ordered pairs $(a, b)$ where $a \\in A$ and $b \\in B$. Its size is $|A| \\times |B|$. A Binary Relation $R$ from $A$ to $B$ is simply any subset of the Cartesian product: $R \\subseteq A \\times B$. When $A = B$, we say $R$ is a relation on $A$.',
        'A relation $R$ on a set $A$ is characterized by four fundamental algebraic properties:',
        '1. Reflexive: Every element is related to itself: $\\forall a \\in A, (a, a) \\in R$. (e.g., "is less than or equal to" $\\le$).',
        '2. Symmetric: If $a$ relates to $b$, then $b$ relates to $a$: $\\forall a, b \\in A, (a, b) \\in R \\implies (b, a) \\in R$. (e.g., "is equal to" $=$, or "is connected by an undirected edge to").',
        '3. Antisymmetric: If $a$ relates to $b$ and $b$ relates to $a$, they must be the same element: $\\forall a, b \\in A, ((a, b) \\in R \\land (b, a) \\in R) \\implies a = b$. (e.g., $\\le$).',
        '4. Transitive: If $a$ relates to $b$ and $b$ relates to $c$, then $a$ relates to $c$: $\\forall a, b, c \\in A, ((a, b) \\in R \\land (b, c) \\in R) \\implies (a, c) \\in R$.',
      ],
      callout: {
        type: 'note',
        title: 'Equivalence Relations vs Partial Orders',
        content:
          'A relation that is Reflexive, Symmetric, and Transitive is an Equivalence Relation (partitioning elements into equivalence classes, like modulo arithmetic). A relation that is Reflexive, Antisymmetric, and Transitive is a Partial Order (defining hierarchy and topological sorting, like prerequisite graphs).',
      },
    },
  ],

  technicalNotes: [
    {
      id: 'tn-relation-matrix',
      number: '1.1',
      title: 'Adjacency Matrix Representation of Relations',
      content:
        'A finite relation $R$ on $A$ of size $N$ can be represented as an $N \\times N$ boolean matrix $M$ where $M_{i, j} = 1 \\iff (a_i, a_j) \\in R$. Reflexivity means all diagonal entries are 1. Symmetry means $M = M^T$.',
    },
    {
      id: 'tn-transitive-closure',
      number: '1.2',
      title: 'Transitive Closure and Reachability',
      content:
        'The Transitive Closure $R^+$ of a relation represents all pairs reachable via one or more steps. In computer networks and dependency graphs, transitive closure determines whether Service A can communicate with Service C via intermediate hops.',
    },
  ],

  workedExample: {
    id: 'worked-example-rbac',
    title: 'Worked Example: Role-Based Access Control and Transitive Inheritance',
    context: 'Modeling user roles and permissions using sets and relations.',
    scenario:
      'Let Users $U = \\{u_1, u_2\\}$, Roles $R = \\{\\text{Admin}, \\text{Editor}, \\text{Viewer}\\}$, and Permissions $P = \\{\\text{Read}, \\text{Write}, \\text{Delete}\\}$. We have assignments UserRole $\\subseteq U \\times R$ and RolePerm $\\subseteq R \\times P$.',
    steps: [
      {
        stepNumber: 1,
        title: 'Define Direct Assignments',
        action: 'Map relations',
        explanation:
          'Let UserRole = {(u1, Admin), (u2, Viewer)}. Let RolePerm = {(Admin, Read), (Admin, Write), (Admin, Delete), (Editor, Read), (Editor, Write), (Viewer, Read)}.',
        expectedOutcome: 'Direct relations defined as subsets of Cartesian products.',
      },
      {
        stepNumber: 2,
        title: 'Compute Relational Composition (UserPerm)',
        action: 'Evaluate composition UserRole ∘ RolePerm',
        explanation:
          'A user $u$ has permission $p$ if $\\exists r \\in R$ such that $(u, r) \\in \\text{UserRole}$ and $(r, p) \\in \\text{RolePerm}$. For $u_1$: Admin has Read, Write, Delete, so $u_1$ gets {Read, Write, Delete}. For $u_2$: Viewer has Read, so $u_2$ gets {Read}.',
        expectedOutcome: 'Effective permissions: UserPerm(u1) = {Read, Write, Delete}, UserPerm(u2) = {Read}.',
      },
      {
        stepNumber: 3,
        title: 'Evaluate Permission Overlap with Set Intersection',
        action: 'Compute shared permissions UserPerm(u1) ∩ UserPerm(u2)',
        explanation:
          '{Read, Write, Delete} ∩ {Read} = {Read}. The cardinality of shared permissions is 1.',
        expectedOutcome: 'Intersection identifies common access capability.',
      },
      {
        stepNumber: 4,
        title: 'Audit Role Hierarchy as a Partial Order',
        action: 'Test hierarchy relation on Roles',
        explanation:
          'Define RoleSubsumes: Admin > Editor > Viewer. Including reflexive pairs (Admin, Admin), etc., RoleSubsumes is Reflexive, Antisymmetric (no mutual loops), and Transitive (Admin > Viewer). Thus it is a valid Partial Order.',
        expectedOutcome: 'Role hierarchy confirmed as a mathematically sound partial order without circular privilege escalation.',
      },
    ],
    takeaway:
      'Security architectures and relational database queries are direct applications of set algebra and relational composition.',
  },

  misconceptions: [
    {
      id: 'misc-symmetric-antisymmetric',
      misconception: 'Antisymmetric is simply the opposite of symmetric.',
      reality:
        'A relation can be both symmetric and antisymmetric (e.g., the identity relation $R = \\{(a, a) \\mid a \\in A\\}$), or neither. Antisymmetry means if $a \\neq b$ and $(a, b) \\in R$, then $(b, a)$ cannot be in $R$.',
      whyItMatters:
        'Confusing symmetry and antisymmetry leads to broken validation in graph cycle detectors and ordering comparisons.',
    },
    {
      id: 'misc-subset-cardinality',
      misconception: 'A set can never be a subset of itself.',
      reality:
        'By formal definition, every set $S$ is a subset of itself: $S \\subseteq S$. It is only excluded from being a *proper* subset ($S \\not\\subset S$).',
      whyItMatters:
        'This misunderstanding causes boundary errors in counting subsets and evaluating mathematical induction base cases.',
    },
  ],

  guidedCheck: {
    id: 'gc-cm011-01',
    type: 'multiple-choice',
    title: 'Principle of Inclusion-Exclusion Calculation',
    prompt: 'In a class of 50 students, 30 know Python, 25 know Java, and 10 know both Python and Java. How many students know NEITHER Python nor Java?',
    options: [
      {
        id: 'opt-1',
        text: '5 students',
        isCorrect: true,
        explanation:
          'Correct. Using Inclusion-Exclusion: |Python ∪ Java| = |Python| + |Java| - |Python ∩ Java| = 30 + 25 - 10 = 45 students know at least one language. Total students = 50, so those knowing neither = 50 - 45 = 5 students.',
      },
      {
        id: 'opt-2',
        text: '15 students',
        isCorrect: false,
        explanation: 'Failing to subtract the intersection counts the 10 shared students twice: 50 - (30 + 25) would be -5.',
      },
      {
        id: 'opt-3',
        text: '10 students',
        isCorrect: false,
        explanation: '10 is the number of students who know both, not neither.',
      },
      {
        id: 'opt-4',
        text: '0 students',
        isCorrect: false,
        explanation: 'Incorrect arithmetic.',
      },
    ],
    evidenceNote: 'Candidate applies Principle of Inclusion-Exclusion and complement counting correctly.',
  },

  independentPractice: {
    id: 'ip-cm011-01',
    title: 'Independent Practice: Classifying Relation Properties',
    scenario:
      'Let set $A = \\{1, 2, 3\\}$. Consider the binary relation $R = \\{(1, 1), (2, 2), (3, 3), (1, 2), (2, 1), (2, 3), (3, 2)\\}$. Which formal property does this relation FAIL to satisfy?',
    prompt: 'Determine which property fails: Reflexivity, Symmetry, or Transitivity.',
    options: [
      {
        id: 'opt-ip-1',
        text: 'Transitivity fails, because (1, 2) ∈ R and (2, 3) ∈ R, but (1, 3) ∉ R.',
        isCorrect: true,
        explanation:
          'Correct. The relation is reflexive because (1, 1), (2, 2), (3, 3) are all present. It is symmetric because for every pair (a, b) present, (b, a) is also present. However, transitivity requires that since (1, 2) ∈ R and (2, 3) ∈ R, (1, 3) must be in R. Since (1, 3) is missing, transitivity fails.',
      },
      {
        id: 'opt-ip-2',
        text: 'Reflexivity fails because not all numbers are paired.',
        isCorrect: false,
        explanation: '(1, 1), (2, 2), (3, 3) covers every element in A.',
      },
      {
        id: 'opt-ip-3',
        text: 'Symmetry fails because (1, 2) is present.',
        isCorrect: false,
        explanation: '(2, 1) is also present, so symmetry holds.',
      },
      {
        id: 'opt-ip-4',
        text: 'All three properties hold; it is an equivalence relation.',
        isCorrect: false,
        explanation: 'Missing (1, 3) violates transitivity.',
      },
    ],
    rubric: {
      targetDepth: 'Relation Axioms Verification and Counterexample Generation',
      observableCriteria: [
        'Checks reflexivity across all elements of A: 1, 2, 3',
        'Checks symmetry across all off-diagonal pairs',
        'Discovers transitive violation: (1, 2) and (2, 3) present while (1, 3) missing',
      ],
      evidenceMethod: 'relation_property_counterexample_detection',
    },
    evidenceNote: 'Candidate verifies relation axioms and identifies specific pair violating transitivity.',
  },

  recap: {
    summaryPoints: [
      'Sets are collections of unique elements; cardinality counts distinct members.',
      'The Principle of Inclusion-Exclusion corrects for double-counting overlapping elements: $|A \\cup B| = |A| + |B| - |A \\cap B|$.',
      'Binary relations are subsets of Cartesian products $A \\times B$.',
      'Relations are classified by reflexivity, symmetry, antisymmetry, and transitivity.',
    ],
    deliberatePracticePrompt:
      'Given a set of 4 elements, draw a directed graph representing a relation that is transitive and reflexive but NOT symmetric.',
    nextSuggestedOutcome: {
      id: 'CM-071-L02',
      title: 'Solve speed, distance and time questions in aptitude assessments',
      status: 'Published Lesson',
    },
  },
}
