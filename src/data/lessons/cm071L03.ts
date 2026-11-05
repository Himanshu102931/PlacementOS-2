import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM071_L03: LessonDefinition = {
  metadata: {
    id: 'CM-071-L03',
    moduleId: 'CM-071',
    moduleTitle: 'Applied aptitude and interpretation',
    competencyId: 'APT-02',
    competencyTitle: 'Interpret multi-table charts and data sets',
    title: 'Data Interpretation: Multi-Table Cross-Referencing and Percentage Metrics',
    family: 'Placement',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-070-L01',
        title: 'Core Ratios, Fractions, and Decimal Conversions in Aptitude Testing',
        status: 'satisfied',
        detail: 'Percentage calculations, proportions, and ratio scaling.',
      },
      {
        id: 'CM-071-L01',
        title: 'Time and Work: Work Rates, Combined Labor, and Efficiency in Placement Aptitude',
        status: 'satisfied',
        detail: 'Rate calculations and compound efficiency.',
      },
    ],
    learningObjectives: [
      'Cross-reference data records across multiple interdependent tables without row/column alignment confusion.',
      'Compute percentage change, compound annual growth, and ratio comparisons rapidly.',
      'Apply approximation and numerical bounding techniques to eliminate distractor options under strict time limits.',
      'Identify chart distortion traps, scale mismatches, and unit discrepancies in quantitative data presentations.',
    ],
    status: 'PUBLISHED',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm071l03-v2',
    qaStatus: 'published',
    lastReviewed: '2026-11-04',
    author: 'PlacementOS Curriculum Engine',
    license: 'CC-BY-4.0',
    references: [
      {
        title: 'Data Interpretation and Logical Reasoning for CAT (Nishit K. Sinha) - Multi-Table Data Sets',
        note: 'Methodology for structured table decomposition and ratio pruning.',
      },
      {
        title: 'Placement Assessment Aptitude Benchmarks - Data Interpretation Protocols',
        note: 'Timed speed-test design patterns for campus placement rounds.',
      },
    ],
  },

  epigraph: {
    quote: 'Data is only as honest as your attention to the axis labels, footnotes, and units.',
    citation: 'Analytical Reasoning Handbook',
  },

  why: {
    context:
      'Technical assessment screening rounds frequently include Data Interpretation (DI) test batteries. Candidates are presented with complex corporate or scientific data tables and asked to compute growth metrics, ratios, and productivity comparisons.',
    importance:
      'Engineers frequently analyze metrics dashboards, system telemetry, and latency logs. The ability to read cross-referenced tables quickly while eliminating calculation errors is a vital analytical skill.',
    successCriteria: [
      'Locate intersecting data attributes across two distinct relational tables.',
      'Calculate percentage growth $\\frac{\\text{New} - \\text{Old}}{\\text{Old}} \\times 100\\%$ using rounded mental arithmetic.',
      'Prune incorrect options using order-of-magnitude estimation.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic percentages, fractions, and ratio conversions.',
      'Reading two-dimensional tabular matrices.',
    ],
    reassurance:
      'You do not need to calculate numbers to six decimal places. Data interpretation tests evaluate your ability to approximate and reason structurally.',
  },

  sections: [
    {
      id: 'section-table-structure',
      title: 'Dissecting Multi-Table Information Sets',
      lead: 'Solving multi-table questions requires linking tables through a shared primary key or common categorical dimension.',
      paragraphs: [
        'A single table rarely contains all the variables required to answer modern aptitude questions. Often, Table 1 details gross financial metrics (such as revenue or budget by division), while Table 2 details operational metrics (such as employee count, contractor ratio, or cost per head).',
        'To solve these efficiently:',
        '1. Identify the Connecting Key: Locate the common identifier present in both tables (e.g., Division Name, Fiscal Year, or Geographic Region).',
        '2. Verify Unit Scales: Check whether values are expressed in thousands, millions, percentages, or absolute counts. A mismatch between "revenue in $ millions" and "expenses in $ thousands" is the most common distractor trap.',
        '3. Extract Only Required Cells: Do not analyze the entire table upfront. Read the specific question, identify the required cells, and extract only those numbers.',
      ],
      keyTerms: [
        {
          term: 'Relational Key',
          definition: 'A shared categorical attribute (such as department name or year) used to link distinct tables together.',
        },
        {
          term: 'Scale Footnote',
          definition: 'A header or legend notation indicating whether values are in units of thousands, millions, or percentages.',
        },
      ],
      callout: {
        type: 'warning',
        title: 'The Baseline Denominator Trap',
        content:
          'When computing "percentage increase from 2023 to 2024", the denominator is ALWAYS the 2023 baseline: $\\frac{V_{2024} - V_{2023}}{V_{2023}}$. Using the final value $V_{2024}$ in the denominator is a classic error.',
      },
    },
    {
      id: 'section-core-di-formulas',
      title: 'Essential Quantitative Formulas for Data Interpretation',
      lead: 'Three fundamental calculations govern nearly all data interpretation problems.',
      paragraphs: [
        'Master these three operational formulas:',
        '1. Percentage Change: $\\Delta\\% = \\frac{\\text{Final} - \\text{Initial}}{\\text{Initial}} \\times 100\\%$.',
        '2. Value as a Percentage of Another: "X is what percentage of Y" translates strictly to $\\frac{X}{Y} \\times 100\\%$.',
        '3. Ratio Comparison: Comparing $\\frac{A}{B}$ and $\\frac{C}{D}$. Instead of long division, check cross-products ($A \\times D$ vs $B \\times C$) or compare relative percentage differences.',
      ],
      tables: [
        {
          id: 'table-division-revenue',
          caption: 'Table 1: Division Revenue and Expenditure (in Millions USD, 2024)',
          headers: ['Division', 'Gross Revenue ($M)', 'Operating Cost ($M)', 'R&D Allocation ($M)'],
          rows: [
            ['Cloud Systems', '120.0', '72.0', '18.0'],
            ['Consumer Hardware', '80.0', '64.0', '8.0'],
            ['Enterprise Software', '150.0', '75.0', '30.0'],
            ['Autonomous Robotics', '50.0', '45.0', '15.0'],
          ],
        },
        {
          id: 'table-division-headcount',
          caption: 'Table 2: Division Staffing and Average Salaries (2024)',
          headers: ['Division', 'Full-Time Engineers', 'Product Managers', 'Avg Engineer Salary ($k)'],
          rows: [
            ['Cloud Systems', '300', '30', '160'],
            ['Consumer Hardware', '200', '25', '140'],
            ['Enterprise Software', '375', '45', '150'],
            ['Autonomous Robotics', '125', '15', '170'],
          ],
        },
      ],
    },
    {
      id: 'section-approximation-tactics',
      title: 'Approximation and Mental Bounding Tactics',
      lead: 'Exact division is too slow under timed conditions; engineers use percentage brackets to eliminate incorrect options.',
      paragraphs: [
        'Consider dividing 72.0 by 120.0: $72 / 120 = 0.60 = 60\\%$. That is an exact fraction.',
        'Now consider finding revenue per engineer for Enterprise Software: $150,000,000 / 375$. Since $150 / 375 = (3 \\times 50) / (3 \\times 125) = 2/5 = 0.40$, it yields exactly $400,000 per engineer.',
        'When numbers are irregular (e.g. $73.4 / 118.8$), round to 2 significant digits ($73 / 119 \\approx 72 / 120 = 60\\%$). If the multiple choice options are separated by more than 3% (e.g. 52%, 61%, 74%, 85%), rounded arithmetic will identify the correct answer in under 15 seconds.',
      ],
    },
  ],

  technicalNotes: [
    {
      id: 'tn-di-1',
      number: '1.1',
      title: 'The 10% and 1% Benchmark Technique',
      content:
        'To find 16% of 450: compute 10% (45), half of that for 5% (22.5), and 1% (4.5). Sum them: $45 + 22.5 + 4.5 = 72$. Benchmark additions avoid cumbersome multiplication.',
    },
    {
      id: 'tn-di-2',
      number: '1.2',
      title: 'Net Profit Margin Formula',
      content:
        '$\\text{Net Profit Margin} = \\frac{\\text{Gross Revenue} - \\text{Operating Cost}}{\\text{Gross Revenue}} \\times 100\\%$. Always verify whether taxes and R&D are included in operating costs or listed separately.',
    },
  ],

  workedExample: {
    id: 'worked-example-di-cross',
    title: 'Worked Example: Cross-Table Efficiency Metric Computation',
    context: 'Using Table 1 and Table 2 above to calculate and compare engineering revenue efficiency.',
    scenario:
      'Which division generated the HIGHEST Gross Revenue per Full-Time Engineer in 2024, and what was its value?',
    steps: [
      {
        stepNumber: 1,
        title: 'Extract Revenue and Headcount for Each Division',
        action: 'Map values across Table 1 and Table 2',
        explanation:
          'Cloud Systems: Rev = $120M, Engineers = 300.\nConsumer Hardware: Rev = $80M, Engineers = 200.\nEnterprise Software: Rev = $150M, Engineers = 375.\nAutonomous Robotics: Rev = $50M, Engineers = 125.',
        expectedOutcome: 'Four pairs of (Revenue, Engineers) extracted.',
      },
      {
        stepNumber: 2,
        title: 'Compute Revenue per Engineer for Each Division',
        action: 'Divide Revenue in millions by Engineer count',
        explanation:
          'Cloud Systems: $120M / 300 = $0.40M ($400,000).\nConsumer Hardware: $80M / 200 = $0.40M ($400,000).\nEnterprise Software: $150M / 375 = $0.40M ($400,000).\nAutonomous Robotics: $50M / 125 = $0.40M ($400,000).',
        expectedOutcome: 'All four divisions generate exactly $400,000 per engineer.',
      },
      {
        stepNumber: 3,
        title: 'Evaluate Operating Margin to Break the Tie',
        action: 'Examine Net Margin (Revenue - Cost) / Revenue',
        explanation:
          'Cloud Systems: (120 - 72) / 120 = 48 / 120 = 40% margin.\nEnterprise Software: (150 - 75) / 150 = 75 / 150 = 50% margin.\nEnterprise Software has the highest operating margin at 50%.',
        expectedOutcome: 'Enterprise Software identified as the most profitable division per dollar of revenue.',
      },
    ],
    takeaway:
      'Data interpretation problems frequently design clean integer ratios ($400,000/head) to test whether candidates spot proportions or waste time calculating by hand.',
  },

  misconceptions: [
    {
      id: 'misc-percentage-points-vs-percent',
      misconception: 'An increase from 20% to 25% is a 5% increase.',
      reality:
        'An increase from 20% to 25% is an increase of 5 *percentage points*, but a *25% relative increase* ($\\frac{25 - 20}{20} = \\frac{5}{20} = 25\\%$).',
      whyItMatters:
        'Confusing percentage points with percentage change is one of the most frequent errors in verbal and quantitative placement questions.',
    },
    {
      id: 'misc-absolute-vs-relative',
      misconception: 'The division with the highest dollar growth had the highest percentage growth.',
      reality:
        'A large division growing from $100M to $110M grew by $10M (10%). A small division growing from $10M to $15M grew by only $5M, but achieved a 50% growth rate.',
      whyItMatters:
        'Always verify whether the question asks for absolute difference ($) or relative rate (%).',
    },
  ],

  guidedCheck: {
    id: 'gc-cm071-03',
    type: 'multiple-choice',
    title: 'Multi-Table Data Interpretation Calculation',
    prompt: 'Using the tables in Section 2, what percentage of Cloud Systems Gross Revenue is spent on its Total Engineering Payroll (Full-Time Engineers multiplied by Average Engineer Salary)?',
    options: [
      {
        id: 'opt-1',
        text: '40%',
        isCorrect: true,
        explanation:
          'Correct. 1. Cloud Systems has 300 engineers at an average salary of $160,000 ($0.16M).\n2. Total Engineering Payroll = 300 × 0.16 = $48.0M.\n3. Gross Revenue for Cloud Systems = $120.0M.\n4. Fraction = 48.0 / 120.0 = 4 / 10 = 40.0%.',
      },
      {
        id: 'opt-2',
        text: '32%',
        isCorrect: false,
        explanation: 'Fails to account for 300 engineer headcount.',
      },
      {
        id: 'opt-3',
        text: '48%',
        isCorrect: false,
        explanation: '48 is the dollar payroll in millions ($48M), not the percentage of $120M.',
      },
      {
        id: 'opt-4',
        text: '25%',
        isCorrect: false,
        explanation: 'Incorrect division.',
      },
    ],
    evidenceNote: 'Candidate links headcount from Table 2 with average salary and divides by revenue from Table 1 accurately.',
  },

  independentPractice: {
    id: 'ip-cm071-03',
    title: 'Independent Practice: Cross-Table Operating Ratio Audit',
    scenario:
      'Referencing Table 1 and Table 2:\nAutonomous Robotics has Gross Revenue of $50M and Operating Costs of $45M. If its R&D allocation of $15M is funded entirely out of Operating Costs, what percentage of its non-R&D operating expenses is spent on its 15 Product Managers assuming each Product Manager earns $100,000 ($0.1M)?',
    prompt: 'Calculate the Product Manager compensation as a percentage of non-R&D operating expenses.',
    options: [
      {
        id: 'opt-ip-1',
        text: '5.0%',
        isCorrect: true,
        explanation:
          'Correct. 1. Total Operating Costs = $45M.\n2. Non-R&D Operating Costs = $45M - $15M = $30M.\n3. Product Manager Payroll = 15 PMs × $0.1M = $1.5M.\n4. Percentage = 1.5 / 30.0 = 1 / 20 = 5.0%.',
      },
      {
        id: 'opt-ip-2',
        text: '3.33%',
        isCorrect: false,
        explanation: 'Divided $1.5M by total operating cost of $45M instead of non-R&D expenses ($30M).',
      },
      {
        id: 'opt-ip-3',
        text: '10.0%',
        isCorrect: false,
        explanation: 'Incorrect calculation.',
      },
      {
        id: 'opt-ip-4',
        text: '7.5%',
        isCorrect: false,
        explanation: 'Incorrect denominator.',
      },
    ],
    rubric: {
      targetDepth: 'Conditional Expense Subtraction and Multi-Variable Ratio Analysis',
      observableCriteria: [
        'Deducts R&D from operating costs: $45M - $15M = $30M',
        'Computes PM payroll: 15 × $0.1M = $1.5M',
        'Evaluates ratio $1.5 / 30 = 5.0%',
      ],
      evidenceMethod: 'cross_table_constrained_ratio_derivation',
    },
    evidenceNote: 'Candidate executes multi-step condition filtering and cross-table ratio derivation correctly.',
  },

  recap: {
    summaryPoints: [
      'Multi-table data sets require identifying the connecting categorical key and verifying scale footnotes.',
      'Always identify whether questions require absolute amounts or relative rates before calculating.',
      'Use 10% and 1% benchmark approximations to eliminate options under time constraints.',
      'Percentage change strictly uses initial baseline in the denominator: $\\frac{\\text{New} - \\text{Old}}{\\text{Old}} \\times 100\\%$.',
    ],
    deliberatePracticePrompt:
      'Compare two ratios $\\frac{43}{127}$ and $\\frac{58}{172}$ using percentage approximation without using long division.',
    nextSuggestedOutcome: {
      id: 'CM-071-L04',
      title: 'Analyze numeric series, patterns, and differences in aptitude assessments',
      status: 'Published Lesson',
    },
  },
}
