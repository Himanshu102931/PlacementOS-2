import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM071_L02: LessonDefinition = {
  metadata: {
    id: 'CM-071-L02',
    moduleId: 'CM-071',
    moduleTitle: 'Applied aptitude and interpretation',
    competencyId: 'APT-02',
    competencyTitle: 'Solve speed, distance and time questions',
    title: 'Speed, Distance, Time, and Relative Velocity in Aptitude Assessments',
    family: 'Placement',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-071-L01',
        title: 'Time and Work: Work Rates, Combined Labor, and Efficiency in Placement Aptitude',
        status: 'satisfied',
        detail: 'Rate equations and inverse proportions.',
      },
      {
        id: 'CM-070-L01',
        title: 'Core Ratios, Fractions, and Decimal Conversions in Aptitude Testing',
        status: 'satisfied',
        detail: 'Unit scaling and fractional conversions.',
      },
    ],
    learningObjectives: [
      'Apply the distance, speed, and time governing equation with precise unit conversions between km/h and m/s.',
      'Calculate average speed over multi-leg journeys using total distance over total time rather than naive arithmetic means.',
      'Compute relative speed for objects moving in identical and opposite directions.',
      'Model train crossing problems over stationary points, extended platforms, and oncoming trains.',
    ],
    status: 'PUBLISHED',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm071l02-v2',
    qaStatus: 'published',
    lastReviewed: '2026-11-04',
    author: 'PlacementOS Curriculum Engine',
    license: 'CC-BY-4.0',
    references: [
      {
        title: 'Quantitative Aptitude for Competitive Examinations (R.S. Aggarwal) - Speed, Distance and Time',
        note: 'Comprehensive taxonomy of relative velocity and train collision problems.',
      },
      {
        title: 'Placement Assessment Aptitude Benchmarks - Quantitative Reasoning Syllabus',
        note: 'Placement exam patterns for tech campus recruiting.',
      },
    ],
  },

  epigraph: {
    quote: 'Speed is not merely how fast you move; it is the rate of closing distance between two frames of reference.',
    citation: 'Kinematics & Aptitude Principles',
  },

  why: {
    context:
      'Speed, distance, and time problems appear consistently across screening assessments for top engineering firms and campus recruitment drives. Candidates frequently lose points to subtle traps: naive averaging and unit conversion mismatches.',
    importance:
      'Mastering relative velocity and unit standardization trains engineering candidates in rigorous dimensional analysis and constraint modeling under timed test conditions.',
    successCriteria: [
      'Convert speeds between km/h and m/s instantaneously using the 5/18 factor.',
      'Derive average speeds using harmonic formulas or total distance / total time.',
      'Solve two-body collision and overtaking scenarios using relative velocity frames.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic linear algebra: solving single-variable equations.',
      'Fractions and reciprocal rates (CM-071-L01).',
    ],
    reassurance:
      'Every speed-distance problem reduces to the same three variables ($D, S, T$) and strict dimensional consistency.',
  },

  sections: [
    {
      id: 'section-core-equation',
      title: 'The Core Equation and Unit Standardization',
      lead: 'Distance equals speed multiplied by time, but calculations fail if units are not strictly standardized.',
      paragraphs: [
        'The foundational relationship is $D = S \\times T$, which yields $S = D / T$ and $T = D / S$.',
        'In recruitment tests, distances are often provided in meters or kilometers, and times in seconds, minutes, or hours. The most critical conversion is between kilometers per hour (km/h) and meters per second (m/s):',
        'Since $1 \\text{ km} = 1000 \\text{ m}$ and $1 \\text{ hr} = 3600 \\text{ s}$, we have $1 \\text{ km/h} = \\frac{1000}{3600} \\text{ m/s} = \\frac{5}{18} \\text{ m/s}$.',
        'Conversely, to convert m/s to km/h, multiply by $\\frac{18}{5}$. Never mix kilometers with seconds or meters with hours in the same calculation.',
      ],
      keyTerms: [
        {
          term: 'Dimensional Consistency',
          definition: 'Ensuring all measurements in an equation share matching units (e.g., meters with seconds, or kilometers with hours) before computing.',
        },
        {
          term: 'Conversion Factor 5/18',
          definition: 'The multiplier used to convert speed from kilometers per hour to meters per second.',
        },
      ],
      callout: {
        type: 'warning',
        title: 'The Arithmetic Mean Trap in Average Speed',
        content:
          'If a car travels from City A to City B at 60 km/h and returns at 40 km/h, the average speed is NOT $(60 + 40)/2 = 50 \\text{ km/h}$. The car spends more time traveling at the slower speed, pulling the weighted average down to 48 km/h!',
      },
    },
    {
      id: 'section-average-speed',
      title: 'Average Speed and Harmonic Mean',
      lead: 'Average speed is strictly defined as Total Distance divided by Total Time.',
      paragraphs: [
        'To compute the average speed across multiple legs, sum the total distance traveled and divide by the total elapsed time: $S_{\\text{avg}} = \\frac{D_{\\text{total}}}{T_{\\text{total}}}$.',
        'When an object travels equal distances $D$ at speed $S_1$ and speed $S_2$:',
        '$T_1 = D / S_1$ and $T_2 = D / S_2$. Total time is $T_{\\text{total}} = D \\left(\\frac{1}{S_1} + \\frac{1}{S_2}\\right) = D \\frac{S_1 + S_2}{S_1 S_2}$.',
        'Dividing total distance $2D$ by total time yields the Harmonic Mean formula:',
      ],
      mathExpressions: [
        {
          id: 'harmonic-mean-speed',
          title: 'Average Speed for Equal Distances',
          expression: 'S_{\\text{avg}} = \\frac{2 \\times S_1 \\times S_2}{S_1 + S_2}',
          ariaLabel: 'Average speed equals two times S1 times S2 divided by S1 plus S2',
          explanation: 'Harmonic mean properly weights speed by the time spent at each velocity.',
        },
      ],
    },
    {
      id: 'section-relative-speed',
      title: 'Relative Speed and Train Problems',
      lead: 'Relative speed determines the rate at which two moving bodies close or widen the distance between them.',
      paragraphs: [
        'When two bodies move with speeds $S_1$ and $S_2$:',
        '1. Opposite Directions (towards or away from each other): Relative speed is the SUM $S_{\\text{rel}} = S_1 + S_2$.',
        '2. Same Direction (one chasing another): Relative speed is the DIFFERENCE $S_{\\text{rel}} = |S_1 - S_2|$.',
        'Train Problems apply relative speed to bodies with physical length:',
        'Case A: A train of length $L$ passing a point object (a pole, tree, or stationary person): Total distance to clear is $D = L$. Time $T = L / S$.',
        'Case B: A train of length $L_1$ crossing a stationary platform or bridge of length $L_2$: Total distance to clear is $D = L_1 + L_2$. Time $T = (L_1 + L_2) / S$.',
        'Case C: Two trains of lengths $L_1$ and $L_2$ passing each other: Total distance is $L_1 + L_2$, and relative speed is $S_1 + S_2$ (if opposite) or $|S_1 - S_2|$ (if same direction).',
      ],
      tables: [
        {
          id: 'table-train-scenarios',
          caption: 'Standard Train Problem Formulas',
          headers: ['Target Object', 'Object Motion', 'Distance to Clear', 'Effective Speed'],
          rows: [
            ['Telegraph pole / Standing person', 'Stationary (0 length)', 'L_train', 'S_train'],
            ['Platform / Bridge / Tunnel', 'Stationary (length L_p)', 'L_train + L_p', 'S_train'],
            ['Second Train (Opposite direction)', 'Moving (length L_2)', 'L_1 + L_2', 'S_1 + S_2'],
            ['Second Train (Same direction)', 'Moving (length L_2)', 'L_1 + L_2', 'S_1 - S_2 (S_1 > S_2)'],
          ],
        },
      ],
    },
  ],

  technicalNotes: [
    {
      id: 'tn-sound-light-speed',
      number: '1.1',
      title: 'Head-Start and Meeting Points',
      content:
        'If Body A starts $t_0$ hours before Body B, calculate the head-start distance $D_0 = S_A \\times t_0$. The remaining distance between them is then closed at the relative speed $S_{\\text{rel}}$.',
    },
    {
      id: 'tn-ratio-invariance',
      number: '1.2',
      title: 'Inverse Ratio Invariant',
      content:
        'For a fixed distance, Speed is inversely proportional to Time ($S \\propto 1/T$). If the ratio of speeds is $a : b$, the ratio of times taken is $b : a$.',
    },
  ],

  workedExample: {
    id: 'worked-example-train-crossing',
    title: 'Worked Example: Train Crossing a Moving Person in the Same Direction',
    context: 'A classic placement screening problem combining unit conversion, relative speed, and train length.',
    scenario:
      'A train 150 meters long passes a person walking at 6 km/h in the same direction in 10 seconds. What is the speed of the train in km/h?',
    steps: [
      {
        stepNumber: 1,
        title: 'Identify Effective Distance and Time',
        action: 'Determine distance to clear',
        explanation:
          'A person is modeled as a point object of length 0. Therefore, the distance to clear is the length of the train: $D = 150 \\text{ meters}$. The elapsed time is $T = 10 \\text{ seconds}$.',
        expectedOutcome: 'Distance = 150 m, Time = 10 s.',
      },
      {
        stepNumber: 2,
        title: 'Calculate Relative Speed in m/s',
        action: 'Apply S_rel = D / T',
        explanation:
          '$S_{\\text{rel}} = \\frac{150 \\text{ m}}{10 \\text{ s}} = 15 \\text{ m/s}$.',
        expectedOutcome: 'Relative speed is 15 m/s.',
      },
      {
        stepNumber: 3,
        title: 'Convert Relative Speed to km/h',
        action: 'Multiply by 18/5',
        explanation:
          '$S_{\\text{rel}} = 15 \\times \\frac{18}{5} = 3 \\times 18 = 54 \\text{ km/h}$.',
        expectedOutcome: 'Relative speed is 54 km/h.',
      },
      {
        stepNumber: 4,
        title: 'Solve for Train Speed',
        action: 'Decompose relative velocity',
        explanation:
          'Since both move in the same direction and the train overtakes the person: $S_{\\text{rel}} = S_{\\text{train}} - S_{\\text{person}}$. Thus, $54 = S_{\\text{train}} - 6 \\implies S_{\\text{train}} = 54 + 6 = 60 \\text{ km/h}$.',
        expectedOutcome: 'Train speed is 60 km/h.',
      },
    ],
    takeaway:
      'Convert intermediate kinematic rates to standard units before combining with relative velocity components.',
  },

  misconceptions: [
    {
      id: 'misc-avg-speed-mean',
      misconception: 'Average speed across two halves of a trip is $(S_1 + S_2) / 2$.',
      reality:
        'Average speed is the harmonic mean $\\frac{2 S_1 S_2}{S_1 + S_2}$ when distances are equal. The arithmetic mean only applies if the *times* spent traveling at each speed are identical.',
      whyItMatters:
        'Recruiters deliberately include $(S_1 + S_2)/2$ as an option trap in nearly every speed assessment.',
    },
    {
      id: 'misc-unit-mixing',
      misconception: 'Dividing kilometers by seconds directly produces meters per second.',
      reality:
        'Kilometers divided by seconds yields km/s, which is 1,000 times larger than m/s. All units must be harmonized to SI units or standard metric units before division.',
      whyItMatters:
        'Unit errors cause answers to be off by orders of magnitude (e.g., 3.6x or 1000x).',
    },
  ],

  guidedCheck: {
    id: 'gc-cm071-02',
    type: 'multiple-choice',
    title: 'Harmonic Average Speed Calculation',
    prompt: 'A courier travels from Office A to Office B at 30 km/h and returns from Office B to Office A along the exact same road at 20 km/h. What is the courier average speed for the round trip?',
    options: [
      {
        id: 'opt-1',
        text: '24 km/h',
        isCorrect: true,
        explanation:
          'Correct. Using the harmonic mean for equal distances: Average speed = (2 × 30 × 20) / (30 + 20) = 1200 / 50 = 24 km/h. Alternatively, picking a test distance D = 60 km: T1 = 60 / 30 = 2 hr, T2 = 60 / 20 = 3 hr. Total D = 120 km, Total T = 5 hr, giving 120 / 5 = 24 km/h.',
      },
      {
        id: 'opt-2',
        text: '25 km/h',
        isCorrect: false,
        explanation: '25 is the naive arithmetic mean $(30 + 20)/2$, which ignores that more time is spent at the slower 20 km/h speed.',
      },
      {
        id: 'opt-3',
        text: '22.5 km/h',
        isCorrect: false,
        explanation: 'Incorrect calculation.',
      },
      {
        id: 'opt-4',
        text: '26 km/h',
        isCorrect: false,
        explanation: 'Incorrect calculation.',
      },
    ],
    evidenceNote: 'Candidate applies harmonic mean / total distance over total time instead of naive arithmetic mean.',
  },

  independentPractice: {
    id: 'ip-cm071-02',
    title: 'Independent Practice: Two Trains Passing on Parallel Tracks',
    scenario:
      'Train A is 200 meters long and runs at 72 km/h. Train B is 160 meters long and runs at 54 km/h on a parallel track in the OPPOSITE direction. How many seconds will it take from the moment the engine fronts meet until the caboose ends completely pass each other?',
    prompt: 'Calculate the total time in seconds required for the trains to clear each other.',
    options: [
      {
        id: 'opt-ip-1',
        text: '10.28 seconds (approx 10.3 s)',
        isCorrect: false,
        explanation: 'Fails to sum the two train lengths.',
      },
      {
        id: 'opt-ip-2',
        text: '10.28 seconds using single speed',
        isCorrect: false,
        explanation: 'Incorrect speed summation.',
      },
      {
        id: 'opt-ip-3',
        text: '10.29 seconds (Total D = 360 m, S_rel = 126 km/h = 35 m/s -> T = 360 / 35 = 10.29 s)',
        isCorrect: true,
        explanation:
          'Correct. 1. Total distance to clear = L_A + L_B = 200 + 160 = 360 meters.\n2. Opposite directions: S_rel = 72 + 54 = 126 km/h.\n3. Convert to m/s: 126 × (5/18) = 7 × 5 = 35 m/s.\n4. Time = D / S_rel = 360 / 35 = 72 / 7 ≈ 10.29 seconds.',
      },
      {
        id: 'opt-ip-4',
        text: '20.0 seconds',
        isCorrect: false,
        explanation: 'Subtracted speeds instead of adding them for opposite directions.',
      },
    ],
    rubric: {
      targetDepth: 'Two-Body Relative Kinematics and Length Clearance',
      observableCriteria: [
        'Sums train lengths to determine total relative displacement $D = 360$ m',
        'Recognizes opposite direction necessitates adding speeds: $72 + 54 = 126$ km/h',
        'Converts 126 km/h accurately to $35$ m/s using 5/18',
        'Computes $360 / 35 = 72 / 7 \\approx 10.29$ s',
      ],
      evidenceMethod: 'relative_speed_and_train_clearance',
    },
    evidenceNote: 'Candidate handles two-body relative velocity, length summation, and unit conversion simultaneously.',
  },

  recap: {
    summaryPoints: [
      'The foundational formula $D = S \\times T$ requires unit alignment: convert km/h to m/s by multiplying by $5/18$.',
      'Average speed is Total Distance / Total Time; for equal distance legs, use the harmonic mean $\\frac{2 S_1 S_2}{S_1 + S_2}$.',
      'Relative speed is $S_1 + S_2$ for opposite directions and $|S_1 - S_2|$ for the same direction.',
      'Train clearance requires adding the length of the train to the length of the crossed entity.',
    ],
    deliberatePracticePrompt:
      'Solve a problem where a faster train of 180 m at 90 km/h overtakes a slower train of 120 m at 54 km/h moving in the same direction.',
    nextSuggestedOutcome: {
      id: 'CM-071-L03',
      title: 'Interpret multi-table charts and data sets in aptitude testing',
      status: 'Published Lesson',
    },
  },
}
