import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM071_L04: LessonDefinition = {
  metadata: {
    id: 'CM-071-L04',
    moduleId: 'CM-071',
    moduleTitle: 'Applied aptitude and interpretation',
    competencyId: 'APT-02',
    competencyTitle: 'Analyze numeric series and patterns',
    title: 'Numeric Series Analysis: Multi-Tier Differences, Geometric Progressions, and Interleaved Sequences',
    family: 'Placement',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-070-L01',
        title: 'Core Ratios, Fractions, and Decimal Conversions in Aptitude Testing',
        status: 'satisfied',
        detail: 'Integer arithmetic and sequence progression.',
      },
      {
        id: 'CM-010-L01',
        title: 'Number Bases, Positional Notation, and Binary Conversions',
        status: 'satisfied',
        detail: 'Powers of integers and modular patterns.',
      },
    ],
    learningObjectives: [
      'Deconstruct numeric series through first-order ($\\Delta_1$) and second-order ($\\Delta_2$) difference tables.',
      'Identify geometric, exponential, and hybrid arithmetic-geometric recurrences ($x_n = a x_{n-1} + b$).',
      'Detect interleaved dual-series and split alternating sequences into independent sub-patterns.',
      'Recognize prime, square ($n^2 \\pm k$), and cube ($n^3 \\pm n$) offset signatures instantly.',
    ],
    status: 'PUBLISHED',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm071l04-v1',
    qaStatus: 'published',
    lastReviewed: '2026-11-04',
    author: 'PlacementOS Curriculum Engine',
    license: 'CC-BY-4.0',
    references: [
      {
        title: 'Quantitative Aptitude for Competitive Examinations (R.S. Aggarwal) - Number and Letter Series',
        note: 'Taxonomy of sequence types and common recruitment test patterns.',
      },
      {
        title: 'Concrete Mathematics (Graham, Knuth, Patashnik) - Chapter 2: Sums and Recurrences',
        note: 'Mathematical foundations of finite differences and recurrence equations.',
      },
    ],
  },

  epigraph: {
    quote: 'A series is not a random sequence of numbers; it is the discrete shadow cast by a continuous governing recurrence.',
    citation: 'Algorithmic Sequence Analysis',
  },

  why: {
    context:
      'Number series questions are ubiquitous in the initial aptitude screening rounds of software companies. Candidates who guess or search blindly waste critical minutes, whereas a systematic finite-difference method unlocks the pattern within seconds.',
    importance:
      'Analyzing series develops pattern recognition and recurrence-relation thinking—the exact same mental discipline used to analyze algorithmic time complexities and optimize recursive steps.',
    successCriteria: [
      'Construct a difference pyramid up to two levels for any polynomial sequence.',
      'Identify whether a sequence is single-threaded or an interleaved alternating pair.',
      'Deduce the missing or erroneous number in a sequence with mathematical certainty.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Squares and cubes of small integers ($1^2$ to $15^2$, $1^3$ to $6^3$).',
      'Basic arithmetic operations and prime numbers ($2, 3, 5, 7, 11, 13, 17, 19, 23$).',
    ],
    reassurance:
      'You do not need intuition or lucky guesses. A 5-step elimination algorithm systematically identifies over 95% of recruitment test series.',
  },

  sections: [
    {
      id: 'section-difference-pyramid',
      title: 'The Method of Finite Differences',
      lead: 'The difference pyramid decomposes polynomial sequences into constant baselines.',
      paragraphs: [
        'When presented with a sequence $x_1, x_2, x_3, x_4, \\dots$, compute the First Difference series $\\Delta_1$ by subtracting adjacent terms: $\\Delta_{1, i} = x_{i+1} - x_i$.',
        '1. If $\\Delta_1$ is constant ($c, c, c, \\dots$), the sequence is a linear Arithmetic Progression (AP) with general term $x_n = a + (n-1)d$.',
        '2. If $\\Delta_1$ is not constant, compute the Second Difference series $\\Delta_2$: $\\Delta_{2, i} = \\Delta_{1, i+1} - \\Delta_{1, i}$. If $\\Delta_2$ is constant, the sequence is governed by a quadratic polynomial ($x_n = a n^2 + b n + c$).',
        '3. If $\\Delta_3$ is constant, the sequence is cubic ($x_n = a n^3 + \\dots$). In nearly all placement tests, difference analysis terminates at $\\Delta_2$.',
      ],
      keyTerms: [
        {
          term: 'First Difference ($\\Delta_1$)',
          definition: 'The sequence formed by subtracting each term from its immediately succeeding term: $x_{i+1} - x_i$.',
        },
        {
          term: 'Second Difference ($\\Delta_2$)',
          definition: 'The differences between consecutive first difference values: $\\Delta_{1, i+1} - \\Delta_{1, i}$.',
        },
      ],
      callout: {
        type: 'tip',
        title: 'The Constant Second Difference Rule',
        content:
          'Consider: 2, 7, 14, 23, 34. First differences $\\Delta_1$: 5, 7, 9, 11. Second differences $\\Delta_2$: 2, 2, 2 (constant!). The next first difference must be $11 + 2 = 13$, so the next term is $34 + 13 = 47$.',
      },
    },
    {
      id: 'section-geometric-hybrid',
      title: 'Geometric, Exponential, and Hybrid Patterns',
      lead: 'When differences grow rapidly, examine term ratios or hybrid affine transformations.',
      paragraphs: [
        'If differences increase drastically (e.g. 3, 6, 18, 72, 360), check the ratio between consecutive terms $x_{i+1} / x_i$. In this case: $\\times 2, \\times 3, \\times 4, \\times 5$. The next multiplier is $\\times 6$, giving $360 \\times 6 = 2160$.',
        'A very popular recruitment pattern is the Hybrid Recurrence ($x_n = a x_{n-1} + b$):',
        'Example: 3, 7, 15, 31, 63. Notice that $7 = 3 \\times 2 + 1$, $15 = 7 \\times 2 + 1$, $31 = 15 \\times 2 + 1$. Each term is double the previous term plus 1. Alternatively, notice each term is $2^{n+1} - 1$ ($4-1, 8-1, 16-1, 32-1, 64-1$).',
      ],
      tables: [
        {
          id: 'table-common-signatures',
          caption: 'Signature Patterns in Aptitude Number Series',
          headers: ['Pattern Type', 'Example Sequence', 'Signature Check', 'Governing Rule'],
          rows: [
            ['Linear AP', '4, 9, 14, 19, 24', 'Constant Δ1 = +5', 'x_n = 5n - 1'],
            ['Quadratic AP', '2, 7, 14, 23, 34', 'Constant Δ2 = +2', 'x_n = n² + 2n - 1'],
            ['Geometric GP', '5, 15, 45, 135', 'Constant Ratio = ×3', 'x_n = 5 · 3ⁿ⁻¹'],
            ['Factorial Multiplier', '2, 2, 4, 12, 48', 'Multipliers: ×1, ×2, ×3, ×4', 'x_n = 2 · (n-1)!'],
            ['Squares Offset', '3, 8, 15, 24, 35', 'Values are n² - 1', 'x_n = (n+1)² - 1'],
            ['Cubes Offset', '0, 6, 24, 60, 120', 'Values are n³ - n', 'x_n = (n) · (n-1) · (n+1)'],
          ],
        },
      ],
    },
    {
      id: 'section-interleaved-sequences',
      title: 'Interleaved (Alternating) Dual Series',
      lead: 'When terms oscillate up and down without a monotonic trend, suspect two interleaved sub-series.',
      paragraphs: [
        'Consider the sequence: 4, 20, 7, 17, 10, 14, 13, 11, ?.',
        'At first glance, differences fluctuate: $+16, -13, +10, -7, +4, -3, -2$. There is no single smooth curve.',
        'Now split into Odd Indices and Even Indices:',
        'Odd terms (positions 1, 3, 5, 7): 4, 7, 10, 13 (an AP with step $+3$).',
        'Even terms (positions 2, 4, 6, 8): 20, 17, 14, 11 (an AP with step $-3$).',
        'The missing term is at position 9 (an odd position). Following the odd sequence $13 + 3 = 16$.',
      ],
      callout: {
        type: 'warning',
        title: 'How to Spot Interleaved Sequences Instantly',
        content:
          'If a sequence contains 7 or more terms and repeatedly rises and falls (or contains repeating numbers), always split it into two independent sub-series before testing complex polynomial formulas.',
      },
    },
  ],

  technicalNotes: [
    {
      id: 'tn-prime-series',
      number: '1.1',
      title: 'Prime Number Series Trap',
      content:
        'A sequence of primes: 2, 3, 5, 7, 11, 13, 17, 19, 23. Candidates often fall into the trap of predicting 9 after 7. Remember that 2 is the only even prime, and 9, 15, 21, 25, 27 are composite.',
    },
    {
      id: 'tn-fibonacci-variants',
      number: '1.2',
      title: 'Additive Recurrences ($x_n = x_{n-1} + x_{n-2}$)',
      content:
        'Check whether each term is the sum of the preceding two terms (e.g. 2, 3, 5, 8, 13, 21) or three terms (Tribonacci: 1, 1, 2, 4, 7, 13, 24).',
    },
  ],

  workedExample: {
    id: 'worked-example-series-pyramid',
    title: 'Worked Example: Solving a Multi-Tier Difference Series',
    context: 'Applying the finite-difference algorithm to identify a non-obvious next number.',
    scenario: 'Find the next number in the series: 6, 11, 21, 36, 56, ?',
    steps: [
      {
        stepNumber: 1,
        title: 'Check Monotonicity and Compute First Differences (Δ1)',
        action: 'Calculate adjacent differences',
        explanation:
          '11 - 6 = 5\n21 - 11 = 10\n36 - 21 = 15\n56 - 36 = 20\nFirst differences are: 5, 10, 15, 20.',
        expectedOutcome: 'Δ1 sequence is {5, 10, 15, 20}.',
      },
      {
        stepNumber: 2,
        title: 'Evaluate First Difference Progression',
        action: 'Examine pattern of Δ1',
        explanation:
          'Notice {5, 10, 15, 20} is an exact arithmetic progression with common difference +5 (or second difference Δ2 = 5).',
        expectedOutcome: 'Next first difference must be 20 + 5 = 25.',
      },
      {
        stepNumber: 3,
        title: 'Compute Next Term in Primary Series',
        action: 'Add predicted Δ1 to the last term',
        explanation:
          'Next term = Last term (56) + Next difference (25) = 56 + 25 = 81.',
        expectedOutcome: 'Solution is 81.',
      },
    ],
    takeaway:
      'Computing finite differences immediately reduces unfamiliar sequences to elementary arithmetic progressions.',
  },

  misconceptions: [
    {
      id: 'misc-overfitting',
      misconception: 'Any pattern that works for the first two terms is the correct rule.',
      reality:
        'Between 2 and 4, the rule could be $+2$, $\\times 2$, or $2^2$. Always test the proposed rule against at least three consecutive transitions before extrapolating.',
      whyItMatters:
        'Extrapolating from only two terms is the number one cause of wrong answers on placement exams.',
    },
    {
      id: 'misc-prime-composites',
      misconception: 'All odd numbers are prime.',
      reality:
        '9, 15, 21, 25, 27 are odd but composite. In prime series, 9 is omitted between 7 and 11.',
      whyItMatters:
        'Test designers intentionally place 9 or 15 in distractor options for prime series.',
    },
  ],

  guidedCheck: {
    id: 'gc-cm071-04',
    type: 'multiple-choice',
    title: 'Cube Offset Series Identification',
    prompt: 'What is the next number in the series: 0, 7, 26, 63, 124, ?',
    options: [
      {
        id: 'opt-1',
        text: '215',
        isCorrect: true,
        explanation:
          'Correct. Recognize the cubes of consecutive integers minus 1 ($n^3 - 1$):\n1³ - 1 = 0\n2³ - 1 = 7\n3³ - 1 = 26\n4³ - 1 = 63\n5³ - 1 = 124\nTherefore, the next term for n=6 is 6³ - 1 = 216 - 1 = 215.',
      },
      {
        id: 'opt-2',
        text: '216',
        isCorrect: false,
        explanation: '216 is 6³, forgetting to subtract 1.',
      },
      {
        id: 'opt-3',
        text: '196',
        isCorrect: false,
        explanation: '196 is 14².',
      },
      {
        id: 'opt-4',
        text: '217',
        isCorrect: false,
        explanation: 'Added 1 instead of subtracting 1.',
      },
    ],
    evidenceNote: 'Candidate recognizes cube offset signature n³ - 1 and calculates 6³ - 1 accurately.',
  },

  independentPractice: {
    id: 'ip-cm071-04',
    title: 'Independent Practice: Alternating Interleaved Series',
    scenario:
      'Analyze the following sequence: 3, 12, 6, 24, 12, 48, 24, ?\nWhat is the next number, and what are the two governing rules?',
    prompt: 'Determine the next term and the structure of the interleaved series.',
    options: [
      {
        id: 'opt-ip-1',
        text: '96 (Even-position rule is ×2: 12, 24, 48 -> 96)',
        isCorrect: true,
        explanation:
          'Correct. Notice the positions:\nOdd positions (1, 3, 5, 7): 3, 6, 12, 24 (each term doubled: ×2).\nEven positions (2, 4, 6, 8): 12, 24, 48, ? (each term doubled: ×2).\nThe missing term is position 8 (even). Next term = 48 × 2 = 96.\n(Alternatively, viewed as a single series: ×4, ÷2, ×4, ÷2, ×4, ÷2, ×4: 24 × 4 = 96).',
      },
      {
        id: 'opt-ip-2',
        text: '48',
        isCorrect: false,
        explanation: 'Repeats previous term without applying rule.',
      },
      {
        id: 'opt-ip-3',
        text: '72',
        isCorrect: false,
        explanation: 'Incorrect arithmetic.',
      },
      {
        id: 'opt-ip-4',
        text: '36',
        isCorrect: false,
        explanation: 'Incorrect arithmetic.',
      },
    ],
    rubric: {
      targetDepth: 'Interleaved Geometric Sequence Decoupling',
      observableCriteria: [
        'Separates sequence into odd and even sub-series or dual operations (×4, ÷2)',
        'Identifies missing term at even index position 8',
        'Applies ×2 multiplier: 48 × 2 = 96',
      ],
      evidenceMethod: 'interleaved_sequence_reconstruction',
    },
    evidenceNote: 'Candidate decouples dual geometric sequences and calculates next even term accurately.',
  },

  recap: {
    summaryPoints: [
      'The finite-difference method ($\\Delta_1, \\Delta_2$) reveals underlying arithmetic and polynomial progressions.',
      'Exponential and factorial series exhibit multiplying ratios between adjacent terms.',
      'Fluctuating or repeating sequences should immediately be split into interleaved odd/even sub-series.',
      'Memorizing squares ($1$ to $15^2$) and cubes ($1$ to $6^3$) allows instant detection of offset patterns.',
    ],
    deliberatePracticePrompt:
      'Find the missing term in the sequence: 2, 5, 10, 17, 26, 37, ? using both difference analysis and square offsets.',
    nextSuggestedOutcome: {
      id: 'CM-072-L01',
      title: 'Represent linear and circular arrangements as explicit constraints',
      status: 'Published Lesson',
    },
  },
}
