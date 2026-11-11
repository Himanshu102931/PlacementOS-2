import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM011_L02: LessonDefinition = {
  metadata: {
    id: 'CM-011-L02',
    moduleId: 'CM-011',
    moduleTitle: 'Discrete reasoning',
    competencyId: 'MATH-03',
    competencyTitle: 'Apply discrete mathematical logic, truth tables, and proof techniques',
    title: 'Translating Plain-Language Claims into Boolean Logic',
    family: 'Math',
    level: 'Beginner',
    estimatedMinutes: 15,
    estimatedMinutesLabel: '12–15 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-011-L01',
        title: 'Represent simple problems using sets and relations',
        status: 'satisfied',
        detail: 'Assumes basic understanding of elements, sets, and membership.',
      },
    ],
    learningObjectives: [
      'Translate English statements into formal propositional logic formulas using standard connectives (AND, OR, NOT, Implication).',
      'Distinguish inclusive OR ($P \\lor Q$) from everyday exclusive OR ("either tea or coffee, but not both").',
      'Construct and evaluate truth tables for compound propositions.',
      'Formalize conditional statements ($P \\implies Q$), distinguishing hypothesis from conclusion.',
      'Apply De Morgan’s Laws to negate compound conditions in software logic.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm011l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-011-L02',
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
        title: 'Rosen, K. H.: Discrete Mathematics and Its Applications (Chapter 1: Propositional Logic)',
        url: 'https://www.mheducation.com/',
        note: 'The canonical university textbook on discrete structures, propositional logic, and equivalence.',
      },
      {
        title: 'ACM/IEEE CS2023 Curriculum Guidelines: Discrete Structures (DS/Sets, Relations, Functions & Logic)',
        url: 'https://csed.acm.org/',
        note: 'Foundational logical structures required for computer science and algorithms.',
      },
      {
        title: 'Boole, George: An Investigation of the Laws of Thought (Historical Ground Truth)',
        url: 'https://www.gutenberg.org/ebooks/15114',
        note: 'Original algebraic formulation of mathematical logic.',
      },
    ],
  },

  epigraph: {
    quote: 'Natural language is rich with nuance, ambiguity, and emotion; Boolean logic strips away ambiguity to reveal the exact skeletal truth.',
    citation: 'Mathematical Logic Maxim',
  },

  why: {
    context:
      'Human conversation is full of ambiguities: "You can have soup or salad" usually means not both, but "Discount applies if you are a student or a senior" means if you are both, you still qualify. In computer programming and database design, a computer cannot guess which "or" you meant. You must translate messy natural language claims into unambiguous Boolean logic.',
    importance:
      'Every conditional check (`if`), database filter (`WHERE`), search query, and hardware circuit operates on Boolean logic. Mastering formal logic prevents catastrophic logic bugs in software access control and business rules.',
    successCriteria: [
      'Translate English sentences containing "and", "or", "unless", and "if... then" into formal propositional symbols.',
      'Construct a complete 4-row truth table for implication ($P \\implies Q$).',
      'Correctly negate complex Boolean expressions using De Morgan’s laws.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Familiarity with True and False values.',
      'No advanced mathematics or calculus required.',
    ],
    reassurance:
      'We introduce logical symbols one by one with concrete real-life examples and side-by-side truth tables.',
  },

  sections: [
    {
      id: 'sec-propositions-connectives',
      title: '1. Propositions and Basic Connectives (AND, OR, NOT)',
      lead: 'A proposition is a declarative statement that is definitively either True or False, never both.',
      paragraphs: [
        'In mathematical logic, a **proposition** is represented by a letter like $P$ or $Q$.',
        '• "The server is running" is a proposition (it is either True or False).\n• "Please close the door" is NOT a proposition (it is a command).\n• "Is it raining?" is NOT a proposition (it is a question).',
        'We combine propositions using formal connectives:',
        '1. **Conjunction (AND: $\\land$)**: $P \\land Q$ is True ONLY if both $P$ and $Q$ are True simultaneously. If either is False, the conjunction is False.',
        '2. **Disjunction (OR: $\\lor$)**: In mathematics and computer science, OR is **inclusive** by default. $P \\lor Q$ is True if $P$ is True, or $Q$ is True, or BOTH are True. It is False ONLY when both $P$ and $Q$ are False.',
        '3. **Negation (NOT: $\\neg$)**: $\\neg P$ flips the truth value: if $P$ is True, $\\neg P$ is False; if $P$ is False, $\\neg P$ is True.',
      ],
      keyTerms: [
        {
          term: 'Proposition',
          definition: 'A declarative sentence that is either strictly True or strictly False, but not both.',
        },
        {
          term: 'Conjunction (AND / $\\land$)',
          definition: 'A logical operation that evaluates to True if and only if all of its operands are True.',
        },
        {
          term: 'Disjunction (OR / $\\lor$)',
          definition: 'An inclusive logical operation that evaluates to True if at least one of its operands is True.',
        },
      ],
      callout: {
        type: 'analogy',
        title: 'Analogy: The Library Card and the Club Pass',
        content:
          'Conjunction ($P \\land Q$): To enter the laboratory, you must have BOTH an ID badge AND a security clearance ($P \\land Q$). If you have only one, access is denied. Disjunction ($P \\lor Q$): To get a discount, you must be a student OR an alumnus ($P \\lor Q$). If you are both, you definitely get the discount.',
        limitation:
          'In everyday speech, people often use "or" exclusively (e.g. "Do you want coffee or tea?"). In logic and programming, OR is always inclusive unless explicitly stated as XOR (Exclusive OR, $\\oplus$).',
      },
    },
    {
      id: 'sec-implication-logic',
      title: '2. Conditional Implication ($P \\implies Q$)',
      lead: 'A conditional statement asserts that if the premise holds, the conclusion must follow.',
      paragraphs: [
        'The statement "If $P$, then $Q$" is written formally as $P \\implies Q$. Here, $P$ is the **hypothesis** (or antecedent), and $Q$ is the **conclusion** (or consequent).',
        'Consider the promise: "If it rains ($P$), then the match will be cancelled ($Q$)".',
        'When is this promise broken (False)? The promise is broken ONLY when it actually rains ($P$ is True), but the match is played anyway ($Q$ is False)!',
        'What if it does not rain ($P$ is False)? The promise was NOT broken! If it is a sunny day, the match might be played, or it might be cancelled due to heat. In either case, the speaker did not lie. Therefore, in formal logic, **when $P$ is False, the implication $P \\implies Q$ is automatically True** (this is called being *vacuously true*).',
        'Summary Truth Table for $P \\implies Q$:\n• True $\\implies$ True is **True**\n• True $\\implies$ False is **False** (the ONLY way implication fails!)\n• False $\\implies$ True is **True**\n• False $\\implies$ False is **True**',
        'Notice that $P \\implies Q$ is logically equivalent to $\\neg P \\lor Q$.',
      ],
      keyTerms: [
        {
          term: 'Implication ($P \\implies Q$)',
          definition: 'A conditional statement asserting that whenever proposition P is True, proposition Q must also be True; it is False only when P is True and Q is False.',
        },
        {
          term: 'Vacuous Truth',
          definition: 'The principle that a conditional statement is automatically True whenever its antecedent (hypothesis) is False.',
        },
      ],
    },
    {
      id: 'sec-demorgan-laws',
      title: '3. De Morgan’s Laws: Negating Complex Conditions',
      lead: 'Negating a compound statement flips the connectives: AND becomes OR, and OR becomes AND.',
      paragraphs: [
        'When writing software filters or validation rules, developers frequently need to negate a compound condition. Augustus De Morgan formulated two fundamental equivalence theorems:',
        '1. **Negation of Conjunction**: $\\neg (P \\land Q) \\equiv \\neg P \\lor \\neg Q$\n   "It is not the case that you are both rich and famous" means "You are not rich, OR you are not famous (or neither)".',
        '2. **Negation of Disjunction**: $\\neg (P \\lor Q) \\equiv \\neg P \\land \\neg Q$\n   "It is not the case that you can have coffee or tea" means "You cannot have coffee, AND you cannot have tea".',
        'In programming, novice coders frequently write `not (A and B)` as `not A and not B`. This is a catastrophic bug! By De Morgan\'s laws, `not (A and B)` is `not A or not B`.',
      ],
      keyTerms: [
        {
          term: 'De Morgan’s Laws',
          definition: 'A pair of transformation rules relating conjunction and disjunction through negation: ~(P ^ Q) = ~P v ~Q, and ~(P v Q) = ~P ^ ~Q.',
        },
        {
          term: 'Logical Equivalence ($\\equiv$)',
          definition: 'The relationship between two compound propositions that have identical truth values across all possible assignments.',
        },
      ],
    },
  ],

  diagram: {
    id: 'dia-cm011-truth-tables',
    type: 'ascii-flow',
    title: 'Figure 11.1 — Master Truth Tables for Logical Connectives',
    caption:
      'Comparison of AND, OR, Implication, and XOR across all four input combinations.',
    ariaLabel:
      'Table showing truth values for P and Q (TT, TF, FT, FF) across P AND Q, P OR Q, P IMPLIES Q, and NOT P.',
    plateLabelEditorial: 'Plate 11.1 — Truth Table Matrix and Logical Connective Semantics',
  },

  workedExample: {
    id: 'ex-cm011-translation',
    title: 'Worked Example: Translating Campus Security Access Rules into Boolean Logic',
    context:
      'A university IT policy states: "A student is granted server access if they are enrolled in the CS program AND have completed the safety course, UNLESS their account is suspended."',
    scenario:
      'We formalize this plain-language policy into propositional logic.\nLet:\n• $C$: "Student is enrolled in CS"\n• $S$: "Student completed safety course"\n• $A$: "Account is suspended"\n• $Access$: "Granted server access"',
    steps: [
      {
        stepNumber: 1,
        title: 'Break down the positive condition',
        action: 'Translate "enrolled in CS AND completed safety course"',
        explanation:
          'This is a conjunction of two propositions: $C \\land S$. Both must hold.',
        codeOrStructure: 'Positive Condition: (C ^ S)',
        expectedOutcome: '(C ^ S) established.',
      },
      {
        stepNumber: 2,
        title: 'Analyze the "UNLESS" clause',
        action: 'Translate "UNLESS account is suspended"',
        explanation:
          '"Unless $A$" means "as long as $A$ is NOT true" (provided $\\neg A$). If the account is suspended ($A$ is True), access is denied regardless of $C$ and $S$.',
        codeOrStructure: 'Suspension guard: ~A',
        expectedOutcome: 'Guard condition: ~A.',
      },
      {
        stepNumber: 3,
        title: 'Combine into a unified proposition',
        action: 'Formulate the complete Access expression',
        explanation:
          'Access is granted if and only if the student has both prerequisites AND is not suspended:\n$Access \\equiv (C \\land S) \\land \\neg A$.',
        codeOrStructure: 'Access = (C ^ S) ^ ~A',
        expectedOutcome: 'Formula: (C ^ S) ^ ~A.',
      },
      {
        stepNumber: 4,
        title: 'Apply De Morgan’s Law to find when access is DENIED',
        action: 'Negate the Access expression: ~Access',
        explanation:
          '$\\neg Access \\equiv \\neg ((C \\land S) \\land \\neg A)$\nBy De Morgan\'s Law:\n$\\neg (C \\land S) \\lor \\neg (\\neg A)$\n$\\equiv (\\neg C \\lor \\neg S) \\lor A$.\nAccess is denied if the student is not in CS, OR has not completed safety, OR has a suspended account.',
        codeOrStructure: '~Access = ~C v ~S v A',
        expectedOutcome: 'Denied when: ~C v ~S v A.',
      },
    ],
    takeaway:
      'Formal logic eliminates ambiguity. Translating the rule allowed us to mathematically derive the exact conditions for access denial using De Morgan’s laws.',
  },

  misconceptions: [
    {
      id: 'misc-cm011-2-1',
      misconception: 'The statement "P implies Q" means that P causes Q.',
      reality:
        'Logical implication ($P \\implies Q$) does not assert physical causation or temporal sequence. It is strictly a truth-functional relation: it simply asserts that it is impossible for P to be True while Q is False.',
      whyItMatters:
        'Conflating logical implication with physical causation confuses database query logic and mathematical proofs.',
    },
    {
      id: 'misc-cm011-2-2',
      misconception: 'If P is False, the statement "P implies Q" must be False.',
      reality:
        'When the hypothesis P is False, the implication is vacuously True! For example: "If 2 + 2 = 5, then Paris is in France" is a logically TRUE statement because the premise is false.',
      whyItMatters:
        'Understanding vacuous truth is essential for writing conditional guards in algorithms.',
    },
    {
      id: 'misc-cm011-2-3',
      misconception: 'Negating "A and B" produces "not A and not B".',
      reality:
        'This is the classic De Morgan violation! The negation of "A and B" is "not A OR not B". If you fail to meet both conditions, it means you missed at least one of them.',
      whyItMatters:
        'Violating De Morgan\'s laws in software `if` statements creates critical security filter bypasses.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm011-l02',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-05',
    title: 'Guided Understanding Check: Truth Value of Implication and De Morgan',
    prompt:
      'Consider the proposition: "If the database is offline ($P$), then the web application displays an error page ($Q$)".\nUnder which of the following scenarios is this statement logically FALSE?',
    options: [
      {
        id: 'opt-a',
        text: 'The database is offline ($P$ is True), and the web application displays an error page ($Q$ is True).',
        isCorrect: false,
        explanation:
          'Incorrect: True -> True is True. The promise was kept.',
      },
      {
        id: 'opt-b',
        text: 'The database is offline ($P$ is True), but the web application crashes silently without displaying an error page ($Q$ is False).',
        isCorrect: true,
        explanation:
          'Correct! An implication $P \\implies Q$ is False in ONLY one scenario: when the hypothesis $P$ is True, but the promised conclusion $Q$ is False (True -> False is False).',
      },
      {
        id: 'opt-c',
        text: 'The database is online ($P$ is False), and the web application functions normally without displaying an error page ($Q$ is False).',
        isCorrect: false,
        explanation:
          'Incorrect: False -> False is vacuously True. The statement only made a claim about what happens when the database is offline.',
      },
      {
        id: 'opt-d',
        text: 'The database is online ($P$ is False), but the application displays an error page due to a different unrelated network error ($Q$ is True).',
        isCorrect: false,
        explanation:
          'Incorrect: False -> True is vacuously True. The premise was false, so the conditional claim was not violated.',
      },
    ],
    hint: 'Recall the truth table for implication: an "If P then Q" promise is broken in only one single case. What is that case?',
    evidenceNote:
      'Formative understanding check. Evaluates formal understanding of conditional implication truth tables.',
  },

  independentPractice: {
    id: 'prac-cm011-l02',
    version: '1.0.0',
    rubricRevision: '2026-11-05',
    title: 'Independent Practice: Negating a Complex Security Filter with De Morgan',
    scenario:
      'An authentication filter allows a user to access an admin dashboard if:\n`is_admin == True and (has_mfa_token == True or is_on_corporate_vpn == True)`\n\nYou need to write the inverse error-handling branch: under what exact condition should the system DENY access and raise a security alert?',
    prompt:
      'Apply De Morgan’s Laws to negate the access condition and choose the equivalent logical statement representing when access must be denied.',
    options: [
      {
        id: 'p-opt-a',
        text: '`is_admin == False or (has_mfa_token == False and is_on_corporate_vpn == False)`\n(Access is denied if the user is not an admin, OR if they lack both MFA and corporate VPN access simultaneously).',
        isCorrect: true,
        explanation:
          'Correct! Let $A$ = is_admin, $M$ = has_mfa, $V$ = on_vpn. Access is $A \\land (M \\lor V)$.\nNegation: $\\neg [A \\land (M \\lor V)]$\nBy De Morgan: $\\neg A \\lor \\neg (M \\lor V)$\nBy De Morgan again on the inner term: $\\neg A \\lor (\\neg M \\land \\neg V)$.\nAccess is denied if not an admin, or if lacking both MFA and VPN.',
      },
      {
        id: 'p-opt-b',
        text: '`is_admin == False and (has_mfa_token == False or is_on_corporate_vpn == False)`',
        isCorrect: false,
        explanation:
          'Incorrect: This failed to flip the outer AND to OR, meaning a non-admin could slip through if they had MFA!',
      },
      {
        id: 'p-opt-c',
        text: '`is_admin == False and has_mfa_token == False and is_on_corporate_vpn == False`',
        isCorrect: false,
        explanation:
          'Incorrect: This requires all three to fail simultaneously, allowing unauthorized users to gain access if even one attribute is true.',
      },
      {
        id: 'p-opt-d',
        text: '`is_admin == True or has_mfa_token == False`',
        isCorrect: false,
        explanation:
          'Incorrect: This completely mangles the original propositions and would deny access to valid admins.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Correctly applies De Morgan’s first law, converting outer conjunction to disjunction.',
        'Correctly applies De Morgan’s second law, converting inner disjunction to conjunction.',
        'Explains the real-world security consequence of the negated logic expression.',
      ],
      evidenceMethod: 'Unfamiliar worked response with Boolean algebraic reduction rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Session-evaluated formative practice. Measures algebraic manipulation of Boolean expressions using De Morgan’s laws.',
  },

  recap: {
    summaryPoints: [
      'A proposition is a statement that is strictly True or False.',
      'Conjunction ($P \\land Q$) requires both to be True; Disjunction ($P \\lor Q$) is inclusive and requires at least one to be True.',
      'Implication ($P \\implies Q$) is False in only one circumstance: when the premise $P$ is True and the conclusion $Q$ is False.',
      'When the premise $P$ is False, $P \\implies Q$ is vacuously True.',
      'De Morgan’s Laws: $\\neg (P \\land Q) \\equiv \\neg P \\lor \\neg Q$, and $\\neg (P \\lor Q) \\equiv \\neg P \\land \\neg Q$.',
    ],
    deliberatePracticePrompt:
      'Write down on paper the truth table for $(P \\lor Q) \\land \\neg P$. Evaluate all 4 rows for $P$ and $Q$. What simpler single-variable proposition is this expression equivalent to?',
    nextSuggestedOutcome: {
      id: 'CM-011-L03',
      title: 'Distinguish examples, counterexamples and informal proofs',
      status: 'Planned Outcome',
    },
  },
}
