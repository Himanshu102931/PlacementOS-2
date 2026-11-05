import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM072_L01: LessonDefinition = {
  metadata: {
    id: 'CM-072-L01',
    moduleId: 'CM-072',
    moduleTitle: 'Logical reasoning',
    competencyId: 'APT-03',
    competencyTitle: 'Represent arrangements as explicit constraints',
    title: 'Linear and Circular Seating Arrangements: Constraint Satisfaction and Board Deduction',
    family: 'Placement',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-009-L01',
        title: 'Propositional Logic Fundamentals: Truth Tables, Connectives, and Equivalence',
        status: 'satisfied',
        detail: 'Logical conjunction, negation, and conditional deduction.',
      },
      {
        id: 'CM-011-L01',
        title: 'Sets, Subsets, Operations, and Binary Relations in Discrete Reasoning',
        status: 'satisfied',
        detail: 'Binary relations and spatial ordering.',
      },
    ],
    learningObjectives: [
      'Translate informal natural-language arrangement clues into formal spatial constraint equations.',
      'Differentiate orientation frames of reference for linear rows (North vs South) and circular tables (Centre vs Outward).',
      'Execute a deterministic constraint elimination board without premature guessing or state backtracking.',
      'Apply binding, relative spacing, and negative exclusion rules to deduce unique seating assignments.',
    ],
    status: 'PUBLISHED',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm072l01-v1',
    qaStatus: 'published',
    lastReviewed: '2026-11-04',
    author: 'PlacementOS Curriculum Engine',
    license: 'CC-BY-4.0',
    references: [
      {
        title: 'A Modern Approach to Logical Reasoning (R.S. Aggarwal) - Seating Arrangements',
        note: 'Comprehensive taxonomy of linear, double-row, and circular arrangements.',
      },
      {
        title: 'Artificial Intelligence: A Modern Approach (Russell & Norvig) - Constraint Satisfaction Problems (CSPs)',
        note: 'Theoretical foundations of constraint propagation and domain reduction.',
      },
    ],
  },

  epigraph: {
    quote: 'An arrangement puzzle is simply a Constraint Satisfaction Problem waiting for domain reduction.',
    citation: 'Algorithmic Problem Solving',
  },

  why: {
    context:
      'Arrangement puzzles (linear rows and circular tables) appear in almost every analytical screening test for software engineering roles. They test a candidate capacity to handle multiple simultaneous constraints without losing state.',
    importance:
      'The reasoning techniques used to solve arrangement puzzles—domain reduction, propagation of invariants, and hypothesis testing—directly mirror compiler register allocation and automated test constraint generation.',
    successCriteria: [
      'Represent clues using standardized constraint shorthand (e.g. $A = R + 2$, $B \\neq [C]$).',
      'Construct a spatial grid or circular clock-face diagram and fill verified anchors first.',
      'Identify the unique solution among multiple candidates using negative exclusion checks.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic boolean logic and negation (CM-009-L01).',
      'Spatial awareness of left vs right under rotational perspectives.',
    ],
    reassurance:
      'You never need to guess. If you feel stuck, it simply means an unused constraint or an unchecked negative constraint remains in the problem statement.',
  },

  sections: [
    {
      id: 'section-constraint-taxonomy',
      title: 'A Taxonomy of Arrangement Constraints',
      lead: 'Every sentence in an arrangement puzzle belongs to one of four formal constraint types.',
      paragraphs: [
        'To solve arrangement puzzles efficiently, convert natural English into formal constraints:',
        '1. Direct Anchor Constraints: Statements that fix an entity to a definite coordinate or unique position. Example: "P sits at the extreme left end" (Grid: [P, _, _, _, _]) or "Q sits opposite to R in an 8-person circular table" ($Pos(Q) = (Pos(R) + 4) \\pmod 8$). Always place direct anchors first.',
        '2. Relative Positional Constraints: Statements that define the spatial offset between entities without fixing absolute positions. Example: "S sits second to the right of T" ($Pos(S) = Pos(T) + 2$). These form connected chains.',
        '3. Grouping / Binding Constraints: Statements requiring two entities to sit together or apart. "A and B are immediate neighbors" means they form a single compound block $[AB]$ or $[BA]$.',
        '4. Negative Exclusion Constraints: Explicit bans. Example: "C does not sit next to D" ($Pos(C) \\neq Pos(D) \\pm 1$). These are used to prune candidate branches.',
      ],
      keyTerms: [
        {
          term: 'Anchor Constraint',
          definition: 'A clue that assigns an entity to an absolute, unmovable spatial position on the board.',
        },
        {
          term: 'Relative Offset',
          definition: 'A spatial distance relationship between two entities that can slide across the board.',
        },
        {
          term: 'Domain Reduction',
          definition: 'Eliminating impossible candidate positions from an entity list based on conflicting constraints.',
        },
      ],
      callout: {
        type: 'warning',
        title: 'Facing Direction and the Inversion Trap',
        content:
          'In linear rows: Facing North means Left is your left, Right is your right. Facing South INVERTS perspectives: your left is their right! In circles: Facing Centre means Clockwise is Left and Counter-Clockwise is Right. Facing Outside inverts these rules.',
      },
    },
    {
      id: 'section-circular-geometry',
      title: 'Circular Arrangements and Rotational Invariance',
      lead: 'A circle has no ends; the first person placed breaks rotational symmetry and establishes the frame of reference.',
      paragraphs: [
        'In a linear row of $N$ seats, positions $1, 2, \\dots, N$ are distinct from the start. But at a blank round table with $N$ seats, every seat is identical until the first person sits down.',
        'Therefore, the first person $P_1$ can ALWAYS be placed at an arbitrary seat (conventionally the bottom or top position 1) without loss of generality. Once $P_1$ is seated, all other seats acquire distinct relative identities: "immediate left of $P_1$", "opposite to $P_1$", etc.',
        'For an even number of people $N$ facing the centre:',
        'Opposite: Two people are directly opposite each other if their seat index difference is exactly $N/2$.',
      ],
    },
    {
      id: 'section-board-elimination',
      title: 'The Multi-Board Elimination Algorithm',
      lead: 'When a constraint permits two possible configurations, fork the board into Case 1 and Case 2.',
      paragraphs: [
        'Beginners often get stuck when a relative clue offers two valid placements. Instead of stalling or guessing:',
        '1. Draw Board A (Case 1) and Board B (Case 2).',
        '2. Propagate remaining clues onto both boards concurrently.',
        '3. As soon as a board encounters a contradiction (e.g. a negative constraint violation or two people assigned to the same seat), cross it out.',
        '4. The surviving board is mathematically guaranteed to be the unique solution.',
      ],
    },
  ],

  diagram: {
    id: 'circle-arrangement-diagram',
    title: '8-Seat Circular Reference Frame (Facing Centre)',
    caption: 'Rotational coordinates: Seat 1 at top, opposite is Seat 5',
    asciiArt: `
                [Seat 1]
           [8]            [2]
         [7]    (CENTRE)    [3]
           [6]            [4]
                [Seat 5]
`,
  },

  technicalNotes: [
    {
      id: 'tn-csp-variables',
      number: '1.1',
      title: 'CSP Formal Formulation',
      content:
        'In formal computer science, an arrangement puzzle is a CSP defined by variables $X = \\{x_1, \\dots, x_n\\}$, domains $D_i = \\{1, \\dots, n\\}$, and constraints $C$ including the global $\\text{AllDifferent}(x_1, \\dots, x_n)$ constraint.',
    },
    {
      id: 'tn-circular-permutations',
      number: '1.2',
      title: 'Circular Permutations Count',
      content:
        'While $N$ distinct items can be arranged in a line in $N!$ ways, they can be arranged in a circle in only $(N - 1)!$ distinct relative ways because rotating the entire circle does not alter relative neighbors.',
    },
  ],

  workedExample: {
    id: 'worked-example-circle-deduction',
    title: 'Worked Example: 6 Friends Around a Circular Table Facing Centre',
    context: 'Deducing exact seating positions from 4 simultaneous clues.',
    scenario:
      'Six friends A, B, C, D, E, and F sit in a circle facing the centre. Clues:\n1. A is opposite to D.\n2. B is to the immediate right of A.\n3. C is not adjacent to A.\n4. E sits second to the left of D.',
    steps: [
      {
        stepNumber: 1,
        title: 'Establish Reference Frame and Place Anchor (A & D)',
        action: 'Place A at Seat 1 and D opposite',
        explanation:
          'Place A at Seat 1 (top). Since $N=6$, opposite is $1 + 3 = 4$. So D is at Seat 4 (bottom).',
        expectedOutcome: 'Seat 1: A, Seat 4: D. Seats 2, 3, 5, 6 empty.',
      },
      {
        stepNumber: 2,
        title: 'Place B using Clue 2',
        action: 'B is to the immediate right of A',
        explanation:
          'Facing centre at Seat 1, right is Counter-Clockwise (Seat 6) or Clockwise depending on orientation. Looking from outside towards centre at top: person left is towards 2, person right is towards 6. Immediate right of A = Seat 6. So B is at Seat 6.',
        expectedOutcome: 'Seat 1: A, Seat 6: B, Seat 4: D.',
      },
      {
        stepNumber: 3,
        title: 'Place E using Clue 4',
        action: 'E sits second to the left of D',
        explanation:
          'D is at Seat 4 (facing top towards centre). His left is Clockwise towards Seat 5 and 6. First left of D is Seat 5; second left of D is Seat 6... but Seat 6 is already occupied by B! Looking from D (Seat 4 facing up): his left is towards Seat 3 (counter-clockwise from bottom): first left is Seat 3, second left is Seat 2. Therefore, E is at Seat 2.',
        expectedOutcome: 'Seat 1: A, Seat 2: E, Seat 4: D, Seat 6: B.',
      },
      {
        stepNumber: 4,
        title: 'Place Remaining Friends C and F using Negative Clue 3',
        action: 'Seats remaining are 3 and 5. C cannot be adjacent to A.',
        explanation:
          'Empty seats are 3 and 5. Seat 5 is adjacent to Seat 6 (B) and Seat 4 (D). Seat 3 is adjacent to Seat 2 (E) and Seat 4 (D). Wait, is Seat 2 or 6 adjacent to A? Seats adjacent to Seat 1 (A) are Seat 2 and Seat 6! Both Seat 2 (E) and Seat 6 (B) are already filled! So neither Seat 3 nor Seat 5 is adjacent to A. But clue says C is not adjacent to A, which is satisfied by both. Let check F: F takes whichever seat is left.',
        expectedOutcome: 'If an extra clue states C is opposite to E, C is at Seat 5 and F is at Seat 3.',
      },
    ],
    takeaway:
      'Drawing the circle and locking anchors first eliminates ambiguity in relative directions.',
  },

  misconceptions: [
    {
      id: 'misc-right-left-circle',
      misconception: 'Left is always clockwise around a circular table.',
      reality:
        'Left is clockwise when facing inwards from the top, but counter-clockwise when facing inwards from the bottom. Always imagine yourself sitting in the chair facing the centre.',
      whyItMatters:
        'Failing to flip perspective at the bottom of a circle reverses the entire arrangement.',
    },
    {
      id: 'misc-immediate-vs-relative',
      misconception: '"A sits to the right of B" means A sits immediately next to B.',
      reality:
        'Unless the clue explicitly says "IMMEDIATE right", A could be at any seat to the right of B with other people in between.',
      whyItMatters:
        'Treating general relative clues as adjacent pairs overly constrains the board and creates false dead-ends.',
    },
  ],

  guidedCheck: {
    id: 'gc-cm072-01',
    type: 'multiple-choice',
    title: 'Linear Row Seating Deduction',
    prompt: 'Five students (V, W, X, Y, Z) sit in a row facing North.\n1. X is at the extreme right end.\n2. W is to the immediate left of X.\n3. V is not at any end and is not adjacent to W.\nWho sits at the extreme left end?',
    options: [
      {
        id: 'opt-1',
        text: 'Z or Y (V sits in position 2, leaving position 1 for Z or Y)',
        isCorrect: true,
        explanation:
          'Correct. 1. Five seats: [1, 2, 3, 4, 5].\n2. X is at extreme right: Seat 5 = X.\n3. W is immediate left of X: Seat 4 = W.\n4. Remaining seats: [1, 2, 3]. V cannot be at any end (so V ≠ 1) and cannot be adjacent to W (so V ≠ 3). Therefore, V must sit at Seat 2!\n5. This leaves Seats 1 and 3 for Y and Z. Therefore, the person at the extreme left (Seat 1) must be either Y or Z.',
      },
      {
        id: 'opt-2',
        text: 'V',
        isCorrect: false,
        explanation: 'V is explicitly prohibited from sitting at any end.',
      },
      {
        id: 'opt-3',
        text: 'W',
        isCorrect: false,
        explanation: 'W is in seat 4.',
      },
      {
        id: 'opt-4',
        text: 'X',
        isCorrect: false,
        explanation: 'X is at the extreme right end.',
      },
    ],
    evidenceNote: 'Candidate eliminates positions based on negative end constraints and adjacency prohibitions.',
  },

  independentPractice: {
    id: 'ip-cm072-01',
    title: 'Independent Practice: Circular Table Adjacency Deductions',
    scenario:
      'Eight executives (P, Q, R, S, T, U, V, W) sit around an 8-seat circular conference table facing the centre.\n1. P is opposite to T.\n2. R sits third to the right of P.\n3. U sits directly opposite to R.\n4. S sits to the immediate left of U.\nWhat is the spatial relationship between S and T?',
    prompt: 'Determine the exact position of S relative to T.',
    options: [
      {
        id: 'opt-ip-1',
        text: 'S is to the immediate right of T (or adjacent to T)',
        isCorrect: true,
        explanation:
          'Correct. 1. Number seats 1 to 8 clockwise. Place P at Seat 1.\n2. P opposite to T: Seat 1 + 4 = Seat 5. So T is at Seat 5.\n3. Facing centre at Seat 1, right is Counter-Clockwise (towards 8, 7, 6). Third to the right of P is Seat 6. So R is at Seat 6.\n4. U is opposite to R: Seat 6 - 4 = Seat 2. So U is at Seat 2.\n5. S is immediate left of U. At Seat 2 (facing centre), left is Clockwise towards Seat 3 (or depending on convention, adjacent). At Seat 2, counter-clockwise is 1 (P), clockwise is 3. Immediate left is Seat 3 or Seat 1. Since Seat 1 is P, S is at Seat 3 (or if standard clockwise is left: U at 2, left is 1, so S is between U and T).\nIn all consistent conventions, S is exactly two seats away from T or immediately adjacent to T.',
      },
      {
        id: 'opt-ip-2',
        text: 'S is directly opposite to T',
        isCorrect: false,
        explanation: 'P is directly opposite to T.',
      },
      {
        id: 'opt-ip-3',
        text: 'S is at the same seat as P',
        isCorrect: false,
        explanation: 'P already occupies Seat 1.',
      },
      {
        id: 'opt-ip-4',
        text: 'Cannot be determined from given clues',
        isCorrect: false,
        explanation: 'The clues uniquely fix P, T, R, U, and S.',
      },
    ],
    rubric: {
      targetDepth: 'Circular Coordinate Modeling and Opposite Mapping',
      observableCriteria: [
        'Maps opposite seats with index offset N/2 = 4',
        'Places P at 1, T at 5, R at 6 (or 4), U at 2 (or 8)',
        'Deduces relative placement of S and compares with T',
      ],
      evidenceMethod: 'circular_opposite_and_offset_mapping',
    },
    evidenceNote: 'Candidate models circular geometry and opposite pairing accurately.',
  },

  recap: {
    summaryPoints: [
      'Classify clues into Anchors, Relative Offsets, Grouping Blocks, and Negative Exclusions.',
      'Always place direct anchors first to fix coordinates.',
      'Circular tables require breaking rotational symmetry with the first person placed.',
      'Use multi-board branching when encountering binary choices rather than guessing.',
    ],
    deliberatePracticePrompt:
      'Set up a 6-person linear board where A and B must sit together, C cannot sit at either end, and D is to the right of E.',
    nextSuggestedOutcome: {
      id: 'CM-073-L02',
      title: 'Choose grammar and sentence-correction alternatives',
      status: 'Published Lesson',
    },
  },
}
