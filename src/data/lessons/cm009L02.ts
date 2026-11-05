import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM009_L02: LessonDefinition = {
  metadata: {
    id: 'CM-009-L02',
    moduleId: 'CM-009',
    moduleTitle: 'Numeracy and percentages',
    competencyId: 'MATH-01',
    competencyTitle: 'Compute and interpret ratios and proportions',
    title: 'Computing and Interpreting Ratios and Proportions',
    family: 'Math',
    level: 'Absolute Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-009-L01',
        title: 'Operate with fractions, signed numbers and decimals',
        status: 'satisfied',
        detail: 'Proficiency with fraction multiplication, reduction, and common denominators.',
      },
    ],
    learningObjectives: [
      'Differentiate between part-to-part ratios and part-to-whole ratios.',
      'Scale ratios up and down using multiplicative factors while preserving equivalence.',
      'Solve proportion equations using the cross-multiplication property ($a \\cdot d = b \\cdot c$).',
      'Distinguish between direct proportionality and inverse proportionality.',
      'Maintain dimensional consistency when setting up ratios with differing physical units.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm009l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-009-L02',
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
        title: 'OpenStax: Elementary Algebra 2e (Proportions and Applications)',
        url: 'https://openstax.org/details/books/elementary-algebra-2e',
        note: 'Covers formal ratio definitions, cross-product properties, and scale applications.',
      },
      {
        title: 'NIST Guide to the SI: Unit Consistency and Dimensional Analysis',
        url: 'https://www.nist.gov/pml/special-publication-811',
        note: 'Authoritative rules for unit homogeneity and conversion consistency.',
      },
    ],
  },

  epigraph: {
    quote: 'Proportion is the silent harmony of mathematics: it scales worlds without altering their shape.',
    citation: 'Geometry and Arithmetic Classics',
  },

  why: {
    context:
      'In computer graphics, responsive UI layouts, database partitioning, and placement aptitude exams, scaling quantities proportionally is an everyday requirement. If an image aspect ratio is 16:9, or two servers share traffic in a 3:2 ratio, understanding proportions guarantees exact calculations.',
    importance:
      'Ratios bridge basic arithmetic and algebraic reasoning. Mastery of proportions is essential for data interpretation, algorithm runtime comparisons, and quantitative problem solving.',
    successCriteria: [
      'Convert between a ratio notation a:b and a fraction a/(a+b) of the total.',
      'Solve for an unknown x in a proportion equation a/b = x/d.',
      'Identify whether two changing variables exhibit direct or inverse proportionality.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Understanding of fractions and reducing fractions to lowest terms.',
      'Basic multiplication and division arithmetic.',
    ],
    reassurance:
      'A ratio is simply a comparison of sizes. If you can multiply and divide fractions, solving proportions using cross-multiplication is straightforward and systematic.',
  },

  sections: [
    {
      id: 'sec-ratios-part-to-part-and-whole',
      title: '1. What is a Ratio? Part-to-Part vs. Part-to-Whole',
      lead: 'A ratio compares two quantities by division, indicating how many times one value contains or relates to another.',
      paragraphs: [
        'A ratio can be written in three equivalent formats: with a colon (`a : b`), as a fraction (`a / b`), or in words ("a to b"). Ratios are dimensionless quantities when comparing measurements with identical units.',
        'It is crucial to distinguish **part-to-part** comparisons from **part-to-whole** comparisons:\n- Suppose a software team has 3 backend engineers and 5 frontend engineers. The part-to-part ratio of backend to frontend is 3 : 5.\n- The total team size is 3 + 5 = 8 engineers. The part-to-whole fraction of backend engineers is 3 / 8 (which is 37.5% of the team).',
        'Confusing a part-to-part ratio with a part-to-whole fraction is one of the most common beginner traps in aptitude tests and data analysis.',
      ],
      keyTerms: [
        {
          term: 'Ratio',
          definition: 'A mathematical comparison of two quantities by division, written as a:b or a/b.',
        },
        {
          term: 'Part-to-Part Ratio',
          definition: 'A comparison between two subsets of a population (e.g. backend to frontend).',
        },
        {
          term: 'Part-to-Whole Ratio',
          definition: 'A comparison between a subset and the entire combined population (e.g. backend to total team).',
        },
      ],
    },
    {
      id: 'sec-proportions-cross-multiplication',
      title: '2. Proportions and the Cross-Product Rule',
      lead: 'A proportion is a mathematical statement asserting that two ratios are equal: a / b = c / d.',
      paragraphs: [
        'When two ratios are equal, they form a proportion. For example, 2/3 = 8/12. In any valid proportion a/b = c/d (where b, d != 0), the **cross-products** are strictly equal:\n`a * d = b * c`.',
        'This property allows you to solve for any single unknown value instantly. If an application processes 45 requests every 3 seconds, how many requests will it process in 8 seconds at the same throughput?\n1. Set up the proportion: 45 / 3 = x / 8.\n2. Cross-multiply: 3 * x = 45 * 8.\n3. Compute: 3x = 360, which yields x = 120 requests.',
      ],
      keyTerms: [
        {
          term: 'Proportion',
          definition: 'An equation stating that two ratios are equal (a/b = c/d).',
        },
        {
          term: 'Cross-Multiplication',
          definition: 'A mathematical technique solving a/b = c/d by equating the diagonal products: a * d = b * c.',
        },
      ],
    },
    {
      id: 'sec-direct-vs-inverse',
      title: '3. Direct vs. Inverse Proportionality',
      lead: 'Not all proportional relationships grow in the same direction.',
      paragraphs: [
        '**Direct Proportionality** occurs when two quantities increase or decrease together at a constant ratio: `y = k * x`. If you double x, y doubles. (Example: number of files downloaded vs total data transferred).',
        '**Inverse Proportionality** occurs when one quantity increases while the other decreases such that their product remains constant: `x * y = k` (or `y = k / x`).',
        '**Classic Example of Inverse Proportion**: If 4 parallel worker threads can complete a batch job in 12 minutes, how long will 6 threads take?\n- Total work = 4 threads * 12 minutes = 48 thread-minutes.\n- With 6 threads: 6 * Time = 48 => Time = 8 minutes. As workers increase, time decreases.',
      ],
      keyTerms: [
        {
          term: 'Direct Proportionality',
          definition: 'A relationship where two variables change in the same direction with a constant quotient (y / x = k).',
        },
        {
          term: 'Inverse Proportionality',
          definition: 'A relationship where two variables change in opposite directions with a constant product (x * y = k).',
        },
      ],
    },
  ],

  diagram: {
    id: 'dia-cm009l02-proportion',
    title: 'Direct vs. Inverse Proportionality Comparison',
    type: 'ascii-flow',
    content: `
DIRECT PROPORTION: y = k * x        INVERSE PROPORTION: y = k / x
(e.g., Data = Rate * Time)          (e.g., Time = Work / Workers)

   y ^                                 y ^
     |       /                           |  *
     |      /                            |   *
     |     /                             |    *
     |    /                              |      *
     |   /                               |        *
     +----------> x                      +------------> x
   Doubling x doubles y.               Doubling x halves y.
`,
    caption: 'Figure: Direct proportions yield linear rays through the origin; inverse proportions yield hyperbolas.',
  },

  workedExample: {
    id: 'ex-cm009l02-proportions',
    title: 'Worked Example: Solving a Direct Proportion using Cross-Multiplication',
    context: 'Calculating server request throughput under proportional load.',
    scenario: 'An application handles 45 requests every 3 seconds. How many requests will it handle in 8 seconds at the same throughput?',
    steps: [
      {
        stepNumber: 1,
        title: 'Formulate the Proportion Equation',
        action: 'Equate the two ratios: rate = rate.',
        explanation: '45 requests / 3 seconds = x requests / 8 seconds.',
        codeOrStructure: '45 / 3 = x / 8',
        expectedOutcome: 'Proportion equation established.',
      },
      {
        stepNumber: 2,
        title: 'Apply Cross-Multiplication',
        action: 'Multiply diagonally: a * d = b * c.',
        explanation: '3 * x = 45 * 8.',
        codeOrStructure: '3x = 360',
        expectedOutcome: 'Linear equation in one variable.',
      },
      {
        stepNumber: 3,
        title: 'Solve for Unknown x',
        action: 'Divide both sides by 3.',
        explanation: 'x = 360 / 3 = 120.',
        codeOrStructure: 'x = 120 requests',
        expectedOutcome: 'Exact solution: 120 requests in 8 seconds.',
      },
    ],
    takeaway: 'Cross-multiplication equates diagonal products, transforming proportion fractions into simple linear equations.',
  },

  misconceptions: [
    {
      id: 'misc-cm009l02-1',
      misconception: 'Adding the same number to both terms of a ratio preserves the ratio (2:3 is equivalent to 3:4).',
      reality: 'Ratios are multiplicative comparisons. 2/3 = 0.667 while 3/4 = 0.750. You must multiply or divide both terms by the same scalar.',
      whyItMatters: 'Adding constants corrupts proportions in geometry, graphics scaling, and financial distributions.',
    },
    {
      id: 'misc-cm009l02-2',
      misconception: 'Part-to-part ratios are interchangeable with part-to-whole fractions.',
      reality: 'If ratio of A to B is 3:5, A is 3/(3+5) = 3/8 of the total, NOT 3/5.',
      whyItMatters: 'Confusing part-to-part with part-to-whole leads to severe percentage errors in probability and data analysis.',
    },
    {
      id: 'misc-cm009l02-3',
      misconception: 'All proportional problems increase when the input increases.',
      reality: 'Inverse proportions decrease when input increases (e.g., more worker threads take less elapsed time to complete a fixed backlog).',
      whyItMatters: 'Applying direct proportion formulas to inverse relationships produces absurd answers where more workers take longer.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm009-l02',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-03',
    title: 'Guided Understanding Check: Direct Proportion Scaling',
    prompt:
      'A recipe uses a sugar-to-flour ratio of 2:5. If a baker uses 400 grams of flour, how much sugar is needed?',
    options: [
      {
        id: 'opt-a',
        text: '160 grams',
        isCorrect: true,
        explanation: 'Correct! Set up the proportion: 2/5 = sugar/400. Cross-multiplying: 5 * sugar = 2 * 400 = 800. Sugar = 800 / 5 = 160 grams.',
      },
      {
        id: 'opt-b',
        text: '200 grams',
        isCorrect: false,
        explanation: 'Incorrect: 200/400 would be a 1:2 ratio, not 2:5.',
      },
      {
        id: 'opt-c',
        text: '250 grams',
        isCorrect: false,
        explanation: 'Incorrect: 250/400 would be 5:8.',
      },
      {
        id: 'opt-d',
        text: '1000 grams',
        isCorrect: false,
        explanation: 'Incorrect: The amount of sugar must be less than flour since 2 < 5.',
      },
    ],
    hint: 'Set up the fraction equation 2/5 = x/400 and solve for x using cross-multiplication.',
    evidenceNote:
      'Educational Check: Formative self-check evaluated in memory for immediate feedback. Does not award persistent mastery credit or modify stored evidence.',
  },



  independentPractice: {
    id: 'prac-cm009l02-1',
    rubricRevision: '2026-11-03',
    title: 'Independent Practice: Worker Pool and Inverse Proportions',
    scenario:
      'A data processing pipeline distributes 180,000 incoming logs across worker nodes. When 3 worker nodes are active, they finish the backlog in exactly 60 minutes.\n\nDue to an incoming traffic surge, the cloud infrastructure dynamically scales the cluster up to 5 worker nodes operating at the identical processing speed.\n\nCalculate how many minutes the 5 nodes will require to clear the identical backlog.',
    codeSnippet: 'Workers (w1) = 3, Time (t1) = 60 minutes\nWorkers (w2) = 5, Time (t2) = ?\nRelationship: w * t = constant total workload',
    prompt:
      'What is the exact time required by the 5 worker nodes to complete the job?',
    options: [
      {
        id: 'p-opt-a',
        text: '36 minutes',
        isCorrect: true,
        explanation:
          'Correct! This is an inverse proportion: more workers take less time.\nTotal worker-minutes required = 3 nodes * 60 minutes = 180 node-minutes.\nWith 5 nodes: 5 * t2 = 180 => t2 = 180 / 5 = 36 minutes.',
      },
      {
        id: 'p-opt-b',
        text: '100 minutes',
        isCorrect: false,
        explanation:
          'Incorrect: This incorrectly treats the problem as direct proportion (3/60 = 5/x => x=100), meaning more workers would take longer!',
      },
      {
        id: 'p-opt-c',
        text: '45 minutes',
        isCorrect: false,
        explanation:
          'Incorrect: 5 * 45 = 225 node-minutes, which does not equal 180.',
      },
      {
        id: 'p-opt-d',
        text: '24 minutes',
        isCorrect: false,
        explanation:
          'Incorrect: 180 / 5 is 36, not 24.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Recognizes inverse proportionality relationship between worker pool size and execution time.',
        'Calculates invariant total work unit constant: 3 * 60 = 180 worker-minutes.',
        'Divides total work units by new worker count to find elapsed duration: 180 / 5 = 36.',
      ],
      evidenceMethod: 'Unfamiliar worked response with conceptual justification rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Educational Practice: Evaluated in memory for learner self-reflection. Verified independent evidence is recorded through persistent local events in later milestones.',
  },

  recap: {
    summaryPoints: [
      'A ratio compares two quantities; part-to-part compares subgroups, while part-to-whole compares a subgroup to the total.',
      'Multiply or divide both terms by the same non-zero scalar to produce equivalent ratios.',
      'A proportion asserts two ratios are equal (a/b = c/d); solve using cross-multiplication: a * d = b * c.',
      'Direct proportions grow together (y = kx); inverse proportions move in opposite directions (xy = k).',
      'Adding constants to ratio terms changes the ratio; only multiplicative scaling maintains proportionality.',
    ],
    deliberatePracticePrompt:
      'If an aspect ratio of a responsive video player is 16:9 and the available width is 1280 pixels, calculate the exact proportional height in pixels.',
    nextSuggestedOutcome: {
      id: 'CM-009-L03',
      title: 'Explain percentage change and percentage points',
      status: 'Published Lesson',
    },
  },
}
