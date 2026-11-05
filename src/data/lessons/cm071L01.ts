import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM071_L01: LessonDefinition = {
  metadata: {
    id: 'CM-071-L01',
    moduleId: 'CM-071',
    moduleTitle: 'Applied aptitude and interpretation',
    competencyId: 'APT-02',
    competencyTitle: 'Solve work-rate and combined-work questions',
    title: 'Time and Work: Work Rates, Combined Labor, and Efficiency in Placement Aptitude',
    family: 'Mathematics',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-070-L01',
        title: 'Core Ratios, Fractions, and Decimal Conversions in Aptitude Testing',
        status: 'satisfied',
        detail: 'Fraction operations and reciprocal ratios.',
      },
      {
        id: 'CM-070-L04',
        title: 'Mixtures, Alligation, and Weighted Averages in Quantitative Aptitude',
        status: 'satisfied',
        detail: 'Weighted proportions and rate combination.',
      },
    ],
    learningObjectives: [
      'Apply the unitary work formula: $\\text{Work} = \\text{Rate} \\times \\text{Time}$ and $\\text{Rate} = 1 / T$.',
      'Solve combined-work problems using both the classical reciprocal fraction method and the high-speed LCM total-units method.',
      'Model alternating work schedules, early worker departures, and negative work (pipes and cistern leaks).',
      'Translate worker efficiency ratios (e.g. "A is twice as efficient as B") into proportional daily outputs.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm071l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-071-L01',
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
        title: 'Quantitative Aptitude for Competitive Examinations (R.S. Aggarwal) - Time and Work, Pipes and Cisterns',
        note: 'Comprehensive standard text on work rates and LCM unit methods for campus screening.',
      },
    ],
  },

  epigraph: {
    quote: 'Time and work questions test the most fundamental economic identity: production equals rate multiplied by duration. Double the workers, halve the time.',
    citation: 'Aptitude Principles',
  },

  why: {
    context:
      'Time and work questions are a staple of competitive examinations and tech company recruitment tests (AMCAT, CoCubes, eLitmus, Google, Infosys). They also directly model distributed systems computing: if Server A processes a batch in 10 minutes and Server B processes it in 15 minutes, how long will they take working in parallel? Understanding rate aggregation is vital for queue sizing and parallel computing throughput analysis.',
    importance:
      'Using the LCM unit method reduces complex fraction calculations to simple integer additions, doubling a candidate speed on quantitative exams.',
    successCriteria: [
      'Convert total completion times into daily work fractions ($1/T$).',
      'Determine combined completion time using $\\frac{A \\times B}{A + B}$.',
      'Apply the LCM units method to solve multi-worker departure problems without fractions.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Finding the Least Common Multiple (LCM) of small integers.',
      'Adding simple fractions with unlike denominators.',
    ],
    reassurance:
      'You never need to struggle with common denominators if you use the LCM method: assume Total Work equals the LCM of individual times, and work strictly with integer units per day.',
  },

  sections: [
    {
      id: 'sec-unitary-method',
      title: 'The Unitary Method and Reciprocal Rates',
      lead:
        'If a worker finishes a job in $T$ days, they complete $1 / T$ of the total job each day.',
      paragraphs: [
        'Total Work is considered $1$ complete unit. If Worker A finishes the entire job in $10$ days, Worker A daily work rate is $R_A = 1/10$ job/day.',
        'If Worker B finishes the job in $15$ days, Worker B daily rate is $R_B = 1/15$ job/day.',
        'Working together, their combined rate is the sum of their individual rates: $R_{\\text{combined}} = \\frac{1}{10} + \\frac{1}{15} = \\frac{3}{30} + \\frac{2}{30} = \\frac{5}{30} = \\frac{1}{6}$ job/day.',
        'Total time working together is the reciprocal of the combined rate: $T = 1 / R_{\\text{combined}} = 6$ days. The shortcut formula for two workers is: $T = \\frac{A \\times B}{A + B} = \\frac{10 \\times 15}{10 + 15} = \\frac{150}{25} = 6$ days.',
      ],
      keyTerms: [
        {
          term: 'Work Rate',
          definition: 'The fraction of the total task completed per unit time, equal to the reciprocal of total completion time (Rate = 1 / T).',
        },
        {
          term: 'Combined Work Shortcut',
          definition: 'For two independent workers with times A and B, the combined time is T = (A * B) / (A + B).',
        },
      ],
    },
    {
      id: 'sec-lcm-units-method',
      title: 'The High-Speed LCM Total Units Method',
      lead:
        'Avoid fraction arithmetic entirely by setting Total Work equal to the LCM of individual times.',
      paragraphs: [
        'For workers with times 10 and 15 days, $\\text{LCM}(10, 15) = 30$ units.',
        'Assume the whole job is building 30 units of software widgets:',
        'Worker A rate: $30 / 10 = 3$ units per day.',
        'Worker B rate: $30 / 15 = 2$ units per day.',
        'Working together: $3 + 2 = 5$ units per day.',
        'Total time required: $30 \\text{ units} / 5 \\text{ units/day} = 6$ days. All calculations remain pure integers!',
      ],
      tables: [
        {
          id: 'table-lcm-method-walkthrough',
          caption: 'LCM Units Method Breakdown (LCM = 30 units)',
          headers: ['Worker', 'Individual Time', 'Daily Rate (units/day)', 'Contribution to Combined Effort'],
          rows: [
            ['Worker A', '10 days', '30 / 10 = 3 units/day', '60% of combined daily output'],
            ['Worker B', '15 days', '30 / 15 = 2 units/day', '40% of combined daily output'],
            ['Together (A + B)', '—', '3 + 2 = 5 units/day', 'Total: 30 / 5 = 6 days'],
          ],
        },
      ],
    },
    {
      id: 'sec-pipes-negative-work',
      title: 'Pipes and Cisterns: Positive and Negative Rates',
      lead:
        'Inlet pipes perform positive work (filling); outlet pipes or leaks perform negative work (emptying).',
      paragraphs: [
        'If an inlet pipe fills a tank in 6 hours ($R = +1/6$), and a leak empties the tank in 8 hours ($R = -1/8$), the net rate is:',
        '$R_{\\text{net}} = \\frac{1}{6} - \\frac{1}{8} = \\frac{4 - 3}{24} = \\frac{1}{24}$ tank per hour. The tank fills in 24 hours.',
      ],
    },
  ],

  technicalNotes: [
    {
        id: 'tn-efficiency-ratio',
        number: '1.1',
      title: 'Efficiency is Inversely Proportional to Time',
      content:
        'If Worker A is twice as efficient as Worker B (Efficiency ratio 2 : 1), Worker A takes HALF the time of Worker B (Time ratio 1 : 2). Never confuse the efficiency ratio with the time ratio!',    },
  ],

  diagram: {
    id: 'diag-work-rate-balance',
    title: 'The LCM Unit Bucket Visualization',
    caption: 'Total job is 30 units. A adds 3/day, B adds 2/day, totaling 5/day to fill the 30-unit bucket.',
    type: 'ascii-flow',
    asciiArt: `
     Worker A: 3 units/day  -->  [ +3 ]
                                     \\
     Worker B: 2 units/day  -->  [ +2 ] == Combined: 5 units/day
                                     /
                                    v
     +--------------------------------------------+
     | Total Work Bucket: 30 Units                |
     | [||||||||||||||||||||||||||||||||||||||||] |
     +--------------------------------------------+
     Time to complete = 30 units / 5 units/day = 6 days
`,
  },

  workedExample: {
    id: 'wex-cm071-l01',
    title: 'Worked Example: Worker Quits Mid-Project',
    context: 'Standard multi-stage placement aptitude problem.',
    scenario:
      'A can do a job in 20 days, and B can do it in 30 days. They work together for 5 days, and then A leaves. In how many more days will B complete the remaining work alone?',
    steps: [
      {
        stepNumber: 1,
        title: 'Determine Total Work using LCM',
        action: 'Find LCM of 20 and 30.',
        explanation: 'LCM(20, 30) = 60 units of work.',
        codeOrStructure: 'Total Work = 60 units',
        expectedOutcome: 'Total Work set to 60 units.',
      },
      {
        stepNumber: 2,
        title: 'Calculate individual daily rates',
        action: 'Divide total units by individual times.',
        explanation: 'Rate(A) = 60 / 20 = 3 units/day. Rate(B) = 60 / 30 = 2 units/day. Combined rate = 3 + 2 = 5 units/day.',
        codeOrStructure: 'Rate A = 3, Rate B = 2, Combined = 5 units/day',
        expectedOutcome: 'Rates established.',
      },
      {
        stepNumber: 3,
        title: 'Compute work completed during 5 joint days',
        action: 'Multiply combined rate by 5 days.',
        explanation: 'Work done = 5 days * 5 units/day = 25 units. Remaining work = 60 - 25 = 35 units.',
        codeOrStructure: 'Remaining work = 60 - 25 = 35 units',
        expectedOutcome: '35 units left to complete.',
      },
      {
        stepNumber: 4,
        title: 'Calculate time for B to finish remaining work',
        action: 'Divide remaining work by B individual rate.',
        explanation: 'Time for B = 35 units / 2 units/day = 17.5 days.',
        codeOrStructure: 'Days = 35 / 2 = 17.5 days',
        expectedOutcome: 'B needs 17.5 more days.',
      },
    ],
    takeaway:
      'The LCM method converts multi-worker departure problems into trivial integer arithmetic: calculate total units, subtract work done, and divide remaining units by remaining worker rate.',
  },

  misconceptions: [
    {
      id: 'misc-cm071-l01-1',
      misconception: 'If A takes 10 days and B takes 15 days, working together takes 10 + 15 = 25 days.',
      reality:
        'Adding times would mean two workers take LONGER than one worker! You add RATES, not times. The combined time must be strictly LESS than the fastest worker time (< 10 days).',
      whyItMatters:
        'Sanity check: combined time must always be smaller than the fastest individual worker time.',
    },
    {
      id: 'misc-cm071-l01-2',
      misconception: 'If A is 50% more efficient than B, A takes 50% more time.',
      reality:
        'Greater efficiency means LESS time! Rate and Time are reciprocals. If Efficiency(A) = 1.5 * Efficiency(B), then Time(A) = Time(B) / 1.5.',
      whyItMatters:
        'Confusing direct and inverse proportionality in efficiency problems is the most common error.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm071-l01',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Two-Worker Combined Completion Time',
    prompt:
      'Pipe A fills a tank in 12 hours, and Pipe B fills the same tank in 24 hours. How long will they take to fill the tank if both are opened together?',
    options: [
      {
        id: 'opt-1',
        text: '8 hours',
        isCorrect: true,
        explanation: 'Shortcut: (12 * 24) / (12 + 24) = 288 / 36 = 8 hours. Or via LCM(12, 24) = 24 units: A = 2 units/hr, B = 1 unit/hr. Combined = 3 units/hr. 24 / 3 = 8 hours.',
      },
      {
        id: 'opt-2',
        text: '18 hours',
        isCorrect: false,
        explanation: '18 is the arithmetic average (12 + 24) / 2. Working together must be faster than the single fastest pipe (12 hrs).',
      },
      {
        id: 'opt-3',
        text: '36 hours',
        isCorrect: false,
        explanation: '36 is the sum of both times (12 + 24). Pipes working together fill the tank faster, not slower.',
      },
      {
        id: 'opt-4',
        text: '6 hours',
        isCorrect: false,
        explanation: 'Half of 12 would require Pipe B to also take 12 hours. Since B is slower, it takes 8 hours.',
      },
    ],
    hint: 'Use the shortcut (A * B) / (A + B) or the LCM method with 24 units.',
    evidenceNote: 'Demonstrates calculation of combined rate and completion time for parallel workers.',
  },

  independentPractice: {
    id: 'prac-cm071-l01',
    title: 'Independent Practice: Tank with Inlet and Leak Calculation',
    scenario:
      'An inlet pipe can fill a reservoir in 15 hours. Due to a leak in the bottom, it actually takes 20 hours to fill the reservoir. If the reservoir is completely full, how long will the leak take to empty the entire reservoir alone?',
    prompt:
      'How many hours will the leak take to empty the full reservoir?',
    options: [
      {
        id: 'opt-p1',
        text: '60 hours',
        isCorrect: true,
        explanation: 'LCM(15, 20) = 60 units. Inlet rate = 60 / 15 = +4 units/hr. Net rate with leak = 60 / 20 = +3 units/hr. Leak rate = Inlet - Net = 4 - 3 = 1 unit/hr (emptying). Time to empty 60 units = 60 / 1 = 60 hours.',
      },
      {
        id: 'opt-p2',
        text: '35 hours',
        isCorrect: false,
        explanation: '35 is 15 + 20, which is physically meaningless in rate problems.',
      },
      {
        id: 'opt-p3',
        text: '5 hours',
        isCorrect: false,
        explanation: '5 is the difference 20 - 15, which is not the leak time.',
      },
      {
        id: 'opt-p4',
        text: '45 hours',
        isCorrect: false,
        explanation: 'Incorrect rate subtraction.',
      },
    ],
    rubric: {
      targetDepth: 'Rate Decomposition and Negative Work Analysis',
      observableCriteria: [
        'Models problem using LCM units: Total Volume = 60 units',
        'Computes gross inlet rate: 60 / 15 = 4 units/hr',
        'Computes net filling rate: 60 / 20 = 3 units/hr',
        'Deduces leak rate is 4 - 3 = 1 unit/hr, yielding 60 hours to empty',
      ],
      evidenceMethod: 'pipe_and_leak_rate_decomposition',
    },
    evidenceNote: 'Candidate decomposes gross and net rates to determine negative work drain time.',
  },

  recap: {
    summaryPoints: [
      'Work rate is the reciprocal of time: $\\text{Rate} = 1 / T$.',
      'For two parallel workers, combined time is $T = \\frac{A \\times B}{A + B}$.',
      'The LCM units method eliminates fractions by setting Total Work equal to the LCM of individual completion times.',
    ],
    deliberatePracticePrompt:
      'Use the LCM method to find the time needed if Worker A (12 days), Worker B (15 days), and Worker C (20 days) work together.',
    nextSuggestedOutcome: {
      id: 'CM-071-L02',
      title: 'Analyze speed, distance, relative velocity and train problems',
      status: 'Planned Lesson',
    },
  },
}
