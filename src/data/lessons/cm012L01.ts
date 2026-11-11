import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM012_L01: LessonDefinition = {
  metadata: {
    id: 'CM-012-L01',
    moduleId: 'CM-012',
    moduleTitle: 'Counting and probability',
    competencyId: 'MATH-04',
    competencyTitle: 'Apply combinatorics, permutations, combinations, and elementary probability',
    title: 'Counting Arrangements and Selections Without Double Counting',
    family: 'Math',
    level: 'Beginner',
    estimatedMinutes: 15,
    estimatedMinutesLabel: '12–15 minutes (estimated)',
    prerequisites: [
      {
        id: 'NONE',
        title: 'Basic arithmetic and algebraic operations',
        status: 'satisfied',
        detail: 'Assumes basic multiplication, factorials, and set concepts.',
      },
    ],
    learningObjectives: [
      'Apply the Fundamental Counting Principle (Rule of Product) and Rule of Sum to sequential decision processes.',
      'Differentiate ordered arrangements (Permutations: $P(n, r)$) from unordered selections (Combinations: $C(n, r) = \\binom{n}{r}$).',
      'Compute factorials ($n!$) and explain why dividing by $r!$ eliminates order-dependent overcounting.',
      'Apply the Principle of Inclusion-Exclusion ($|A \\cup B| = |A| + |B| - |A \\cap B|$) to prevent double-counting overlapping sets.',
      'Solve practical software combinatorial problems (password keyspace sizes, committee selections, and test matrix dimensions).',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm012l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-012-L01',
      sourceDocumentRef: 'docs/research-baseline/02_SPECIFICATIONS/data/CURRICULUM_427_LEAF_OUTLINES.csv',
      authoringMethod: 'structured_manual',
      license: 'CC-BY-4.0 (Original Educational Material)',
      rightsAttribution: 'PlacementOS Curriculum Working Group',
    },
    lastReviewed: '2026-11-05',
    author: 'PlacementOS Curriculum Working Group',
    license: 'CC-BY-4.0 (Original Educational Material)',
    references: [
      {
        title: 'Rosen, K. H.: Discrete Mathematics and Its Applications (Chapter 6: Counting)',
        url: 'https://www.mheducation.com/',
        note: 'Canonical textbook covering the product rule, sum rule, pigeonhole principle, and permutations/combinations.',
      },
      {
        title: 'ACM/IEEE CS2023 Curriculum Guidelines: Discrete Structures (DS/Counting)',
        url: 'https://csed.acm.org/',
        note: 'Combinatorial analysis required for space-time algorithm complexity and cryptographic keyspaces.',
      },
      {
        title: 'Knuth, D. E.: The Art of Computer Programming, Vol. 4A (Combinatorial Algorithms)',
        url: 'https://www-cs-faculty.stanford.edu/~knuth/taocp.html',
        note: 'The foundational masterwork on combinatorial enumeration in computer science.',
      },
    ],
  },

  epigraph: {
    quote: 'Counting sounds simple until you realize that counting without a system either misses cases or counts the same thing twice.',
    citation: 'Combinatorial Mathematics Maxim',
  },

  why: {
    context:
      'How many possible 8-character passwords exist? How many distinct pairs of servers can talk to each other in a network of 50 nodes? How many test cases are required to test all combinations of three settings? Answering these questions requires combinatorics: the mathematical art of systematic counting.',
    importance:
      'Combinatorics governs algorithm efficiency (Big-O analysis), cryptography (brute-force keyspace difficulty), and database query planning. Learning to count without double-counting is the first step toward mastering probability and performance analysis.',
    successCriteria: [
      'State whether order matters in a given problem scenario (permutation vs combination).',
      'Accurately calculate $P(n, r)$ and $C(n, r)$ using factorials.',
      'Correctly apply the Principle of Inclusion-Exclusion to subtract overlapping sets.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic multiplication and division.',
      'Familiarity with factorials (e.g. $4! = 4 \\times 3 \\times 2 \\times 1 = 24$, with $0! = 1$).',
    ],
    reassurance:
      'We do not expect you to do large mental arithmetic. We focus on the core structural formulas and decision trees that make counting easy.',
  },

  sections: [
    {
      id: 'sec-counting-principles',
      title: '1. The Fundamental Rules of Counting: Product and Sum',
      lead: 'Complex counting problems break down into sequences of independent choices or mutually exclusive options.',
      paragraphs: [
        'All combinatorics is built on two primary rules:',
        '1. **The Product Rule (Sequential Choices: "AND")**:\n   If a procedure can be broken down into a sequence of two tasks, where task 1 can be done in $m$ ways and task 2 can be done in $n$ ways, then there are $m \\times n$ ways to do the combined procedure.\n   *Example*: A user chooses a 4-digit PIN where each digit is $0–9$. There are $10 \\times 10 \\times 10 \\times 10 = 10^4 = 10,000$ possible PINs.',
        '2. **The Sum Rule (Disjoint Alternatives: "OR")**:\n   If a task can be done either by choosing from set $A$ (size $m$) OR set $B$ (size $n$), and the two sets share zero elements in common (mutually exclusive), there are $m + n$ ways to choose.\n   *Example*: A student can pick a research project from 5 software topics or 4 hardware topics: $5 + 4 = 9$ choices.',
      ],
      keyTerms: [
        {
          term: 'Product Rule (Rule of Product)',
          definition: 'A counting principle stating that if a composite event consists of sequential independent choices, the total number of outcomes is the product of the possibilities at each step.',
        },
        {
          term: 'Sum Rule (Rule of Sum)',
          definition: 'A counting principle stating that if an event can occur in one of several mutually exclusive ways, the total number of outcomes is the sum of the individual outcomes.',
        },
      ],
      callout: {
        type: 'analogy',
        title: 'Analogy: The Dinner Menu',
        content:
          'If a restaurant offers 3 appetizers and 4 main courses, the Product Rule says there are $3 \\times 4 = 12$ distinct full meals (Appetizer AND Main). If you are only ordering ONE single dish (Appetizer OR Main), the Sum Rule says you have $3 + 4 = 7$ total choices.',
        limitation:
          'The Sum Rule requires the options to be mutually exclusive. If an item appears in both categories (e.g. a dish served as either appetizer or main), using the pure sum rule double-counts the shared dish.',
      },
    },
    {
      id: 'sec-permutations-combinations',
      title: '2. Permutations vs. Combinations: Does Order Matter?',
      lead: 'The central question in combinatorics is: does the sequence of arrangement matter?',
      paragraphs: [
        'When selecting $r$ items from a pool of $n$ distinct items:',
        '• **Permutations (Order MATTERS)**:\n  An ordered arrangement. Sequences $(A, B)$ and $(B, A)$ are different outcomes.\n  *Formula*: $P(n, r) = \\frac{n!}{(n - r)!} = n \\times (n - 1) \\times \\dots \\times (n - r + 1)$.\n  *Example*: Electing a President, Vice President, and Secretary from a club of 10 members. Since roles are distinct, order matters: $P(10, 3) = \\frac{10!}{7!} = 10 \\times 9 \\times 8 = 720$ outcomes.',
        '• **Combinations (Order DOES NOT Matter)**:\n  An unordered collection or subset. Groups $\\{A, B\\}$ and $\\{B, A\\}$ are the identical group.\n  Because any subset of $r$ items can be arranged in $r!$ ways, calculating permutations overcounts each group by a factor of $r!$. To correct for this overcounting, we divide by $r!$.\n  *Formula*: $C(n, r) = \\binom{n}{r} = \\frac{n!}{r!(n - r)!} = \\frac{P(n, r)}{r!}$.\n  *Example*: Selecting a committee of 3 members from 10 members: $\\binom{10}{3} = \\frac{10 \\times 9 \\times 8}{3 \\times 2 \\times 1} = \\frac{720}{6} = 120$ committees.',
      ],
      keyTerms: [
        {
          term: 'Permutation ($P(n, r)$)',
          definition: 'An ordered arrangement of r elements selected from a set of n distinct elements without repetition.',
        },
        {
          term: 'Combination ($C(n, r) = \\binom{n}{r}$)',
          definition: 'An unordered selection of r elements chosen from a set of n distinct elements without repetition.',
        },
        {
          term: 'Factorial ($n!$)',
          definition: 'The product of all positive integers less than or equal to n, with 0! defined as 1.',
        },
      ],
    },
    {
      id: 'sec-inclusion-exclusion',
      title: '3. The Principle of Inclusion-Exclusion',
      lead: 'When sets overlap, simply adding their sizes double-counts the shared intersection.',
      paragraphs: [
        'Suppose you want to count how many students in a class of 100 take Computer Science ($A$) or Mathematics ($B$).\n• 60 take CS ($|A| = 60$).\n• 50 take Math ($|B| = 50$).\n• 30 take BOTH CS and Math ($|A \\cap B| = 30$).',
        'If you simply add $60 + 50 = 110$, the total exceeds the entire student body! Why? Because the 30 students taking both classes were counted twice: once in the CS tally and once in the Math tally.',
        'To fix this, we apply the **Principle of Inclusion-Exclusion**:\n$|A \\cup B| = |A| + |B| - |A \\cap B|$\nCalculation: $|A \\cup B| = 60 + 50 - 30 = 80$ students.',
      ],
      keyTerms: [
        {
          term: 'Inclusion-Exclusion Principle',
          definition: 'A counting technique that computes the size of the union of sets by adding their individual sizes and subtracting the sizes of their overlapping intersections.',
        },
        {
          term: 'Intersection ($A \\cap B$)',
          definition: 'The set containing all elements that belong simultaneously to both set A and set B.',
        },
      ],
    },
  ],

  diagram: {
    id: 'dia-cm012-venn-perm',
    type: 'ascii-flow',
    title: 'Figure 12.1 — Permutations vs. Combinations Decision Tree & Inclusion-Exclusion',
    caption:
      'Decision flow: Check order importance -> choose P(n,r) or C(n,r); Venn diagram shows subtraction of the overlapping intersection.',
    ariaLabel:
      'Flowchart contrasting Order Matters (P(n,r)) vs Order Irrelevant (divide by r! to get C(n,r)), accompanied by a Venn diagram illustrating |A| + |B| - |A n B|.',
    plateLabelEditorial: 'Plate 12.1 — Combinatorial Classification and Overlap Subtraction',
  },

  workedExample: {
    id: 'ex-cm012-committee-keyspace',
    title: 'Worked Example: Combinatorial Server Cluster Pairing',
    context:
      'A cloud engineer has a cluster of 8 microservice instances. To audit secure inter-service communication, the engineer must determine:\n1. How many direct communication channels exist if every pair of servers must have a mutual connection?\n2. If 3 servers are designated as Primary, Secondary, and Backup, how many ways can these distinct roles be assigned from the 8 servers?',
    scenario:
      'Problem 1: Select 2 servers from 8 where order does not matter (Server A talking to B is the same channel as B talking to A).\nProblem 2: Select 3 servers from 8 where order/roles matter (Primary, Secondary, Backup).',
    steps: [
      {
        stepNumber: 1,
        title: 'Analyze Problem 1 (Channels between pairs)',
        action: 'Determine if order matters',
        explanation:
          'A communication channel connects two servers bidirectionally. Channel {A, B} is identical to channel {B, A}. Order does NOT matter. This is a Combination: $\\binom{8}{2}$.',
        codeOrStructure: 'C(8, 2) = 8! / (2! * 6!)',
        expectedOutcome: 'Formula chosen: C(8, 2).',
      },
      {
        stepNumber: 2,
        title: 'Calculate Problem 1',
        action: 'Compute combination',
        explanation:
          '$\\binom{8}{2} = \\frac{8 \\times 7}{2 \\times 1} = \\frac{56}{2} = 28$ channels.',
        codeOrStructure: 'Result: 28 distinct pairs',
        expectedOutcome: '28 bidirectional channels exist.',
      },
      {
        stepNumber: 3,
        title: 'Analyze Problem 2 (Role assignments)',
        action: 'Determine if order matters',
        explanation:
          'The roles are distinct: Primary, Secondary, Backup. Assigning Server 1 as Primary is completely different from assigning Server 1 as Backup. Order MATTERS. This is a Permutation: $P(8, 3)$.',
        codeOrStructure: 'P(8, 3) = 8! / (8 - 3)! = 8! / 5!',
        expectedOutcome: 'Formula chosen: P(8, 3).',
      },
      {
        stepNumber: 4,
        title: 'Calculate Problem 2',
        action: 'Compute permutation',
        explanation:
          '$P(8, 3) = 8 \\times 7 \\times 6 = 336$ role assignments.',
        codeOrStructure: 'Result: 336 distinct role assignments',
        expectedOutcome: '336 distinct role configurations exist.',
      },
    ],
    takeaway:
      'The exact same pool of 8 servers yielded a combination calculation for mutual channels (28) and a permutation calculation for distinct roles (336). Always ask: does swapping the chosen items create a different outcome?',
  },

  misconceptions: [
    {
      id: 'misc-cm012-1-1',
      misconception: 'Combinations are always larger than permutations.',
      reality:
        'Permutations are always greater than or equal to combinations ($P(n, r) \\ge C(n, r)$) because each combination of $r$ items can be ordered in $r!$ different ways. $C(n, r) = P(n, r) / r!$.',
      whyItMatters:
        'Understanding that combinations divide out the $r!$ arrangements prevents mixing up the formulas.',
    },
    {
      id: 'misc-cm012-1-2',
      misconception: 'To find the size of two combined groups, you just add their individual sizes.',
      reality:
        'Simple addition ($|A| + |B|$) is valid ONLY if the groups are completely disjoint (share zero members). If there is any overlap, you must subtract the intersection ($|A \\cap B|$) to prevent double-counting.',
      whyItMatters:
        'Double-counting leads to invalid probabilities exceeding 100% and inflated resource budgets.',
    },
    {
      id: 'misc-cm012-1-3',
      misconception: 'Zero factorial ($0!$) equals zero.',
      reality:
        'By mathematical definition, $0! = 1$. This ensures that formulas like $\\binom{n}{n} = \\frac{n!}{n! \\cdot 0!} = 1$ (there is exactly 1 way to select all $n$ items) remain consistent and valid.',
      whyItMatters:
        'Believing $0! = 0$ causes division-by-zero confusion in combinatorics.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm012-l01',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-05',
    title: 'Guided Understanding Check: Permutations vs. Combinations',
    prompt:
      'A software test lead needs to select a team of 4 test engineers from a department of 7 available candidates. The 4 selected engineers will all have identical responsibilities on the project. How many different teams can be chosen?',
    options: [
      {
        id: 'opt-a',
        text: '35 teams',
        isCorrect: true,
        explanation:
          'Correct! Since all 4 engineers have identical responsibilities, order does not matter (choosing {Alice, Bob, Carol, Dan} is the identical team to {Dan, Carol, Bob, Alice}). This is a combination: $\\binom{7}{4} = \\frac{7!}{4! \\cdot 3!} = \\frac{7 \\times 6 \\times 5}{3 \\times 2 \\times 1} = \\frac{210}{6} = 35$ teams.',
      },
      {
        id: 'opt-b',
        text: '840 teams',
        isCorrect: false,
        explanation:
          'Incorrect: 840 is $P(7, 4) = 7 \\times 6 \\times 5 \\times 4$. That would only be correct if the 4 engineers had 4 distinct ranked positions (Lead, Deputy, Auditor, Writer). Since roles are identical, order does not matter; you must divide by $4! = 24$.',
      },
      {
        id: 'opt-c',
        text: '28 teams',
        isCorrect: false,
        explanation:
          'Incorrect: 28 is $7 \\times 4$, which is not the correct combinatorial formula.',
      },
      {
        id: 'opt-d',
        text: '5,040 teams',
        isCorrect: false,
        explanation:
          'Incorrect: 5,040 is $7!$, which is the number of ways to arrange all 7 people in a line.',
      },
    ],
    hint: 'Does the order of selection matter if all team members have identical responsibilities? If not, use combinations C(7, 4).',
    evidenceNote:
      'Formative understanding check. Evaluates classification of combinations and factorial simplification.',
  },

  independentPractice: {
    id: 'prac-cm012-l01',
    version: '1.0.0',
    rubricRevision: '2026-11-05',
    title: 'Independent Practice: Inclusion-Exclusion in API Request Auditing',
    scenario:
      'In a daily log audit of 500 web server requests:\n• 240 requests came from mobile clients ($M$).\n• 180 requests contained authentication tokens ($A$).\n• 70 requests were mobile clients that also contained authentication tokens ($M \\cap A$).',
    prompt:
      'Calculate the total number of requests that were EITHER mobile OR authenticated ($|M \\cup A|$), and determine how many requests were neither mobile nor authenticated.',
    options: [
      {
        id: 'p-opt-a',
        text: 'Mobile OR Authenticated: $240 + 180 - 70 = 350$ requests.\nNeither mobile nor authenticated: $500 - 350 = 150$ requests.',
        isCorrect: true,
        explanation:
          'Correct! By the Principle of Inclusion-Exclusion:\n$|M \\cup A| = |M| + |A| - |M \\cap A| = 240 + 180 - 70 = 350$.\nThe requests having neither property are the complement of the union: $500 - 350 = 150$.',
      },
      {
        id: 'p-opt-b',
        text: 'Mobile OR Authenticated: $240 + 180 = 420$ requests.\nNeither: $500 - 420 = 80$ requests.',
        isCorrect: false,
        explanation:
          'Incorrect: This forgot to subtract the 70 overlapping requests, double-counting authenticated mobile requests.',
      },
      {
        id: 'p-opt-c',
        text: 'Mobile OR Authenticated: $240 + 180 + 70 = 490$ requests.\nNeither: $500 - 490 = 10$ requests.',
        isCorrect: false,
        explanation:
          'Incorrect: The intersection must be subtracted, not added.',
      },
      {
        id: 'p-opt-d',
        text: 'Mobile OR Authenticated: 70 requests.\nNeither: 430 requests.',
        isCorrect: false,
        explanation:
          'Incorrect: 70 is only the intersection (both), not the union (either).',
      },
    ],
    rubric: {
      observableCriteria: [
        'Applies the Principle of Inclusion-Exclusion formula: $|A \\cup B| = |A| + |B| - |A \\cap B|$.',
        'Computes the union size correctly ($240 + 180 - 70 = 350$).',
        'Computes the complement size correctly ($500 - 350 = 150$).',
      ],
      evidenceMethod: 'Unfamiliar worked response with set-cardinality justification rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Session-evaluated formative practice. Measures application of the Inclusion-Exclusion Principle to eliminate double counting in real data audits.',
  },

  recap: {
    summaryPoints: [
      'The Product Rule multiplies choices in a sequence (AND); the Sum Rule adds mutually exclusive choices (OR).',
      'Permutations ($P(n, r) = \\frac{n!}{(n-r)!}$) count arrangements where order matters.',
      'Combinations ($C(n, r) = \\binom{n}{r} = \\frac{n!}{r!(n-r)!}$) count subsets where order does not matter, dividing out the $r!$ redundant orderings.',
      'The Principle of Inclusion-Exclusion ($|A \\cup B| = |A| + |B| - |A \\cap B|$) prevents double-counting overlapping sets.',
      'By definition, $0! = 1$.',
    ],
    deliberatePracticePrompt:
      'Compute $\\binom{5}{2}$ and $P(5, 2)$ by hand on paper. Verify that $P(5, 2) = \\binom{5}{2} \\times 2!$.',
    nextSuggestedOutcome: {
      id: 'CM-012-L02',
      title: 'Model events and compute elementary probabilities',
      status: 'Planned Outcome',
    },
  },
}
