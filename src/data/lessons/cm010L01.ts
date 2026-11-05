import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM010_L01: LessonDefinition = {
  metadata: {
    id: 'CM-010-L01',
    moduleId: 'CM-010',
    moduleTitle: 'Algebra and functions',
    competencyId: 'MATH-02',
    competencyTitle: 'Solve single-variable and simultaneous equations',
    title: 'Solving Linear and Simultaneous Equations in Computational Contexts',
    family: 'Mathematics',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-009-L01',
        title: 'Operate with fractions, signed numbers and decimals',
        status: 'satisfied',
        detail: 'Signed arithmetic and fraction operations.',
      },
      {
        id: 'CM-009-L02',
        title: 'Compute and interpret ratios and proportions',
        status: 'satisfied',
        detail: 'Proportional expressions and cross-multiplication.',
      },
    ],
    learningObjectives: [
      'Isolate unknown variables in single-variable linear equations by maintaining balance across equality operations.',
      'Solve systems of two linear simultaneous equations using algebraic substitution and elimination methods.',
      'Differentiate consistent unique systems from inconsistent (no solution) and dependent (infinite solutions) systems.',
      'Formulate real-world computational resource constraints (memory, compute, cost) into linear algebraic models.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm010l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-010-L01',
      sourceDocumentRef: 'docs/planning/M4_242_CORE_THREE_COMMIT_PLAN.csv',
      authoringMethod: 'structured_manual',
      license: 'CC-BY-4.0 (Original Educational Material)',
      rightsAttribution: 'PlacementOS Curriculum Working Group',
    },
    lastReviewed: '2026-11-04',
    author: 'PlacementOS Curriculum Working Group',
    license: 'CC-BY-4.0 (Original Educational Material)',
    references: [
      {
        title: 'OpenStax: College Algebra 2e (Chapter 2: Linear Equations, Chapter 7: Systems of Equations)',
        url: 'https://openstax.org/details/books/college-algebra-2e',
        note: 'Peer-reviewed open textbook on linear equations and algebraic elimination.',
      },
      {
        title: 'Gilbert Strang: Introduction to Linear Algebra (Chapter 1: Vectors and Linear Equations)',
        note: 'Foundational text connecting simultaneous algebraic equations to computational geometry.',
      },
    ],
  },

  epigraph: {
    quote: 'Algebra is the offer made by the devil to the mathematician. The devil says: I will give you this powerful machine, it will answer any question you like. All you need to do is give me your soul: give up geometry and you will have this marvelous machine.',
    citation: 'Michael Atiyah',
  },

  why: {
    context:
      'In computer science, equations are everywhere: balancing time and space budgets in algorithms, calculating game physics velocities, sizing database connection pools, and solving resource allocation problems in cloud computing. Before a computer can execute an optimization algorithm, the software engineer must correctly formulate and understand the mathematical constraints.',
    importance:
      'Understanding how variables interact simultaneously builds the mathematical foundation for machine learning linear regressions, computer graphics coordinate transformations, and placement exam quantitative reasoning.',
    successCriteria: [
      'Isolate variables step-by-step without algebraic sign mistakes.',
      'Solve 2x2 simultaneous linear equations using either substitution or elimination.',
      'Identify whether a system has a single solution, no solution, or infinitely many solutions.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Order of operations (PEMDAS/BODMAS).',
      'Distributive property: $a(b + c) = ab + ac$.',
      'Working with negative numbers and fractions.',
    ],
    reassurance:
      'Algebra is not an abstract puzzle; it is a set of completely reversible balance rules. Whatever operation you apply to one side of the equals sign, you apply identically to the other.',
  },

  sections: [
    {
      id: 'sec-linear-single',
      title: 'Single-Variable Equations: The Principle of Invariant Balance',
      lead:
        'An equation is a balanced scale. Any operation that preserves equality on both sides is mathematically valid.',
      paragraphs: [
        'A linear equation in one variable contains an unknown quantity raised only to the first power ($x^1$, never $x^2$ or $\\sqrt{x}$). The canonical standard form is $ax + b = c$, where $a, b, c$ are known constants and $a \\ne 0$.',
        'To solve for $x$, you reverse the operations applied to it in opposite order of standard evaluation: First eliminate additive constants across both sides, then eliminate multiplicative coefficients by division or reciprocal multiplication.',
        'Consider $3x - 7 = 14$. To isolate $3x$, add $7$ to both sides: $3x = 21$. To isolate $x$, divide both sides by $3$: $x = 7$. To verify, substitute $x = 7$ back into the original statement: $3(7) - 7 = 21 - 7 = 14$. An algebraic solution is always self-verifying.',
      ],
      keyTerms: [
        {
          term: 'Linear Equation',
          definition:
            'An algebraic equation in which each term has an exponent of 1 and the graph of the relationship forms a straight line.',
        },
        {
          term: 'Additive / Multiplicative Inverse',
          definition:
            'Operations that undo each other: addition is inverted by subtraction; multiplication is inverted by division.',
        },
      ],
    },
    {
      id: 'sec-simultaneous-systems',
      title: 'Simultaneous Equations: Two Unknowns, Two Constraints',
      lead:
        'When a problem contains two independent unknown quantities, a single equation cannot determine a unique solution. You require a system of two independent equations.',
      paragraphs: [
        'Consider two unknowns $x$ and $y$. A system of two linear equations has the form: \n1) $a_1 x + b_1 y = c_1$ \n2) $a_2 x + b_2 y = c_2$.',
        'There are two fundamental algebraic techniques to solve such systems:',
        '1. **The Substitution Method**: Solve one equation for one variable in terms of the other (e.g., $y = \\frac{c_1 - a_1 x}{b_1}$), and substitute that expression into the second equation. This reduces the problem to a single-variable equation.',
        '2. **The Elimination Method**: Multiply one or both equations by non-zero constants so that the coefficients of one variable become equal in magnitude but opposite in sign. Adding the two equations together eliminates that variable immediately.',
      ],
      callout: {
        type: 'tip',
        title: 'Choosing Between Substitution and Elimination',
        content:
          'Use Substitution when one variable already has a coefficient of 1 or -1 (e.g., $x + 2y = 8 \\implies x = 8 - 2y$). Use Elimination when both equations have integer coefficients that easily align to a common multiple (e.g., $3x + 4y = 10$ and $2x - 4y = 5$).',
      },
    },
    {
      id: 'sec-system-classifications',
      title: 'Geometric Reality: Unique, None, or Infinite Solutions',
      lead:
        'Every linear equation in two variables represents a straight line on a Cartesian plane. The solution to a simultaneous system is the set of points where the lines meet.',
      paragraphs: [
        'Because two straight lines on a plane can interact in only three possible ways, any linear system has exactly one of three outcome types:',
        '1. **Consistent and Independent (Unique Solution)**: The two lines have different slopes ($m_1 \\ne m_2$) and intersect at exactly one coordinate point $(x, y)$. This represents a healthy, solvable engineering specification.',
        '2. **Inconsistent (No Solution)**: The two lines are parallel with identical slopes but different y-intercepts ($m_1 = m_2, b_1 \\ne b_2$). Algebraically, this produces an impossible statement such as $0 = 12$. In systems engineering, this signifies conflicting, impossible requirements (e.g., "Run within 2 GB RAM" and "Pre-load 4 GB cache").',
        '3. **Consistent and Dependent (Infinitely Many Solutions)**: The two equations describe the exact same line ($m_1 = m_2, b_1 = b_2$), one being a constant multiple of the other (e.g., $x + y = 5$ and $2x + 2y = 10$). Algebraically, this reduces to an identity $0 = 0$. This indicates under-specified system constraints.',
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm010-l01',
    title: 'Solving Cloud Infrastructure Budget Constraints via Elimination',
    context:
      'A DevOps team provisions two types of cloud servers: Standard Nodes ($x$) and Memory-Optimized Nodes ($y$). Over two billing cycles, the resource logs record:\n- Cycle 1: 3 Standard Nodes and 2 Memory Nodes cost $220/month.\n- Cycle 2: 5 Standard Nodes and 4 Memory Nodes cost $380/month.',
    scenario:
      'Determine the individual monthly cost of a Standard Node ($x$) and a Memory-Optimized Node ($y$).',
    steps: [
      {
        stepNumber: 1,
        title: 'Formulate the algebraic equations',
        action: 'Translate resource quantities and total costs into standard linear form.',
        explanation:
          'Equation (1): $3x + 2y = 220$\nEquation (2): $5x + 4y = 380$.',
        codeOrStructure: 'Eq 1: 3x + 2y = 220\nEq 2: 5x + 4y = 380',
        expectedOutcome: 'System established with two variables and two constraints.',
      },
      {
        stepNumber: 2,
        title: 'Align coefficients for elimination',
        action: 'Multiply Equation (1) by -2 so that the coefficient of y becomes -4.',
        explanation:
          '$-2 \\times (3x + 2y = 220) \\implies -6x - 4y = -440$.',
        codeOrStructure: '(-2) * [3x + 2y = 220] => -6x - 4y = -440',
        expectedOutcome: 'Equation (1) modified to have coefficient -4 on variable y.',
      },
      {
        stepNumber: 3,
        title: 'Add the two equations to eliminate y',
        action: 'Combine the modified Equation (1) with Equation (2).',
        explanation:
          '$(-6x + 5x) + (-4y + 4y) = (-440 + 380) \\implies -1x + 0y = -60 \\implies x = 60$.',
        codeOrStructure: '(-6x + 5x) = -440 + 380 => -x = -60 => x = $60',
        expectedOutcome: 'Standard Node cost x = $60 / month.',
      },
      {
        stepNumber: 4,
        title: 'Substitute x = 60 back to solve for y',
        action: 'Substitute x = 60 into Equation (1).',
        explanation:
          '$3(60) + 2y = 220 \\implies 180 + 2y = 220 \\implies 2y = 40 \\implies y = 20$.',
        codeOrStructure: '3(60) + 2y = 220 => 180 + 2y = 220 => 2y = 40 => y = $20',
        expectedOutcome: 'Memory-Optimized Node cost y = $20 / month.',
      },
      {
        stepNumber: 5,
        title: 'Verify against Equation (2)',
        action: 'Substitute x = 60 and y = 20 into the second equation.',
        explanation:
          '$5(60) + 4(20) = 300 + 80 = 380$. $380 = 380$, perfectly consistent.',
        codeOrStructure: '5(60) + 4(20) = 300 + 80 = 380 (Verified)',
        expectedOutcome: 'Solution confirmed: Standard Node = $60, Memory Node = $20.',
      },
    ],
    takeaway:
      'The elimination method systematically reduces multi-variable complexity to single-variable certainty. Always verify your solution in the equation you did not use to solve for the second variable.',
  },

  misconceptions: [
    {
      id: 'misc-cm010-l01-1',
      misconception: 'You can multiply one side of an equation by a number as long as you divide it later.',
      reality:
        'Every operation must be applied simultaneously to both sides of the equals sign. Forgetting to multiply the constant term on the right-hand side is the #1 student error in elimination.',
      whyItMatters:
        'Multiplying $3x + 2y = 220$ by 2 as $6x + 4y = 220$ changes the mathematical relationship and produces complete garbage.',
    },
    {
      id: 'misc-cm010-l01-2',
      misconception: 'If variables cancel out completely to give 0 = 0, the equation has no solution.',
      reality:
        '0 = 0 is an identity that is true for all values, signifying infinitely many solutions (dependent lines). "No solution" only occurs when variables cancel out to produce an impossible contradiction, such as 0 = 5.',
      whyItMatters:
        'Correctly diagnosing whether a software constraint system is under-constrained (infinitely many valid configs) or over-constrained (impossible deadlock) is essential in algorithms.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm010-l01',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Solving Simultaneous Systems',
    prompt:
      'Solve the following system of linear equations for x and y:\n(1) 2x + y = 11\n(2) 3x - 2y = 6\nWhat is the value of x?',
    options: [
      {
        id: 'opt-a',
        text: 'x = 4',
        isCorrect: true,
        explanation:
          'Correct! Multiply equation (1) by 2: 4x + 2y = 22. Add to equation (2): (4x + 3x) + (2y - 2y) = 22 + 6 => 7x = 28 => x = 4. Substituting back: 2(4) + y = 11 => y = 3.',
      },
      {
        id: 'opt-b',
        text: 'x = 2',
        isCorrect: false,
        explanation:
          'Incorrect. If x = 2, from (1) y = 7, but then (2) becomes 3(2) - 2(7) = 6 - 14 = -8 != 6.',
      },
      {
        id: 'opt-c',
        text: 'x = 5',
        isCorrect: false,
        explanation:
          'Incorrect. If x = 5, from (1) y = 1, but then (2) becomes 3(5) - 2(1) = 15 - 2 = 13 != 6.',
      },
      {
        id: 'opt-d',
        text: 'x = 3',
        isCorrect: false,
        explanation:
          'Incorrect. 3 is the value of y, not x.',
      },
    ],
    hint: 'Multiply the first equation by 2 so the coefficients of y become +2 and -2, then add the equations together.',
    evidenceNote:
      'Verifies the learner accurately carries out the elimination method on a 2x2 linear system.',
    version: '1.0.0',
    answerKeyRevision: 'cm010-l01-chk-v1',
  },

  independentPractice: {
    id: 'prac-cm010-l01',
    title: 'Independent Practice: Compute Cluster Job Execution Balancing',
    scenario:
      'A batch job processor executes two types of tasks: High-Priority Tasks ($h$) and Background Tasks ($b$).\n- Day 1: 4 High-Priority and 3 Background tasks consumed 38 compute-hours.\n- Day 2: 2 High-Priority and 5 Background tasks consumed 40 compute-hours.',
    prompt:
      'Solve for the compute-hours required by a single High-Priority task ($h$) and a single Background task ($b$).',
    options: [
      {
        id: 'opt-prac-a',
        text: 'h = 5 hours, b = 6 hours',
        isCorrect: true,
        explanation:
          'Correct! (1) 4h + 3b = 38, (2) 2h + 5b = 40. Multiply (2) by -2: -4h - 10b = -80. Add to (1): -7b = -42 => b = 6. Substitute into (1): 4h + 3(6) = 38 => 4h + 18 = 38 => 4h = 20 => h = 5.',
      },
      {
        id: 'opt-prac-b',
        text: 'h = 6 hours, b = 5 hours',
        isCorrect: false,
        explanation:
          'Incorrect. Swapped values: 4(6) + 3(5) = 24 + 15 = 39 != 38.',
      },
      {
        id: 'opt-prac-c',
        text: 'h = 4 hours, b = 7 hours',
        isCorrect: false,
        explanation:
          'Incorrect. 4(4) + 3(7) = 16 + 21 = 37 != 38.',
      },
      {
        id: 'opt-prac-d',
        text: 'h = 8 hours, b = 2 hours',
        isCorrect: false,
        explanation:
          'Incorrect. 4(8) + 3(2) = 32 + 6 = 38, but in Day 2: 2(8) + 5(2) = 16 + 10 = 26 != 40.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Sets up the correct system of linear equations: 4h + 3b = 38 and 2h + 5b = 40.',
        'Applies either substitution or elimination with correct sign multiplication across all terms.',
        'Finds b = 6 hours and h = 5 hours without arithmetic calculation errors.',
        'Validates that the solution satisfies both Day 1 and Day 2 equations.',
      ],
      evidenceMethod: 'algebraic_step_audit',
      targetDepth: 'Applied simultaneous linear system modeling and elimination',
    },
    evidenceNote:
      'Assesses independent formulation and algebraic solution of two-variable simultaneous equations.',
    version: '1.0.0',
    rubricRevision: 'cm010-l01-prac-v1',
  },

  recap: {
    summaryPoints: [
      'Solving single-variable equations requires applying inverse operations equally to both sides to isolate the target variable.',
      'Systems of two linear equations can be solved deterministically using Substitution or Elimination.',
      'A system of equations has a unique solution when lines intersect, no solution when lines are parallel, and infinite solutions when lines coincide.',
      'Always substitute your solved values back into the original equations to verify correctness.',
    ],
    deliberatePracticePrompt:
      'Write down two random equations with x and y (e.g., 2x + 3y = 12 and x - y = 1). Solve them using substitution, then re-solve them using elimination, and confirm you arrive at the identical solution point.',
    nextSuggestedOutcome: {
      id: 'CM-017-L02',
      title: 'Trace selection, iteration and function calls in a chosen language',
      status: 'published',
    },
  },
}
