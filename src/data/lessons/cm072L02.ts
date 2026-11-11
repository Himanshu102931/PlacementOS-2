import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM072_L02: LessonDefinition = {
  metadata: {
    id: 'CM-072-L02',
    moduleId: 'CM-072',
    moduleTitle: 'Logical reasoning',
    competencyId: 'APT-03',
    competencyTitle: 'Solve syllogisms and logical deductions',
    title: 'Categorical Syllogisms: Quantifiers, Euler Diagrams, and the Countermodel Method',
    family: 'Placement',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-045-L02',
        title: 'Relational Foundations: NULL Semantics, Three-Valued Logic, and Referential Integrity',
        status: 'satisfied',
        detail: 'Formal logic and set operations.',
      },
    ],
    learningObjectives: [
      'Deconstruct categorical propositions into standard quantifiers: Universal Affirmative (All A are B), Universal Negative (No A are B), Particular Affirmative (Some A are B), and Particular Negative (Some A are not B).',
      'Map categorical propositions to set relationships ($A \\subseteq B$, $A \\cap B = \\emptyset$, $A \\cap B \\neq \\emptyset$).',
      'Apply the Countermodel Method: prove a deductive conclusion is invalid by constructing a single valid scenario where all premises hold but the conclusion is false.',
      'Differentiate between logically necessary conclusions and merely possible/plausible scenarios.',
      'Avoid the existential fallacy: do not assume a category has members from a universal statement without an explicit existence premise.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm072l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-072-L02',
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
        title: 'Copi, Irving M., Cohen, Carl, & McMahon, Kenneth. Introduction to Logic (Chapter 5: Categorical Syllogisms)',
        url: 'https://www.routledge.com/Introduction-to-Logic/Copi-Cohen-McMahon/p/book/9781138500860',
        note: 'Standard academic authority on syllogistic forms, Venn/Euler diagrams, and deductive validity.',
      },
      {
        title: 'Hurley, Patrick J. A Concise Introduction to Logic (Section 5: Categorical Logic)',
        url: 'https://www.cengage.com/c/a-concise-introduction-to-logic-13e-hurley/9781305958098/',
        note: 'Covers modern Boolean interpretation, existential fallacy, and counterexample generation.',
      },
    ],
  },

  epigraph: {
    quote: 'In deductive logic, that which might be true is not true enough. A conclusion must follow with absolute necessity.',
    citation: 'Deductive Logic Principle',
  },

  why: {
    context:
      'Campus placement and technical recruitment assessments (TCS NQT, Infosys, Cognizant, Wipro, eLitmus) heavily test formal logical deduction. These questions present short statements like "All engineers are problem-solvers; Some problem-solvers are artists" and ask which conclusions logically follow.',
    importance:
      'Beginners frequently rely on "gut feeling" or real-world background facts rather than strict formal deduction, leading to traps. In software engineering, code verification, type checking, and security policy evaluation require rigorous deductive reasoning. Mastering set diagrams and countermodels guarantees 100% accuracy on syllogism questions.',
    successCriteria: [
      'Translate natural language statements into precise set relations (All, Some, No).',
      'Construct a countermodel diagram to disprove invalid conclusions.',
      'Identify logically necessary conclusions without assuming unstated real-world facts.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic set concepts: subset ($A \\subseteq B$), intersection ($A \\cap B$), and disjoint sets ($A \\cap B = \\emptyset$).',
    ],
    reassurance:
      'Syllogisms do not test your knowledge of the real world. In fact, real-world common sense can trick you. Treat statements as pure mathematical rules of sets.',
  },

  sections: [
    {
      id: 'sec-four-categorical-propositions',
      title: '1. The Four Classical Categorical Statements',
      lead: 'Every standard syllogism is built from four fundamental quantifier statements.',
      paragraphs: [
        'In formal deductive logic, statements connect a Subject category $S$ with a Predicate category $P$:',
        '1. **Universal Affirmative ("All S are P")**: Every element of $S$ is in $P$. In set notation: $S \\subseteq P$. Circle $S$ is completely inside circle $P$.',
        '2. **Universal Negative ("No S are P")**: Zero elements of $S$ are in $P$. In set notation: $S \\cap P = \\emptyset$. Circles $S$ and $P$ are completely disjoint (zero overlap).',
        '3. **Particular Affirmative ("Some S are P")**: At least one element belongs to both $S$ and $P$. In set notation: $S \\cap P \\neq \\emptyset$. Circles $S$ and $P$ overlap.',
        '4. **Particular Negative ("Some S are not P")**: At least one element belongs to $S$ that is not in $P$. In set notation: $S \\setminus P \\neq \\emptyset$.',
        '**The Definition of "Some"**: In formal logic, "Some" means **"at least one"** (it could be one, five, or even all!). It does NOT imply "some are not".',
      ],
      tables: [
        {
          id: 'tbl-cm072-l02-categorical',
          caption: 'The Four Standard Categorical Statements',
          headers: ['Proposition Type', 'Natural Language', 'Set Relationship', 'Euler Diagram Meaning'],
          rows: [
            ['Type A', 'All S are P', 'S ⊆ P', 'Circle S is fully inside circle P'],
            ['Type E', 'No S are P', 'S ∩ P = ∅', 'Circle S and circle P never touch'],
            ['Type I', 'Some S are P', 'S ∩ P ≠ ∅', 'Circle S and circle P share an overlap'],
            ['Type O', 'Some S are not P', 'S \\ P ≠ ∅', 'There is at least one item in S outside P'],
          ],
        },
      ],
    },
    {
      id: 'sec-countermodel-method',
      title: '2. The Countermodel Method: Disproving Invalid Conclusions',
      lead: 'A conclusion is logically valid if and only if it is true in EVERY possible diagram that satisfies the premises.',
      paragraphs: [
        'A conclusion does not follow just because it *can* be drawn in one diagram. To be a **valid deductive conclusion**, it must be true in **every single valid arrangement** that satisfies the premises.',
        '**The Countermodel Rule**:',
        'To test if a conclusion $C$ is valid:',
        '1. Try your best to draw a diagram (a "countermodel") where all the given premises are TRUE, but the conclusion $C$ is FALSE.',
        '2. If you can find even **ONE single valid scenario** where the conclusion is false, the conclusion is **INVALID** (does not follow)!',
        '3. If it is mathematically impossible to draw any countermodel, then the conclusion is **VALID** (logically necessary).',
      ],
    },
    {
      id: 'sec-existential-fallacy',
      title: '3. The Existential Fallacy and Unstated Assumptions',
      lead: 'In modern formal logic, universal statements (All, No) do not imply that any items actually exist.',
      paragraphs: [
        'Consider the premise: "All unicorns have horns".',
        '- In modern logic, this means: *If* anything is a unicorn, then it has a horn. It does **NOT** imply that unicorns exist!',
        '- **The Existential Fallacy**: Inferring "Some S are P" purely from "All S are P" without an explicit premise stating that category $S$ contains at least one real member.',
        '- In placement exams, treat categories purely as abstract sets. Never assume an overlap or existence unless explicitly stated by a premise.',
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm072-l02-syllogism-audit',
    title: 'Auditing a Syllogism with the Countermodel Technique',
    context: 'Evaluating candidate conclusions in a recruitment screening exam.',
    scenario: 'Premises: 1) "All dogs are mammals." 2) "Some mammals are swimmers." Test Conclusion: "Some dogs are swimmers."',
    steps: [
      {
        stepNumber: 1,
        title: 'Formalize premises into set conditions',
        action: 'Map to set notation',
        explanation: 'Premise 1: Dogs ⊆ Mammals (Dogs is inside Mammals). Premise 2: Mammals ∩ Swimmers ≠ ∅ (Mammals overlaps with Swimmers).',
        codeOrStructure: 'D ⊆ M; M ∩ S ≠ ∅',
        expectedOutcome: 'Rules formalized',
      },
      {
        stepNumber: 2,
        title: 'Attempt to construct a countermodel disproving the conclusion',
        action: 'Draw Mammals containing Dogs on the left, and overlapping with Swimmers on the right',
        explanation: 'Can Swimmers overlap with Mammals (e.g. Whales, Otters) WITHOUT touching the Dogs circle? YES! Draw the Swimmers circle intersecting Mammals, but completely outside the Dogs circle.',
        codeOrStructure: 'Scenario: Dogs = {Terrier}; Mammals = {Terrier, Whale}; Swimmers = {Whale, Fish}',
        expectedOutcome: 'Valid countermodel found',
      },
      {
        stepNumber: 3,
        title: 'Evaluate premise satisfaction and conclusion validity',
        action: 'Check countermodel',
        explanation: 'In this countermodel: All dogs are mammals (True: Terrier is mammal). Some mammals are swimmers (True: Whale is both). Is "Some dogs are swimmers" true? FALSE! (Zero dogs swim in this model).',
        codeOrStructure: 'Premises hold, Conclusion fails -> INVALID',
        expectedOutcome: 'Conclusion does NOT follow',
      },
    ],
    takeaway: 'Even if dogs swim in the real world, the conclusion does not logically follow from the given premises because a valid countermodel exists.',
  },

  misconceptions: [
    {
      id: 'misc-cm072-l02-real-world-truth',
      misconception: 'If a conclusion is a known real-world fact, it must logically follow from the statements.',
      reality: 'Deductive validity has nothing to do with real-world truth. If the premises do not mathematically force the conclusion, the answer is "Does not follow", even if the statement is true in everyday life.',
      whyItMatters: 'Relying on real-world common sense is the #1 reason candidates fail placement aptitude reasoning tests.',
    },
    {
      id: 'misc-cm072-l02-some-means-not-all',
      misconception: '"Some A are B" means that some A are definitely NOT B.',
      reality: 'In formal logic, "Some" means "at least one" (quantity >= 1). It is completely compatible with "All A are B". You cannot infer "Some A are not B" from "Some A are B".',
      whyItMatters: 'Assuming "Some" implies "not all" leads to false negative inferences.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm072-l02',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Validating Syllogistic Deductions',
    prompt:
      'Given the following two statements:\n\n1. `All laptops are computers.`\n2. `No computers are kitchen appliances.`\n\nWhich of the following conclusions logically and necessarily follows?',
    options: [
      {
        id: 'opt-a',
        text: '`No laptops are kitchen appliances.`',
        isCorrect: true,
        explanation:
          'Correct! Statement 1 puts Laptops entirely inside Computers ($L \\subseteq C$). Statement 2 states that Computers and Kitchen Appliances share zero overlap ($C \\cap K = \\emptyset$). Since Laptops is completely inside Computers, Laptops can never touch Kitchen Appliances ($L \\cap K = \\emptyset$). No countermodel can be drawn!',
      },
      {
        id: 'opt-b',
        text: '`Some kitchen appliances are laptops.`',
        isCorrect: false,
        explanation: 'Incorrect: Kitchen appliances and computers share zero overlap, so no kitchen appliance can be a laptop.',
      },
      {
        id: 'opt-c',
        text: '`All computers are laptops.`',
        isCorrect: false,
        explanation: 'Incorrect: From "All L are C", you cannot invert to "All C are L" (desktops and servers are computers but not laptops).',
      },
      {
        id: 'opt-d',
        text: '`No conclusions can be drawn.`',
        isCorrect: false,
        explanation: 'Incorrect: "No laptops are kitchen appliances" is a valid, necessary deduction.',
      },
    ],
    hint: 'If circle L is entirely inside circle C, and circle C never touches circle K, can circle L ever touch circle K?',
    evidenceNote: 'Verifies deduction of universal negative conclusion from universal affirmative and universal negative premises.',
    version: '1.0.0',
    answerKeyRevision: 'cm072l02-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm072-l02',
    title: 'Independent Practice: Disproving Syllogisms with Countermodels',
    scenario:
      'In a campus recruitment aptitude round, a candidate is given:\n\n- Statement 1: `All software engineers know Python.`\n- Statement 2: `Some people who know Python are data scientists.`\n\n- Conclusion I: `Some software engineers are data scientists.`\n- Conclusion II: `All data scientists know Python.`',
    prompt:
      'Using the countermodel method, which of the conclusions logically follows with absolute necessity?',
    options: [
      {
        id: 'p-opt-a',
        text: 'Neither Conclusion I nor Conclusion II follows.',
        isCorrect: true,
        explanation:
          'Correct! For Conclusion I: Software Engineers ($SE$) is inside Python ($P$). Data Scientists ($DS$) overlaps with $P$, but the overlap could consist entirely of non-engineers (e.g., statisticians who know Python), leaving $SE \\cap DS = \\emptyset$. Countermodel exists, so Conclusion I does NOT follow. For Conclusion II: "Some P are DS" does NOT mean all DS know Python; some data scientists could use R or Julia only. Conclusion II does NOT follow.',
      },
      {
        id: 'p-opt-b',
        text: 'Only Conclusion I follows.',
        isCorrect: false,
        explanation: 'Incorrect: A valid countermodel exists where the Python data scientists are not software engineers.',
      },
      {
        id: 'p-opt-c',
        text: 'Only Conclusion II follows.',
        isCorrect: false,
        explanation: 'Incorrect: Particular premises ("Some") cannot produce universal conclusions ("All").',
      },
      {
        id: 'p-opt-d',
        text: 'Both Conclusion I and Conclusion II follow.',
        isCorrect: false,
        explanation: 'Incorrect: Neither conclusion is mathematically guaranteed.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Applies countermodel method to demonstrate non-overlap between SE and DS.',
        'Recognizes that "Some" cannot be generalized to "All".',
        'Rejects intuitive real-world plausibility in favor of deductive necessity.',
      ],
      evidenceMethod: 'Countermodel diagramming and deductive validity evaluation',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies ability to identify invalid syllogistic conclusions using countermodels.',
  },

  recap: {
    summaryPoints: [
      'A deductive conclusion is valid if and only if it is true in EVERY valid model that satisfies the premises.',
      'To disprove a proposed conclusion, construct a single countermodel where the premises hold but the conclusion is false.',
      '"Some" in formal logic means "at least one" ($quantity \\ge 1$).',
      'Universal statements ("All", "No") do not imply that members exist (avoid existential fallacy).',
      'Never allow real-world factual beliefs to substitute for formal deductive set proofs.',
    ],
    deliberatePracticePrompt:
      'Given: "No reptiles have fur" and "All snakes are reptiles". Can you draw any diagram where a snake has fur? Explain why.',
    nextSuggestedOutcome: {
      id: 'CM-072-L03',
      title: 'Distinguish valid inference from plausible guessing',
      status: 'Planned Outcome',
    },
  },
}
