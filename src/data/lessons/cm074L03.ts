import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM074_L03: LessonDefinition = {
  metadata: {
    id: 'CM-074-L03',
    moduleId: 'CM-074',
    moduleTitle: 'Mock screening strategy',
    competencyId: 'APT-05',
    competencyTitle: 'Plan aptitude and coding time allocation',
    title: 'Strategic Assessment Pacing: Section Budgeting, The 3-Pass Triage, and Negative Marking',
    family: 'Placement',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-074-L02',
        title: 'Post-Assessment Error Taxonomy: Honest Scoring, Error Logging, and Targeted Remediation',
        status: 'satisfied',
        detail: 'Error analysis and time pressure diagnosis.',
      },
    ],
    learningObjectives: [
      'Calculate baseline seconds-per-question budgets for mixed assessments (Aptitude, Verbal, Reasoning, and Coding).',
      'Implement the 3-Pass Triage Strategy: Pass 1 (Immediate Wins), Pass 2 (Standard Work), and Pass 3 (Time-boxed Challenges).',
      'Apply mathematically sound guessing strategies under negative marking regimes (e.g., -0.25 penalty vs. unpenalized guessing).',
      'Prevent the "Sunk Cost Trap": learn when to cut losses on a stubborn problem before it destroys subsequent sections.',
      'Construct a customized time-management blueprint for a typical 90-minute multi-section campus recruitment test.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm074l03-v2',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-074-L03',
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
        title: 'Educational Testing Service (ETS). Test-Taking Strategies and Pacing Research',
        url: 'https://www.ets.org/gre/test-takers/general-test/prepare/test-taking-strategies.html',
        note: 'Empirical data on the efficacy of multi-pass pacing versus sequential linear progression.',
      },
      {
        title: 'Tversky, A. & Kahneman, D. (1981). The framing of decisions and the psychology of choice',
        url: 'https://doi.org/10.1126/science.7455683',
        note: 'Analysis of loss aversion, sunk cost fallacy, and decision-making under risk.',
      },
    ],
  },

  epigraph: {
    quote: 'In a timed assessment, an easy question and an impossible question carry the exact same point value. Spend your time where the points live.',
    citation: 'Competitive Strategy Maxim',
  },

  why: {
    context:
      'A typical campus recruitment test lasts 90 to 120 minutes and combines 40 to 60 multiple-choice questions (Quantitative, Logical, Verbal) with 1 or 2 hands-on coding challenges. Thousands of technically capable candidates fail every year because they get stubborn on a single difficult algebra or logic question, waste 14 minutes on it, run out of time, and never even read the easy coding problem that was worth 30 points.',
    importance:
      'Time management is not an afterthought; it is an active algorithmic strategy. In an exam room, time is your most constrained resource. Knowing how to budget seconds per question, execute the 3-pass triage method, and navigate negative marking separates candidates who pass comfortably from those who leave points on the table.',
    successCriteria: [
      'Calculate time budgets per section and per question.',
      'Execute the 3-Pass Triage Strategy on a simulated test.',
      'Decide whether to guess or omit based on mathematical expected value under negative marking.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic arithmetic calculations (averages, fractions, percentages).',
      'Probability concepts (expected value of a random choice).',
    ],
    reassurance:
      'You do not have to solve every single question to pass. Most company cutoffs range from 60% to 75%. Strategic skipping is a sign of high intelligence, not weakness.',
  },

  sections: [
    {
      id: 'sec-section-budgeting-breakdown',
      title: '1. Section Budgeting: Calculating Seconds Per Question',
      lead: 'Never start a test without an explicit pacing blueprint based on section counts.',
      paragraphs: [
        'Consider a standard 90-minute (5,400 seconds) campus exam with 3 sections:',
        '- **Section A (Verbal & Reading)**: 20 questions in 20 minutes $\\rightarrow$ **60 seconds per question**.',
        '- **Section B (Logical & Quantitative)**: 25 questions in 35 minutes $\\rightarrow$ **84 seconds per question**.',
        '- **Section C (Hands-on Coding)**: 2 coding questions in 35 minutes $\\rightarrow$ **17.5 minutes per problem**.',
        '**The Emergency Buffer Rule**: Always budget a 3-minute emergency buffer per section. For Section B (35 minutes), plan for 32 minutes of active work and 3 minutes for review. This prevents panic when the clock hits the final countdown.',
      ],
      tables: [
        {
          id: 'tbl-cm074-l03-time-blueprint',
          caption: 'Sample 90-Minute Assessment Time Allocation Blueprint',
          headers: ['Section Name', 'Question Count', 'Total Time', 'Target Time Per Question', 'Buffer Time'],
          rows: [
            ['Verbal Ability', '20 MCQs', '20 minutes', '50–60 seconds', '2 minutes'],
            ['Logical Reasoning & Quant', '25 MCQs', '35 minutes', '75–80 seconds', '3 minutes'],
            ['Hands-on Coding (2 problems)', '2 Coding Tasks', '35 minutes', '15–16 minutes each', '3 minutes'],
            ['Total Assessment', '47 Tasks', '90 minutes', '—', '8 minutes total'],
          ],
        },
      ],
    },
    {
      id: 'sec-the-three-pass-triage',
      title: '2. The 3-Pass Triage Strategy',
      lead: 'Never solve questions in rigid sequential order from #1 to #40. Sweep through in three strategic passes.',
      paragraphs: [
        'Linear progression (doing 1, then 2, then 3 without skipping) is the #1 cause of exam failure. What if question 4 is an impossible puzzle designed to burn your clock, while questions 35-40 are 10-second cakewalks? Use the **3-Pass Triage Method**:',
        '1. **Pass 1: Low-Hanging Fruit (The Sprint)**: Scan each question. If you immediately recognize the pattern and can solve it in under 45 seconds, solve it and lock in the points. If not, **flag it and move on immediately** (spend $\\le 15$ seconds deciding).',
        '2. **Pass 2: The Medium Grind (The Core Work)**: Return to flagged questions that require standard calculation or step-by-step deduction (problems you know how to do, but take 90-120 seconds). Work steadily through these.',
        '3. **Pass 3: High-Friction Challenges & Review**: With remaining buffer time, tackle the stubborn multi-step puzzles, or review your calculations. If time expires, you have already secured all the easy and medium points in the test!',
      ],
    },
    {
      id: 'sec-negative-marking-math',
      title: '3. The Mathematics of Negative Marking and Guessing',
      lead: 'Whether to guess depends strictly on mathematical expected value, penalty rates, and risk constraints.',
      paragraphs: [
        'Exams have two distinct scoring policies:',
        '1. **No Negative Marking (+1 correct, 0 wrong)**: In this policy, an omitted question is identical to an incorrect answer. In the final seconds of a section, making educated or random guesses on all remaining questions has a strictly positive expected gain. You should never leave questions blank when there is zero penalty.',
        '2. **Negative Marking (Variable Penalties)**: Penalty rates differ across test providers and examination formats (e.g., -0.25, -0.33, or -0.50). Let us calculate the **Expected Value (EV)** under a standard +1.0 / -0.25 regime and compare it with the theoretical break-even rate:',
        '   - **Break-Even Penalty Rate**: For a 4-choice question with +1.0 for a correct answer, the mathematically neutral break-even penalty is $-\\frac{1}{3}$ ($-0.333...$ marks): $EV = (\\frac{1}{4} \\times 1) + (\\frac{3}{4} \\times -\\frac{1}{3}) = 0.25 - 0.25 = 0.0$. A $-0.25$ penalty is the neutral break-even rate for a **5-choice** question: $(\\frac{1}{5} \\times 1) + (\\frac{4}{5} \\times -0.25) = 0.20 - 0.20 = 0.0$.',
        '   - **Blind Guess on 4 Choices with -0.25 Penalty**: $EV = (\\frac{1}{4} \\times 1) + (\\frac{3}{4} \\times -0.25) = 0.25 - 0.1875 = \\mathbf{+0.0625}$ marks ($+\\frac{1}{16}$). While technically positive on average, blind guessing carries high variance on short tests and risks violating sectional accuracy thresholds.',
        '   - **1 Option Decisively Eliminated (3 remain)**: $EV = (\\frac{1}{3} \\times 1) + (\\frac{2}{3} \\times -0.25) = 0.3333 - 0.1667 = \\mathbf{+0.1667}$ marks ($+\\frac{1}{6}$). Statistical advantage improves substantially.',
        '   - **2 Options Decisively Eliminated (50/50)**: $EV = (\\frac{1}{2} \\times 1) + (\\frac{1}{2} \\times -0.25) = 0.50 - 0.125 = \\mathbf{+0.375}$ marks ($+\\frac{3}{8}$). High statistical payoff.',
        '   - **Real-World Strategic Constraints**: Never apply a naive guessing formula blindly without knowing the actual scoring model. Real assessments introduce non-linear constraints: sectional cutoff minimums, percentile ranking penalties for high error rates, adaptive test engines where consecutive errors downgrade question difficulty, and penalties up to -0.50 or -1.0. If you are close to a critical qualifying threshold or uncertain of the exact penalty rules, minimizing unforced negative marks is often essential.',
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm074-l03-triage-simulation',
    title: 'Executing the 3-Pass Triage Strategy on a 10-Question Section',
    context: 'Managing time in a 15-minute quantitative section.',
    scenario: '10 questions, 15 minutes (900 seconds). Q1-Q3 are medium (90s each), Q4 is a brutal 6-minute puzzle, Q5-Q8 are easy 30-second questions, Q9-Q10 are medium.',
    steps: [
      {
        stepNumber: 1,
        title: 'Pass 1: Scan and grab easy wins',
        action: 'First pass through Q1-Q10',
        explanation: 'Q1-Q3 flagged for Pass 2 (spend 15s each = 45s). Q4 recognized as heavy trap -> flagged for Pass 3 (spend 15s). Q5, Q6, Q7, Q8 are easy arithmetic: solved immediately in 30s each = 120s! Total time spent: 180s (3 minutes). Score: 4 points secured, 12 minutes remain!',
        codeOrStructure: 'Pass 1 complete: 4 points banked, 12 minutes left',
        expectedOutcome: 'High momentum and zero panic',
      },
      {
        stepNumber: 2,
        title: 'Pass 2: Solve medium problems systematically',
        action: 'Work flagged questions Q1, Q2, Q3, Q9, Q10',
        explanation: 'Solve Q1, Q2, Q3 in 90s each = 270s (4.5 mins). Solve Q9, Q10 in 90s each = 180s (3 mins). Total time spent: 7.5 mins. Score: 4 + 5 = 9 points banked! Time remaining: 4.5 minutes.',
        codeOrStructure: 'Pass 2 complete: 9/10 points banked, 4.5 mins left',
        expectedOutcome: '90% of section conquered',
      },
      {
        stepNumber: 3,
        title: 'Pass 3: Time-box the heavy question Q4',
        action: 'Spend remaining 4.5 minutes on Q4',
        explanation: 'Now you can work on the brutal Q4 with zero stress, knowing you already have 9/10 points secured! If you solve it, you get 10/10. If you run out of time, you still score 90% (easily beating any company cutoff).',
        codeOrStructure: 'Final score: 9/10 or 10/10',
        expectedOutcome: 'Maximum possible score achieved',
      },
    ],
    takeaway: 'Triage ensures you never run out of time on easy questions because they are solved in the first 3 minutes.',
  },

  misconceptions: [
    {
      id: 'misc-cm074-l03-must-solve-in-order',
      misconception: 'Good students solve test questions in sequential order from question 1 to question 40.',
      reality: 'Test designers intentionally place time-sink trap questions early in exams to trigger panic and clock exhaustion. Top performers skip and triage ruthlessly.',
      whyItMatters: 'Linear progression guarantees running out of time on easy questions at the end.',
    },
    {
      id: 'misc-cm074-l03-never-guess-with-penalty',
      misconception: 'If there is negative marking, you should never guess under any circumstances.',
      reality: 'If you can eliminate 2 out of 4 options, a 50/50 guess has a positive expected value of +0.375 points. Over 10 such questions, guessing gains an average of ~3.75 net points compared to leaving them blank!',
      whyItMatters: 'Refusing to make educated guesses on 50/50 eliminations surrenders free statistical points.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm074-l03',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Mathematical Expected Value of Educated Guessing',
    prompt:
      'In a placement exam with 4-choice questions, correct answers award `+1.0` mark, and incorrect answers penalize `-0.25` mark.\n\nOn a question about graph algorithms, you are 100% certain that options (A) and (B) are impossible, leaving you to choose between (C) and (D). You have no further clues.\n\nWhat is the **mathematical expected value** of guessing between (C) and (D), and what should you do?',
    options: [
      {
        id: 'opt-a',
        text: 'Expected value is **+0.375 marks**; you should make the guess because the statistical reward heavily outweighs the penalty.',
        isCorrect: true,
        explanation:
          'Correct! Probability of picking the correct answer is 1/2 (50%). Probability of incorrect is 1/2 (50%). Expected Value = (0.5 * +1.0) + (0.5 * -0.25) = 0.50 - 0.125 = +0.375 marks. Because the expected value is positive (+0.375), guessing under a 50/50 elimination provides a strong statistical advantage over leaving it blank (0.0 marks), assuming no special sectional accuracy constraints apply.',
      },
      {
        id: 'opt-b',
        text: 'Expected value is 0.0 marks; it makes no statistical difference.',
        isCorrect: false,
        explanation: 'Incorrect: 0.0 expected value occurs on a blind 5-choice question with a -0.25 penalty, or a 4-choice question with a -1/3 penalty, not a 50/50 elimination.',
      },
      {
        id: 'opt-c',
        text: 'Expected value is -0.125 marks; you should leave it blank.',
        isCorrect: false,
        explanation: 'Incorrect: The expected value is positive (+0.375), not negative.',
      },
      {
        id: 'opt-d',
        text: 'You should never guess on an exam with negative marking.',
        isCorrect: false,
        explanation: 'Incorrect: Educated guessing after eliminating options is a proven statistical advantage.',
      },
    ],
    hint: 'Calculate: (0.5 * 1.0) + (0.5 * -0.25). Is the resulting number greater than 0?',
    evidenceNote: 'Verifies calculation of expected value and strategic decision-making under negative marking.',
    version: '1.0.0',
    answerKeyRevision: 'cm074l03-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm074-l03',
    title: 'Independent Practice: Combating the Sunk Cost Fallacy in Real-Time',
    scenario:
      'You are 20 minutes into a 30-minute coding section. You have been debugging Problem 1 for 15 minutes, but your solution still fails 4 out of 10 test cases. You have not even opened Problem 2 yet, which is worth equal marks (50 points).',
    prompt:
      'Applying strategic assessment pacing and combating the Sunk Cost Fallacy, what is the optimal course of action?',
    options: [
      {
        id: 'p-opt-a',
        text: 'Immediately time-box Problem 1: save the current code (securing partial test case credit if supported), switch immediately to Problem 2, spend 8-9 minutes implementing a clean working solution for Problem 2, and return to Problem 1 only if time permits.',
        isCorrect: true,
        explanation:
          'Correct! The 15 minutes spent on Problem 1 is a "sunk cost"—it is gone regardless of what you do next. Staying on Problem 1 risks scoring 0 on Problem 2. Problem 2 might be a simple array traversal that you can solve in 8 minutes. Switching guarantees you extract maximum points across the section.',
      },
      {
        id: 'p-opt-b',
        text: 'Keep working on Problem 1 until all 10 test cases pass, even if it takes the remaining 10 minutes, because you already invested 15 minutes.',
        isCorrect: false,
        explanation: 'Incorrect: This is the textbook Sunk Cost Fallacy! It guarantees getting 0 points on Problem 2.',
      },
      {
        id: 'p-opt-c',
        text: 'Delete all code in Problem 1 and start Problem 1 over from scratch.',
        isCorrect: false,
        explanation: 'Incorrect: Restarting with only 10 minutes left guarantees running out of time on both problems.',
      },
      {
        id: 'p-opt-d',
        text: 'Submit the exam immediately.',
        isCorrect: false,
        explanation: 'Incorrect: Walking away leaves 10 minutes of potential points uncollected.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Recognizes the Sunk Cost Fallacy in assessment environments.',
        'Switches to unattempted problem to maximize total section points.',
        'Implements time-boxing discipline under strict remaining clock limits.',
      ],
      evidenceMethod: 'Strategic time allocation and sunk cost fallacy avoidance verification',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies tactical decision-making and loss-cutting under active examination time limits.',
  },

  recap: {
    summaryPoints: [
      'Calculate an explicit seconds-per-question budget and include a 3-minute emergency buffer per section.',
      'Execute the 3-Pass Triage: Pass 1 (immediate easy wins), Pass 2 (medium grind), Pass 3 (heavy challenges).',
      'Never progress linearly; easy questions at the end of a section carry the same marks as brutal questions at the start.',
      'Under negative marking (-0.25), eliminating options yields positive EV (+0.1667 for 3 choices, +0.375 for 2 choices); neutral break-even on 4 choices requires a -1/3 penalty.',
      'Account for real-world exam constraints: sectional minimums, negative percentiles, and attempt penalties mean raw EV is not the only factor—always verify the provider\'s specific scoring model.',
      'Combat the Sunk Cost Fallacy: time-box stubborn problems and switch to fresh questions to maximize total points.',
    ],
    deliberatePracticePrompt:
      'Take a 20-question practice test. Force yourself to execute Pass 1: you have exactly 5 minutes to solve as many sub-45-second questions as possible. See how many points you bank.',
    nextSuggestedOutcome: {
      id: 'CM-074-L04',
      title: 'Identify accommodations and test-condition limits',
      status: 'Planned Outcome',
    },
  },
}
