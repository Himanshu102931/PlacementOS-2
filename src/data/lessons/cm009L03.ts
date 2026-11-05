import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM009_L03: LessonDefinition = {
  metadata: {
    id: 'CM-009-L03',
    moduleId: 'CM-009',
    moduleTitle: 'Numeracy and percentages',
    competencyId: 'MATH-01',
    competencyTitle: 'Explain percentage change and percentage points',
    title: 'Percentage Change and Percentage Points',
    family: 'Mathematics',
    level: 'Absolute Beginner',
    estimatedMinutes: 15,
    estimatedMinutesLabel: '12–15 minutes (estimated)',
    prerequisites: [
      {
        id: 'PREREQ-MATH-BASIC',
        title: 'Basic fractions, decimals, and proportions',
        status: 'satisfied',
        detail: 'Understanding how fractions convert to decimals and percentages by multiplying by 100.',
      },
    ],
    learningObjectives: [
      'Calculate percentage change using the standard formula $\\frac{\\text{New} - \\text{Old}}{\\text{Old}} \\times 100\\%$.',
      'Select the correct denominator (always the baseline/original value, never the final value).',
      'Distinguish between relative percentage change (\\%) and absolute percentage points (pp).',
      'Identify edge cases, including why percentage change is mathematically undefined when the original value is zero.',
      'Interpret quantitative data and placement exam statistics accurately without common wording traps.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm009l03-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-009-L03',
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
        title: 'National Council of Teachers of Mathematics (NCTM): Quantitative Reasoning Standards',
        url: 'https://www.nctm.org/standards/',
        note: 'Authoritative standards on ratio, proportion, and percentage relationships.',
      },
      {
        title: 'US Bureau of Labor Statistics: How to Calculate and Interpret Percentage Changes',
        url: 'https://www.bls.gov/cpi/factsheets/percentage-changes.htm',
        note: 'Statistical guide differentiating index points, percentage points, and relative changes.',
      },
    ],
  },

  epigraph: {
    quote: 'A shift of one percentage point in an interest rate can mean a twenty percent increase in borrowing costs. Precision in mathematical language is not pedantry; it is numeracy.',
    citation: 'Quantitative Analysis & Mathematical Literacy Maxim',
  },

  why: {
    context:
      'In technical interviews, placement aptitude exams, and software performance monitoring, percentage calculations appear constantly. The most frequent error is conflating a change in percentage points with a relative percentage change. Saying an error rate "rose by 2%" when it actually climbed from 2% to 4% understates the failure rate by a factor of fifty (it actually doubled, an increase of 100%!).',
    importance:
      'Engineers must communicate metric shifts with mathematical rigor. Knowing which denominator to select and distinguishing percentage points from percentage change prevents catastrophic misinterpretations in system reliability and business benchmarks.',
    successCriteria: [
      'Accurately apply the percentage change formula with the original value as denominator.',
      'Differentiate when to report percentage points (pp) versus relative percentage change (%).',
      'Correctly recognize that a percentage change from zero is mathematically undefined.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Converting fractions to decimals (e.g., $1/4 = 0.25$).',
      'Converting decimals to percentages by multiplying by 100 (e.g., $0.25 \\times 100\\% = 25\\%$) and basic subtraction with negative numbers.',
    ],
    reassurance:
      'We review every calculation from the ground up with clean, step-by-step arithmetic. You do not need advanced calculus or algebra—only disciplined attention to the baseline denominator.',
  },

  sections: [
    {
      id: 'sec-proportions-review',
      title: '1. Foundations: Fractions, Decimals, and Percentages',
      lead: 'A percentage is simply a fraction whose denominator is standardized to 100.',
      paragraphs: [
        'The word "percent" originates from the Latin *per centum*, meaning "by the hundred." A proportion compares a part to a whole. When we say $25\\%$, we mean the ratio $\\frac{25}{100}$, which equals the decimal $0.25$.',
        'To express any fractional change as a percentage, we calculate the ratio of change and multiply by $100\\%$. The crucial mathematical question is always: *a ratio relative to what?*',
      ],
      keyTerms: [
        {
          term: 'Proportion',
          definition: 'A mathematical relationship comparing a part or subset to a complete baseline whole.',
        },
        {
          term: 'Percentage',
          definition: 'A rate, number, or amount in each hundred, written with the % symbol.',
        },
      ],
    },
    {
      id: 'sec-percentage-change-formula',
      title: '2. The Percentage Change Formula and Denominator Selection',
      lead: 'Percentage change measures the relative growth or shrinkage compared to the original baseline.',
      paragraphs: [
        'To calculate the percentage change between an original (old) value and a new value, we use the formula:\n$$\\text{Percentage Change} = \\frac{\\text{New Value} - \\text{Original Value}}{\\text{Original Value}} \\times 100\\%$$',
        'Notice the denominator: it is ALWAYS the original baseline value! A common beginner mistake is placing the new value in the denominator. Doing so completely distorts the rate of change.',
        'If $\\text{New} > \\text{Original}$, the numerator is positive, representing a percentage increase. If $\\text{New} < \\text{Original}$, the numerator is negative, representing a percentage decrease.',
      ],
      keyTerms: [
        {
          term: 'Percentage Change',
          definition: 'The relative difference between an original value and a new value, expressed as a percentage of the original value.',
        },
        {
          term: 'Baseline Denominator',
          definition: 'The original value from which change is measured, which must sit in the denominator of the change formula.',
        },
      ],
      callout: {
        type: 'analogy',
        title: 'Analogy: The Starting Line vs. The Finish Line',
        content:
          'Imagine measuring how far a runner has progressed during a race. You measure the distance traveled relative to the starting line, not relative to where they happen to be standing right now.',
        limitation:
          'Crucial limitation: Distance in physical space is always positive, but in percentage calculations, change can be negative (shrinkage or decline) or positive (growth). The formula handles direction through signed arithmetic.',
      },
    },
    {
      id: 'sec-percentage-points-vs-change',
      title: '3. Percentage Points ($pp$) vs. Percentage Change (\\%)',
      lead: 'When comparing two quantities that are already expressed as percentages, there are two completely different ways to describe the difference.',
      paragraphs: [
        'Consider an interest rate or exam pass rate that rises from $4\\%$ to $5\\%$.',
        'Method 1: Percentage Points ($pp$). This is the simple arithmetic difference between the two percentages:\n$$\\text{Percentage Points} = 5\\% - 4\\% = +1.0\\text{ pp}$$',
        'Method 2: Relative Percentage Change (\\%). This measures the proportional growth of the rate itself, using the standard formula with the original rate in the denominator:\n$$\\text{Percentage Change} = \\frac{5 - 4}{4} \\times 100\\% = \\frac{1}{4} \\times 100\\% = +25.0\\%$$',
        'Both numbers are true, but they describe different facts! The rate increased by $1$ percentage point, but the cost of borrowing grew by $25\\%$. Never use the words interchangeably. Furthermore, note that a relative change in a percentage rate is distinct from a change in absolute underlying headcount: if the candidate pool changes size, calculating the total number of qualified students requires multiplying the rate by the absolute population.',
      ],
      keyTerms: [
        {
          term: 'Percentage Points (pp)',
          definition: 'The simple arithmetic difference between two percentage values (New% − Old%).',
        },
        {
          term: 'Relative Percentage Change',
          definition: 'The proportional change of a percentage value relative to its original base ([(New% − Old%) / Old%] × 100%).',
        },
      ],
    },
    {
      id: 'sec-zero-baseline-edge-cases',
      title: '4. Edge Cases: Zero Starting Values and Asymmetry',
      lead: 'Percentage change is mathematically undefined when the original baseline value is zero.',
      paragraphs: [
        'Suppose a server has $0$ downtime hours in January and $5$ downtime hours in February. What is the percentage increase in downtime? If we attempt to use the formula:\n$$\\frac{5 - 0}{0} \\times 100\\% = \\frac{5}{0} \\times 100\\%$$',
        'Division by zero is mathematically undefined! It is impossible to calculate a percentage change when starting from zero. In professional reporting, you must state: "Downtime increased by 5 hours (percentage change is undefined because initial value is zero)."',
        'Another critical property is percentage asymmetry: a $50\\%$ decrease followed by a $50\\%$ increase does NOT bring you back to where you started! If $100 drops by $50\\%$, you have $50. If $50 increases by $50\\%$, you gain $25, reaching only $75.',
      ],
    },
  ],

  diagram: {
    id: 'dia-cm009-percentage-scale',
    type: 'ascii-flow',
    title: 'Figure 9.1 — Percentage Points vs. Relative Percentage Change',
    caption:
      'Comparison showing the arithmetic gap (percentage points) on the linear scale versus the proportional expansion (percentage change) relative to the baseline.',
    ariaLabel:
      'Visual scale comparing an increase from 4% to 5%, illustrating a 1 percentage point linear gap alongside a 25% relative expansion from the base.',
    plateLabelEditorial: 'Plate 9.1 — Proportion, Absolute Gap, and Relative Rate of Change',
  },

  workedExample: {
    id: 'ex-percentage-calculations',
    title: 'Worked Example: Three Real-World Data Interpretation Scenarios',
    context:
      'We will solve three standard quantitative scenarios covering increase, decrease, and percentage points.',
    scenario:
      'Scenario A: Company revenue grows from $40M to $50M.\nScenario B: Cloud compute cost decreases from $80/mo to $60/mo.\nScenario C: College placement pass rate increases from 80% to 88%.',
    steps: [
      {
        stepNumber: 1,
        title: 'Scenario A: Revenue Growth (Percentage Increase)',
        action: 'Calculate percentage change from 40 to 50.',
        explanation:
          'Formula: $[(\\text{New} - \\text{Old}) / \\text{Old}] \\times 100\\%$.\nNumerator: $50 - 40 = 10$.\nDenominator: $40$ (the original baseline).\nCalculation: $(10 / 40) \\times 100\\% = 0.25 \\times 100\\% = +25.0\\%$.',
        codeOrStructure: '((50 - 40) / 40) * 100 = +25.0%',
        expectedOutcome: 'Revenue increased by +25.0%.',
      },
      {
        stepNumber: 2,
        title: 'Scenario B: Cost Reduction (Percentage Decrease)',
        action: 'Calculate percentage change from 80 to 60.',
        explanation:
          'Numerator: $60 - 80 = -20$.\nDenominator: $80$ (the original baseline, NOT 60!).\nCalculation: $(-20 / 80) \\times 100\\% = -0.25 \\times 100\\% = -25.0\\%$.',
        codeOrStructure: '((60 - 80) / 80) * 100 = -25.0%',
        expectedOutcome: 'Cost decreased by 25.0% (percentage change is -25.0%).',
      },
      {
        stepNumber: 3,
        title: 'Scenario C: Placement Rate (Percentage Points vs. Relative Change)',
        action: 'Calculate both percentage points and relative percentage change from 80% to 88%.',
        explanation:
          '1. Percentage Points: $88\\% - 80\\% = +8.0\\text{ pp}$.\n2. Relative Percentage Change: $[(88 - 80) / 80] \\times 100\\% = (8 / 80) \\times 100\\% = +10.0\\%$.',
        codeOrStructure: 'pp = 88 - 80 = +8 pp | pct_change = (8 / 80) * 100 = +10.0%',
        expectedOutcome: 'Placement rate grew by 8.0 percentage points, representing a 10.0% relative increase.',
      },
    ],
    takeaway:
      'Always check the denominator before dividing. For rate changes, always report both the percentage point gap and the relative percentage change to give the complete truth.',
  },

  misconceptions: [
    {
      id: 'misc-cm009-1',
      misconception: 'If a quantity falls by 20% and then rises by 20%, it returns to its starting value.',
      reality:
        'Because the decrease reduces the baseline for the second calculation, the 20% gain applies to a smaller number. Example: $100 - 20\\% = 80$. Then $80 + 20\\% = 96$ (not 100!). You end up 4% below your start.',
      whyItMatters:
        'Financial analysis, stock portfolio returns, and algorithm complexity benchmarks fail if asymmetry is ignored.',
    },
    {
      id: 'misc-cm009-2',
      misconception: 'A change from 2% to 4% is a 2% increase.',
      reality:
        'It is a 2 percentage point (pp) increase, but in relative terms, the value doubled—meaning a 100% relative percentage increase.',
      whyItMatters:
        'Confusing percentage points with percentage change distorts risk and performance evaluations by orders of magnitude.',
    },
    {
      id: 'misc-cm009-3',
      misconception: 'You can calculate percentage change when starting from zero.',
      reality:
        'Any formula dividing by zero is mathematically undefined. You cannot have a percentage increase from a baseline of zero.',
      whyItMatters:
        'In data science and automated dashboard alerts, unhandled division by zero crashes scripts or outputs invalid `NaN` or `Infinity` values.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm009-l03',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-03',
    title: 'Guided Understanding Check: Pass Rates and Rate Shifts',
    prompt:
      'In an engineering college, the placement exam qualification rate rose from 50% last year to 60% this year.\n\nWhich statement correctly reports both the percentage point difference and the relative percentage change?',
    codeSnippet: 'Last year rate: 50%\nThis year rate: 60%\n\nHow should this change be reported?',
    options: [
      {
        id: 'opt-a',
        text: 'The rate increased by 10% and by 10 percentage points.',
        isCorrect: false,
        explanation:
          'Incorrect: Conflates percentage points with relative percentage change. While the percentage point gap is 60 - 50 = 10 pp, the relative change is (10 / 50) * 100% = +20%, not 10%.',
      },
      {
        id: 'opt-b',
        text: 'The rate increased by 10 percentage points, representing a 20% relative percentage increase.',
        isCorrect: true,
        explanation:
          'Correct! The difference in percentage points is 60 - 50 = 10 pp. The relative percentage change is [(60 - 50) / 50] * 100% = (10 / 50) * 100% = +20%. Perfect calculation!',
      },
      {
        id: 'opt-c',
        text: 'The rate increased by 10 percentage points, representing a 16.7% relative percentage increase.',
        isCorrect: false,
        explanation:
          'Incorrect: This used the new value (60) in the denominator: (10 / 60) * 100% = 16.7%. The denominator must ALWAYS be the original baseline value (50).',
      },
      {
        id: 'opt-d',
        text: 'Percentage change cannot be calculated because both values are already percentages.',
        isCorrect: false,
        explanation:
          'Incorrect: Relative percentage change can be calculated for percentages just as for any other numeric quantity, provided the baseline is non-zero.',
      },
    ],
    hint: 'First find the simple subtraction: 60 - 50. Then apply the percentage change formula with 50 in the denominator: (10 / 50) * 100%.',
    evidenceNote:
      'Educational Check: Formative self-check evaluated in memory for immediate feedback. Does not award persistent mastery credit or modify stored evidence.',
  },

  independentPractice: {
    id: 'prac-cm009-l03',
    version: '1.0.0',
    rubricRevision: '2026-11-03',
    title: 'Independent Practice: Critical Audit of a Metric Report',
    scenario:
      'A municipal tech report states:\n"Unemployment among junior developers rose from 5.0% in Q1 to 6.0% in Q2, representing an increase of only 1%."\n\nYou are asked to peer-review this release for technical accuracy.',
    codeSnippet: 'Q1 Rate: 5.0%\nQ2 Rate: 6.0%\nClaimed increase: "1%"',
    prompt:
      'What is factually misleading about the claim "an increase of only 1%", and what are the exact mathematically accurate figures?',
    options: [
      {
        id: 'p-opt-a',
        text: 'The report conflated percentage points with percentage change. The rate rose by 1.0 percentage point (pp), but the relative increase in unemployment was actually 20.0% ((1.0 / 5.0) * 100%). Calling it a "1% increase" downplays the surge by a factor of 20.',
        isCorrect: true,
        explanation:
          'Correct! The arithmetic difference is 6.0 - 5.0 = 1.0 percentage point. However, the relative increase in unemployed junior developers is (1.0 / 5.0) * 100% = +20.0%. Stating "1%" masks a serious 20% spike in joblessness.',
      },
      {
        id: 'p-opt-b',
        text: 'The report was correct because any subtraction of percentages yields a percentage.',
        isCorrect: false,
        explanation:
          'Incorrect: Subtracting two percentages produces percentage points (pp), not a relative percentage change.',
      },
      {
        id: 'p-opt-c',
        text: 'The report should have divided by 6.0% to calculate a 16.7% percentage change.',
        isCorrect: false,
        explanation:
          'Incorrect: The denominator must be the initial Q1 rate (5.0%), never the final Q2 rate.',
      },
      {
        id: 'p-opt-d',
        text: 'The calculation is undefined because percentages cannot exceed 100%.',
        isCorrect: false,
        explanation:
          'Incorrect: Neither value exceeds 100%, and the baseline is non-zero, making the calculation fully defined.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Identifies the linguistic and mathematical error of stating a percentage point gap as a relative percentage change.',
        'Accurately calculates the percentage point change: 6.0% − 5.0% = 1.0 pp.',
        'Accurately calculates the relative percentage change: (1.0 / 5.0) × 100% = +20.0%.',
      ],
      evidenceMethod: 'Unfamiliar worked response with conceptual justification rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Educational Practice: Evaluated in memory for learner self-reflection. Verified independent evidence is recorded through persistent local events in later milestones.',
  },

  recap: {
    summaryPoints: [
      'Percentage change measures relative shift: $[(\\text{New} - \\text{Old}) / \\text{Old}] \\times 100\\%$.',
      'The denominator must always be the original baseline value.',
      'Percentage points (pp) measure the simple arithmetic difference between two percentage numbers.',
      'Relative percentage change (%) measures how much a rate grew or shrank compared to its original size.',
      'When the original baseline is zero, percentage change is mathematically undefined (division by zero).',
      'Percentage changes are asymmetric: a 50% drop followed by a 50% gain leaves you at 75% of your starting value.',
    ],
    deliberatePracticePrompt:
      'Find a recent news headline or quarterly report discussing interest rates, inflation, or survey results. Check whether they used "percent" or "percentage points". Recalculate the relative percentage change yourself using the original base.',
    nextSuggestedOutcome: {
      id: 'CM-009-L04',
      title: 'Analyze ratios, rates, and unit conversions',
      status: 'Planned Outcome',
    },
  },
}
