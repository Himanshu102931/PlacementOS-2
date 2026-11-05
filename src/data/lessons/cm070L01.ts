import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM070_L01: LessonDefinition = {
  metadata: {
    id: 'CM-070-L01',
    moduleId: 'CM-070',
    moduleTitle: 'Arithmetic aptitude',
    competencyId: 'APT-01',
    competencyTitle: 'Compute ratios, averages and percent changes',
    title: 'Quantitative Aptitude: Ratios, Weighted Averages, and Multi-Stage Percent Changes',
    family: 'Placement',
    level: 'Absolute Beginner',
    estimatedMinutes: 25,
    estimatedMinutesLabel: '20–25 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-009-L02',
        title: 'Compute and interpret ratios and proportions',
        status: 'satisfied',
        detail: 'Core ratio equivalence and proportion cross-multiplication.',
      },
      {
        id: 'CM-009-L03',
        title: 'Explain percentage change and percentage points',
        status: 'satisfied',
        detail: 'Percentage change formulas and difference from percentage points.',
      },
    ],
    learningObjectives: [
      'Compute arithmetic means and calculate weighted averages across unequal group sizes.',
      'Solve multi-stage successive percentage change problems using multiplicative factors.',
      'Explain why successive increases and decreases of equal nominal percent result in a net loss.',
      'Partition multi-part quantities according to specified ratio proportions.',
      'Avoid common quantitative traps such as the "average of averages" fallacy in aptitude tests.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm070l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-070-L01',
      sourceDocumentRef: 'docs/research-baseline/02_SPECIFICATIONS/data/CURRICULUM_427_LEAF_OUTLINES.csv',
      authoringMethod: 'structured_manual',
      license: 'CC-BY-4.0 (Original Educational Material)',
      rightsAttribution: 'PlacementOS Curriculum Working Group',
    },
    lastReviewed: '2026-11-03',
    author: 'PlacementOS Curriculum Working Group',
    license: 'CC-BY-4.0 (Original Educational Material)',
    references: [
      {
        title: 'Quantitative Aptitude for Competitive Examinations (R.S. Aggarwal)',
        url: 'https://www.s-chand.com/',
        note: 'Standard industry benchmark for engineering placement numerical reasoning, ratios, and averages.',
      },
      {
        title: 'OpenStax: Introductory Statistics (Descriptive Measures - Means and Weighted Means)',
        url: 'https://openstax.org/details/books/introductory-statistics-2e',
        note: 'Rigorous mathematical definitions of weighted means and multi-stage rate calculations.',
      },
    ],
  },

  epigraph: {
    quote: 'In technical aptitude assessments, speed without mathematical rigor is reckless; rigorous intuition makes speed effortless.',
    citation: 'Quantitative Reasoning for Engineers',
  },

  why: {
    context:
      'Campus placement exams, technical screen tests, and assessment centers heavily feature quantitative aptitude problems. Questions involving ratios, weighted averages, and successive percentage changes test whether a candidate can think quantitatively and spot numerical traps under time pressure.',
    importance:
      'Beyond passing exams, software systems deal with weighted latency averages across server clusters, data analytics aggregates, and financial billing pipelines. Knowing the mathematical reality behind averages and compounded growth prevents costly business logic errors.',
    successCriteria: [
      'Calculate a weighted average given two groups with different member counts.',
      'Calculate the net percent change when a quantity increases by X% and then decreases by Y%.',
      'Explain mathematically why averaging two percentage scores directly produces a distorted result.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Fluency with fractions and percentage calculations (finding 10%, 20%, etc.).',
      'Cross-multiplication of ratios.',
    ],
    reassurance:
      'We will deconstruct common placement shortcuts into transparent mathematical formulas. You do not need memorized "tricks"—once you understand the multiplicative factors, you can solve these problems in under 60 seconds.',
  },

  sections: [
    {
      id: 'sec-weighted-averages',
      title: '1. Simple Means vs. Weighted Averages',
      lead: 'A simple mean only works when all groups are identical in size; in all real-world scenarios, you must use a weighted average.',
      paragraphs: [
        'The standard **arithmetic mean** divides the sum of values by the total count: $\\bar{x} = \\frac{\\sum x_i}{n}$.',
        'However, when combining groups of unequal sizes, a simple mean produces a completely false result. Instead, you must compute the **weighted average**:\n$$\\bar{x}_w = \\frac{\\sum (w_i \\cdot x_i)}{\\sum w_i}$$\nwhere $w_i$ is the weight (or count) of group $i$, and $x_i$ is the mean of group $i$.',
        '**Worked Placement Problem**: Batch A has 20 students with an average score of 80. Batch B has 30 students with an average score of 90. What is the combined average score of all 50 students?\n1. Total points for Batch A = $20 \\times 80 = 1600$.\n2. Total points for Batch B = $30 \\times 90 = 2700$.\n3. Combined total points = $1600 + 2700 = 4300$.\n4. Combined average = $\\frac{4300}{20 + 30} = \\frac{4300}{50} = 86$.\nNote: Simply taking the average of 80 and 90 gives 85, which is wrong because Batch B has 10 more students!',
      ],
      keyTerms: [
        {
          term: 'Arithmetic Mean',
          definition: 'The sum of a collection of numbers divided by the count of numbers in the collection.',
        },
        {
          term: 'Weighted Average',
          definition: 'An average resulting from the multiplication of each group mean by a factor reflecting its relative size or importance.',
        },
      ],
    },
    {
      id: 'sec-successive-percentage-changes',
      title: '2. Multi-Stage Successive Percentage Changes',
      lead: 'When a quantity changes in successive stages, the percentages compound multiplicatively, not additively.',
      paragraphs: [
        'Suppose a laptop\'s price of $1,000 increases by 20%, and in a holiday sale the new price is discounted by 20%. Many candidates instinctively think the price returns to $1,000. Let\'s calculate:\n1. After +20% increase: $1000 \\times 1.20 = $1,200.\n2. The 20% discount is applied to the *new, higher base* ($1,200): $1200 \\times 0.20 = $240 discount.\n3. Final price: $1200 - 240 = $960.\nThe item actually lost $40, or 4% of its original value!',
        '**The Multiplier Method**: Each percentage change $p\\%$ corresponds to a multiplier $(1 + \\frac{p}{100})$ for an increase, or $(1 - \\frac{p}{100})$ for a decrease. For successive changes, simply multiply the factors together:\n$$\\text{Net Factor} = 1.20 \\times 0.80 = 0.96 \\implies (0.96 - 1) \\times 100 = -4\\%$$\n**Shortcut Formula for Two Changes $a\\%$ and $b\\%$**:\n$$\\text{Net Change}\\% = \\left(a + b + \\frac{a \\cdot b}{100}\\right)\\%$$\nFor $+20\\%$ and $-20\\%$: $20 + (-20) + \\frac{20 \\times (-20)}{100} = 0 - 4 = -4\\%$.',
      ],
      keyTerms: [
        {
          term: 'Successive Percentage Change',
          definition: 'A sequence of two or more percentage adjustments where each subsequent change is calculated from the updated intermediate value.',
        },
        {
          term: 'Multiplier Method',
          definition: 'A method representing percentage changes as decimal scaling factors (e.g. +15% is 1.15) and multiplying them sequentially.',
        },
      ],
    },
    {
      id: 'sec-ratio-partitioning',
      title: '3. Partitioning Quantities into Ratios',
      lead: 'Dividing a total quantity among parties according to multi-term ratios.',
      paragraphs: [
        'When a total amount $T$ is divided among $k$ parties in the ratio $r_1 : r_2 : \\dots : r_k$, the total number of ratio "parts" is the sum $S = r_1 + r_2 + \\dots + r_k$.\n- The value of one single part is $\\frac{T}{S}$.\n- The share for party $i$ is $r_i \\times \\frac{T}{S}$.',
        '**Example**: Divide $60,000 between three developers in the ratio 2 : 3 : 5.\n1. Total parts: $2 + 3 + 5 = 10$ parts.\n2. One part = $\\frac{60000}{10} = $6,000$.\n3. Shares: Developer 1 gets $2 \\times 6000 = $12,000$; Developer 2 gets $3 \\times 6000 = $18,000$; Developer 3 gets $5 \\times 6000 = $30,000$.\nCheck: $12000 + 18000 + 30000 = $60,000 [VERIFIED].',
      ],
    },
  ],

  diagram: {
    id: 'dia-cm070l01-successive',
    title: 'Visualizing Successive +20% and -20% Price Mutation',
    type: 'ascii-flow',
    content: `
INITIAL PRICE:     $1000  (100% Base)
                     |
                     v (+20% of $1000 = +$200)
STAGE 1 PRICE:     $1200  (New, larger Base)
                     |
                     v (-20% of $1200 = -$240)
FINAL PRICE:       $960   (Net $40 Loss)

Net Change: (960 - 1000) / 1000 = -40 / 1000 = -4%
Multiplier: 1.20 * 0.80 = 0.96
`,
    caption: 'Figure: The asymmetric effect of successive percentage changes on evolving bases.',
  },

  workedExample: {
    id: 'ex-cm070l01-successive-change',
    title: 'Worked Example: Multi-Stage Successive Price Adjustment',
    context: 'Calculating profit and loss after compounding adjustments in aptitude exams.',
    scenario: 'A product priced at $1,000 experiences a 20% markup followed by a 20% discount. Calculate the final price and net percentage change.',
    steps: [
      {
        stepNumber: 1,
        title: 'Calculate Stage 1 Markup',
        action: 'Apply +20% to the initial $1,000 base.',
        explanation: 'Multiplier is (1 + 0.20) = 1.20. $1,000 * 1.20 = $1,200.',
        codeOrStructure: '$1000 * 1.20 = $1200',
        expectedOutcome: 'Intermediate price is $1,200.',
      },
      {
        stepNumber: 2,
        title: 'Calculate Stage 2 Discount on New Base',
        action: 'Apply -20% to the new $1,200 base.',
        explanation: 'Multiplier is (1 - 0.20) = 0.80. $1,200 * 0.80 = $960.',
        codeOrStructure: '$1200 * 0.80 = $960',
        expectedOutcome: 'Final price is $960.',
      },
      {
        stepNumber: 3,
        title: 'Determine Net Percentage Change',
        action: 'Compare final price against original base.',
        explanation: 'Net change = (960 - 1000) / 1000 = -40 / 1000 = -0.04 (-4%). Direct multiplier method: 1.20 * 0.80 = 0.96 => -4%.',
        codeOrStructure: 'Multiplier: 1.20 * 0.80 = 0.96 => -4%',
        expectedOutcome: 'Net loss of 4% confirmed mathematically.',
      },
    ],
    takeaway: 'Equal percentage increases and decreases do not cancel out; the second change operates on a modified base, producing a net loss.',
  },

  misconceptions: [
    {
      id: 'misc-cm070l01-1',
      misconception: 'Increasing by X% and then decreasing by X% returns you to the original amount.',
      reality: 'Because the decrease applies to the larger intermediate value, the subtraction is numerically greater than the addition, always yielding a net loss of (X^2 / 100)%.',
      whyItMatters: 'Believing equal percentage shifts cancel out causes candidates to fail quantitative placement questions.',
    },
    {
      id: 'misc-cm070l01-2',
      misconception: 'You can average group percentages directly without weighting (average of averages).',
      reality: 'Unless all groups contain the exact same number of observations, unweighted averages are statistically invalid. You must use a weighted average based on sample sizes.',
      whyItMatters: 'Averaging averages produces distorted metrics in system telemetry and analytics.',
    },
    {
      id: 'misc-cm070l01-3',
      misconception: 'Dividing into a ratio 2:3:5 means dividing the total by 3.',
      reality: 'The total must be divided by the sum of all parts (2 + 3 + 5 = 10) to determine the value of a single unit.',
      whyItMatters: 'Partitioning quantities into multi-term ratios is required for resource and cost allocation.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm070-l01',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-03',
    title: 'Guided Understanding Check: Multi-Stage Stock Price Adjustment',
    prompt:
      'A stock price increases by 25% on Monday, and then drops by 20% on Tuesday. What is the net overall percentage change in the stock price from its starting value?',
    options: [
      {
        id: 'opt-a',
        text: '+5% net gain',
        isCorrect: false,
        explanation: 'Incorrect: You cannot simply subtract 25 - 20 = 5%. The 20% drop applies to the larger Monday value.',
      },
      {
        id: 'opt-b',
        text: '0% net change (the price is exactly unchanged)',
        isCorrect: true,
        explanation: 'Correct! Using multipliers: 1.25 * 0.80 = 1.000. Or using formula: 25 + (-20) + (25 * -20)/100 = 5 - 500/100 = 5 - 5 = 0%. The final price equals the initial price!',
      },
      {
        id: 'opt-c',
        text: '-5% net loss',
        isCorrect: false,
        explanation: 'Incorrect: Check the multiplier: 1.25 * 0.80 = 1.00.',
      },
      {
        id: 'opt-d',
        text: '-1% net loss',
        isCorrect: false,
        explanation: 'Incorrect: 1.25 * 0.80 is exactly 1.00.',
      },
    ],
    hint: 'Multiply the two factors: (1 + 0.25) and (1 - 0.20).',
    evidenceNote:
      'Educational Check: Formative self-check evaluated in memory for immediate feedback. Does not award persistent mastery credit or modify stored evidence.',
  },



  independentPractice: {
    id: 'prac-cm070l01-1',
    rubricRevision: '2026-11-03',
    title: 'Independent Practice: Multi-Group Weighted Latency Evaluation',
    scenario:
      'A cloud monitoring service tracks user response latency across three geographical regions:\n\n- Region US-East: 1,000 requests, average latency 40 ms\n- Region EU-Central: 3,000 requests, average latency 60 ms\n- Region AP-South: 6,000 requests, average latency 90 ms\n\nCalculate the exact weighted average response latency across all 10,000 requests processed by the platform.',
    codeSnippet: 'US-East:    1,000 reqs @ 40 ms\nEU-Central: 3,000 reqs @ 60 ms\nAP-South:   6,000 reqs @ 90 ms\nTotal reqs: 10,000 reqs',
    prompt:
      'What is the overall weighted average latency in milliseconds?',
    options: [
      {
        id: 'p-opt-a',
        text: '76 ms',
        isCorrect: true,
        explanation:
          'Correct! Weighted calculation:\nTotal latency sum = (1000 * 40) + (3000 * 60) + (6000 * 90)\n= 40,000 + 180,000 + 540,000 = 760,000 ms.\nTotal requests = 1,000 + 3,000 + 6,000 = 10,000.\nWeighted average = 760,000 / 10,000 = 76 ms.',
      },
      {
        id: 'p-opt-b',
        text: '63.3 ms',
        isCorrect: false,
        explanation:
          'Incorrect: 63.3 ms is the unweighted average of (40 + 60 + 90) / 3, which fails to account for 60% of traffic coming from AP-South.',
      },
      {
        id: 'p-opt-c',
        text: '80 ms',
        isCorrect: false,
        explanation:
          'Incorrect: 760,000 / 10,000 = 76, not 80.',
      },
      {
        id: 'p-opt-d',
        text: '70 ms',
        isCorrect: false,
        explanation:
          'Incorrect: Double check the sum of products: 40k + 180k + 540k = 760k.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Multiplies individual regional request counts by corresponding regional latencies.',
        'Sums all partial products accurately: 40,000 + 180,000 + 540,000 = 760,000.',
        'Divides total cumulative product by total 10,000 request count to yield 76 ms.',
      ],
      evidenceMethod: 'Unfamiliar worked response with conceptual justification rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Educational Practice: Evaluated in memory for learner self-reflection. Verified independent evidence is recorded through persistent local events in later milestones.',
  },

  recap: {
    summaryPoints: [
      'Simple arithmetic means fail when group sample sizes are unequal; always use weighted averages.',
      'Successive percentage changes compound multiplicatively: multiply $(1 + p/100)$ factors.',
      'A $+X\\%$ increase followed by a $-X\\%$ decrease always produces a net loss of $(X^2 / 100)\\%$.',
      'To partition a total into a ratio $a:b:c$, divide total by $(a+b+c)$ to find the value of one part.',
      'Watch out for the "average of averages" trap in placement assessments and real analytics.',
    ],
    deliberatePracticePrompt:
      'Calculate in your head: An item is discounted 50%, and then discounted an additional 50%. What is the true total discount? (Answer: 75%, not 100% free!).',
    nextSuggestedOutcome: {
      id: 'CM-001-L01',
      title: 'Identify computer hardware, storage and ports',
      status: 'Published Lesson',
    },
  },
}
