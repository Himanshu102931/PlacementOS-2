import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM012_L02: LessonDefinition = {
  metadata: {
    id: 'CM-012-L02',
    moduleId: 'CM-012',
    moduleTitle: 'Counting and probability',
    competencyId: 'MATH-04',
    competencyTitle: 'Apply combinatorics, permutations, combinations, and elementary probability',
    title: 'Modeling Events and Computing Elementary Probabilities',
    family: 'Math',
    level: 'Beginner',
    estimatedMinutes: 15,
    estimatedMinutesLabel: '12–15 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-012-L01',
        title: 'Counting Arrangements and Selections Without Double Counting',
        status: 'satisfied',
        detail: 'Assumes ability to count sample spaces using product rule and combinations.',
      },
    ],
    learningObjectives: [
      'Define the sample space ($S$), elementary outcomes, and events ($E \\subseteq S$) of a random experiment.',
      'Compute classical probability $P(E) = \\frac{|E|}{|S|}$ for equally likely outcomes.',
      'Apply Kolmogorov’s probability axioms: $0 \\le P(E) \\le 1$ and $P(S) = 1$.',
      'Compute complementary probability $P(E\') = 1 - P(E)$ to simplify "at least one" problems.',
      'Calculate the probability of the union of two events using the Addition Rule: $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm012l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-012-L02',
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
        title: 'Bertsekas, D. P., & Tsitsiklis, J. N.: Introduction to Probability (Chapter 1)',
        url: 'https://athenasc.com/probbook.html',
        note: 'MIT standard curriculum on sample spaces, probability axioms, and discrete probability laws.',
      },
      {
        title: 'Kolmogorov, A. N.: Foundations of the Theory of Probability',
        url: 'https://archive.org/details/foundationsofthe00kolm',
        note: 'The foundational 1933 axiomatic formulation of modern probability theory.',
      },
      {
        title: 'ACM/IEEE CS2023 Curriculum Guidelines: Discrete Structures (DS/Probability)',
        url: 'https://csed.acm.org/',
        note: 'Discrete probability requirements for randomized algorithms, hashing, and system reliability.',
      },
    ],
  },

  epigraph: {
    quote: 'Probability theory is nothing but common sense reduced to calculation.',
    citation: 'Pierre-Simon Laplace (Essai philosophique sur les probabilités, 1814)',
  },

  why: {
    context:
      'In computer systems, uncertainty is everywhere: network packets can be dropped, hard drives fail with specific failure rates, hash tables encounter hash collisions, and machine learning models output confidence scores. To design reliable systems out of unreliable components, software engineers model uncertainty using probability theory.',
    importance:
      'From load balancing and automated testing to randomized algorithms and site reliability engineering (SRE), probability calculations allow engineers to quantify risk and guarantee system uptime.',
    successCriteria: [
      'Formally define a sample space and identify the subset representing an event.',
      'Calculate exact classical probabilities as fractions and percentages.',
      'Use the complement rule to calculate "at least one" probabilities in under three steps.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic fractions, decimals, and percentages.',
      'Combinatorial counting techniques from CM-012-L01.',
    ],
    reassurance:
      'Probability begins with simple ratios of counting. If you can count the favorable outcomes and count the total possibilities, you can calculate probabilities.',
  },

  sections: [
    {
      id: 'sec-sample-spaces-events',
      title: '1. Experiments, Sample Spaces, and Events',
      lead: 'Probability models a random experiment by defining all possible outcomes and selecting subsets.',
      paragraphs: [
        'To calculate probability rigorously, we use three formal concepts:',
        '1. **Random Experiment**: An observational process whose outcome cannot be predicted with certainty in advance, but whose possible outcomes are known (e.g. rolling a die, pinging a remote server, or selecting a user at random).',
        '2. **Sample Space ($S$)**: The set of ALL possible elementary outcomes. Every single outcome must be mutually exclusive and exhaustive.\n   *Example*: Rolling a standard 6-sided die: $S = \\{1, 2, 3, 4, 5, 6\\}$, so $|S| = 6$.',
        '3. **Event ($E$)**: Any subset of the sample space ($E \\subseteq S$). An event occurs if the actual outcome of the experiment belongs to $E$.\n   *Example*: Event $A$ = "rolling an even number": $A = \\{2, 4, 6\\}$, so $|A| = 3$.',
      ],
      keyTerms: [
        {
          term: 'Sample Space ($S$)',
          definition: 'The universal set of all mutually exclusive possible outcomes of a random experiment.',
        },
        {
          term: 'Event ($E$)',
          definition: 'A specific subset of outcomes in a sample space ($E \\subseteq S$).',
        },
      ],
      callout: {
        type: 'analogy',
        title: 'Analogy: The Dartboard',
        content:
          'Imagine a dartboard where the entire board is the Sample Space $S$. An Event $E$ is the red bullseye circle. The probability of hitting the bullseye (assuming darts land uniformly at random) is simply the area of the bullseye divided by the total area of the board.',
        limitation:
          'In continuous geometric probability, areas represent outcomes. In discrete computing, we count individual discrete outcomes rather than measuring continuous areas.',
      },
    },
    {
      id: 'sec-classical-axioms',
      title: '2. Classical Probability and Kolmogorov’s Axioms',
      lead: 'When all outcomes are equally likely, probability is the ratio of favorable cases to total cases.',
      paragraphs: [
        'Under the **Classical Definition of Probability** (Laplace\'s rule), if all elementary outcomes in a finite sample space $S$ are equally likely to occur, the probability of an event $E$ is:\n$$P(E) = \\frac{|E|}{|S|} = \\frac{\\text{Number of favorable outcomes}}{\\text{Total number of possible outcomes}}$$',
        'For our die roll: $P(\\text{Even}) = \\frac{|\\{2, 4, 6\\}|}{|\\{1, 2, 3, 4, 5, 6\\}|} = \\frac{3}{6} = \\frac{1}{2} = 0.5$ (50%).',
        'Modern mathematics grounds this in **Kolmogorov’s Three Axioms of Probability**:',
        '1. **Axiom 1 (Non-negativity)**: For any event $E$, $0 \\le P(E) \\le 1$. Probability cannot be negative, and cannot exceed 1 (100%).',
        '2. **Axiom 2 (Certainty)**: The probability of the entire sample space is 1 ($P(S) = 1$). Something in the sample space is guaranteed to happen.',
        '3. **Axiom 3 (Additivity of Disjoint Events)**: If two events $A$ and $B$ are mutually exclusive (disjoint, meaning $A \\cap B = \\emptyset$), then $P(A \\cup B) = P(A) + P(B)$.',
      ],
      keyTerms: [
        {
          term: 'Classical Probability',
          definition: 'The ratio of the number of favorable outcomes to the total number of equally likely outcomes in a finite sample space.',
        },
        {
          term: 'Mutually Exclusive (Disjoint) Events',
          definition: 'Events that cannot happen simultaneously ($A \\cap B = \\emptyset$), meaning the occurrence of one precludes the other.',
        },
      ],
    },
    {
      id: 'sec-complement-addition-rules',
      title: '3. The Complement Rule and the General Addition Rule',
      lead: 'Two powerful algebraic rules simplify calculating compound and negated events.',
      paragraphs: [
        '1. **The Complement Rule**: The complement of an event $E$, written $E\'$ or $E^c$, represents the event that $E$ does NOT occur. Because $E$ and $E\'$ partition the entire sample space $S$, their sum is 1:\n$$P(E) + P(E\') = 1 \\implies P(E) = 1 - P(E\')$$\n*The "At Least One" Shortcut*: If asked to compute "the probability that at least one server fails out of 5", calculating 1 failure, 2 failures, 3 failures, etc., is tedious. The complement of "at least one fails" is "ZERO servers fail". It is vastly simpler to calculate $P(\\text{At least 1 fails}) = 1 - P(\\text{None fail})$.',
        '2. **The General Addition Rule**: When events $A$ and $B$ are NOT mutually exclusive (they can happen together), simply adding their probabilities double-counts their intersection:\n$$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$$\nThis is the exact probability analogue of the Principle of Inclusion-Exclusion.',
      ],
      keyTerms: [
        {
          term: 'Complementary Event ($E\'$)',
          definition: 'The event consisting of all outcomes in the sample space that are not in E; P(E\') = 1 - P(E).',
        },
        {
          term: 'Addition Rule for Probability',
          definition: 'The theorem stating that for any two events A and B, P(A u B) = P(A) + P(B) - P(A n B).',
        },
      ],
    },
  ],

  diagram: {
    id: 'dia-cm012-prob-venn',
    type: 'ascii-flow',
    title: 'Figure 12.2 — Probability Spaces and the Addition Rule',
    caption:
      'The sample space S encloses events A and B; their overlapping region P(A n B) is subtracted once to find P(A u B).',
    ariaLabel:
      'Venn diagram showing sample space box S = 1.0, with overlapping circles A and B, showing P(A u B) = P(A) + P(B) - P(A n B).',
    plateLabelEditorial: 'Plate 12.2 — Axiomatic Probability Space and Overlap Adjustment',
  },

  workedExample: {
    id: 'ex-cm012-server-reliability',
    title: 'Worked Example: Multi-Server Availability and the Complement Rule',
    context:
      'A cloud architecture deploys two independent database replicas, Server A and Server B. During peak hours:\n• Probability Server A remains online: $P(A) = 0.90$ (90% uptime).\n• Probability Server B remains online: $P(B) = 0.90$ (90% uptime).\n• Because they are independent, the probability that BOTH remain online is $P(A \\cap B) = 0.90 \\times 0.90 = 0.81$ (81%).',
    scenario:
      'The system remains functional as long as AT LEAST ONE database server is online ($A \\cup B$). Calculate the overall availability of the database system.',
    steps: [
      {
        stepNumber: 1,
        title: 'Method 1: Apply the General Addition Rule',
        action: 'Calculate P(A u B) using union formula',
        explanation:
          '$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$\n$= 0.90 + 0.90 - 0.81$\n$= 1.80 - 0.81 = 0.99$ (99% uptime).',
        codeOrStructure: 'P(A u B) = 0.90 + 0.90 - 0.81 = 0.99',
        expectedOutcome: 'System availability: 0.99 (99%).',
      },
      {
        stepNumber: 2,
        title: 'Method 2: Verify using the Complement Rule',
        action: 'Calculate 1 - P(Both fail)',
        explanation:
          'Probability Server A fails: $P(A\') = 1 - 0.90 = 0.10$.\nProbability Server B fails: $P(B\') = 1 - 0.90 = 0.10$.\nProbability BOTH fail simultaneously: $0.10 \\times 0.10 = 0.01$ (1%).\nComplement of both failing is at least one online: $1 - 0.01 = 0.99$ (99%).',
        codeOrStructure: 'P(Online) = 1 - (0.10 * 0.10) = 1 - 0.01 = 0.99',
        expectedOutcome: 'System availability: 0.99 (99%).',
      },
    ],
    takeaway:
      'Both methods yield identical results: adding redundancy boosted system availability from 90% (single server) to 99% (two redundant replicas). Notice how the complement rule turned a complex union into a simple one-line multiplication.',
  },

  misconceptions: [
    {
      id: 'misc-cm012-2-1',
      misconception: 'A probability can be 1.5 or -0.2.',
      reality:
        'By Kolmogorov\'s first axiom, probability is strictly bounded between 0 and 1 inclusive ($0 \\le P(E) \\le 1$). If your math ever produces a probability greater than 1 or a negative number, you made a calculation error (usually double-counting).',
      whyItMatters:
        'Sanity-checking that probabilities fall between 0 and 1 is the fastest way to catch algebraic mistakes.',
    },
    {
      id: 'misc-cm012-2-2',
      misconception: '"Mutually exclusive" and "independent" mean the exact same thing.',
      reality:
        'They are completely different concepts! Mutually exclusive means events CANNOT happen together ($P(A \\cap B) = 0$; if A happens, B cannot). Independent means the occurrence of one does not change the probability of the other ($P(A \\cap B) = P(A)P(B)$). Two non-impossible events cannot be both mutually exclusive and independent.',
      whyItMatters:
        'Confusing mutual exclusivity with independence leads to completely invalid probability calculations in network design.',
    },
    {
      id: 'misc-cm012-2-3',
      misconception: 'If you flip a coin 5 times and get Heads every time, Tails is "due" on the next flip.',
      reality:
        'This is the Gambler’s Fallacy. A coin has no memory. On the 6th flip, assuming a fair coin, the probability of Tails is still strictly 0.5 (50%). Past independent events do not alter future probabilities.',
      whyItMatters:
        'Believing past random events influence future independent trials leads to flawed testing and algorithm design.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm012-l02',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-05',
    title: 'Guided Understanding Check: Classical Probability and the Complement Rule',
    prompt:
      'A software deployment pipeline runs 3 automated sanity tests. Each test has an independent 10% probability of failing ($P(\\text{Fail}) = 0.10$, so $P(\\text{Pass}) = 0.90$). What is the probability that AT LEAST ONE of the three tests fails?',
    options: [
      {
        id: 'opt-a',
        text: '0.271 (27.1%)',
        isCorrect: true,
        explanation:
          'Correct! The complement of "at least one test fails" is "ALL three tests pass".\nProbability all three pass: $P(\\text{All Pass}) = 0.90 \\times 0.90 \\times 0.90 = 0.729$.\nBy the complement rule:\n$P(\\text{At least one fails}) = 1 - P(\\text{All Pass}) = 1 - 0.729 = 0.271$ (27.1%).',
      },
      {
        id: 'opt-b',
        text: '0.300 (30%)',
        isCorrect: false,
        explanation:
          'Incorrect: This mistakenly added $0.10 + 0.10 + 0.10 = 0.30$. Simple addition ignores the fact that multiple tests can fail simultaneously (violating mutual exclusivity).',
      },
      {
        id: 'opt-c',
        text: '0.001 (0.1%)',
        isCorrect: false,
        explanation:
          'Incorrect: 0.001 is $0.10^3$, which is the probability that ALL THREE tests fail simultaneously, not that at least one fails.',
      },
      {
        id: 'opt-d',
        text: '0.900 (90%)',
        isCorrect: false,
        explanation:
          'Incorrect: 0.90 is the probability of a single test passing.',
      },
    ],
    hint: 'Use the complement shortcut: What is the probability that ZERO tests fail (all three pass)? Subtract that from 1.',
    evidenceNote:
      'Formative understanding check. Evaluates application of the complement rule to multi-trial failure probabilities.',
  },

  independentPractice: {
    id: 'prac-cm012-l02',
    version: '1.0.0',
    rubricRevision: '2026-11-05',
    title: 'Independent Practice: Applying the Addition Rule to Microservice Failures',
    scenario:
      'A web portal relies on two microservices: a Payment Gateway ($G$) and a User Authentication Service ($U$). An architectural telemetry study shows:\n• Probability the Payment Gateway experiences high latency: $P(G) = 0.20$ (20%).\n• Probability the Auth Service experiences high latency: $P(U) = 0.15$ (15%).\n• Probability BOTH experience high latency simultaneously: $P(G \\cap U) = 0.05$ (5%).',
    prompt:
      'Calculate the probability that the portal suffers degraded performance caused by EITHER the Payment Gateway OR the Auth Service experiencing high latency ($P(G \\cup U)$), and explain what mistake would occur if one simply added 0.20 + 0.15.',
    options: [
      {
        id: 'p-opt-a',
        text: 'Probability of degradation: $P(G \\cup U) = P(G) + P(U) - P(G \\cap U) = 0.20 + 0.15 - 0.05 = 0.30$ (30%). If one simply added $0.20 + 0.15 = 0.35$, it would double-count the 5% of instances where both services degraded at the same time.',
        isCorrect: true,
        explanation:
          'Correct! By the General Addition Rule:\n$P(G \\cup U) = P(G) + P(U) - P(G \\cap U) = 0.20 + 0.15 - 0.05 = 0.30$.\nFailing to subtract the 0.05 intersection overcounts overlapping failure modes, falsely estimating 35% instead of the true 30%.',
      },
      {
        id: 'p-opt-b',
        text: 'Probability of degradation: $0.20 \\times 0.15 = 0.03$ (3%). Adding 0.20 and 0.15 is wrong because probabilities must always be multiplied.',
        isCorrect: false,
        explanation:
          'Incorrect: Multiplication is used for intersection of independent events (BOTH), not union (EITHER).',
      },
      {
        id: 'p-opt-c',
        text: 'Probability of degradation: $0.20 + 0.15 + 0.05 = 0.40$ (40%).',
        isCorrect: false,
        explanation:
          'Incorrect: The overlapping intersection must be subtracted, not added.',
      },
      {
        id: 'p-opt-d',
        text: 'Probability of degradation: $0.05$ (5%) because the joint probability dominates.',
        isCorrect: false,
        explanation:
          'Incorrect: 0.05 is only the joint probability of both failing together, ignoring instances where only one fails.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Applies the Addition Rule formula: $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.',
        'Computes the exact numerical result ($0.20 + 0.15 - 0.05 = 0.30$).',
        'Explains the double-counting error produced by simple unadjusted addition.',
      ],
      evidenceMethod: 'Unfamiliar worked response with probability algebra justification rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Session-evaluated formative practice. Measures real-world system reliability calculation and overlap correction.',
  },

  recap: {
    summaryPoints: [
      'A random experiment produces outcomes in a sample space $S$; an event $E$ is a subset of $S$.',
      'Classical probability: $P(E) = \\frac{|E|}{|S|}$ when all elementary outcomes are equally likely.',
      'Kolmogorov’s Axioms: $0 \\le P(E) \\le 1$, $P(S) = 1$, and $P(A \\cup B) = P(A) + P(B)$ for disjoint events.',
      'Complement Rule: $P(E) = 1 - P(E\')$; invaluable for solving "at least one" problems.',
      'General Addition Rule: $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$ subtracts the double-counted intersection.',
    ],
    deliberatePracticePrompt:
      'A standard 6-sided die is rolled. What is the probability of rolling a number greater than 4 ($A$) OR an odd number ($B$)? Calculate $|S|$, $|A|$, $|B|$, $|A \\cap B|$, and apply the addition rule.',
    nextSuggestedOutcome: {
      id: 'CM-012-L03',
      title: 'Calculate conditional probability and explain assumptions',
      status: 'Planned Outcome',
    },
  },
}
