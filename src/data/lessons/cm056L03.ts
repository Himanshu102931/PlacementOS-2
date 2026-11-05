import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM056_L03: LessonDefinition = {
  metadata: {
    id: 'CM-056-L03',
    moduleId: 'CM-056',
    moduleTitle: 'Collections and complexity',
    competencyId: 'DSA-02',
    competencyTitle: 'Relate input growth to asymptotic notation',
    title: 'Asymptotic Notation: Formalizing Big-O, Big-Omega, and Big-Theta Bounds',
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-056-L02',
        title: 'Estimating Time and Space Complexity for Iterative Loops',
        status: 'satisfied',
        detail: 'Step counting and loop iteration bounds.',
      },
      {
        id: 'CM-010-L01',
        title: 'Linear and Simultaneous Systems: Algebraic Reasoning for CS',
        status: 'satisfied',
        detail: 'Algebraic inequalities and functional comparisons.',
      },
    ],
    learningObjectives: [
      'Define Big-O ($O$), Big-Omega ($\\Omega$), and Big-Theta ($\\Theta$) mathematically using constants $c$ and threshold $n_0$.',
      'Identify dominant terms in polynomial expressions and prove why lower-order terms and constant factors are suppressed as $n \\to \\infty$.',
      'Rank standard complexity classes along the growth hierarchy: $O(1) < O(\\log n) < O(n) < O(n \\log n) < O(n^2) < O(2^n) < O(n!)$.',
      'Distinguish input scenario cases (best-case, worst-case, average-case) from asymptotic bound notations ($O, \\Omega, \\Theta$).',
      'Analyze the impact of input scaling (e.g., doubling $n$) on runtime across different complexity classes.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm056l03-v2',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-056-L03',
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
        title: 'Introduction to Algorithms (Cormen, Leiserson, Rivest, Stein - CLRS)',
        url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/',
        note: 'Chapter 3: Growth of Functions (Asymptotic Notation, Standard Notations and Common Functions).',
      },
      {
        title: 'Algorithm Design (Jon Kleinberg and Éva Tardos)',
        url: 'https://www.pearson.com/en-us/subject-catalog/p/algorithm-design/P200000003314',
        note: 'Chapter 2: Basics of Algorithm Analysis (Asymptotic Order of Growth).',
      },
    ],
  },

  epigraph: {
    quote: 'Asymptotic notation allows us to focus on the essential character of an algorithm, free from the accidents of compiler and hardware.',
    citation: 'Jon Kleinberg & Éva Tardos, Algorithm Design',
  },

  why: {
    context:
      'Computer scientists needed a standard mathematical language to compare algorithms independently of hardware clock speeds, operating systems, or compiler optimizations. Asymptotic notation provides this universal foundation.',
    importance:
      'Engineers who confuse Big-O (upper bound) with worst-case (input scenario) or fail to understand how doubling $N$ affects quadratic vs linear algorithms cannot make sound architectural design decisions.',
    successCriteria: [
      'Define Big-O, Big-Omega, and Big-Theta using upper, lower, and tight bound envelopes.',
      'Order standard complexity classes from constant to factorial growth.',
      'Separate input scenarios (best/average/worst) from mathematical bounding notation.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Counting loop steps from CM-056-L02.',
      'Basic inequality algebra from CM-010-L01.',
    ],
    reassurance:
      'Asymptotic notation is simply the mathematics of looking at functions from very far away: as $n$ becomes huge, only the biggest term matters.',
  },

  sections: [
    {
      id: 'sec-formal-bounds',
      title: 'Formal Definitions: Big-O, Big-Omega, and Big-Theta',
      lead: 'Asymptotic notation describes limiting behavior as input size n approaches infinity.',
      paragraphs: [
        '**Big-O ($O(g(n))$) - Asymptotic Upper Bound**:\n$f(n) \\in O(g(n))$ if there exist positive constants $c > 0$ and $n_0 > 0$ such that $0 \\le f(n) \\le c \\cdot g(n)$ for all $n \\ge n_0$. It guarantees that $f(n)$ grows no faster than $g(n)$.',
        '**Big-Omega ($\\Omega(g(n))$) - Asymptotic Lower Bound**:\n$f(n) \\in \\Omega(g(n))$ if there exist positive constants $c > 0$ and $n_0 > 0$ such that $0 \\le c \\cdot g(n) \\le f(n)$ for all $n \\ge n_0$. It guarantees that $f(n)$ grows at least as fast as $g(n)$.',
        '**Big-Theta ($\\Theta(g(n))$) - Asymptotically Tight Bound**:\n$f(n) \\in \\Theta(g(n))$ if and only if $f(n) \\in O(g(n))$ and $f(n) \\in \\Omega(g(n))$. There exist constants $c_1, c_2 > 0$ such that $c_1 g(n) \\le f(n) \\le c_2 g(n)$ for all $n \\ge n_0$.',
      ],
      keyTerms: [
        {
          term: 'Upper Bound ($O$)',
          definition: 'A ceiling above which the algorithm growth rate will never cross as $n \\to \\infty$.',
        },
        {
          term: 'Lower Bound ($\\Omega$)',
          definition: 'A floor below which the algorithm growth rate will never dip as $n \\to \\infty$.',
        },
        {
          term: 'Tight Bound ($\\Theta$)',
          definition: 'A precise envelope where upper and lower bounds share the same functional growth rate.',
        },
      ],
    },
    {
      id: 'sec-dominance-principle',
      title: 'The Dominance Principle and Constant Suppression',
      lead: 'As n grows to millions, the highest-order term completely dwarfs everything else.',
      paragraphs: [
        'Consider $f(n) = 3n^2 + 100n + 5,000$.\nWhen $n = 10$, $3n^2 = 300$, which is smaller than $100n = 1,000$ and $5,000$.\nHowever, when $n = 10,000$, $3n^2 = 300,000,000$, while $100n = 1,000,000$ and $5,000$ is negligible. The quadratic term accounts for over $99.6\\%$ of total computation.',
        '**Dominance Rule**: When adding terms $f(n) + g(n)$, if $g(n)$ grows strictly faster than $f(n)$, then $f(n) + g(n) \\in \\Theta(g(n))$.',
        '**Constant Suppression**: For any non-zero constant $k > 0$, $k \\cdot f(n) \\in \\Theta(f(n))$.',
      ],
    },
    {
      id: 'sec-cases-vs-bounds',
      title: 'Cases (Scenarios) vs. Bounds (Mathematical Notations)',
      lead: 'Worst-case is a dataset; Big-O is a mathematical curve.',
      paragraphs: [
        'A widespread industry misconception equates Big-O with worst case. They are completely different concepts:\n- **Input Cases**: Best-case, Average-case, and Worst-case refer to the dataset configurations presented to the algorithm.\n- **Mathematical Bounds**: $O, \\Omega, \\Theta$ can be applied to any of these cases.',
        'For example, Linear Search has a Best-Case runtime of $\\Theta(1)$ (target is at index 0), a Worst-Case runtime of $\\Theta(N)$ (target is at the end or absent), and an Average-Case runtime of $\\Theta(N)$.',
      ],
    },
  ],

  workedExample: {
    id: 'wex-cm056-l03',
    title: 'Worked Example: Simplifying Higher-Order Step Functions',
    context: 'Formalizing growth bounds for algorithmic functions.',
    scenario:
      'Given an exact operation step function $f(n) = 6n^3 + 250n^2 + 4000n + 80000$, find its tight asymptotic bound $\\Theta$.',
    steps: [
      {
        stepNumber: 1,
        title: 'Identify polynomial degrees',
        action: 'Compare exponents of terms.',
        explanation: 'The terms have degrees 3 ($6n^3$), 2 ($250n^2$), 1 ($4000n$), and 0 ($80000$).',
        codeOrStructure: `Degrees: 3 > 2 > 1 > 0`,
        expectedOutcome: 'Degree 3 is the dominant exponent.',
      },
      {
        stepNumber: 2,
        title: 'Apply the dominance principle',
        action: 'Eliminate lower-order terms.',
        explanation: 'As $n \\to \\infty$, $\\frac{250n^2 + 4000n + 80000}{6n^3} \\to 0$.',
        codeOrStructure: `6n^3 dominates all other terms`,
        expectedOutcome: 'Function simplifies to 6n^3.',
      },
      {
        stepNumber: 3,
        title: 'Suppress leading constant coefficient',
        action: 'Divide by scalar constant 6.',
        explanation: 'Any positive constant factor is absorbed into the asymptotic envelope.',
        codeOrStructure: `f(n) in Theta(n^3)`,
        expectedOutcome: 'Tight bound Theta(n^3) established.',
      },
    ],
    takeaway:
      'In asymptotic analysis, only the highest degree term survives, and its constant multiplier is suppressed.',
  },

  misconceptions: [
    {
      id: 'misc-cm056-l03-1',
      misconception: 'Big-O means worst-case runtime.',
      reality:
        'Big-O is an asymptotic upper bound. You can state a Big-O bound for best-case, average-case, or worst-case scenarios. Worst-case is the choice of dataset, while Big-O is the mathematical ceiling.',
      whyItMatters:
        'Conflating the two leads to confusion when discussing algorithms like Quicksort, whose worst-case is $O(N^2)$ but best-case is $O(N \\log N)$.',
    },
    {
      id: 'misc-cm056-l03-2',
      misconception: 'An algorithm running in 1000n steps has worse Big-O complexity than an algorithm running in n^2 steps.',
      reality:
        '$1000n \\in O(n)$ (linear) while $n^2 \\in O(n^2)$ (quadratic). For small $n < 1000$, $n^2$ takes fewer steps. But for all $n > 1000$, the linear algorithm takes fewer steps and wins decisively.',
      whyItMatters:
        'Asymptotic notation evaluates behavior at scale, not on tiny micro-benchmarks.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm056-l03',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Asymptotic Envelope Verification',
    prompt:
      'Under what condition is an algorithm execution function $f(n) \\in \\Theta(g(n))$?',
    options: [
      {
        id: 'opt-a',
        text: 'When $f(n)$ is strictly less than $g(n)$ for all inputs',
        isCorrect: false,
        explanation: 'Incorrect. Being strictly less is an upper bound condition, not a tight bound.',
      },
      {
        id: 'opt-b',
        text: 'When $f(n) \\in O(g(n))$ and $f(n) \\in \\Omega(g(n))$ simultaneously',
        isCorrect: true,
        explanation:
          'Correct! Big-Theta requires both an asymptotic upper bound ($O$) and lower bound ($\\Omega$) with the same functional growth rate $g(n)$, sandwiching $f(n)$ tightly.',
      },
      {
        id: 'opt-c',
        text: 'Only when $f(n) = g(n)$ exactly with zero constant coefficients',
        isCorrect: false,
        explanation: 'Incorrect. Asymptotic bounds allow constant multipliers $c_1$ and $c_2$.',
      },
      {
        id: 'opt-d',
        text: 'When the algorithm has no worst-case inputs',
        isCorrect: false,
        explanation: 'Incorrect. Cases and bounds are orthogonal concepts.',
      },
    ],
    hint: 'Remember the sandwich metaphor: what bounds must match to create a tight fit?',
    evidenceNote:
      'Verifies the learner understands the mathematical definition of Big-Theta.',
    version: '1.0.0',
    answerKeyRevision: 'cm056-l03-chk-v1',
  },

  independentPractice: {
    id: 'prac-cm056-l03',
    title: 'Independent Practice: Predicting Scaling Ratios',
    scenario:
      'A database batch job running an $O(N^2)$ algorithm takes 5 seconds to process 10,000 records. Next month, the dataset is expected to double to 20,000 records.',
    prompt:
      'Approximately how long will the job take to process the 20,000 records?',
    options: [
      {
        id: 'opt-prac-a',
        text: '10 seconds (doubles)',
        isCorrect: false,
        explanation: 'Incorrect. Doubling input in a quadratic algorithm does not double runtime; that would be linear $O(N)$.',
      },
      {
        id: 'opt-prac-b',
        text: '20 seconds (quadruples)',
        isCorrect: true,
        explanation:
          'Correct! For an O(N^2) algorithm, scaling input by 2x scales runtime by (2)^2 = 4x. Therefore, 5 seconds × 4 = 20 seconds.',
      },
      {
        id: 'opt-prac-c',
        text: '25 seconds (quintuples)',
        isCorrect: false,
        explanation: 'Incorrect. $(2)^2 = 4$, not 5.',
      },
      {
        id: 'opt-prac-d',
        text: '50 seconds (tenfold)',
        isCorrect: false,
        explanation: 'Incorrect. Tenfold scaling occurs on exponential or cubic algorithms, not quadratic.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Recognizes quadratic $(N)^2$ scaling factor when input size is multiplied.',
        'Calculates $(2)^2 = 4x$ runtime multiplier.',
        'Applies multiplier to original duration ($5 \\times 4 = 20$s).',
      ],
      evidenceMethod: 'asymptotic_scaling_prediction',
      targetDepth: 'Applied prediction of execution duration under scaling input sizes',
    },
    evidenceNote:
      'Assesses independent calculation of scaling impacts across complexity classes.',
    version: '1.0.0',
    rubricRevision: 'cm056-l03-prac-v1',
  },

  recap: {
    summaryPoints: [
      'Big-O ($O$) is an asymptotic upper bound; Big-Omega ($\\Omega$) is an asymptotic lower bound; Big-Theta ($\\Theta$) is a tight bound.',
      'In any polynomial, the highest-order term completely dominates computation as $n \\to \\infty$.',
      'The growth hierarchy: $O(1) < O(\\log n) < O(n) < O(n \\log n) < O(n^2) < O(2^n) < O(n!)$.',
      'Doubling input size in an $O(N)$ algorithm doubles runtime ($2x$), while in an $O(N^2)$ algorithm it quadruples runtime ($4x$).',
    ],
    deliberatePracticePrompt:
      'Rank the following functions in order of asymptotic growth: $n!, 2^n, n^2, n \\log n, n, \\log n, 1$.',
    nextSuggestedOutcome: {
      id: 'CM-057-L02',
      title: 'Solve frequency and hash lookup problems',
      status: 'published',
    },
  },
}
