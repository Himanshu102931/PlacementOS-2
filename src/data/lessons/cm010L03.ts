import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM010_L03: LessonDefinition = {
  metadata: {
    id: 'CM-010-L03',
    moduleId: 'CM-010',
    moduleTitle: 'Algebra and functions',
    competencyId: 'MATH-02',
    competencyTitle: 'Relate a function table to a graph',
    title: 'Relating Function Tables, Coordinate Geometry, and Graphs',
    family: 'Mathematics',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-010-L01',
        title: 'Solve single-variable and simultaneous equations',
        status: 'satisfied',
        detail: 'Algebraic variable manipulation.',
      },
    ],
    learningObjectives: [
      'Map input-output pairs from a function table (x, f(x)) onto Cartesian coordinate points (x, y).',
      'Compute the constant rate of change (slope m = delta y / delta x) from discrete table differences.',
      'Differentiate linear relationships (constant rate of change) from non-linear relationships (variable rate of change) using tabular finite differences.',
      'Interpret intercepts and asymptotic trends in computational performance curves (e.g. execution time vs input size n).',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm010l03-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-010-L03',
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
        title: 'OpenStax: College Algebra 2e (Chapter 3: Functions and Linear Functions)',
        url: 'https://openstax.org/details/books/college-algebra-2e',
        note: 'Comprehensive coverage of function representations, tabular evaluation, and Cartesian graphing.',
      },
    ],
  },

  epigraph: {
    quote: 'A table gives you the facts; a graph gives you the meaning. Together, they reveal the law of the function.',
    citation: 'Mathematical Pedagogy',
  },

  why: {
    context:
      'In computer science, benchmarks and telemetry begin as discrete data logs: input size $n$ in one column, elapsed time or memory in another. To understand whether a system will scale, software engineers convert these tabular logs into graphs to diagnose whether performance is linear ($O(n)$), quadratic ($O(n^2)$), or logarithmic ($O(\\log n)$).',
    importance:
      'Bridging discrete function tables with continuous graphical intuition allows engineers to spot regressions, detect resource leaks, and predict system capacity under heavy load.',
    successCriteria: [
      'Calculate the slope $m$ between consecutive rows in a function table.',
      'Identify whether a table represents a linear function based on constant first differences.',
      'Accurately plot and interpret $(x, y)$ coordinate pairs on Cartesian axes.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic Cartesian coordinate grid (x-axis horizontal, y-axis vertical).',
      'Function notation: $f(x)$ represents the output value corresponding to input $x$.',
    ],
    reassurance:
      'A function table and a graph are simply two different languages for the exact same underlying mathematical relationship.',
  },

  sections: [
    {
      id: 'sec-table-to-points',
      title: 'From Tabular Rows to Geometric Points',
      lead:
        'A function $y = f(x)$ maps each domain element $x$ to exactly one range element $y$. Every row in a table defines an ordered pair.',
      paragraphs: [
        'Consider the function $f(x) = 2x + 1$. When $x = 0$, $f(0) = 1$, giving the point $(0, 1)$. When $x = 2$, $f(2) = 5$, giving $(2, 5)$. When $x = 4$, $f(4) = 9$, giving $(4, 9)$. Each evaluated row produces a unique geometric location in the Cartesian plane.',
        'The y-intercept is the point where the graph crosses the vertical y-axis, which always corresponds to $x = 0$. In $f(x) = 2x + 1$, the y-intercept is $(0, 1)$.',
      ],
      tables: [
        {
          id: 'table-linear-eval',
          caption: 'Discrete Function Evaluation Table for f(x) = 2x + 1',
          headers: ['Input (x)', 'Calculation 2x + 1', 'Output (y)', 'Coordinate Pair (x, y)'],
          rows: [
            ['-1', '2(-1) + 1 = -1', '-1', '(-1, -1)'],
            ['0', '2(0) + 1 = 1', '1', '(0, 1)'],
            ['1', '2(1) + 1 = 3', '3', '(1, 3)'],
            ['2', '2(2) + 1 = 5', '5', '(2, 5)'],
            ['3', '2(3) + 1 = 7', '7', '(3, 7)'],
          ],
        },
      ],
      keyTerms: [
        {
          term: 'Ordered Pair',
          definition: 'A pair of mathematical objects (x, y) where the order indicates horizontal position x and vertical position y.',
        },
        {
          term: 'Rate of Change (Slope)',
          definition: 'The ratio of vertical change delta y to horizontal change delta x between any two distinct points on the graph.',
        },
      ],
    },
    {
      id: 'sec-finite-differences',
      title: 'Diagnosing Linearity Through First Differences',
      lead:
        'When inputs increase by a constant step, the rate of change reveals whether the function is a straight line.',
      paragraphs: [
        'If inputs $x$ increase by equal steps $\\Delta x$, a linear function exhibits constant output differences $\\Delta y$. In the table above, as $x$ increases by $+1$, $y$ consistently increases by $+2$. The slope $m = \\Delta y / \\Delta x = 2 / 1 = 2$.',
        'If $\\Delta y$ is NOT constant, the graph curves. For example, for $g(x) = x^2$, successive outputs for $x = 0, 1, 2, 3$ are $0, 1, 4, 9$. The differences are $+1, +3, +5$. Because the rate of change is accelerating, the graph is a parabola (non-linear).',
      ],
    },
  ],

  technicalNotes: [
    {
        id: 'tn-benchmark-extrapolation',
        number: '1.1',
      title: 'Beware of Extrapolating Linearity in Telemetry',
      content:
        'Small test datasets often appear linear over a narrow range. Never assume performance will remain linear at scale without inspecting higher-order differences and cache eviction cliffs.',    },
  ],

  diagram: {
    id: 'diag-cartesian-plot',
    title: 'Plotting Table Points on Cartesian Coordinate Axes',
    caption: 'Connecting discrete points (x, y) reveals the continuous linear function trajectory.',
    type: 'ascii-flow',
    asciiArt: `
     y ^
     7 |                 * (3, 7)
     5 |             * (2, 5)
     3 |         * (1, 3)
     1 |     * (0, 1) [y-intercept]
  ---0-+---+---+---+---> x
    -1 | * (-1, -1)
       |
`,
  },

  workedExample: {
    id: 'wex-cm010-l03',
    title: 'Worked Example: Determining Function Rule and Slope from a Data Table',
    context: 'Network latency benchmarking analysis.',
    scenario:
      'A network throughput test records ping time y (milliseconds) against packet payload size x (kilobytes): (1 KB, 14 ms), (2 KB, 18 ms), (4 KB, 26 ms). Determine if the relationship is linear and find the base latency overhead.',
    steps: [
      {
        stepNumber: 1,
        title: 'Calculate slope between points 1 and 2',
        action: 'Compute m = (y2 - y1) / (x2 - x1).',
        explanation: 'm1 = (18 - 14) / (2 - 1) = 4 / 1 = 4 ms per KB.',
        codeOrStructure: 'm = 4 ms/KB',
        expectedOutcome: 'Slope between first two points is 4.',
      },
      {
        stepNumber: 2,
        title: 'Verify slope consistency with point 3',
        action: 'Compute m between (2, 18) and (4, 26).',
        explanation: 'm2 = (26 - 18) / (4 - 2) = 8 / 2 = 4 ms per KB. Since m1 = m2 = 4, the relationship is strictly linear.',
        codeOrStructure: 'm1 == m2 == 4',
        expectedOutcome: 'Linearity confirmed with constant slope 4.',
      },
      {
        stepNumber: 3,
        title: 'Find base latency overhead (y-intercept)',
        action: 'Substitute slope into y = mx + b using point (1, 14).',
        explanation: '14 = 4(1) + b => b = 10 ms. Function is y = 4x + 10.',
        codeOrStructure: 'y = 4x + 10; base_latency = 10 ms',
        expectedOutcome: 'Base connection overhead is 10 ms.',
      },
    ],
    takeaway:
      'Linear tables maintain an invariant ratio delta y / delta x across all rows. The zero-input intercept represents fixed system overhead.',
  },

  misconceptions: [
    {
      id: 'misc-cm010-l03-1',
      misconception: 'If consecutive y-values increase, the function must be linear.',
      reality:
        'Linearity requires the rate of increase (delta y / delta x) to be constant. An increasing sequence like 2, 4, 8, 16 is exponential, not linear.',
      whyItMatters:
        'Confusing exponential growth with linear growth leads to catastrophic system under-provisioning.',
    },
    {
      id: 'misc-cm010-l03-2',
      misconception: 'The slope is simply the first y-value divided by the first x-value.',
      reality:
        'Slope is the DIFFERENCE in y divided by the DIFFERENCE in x: (y2 - y1) / (x2 - x1). It represents change between points, not a single ratio.',
      whyItMatters:
        'Dividing y/x ignores non-zero y-intercepts (base overhead).',
    },
  ],

  guidedCheck: {
    id: 'chk-cm010-l03',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Identifying Slope from Table Differences',
    prompt:
      'Given the table points (2, 11), (5, 20), and (8, 29), what is the slope (rate of change) of the linear function?',
    options: [
      {
        id: 'opt-1',
        text: '3',
        isCorrect: true,
        explanation: 'Slope = (20 - 11) / (5 - 2) = 9 / 3 = 3. Checking next interval: (29 - 20) / (8 - 5) = 9 / 3 = 3.',
      },
      {
        id: 'opt-2',
        text: '9',
        isCorrect: false,
        explanation: '9 is delta y, but it must be divided by delta x (which is 5 - 2 = 3).',
      },
      {
        id: 'opt-3',
        text: '5.5',
        isCorrect: false,
        explanation: '11 / 2 is 5.5, but slope is delta y / delta x, not y1 / x1.',
      },
      {
        id: 'opt-4',
        text: '1',
        isCorrect: false,
        explanation: 'Outputs increase by 9 for every 3 input steps; rate of change is 3.',
      },
    ],
    hint: 'Subtract y-values (20 - 11) and divide by the difference in x-values (5 - 2).',
    evidenceNote: 'Demonstrates calculation of slope from discrete tabular differences.',
  },

  independentPractice: {
    id: 'prac-cm010-l03',
    title: 'Independent Practice: Diagnosing Quadratic vs Linear Runtime Tables',
    scenario:
      'A software benchmark measures execution step counts for input size n: (n=10, steps=100), (n=20, steps=400), (n=30, steps=900). Determine the function type and step count for n=40.',
    prompt:
      'What type of growth does this benchmark table exhibit, and what is the expected step count at n=40?',
    options: [
      {
        id: 'opt-p1',
        text: 'Non-linear quadratic growth (steps = n^2); expected 1600 steps at n=40',
        isCorrect: true,
        explanation: 'Differences are 400 - 100 = 300, then 900 - 400 = 500. Differences are not constant, indicating non-linearity. 10^2 = 100, 20^2 = 400, 30^2 = 900, so at n=40 steps = 40^2 = 1600.',
      },
      {
        id: 'opt-p2',
        text: 'Linear growth; expected 1400 steps at n=40',
        isCorrect: false,
        explanation: 'First differences increase from 300 to 500, so the growth is quadratic, not linear.',
      },
      {
        id: 'opt-p3',
        text: 'Exponential growth; expected 2700 steps at n=40',
        isCorrect: false,
        explanation: 'The pattern matches n^2 (polynomial), not 2^n (exponential).',
      },
      {
        id: 'opt-p4',
        text: 'Constant growth; expected 1000 steps at n=40',
        isCorrect: false,
        explanation: 'Steps accelerate rapidly with input size.',
      },
    ],
    rubric: {
      targetDepth: 'Analytical Classification',
      observableCriteria: [
        'Computes first differences: 300 and 500',
        'Recognizes non-constant rate of change',
        'Identifies exact quadratic formula steps = n^2',
        'Evaluates step prediction at n=40 as 1600',
      ],
      evidenceMethod: 'tabular_growth_classification',
    },
    evidenceNote: 'Candidate diagnoses non-linear quadratic function from tabular benchmarks and extrapolates accurately.',
  },

  recap: {
    summaryPoints: [
      'Each row in a function table represents a single coordinate pair (x, y) on a Cartesian graph.',
      'Linear functions have constant first differences: slope m = delta y / delta x remains invariant.',
      'Non-linear functions (quadratic, exponential) exhibit changing differences, producing curves.',
    ],
    deliberatePracticePrompt:
      'Create a table for f(x) = 3x - 2 for x in [0, 1, 2, 3]. Compute the differences and verify the slope is 3.',
    nextSuggestedOutcome: {
      id: 'CM-010-L04',
      title: 'Apply algebra to a quantitative word problem',
      status: 'Published Lesson',
    },
  },
}
