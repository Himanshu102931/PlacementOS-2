import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM072_L03: LessonDefinition = {
  metadata: {
    id: 'CM-072-L03',
    moduleId: 'CM-072',
    moduleTitle: 'Logical reasoning',
    competencyId: 'APT-03',
    competencyTitle: 'Distinguish valid inference from plausible guessing',
    title: 'Conditional Reasoning: Modus Ponens, Modus Tollens, and Fallacies of Plausibility',
    family: 'Placement',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-072-L02',
        title: 'Categorical Syllogisms: Quantifiers, Euler Diagrams, and the Countermodel Method',
        status: 'satisfied',
        detail: 'Deductive validity and countermodels.',
      },
    ],
    learningObjectives: [
      'Deconstruct conditional "If P, then Q" propositions into antecedent ($P$) and consequent ($Q$).',
      'Apply valid deductive inference rules: Modus Ponens ($P \\rightarrow Q, P \\vdash Q$) and Modus Tollens ($P \\rightarrow Q, \\neg Q \\vdash \\neg P$).',
      'Detect and refute classic conditional fallacies: Affirming the Consequent ($P \\rightarrow Q, Q \\vdash P$) and Denying the Antecedent ($P \\rightarrow Q, \\neg P \\vdash \\neg Q$).',
      'Distinguish strictly necessary deductive inferences from merely plausible inductive guesses.',
      'Identify when available information is logically indeterminate ("Cannot be determined") rather than forcing an unwarranted binary conclusion.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm072l03-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-072-L03',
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
        title: 'Wason, P. C. (1968). Reasoning about a rule. Quarterly Journal of Experimental Psychology',
        url: 'https://doi.org/10.1080/14640746808400161',
        note: 'Classic psychology study demonstrating widespread human susceptibility to affirming the consequent in the Wason Selection Task.',
      },
      {
        title: 'Copi, Irving M. Introduction to Logic (Chapter 8: Propositional Logic and Rules of Inference)',
        url: 'https://www.routledge.com/Introduction-to-Logic/Copi-Cohen-McMahon/p/book/9781138500860',
        note: 'Formal definitions of valid inference forms and informal/formal conditional fallacies.',
      },
    ],
  },

  epigraph: {
    quote: 'Plausibility is what the mind invents when it is too impatient to prove the truth.',
    citation: 'Epistemological Reasoning Maxim',
  },

  why: {
    context:
      'In technical interviews and placement assessments, candidates are frequently presented with scenario statements followed by deductions: "If the server CPU exceeds 90%, an alert email is sent. An alert email was sent. Did the server CPU exceed 90%?" Over 70% of untrained candidates immediately answer "Yes!"—falling directly into a logical fallacy.',
    importance:
      'In production engineering, debugging distributed systems requires distinguishing what a symptom *proves* from what it *merely suggests*. An alert email could have been triggered by disk space exhaustion or manual testing. Treating plausible assumptions as verified facts leads to misdiagnoses, bad code fixes, and failed interviews.',
    successCriteria: [
      'Identify the antecedent and consequent of any conditional rule.',
      'Recognize valid applications of Modus Ponens and Modus Tollens.',
      'Refute invalid deductions caused by Affirming the Consequent or Denying the Antecedent.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic boolean logic: NOT ($\\neg$), AND ($\\land$), and OR ($\\lor$).',
      'The difference between a premise and a conclusion.',
    ],
    reassurance:
      'You only need to memorize two valid patterns (Modus Ponens and Modus Tollens) and two invalid traps to achieve a 100% score on conditional logic.',
  },

  sections: [
    {
      id: 'sec-conditional-rules-and-valid-forms',
      title: '1. The Anatomy of Conditional Logic: Modus Ponens and Modus Tollens',
      lead: 'In a conditional proposition P -> Q, P is the antecedent (sufficient condition) and Q is the consequent (necessary condition).',
      paragraphs: [
        'A conditional statement $P \\rightarrow Q$ ("If $P$, then $Q$") states that whenever $P$ is true, $Q$ is guaranteed to be true. It has two valid deduction rules:',
        '1. **Modus Ponens (Affirming the Antecedent - VALID)**:',
        '   - Premise 1: $P \\rightarrow Q$ ("If it rains, the grass is wet.")',
        '   - Premise 2: $P$ ("It is raining.")',
        '   - Conclusion: **$Q$ ("Therefore, the grass is wet.")** $\\checkmark$',
        '2. **Modus Tollens (Denying the Consequent - VALID)**:',
        '   - Premise 1: $P \\rightarrow Q$ ("If it rains, the grass is wet.")',
        '   - Premise 2: $\\neg Q$ ("The grass is NOT wet.")',
        '   - Conclusion: **$\\neg P$ ("Therefore, it did NOT rain.")** $\\checkmark$',
        'Notice the direction: you can move forward from $P$ to $Q$, or backward by inverting from $\\neg Q$ to $\\neg P$.',
      ],
    },
    {
      id: 'sec-the-two-deadly-fallacies',
      title: '2. The Two Classic Fallacies: Affirming Consequent and Denying Antecedent',
      lead: 'You cannot run the arrow backward, and you cannot negate the front.',
      paragraphs: [
        'Almost all errors in aptitude tests arise from two tempting but invalid fallacies:',
        '1. **Fallacy 1: Affirming the Consequent (INVALID TRAP)**:',
        '   - Premise 1: $P \\rightarrow Q$ ("If it rains, the street gets wet.")',
        '   - Premise 2: $Q$ ("The street is wet.")',
        '   - Flawed Conclusion: "Therefore, it rained." $\\times$ **INVALID!**',
        '   - *Why it fails*: A street cleaning truck or broken fire hydrant could have wet the street! $Q$ does not prove $P$. The answer is **"Cannot be determined"**.',
        '2. **Fallacy 2: Denying the Antecedent (INVALID TRAP)**:',
        '   - Premise 1: $P \\rightarrow Q$ ("If it rains, the street gets wet.")',
        '   - Premise 2: $\\neg P$ ("It is NOT raining.")',
        '   - Flawed Conclusion: "Therefore, the street is NOT wet." $\\times$ **INVALID!**',
        '   - *Why it fails*: Again, a fire hydrant could have made it wet anyway! $\\neg P$ does not prove $\\neg Q$.',
      ],
      tables: [
        {
          id: 'tbl-cm072-l03-conditional-forms',
          caption: 'The Four Conditional Argument Forms',
          headers: ['Pattern Name', 'Premise 1', 'Premise 2', 'Conclusion', 'Status'],
          rows: [
            ['Modus Ponens', 'P → Q', 'P is True', 'Q is True', 'VALID (Necessary)'],
            ['Modus Tollens', 'P → Q', 'Q is False', 'P is False', 'VALID (Necessary)'],
            ['Affirming the Consequent', 'P → Q', 'Q is True', 'P is True', 'FALLACY (Invalid)'],
            ['Denying the Antecedent', 'P → Q', 'P is False', 'Q is False', 'FALLACY (Invalid)'],
          ],
        },
      ],
    },
    {
      id: 'sec-indeterminacy-vs-falsehood',
      title: '3. Indeterminacy: "Cannot Be Determined" Is Often the Correct Answer',
      lead: 'In deductive tests, "False" means proven impossible; "Cannot be determined" means plausible but unproven.',
      paragraphs: [
        'Many placement aptitude questions offer options: A) True, B) False, C) Cannot be determined.',
        '- If an argument is a fallacy (like affirming the consequent), it does NOT mean $P$ is false! It means the available premises do not provide sufficient information to determine whether $P$ is true or false.',
        '- Disciplined engineers embrace **indeterminacy**: recognizing when evidence is incomplete prevents making unwarranted, dangerous assumptions in system diagnosis.',
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm072-l03-debugging-triage',
    title: 'Diagnosing Production Incidents with Conditional Logic',
    context: 'A payment gateway incident investigation.',
    scenario: 'SRE Rule: "If the database connection pool is exhausted (P), the API returns 503 errors (Q)." Fact: The API is returning 503 errors (Q is true). What can be formally deduced about the connection pool?',
    steps: [
      {
        stepNumber: 1,
        title: 'Map rule to formal symbols',
        action: 'Identify P and Q',
        explanation: 'P = "Connection pool exhausted". Q = "API returns 503". Rule: P -> Q.',
        codeOrStructure: 'P -> Q',
        expectedOutcome: 'Conditional structure mapped',
      },
      {
        stepNumber: 2,
        title: 'Evaluate observed evidence against inference rules',
        action: 'Observed fact is Q',
        explanation: 'We are given Q = True. Attempting to conclude P = True matches the form: P -> Q, Q |- P. This is the classic fallacy of Affirming the Consequent!',
        codeOrStructure: 'Form: Affirming the Consequent',
        expectedOutcome: 'Fallacy detected',
      },
      {
        stepNumber: 3,
        title: 'Identify alternative causes and formulate honest conclusion',
        action: 'Consider alternative causes for 503',
        explanation: 'The API could return 503 because downstream third-party banking servers timed out, deployment restarts are occurring, or network routing failed. While pool exhaustion is a plausible guess, it is NOT logically guaranteed.',
        codeOrStructure: 'Conclusion: Cannot be determined without further metric inspection.',
        expectedOutcome: 'Indeterminate state proven',
      },
    ],
    takeaway: 'Observing the consequence (503) does not prove the specific antecedent (database pool); rigorous engineers verify rather than assume.',
  },

  misconceptions: [
    {
      id: 'misc-cm072-l03-if-means-iff',
      misconception: '"If P, then Q" means that P and Q always happen together.',
      reality: '"If P, then Q" is a one-way arrow. It means P implies Q. It does NOT mean "Q implies P", nor does it mean "P if and only if Q". Only a biconditional ("P iff Q") allows two-way deduction.',
      whyItMatters: 'Confusing "if" with "if and only if" causes candidates to fall for Affirming the Consequent every time.',
    },
    {
      id: 'misc-cm072-l03-negation-inversion',
      misconception: 'If it doesn\'t rain, the grass can\'t be wet.',
      reality: 'Denying the antecedent is invalid because consequences can have multiple independent causes (sprinklers, dew, spilled water).',
      whyItMatters: 'Assuming an effect disappears when one cause is absent leads to bad debugging.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm072-l03',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Identifying Valid Conditional Forms',
    prompt:
      'Consider the following premise and observation:\n\n- Premise: `If a candidate scores above 90% on the coding test (C), they are automatically invited to an interview (I).`\n- Observation: `Aman was NOT invited to an interview (NOT I).`\n\nWhat can be logically and necessarily concluded about Aman?',
    options: [
      {
        id: 'opt-a',
        text: 'Aman did not score above 90% on the coding test (NOT C).',
        isCorrect: true,
        explanation:
          'Correct! This is a valid application of **Modus Tollens**: $C \\rightarrow I$, $\\neg I \\vdash \\neg C$. If scoring above 90% guaranteed an interview, and Aman received no interview, it is logically impossible for Aman to have scored above 90%!',
      },
      {
        id: 'opt-b',
        text: 'Aman scored exactly 89%.',
        isCorrect: false,
        explanation: 'Incorrect: We only know he did not score above 90%; his exact score is unknown.',
      },
      {
        id: 'opt-c',
        text: 'Aman was rejected because of a resume issue.',
        isCorrect: false,
        explanation: 'Incorrect: The premise provides no information regarding resume criteria.',
      },
      {
        id: 'opt-d',
        text: 'Nothing can be determined about Aman\'s coding score.',
        isCorrect: false,
        explanation: 'Incorrect: Modus Tollens guarantees that Aman did not score above 90%.',
      },
    ],
    hint: 'If P guarantees Q, and Q did not happen, could P have happened? (Modus Tollens: denying the consequent).',
    evidenceNote: 'Verifies correct application of Modus Tollens in conditional reasoning.',
    version: '1.0.0',
    answerKeyRevision: 'cm072l03-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm072-l03',
    title: 'Independent Practice: Distinguishing Fallacy from Valid Deduction',
    scenario:
      'In a placement screening test, a question presents:\n\n- Rule: `If a commit passes all automated unit tests (T), it is deployed to staging (S).`\n- Case 1: `Commit #101 was deployed to staging (S is true).`\n- Case 2: `Commit #102 failed the automated unit tests (T is false).`',
    prompt:
      'Which conclusions logically follow from the given rule and facts?',
    options: [
      {
        id: 'p-opt-a',
        text: 'Neither: for Case 1, whether Commit #101 passed tests cannot be determined (Affirming the Consequent); for Case 2, whether Commit #102 was deployed cannot be determined (Denying the Antecedent).',
        isCorrect: true,
        explanation:
          'Correct! In Case 1: $T \\rightarrow S$, given $S$. Concluding $T$ is the fallacy of Affirming the Consequent (a developer could have deployed manually with `--force`). It cannot be determined. In Case 2: $T \\rightarrow S$, given $\\neg T$. Concluding $\\neg S$ is the fallacy of Denying the Antecedent (hotfixes might bypass tests). It cannot be determined. Both are classical fallacies!',
      },
      {
        id: 'p-opt-b',
        text: 'Case 1 proves Commit #101 passed tests; Case 2 proves Commit #102 was not deployed.',
        isCorrect: false,
        explanation: 'Incorrect: Both deductions commit formal logical fallacies.',
      },
      {
        id: 'p-opt-c',
        text: 'Only Case 1 is valid; Case 2 is invalid.',
        isCorrect: false,
        explanation: 'Incorrect: Case 1 is Affirming the Consequent, which is invalid.',
      },
      {
        id: 'p-opt-d',
        text: 'Only Case 2 is valid; Case 1 is invalid.',
        isCorrect: false,
        explanation: 'Incorrect: Case 2 is Denying the Antecedent, which is invalid.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Identifies Case 1 as the formal fallacy of Affirming the Consequent.',
        'Identifies Case 2 as the formal fallacy of Denying the Antecedent.',
        'Selects "Cannot be determined" over unwarranted deductive claims.',
      ],
      evidenceMethod: 'Conditional reasoning fallacy identification and indeterminacy evaluation',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies detection of both classic conditional fallacies in software scenario evaluation.',
  },

  recap: {
    summaryPoints: [
      'In conditional logic $P \\rightarrow Q$, $P$ is sufficient for $Q$, and $Q$ is necessary for $P$.',
      'Modus Ponens ($P \\rightarrow Q, P \\vdash Q$) and Modus Tollens ($P \\rightarrow Q, \\neg Q \\vdash \\neg P$) are the two VALID deduction rules.',
      'Affirming the Consequent ($P \\rightarrow Q, Q \\vdash P$) is a FALLACY; $P$ cannot be determined.',
      'Denying the Antecedent ($P \\rightarrow Q, \\neg P \\vdash \\neg Q$) is a FALLACY; $Q$ cannot be determined.',
      'Recognizing indeterminacy ("Cannot be determined") prevents premature assumptions in engineering triage.',
    ],
    deliberatePracticePrompt:
      'Write down a conditional rule from your everyday coding experience. State an observation that would make Modus Tollens valid, and one that would trigger Affirming the Consequent.',
    nextSuggestedOutcome: {
      id: 'CM-072-L04',
      title: 'Practice multi-step reasoning puzzles',
      status: 'Planned Outcome',
    },
  },
}
