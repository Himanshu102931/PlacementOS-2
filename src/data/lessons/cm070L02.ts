import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM070_L02: LessonDefinition = {
  metadata: {
    id: 'CM-070-L02',
    moduleId: 'CM-070',
    moduleTitle: 'Arithmetic aptitude',
    competencyId: 'APT-01',
    competencyTitle: 'Solve profit, loss, discounts and interest problems',
    title: 'Commercial Arithmetic: Profit, Loss, Successive Discounts, and Interest',
    family: 'Placement',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-070-L01',
        title: 'Quantitative Aptitude: Ratios, Weighted Averages, and Multi-Stage Percent Changes',
        status: 'satisfied',
        detail: 'Percentage multipliers and multi-stage ratio calculations.',
      },
      {
        id: 'CM-009-L04',
        title: 'Dimensional Analysis and Magnitude Checks',
        status: 'satisfied',
        detail: 'Unit cancellation and sanity checking mathematical magnitudes.',
      },
    ],
    learningObjectives: [
      'Define Cost Price (CP), Selling Price (SP), Marked Price (MP), Profit, Loss, and Discount, rigorously applying the correct base denominator.',
      'Calculate Profit % and Loss % strictly referenced to Cost Price ($CP$), avoiding the common error of computing over Selling Price ($SP$).',
      'Calculate Discount % strictly referenced to Marked Price ($MP$), and derive the net multiplier for successive discounts ($d_{net} = d_1 + d_2 - \\frac{d_1 d_2}{100}$).',
      'Compute Simple Interest ($SI = \\frac{P \\cdot R \\cdot T}{100}$) and distinguish it from annually/semi-annually compounded interest ($A = P(1 + R/n)^{nT}$).',
      'Solve inverse problems (e.g., determining original Cost Price given Selling Price and Profit %) using algebraic multipliers.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm070l02-v2',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-070-L02',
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
        title: 'Quantitative Aptitude for Competitive Examinations (R.S. Aggarwal)',
        url: 'https://www.s-chand-publishing.com/',
        note: 'Chapters on Profit and Loss, Compound Interest, and Bankers Discount.',
      },
      {
        title: 'How to Prepare for Quantitative Aptitude for CAT (Arun Sharma)',
        url: 'https://www.mheducation.co.in/',
        note: 'Section 1: Commercial Mathematics (Percentages, Profit & Loss, Simple and Compound Interest).',
      },
    ],
  },

  epigraph: {
    quote: 'In business and examinations alike, the denominator determines the truth of your percentage.',
    citation: 'Arun Sharma, Quantitative Aptitude',
  },

  why: {
    context:
      'Commercial arithmetic (profit, loss, discounts, and interest) is a core testing pillar in campus placement assessments (TCS, Infosys, Cognizant, Wipro) and everyday financial engineering. Candidates routinely drop marks by using the wrong denominator or adding successive discounts naively.',
    importance:
      'Understanding commercial arithmetic guarantees speed and accuracy in placement aptitude exams and provides the foundation for building billing, fintech, and pricing logic in software applications.',
    successCriteria: [
      'Calculate Profit % and Loss % using Cost Price as the base denominator.',
      'Calculate Discount % using Marked Price as the base denominator.',
      'Derive equivalent single discounts for multi-stage reductions.',
      'Distinguish Simple Interest from Compound Interest.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Percentage change and percentage points from CM-009-L03.',
      'Successive percentage multipliers from CM-070-L01.',
    ],
    reassurance:
      'Commercial arithmetic is simply tracking money through three price points: what you bought it for (Cost), what you tagged it as (Marked), and what you sold it for (Selling).',
  },

  sections: [
    {
      id: 'sec-profit-loss-bases',
      title: 'Cost Price, Selling Price, and Reference Denominators',
      lead: 'Profit and Loss percentages MUST always be divided by Cost Price.',
      paragraphs: [
        '**Cost Price ($CP$)**: The original cost incurred to purchase or produce the item.',
        '**Selling Price ($SP$)**: The final revenue received from selling the item.',
        '**Profit**: Occurs when $SP > CP$. $\\text{Profit} = SP - CP$. $\\text{Profit \\%} = \\left(\\frac{SP - CP}{CP}\\right) \\times 100$.',
        '**Loss**: Occurs when $CP > SP$. $\\text{Loss} = CP - SP$. $\\text{Loss \\%} = \\left(\\frac{CP - SP}{CP}\\right) \\times 100$.',
        '**Inverse Problems**: If an item is sold for $SP$ at $p\\%$ profit, $CP = \\frac{SP}{1 + p/100}$. Never subtract $p\\%$ from $SP$!',
      ],
      keyTerms: [
        {
          term: 'Cost Price ($CP$)',
          definition: 'The reference baseline against which profit and loss are strictly evaluated.',
        },
        {
          term: 'Selling Price ($SP$)',
          definition: 'The transaction value at which an item is sold to a customer.',
        },
      ],
    },
    {
      id: 'sec-marked-price-discounts',
      title: 'Marked Price (MP) and Successive Discounts',
      lead: 'Discount is given off Marked Price; successive discounts do NOT simply add together.',
      paragraphs: [
        '**Marked Price ($MP$)**: The sticker price placed on the item before discounts. $\\text{Discount} = MP - SP$. $\\text{Discount \\%} = \\left(\\frac{MP - SP}{MP}\\right) \\times 100$.',
        '**Successive Discounts**: If an item is discounted by $d_1\\%$ and then $d_2\\%$, the second discount applies to the ALREADY REDUCED price.',
        '**Equivalent Single Discount Formula**:\n$$d_{\\text{equiv}} = d_1 + d_2 - \\frac{d_1 \\cdot d_2}{100}$$\nFor example, successive discounts of $20\\%$ and $10\\%$ give $20 + 10 - \\frac{200}{100} = 28\\%$, NOT $30\\%$.',
      ],
      callout: {
        type: 'warning',
        title: 'The 50% + 50% Fallacy',
        content:
          'Stores advertising "50% + 50% off" are not giving away items for free (100% off). The net price is $MP \\times 0.50 \\times 0.50 = 0.25 \\times MP$, which is a 75% discount.',
      },
    },
    {
      id: 'sec-interest-models',
      title: 'Simple Interest vs. Compound Interest',
      lead: 'Simple interest grows linearly; compound interest grows exponentially.',
      paragraphs: [
        '**Simple Interest ($SI$)**:\n$$SI = \\frac{P \\cdot R \\cdot T}{100}$$\nInterest is earned only on the initial principal $P$. Each year yields the exact same interest payment.',
        '**Compound Interest ($CI$)**:\n$$A = P\\left(1 + \\frac{R}{100}\\right)^T, \\quad CI = A - P$$\nEarned interest is reinvested into the principal, so subsequent years earn interest on interest.',
        '**The Two-Year Difference Formula**:\nFor 2 years, the difference between CI and SI on principal $P$ at rate $R\\%$ is:\n$$CI - SI = P \\left(\\frac{R}{100}\\right)^2$$',
      ],
    },
  ],

  workedExample: {
    id: 'wex-cm070-l02',
    title: 'Worked Example: Inverse Cost Price Calculation',
    context: 'Commercial math calculations in retail and financial engineering.',
    scenario:
      'A retailer sells a mechanical keyboard for $720, making a 20% profit. Calculate the original Cost Price.',
    steps: [
      {
        stepNumber: 1,
        title: 'Express relation in multiplier form',
        action: 'Formulate SP in terms of CP and profit percentage.',
        explanation: 'A 20% profit means $SP = CP \\times (1 + 20/100) = 1.20 \\times CP$.',
        codeOrStructure: `720 = 1.20 * CP`,
        expectedOutcome: 'Linear equation established.',
      },
      {
        stepNumber: 2,
        title: 'Solve for Cost Price',
        action: 'Divide SP by the multiplier 1.20.',
        explanation: 'Do not subtract 20% of 720 ($144), which would wrongly give $576.',
        codeOrStructure: `CP = 720 / 1.20 = 600`,
        expectedOutcome: 'CP = $600.',
      },
      {
        stepNumber: 3,
        title: 'Verify solution',
        action: 'Compute 20% profit on $600.',
        explanation: '20% of $600 is $120. $600 + $120 = $720, matching the selling price exactly.',
        codeOrStructure: `600 + 0.20 * 600 = 720`,
        expectedOutcome: 'Solution verified.',
      },
    ],
    takeaway:
      'Always divide SP by $(1 + p/100)$ when moving backwards to Cost Price. Never subtract profit percentage from selling price.',
  },

  misconceptions: [
    {
      id: 'misc-cm070-l02-1',
      misconception: 'Profit percentage can be calculated as (Profit / SP) * 100.',
      reality:
        'Profit % and Loss % are strictly referenced to Cost Price ($CP$). Calculating over $SP$ gives retail margin, which is smaller than profit percentage.',
      whyItMatters:
        'Aptitude test multiple-choice questions include the SP-based calculation as a deliberate distractor trap.',
    },
    {
      id: 'misc-cm070-l02-2',
      misconception: 'Successive discounts of 20% and 10% equal a 30% discount.',
      reality:
        'The second discount applies to the discounted price ($800), not the original $1,000. The net discount is $28\\%$.',
      whyItMatters:
        'Adding discounts linearly leads to severe financial and calculation errors.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm070-l02',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Equivalent Successive Discount',
    prompt:
      'What is the single equivalent discount percentage for two successive discounts of 20% and 5%?',
    options: [
      {
        id: 'opt-a',
        text: '25%',
        isCorrect: false,
        explanation: 'Incorrect. 20% + 5% ignores that the 5% discount applies to the reduced price.',
      },
      {
        id: 'opt-b',
        text: '24%',
        isCorrect: true,
        explanation:
          'Correct! Using d1 + d2 - (d1 × d2) / 100 = 20 + 5 - (100 / 100) = 25 - 1 = 24%.',
      },
      {
        id: 'opt-c',
        text: '23%',
        isCorrect: false,
        explanation: 'Incorrect. 20 * 5 / 100 = 1, so 25 - 1 = 24%.',
      },
      {
        id: 'opt-d',
        text: '21%',
        isCorrect: false,
        explanation: 'Incorrect.',
      },
    ],
    hint: 'Use the formula: d1 + d2 - (d1 * d2) / 100.',
    evidenceNote:
      'Verifies the learner understands how to compute equivalent successive discounts.',
    version: '1.0.0',
    answerKeyRevision: 'cm070-l02-chk-v1',
  },

  independentPractice: {
    id: 'prac-cm070-l02',
    title: 'Independent Practice: Two-Year CI vs SI Difference',
    scenario:
      'The difference between Compound Interest and Simple Interest on a sum of money for 2 years at 10% per annum is $45.',
    prompt:
      'What was the original principal sum $P$?',
    options: [
      {
        id: 'opt-prac-a',
        text: '$4,500',
        isCorrect: true,
        explanation:
          'Correct! For 2 years, difference = P × (R / 100)^2. Here R = 10, so (10 / 100)^2 = 0.01. Thus 45 = P × 0.01, which gives P = 45 / 0.01 = $4,500.',
      },
      {
        id: 'opt-prac-b',
        text: '$4,000',
        isCorrect: false,
        explanation: 'Incorrect. $4000 * 0.01 = $40, not $45.',
      },
      {
        id: 'opt-prac-c',
        text: '$5,000',
        isCorrect: false,
        explanation: 'Incorrect. $5000 * 0.01 = $50, not $45.',
      },
      {
        id: 'opt-prac-d',
        text: '$450',
        isCorrect: false,
        explanation: 'Incorrect. You multiplied by 10 instead of dividing by 0.01.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Applies the 2-year CI-SI difference formula $\\text{diff} = P(R/100)^2$.',
        'Computes the multiplier $(10/100)^2 = 0.01$.',
        'Solves for principal $P = 45 / 0.01 = \\$4,500$.',
      ],
      evidenceMethod: 'commercial_arithmetic_interest_difference',
      targetDepth: 'Applied commercial arithmetic and interest model reasoning',
    },
    evidenceNote:
      'Assesses independent calculation of compound and simple interest differences.',
    version: '1.0.0',
    rubricRevision: 'cm070-l02-prac-v1',
  },

  recap: {
    summaryPoints: [
      'Profit % and Loss % are strictly evaluated using Cost Price ($CP$) as the base denominator.',
      'Discount % is strictly evaluated using Marked Price ($MP$) as the base denominator.',
      'Successive discounts combine via $d_{\\text{equiv}} = d_1 + d_2 - \\frac{d_1 d_2}{100}$.',
      'For 2 years, the difference between Compound and Simple Interest is $P(R/100)^2$.',
    ],
    deliberatePracticePrompt:
      'An article is sold for $840 at a 30% loss. Calculate its original Cost Price using multiplier division ($840 / 0.70$).',
    nextSuggestedOutcome: {
      id: 'CM-070-L03',
      title: 'Compare shortcut methods with mathematically justified methods',
      status: 'published',
    },
  },
}
