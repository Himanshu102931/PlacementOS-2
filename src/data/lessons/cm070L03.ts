import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM070_L03: LessonDefinition = {
  metadata: {
    id: 'CM-070-L03',
    moduleId: 'CM-070',
    moduleTitle: 'Arithmetic aptitude',
    competencyId: 'APT-01',
    competencyTitle: 'Compare shortcut methods with mathematically justified methods',
    title: 'Aptitude Shortcuts vs. Mathematical Proofs: Traps, Derivations, and Boundary Tests',
    family: 'Placement',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-070-L02',
        title: 'Commercial Arithmetic: Profit, Loss, Successive Discounts, and Interest',
        status: 'satisfied',
        detail: 'Formulas for profit/loss multipliers and percentage bases.',
      },
      {
        id: 'CM-010-L01',
        title: 'Linear and Simultaneous Systems: Algebraic Reasoning for CS',
        status: 'satisfied',
        detail: 'Algebraic substitution, simultaneous equations, and fractional manipulation.',
      },
    ],
    learningObjectives: [
      'Deconstruct popular recruitment exam shortcuts into their underlying algebraic proofs, identifying all prerequisite assumptions.',
      'Prove why two articles sold at equal Selling Price ($SP$) with $x\\%$ profit and $x\\%$ loss yield a net loss of $\\left(\\frac{x}{10}\\right)^2\\% = \\frac{x^2}{100}\\%$.',
      'Expose the false shortcut trap: identify why two articles bought at equal Cost Price ($CP$) with equal percent profit and loss result in exactly zero net change.',
      'Derive the harmonic mean average speed formula ($v_{\\text{avg}} = \\frac{2 v_1 v_2}{v_1 + v_2}$) for equal-distance round trips and contrast it with the arithmetic average fallacy.',
      'Validate shortcut applicability using boundary checks, dimensional consistency, and small-integer substitution before committing to quick calculations.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm070l03-v2',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-070-L03',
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
        note: 'Rules of Alligation, Short-cut methods, and Speed-Time-Distance proofs.',
      },
      {
        title: 'Fast Track Objective Arithmetic (Rajesh Verma)',
        url: 'https://www.arihantbooks.com/',
        note: 'Mathematical validation of standard commercial shortcuts.',
      },
    ],
  },

  epigraph: {
    quote: 'A shortcut is only useful if you know the road well enough to know when it leads over a cliff.',
    citation: 'Common Mathematical Proverb',
  },

  why: {
    context:
      'Campus recruitment assessments (TCS, Infosys, Cognizant, Wipro) are heavily timed, tempting candidates to memorize formulas without understanding their derivations. Exam question authors specifically write questions designed to punish students who misapply shortcuts.',
    importance:
      'Understanding the mathematical derivations behind aptitude tricks transforms fragile memorization into durable reasoning, ensuring candidates never fall for cleverly disguised distractor traps.',
    successCriteria: [
      'Prove the $(x/10)^2\\%$ net loss rule for equal selling prices.',
      'Identify the equal cost price trap ($0\\%$ net change).',
      'Derive the harmonic mean average speed formula for equal-distance journeys.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Cost price, selling price, and profit multipliers from CM-070-L02.',
      'Algebraic fraction arithmetic from CM-010-L01.',
    ],
    reassurance:
      'You do not need complex math to verify shortcuts; simple algebraic substitution reveals whether a formula holds or fails.',
  },

  sections: [
    {
      id: 'sec-equal-sp-proof',
      title: 'Equal Selling Price Proof: Why (x/10)^2 % is Always a Net Loss',
      lead: 'Selling two items at the same price with equal gain and loss guarantees an overall financial loss.',
      paragraphs: [
        'Suppose two items are sold for the exact same Selling Price $S$, one at $x\\%$ profit and the other at $x\\%$ loss.',
        '**Cost of item 1**: $CP_1 = \\frac{S}{1 + x/100}$.\n**Cost of item 2**: $CP_2 = \\frac{S}{1 - x/100}$.',
        '**Total Cost**: $CP_{\\text{total}} = S \\left( \\frac{1}{1 + x/100} + \\frac{1}{1 - x/100} \\right) = \\frac{2S}{1 - (x/100)^2}$.',
        'Because $1 - (x/100)^2 < 1$, the denominator is less than 1, proving that $CP_{\\text{total}} > 2S$. Total revenue ($2S$) is strictly less than total cost, guaranteeing an absolute loss.',
        '**Net Loss Percentage**: $\\frac{CP_{\\text{total}} - 2S}{CP_{\\text{total}}} \\times 100 = \\left(\\frac{x}{10}\\right)^2\\% = \\frac{x^2}{100}\\%$.',
      ],
      keyTerms: [
        {
          term: 'Equal Selling Price Rule',
          definition: 'A theorem stating that selling two items at equal price S with +x% and -x% yields a net loss of (x/10)^2 %.',
        },
      ],
    },
    {
      id: 'sec-cost-price-trap',
      title: 'The Dangerous Trap: Equal Cost Price (CP)',
      lead: 'Changing one word in the prompt changes the answer from a loss to exactly zero.',
      paragraphs: [
        'If two items are purchased at the **same Cost Price ($CP_1 = CP_2 = C$)**, one sold at $x\\%$ profit and the other at $x\\%$ loss:',
        '- Profit on item 1: $+\\frac{x}{100} C$.\n- Loss on item 2: $-\\frac{x}{100} C$.',
        'Total net change is $+\\frac{x}{100} C - \\frac{x}{100} C = 0$. The overall transaction results in **$0\\%$ net profit/loss (breakeven)**.',
        'Students who memorize the formula blindly see "$20\\%$ profit and $20\\%$ loss" and mistakenly select "$4\\%$ loss" because they failed to check if the problem stated equal $SP$ or equal $CP$.',
      ],
      callout: {
        type: 'warning',
        title: 'Always Check SP vs CP',
        content:
          'Equal Selling Price = Net Loss of $(x/10)^2\\%$.\nEqual Cost Price = Exactly $0\\%$ (No profit, no loss).',
      },
    },
    {
      id: 'sec-harmonic-mean-speed',
      title: 'Average Speed on Equal Distance: Harmonic vs. Arithmetic Mean',
      lead: 'Average speed is total distance divided by total time, not the average of two numbers.',
      paragraphs: [
        'If a commuter travels distance $D$ at speed $v_1$ and returns over the same distance $D$ at speed $v_2$:',
        'Total distance is $2D$. Time out is $D / v_1$. Time back is $D / v_2$.\n$$\\text{Total Time} = D \\left(\\frac{1}{v_1} + \\frac{1}{v_2}\\right) = D \\left(\\frac{v_1 + v_2}{v_1 v_2}\\right)$$',
        '$$\\text{Average Speed} = \\frac{2D}{\\text{Total Time}} = \\frac{2 v_1 v_2}{v_1 + v_2}$$',
        '**Why the arithmetic average fails**: Because the traveler is moving slower at speed $v_2$, they spend **more time** traveling at the slower speed. Average speed is weighted by time spent, pulling the average down toward the slower speed.',
      ],
    },
  ],

  workedExample: {
    id: 'wex-cm070-l03',
    title: 'Worked Example: Round Trip Average Speed Calculation',
    context: 'Mathematical auditing of campus placement aptitude shortcuts.',
    scenario:
      'A delivery driver travels 60 km to a warehouse at 60 km/h and returns along the same 60 km route at 20 km/h. Calculate the true average speed and compare with the arithmetic mean.',
    steps: [
      {
        stepNumber: 1,
        title: 'Calculate travel times',
        action: 'Divide distance by speed for each leg.',
        explanation: 'Time outward = $60 / 60 = 1$ hour. Time returning = $60 / 20 = 3$ hours.',
        codeOrStructure: `t1 = 60 / 60 = 1.0 h; t2 = 60 / 20 = 3.0 h`,
        expectedOutcome: 'Total travel time = 4.0 hours.',
      },
      {
        stepNumber: 2,
        title: 'Compute exact average speed',
        action: 'Divide total distance by total time.',
        explanation: 'Total distance is $60 + 60 = 120$ km. Average speed = $120 / 4 = 30$ km/h.',
        codeOrStructure: `v_avg = 120 / 4 = 30 km/h`,
        expectedOutcome: 'True average speed = 30 km/h.',
      },
      {
        stepNumber: 3,
        title: 'Verify against harmonic formula and contrast with arithmetic mean',
        action: 'Evaluate (2 * 60 * 20) / (60 + 20).',
        explanation: 'Harmonic formula gives $2400 / 80 = 30$ km/h. Arithmetic mean $(60 + 20) / 2 = 40$ km/h introduces a 33% error!',
        codeOrStructure: `Harmonic: (2 * 60 * 20) / 80 = 30; Arithmetic: 80 / 2 = 40 (WRONG)`,
        expectedOutcome: 'Harmonic formula validated; arithmetic error demonstrated.',
      },
    ],
    takeaway:
      'Equal distance journeys require the harmonic mean formula $2 v_1 v_2 / (v_1 + v_2)$. The arithmetic mean is valid only when time intervals are equal.',
  },

  misconceptions: [
    {
      id: 'misc-cm070-l03-1',
      misconception: 'If a problem mentions equal profit and loss percentages, there is always a loss.',
      reality:
        'A net loss occurs ONLY when Selling Prices are equal. When Cost Prices are equal, the net outcome is exactly 0% (breakeven).',
      whyItMatters:
        'This is the single most common trick question in campus recruitment aptitude exams.',
    },
    {
      id: 'misc-cm070-l03-2',
      misconception: 'The average of speeds is always (v1 + v2) / 2.',
      reality:
        'Average speed is defined as Total Distance / Total Time. When distances are equal, the harmonic mean $2 v_1 v_2 / (v_1 + v_2)$ must be used.',
      whyItMatters:
        'Using the arithmetic mean always overestimates average speed when distances are equal.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm070-l03',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: SP vs CP Distraction Trap',
    prompt:
      'Two bicycles are purchased for $5,000 each. One is sold at 15% profit and the other at 15% loss. What is the net percentage outcome on the entire deal?',
    options: [
      {
        id: 'opt-a',
        text: '2.25% loss',
        isCorrect: false,
        explanation: 'Incorrect. The 2.25% loss rule applies only when Selling Prices are equal.',
      },
      {
        id: 'opt-b',
        text: '0% (No profit, no loss)',
        isCorrect: true,
        explanation:
          'Correct! The bicycles were purchased for equal Cost Price ($CP_1 = CP_2 = $5,000). The $750 profit on bike 1 exactly offsets the $750 loss on bike 2, resulting in a net profit/loss of exactly 0%.',
      },
      {
        id: 'opt-c',
        text: '1.5% loss',
        isCorrect: false,
        explanation: 'Incorrect.',
      },
      {
        id: 'opt-d',
        text: '2.25% profit',
        isCorrect: false,
        explanation: 'Incorrect.',
      },
    ],
    hint: 'Were the bicycles bought for the same price or sold for the same price?',
    evidenceNote:
      'Verifies the learner distinguishes between equal cost price and equal selling price conditions.',
    version: '1.0.0',
    answerKeyRevision: 'cm070-l03-chk-v1',
  },

  independentPractice: {
    id: 'prac-cm070-l03',
    title: 'Independent Practice: Calculating Round Trip Average Speed',
    scenario:
      'A student cycles to college at 12 km/h and returns along the same route at 24 km/h.',
    prompt:
      'What was the student average speed for the entire round trip?',
    options: [
      {
        id: 'opt-prac-a',
        text: '16 km/h',
        isCorrect: true,
        explanation:
          'Correct! Because the distances are equal, average speed is the harmonic mean: (2 × 12 × 24) / (12 + 24) = 576 / 36 = 16 km/h.',
      },
      {
        id: 'opt-prac-b',
        text: '18 km/h',
        isCorrect: false,
        explanation: 'Incorrect. 18 km/h is the naive arithmetic average (12 + 24) / 2.',
      },
      {
        id: 'opt-prac-c',
        text: '15 km/h',
        isCorrect: false,
        explanation: 'Incorrect.',
      },
      {
        id: 'opt-prac-d',
        text: '20 km/h',
        isCorrect: false,
        explanation: 'Incorrect.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Recognizes that equal route distances require the harmonic mean formula.',
        'Applies $2 v_1 v_2 / (v_1 + v_2)$.',
        'Computes $576 / 36 = 16$ km/h correctly.',
      ],
      evidenceMethod: 'average_speed_harmonic_mean_calculation',
      targetDepth: 'Applied harmonic mean computation and rate analysis',
    },
    evidenceNote:
      'Assesses independent calculation of average speed using the harmonic mean.',
    version: '1.0.0',
    rubricRevision: 'cm070-l03-prac-v1',
  },

  recap: {
    summaryPoints: [
      'Selling two items at the same Selling Price with $x\\%$ profit and $x\\%$ loss yields an overall net loss of $(x/10)^2\\%$.',
      'Buying two items at the same Cost Price with $x\\%$ profit and $x\\%$ loss yields exactly $0\\%$ net change.',
      'Average speed for equal distance round trips is the harmonic mean $2 v_1 v_2 / (v_1 + v_2)$.',
      'Always verify prerequisite conditions before executing shorthand recruitment formulas.',
    ],
    deliberatePracticePrompt:
      'A trader sells two laptops for $24,000 each, one at 20% gain and the other at 20% loss. Calculate the net loss amount in dollars ($24,000 / 1.20 + 24,000 / 0.80 - 48,000$).',
    nextSuggestedOutcome: {
      id: 'CM-040-L01',
      title: 'Distinguish processes, threads and programs',
      status: 'published',
    },
  },
}
