import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM011_L03: LessonDefinition = {
  metadata: {
    id: 'CM-011-L03',
    moduleId: 'CM-011',
    moduleTitle: 'Discrete reasoning',
    competencyId: 'MATH-03',
    competencyTitle: 'Apply discrete mathematical logic, truth tables, and proof techniques',
    title: 'Distinguishing Examples, Counterexamples, and Informal Proofs',
    family: 'Math',
    level: 'Beginner',
    estimatedMinutes: 15,
    estimatedMinutesLabel: '12–15 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-011-L02',
        title: 'Translating Plain-Language Claims into Boolean Logic',
        status: 'satisfied',
        detail: 'Assumes understanding of propositions, implication, and truth values.',
      },
    ],
    learningObjectives: [
      'Differentiate universal claims ("for all $x$") from existential claims ("there exists an $x$").',
      'Explain why empirical examples can demonstrate plausibility but can NEVER mathematically prove a universal claim.',
      'Demonstrate how a single valid counterexample definitively disproves a universal statement.',
      'Construct direct informal proofs using algebraic reasoning and definitions (e.g. proof that the sum of two even integers is even).',
      'Identify logical fallacies in reasoning, such as affirming the consequent or circular reasoning.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm011l03-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-011-L03',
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
        title: 'Velleman, D. J.: How to Prove It: A Structured Approach',
        url: 'https://www.cambridge.org/highereducation/books/how-to-prove-it/',
        note: 'The premier introductory text on proof techniques, quantifiers, and mathematical rigor.',
      },
      {
        title: 'ACM/IEEE CS2023 Curriculum Guidelines: Proof Techniques (Direct, Contradiction, Induction)',
        url: 'https://csed.acm.org/',
        note: 'Core discrete reasoning competencies for algorithm analysis and correctness.',
      },
      {
        title: 'Polya, G.: How to Solve It: A New Aspect of Mathematical Method',
        url: 'https://press.princeton.edu/books/paperback/9780691164076/how-to-solve-it',
        note: 'Classic heuristic methods for mathematical problem solving and counterexample discovery.',
      },
    ],
  },

  epigraph: {
    quote: 'No amount of experimentation can ever prove me right; a single experiment can prove me wrong.',
    citation: 'Albert Einstein (Epistemological Principle)',
  },

  why: {
    context:
      'Beginner programmers often test a function with three sample inputs, see that it works, and declare the algorithm "proven correct". Later, in production, an untested edge case causes a system crash. In computer science, passing three test cases is merely three examples; it is not a proof of correctness.',
    importance:
      'Understanding the difference between an example, a counterexample, and a proof is fundamental for writing reliable software, designing test suites, and analyzing algorithms (e.g. proving an algorithm always terminates or never accesses memory out-of-bounds).',
    successCriteria: [
      'Explain why testing a million positive examples cannot prove a universal claim.',
      'Construct a valid counterexample that disproves a false universal claim.',
      'Write a simple step-by-step direct proof based on algebraic definitions.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic algebra (variables like $n$ and $k$, expanding brackets).',
      'Propositional logic from CM-011-L02.',
    ],
    reassurance:
      'Proofs are not mystical spells; they are simply step-by-step logical explanations where each step follows necessarily from the previous one.',
  },

  sections: [
    {
      id: 'sec-quantifiers-and-claims',
      title: '1. Quantifiers: Universal vs. Existential Claims',
      lead: 'Mathematical claims are governed by two fundamental quantifiers: "for all" and "there exists".',
      paragraphs: [
        'Before you can evaluate a mathematical claim, you must identify its quantifier:',
        '1. **Universal Quantifier ($\\forall$: "for all" / "for every")**:\n   A universal statement asserts that a property holds for *every single element* in a domain.\n   Example: "For all integers $n$, if $n$ is even, then $n^2$ is even" ($\\forall n \\in \\mathbb{Z}, \\text{Even}(n) \\implies \\text{Even}(n^2)$).',
        '2. **Existential Quantifier ($\\exists$: "there exists" / "for at least one")**:\n   An existential statement asserts that there is *at least one element* in the domain for which the property holds.\n   Example: "There exists a prime number that is even" ($\\exists p \\in \\mathbb{P}, \\text{Even}(p)$).',
        'The rules of evidence for these two quantifiers are completely asymmetrical:',
        '• To prove an existential claim ($\\exists$), you only need to provide **one single working example** (e.g., $p = 2$ is prime and even; proved!).\n• But to prove a universal claim ($\\forall$), providing examples—even a billion examples—proves nothing! You must provide an argument that covers all infinite possibilities.',
      ],
      keyTerms: [
        {
          term: 'Universal Quantifier ($\\forall$)',
          definition: 'A logical quantifier stating that a predicate is True for all members of a specified domain.',
        },
        {
          term: 'Existential Quantifier ($\\exists$)',
          definition: 'A logical quantifier stating that a predicate is True for at least one member of a specified domain.',
        },
      ],
      callout: {
        type: 'analogy',
        title: 'Analogy: The Black Swan Problem',
        content:
          'For centuries, Europeans believed the universal claim: "All swans are white" because every swan ever observed in Europe was white. Millions of white swan sightings (examples) reinforced this belief. However, in 1697, Dutch explorer Willem de Vlamingh landed in Western Australia and observed a single black swan. That **one counterexample** instantly destroyed the universal claim.',
        limitation:
          'In biology, species classifications can be updated. In mathematics, definitions are rigid: a single counterexample is permanent and fatal to a universal claim.',
      },
    },
    {
      id: 'sec-counterexamples',
      title: '2. The Power of the Counterexample',
      lead: 'A single counterexample permanently disproves a universal statement.',
      paragraphs: [
        'A **counterexample** is a specific element in the domain for which a universal statement fails (where the hypothesis is True, but the conclusion is False).',
        'Consider the famous historical conjecture by mathematician Pierre de Fermat, who proposed that all numbers of the form $F_n = 2^{2^n} + 1$ are prime:\n• $n = 0: F_0 = 2^1 + 1 = 3$ (prime!)\n• $n = 1: F_1 = 2^2 + 1 = 5$ (prime!)\n• $n = 2: F_2 = 2^4 + 1 = 17$ (prime!)\n• $n = 3: F_3 = 2^8 + 1 = 257$ (prime!)\n• $n = 4: F_4 = 2^{16} + 1 = 65,537$ (prime!)',
        'Fermat tested five cases and believed it held for all $n$. However, in 1732, Leonhard Euler calculated $F_5 = 2^{32} + 1 = 4,294,967,297$. Euler showed that $4,294,967,297 = 641 \\times 6,700,417$. It was composite! That single counterexample ($n = 5$) disproved Fermat\'s conjecture forever.',
      ],
      keyTerms: [
        {
          term: 'Counterexample',
          definition: 'A specific case or instance that demonstrates a universal statement is false by satisfying the premise while violating the conclusion.',
        },
        {
          term: 'Conjecture',
          definition: 'A mathematical proposition that is suspected to be true based on preliminary evidence, but has not yet been formally proven or disproven.',
        },
      ],
    },
    {
      id: 'sec-informal-proofs',
      title: '3. Constructing Direct Informal Proofs',
      lead: 'A proof is a deductive argument establishing truth for all cases through definitions.',
      paragraphs: [
        'How do we prove a universal claim if examples are not enough? We use an arbitrary representative variable and formal definitions.',
        'Consider the formal definition of integers:\n• An integer $n$ is **even** if there exists an integer $k$ such that $n = 2k$.\n• An integer $n$ is **odd** if there exists an integer $k$ such that $n = 2k + 1$.',
        'Let us prove: "The sum of any two even integers is always even".',
        '**Direct Proof Structure**:\n1. *Assume the hypothesis*: Let $a$ and $b$ be arbitrary even integers.\n2. *Apply definition*: Since $a$ is even, $a = 2j$ for some integer $j$. Since $b$ is even, $b = 2k$ for some integer $k$.\n3. *Perform algebraic manipulation*: The sum is $a + b = 2j + 2k = 2(j + k)$.\n4. *Conclude by definition*: Since $j$ and $k$ are integers, their sum $m = j + k$ is an integer. Thus, $a + b = 2m$. By definition, $2m$ is an even integer.\n5. *Conclusion*: Because $a$ and $b$ were arbitrary, this holds for all even integers.',
      ],
      keyTerms: [
        {
          term: 'Direct Proof',
          definition: 'A method of proof establishing a conditional statement P -> Q by assuming P is true and showing that Q must necessarily follow via definitions and valid deductions.',
        },
        {
          term: 'Arbitrary Element',
          definition: 'A variable chosen to represent any generic member of a domain without assuming any special properties beyond the domain definition.',
        },
      ],
    },
  ],

  diagram: {
    id: 'dia-cm011-proof-structure',
    type: 'ascii-flow',
    title: 'Figure 11.2 — The Epistemology of Mathematical Proof',
    caption:
      'Examples inspire conjectures, a single counterexample disproves, but only a deductive proof establishes universal truth.',
    ariaLabel:
      'Flowchart showing: Observe Examples -> Formulate Conjecture -> Search for Counterexample -> Found? Disproven. -> No Counterexample -> Direct Proof via Definitions -> Proven Universal Law.',
    plateLabelEditorial: 'Plate 11.2 — Hierarchy of Examples, Counterexamples, and Deductive Proof',
  },

  workedExample: {
    id: 'ex-cm011-counterexample-hunt',
    title: 'Worked Example: Disproving an Algorithm Optimization Claim with a Counterexample',
    context:
      'A software engineer claims: "For any list of positive integers, sorting the list in ascending order and taking the first element will ALWAYS yield the same result as finding the minimum element, and sorting is faster for all list sizes."',
    scenario:
      'We evaluate this technical claim: is it universally true, or can it be disproved with a counterexample?',
    steps: [
      {
        stepNumber: 1,
        title: 'Break the claim into two sub-claims',
        action: 'Isolate Claim A (correctness) and Claim B (performance)',
        explanation:
          'Claim A: The first element of an ascending sorted list is the minimum element. (This is mathematically true by definition of sorting).\nClaim B: "Sorting is faster for all list sizes". This is a universal claim: $\\forall n, \\text{Time}(\\text{Sort}) < \\text{Time}(\\text{FindMin})$.',
        expectedOutcome: 'Claim B isolated for counterexample testing.',
      },
      {
        stepNumber: 2,
        title: 'Recall Computational Complexity Definitions',
        action: 'Compare time complexities of finding min vs sorting',
        explanation:
          'Finding the minimum of an unsorted list of $n$ elements requires a single pass: $O(n)$ time. Sorting an unsorted list requires comparison sorting: at best $O(n \\log n)$ time.',
        expectedOutcome: 'Theoretical basis: Linear scan is asymptotically faster than sorting.',
      },
      {
        stepNumber: 3,
        title: 'Construct a Concrete Counterexample for Claim B',
        action: 'Select a concrete list size where sorting is demonstrably slower',
        explanation:
          'Consider an unsorted array of size $n = 1,000,000$.\n• Finding min requires $1,000,000$ comparisons.\n• Quicksort/Mergesort requires approximately $1,000,000 \\times \\log_2(1,000,000) \\approx 20,000,000$ operations.\nSorting is roughly 20 times slower!',
        expectedOutcome: 'Counterexample constructed: list of size 1,000,000.',
      },
      {
        stepNumber: 4,
        title: 'Formal Conclusion',
        action: 'Disprove the universal claim',
        explanation:
          'Because sorting is significantly slower for $n = 1,000,000$, the universal claim that "sorting is faster for all list sizes" is FALSE.',
        expectedOutcome: 'Claim disproved conclusively by counterexample.',
      },
    ],
    takeaway:
      'A single well-chosen counterexample immediately disproves an overbroad universal engineering claim.',
  },

  misconceptions: [
    {
      id: 'misc-cm011-3-1',
      misconception: 'If my code passes 100 test cases, it is mathematically proven to have zero bugs.',
      reality:
        'As computer scientist Edsger Dijkstra famously observed: "Program testing can be used to show the presence of bugs, but never to show their absence!" Test cases are merely positive examples; they do not prove universal correctness across untested inputs.',
      whyItMatters:
        'Relying on a few passing tests without reasoning about edge cases and invariants leads to critical production failures.',
    },
    {
      id: 'misc-cm011-3-2',
      misconception: 'A counterexample must explain how to fix the problem.',
      reality:
        'A counterexample has only one job: to prove that a universal claim is false by demonstrating a single instance where the premise holds but the conclusion fails. It does not need to propose an alternative solution.',
      whyItMatters:
        'In engineering discussions, presenting a valid counterexample is sufficient to invalidate an unsound proposal.',
    },
    {
      id: 'misc-cm011-3-3',
      misconception: 'To disprove a claim, you need to find many counterexamples.',
      reality:
        'For a universal statement ("all $x$ have property $P$"), exactly ONE valid counterexample is sufficient to completely and permanently destroy the claim.',
      whyItMatters:
        'Do not waste time searching for dozens of counterexamples when a single clear one is decisive.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm011-l03',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-05',
    title: 'Guided Understanding Check: Counterexample Identification',
    prompt:
      'Consider the following universal claim:\n"For all positive integers $n$, the expression $n^2 + n + 41$ produces a prime number."\n(Tested: $n=1 \\implies 43$ (prime), $n=2 \\implies 47$ (prime), $n=3 \\implies 53$ (prime)...)\nWhich of the following values of $n$ provides a valid COUNTEREXAMPLE that disproves this claim?',
    options: [
      {
        id: 'opt-a',
        text: '$n = 41$',
        isCorrect: true,
        explanation:
          'Correct! When $n = 41$, the expression becomes $41^2 + 41 + 41 = 41(41 + 1 + 1) = 41 \\times 43 = 1,763$. Since $1,763$ has factors $41$ and $43$, it is composite (not prime)! This single value $n = 41$ disproves the universal claim completely.',
      },
      {
        id: 'opt-b',
        text: '$n = 4$, which gives $16 + 4 + 41 = 61$',
        isCorrect: false,
        explanation:
          'Incorrect: 61 is a prime number, so $n = 4$ is another positive example, not a counterexample.',
      },
      {
        id: 'opt-c',
        text: '$n = 10$, which gives $100 + 10 + 41 = 151$',
        isCorrect: false,
        explanation:
          'Incorrect: 151 is prime, so $n = 10$ supports the claim rather than disproving it.',
      },
      {
        id: 'opt-d',
        text: 'There is no counterexample because the claim was tested for several numbers.',
        isCorrect: false,
        explanation:
          'Incorrect: Testing small numbers never guarantees universal truth. At $n = 41$, the formula fails.',
      },
    ],
    hint: 'Look for an algebraic factor: what happens when you substitute $n = 41$ into $n^2 + n + 41$?',
    evidenceNote:
      'Formative understanding check. Evaluates learner ability to identify a valid mathematical counterexample.',
  },

  independentPractice: {
    id: 'prac-cm011-l03',
    version: '1.0.0',
    rubricRevision: '2026-11-05',
    title: 'Independent Practice: Direct Algebraic Proof of Parity',
    scenario:
      'A junior developer is implementing an encryption cipher and writes a comment:\n`// Theorem: The product of any two odd integers is always an odd integer.`\nThe team lead asks for a short informal proof to verify that this holds for all integers without exception.',
    prompt:
      'Which of the following options represents a mathematically rigorous, direct proof using standard definitions?',
    options: [
      {
        id: 'p-opt-a',
        text: 'Let $a$ and $b$ be arbitrary odd integers. By definition, $a = 2j + 1$ and $b = 2k + 1$ for some integers $j$ and $k$. The product is $a \\cdot b = (2j + 1)(2k + 1) = 4jk + 2j + 2k + 1 = 2(2jk + j + k) + 1$. Let $m = 2jk + j + k$. Since $j$ and $k$ are integers, $m$ is an integer. Thus, $a \\cdot b = 2m + 1$, which by definition is an odd integer. Because $a$ and $b$ were arbitrary, this holds for all odd integers.',
        isCorrect: true,
        explanation:
          'Correct! This is a complete, sound direct proof: it assumes arbitrary odd integers, expands them via formal definition ($2k + 1$), factors out a 2 from all terms except the $+1$, and shows the result matches the exact definition of an odd integer.',
      },
      {
        id: 'p-opt-b',
        text: 'Test $3 \\times 5 = 15$ (odd), $7 \\times 9 = 63$ (odd), and $11 \\times 13 = 143$ (odd). Since it worked three times, it is proven for all numbers.',
        isCorrect: false,
        explanation:
          'Incorrect: Testing three numbers provides empirical examples, but examples can never prove a universal claim.',
      },
      {
        id: 'p-opt-c',
        text: 'Odd numbers end in 1, 3, 5, 7, or 9, and looking at the multiplication table reveals no even results.',
        isCorrect: false,
        explanation:
          'Incorrect: This appeals to base-10 digit patterns rather than algebraic properties of integers.',
      },
      {
        id: 'p-opt-d',
        text: 'Assume the product is even, but since odd numbers are not even, it must be odd.',
        isCorrect: false,
        explanation:
          'Incorrect: This is circular reasoning (assuming the conclusion to prove the conclusion).',
      },
    ],
    rubric: {
      observableCriteria: [
        'Applies the formal algebraic definition of an odd integer ($2k + 1$).',
        'Expands the product algebraically into $4jk + 2j + 2k + 1$.',
        'Factors into $2m + 1$ to demonstrate conformity with the odd integer definition.',
        'Explains why empirical examples do not constitute a mathematical proof.',
      ],
      evidenceMethod: 'Unfamiliar worked response with direct proof construction rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Session-evaluated formative practice. Measures rigorous direct proof construction using integer definitions.',
  },

  recap: {
    summaryPoints: [
      'Universal claims ($\\forall$: for all) require deductive proof; empirical examples cannot prove them.',
      'Existential claims ($\\exists$: there exists) are proven by exhibiting a single working example.',
      'A single valid counterexample definitively and permanently disproves a universal claim.',
      'Direct proofs use generic variables and definitions to demonstrate that the conclusion follows necessarily from the premises.',
      'Software test suites demonstrate the presence of bugs, but never their absence; algorithm correctness requires invariant proofs.',
    ],
    deliberatePracticePrompt:
      'Consider the claim: "If $n$ is an integer, then $n^2 > n$." Is this claim universally true? Find a counterexample (hint: check $n = 0$ or $n = 1$).',
    nextSuggestedOutcome: {
      id: 'CM-012-L01',
      title: 'Count arrangements and selections without double counting',
      status: 'Planned Outcome',
    },
  },
}
