import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM070_L04: LessonDefinition = {
  metadata: {
    id: 'CM-070-L04',
    moduleId: 'CM-070',
    moduleTitle: 'Arithmetic aptitude',
    competencyId: 'APT-01',
    competencyTitle: 'Solve mixtures and weighted-average cases',
    title: 'Mixtures, Alligation, and Weighted Averages in Quantitative Aptitude',
    family: 'Mathematics',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-070-L01',
        title: 'Core Ratios, Fractions, and Decimal Conversions in Aptitude Testing',
        status: 'satisfied',
        detail: 'Ratios, percentages, and proportions.',
      },
      {
        id: 'CM-070-L02',
        title: 'Commercial Arithmetic: Profit, Loss, Successive Discounts, and Interest',
        status: 'satisfied',
        detail: 'Successive percentage changes and cost pricing.',
      },
    ],
    learningObjectives: [
      'Calculate weighted averages using the first-principles formula $A_w = \\sum(w_i x_i) / \\sum w_i$.',
      'Apply the Rule of Alligation (cross-difference technique) to determine mixture quantity ratios rapidly.',
      'Solve replacement and successive dilution problems using the formula $C_n = C_0 (1 - x / V)^n$.',
      'Verify shortcut alligation derivations against rigorous algebraic balances to avoid placement exam traps.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm070l04-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-070-L04',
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
        title: 'Quantitative Aptitude for Competitive Examinations (R.S. Aggarwal) - Alligation or Mixture',
        note: 'Canonical campus placement reference for mixture ratios and alligation rules.',
      },
    ],
  },

  epigraph: {
    quote: 'When two quantities of different values are mixed together, the mean value lies between them. The distance to the mean is inversely proportional to the quantity of each ingredient.',
    citation: 'Classical Principle of Alligation',
  },

  why: {
    context:
      'Mixture and weighted average questions appear on nearly every technical screening and campus recruitment aptitude test (TCS, Infosys, Cognizant, Wipro, Amazon). Beyond exams, weighted averages are used continuously in software engineering: calculating 99th percentile response times across server clusters, blending image transparency channels (alpha compositing), and weighting loss functions in machine learning models.',
    importance:
      'Mastering the Rule of Alligation allows candidates to solve complex mixture problems in under 30 seconds without writing multi-line quadratic equations.',
    successCriteria: [
      'Calculate the weighted mean of multiple groups of differing sizes.',
      'Set up the Alligation cross-diagram and derive quantity ratios.',
      'Solve successive liquid replacement problems accurately.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Simple ratios ($a : b = a/b$) and cross-multiplication.',
      'Percentage concentrations (e.g. 20% acid in 50 L means 10 L pure acid).',
    ],
    reassurance:
      'The "Rule of Alligation" is not a mystery formula; it is simply a clever visual shortcut for the weighted average formula $w_1(x_1 - A) = w_2(A - x_2)$.',
  },

  sections: [
    {
      id: 'sec-weighted-averages',
      title: 'Weighted Averages from First Principles',
      lead:
        'When groups have different population sizes, their values cannot simply be added and divided by 2.',
      paragraphs: [
        'Suppose Class A has 20 students averaging 80%, and Class B has 30 students averaging 90%. The combined average is NOT $(80 + 90) / 2 = 85$%, because Class B has more students!',
        'The true weighted average multiplies each value by its weight: $\\text{Average} = \\frac{20(80) + 30(90)}{20 + 30} = \\frac{1600 + 2700}{50} = \\frac{4300}{50} = 86$%. The mean is pulled closer to the group with greater weight.',
      ],
      keyTerms: [
        {
          term: 'Weighted Average',
          definition: 'An average where each data point contributes proportionally to its assigned weight (quantity or frequency): Aw = sum(w * x) / sum(w).',
        },
        {
          term: 'Rule of Alligation',
          definition: 'A visual ratio technique derived from weighted averages: (Quantity of Cheaper) / (Quantity of Dearer) = (Price of Dearer - Mean Price) / (Mean Price - Price of Cheaper).',
        },
      ],
    },
    {
      id: 'sec-rule-of-alligation',
      title: 'The Alligation Cross-Diagram Technique',
      lead:
        'Alligation provides a 15-second visual cross-difference calculation for mixture ratios.',
      paragraphs: [
        'Place the Cheaper price ($c$) on the top left and Dearer price ($d$) on the top right. Place the target Mean price ($m$) in the center.',
        'Take cross-differences: Down-left is $(d - m)$; Down-right is $(m - c)$.',
        'The ratio of the Cheaper quantity to the Dearer quantity is: $\\frac{q_c}{q_d} = \\frac{d - m}{m - c}$.',
      ],
      codeBlocks: [
        {
          language: 'markdown',
          caption: 'Visual Alligation Cross Layout',
          code: `  Cheaper Price (c)              Dearer Price (d)
             \\                  /
              \\                /
               Mean Price (m)
              /                \\
             /                  \\
  (d - m)                        (m - c)
  ======================================
  Ratio of Cheaper : Dearer = (d - m) : (m - c)`,
          expectedOutput: 'Cross-differences establish inverse quantity ratios.',
        },
      ],
    },
    {
      id: 'sec-successive-dilution',
      title: 'Successive Dilution and Replacement',
      lead:
        'When liquid is repeatedly extracted and replaced with pure water, concentration decays exponentially.',
      paragraphs: [
        'If a container of volume $V$ initially contains pure substance (e.g. pure milk or chemical), and $x$ units are drawn off and replaced with water $n$ times repeatedly, the quantity of pure liquid remaining is:',
        '$\\text{Remaining Pure Liquid} = V \\cdot \\left(1 - \\frac{x}{V}\\right)^n$.',
      ],
    },
  ],

  technicalNotes: [
    {
        id: 'tn-alligation-consistency',
        number: '1.1',
      title: 'Alligation Units Invariant',
      content:
        'All three terms in an alligation diagram ($c, d, m$) must represent the EXACT same property (all cost price, all selling price, or all concentration percentage). Mixing Cost Price with Selling Price invalidates the ratio.',    },
  ],

  diagram: {
    id: 'diag-alligation-example',
    title: 'Alligation Cross-Calculation for Rice Blending',
    caption: 'Blending $30/kg rice and $40/kg rice to produce a $34/kg blend yields a 3 : 2 ratio.',
    type: 'ascii-flow',
    asciiArt: `
  Price A ($30)                     Price B ($40)
           \\                       /
            \\                     /
             Target Mean ($34)
            /                     \\
           /                       \\
    (40 - 34) = 6             (34 - 30) = 4
  -----------------------------------------------
  Ratio of Quantity A to Quantity B = 6 : 4 = 3 : 2
`,
  },

  workedExample: {
    id: 'wex-cm070-l04',
    title: 'Worked Example: Milk and Water Replacement Cycle',
    context: 'Standard campus placement aptitude problem.',
    scenario:
      'A container holds 80 liters of pure milk. From this container, 8 liters of milk are taken out and replaced with water. This process is repeated one more time (total 2 replacements). Find the final quantity of pure milk remaining in the container.',
    steps: [
      {
        stepNumber: 1,
        title: 'Identify parameters for successive replacement',
        action: 'Extract total volume V, drawn volume x, and repetition count n.',
        explanation: 'Initial volume V = 80 L, replacement volume x = 8 L, operations n = 2.',
        codeOrStructure: 'V = 80, x = 8, n = 2',
        expectedOutcome: 'Parameters verified.',
      },
      {
        stepNumber: 2,
        title: 'Compute fraction remaining after one pass',
        action: 'Calculate (1 - x / V).',
        explanation: '1 - (8 / 80) = 1 - 0.10 = 0.90 (90% remaining per pass).',
        codeOrStructure: 'fraction_remaining = 1 - 8/80 = 0.9',
        expectedOutcome: '90% of milk remains after each operation.',
      },
      {
        stepNumber: 3,
        title: 'Apply exponential decay formula',
        action: 'Calculate V * (1 - x/V)^n.',
        explanation: 'Remaining milk = 80 * (0.90)^2 = 80 * 0.81 = 64.8 liters.',
        codeOrStructure: 'remaining_milk = 80 * 0.81 = 64.8 L',
        expectedOutcome: '64.8 liters of pure milk remaining.',
      },
    ],
    takeaway:
      'Each extraction removes milk proportionally to its current concentration, yielding geometric decay V * (1 - x/V)^n.',
  },

  misconceptions: [
    {
      id: 'misc-cm070-l04-1',
      misconception: 'If 8 liters are drawn twice from 80 liters, 16 liters of milk are removed.',
      reality:
        'In the first pass, exactly 8 L of milk are removed. But in the second pass, the liquid is already a mixture! The second extraction removes 90% milk and 10% water (7.2 L milk). Total milk removed is 8 + 7.2 = 15.2 L, not 16 L.',
      whyItMatters:
        'Assuming constant extraction without accounting for dilution is the classic trap in placement exams.',
    },
    {
      id: 'misc-cm070-l04-2',
      misconception: 'The mean price in alligation is simply the arithmetic average (c + d) / 2.',
      reality:
        'The mean price depends entirely on the proportions mixed. (c + d)/2 occurs ONLY when equal volumes are mixed.',
      whyItMatters:
        'Candidates who average prices directly get the wrong answer on 100% of mixture tests.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm070-l04',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Alligation Ratio Determination',
    prompt:
      'In what ratio must tea worth $60 per kg be mixed with tea worth $85 per kg so that the resulting mixture is worth $70 per kg?',
    options: [
      {
        id: 'opt-1',
        text: '3 : 2',
        isCorrect: true,
        explanation: 'Using alligation: Cheaper = 60, Dearer = 85, Mean = 70. Cross-difference: (85 - 70) = 15; (70 - 60) = 10. Ratio = 15 : 10 = 3 : 2.',
      },
      {
        id: 'opt-2',
        text: '2 : 3',
        isCorrect: false,
        explanation: 'Inverted ratio: you need more of the cheaper tea ($60) because the target ($70) is closer to $60 than to $85.',
      },
      {
        id: 'opt-3',
        text: '5 : 2',
        isCorrect: false,
        explanation: '15 : 10 simplifies to 3 : 2, not 5 : 2.',
      },
      {
        id: 'opt-4',
        text: '1 : 1',
        isCorrect: false,
        explanation: 'A 1:1 mixture would have mean (60 + 85) / 2 = 72.50, not 70.00.',
      },
    ],
    hint: 'Subtract diagonally: (85 - 70) for the cheaper tea, and (70 - 60) for the dearer tea.',
    evidenceNote: 'Demonstrates application of the Rule of Alligation to find ingredient mixing ratios.',
  },

  independentPractice: {
    id: 'prac-cm070-l04',
    title: 'Independent Practice: Acid Solution Replacement Calculation',
    scenario:
      'A chemical laboratory beaker contains 50 liters of 100% pure sulfuric acid. A technician draws off 10 liters of acid and replaces it with water. Then, the technician draws off another 10 liters of the mixture and replaces it with water. What is the concentration of acid in the final solution?',
    prompt:
      'What percentage concentration of acid remains in the beaker after the two dilution cycles?',
    options: [
      {
        id: 'opt-p1',
        text: '64% concentration (32 liters of acid in 50 liters total volume)',
        isCorrect: true,
        explanation: 'Remaining acid = 50 * (1 - 10/50)^2 = 50 * (0.8)^2 = 50 * 0.64 = 32 liters. Concentration = 32 / 50 = 64%.',
      },
      {
        id: 'opt-p2',
        text: '60% concentration',
        isCorrect: false,
        explanation: 'Subtracting 20% twice linearly (100 - 20 - 20 = 60%) ignores the fact that the second draw removes diluted mixture.',
      },
      {
        id: 'opt-p3',
        text: '70% concentration',
        isCorrect: false,
        explanation: 'Incorrect percentage calculation.',
      },
      {
        id: 'opt-p4',
        text: '80% concentration',
        isCorrect: false,
        explanation: '80% is the concentration after only the first pass.',
      },
    ],
    rubric: {
      targetDepth: 'Successive Dilution and Concentration Modeling',
      observableCriteria: [
        'Identifies initial volume V = 50, replacement x = 10, passes n = 2',
        'Computes dilution fraction (1 - 10/50) = 0.8',
        'Applies formula V * (0.8)^2 = 32 liters',
        'Computes final percentage as 32 / 50 = 64%',
      ],
      evidenceMethod: 'successive_dilution_calculation',
    },
    evidenceNote: 'Candidate applies successive replacement formula correctly and avoids the linear subtraction trap.',
  },

  recap: {
    summaryPoints: [
      'Weighted averages account for unequal group sizes: $A_w = \\sum(w_i x_i) / \\sum w_i$.',
      'The Rule of Alligation uses cross-differences to find quantity ratios: $\\frac{q_c}{q_d} = \\frac{d - m}{m - c}$.',
      'Successive dilution follows geometric decay: $\\text{Remaining} = V \\cdot (1 - x / V)^n$.',
    ],
    deliberatePracticePrompt:
      'Use alligation to find the ratio needed to mix 15% alcohol solution with 40% alcohol solution to make a 25% solution.',
    nextSuggestedOutcome: {
      id: 'CM-071-L01',
      title: 'Solve work-rate and combined-work questions',
      status: 'Published Lesson',
    },
  },
}
