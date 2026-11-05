import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM010_L02: LessonDefinition = {
  metadata: {
    id: 'CM-010-L02',
    moduleId: 'CM-010',
    moduleTitle: 'Algebra and functions',
    competencyId: 'MATH-02',
    competencyTitle: 'Interpret inequalities and their solution ranges',
    title: 'Linear Inequalities and Solution Ranges in Computational Contexts',
    family: 'Mathematics',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-010-L01',
        title: 'Solve single-variable and simultaneous equations',
        status: 'satisfied',
        detail: 'Linear equation balance and variable isolation.',
      },
    ],
    learningObjectives: [
      'Solve single-variable linear inequalities by applying balance operations and reversing inequality direction when multiplying or dividing by negative values.',
      'Represent continuous solution ranges using standard inequality notation, interval notation, and number line geometry.',
      'Translate compound inequalities (conjunction "AND" vs. disjunction "OR") into algorithmic bounding checks.',
      'Identify boundary edge-case bugs (strict < versus non-strict <=) in search ranges, memory allocations, and validation gates.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm010l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-010-L02',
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
        title: 'OpenStax: College Algebra 2e (Chapter 2: Linear Inequalities and Absolute Value Inequalities)',
        url: 'https://openstax.org/details/books/college-algebra-2e',
        note: 'Peer-reviewed exposition of algebraic inequality transformations and interval notation.',
      },
    ],
  },

  epigraph: {
    quote: 'The boundary is where the action is. In mathematics and programming alike, errors live right at the threshold of the inequality.',
    citation: 'Algorithmic Wisdom',
  },

  why: {
    context:
      'Unlike equations that yield a single distinct number, real-world engineering constraints yield ranges: latency must be less than 200 ms, available RAM must be greater than or equal to 512 MB, and user age must be between 18 and 65. Solving inequalities is the mathematical basis for guard clauses, rate limiting, and binary search termination conditions.',
    importance:
      'Failing to reverse inequality signs during negative division or confusing strict `<` with inclusive `<=` is the root cause of off-by-one security vulnerabilities and buffer overflows.',
    successCriteria: [
      'Isolate variables across inequalities without sign reversal mistakes.',
      'Convert between algebraic inequalities ($a \\le x < b$) and interval notation ($[a, b)$).',
      'Accurately model compound boundary conditions in programming logic.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Solving linear equations using additive and multiplicative inverses.',
      'Number line directionality: values to the right are greater; values to the left are lesser.',
    ],
    reassurance:
      'Inequalities follow the exact same balance laws as equations, with exactly one crucial distinction: when multiplying or dividing both sides by a negative quantity, the direction of the inequality flips.',
  },

  sections: [
    {
      id: 'sec-inequality-principles',
      title: 'The Invariant of Inequality and The Negative Multiplication Rule',
      lead:
        'An inequality expresses an ordering relation between expressions. Preserving that ordering requires understanding why negative transformations invert orientation.',
      paragraphs: [
        'The four standard inequality symbols are strictly less than ($<$), less than or equal to ($\\le$), strictly greater than ($>$), and greater than or equal to ($\\ge$). Adding or subtracting any real number to both sides preserves the inequality orientation unchanged: if $x < 10$, then $x - 3 < 7$.',
        'Multiplying or dividing by a positive number also preserves orientation. However, multiplying or dividing by a negative number inverts the orientation: if $2 < 5$, multiplying by $-1$ gives $-2$ and $-5$. Because $-2$ is to the right of $-5$ on the number line, $-2 > -5$. The symbol must flip.',
        'Consider $-3x + 4 \\le 19$. Subtracting $4$ from both sides gives $-3x \\le 15$. Dividing both sides by $-3$ requires flipping $\\le$ to $\\ge$, yielding $x \\ge -5$. In interval notation, this continuous range is expressed as $[-5, \\infty)$.',
      ],
      keyTerms: [
        {
          term: 'Interval Notation',
          definition: 'A concise mathematical representation of continuous subsets of real numbers: parentheses indicate open/exclusive endpoints, brackets indicate closed/inclusive endpoints.',
        },
        {
          term: 'Inequality Inversion',
          definition: 'The fundamental mathematical requirement that multiplying or dividing both sides of an inequality by a negative number reverses the direction of the inequality.',
        },
      ],
      callout: {
        type: 'warning',
        title: 'The Negative Division Trap',
        content:
          'Never flip the inequality just because an expression contains negative terms! You ONLY invert the sign when you actively divide or multiply both sides by a negative number.',
      },
    },
    {
      id: 'sec-compound-intervals',
      title: 'Compound Inequalities: Conjunction (AND) versus Disjunction (OR)',
      lead:
        'Complex constraints combine multiple conditions into intersections or unions.',
      paragraphs: [
        'A conjunction ("AND") requires both conditions to hold simultaneously, representing the set intersection. For example, $x \\ge 10$ AND $x < 25$ is written compactly as $10 \\le x < 25$, corresponding to the interval $[10, 25)$. This models bounded buffer sizes or valid rating ranges.',
        'A disjunction ("OR") requires at least one condition to hold, representing the set union. For example, $x < 0$ OR $x > 100$ models an error flag for out-of-range sensor readings, written as $(-\\infty, 0) \\cup (100, \\infty)$.',
      ],
      mathExpressions: [
        {
          id: 'math-interval-comp',
          expression: '10 \\le x < 25 \\iff x \\in [10, 25)',
          ariaLabel: 'Ten is less than or equal to x which is strictly less than twenty-five',
          explanation: 'Includes the lower boundary ten, but strictly excludes the upper boundary twenty-five.',
        },
      ],
    },
  ],

  technicalNotes: [
    {
        id: 'tn-floating-point-inequality',
        number: '1.1',
      title: 'Floating-Point Inequality Boundaries in Code',
      content:
        'When evaluating inequalities in software (e.g. `x <= 0.3`), remember that binary floating-point representation can produce tiny rounding errors (`0.1 + 0.2 === 0.30000000000000004`). In boundary-critical systems, incorporate an explicit epsilon or work with integer units.',    },
  ],

  diagram: {
    id: 'diag-inequality-line',
    title: 'Continuous Solution Interval on the Number Line',
    caption: 'Closed circle indicates inclusive boundary [; open circle indicates exclusive boundary ).',
    type: 'ascii-flow',
    asciiArt: `
         [-5]=========================> (+oo)
<---|---|---|---|---|---|---|---|---|---|--->
   -6  -5  -4  -3  -2  -1   0   1   2   3
`,
  },

  workedExample: {
    id: 'wex-cm010-l02',
    title: 'Worked Example: Solving a Negative Coefficient Linear Inequality',
    context: 'Server resource capacity constraint verification.',
    scenario:
      'A server thread pool has base overhead of 80 MB and each active connection consumes 15 MB. The total memory consumed must not exceed a 500 MB budget: 15c + 80 <= 500. Calculate the maximum integer connections c supported.',
    steps: [
      {
        stepNumber: 1,
        title: 'Isolate variable term',
        action: 'Subtract base overhead of 80 from both sides.',
        explanation: '15c <= 500 - 80 => 15c <= 420.',
        codeOrStructure: '15c <= 420',
        expectedOutcome: 'Variable term isolated on the left.',
      },
      {
        stepNumber: 2,
        title: 'Divide by positive coefficient',
        action: 'Divide both sides by 15 without flipping the inequality.',
        explanation: '420 / 15 = 28. Since 15 is positive, orientation remains <=.',
        codeOrStructure: 'c <= 28',
        expectedOutcome: 'c <= 28 connections.',
      },
      {
        stepNumber: 3,
        title: 'Apply domain constraint',
        action: 'Incorporate natural lower bound: connections cannot be negative.',
        explanation: 'c >= 0, so 0 <= c <= 28, representing integer range [0, 28].',
        codeOrStructure: 'c in [0, 28], c in Z',
        expectedOutcome: 'Maximum supported connections is exactly 28.',
      },
    ],
    takeaway:
      'Linear inequalities model hard bounds. Real-world systems always combine algebraic solutions with domain constraints like non-negativity.',
  },

  misconceptions: [
    {
      id: 'misc-cm010-l02-1',
      misconception: 'Whenever you see a minus sign anywhere in the equation, you must flip the inequality.',
      reality:
        'You only flip the inequality when you actively multiply or divide both sides by a negative number. Subtracting numbers or having a negative constant does not invert the inequality.',
      whyItMatters:
        'Flipping the inequality incorrectly reverses the entire valid solution range, admitting invalid inputs and rejecting valid ones.',
    },
    {
      id: 'misc-cm010-l02-2',
      misconception: 'Strict (<) and non-strict (<=) boundaries behave identically for large datasets.',
      reality:
        'In discrete software systems, the boundary value itself is often the critical threshold test. Confusing < with <= creates off-by-one fencepost errors.',
      whyItMatters:
        'Boundary tests are the primary target of software unit tests and QA audits.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm010-l02',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Solving with Negative Division',
    prompt: 'Solve the inequality for x: -4x + 12 < 36. Which range is correct?',
    options: [
      {
        id: 'opt-1',
        text: 'x > -6',
        isCorrect: true,
        explanation: 'Subtracting 12 gives -4x < 24. Dividing by -4 inverts the inequality to x > -6.',
      },
      {
        id: 'opt-2',
        text: 'x < -6',
        isCorrect: false,
        explanation: 'Dividing both sides by negative 4 requires inverting the strictly-less symbol to strictly-greater.',
      },
      {
        id: 'opt-3',
        text: 'x > 6',
        isCorrect: false,
        explanation: '24 divided by -4 is -6, not +6.',
      },
      {
        id: 'opt-4',
        text: 'x < 6',
        isCorrect: false,
        explanation: 'Both the sign of the constant and the inequality orientation were handled incorrectly.',
      },
    ],
    hint: 'First subtract 12 from 36. Then divide by -4, remembering to flip the inequality sign!',
    evidenceNote: 'Demonstrates mastery of negative coefficient division and orientation inversion.',
  },

  independentPractice: {
    id: 'prac-cm010-l02',
    title: 'Independent Practice: API Rate Limit Threshold Analysis',
    scenario:
      'An API gateway rejects client traffic if incoming request rate r satisfies: -5r + 150 <= 25. Determine the threshold rate r at which rejections begin.',
    prompt: 'Solve for r: -5r + 150 <= 25. At what request rate does the gateway reject traffic?',
    options: [
      {
        id: 'opt-p1',
        text: 'When r >= 25 requests per second',
        isCorrect: true,
        explanation: '-5r <= 25 - 150 => -5r <= -125. Dividing by -5 gives r >= 25.',
      },
      {
        id: 'opt-p2',
        text: 'When r <= 25 requests per second',
        isCorrect: false,
        explanation: 'Dividing by -5 inverts <= to >=.',
      },
      {
        id: 'opt-p3',
        text: 'When r >= 35 requests per second',
        isCorrect: false,
        explanation: '125 divided by 5 is 25, not 35.',
      },
      {
        id: 'opt-p4',
        text: 'When r <= -25 requests per second',
        isCorrect: false,
        explanation: 'Negative divided by negative produces a positive rate.',
      },
    ],
    rubric: {
      targetDepth: 'Application and Synthesis',
      observableCriteria: [
        'Subtracts 150 across inequality: -5r <= -125',
        'Divides by -5 and flips inequality direction: r >= 25',
        'Interprets solution as minimum rejection threshold',
      ],
      evidenceMethod: 'rate_limit_inequality_resolution',
    },
    evidenceNote: 'Candidate independently applies negative divisor inversion to API constraint threshold.',
  },

  recap: {
    summaryPoints: [
      'Inequalities define continuous ranges rather than single isolated points.',
      'Multiplying or dividing both sides by a negative number strictly reverses the inequality symbol.',
      'Compound conditions combine constraints using conjunctions (AND / interval intersection) or disjunctions (OR / interval union).',
    ],
    deliberatePracticePrompt:
      'Write down -2x + 10 >= 30, solve it, and sketch the interval on a number line. Check a test point like x = -15 to verify.',
    nextSuggestedOutcome: {
      id: 'CM-010-L03',
      title: 'Relate a function table to a graph',
      status: 'Published Lesson',
    },
  },
}
