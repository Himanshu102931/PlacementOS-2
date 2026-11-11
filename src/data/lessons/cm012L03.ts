import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM012_L03: LessonDefinition = {
  metadata: {
    id: 'CM-012-L03',
    moduleId: 'CM-012',
    moduleTitle: 'Counting and probability',
    competencyId: 'MATH-04',
    competencyTitle: 'Apply combinatorics, permutations, combinations, and elementary probability',
    title: 'Calculating Conditional Probability and Explaining Assumptions',
    family: 'Math',
    level: 'Beginner',
    estimatedMinutes: 15,
    estimatedMinutesLabel: '12–15 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-012-L02',
        title: 'Modeling Events and Computing Elementary Probabilities',
        status: 'satisfied',
        detail: 'Assumes understanding of sample spaces, joint probability, and Kolmogorov’s axioms.',
      },
    ],
    learningObjectives: [
      'Define conditional probability $P(A|B)$ as the probability of event $A$ given that event $B$ has occurred.',
      'Compute conditional probabilities using the reduced sample space formula: $P(A|B) = \\frac{P(A \\cap B)}{P(B)}$ (where $P(B) > 0$).',
      'Distinguish statistical independence ($P(A|B) = P(A)$) from causal connection and mutual exclusivity.',
      'Explain the multiplication rule: $P(A \\cap B) = P(B) \\times P(A|B)$.',
      'Explain the Base Rate Fallacy in medical testing, fraud detection, and spam filtering.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm012l03-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-012-L03',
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
        title: 'Bertsekas, D. P., & Tsitsiklis, J. N.: Introduction to Probability (Chapter 1.3: Conditioning & Independence)',
        url: 'https://athenasc.com/probbook.html',
        note: 'Rigorous mathematical treatment of conditional probability, total probability theorem, and Bayes rule.',
      },
      {
        title: 'Kahneman, D.: Thinking, Fast and Slow (Base Rate Neglect)',
        url: 'https://us.macmillan.com/books/9780374533557/thinkingfastandslow',
        note: 'Cognitive psychology analysis of human misjudgment regarding conditional probabilities.',
      },
      {
        title: 'ACM/IEEE CS2023 Curriculum Guidelines: Discrete Structures (DS/Probability & Bayes)',
        url: 'https://csed.acm.org/',
        note: 'Foundations of Bayesian reasoning for machine learning and diagnostic systems.',
      },
    ],
  },

  epigraph: {
    quote: 'When new information arrives, the universal sample space shrinks to match the new reality.',
    citation: 'Bayesian Probability Maxim',
  },

  why: {
    context:
      'If an automated fraud detection system flags a transaction as suspicious with 99% accuracy, does that mean there is a 99% chance the user is a criminal? Counterintuitively, the answer is often less than 10%! Failing to understand conditional probability and base rates leads engineers to build alert systems that drown on-call developers in false alarms.',
    importance:
      'Conditional probability is the engine driving spam filters, automated medical diagnosis, A/B testing, and AI recommendation engines. Knowing how to calculate $P(A|B)$ and recognize its assumptions is essential for modern data-driven engineering.',
    successCriteria: [
      'State the formal formula for conditional probability with denominator constraints.',
      'Determine whether two events are statistically independent.',
      'Solve a realistic false-positive scenario illustrating the Base Rate Fallacy.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Sample spaces and classical probability from CM-012-L02.',
      'Set intersections ($A \\cap B$) and fractions.',
    ],
    reassurance:
      'We visualize conditional probability using 2x2 frequency tables with real population numbers so you can see where every fraction comes from.',
  },

  sections: [
    {
      id: 'sec-conditional-definition',
      title: '1. Conditioning: Shrinking the Sample Space',
      lead: 'Conditional probability updates the probability of an event in light of new evidence.',
      paragraphs: [
        'Suppose you roll a fair 6-sided die. The probability of rolling a 2 is $P(\\text{Roll 2}) = \\frac{1}{6}$.',
        'Now suppose a friend looks at the die and reveals: "The number rolled is EVEN!"',
        'How does this new information change the probability? The old sample space $S = \\{1, 2, 3, 4, 5, 6\\}$ is no longer relevant. We now know that the outcome MUST belong to the subset $B = \\{2, 4, 6\\}$.',
        'The event "roll a 2" within this new, reduced sample space of 3 outcomes has probability $\\frac{1}{3}$.',
        'We write this as $P(A|B)$, read as "the probability of $A$ given $B$":\n$$P(A|B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{|A \\cap B|}{|B|}$$\n*Crucial mathematical constraint*: This formula is defined if and only if $P(B) > 0$. You cannot condition on an impossible event.',
      ],
      keyTerms: [
        {
          term: 'Conditional Probability ($P(A|B)$)',
          definition: 'The probability that event A occurs given the knowledge that event B has already occurred: P(A|B) = P(A n B) / P(B).',
        },
        {
          term: 'Reduced Sample Space',
          definition: 'The subset of the original sample space that serves as the new universal set once conditioning evidence is established.',
        },
      ],
      callout: {
        type: 'analogy',
        title: 'Analogy: The Filtered Spreadsheet',
        content:
          'Imagine a spreadsheet with 1,000 rows. Overall, 100 rows are flagged as high-priority ($10\\%$). Now you click the filter dropdown on the Department column and select "Cybersecurity" (which has only 50 rows). Out of those 50 rows, 25 are high-priority. The conditional probability of high-priority GIVEN Cybersecurity is $25 / 50 = 50\\%$. The denominator shrunk from 1,000 to 50.',
        limitation:
          'In spreadsheets, filtering is visual. In probability, conditioning algebraically rescales all remaining probabilities so their new sum equals 1.',
      },
    },
    {
      id: 'sec-independence-multiplication',
      title: '2. Independence and the Multiplication Rule',
      lead: 'Two events are independent if knowing that one occurred provides zero information about the other.',
      paragraphs: [
        'By rearranging the conditional probability formula, we obtain the **General Multiplication Rule**:\n$$P(A \\cap B) = P(B) \\times P(A|B) = P(A) \\times P(B|A)$$',
        '**Definition of Independence**:\nTwo events $A$ and $B$ are **statistically independent** if and only if:\n$$P(A|B) = P(A)$$\nKnowing that $B$ happened did not change the likelihood of $A$ at all! Substituting this into the multiplication rule yields the famous special case for independent events:\n$$P(A \\cap B) = P(A) \\times P(B) \\iff A \\text{ and } B \\text{ are independent}$$',
        'If $P(A \\cap B) \\ne P(A)P(B)$, the events are **dependent**.',
      ],
      keyTerms: [
        {
          term: 'Statistical Independence',
          definition: 'A condition where the occurrence of event B has no influence on the probability of event A: P(A|B) = P(A), or equivalently P(A n B) = P(A)P(B).',
        },
        {
          term: 'Multiplication Rule',
          definition: 'The theorem stating that the joint probability of two events is the product of the probability of one and the conditional probability of the other: P(A n B) = P(B) * P(A|B).',
        },
      ],
    },
    {
      id: 'sec-base-rate-fallacy',
      title: '3. The Base Rate Fallacy: False Positives in Practice',
      lead: 'When an underlying condition is rare, even a 99% accurate test produces mostly false alarms.',
      paragraphs: [
        'Consider a security scanner designed to detect corrupted hard drives in a data center of 100,000 drives:',
        '• **Base Rate (Prior)**: Hardware corruption is rare: only 1 in 1,000 drives is corrupted ($0.1\\%$). Out of 100,000 drives, exactly **100 are corrupted**, and **99,900 are healthy**.',
        '• **Test Accuracy (True Positive Rate)**: If a drive is corrupted, the scanner flags it as corrupted with $99\\%$ accuracy. (Flags $99$ of the 100 corrupted drives).',
        '• **False Positive Rate**: If a drive is healthy, the scanner mistakenly flags it as corrupted $1\\%$ of the time. Out of 99,900 healthy drives, $1\\%$ is **999 false alarms**!',
        'Now, the scanner beeps: a drive has been flagged as corrupted. What is the probability that the drive is ACTUALLY corrupted?\n$$P(\\text{Corrupted} | \\text{Flagged}) = \\frac{\\text{True Positives}}{\\text{Total Positives}} = \\frac{99}{99 + 999} = \\frac{99}{1,098} \\approx 0.0901 \\text{ (approx. } 9.0\\%!\\text{)}$$',
        'Despite a "99% accurate" scanner, when the alarm sounds, there is only a **9% chance** the drive is actually broken! 91% of the alarms are false positives because the underlying base rate is so rare. This counterintuitive phenomenon is the **Base Rate Fallacy**.',
      ],
      keyTerms: [
        {
          term: 'Base Rate Fallacy (Base Rate Neglect)',
          definition: 'A cognitive and probabilistic error where people evaluate conditional probability P(A|B) while ignoring the prior base rate prevalence P(A).',
        },
        {
          term: 'False Positive',
          definition: 'A test result that incorrectly indicates the presence of a condition when the condition is actually absent.',
        },
      ],
    },
  ],

  diagram: {
    id: 'dia-cm012-bayes-tree',
    type: 'ascii-flow',
    title: 'Figure 12.3 — Natural Frequency Tree for the Base Rate Fallacy',
    caption:
      'Starting from 100,000 drives, healthy drives outnumber corrupted drives by 999 to 1, causing false alarms (999) to dwarf true positives (99).',
    ariaLabel:
      'Frequency tree showing 100,000 drives branching into 100 Corrupted and 99,900 Healthy. Corrupted branches into 99 Flagged, 1 Missed. Healthy branches into 999 Flagged (False Positives) and 98,901 Clean. Ratio is 99 / (99 + 999) = 9%.',
    plateLabelEditorial: 'Plate 12.3 — Natural Frequency Tree and Conditional False Positive Derivation',
  },

  workedExample: {
    id: 'ex-cm012-two-way-table',
    title: 'Worked Example: Calculating Conditional Probabilities from a Contingency Table',
    context:
      'An engineering team surveys 200 developers regarding their preferred language (Python vs JavaScript) and their primary role (Backend vs Frontend).',
    scenario:
      'Data Table:\n• Backend: 80 Python, 20 JavaScript (Total = 100 Backend)\n• Frontend: 20 Python, 80 JavaScript (Total = 100 Frontend)\n• Column Totals: 100 Python, 100 JavaScript (Grand Total = 200 developers)',
    steps: [
      {
        stepNumber: 1,
        title: 'Calculate P(Python) - Prior Probability',
        action: 'Find fraction of all developers who prefer Python',
        explanation:
          'Total Python = 100. Grand Total = 200.\n$P(\\text{Python}) = \\frac{100}{200} = 0.50$ (50%).',
        codeOrStructure: 'P(Python) = 100 / 200 = 0.50',
        expectedOutcome: 'P(Python) = 0.50.',
      },
      {
        stepNumber: 2,
        title: 'Calculate P(Python | Backend) - Conditional Probability',
        action: 'Restrict sample space to Backend developers only',
        explanation:
          'Condition: Developer is in Backend ($B$). Total Backend developers = 100.\nOut of these 100 backend developers, 80 prefer Python.\n$P(\\text{Python} | \\text{Backend}) = \\frac{80}{100} = 0.80$ (80%).',
        codeOrStructure: 'P(Python | Backend) = 80 / 100 = 0.80',
        expectedOutcome: 'P(Python | Backend) = 0.80.',
      },
      {
        stepNumber: 3,
        title: 'Test for Statistical Independence',
        action: 'Compare P(Python | Backend) with P(Python)',
        explanation:
          '$P(\\text{Python} | \\text{Backend}) = 0.80$, while $P(\\text{Python}) = 0.50$.\nBecause $0.80 \\ne 0.50$, the preference for Python is NOT independent of being a Backend developer. The two variables are statistically dependent.',
        codeOrStructure: 'P(A | B) != P(A) => Dependent',
        expectedOutcome: 'Confirmed: Language preference depends on role.',
      },
    ],
    takeaway:
      'Conditioning on "Backend" shifted the probability of preferring Python from 50% to 80%. When conditioning changes the probability, the events are dependent.',
  },

  misconceptions: [
    {
      id: 'misc-cm012-3-1',
      misconception: 'P(A | B) is always equal to P(B | A).',
      reality:
        'This is the Prosecutor’s Fallacy! $P(A|B)$ and $P(B|A)$ are completely different quantities. For example: $P(\\text{Cloudy} | \\text{Rain}) \\approx 1.0$ (if it is raining, it is almost certainly cloudy), but $P(\\text{Rain} | \\text{Cloudy}) \\approx 0.15$ (most cloudy days do not rain). Never invert conditional probabilities without Bayes’ theorem.',
      whyItMatters:
        'Confusing $P(A|B)$ with $P(B|A)$ leads to catastrophic misinterpretations of diagnostic tests and security alerts.',
    },
    {
      id: 'misc-cm012-3-2',
      misconception: 'If a medical or security test is 95% accurate, a positive test result means you have a 95% chance of having the condition.',
      reality:
        'If the condition is rare (e.g. 1 in 10,000), false positives from the large healthy population will vastly outnumber the true positives, making the actual conditional probability much lower (Base Rate Fallacy).',
      whyItMatters:
        'Understanding base rates prevents engineers from creating noisy alerting systems that cause on-call alert fatigue.',
    },
    {
      id: 'misc-cm012-3-3',
      misconception: 'You can calculate conditional probability when the conditioning event has probability zero (P(B) = 0).',
      reality:
        'The formula $P(A|B) = \\frac{P(A \\cap B)}{P(B)}$ requires dividing by $P(B)$. In standard discrete probability, division by zero is undefined. You cannot condition on an impossible event.',
      whyItMatters:
        'In algorithm design, guarding against zero-probability denominators prevents runtime ZeroDivisionError exceptions.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm012-l03',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-05',
    title: 'Guided Understanding Check: Reduced Sample Space and Independence',
    prompt:
      'In a computer science department of 100 students:\n• 40 students know C++\n• 50 students know Python\n• 20 students know BOTH C++ and Python\n\nIf a student is chosen at random and found to know Python, what is the conditional probability that they ALSO know C++ ($P(\\text{C++} | \\text{Python})$), and are the skills independent?',
    options: [
      {
        id: 'opt-a',
        text: '$P(\\text{C++} | \\text{Python}) = \\frac{20}{50} = 0.40$ (40%). The skills ARE independent because $P(\\text{C++} | \\text{Python}) = 0.40 = P(\\text{C++})$.',
        isCorrect: true,
        explanation:
          'Correct! The reduced sample space of Python learners is 50. Of those 50, 20 know C++. Thus, $P(\\text{C++} | \\text{Python}) = \\frac{20}{50} = 0.40$.\nThe overall probability of knowing C++ is $P(\\text{C++}) = \\frac{40}{100} = 0.40$.\nBecause $P(\\text{C++} | \\text{Python}) = P(\\text{C++}) = 0.40$, knowing Python provides zero information about whether someone knows C++. The events are statistically independent!',
      },
      {
        id: 'opt-b',
        text: '$P(\\text{C++} | \\text{Python}) = \\frac{20}{40} = 0.50$ (50%). The skills are dependent.',
        isCorrect: false,
        explanation:
          'Incorrect: The conditioning event is Python, so the denominator must be the total Python students (50), not C++ students (40).',
      },
      {
        id: 'opt-c',
        text: '$P(\\text{C++} | \\text{Python}) = \\frac{20}{100} = 0.20$ (20%).',
        isCorrect: false,
        explanation:
          'Incorrect: 0.20 is the joint probability $P(\\text{C++} \\cap \\text{Python})$, not the conditional probability (which divides by $P(\\text{Python}) = 0.50$).',
      },
      {
        id: 'opt-d',
        text: '$P(\\text{C++} | \\text{Python}) = 0.70$ (70%).',
        isCorrect: false,
        explanation:
          'Incorrect: 0.70 is the union probability $P(\\text{C++} \\cup \\text{Python}) = 0.40 + 0.50 - 0.20$, not conditional probability.',
      },
    ],
    hint: 'Use the conditional formula: divide the intersection (students who know both) by the total students who know Python. Compare that result to P(C++).',
    evidenceNote:
      'Formative understanding check. Evaluates conditional probability calculation and testing for statistical independence.',
  },

  independentPractice: {
    id: 'prac-cm012-l03',
    version: '1.0.0',
    rubricRevision: '2026-11-05',
    title: 'Independent Practice: Intrusion Detection and the Base Rate Fallacy',
    scenario:
      'A network security appliance monitors incoming web packets:\n• Prevalence: 1 out of every 1,000 packets is a malicious exploit ($P(\\text{Malicious}) = 0.001$).\n• Sensitivity (True Positive): The appliance correctly triggers an alert on 95% of malicious packets ($P(\\text{Alert} | \\text{Malicious}) = 0.95$).\n• False Alarm Rate: The appliance mistakenly triggers an alert on 5% of benign packets ($P(\\text{Alert} | \\text{Benign}) = 0.05$).\n\nSuppose the network monitors 100,000 incoming packets.',
    prompt:
      'Construct a natural frequency breakdown (or use Bayes\' rule) to calculate the conditional probability that a packet is ACTUALLY malicious given that the alarm sounded ($P(\\text{Malicious} | \\text{Alert})$).',
    options: [
      {
        id: 'p-opt-a',
        text: 'Total packets: 100,000.\n• Malicious packets: 100. True alerts: $100 \\times 0.95 = 95$.\n• Benign packets: 99,900. False alerts: $99,900 \\times 0.05 = 4,995$.\n• Total alerts: $95 + 4,995 = 5,090$.\n$P(\\text{Malicious} | \\text{Alert}) = \\frac{95}{5,090} \\approx 0.0187$ (approx. 1.87% probability!).',
        isCorrect: true,
        explanation:
          'Correct! Despite high test sensitivity (95%), the tiny base rate (0.1%) means that false alerts from benign packets (4,995) completely drown out true alerts (95). Only about 1.9% of alerts represent genuine attacks! This is the Base Rate Fallacy in cybersecurity monitoring.',
      },
      {
        id: 'p-opt-b',
        text: '$P(\\text{Malicious} | \\text{Alert}) = 0.95$ (95%) because the appliance sensitivity is 95%.',
        isCorrect: false,
        explanation:
          'Incorrect: This commits the Base Rate Fallacy by ignoring the 4,995 false alarms generated by benign packets.',
      },
      {
        id: 'p-opt-c',
        text: '$P(\\text{Malicious} | \\text{Alert}) = 0.50$ (50%) because the packet is either malicious or it is not.',
        isCorrect: false,
        explanation:
          'Incorrect: Binary outcomes are rarely equally likely; ignoring prevalence rates leads to severe miscalculations.',
      },
      {
        id: 'p-opt-d',
        text: '$P(\\text{Malicious} | \\text{Alert}) = 0.001$ (0.1%) because the test provides zero useful information.',
        isCorrect: false,
        explanation:
          'Incorrect: The test did provide useful information (it increased the probability from 0.1% to 1.9%, a 19-fold increase in risk), but it is not 95%.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Calculates true positive count accurately ($100 \\times 0.95 = 95$).',
        'Calculates false positive count accurately ($99,900 \\times 0.05 = 4,995$).',
        'Computes the total alert denominator ($95 + 4,995 = 5,090$).',
        'Derives the final conditional probability ($95 / 5,090 \\approx 1.87\\%$) and articulates the base rate neglect effect.',
      ],
      evidenceMethod: 'Unfamiliar worked response with Bayesian frequency analysis rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Session-evaluated formative practice. Measures real-world application of conditional probability to diagnostic systems and false-positive auditing.',
  },

  recap: {
    summaryPoints: [
      'Conditional probability $P(A|B) = \\frac{P(A \\cap B)}{P(B)}$ rescales probabilities over the reduced sample space where $B$ is known to hold.',
      'Conditioning is mathematically defined only when $P(B) > 0$.',
      'Two events are independent if and only if $P(A|B) = P(A)$, or equivalently $P(A \\cap B) = P(A)P(B)$.',
      '$P(A|B)$ does NOT equal $P(B|A)$; confusing them is the Prosecutor’s Fallacy.',
      'The Base Rate Fallacy proves that when a condition is rare, high-accuracy diagnostic tests produce predominantly false positives.',
    ],
    deliberatePracticePrompt:
      'In a deck of 52 cards, what is the probability of drawing an Ace ($A$)? Now suppose you are told the card is a Spade ($B$). What is $P(A|B)$? Are the events "Ace" and "Spade" independent?',
    nextSuggestedOutcome: {
      id: 'CM-013-L01',
      title: 'Calculate mean, median, mode and spread',
      status: 'Planned Outcome',
    },
  },
}
