import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM010_L04: LessonDefinition = {
  metadata: {
    id: 'CM-010-L04',
    moduleId: 'CM-010',
    moduleTitle: 'Algebra and functions',
    competencyId: 'MATH-02',
    competencyTitle: 'Apply algebra to a quantitative word problem',
    title: 'Modeling Quantitative Word Problems with Algebraic Systems',
    family: 'Mathematics',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-010-L01',
        title: 'Solve single-variable and simultaneous equations',
        status: 'satisfied',
        detail: 'Simultaneous linear systems and algebraic isolation.',
      },
    ],
    learningObjectives: [
      'Extract explicit variables and invariant quantities from natural language problem descriptions.',
      'Construct a system of linear equations representing rates, totals, and budget constraints.',
      'Solve multi-step quantitative problems using substitution or elimination without arithmetic sign slips.',
      'Verify candidate mathematical solutions against physical reality (e.g. non-negative counts, discrete server instances).',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm010l04-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-010-L04',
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
        title: 'OpenStax: College Algebra 2e (Chapter 2: Linear Equation Applications)',
        url: 'https://openstax.org/details/books/college-algebra-2e',
        note: 'Systematic approach to translating word problems into solvable algebraic equations.',
      },
    ],
  },

  epigraph: {
    quote: 'Before you can solve a problem, you must state it in a language that admits of proof. That language is algebra.',
    citation: 'Engineering Axiom',
  },

  why: {
    context:
      'In technical interviews and production software engineering, requirements are almost never delivered as clean equations. Stakeholders describe business needs in prose: "We have 100 cloud instances across two regions, US instances cost $3/hr and EU instances cost $4/hr, and total hourly spend is $340. How many instances are in each region?" Turning prose into algebraic systems is a core engineering and aptitude skill.',
    importance:
      'Translating problem statements into mathematical equations eliminates guessing, enables automation, and prevents costly capacity miscalculations.',
    successCriteria: [
      'Assign distinct named variables with explicit units.',
      'Formulate independent equations for totals and rate-weighted sums.',
      'Solve the system and sanity check results against domain constraints.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Solving 2x2 simultaneous linear equations.',
      'Rate-unit multiplication (e.g. dollars per hour multiplied by hours equals dollars).',
    ],
    reassurance:
      'Word problems become simple when you follow a repeatable 4-step pipeline: Name variables, Write equations, Solve, and Check bounds.',
  },

  sections: [
    {
      id: 'sec-translation-pipeline',
      title: 'The 4-Step Word Problem Translation Pipeline',
      lead:
        'Every quantitative word problem contains hidden mathematical structures. Uncovering them requires methodical extraction.',
      paragraphs: [
        'Step 1: Identify the Unknowns. Define explicit single-letter variables with units. Never just say "x is servers"; specify "x = number of standard servers, y = number of high-memory servers".',
        'Step 2: Translate Total Counts. Statements about combined quantities translate into simple sum equations: "Total servers is 100" becomes $x + y = 100$.',
        'Step 3: Translate Weighted Rates. Statements about costs, capacities, or times translate into rate equations: "Standard costs $3/hr and high-memory costs $4/hr, totaling $340" becomes $3x + 4y = 340$.',
        'Step 4: Solve and Verify. Use substitution or elimination, then plug the solutions back into both original word constraints.',
      ],
      keyTerms: [
        {
          term: 'Constraint Equation',
          definition: 'A mathematical equation representing an immutable limitation or requirement within a problem domain.',
        },
        {
          term: 'Sanity Check',
          definition: 'Verifying that a calculated mathematical value makes logical sense in the real world (e.g. positive integer values for physical objects).',
        },
      ],
    },
  ],

  technicalNotes: [
    {
        id: 'tn-integer-programming',
        number: '1.1',
      title: 'Continuous Solutions vs Discrete Realities',
      content:
        'Standard linear algebra solves over the continuous real numbers. If your solution yields 14.3 servers, you must consider whether fractional allocation is valid or whether ceiling/floor integer programming rules apply.',    },
  ],

  diagram: {
    id: 'diag-word-problem-flow',
    title: 'The Word Problem Algebraic Pipeline',
    caption: 'Transforming natural language requirements into verified numerical solutions.',
    type: 'ascii-flow',
    asciiArt: `
+-----------------------+     1. Identify Variables     +--------------------+
| Word Problem Prose    | ----------------------------> | x = Standard       |
| Total: 100            |                               | y = High-Memory    |
| Cost: $340            |                               +--------------------+
+-----------------------+                                         |
                                                                  v 2. Formulate
+-----------------------+     4. Verify Solution        +--------------------+
| x = 60 Standard       | <---------------------------- | x + y = 100        |
| y = 40 High-Memory    |                               | 3x + 4y = 340      |
+-----------------------+                               +--------------------+
`,
  },

  workedExample: {
    id: 'wex-cm010-l04',
    title: 'Worked Example: Multi-Tier Cloud VM Provisioning',
    context: 'Infrastructure capacity planning.',
    scenario:
      'A software company provisions 120 total server instances across Micro and Standard tiers. Micro instances have 2 GB RAM each, and Standard instances have 8 GB RAM each. The total provisioned RAM across all instances is 480 GB. Calculate the exact number of Micro and Standard instances.',
    steps: [
      {
        stepNumber: 1,
        title: 'Define variables',
        action: 'Assign x to Micro instances and y to Standard instances.',
        explanation: 'x = count of Micro instances, y = count of Standard instances.',
        codeOrStructure: 'x = Micro count, y = Standard count',
        expectedOutcome: 'Variables defined with explicit meanings.',
      },
      {
        stepNumber: 2,
        title: 'Formulate equations',
        action: 'Write count equation and memory equation.',
        explanation: 'Equation 1 (Total instances): x + y = 120. Equation 2 (Total RAM): 2x + 8y = 480.',
        codeOrStructure: 'Eq1: x + y = 120; Eq2: 2x + 8y = 480',
        expectedOutcome: 'System of two linear equations established.',
      },
      {
        stepNumber: 3,
        title: 'Solve by substitution or elimination',
        action: 'Multiply Equation 1 by 2 and subtract from Equation 2.',
        explanation: '2x + 2y = 240. (2x + 8y) - (2x + 2y) = 480 - 240 => 6y = 240 => y = 40. Then x = 120 - 40 = 80.',
        codeOrStructure: 'y = 40 Standard, x = 80 Micro',
        expectedOutcome: 'x = 80, y = 40.',
      },
      {
        stepNumber: 4,
        title: 'Verify against constraints',
        action: 'Check total RAM with calculated values.',
        explanation: '2(80) + 8(40) = 160 + 320 = 480 GB. 80 + 40 = 120 instances. Both constraints hold.',
        codeOrStructure: '160 + 320 == 480 (True)',
        expectedOutcome: 'Solution verified.',
      },
    ],
    takeaway:
      'Separating total quantity from weighted attribute sum produces two independent linear equations that uniquely resolve both unknowns.',
  },

  misconceptions: [
    {
      id: 'misc-cm010-l04-1',
      misconception: 'You should always try to solve word problems with a single variable in your head.',
      reality:
        'Setting up two explicit variables (x and y) is far less prone to mental sign errors than attempting to juggle (120 - x) in a single equation from memory.',
      whyItMatters:
        'Explicit 2-variable systems scale to complex 3-variable and n-variable engineering constraints.',
    },
    {
      id: 'misc-cm010-l04-2',
      misconception: 'If the mathematical solution yields a valid number, the answer is guaranteed correct.',
      reality:
        'Always check the physical context: negative servers, fractional humans, or values exceeding hardware specifications mean the model was formulated incorrectly.',
      whyItMatters:
        'Domain validation catches modeling defects before deployment.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm010-l04',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Ticket Pricing Algebraic Setup',
    prompt:
      'A technical workshop sells 50 total tickets. Student tickets cost $20 and Professional tickets cost $50. Total revenue collected was $1,900. How many student tickets were sold?',
    options: [
      {
        id: 'opt-1',
        text: '20 student tickets',
        isCorrect: true,
        explanation: 'Let s = student, p = professional. s + p = 50 => p = 50 - s. 20s + 50(50 - s) = 1900 => 20s + 2500 - 50s = 1900 => -30s = -600 => s = 20. (Check: 20*20 + 30*50 = 400 + 1500 = 1900).',
      },
      {
        id: 'opt-2',
        text: '30 student tickets',
        isCorrect: false,
        explanation: '30 is the number of professional tickets, not student tickets.',
      },
      {
        id: 'opt-3',
        text: '25 student tickets',
        isCorrect: false,
        explanation: '25 of each would produce 25*20 + 25*50 = 500 + 1250 = 1750, which does not match 1900.',
      },
      {
        id: 'opt-4',
        text: '15 student tickets',
        isCorrect: false,
        explanation: '15 students and 35 professionals yields 300 + 1750 = 2050, which is too high.',
      },
    ],
    hint: 'Set up s + p = 50 and 20s + 50p = 1900. Multiply the first equation by 50 and subtract.',
    evidenceNote: 'Demonstrates extraction and solution of simultaneous equations from quantitative word problem prose.',
  },

  independentPractice: {
    id: 'prac-cm010-l04',
    title: 'Independent Practice: Database Connection Allocation',
    scenario:
      'An application connects to two database pools: Pool A supports 10 queries per connection, and Pool B supports 25 queries per connection. The DBA allows 40 total connections and requires capacity for exactly 640 concurrent queries. How many connections should be assigned to Pool A?',
    prompt:
      'How many connections must be allocated to Pool A to achieve exactly 640 concurrent query capacity across 40 connections?',
    options: [
      {
        id: 'opt-p1',
        text: '24 connections to Pool A (and 16 to Pool B)',
        isCorrect: true,
        explanation: 'Let a = Pool A, b = Pool B. a + b = 40 => b = 40 - a. 10a + 25(40 - a) = 640 => 10a + 1000 - 25a = 640 => -15a = -360 => a = 24. Verify: 24*10 + 16*25 = 240 + 400 = 640.',
      },
      {
        id: 'opt-p2',
        text: '16 connections to Pool A',
        isCorrect: false,
        explanation: '16 is the allocation for Pool B, not Pool A.',
      },
      {
        id: 'opt-p3',
        text: '20 connections to Pool A',
        isCorrect: false,
        explanation: '20 of each yields 20*10 + 20*25 = 200 + 500 = 700 queries, which exceeds the required 640.',
      },
      {
        id: 'opt-p4',
        text: '30 connections to Pool A',
        isCorrect: false,
        explanation: '30*10 + 10*25 = 300 + 250 = 550, which is insufficient.',
      },
    ],
    rubric: {
      targetDepth: 'Applied Word Problem Translation',
      observableCriteria: [
        'Sets up count constraint: a + b = 40',
        'Sets up query rate constraint: 10a + 25b = 640',
        'Solves for Pool A variable correctly: a = 24',
        'Validates total query sum against 640',
      ],
      evidenceMethod: 'algebraic_word_problem_modeling',
    },
    evidenceNote: 'Candidate formulates and solves simultaneous database resource constraints from technical problem description.',
  },

  recap: {
    summaryPoints: [
      'Break quantitative word problems down into unknowns, total sums, and rate-weighted equations.',
      'Simultaneous linear systems allow solving for multiple interdependent resources cleanly.',
      'Always verify numerical answers by plugging them back into both original problem conditions.',
    ],
    deliberatePracticePrompt:
      'A delivery van carries 70 parcels of sizes 2 kg and 5 kg totaling 230 kg. Solve for the number of 2 kg parcels.',
    nextSuggestedOutcome: {
      id: 'CM-020-L03',
      title: 'Handle missing and invalid user input',
      status: 'Published Lesson',
    },
  },
}
