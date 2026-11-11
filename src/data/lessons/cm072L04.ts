import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM072_L04: LessonDefinition = {
  metadata: {
    id: 'CM-072-L04',
    moduleId: 'CM-072',
    moduleTitle: 'Logical reasoning',
    competencyId: 'APT-03',
    competencyTitle: 'Practice multi-step reasoning puzzles',
    title: 'Constraint Satisfaction: Linear Arrangements, Logic Grids, and Deductive Elimination',
    family: 'Placement',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-072-L03',
        title: 'Conditional Reasoning: Modus Ponens, Modus Tollens, and Fallacies of Plausibility',
        status: 'satisfied',
        detail: 'Deductive elimination and constraint tracking.',
      },
    ],
    learningObjectives: [
      'Deconstruct complex multi-step reasoning puzzles into categorized constraints: Absolute Clues, Relative Clues, and Negative Clues.',
      'Construct linear seating arrangement tables and logic elimination grids to track possibilities systematically.',
      'Apply deductive elimination: cross out impossible cells until a unique assignment is mathematically forced.',
      'Prove solution uniqueness by showing that all alternative assignment permutations violate at least one explicit constraint.',
      'Solve linear arrangement and entity-attribute matching puzzles under timed assessment conditions.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm072l04-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-072-L04',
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
        title: 'Russell, Stuart & Norvig, Peter. Artificial Intelligence: A Modern Approach (Chapter 6: Constraint Satisfaction Problems)',
        url: 'https://aima.cs.berkeley.edu/',
        note: 'Foundational textbook treatment of constraint propagation, domain reduction, and backtracking search.',
      },
      {
        title: 'Aggarwal, R. S. A Modern Approach to Verbal & Non-Verbal Reasoning (Puzzles & Seating Arrangements)',
        url: 'https://www.s-chand-publishing.com/',
        note: 'Classic benchmark text for campus placement and competitive examination reasoning puzzles.',
      },
    ],
  },

  epigraph: {
    quote: 'When you have eliminated the impossible, whatever remains, however improbable, must be the truth.',
    citation: 'Sir Arthur Conan Doyle (Sherlock Holmes)',
  },

  why: {
    context:
      'Multi-step reasoning puzzles (such as linear seating arrangements, circular table layouts, and multi-variable logic grids) appear in almost every technical and quantitative placement screening exam (TCS, Infosys, Wipro, Capgemini, Accenture). They present 5 to 7 individuals with constraints like "A sits two places to the left of B, who is not next to C" and ask questions based on the deduced arrangement.',
    importance:
      'Attempting to hold multiple complex puzzle constraints in your working memory leads to cognitive overload and careless errors. In software engineering, solving constraint satisfaction problems (CSPs) like database query optimization, compiler register allocation, and scheduling requires disciplined constraint recording. Mastering the logic grid technique ensures you solve puzzles deterministically in minutes.',
    successCriteria: [
      'Classify puzzle statements into Absolute, Relative, and Negative constraints.',
      'Fill a linear arrangement table step-by-step using deductive elimination.',
      'Verify that the final puzzle arrangement satisfies every stated constraint without contradiction.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic spatial directions: left and right in a linear row (facing North).',
      'Process of elimination: when all choices except one are impossible, the remaining choice must be true.',
    ],
    reassurance:
      'You never need to make lucky wild guesses. A well-crafted puzzle has an orderly chain of deductions where each clue unlocks the next.',
  },

  sections: [
    {
      id: 'sec-constraint-taxonomy',
      title: '1. The Constraint Taxonomy: Classifying Puzzle Clues',
      lead: 'Before drawing anything, categorize your clues into three distinct operational types.',
      paragraphs: [
        'When reading a complex puzzle paragraph, immediately categorize each clue:',
        '1. **Absolute Clues (Anchor Clues)**: Fix an exact, unmovable position. For example: "A sits at the extreme left end" or "E is on seat #3". Always place these first to anchor your diagram!',
        '2. **Relative Clues (Link Clues)**: Fix the relationship between two entities without fixing their absolute position. For example: "B sits immediately between C and D" or "X is two places to the right of Y". Group these as composite blocks (e.g., `[Y, _, X]`).',
        '3. **Negative Clues (Exclusion Clues)**: State what *cannot* happen. For example: "C does not sit next to D" or "E does not wear the blue hat". Use these to cross off possibilities and eliminate candidate positions.',
      ],
    },
    {
      id: 'sec-linear-arrangement-technique',
      title: '2. Solving Linear Seating Arrangements',
      lead: 'Use a numbered slot grid and test candidate anchor placements systematically.',
      paragraphs: [
        'Consider 5 friends—Alice, Bob, Charlie, David, and Eve—sitting in a straight row facing North (so left is standard left, and right is standard right):',
        '- Draw 5 empty slots: `[ 1 | 2 | 3 | 4 | 5 ]`.',
        '- Anchor the absolute clue: if "David sits on seat 3", write `D` in slot 3: `[ _ | _ | D | _ | _ ]`.',
        '- Test relative blocks: if "Alice sits immediately to the left of Bob", they form the tight unit `[A, B]`. Looking at the available slots `[ 1, 2 ]` or `[ 4, 5 ]`, test which slot satisfies remaining negative clues.',
        '- Apply negative constraints: if "Charlie is not at either extreme end", Charlie cannot be in slot 1 or 5. Therefore, Charlie must be in slot 2 or 4. This immediately forces where the `[A, B]` block must go!',
      ],
    },
    {
      id: 'sec-logic-grid-deduction',
      title: '3. The Logic Grid (Deduction Matrix) for Multi-Attribute Matching',
      lead: 'A 2D elimination grid turns complex matching puzzles into simple tic-tac-toe elimination.',
      paragraphs: [
        'When matching multiple categories (e.g., Person $\\rightarrow$ Programming Language $\\rightarrow$ City):',
        '- Create a 2D grid with rows for Persons and columns for Languages.',
        '- Mark confirmed matches with a checkmark ($\\checkmark$) and confirmed non-matches with an "X" ($\\times$).',
        '- **The Fundamental Grid Rule**: When a checkmark ($\\checkmark$) is placed in a cell, you can immediately place $\\times$ across all other cells in that entire row and entire column (assuming 1-to-1 matching)!',
        '- When a row or column has $\\times$ in all slots except one, that remaining slot MUST be a checkmark ($\\checkmark$).',
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm072-l04-puzzle-walkthrough',
    title: 'Solving a 5-Person Linear Seating Arrangement Step-by-Step',
    context: 'A standard campus placement logical reasoning question.',
    scenario: 'Five software engineers (P, Q, R, S, T) sit in a row of 5 chairs facing North. Clues: 1) S sits at the extreme right end. 2) Q sits immediately to the left of R. 3) P does not sit at the extreme left end. 4) T sits somewhere between P and S. Determine the exact order from Seat 1 (left) to Seat 5 (right).',
    steps: [
      {
        stepNumber: 1,
        title: 'Draw slots and place the Absolute Clue',
        action: 'Place S at Seat 5',
        explanation: 'Clue 1 states S is at the extreme right end (Seat 5). Current state: [1: _, 2: _, 3: _, 4: _, 5: S].',
        codeOrStructure: '[_, _, _, _, S]',
        expectedOutcome: 'Seat 5 locked to S',
      },
      {
        stepNumber: 2,
        title: 'Analyze the relative block [Q, R]',
        action: 'Clue 2: Q is immediately left of R',
        explanation: 'Q and R must occupy adjacent seats: [Q, R]. Possible adjacent pairs in seats 1-4 are (1, 2), (2, 3), or (3, 4).',
        codeOrStructure: 'Candidate blocks for QR: (1, 2), (2, 3), (3, 4)',
        expectedOutcome: '3 candidate positions for QR',
      },
      {
        stepNumber: 3,
        title: 'Apply Negative and Positioning Clues for P and T',
        action: 'Clue 3 & 4: P is not at Seat 1; T is between P and S',
        explanation: 'If QR is at (1, 2): Remaining seats are 3 and 4 for P and T. Since T is between P and S (Seat 5), P must be on Seat 3 and T on Seat 4! Checking Clue 3: P is at Seat 3 (not Seat 1, valid!). Arrangement: [1: Q, 2: R, 3: P, 4: T, 5: S].',
        codeOrStructure: 'Candidate 1: [Q, R, P, T, S]',
        expectedOutcome: 'All clues satisfied',
      },
      {
        stepNumber: 4,
        title: 'Verify uniqueness by proving alternatives fail',
        action: 'Test QR at (2, 3) and (3, 4)',
        explanation: 'If QR is at (2, 3): Remaining seats are 1 and 4. Clue 3 forbids P at Seat 1, so P must be Seat 4, forcing T to Seat 1. But Clue 4 requires T between P (4) and S (5), which is impossible! If QR is at (3, 4): Remaining seats are 1 and 2. P cannot be at Seat 1 (Clue 3), so P is at Seat 2, forcing T to Seat 1. But T cannot be between P (2) and S (5) from Seat 1! Both alternatives are impossible. Arrangement [Q, R, P, T, S] is uniquely valid!',
        codeOrStructure: 'Unique solution: Q, R, P, T, S',
        expectedOutcome: 'Uniqueness mathematically proven',
      },
    ],
    takeaway: 'Classifying clues and verifying that alternative placements lead to contradictions guarantees a unique, correct solution.',
  },

  misconceptions: [
    {
      id: 'misc-cm072-l04-guess-and-check',
      misconception: 'The fastest way to solve seating puzzles is to guess an arrangement and hope it works.',
      reality: 'Random guessing creates confusion and wastes precious exam time. Placing absolute anchor clues first and grouping relative blocks reduces the search space to 1 or 2 fast checks.',
      whyItMatters: 'Structured constraint tracking solves puzzles in 2 minutes; random guessing often takes 10 minutes and produces errors.',
    },
    {
      id: 'misc-cm072-l04-between-means-immediate',
      misconception: '"T sits between P and S" means T is directly adjacent to both P and S.',
      reality: 'In English and formal logic, "between" means somewhere on the path between them (P < T < S), not necessarily immediately adjacent! If immediate adjacency is intended, the problem will state "immediately between".',
      whyItMatters: 'Over-constraining "between" eliminates valid correct solutions.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm072-l04',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Solving a Circular Seating Deduction',
    prompt:
      'Four friends (A, B, C, D) sit around a circular table facing the center.\n\n- Clue 1: `A sits opposite C.`\n- Clue 2: `B sits to the immediate right of A.`\n\nWho sits to the immediate left of A, and who sits to the immediate right of C?',
    options: [
      {
        id: 'opt-a',
        text: 'Immediate left of A is **D**; immediate right of C is **D**.',
        isCorrect: true,
        explanation:
          'Correct! Around a circular table of 4 facing the center: A is at the South. Opposite A is C (North). B is to the immediate right of A (East). The only remaining seat is West, which must be occupied by D. Therefore, D is to the immediate left of A. Looking from C (facing South/center), immediate right of C is West, which is D!',
      },
      {
        id: 'opt-b',
        text: 'Immediate left of A is B; immediate right of C is B.',
        isCorrect: false,
        explanation: 'Incorrect: B is already given as the immediate right of A.',
      },
      {
        id: 'opt-c',
        text: 'Immediate left of A is C; immediate right of C is A.',
        isCorrect: false,
        explanation: 'Incorrect: A and C sit opposite each other, not adjacent.',
      },
      {
        id: 'opt-d',
        text: 'Cannot be determined from the given clues.',
        isCorrect: false,
        explanation: 'Incorrect: The position of all 4 individuals is completely and uniquely fixed.',
      },
    ],
    hint: 'Draw a circle with 4 positions (North, South, East, West). Place A at South and C at North. If A faces center, East is right. Where does D go?',
    evidenceNote: 'Verifies circular constraint satisfaction and spatial perspective tracking.',
    version: '1.0.0',
    answerKeyRevision: 'cm072l04-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm072-l04',
    title: 'Independent Practice: Deductive Attribute Matching',
    scenario:
      'Three developers—Karan, Leena, and Manoj—each specialize in a different language: Python, Go, and Rust. They work in different cities: Delhi, Pune, and Bengaluru.\n\n- Clue 1: `The Python developer works in Pune.`\n- Clue 2: `Karan works in Delhi.`\n- Clue 3: `Leena does not specialize in Python.`\n- Clue 4: `The Go developer does not work in Delhi.`',
    prompt:
      'Which programming language does Karan specialize in, and which city does Leena work in?',
    options: [
      {
        id: 'p-opt-a',
        text: 'Karan specializes in **Rust**; Leena works in **Bengaluru**.',
        isCorrect: true,
        explanation:
          'Correct! 1) Python is in Pune (Clue 1). Karan is in Delhi (Clue 2), so Karan is NOT Python. Leena is not Python (Clue 3). Therefore, Manoj must be the Python developer in Pune! 2) Remaining cities for Karan and Leena: Delhi and Bengaluru. Since Karan is in Delhi, Leena MUST work in Bengaluru! 3) Go does not work in Delhi (Clue 4). Since Karan is in Delhi, Karan CANNOT be Go. Therefore, Karan must specialize in Rust, which leaves Go for Leena in Bengaluru!',
      },
      {
        id: 'p-opt-b',
        text: 'Karan specializes in Python; Leena works in Pune.',
        isCorrect: false,
        explanation: 'Incorrect: Karan works in Delhi, while Python is in Pune (Clue 1 & 2).',
      },
      {
        id: 'p-opt-c',
        text: 'Karan specializes in Go; Leena works in Bengaluru.',
        isCorrect: false,
        explanation: 'Incorrect: Clue 4 states the Go developer does not work in Delhi (Karan\'s city).',
      },
      {
        id: 'p-opt-d',
        text: 'Karan specializes in Rust; Leena works in Pune.',
        isCorrect: false,
        explanation: 'Incorrect: Manoj works in Pune with Python.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Deduces Manoj = Python in Pune by eliminating Karan and Leena from Python.',
        'Assigns Leena to Bengaluru by eliminating Delhi (Karan) and Pune (Manoj).',
        'Assigns Karan to Rust by eliminating Go from Delhi (Clue 4).',
      ],
      evidenceMethod: 'Multi-attribute elimination matrix step-by-step verification',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies 3x3 attribute deduction and systematic constraint propagation.',
  },

  recap: {
    summaryPoints: [
      'Categorize puzzle clues into Absolute (anchors), Relative (blocks), and Negative (exclusions).',
      'Lock in absolute clues first, then test where relative blocks can fit without violating negative constraints.',
      'In linear seating facing North, left and right match the page; in circular tables facing center, perspective depends on facing direction.',
      'In logic elimination grids, placing a checkmark eliminates all other possibilities in that row and column.',
      'Always verify that alternative candidate placements produce contradictions, proving the solution is uniquely valid.',
    ],
    deliberatePracticePrompt:
      'Write a 4-person seating puzzle with 3 clues. Solve it using an empty slot grid, checking that exactly one solution exists.',
    nextSuggestedOutcome: {
      id: 'CM-073-L01',
      title: 'Find claims and evidence in reading passages',
      status: 'Planned Outcome',
    },
  },
}
