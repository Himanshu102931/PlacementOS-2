import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM009_L01: LessonDefinition = {
  metadata: {
    id: 'CM-009-L01',
    moduleId: 'CM-009',
    moduleTitle: 'Numeracy and percentages',
    competencyId: 'MATH-01',
    competencyTitle: 'Operate with fractions, signed numbers and decimals',
    title: 'Operations with Fractions, Signed Numbers, and Decimals',
    family: 'Math',
    level: 'Absolute Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-001',
        title: 'Basic quantitative numeracy',
        status: 'satisfied',
        detail: 'Familiarity with whole number addition, subtraction, multiplication, and division.',
      },
    ],
    learningObjectives: [
      'Perform addition and subtraction of fractions using Least Common Denominators (LCD).',
      'Multiply fractions and divide fractions using reciprocal multiplication.',
      'Apply sign rules accurately for addition, subtraction, multiplication, and division of signed integers.',
      'Convert fractions into terminating and repeating decimals with place-value precision.',
      'Identify and avoid the common misconception of adding denominators across fractions.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm009l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-009-L01',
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
        title: 'OpenStax: Prealgebra 2e (Fractions and Decimals)',
        url: 'https://openstax.org/details/books/prealgebra-2e',
        note: 'Covers rigorous definitions of fractions, LCD algorithms, signed arithmetic, and decimal conversion.',
      },
      {
        title: 'Khan Academy: Fractions, Decimals & Percentages Arithmetic',
        url: 'https://www.khanacademy.org/math/pre-algebra',
        note: 'Pedagogical foundation for foundational numerical operations and common student pitfalls.',
      },
    ],
  },

  epigraph: {
    quote: 'Numbers are the fundamental vocabulary of nature and algorithms alike; precision here prevents catastrophic errors everywhere else.',
    citation: 'Foundations of Quantitative Reasoning',
  },

  why: {
    context:
      'In computer science and placement quantitative evaluations, algorithms frequently require calculating proportions, index offsets, probabilities, and resource utilization. Mistakes in fractional math or sign handling lead directly to off-by-one errors and data distortion.',
    importance:
      'Whether computing weighted averages in machine learning, memory page alignment, or time complexity ratios, fractions, decimals, and signed numbers are the bedrock mathematical tools every engineer relies upon daily.',
    successCriteria: [
      'Calculate the sum of two fractions with distinct denominators using the LCD.',
      'Multiply and divide two rational numbers accurately.',
      'State and apply the rules for signs when multiplying and subtracting negative values.',
      'Convert simple fractions (e.g., 3/8, 5/6) into decimal equivalents.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Multiplication tables up to 12 x 12.',
      'Understanding of basic integer division with remainders.',
    ],
    reassurance:
      'We will walk through the exact steps for finding common denominators and managing signs. You do not need to do mental acrobatics: clear written rules make these operations completely foolproof.',
  },

  sections: [
    {
      id: 'sec-fractions-addition-subtraction',
      title: '1. Fractions: Denominators, Equivalence, and the LCD',
      lead: 'A fraction represents a part of a whole: the denominator specifies the number of equal parts, and the numerator indicates how many parts are counted.',
      paragraphs: [
        'In the fraction a/b, "b" is the denominator (the unit size) and "a" is the numerator (the count). You can only directly add or subtract fractions when they share the exact same denominator (the same unit size).',
        'When denominators differ, you must find the **Least Common Denominator (LCD)**—the least common multiple of both denominators. You convert each fraction into an equivalent fraction by multiplying both numerator and denominator by the appropriate factor.',
        '**Worked Example**: Compute 2/3 + 3/4.\n1. Denominators are 3 and 4. The least common multiple of 3 and 4 is 12.\n2. Convert 2/3: multiply numerator and denominator by 4: (2 * 4) / (3 * 4) = 8/12.\n3. Convert 3/4: multiply numerator and denominator by 3: (3 * 3) / (4 * 3) = 9/12.\n4. Add numerators over the common denominator: (8 + 9) / 12 = 17/12 (or 1 and 5/12).',
      ],
      keyTerms: [
        {
          term: 'Numerator',
          definition: 'The top number of a fraction showing how many equal parts are selected or considered.',
        },
        {
          term: 'Denominator',
          definition: 'The bottom number of a fraction showing the total number of equal parts dividing the whole. Cannot be zero.',
        },
        {
          term: 'Least Common Denominator (LCD)',
          definition: 'The smallest common multiple of the denominators of two or more fractions.',
        },
      ],
    },
    {
      id: 'sec-fractions-multiply-divide',
      title: '2. Multiplication and Division of Fractions',
      lead: 'Multiplying fractions scales parts of parts, while dividing fractions is solved by multiplying by the reciprocal.',
      paragraphs: [
        'To **multiply** two fractions, multiply numerators straight across, and multiply denominators straight across:\n(a / b) * (c / d) = (a * c) / (b * d).\nExample: (3 / 5) * (2 / 7) = (3 * 2) / (5 * 7) = 6 / 35.',
        'To **divide** by a fraction, invert the divisor (flip the numerator and denominator to get the **reciprocal**) and then multiply:\n(a / b) / (c / d) = (a / b) * (d / c) = (a * d) / (b * c).\nExample: (3 / 4) / (2 / 5) = (3 / 4) * (5 / 2) = 15 / 8.',
      ],
      keyTerms: [
        {
          term: 'Reciprocal',
          definition: 'The multiplicative inverse of a fraction obtained by swapping its numerator and denominator (the reciprocal of a/b is b/a).',
        },
      ],
      callout: {
        type: 'analogy',
        title: 'Dividing Pizza into Slices',
        content:
          'If you have 3 whole pizzas, and each serving is 1/2 of a pizza, how many servings do you have? You calculate 3 / (1/2) = 3 * 2 = 6 servings. Dividing by a fraction smaller than 1 yields a larger number because you are counting smaller portions.',
        limitation:
          'This visual works well for positive quantities, but must be paired with formal reciprocal algebraic rules when handling negative fractions.',
      },
    },
    {
      id: 'sec-signed-numbers',
      title: '3. Operating with Signed Numbers',
      lead: 'Signed numbers represent quantities with direction on the number line.',
      paragraphs: [
        'Every real number is either positive, negative, or zero.\n- **Adding and Subtracting**: Subtracting a negative number is equivalent to adding its positive counterpart: a - (-b) = a + b. For example, 7 - (-3) = 7 + 3 = 10. When adding numbers with opposite signs, take the difference of their absolute values and apply the sign of the number with the larger magnitude (e.g., -8 + 5 = -3).',
        '- **Multiplying and Dividing**: The product or quotient of two numbers with identical signs is always **positive** (+ * + = +, - * - = +). The product or quotient of two numbers with opposite signs is always **negative** (+ * - = -, - * + = -). For example, (-4) * (-6) = +24, whereas (-15) / 3 = -5.',
      ],
      keyTerms: [
        {
          term: 'Absolute Value',
          definition: 'The non-negative distance of a number from zero on the number line, denoted |x|.',
        },
        {
          term: 'Additive Inverse',
          definition: 'The number that, when added to a given number, yields zero (e.g., the additive inverse of 5 is -5).',
        },
      ],
    },
    {
      id: 'sec-decimals-and-conversions',
      title: '4. Decimals and Place Value',
      lead: 'Decimals express fractions in a base-10 positional notation.',
      paragraphs: [
        'To convert any fraction a/b into a decimal, divide the numerator by the denominator using long division or calculation.\n- Fractions whose denominators can be factored exclusively into powers of 2 and 5 terminate (e.g., 3/8 = 0.375, 1/4 = 0.25).\n- Fractions with other prime factors in the denominator produce repeating decimals (e.g., 1/3 = 0.333..., 5/6 = 0.8333...).',
        'When performing financial or scientific software computations, be mindful that computer floating-point representations (such as IEEE-754 binary floats) cannot represent certain decimal fractions like 0.1 exactly in base-2, which is why financial software uses fixed-point decimal integer cents.',
      ],
    },
  ],

  diagram: {
    id: 'dia-cm009l01-arithmetic',
    title: 'Visual Representation of Fractional Addition using LCD',
    type: 'ascii-flow',
    content: `
Problem: 1/2 + 1/3

Step 1: Different sizes cannot be directly combined!
[       1/2       ] = 1 out of 2 parts
[    1/3    ]       = 1 out of 3 parts

Step 2: Subdivide both into common unit size (LCD = 6)
[ 1/6 ][ 1/6 ][ 1/6 ] = 3/6  (equivalent to 1/2)
[ 1/6 ][ 1/6 ]        = 2/6  (equivalent to 1/3)

Step 3: Combine numerators over shared unit:
Total = (3 + 2) / 6 = 5/6

Visual Check: 5 out of 6 parts are filled.
`,
    caption: 'Figure: Finding the common denominator creates equal partition sizes that can be combined.',
  },

  workedExample: {
    id: 'ex-cm009l01-fraction-arithmetic',
    title: 'Worked Example: Multi-Step Fractional Addition with Distinct Denominators',
    context: 'Calculating buffer allocation across differing hardware blocks.',
    scenario: 'Compute the exact sum of 2/3 + 3/4.',
    steps: [
      {
        stepNumber: 1,
        title: 'Find the Least Common Denominator (LCD)',
        action: 'Find the LCM of denominators 3 and 4.',
        explanation: 'Multiples of 3: 3, 6, 9, 12... Multiples of 4: 4, 8, 12... LCD is 12.',
        codeOrStructure: 'LCD(3, 4) = 12',
        expectedOutcome: 'Common denominator identified as 12.',
      },
      {
        stepNumber: 2,
        title: 'Scale Fractions to Equivalent Forms',
        action: 'Multiply numerator and denominator of each fraction.',
        explanation: '2/3 * (4/4) = 8/12. 3/4 * (3/3) = 9/12.',
        codeOrStructure: '2/3 = 8/12,  3/4 = 9/12',
        expectedOutcome: 'Both fractions now share common denominator 12.',
      },
      {
        stepNumber: 3,
        title: 'Combine Numerators',
        action: 'Add numerators over the common denominator.',
        explanation: '(8 + 9) / 12 = 17/12 (or 1 and 5/12).',
        codeOrStructure: '(8 + 9) / 12 = 17/12',
        expectedOutcome: 'Final simplified improper fraction 17/12.',
      },
    ],
    takeaway: 'Never add denominators across. Scale both fractions to equal partition sizes using the LCD before adding numerators.',
  },

  misconceptions: [
    {
      id: 'misc-cm009l01-1',
      misconception: 'You can add fractions by adding numerators and adding denominators (1/2 + 1/3 = 2/5).',
      reality: 'Denominators define unit size. Adding denominators creates a smaller unit size that violates conservation of quantity (0.50 + 0.33 cannot be 0.40).',
      whyItMatters: 'Adding denominators directly causes massive distortion in financial and probabilistic models.',
    },
    {
      id: 'misc-cm009l01-2',
      misconception: 'Subtracting a negative number always makes the result smaller.',
      reality: 'Subtracting a negative number is mathematically identical to adding a positive number: a - (-b) = a + b.',
      whyItMatters: 'Handling signed quantities correctly is essential for delta calculations and coordinate systems.',
    },
    {
      id: 'misc-cm009l01-3',
      misconception: 'Dividing two fractions means dividing numerators and dividing denominators.',
      reality: 'Division by a fraction is computed by multiplying by the reciprocal of the divisor: (a/b) / (c/d) = (a/b) * (d/c).',
      whyItMatters: 'Using the reciprocal simplifies fractional division to standard multiplication straight across.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm009-l01',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-03',
    title: 'Guided Understanding Check: Signed Fraction Multiplication',
    prompt: 'What is the exact result of the calculation: (-3/4) * (-8/9)?',
    options: [
      {
        id: 'opt-a',
        text: '-2/3',
        isCorrect: false,
        explanation: 'Incorrect: A negative number multiplied by a negative number produces a positive result.',
      },
      {
        id: 'opt-b',
        text: '+2/3',
        isCorrect: true,
        explanation: 'Correct! Signs: negative * negative = positive. Magnitudes: (3 * 8) / (4 * 9) = 24 / 36 = 2/3. Thus, +2/3.',
      },
      {
        id: 'opt-c',
        text: '+24/27',
        isCorrect: false,
        explanation: 'Incorrect: The denominator is 4 * 9 = 36, not 27.',
      },
      {
        id: 'opt-d',
        text: '-11/13',
        isCorrect: false,
        explanation: 'Incorrect: This appears to add numerators and denominators instead of multiplying.',
      },
    ],
    hint: 'First resolve the sign (negative times negative), then multiply numerators together and denominators together, and reduce.',
    evidenceNote:
      'Educational Check: Formative self-check evaluated in memory for immediate feedback. Does not award persistent mastery credit or modify stored evidence.',
  },



  independentPractice: {
    id: 'prac-cm009l01-1',
    rubricRevision: '2026-11-03',
    title: 'Independent Practice: Combined Signed and Fractional Operations',
    scenario:
      'A server memory manager begins with 5/8 of a gigabyte available. A background process frees an additional 1/6 of a gigabyte. Then, an allocation request claims 3/4 of a gigabyte.\n\nCalculate the net remaining memory in fractions of a gigabyte: (5/8 + 1/6) - 3/4.',
    codeSnippet: 'Calculation: (5/8 + 1/6) - 3/4\nFind the LCD of 8, 6, and 4, convert all terms, and compute the final simplified fraction.',
    prompt:
      'What is the exact fractional amount of gigabytes remaining?',
    options: [
      {
        id: 'p-opt-a',
        text: '1/24 of a gigabyte',
        isCorrect: true,
        explanation:
          'Correct! The LCD of 8, 6, and 4 is 24.\n5/8 = 15/24\n1/6 = 4/24\n3/4 = 18/24\nTotal: (15 + 4 - 18) / 24 = 1/24 gigabytes.',
      },
      {
        id: 'p-opt-b',
        text: '3/10 of a gigabyte',
        isCorrect: false,
        explanation:
          'Incorrect: 10 is not the common multiple of 8, 6, and 4.',
      },
      {
        id: 'p-opt-c',
        text: '5/24 of a gigabyte',
        isCorrect: false,
        explanation:
          'Incorrect: 15 + 4 is 19, and 19 - 18 = 1, not 5.',
      },
      {
        id: 'p-opt-d',
        text: '-1/12 of a gigabyte',
        isCorrect: false,
        explanation:
          'Incorrect: The result is positive 1/24, not negative.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Identifies 24 as the Least Common Multiple (LCM) of 8, 6, and 4.',
        'Scales numerators accurately: 5*3=15, 1*4=4, 3*6=18.',
        'Executes sequential addition and subtraction across numerators: 15 + 4 - 18 = 1.',
      ],
      evidenceMethod: 'Unfamiliar worked response with conceptual justification rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Educational Practice: Evaluated in memory for learner self-reflection. Verified independent evidence is recorded through persistent local events in later milestones.',
  },

  recap: {
    summaryPoints: [
      'To add or subtract fractions, first find the Least Common Denominator (LCD).',
      'Never add denominators directly across.',
      'Multiply fractions by multiplying numerators and multiplying denominators straight across.',
      'Divide fractions by multiplying by the reciprocal of the divisor.',
      'Multiplying or dividing two negatives produces a positive; opposite signs produce a negative.',
      'Fractions with prime factors other than 2 or 5 in reduced denominators produce repeating decimals.',
    ],
    deliberatePracticePrompt:
      'Solve on paper: (2/5) / (4/15) + (-1/2). Check your work by finding common denominators and confirming the final fraction reduces to 1.',
    nextSuggestedOutcome: {
      id: 'CM-009-L02',
      title: 'Compute and interpret ratios and proportions',
      status: 'Published Lesson',
    },
  },
}
