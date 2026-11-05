import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM057_L01: LessonDefinition = {
  metadata: {
    id: 'CM-057-L01',
    moduleId: 'CM-057',
    moduleTitle: 'Arrays, strings and hashing',
    competencyId: 'DSA-03',
    competencyTitle: 'Traverse arrays and strings with boundaries',
    title: 'Traversing Arrays and Strings with Boundaries',
    family: 'DSA',
    level: 'Absolute Beginner',
    estimatedMinutes: 15,
    estimatedMinutesLabel: '12–15 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-005',
        title: 'Execution tracing and state',
        status: 'satisfied',
        detail: 'Understanding sequential variable updates and condition checks.',
      },
    ],
    learningObjectives: [
      'Understand zero-based indexing in contiguous memory sequences (arrays and strings).',
      'Identify the first valid index ($0$) and last valid index ($N - 1$, where $N$ is sequence length).',
      'Formulate robust traversal loop invariants ($0 \\le i < N$) that prevent boundary violations.',
      'Handle critical boundary edge cases: empty sequences ($N = 0$) and single-element sequences ($N = 1$).',
      'Diagnose and prevent off-by-one fencepost errors ($i \\le N$ vs. $i < N$) across different runtime environments.',
      'Analyze elementary time complexity ($O(N)$) and auxiliary space complexity ($O(1)$) of linear traversal.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm057l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-057-L01',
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
        title: 'Thomas H. Cormen et al., Introduction to Algorithms (CLRS): Elementary Data Structures',
        url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/',
        note: 'Authoritative treatment of array storage layout, linear scanning, and boundary invariants.',
      },
      {
        title: 'Edsger W. Dijkstra: Why Numbering Should Start at Zero (EWD 831)',
        url: 'https://www.cs.utexas.edu/users/EWD/transcriptions/EWD08xx/EWD831.html',
        note: 'Classic mathematical rationale for half-open intervals [0, N) and zero-based array indexing.',
      },
    ],
  },

  epigraph: {
    quote: 'There are two hard problems in computer science: cache invalidation, and naming things... and off-by-one errors.',
    citation: 'Classic Computer Science Engineering Aphorism',
  },

  why: {
    context:
      'Arrays and strings are the foundational building blocks of all computational data structures. Every search, filter, transform, and aggregation algorithm fundamentally relies on traversing a sequence from start to finish.',
    importance:
      'The off-by-one error (often called the Fencepost Error) is the single most infamous bug in computer science. An erroneous loop boundary can cause runtime crashes (`IndexOutOfBounds`), memory corruption, or silent security vulnerabilities that leak private data.',
    successCriteria: [
      'Accurately identify the first valid index (0) and last valid index (length − 1).',
      'Explain why loop conditions must strictly test $i < N$ rather than $i \\le N$.',
      'Trace loop execution on empty ($N = 0$) and single-element ($N = 1$) edge cases.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic understanding of variables and conditional true/false checks.',
      'No advanced data structures or algorithmic background required.',
    ],
    reassurance:
      'We break down memory indexing visually. Whether you write Python, JavaScript, Java, or C++, the mathematical rules of index boundaries are identical.',
  },

  sections: [
    {
      id: 'sec-zero-based-indexing',
      title: '1. Contiguous Sequences and Zero-Based Indexing',
      lead: 'An array stores a sequence of elements in adjacent, consecutive memory locations.',
      paragraphs: [
        'An array (or string) is an ordered collection of elements where each item occupies a fixed slot in memory. To access an item, we use an integer called an index.',
        'Why does indexing start at zero rather than one? In computer memory, an index represents an offset—the number of items to step forward from the base address. In low-level languages and flat typed buffers (such as C arrays, typed numeric buffers, or WebAssembly memory), the hardware calculates:\n$$\\text{Address of element } i = \\text{Base Memory Address} + (i \\times \\text{Element Size})$$\nIn high-level managed languages like Python and JavaScript, the contiguous array slots store references (pointers) to heap objects, but the zero-based offset indexing model remains identical.',
        'The very first element is stored directly at the base address (zero steps away). Therefore, its index is $0$. The second element is one step away (index $1$).',
      ],
      keyTerms: [
        {
          term: 'Array',
          definition: 'A contiguous, ordered linear data structure storing elements accessible by an integer index.',
        },
        {
          term: 'Zero-Based Indexing',
          definition: 'A numbering scheme where the initial element of a sequence is assigned index 0.',
        },
        {
          term: 'Offset',
          definition: 'The distance or displacement in memory from a fixed base starting address.',
        },
      ],
      callout: {
        type: 'analogy',
        title: 'Analogy: Distance Markers on a Highway',
        content:
          'Think of mile markers along a highway. At the very start of the highway (the state border), you are at Mile Marker 0. You have traveled zero miles from the origin. After traveling one full mile, you reach Mile Marker 1.',
        limitation:
          'Crucial limitation: Highway miles are continuous physical measurements, but array indices are discrete, indivisible integers. There is no index 0.5 in an array: indices are strictly non-negative whole numbers (0, 1, 2, ...).',
      },
    },
    {
      id: 'sec-traversal-invariants',
      title: '2. Traversal Invariants and Valid Boundary Ranges',
      lead: 'For any sequence of length $N$, the valid index range is strictly from $0$ up to $N - 1$.',
      paragraphs: [
        'If an array contains $N = 4$ items (for example, `[10, 20, 30, 40]`):\n- First valid index: $0$ (holds `10`)\n- Second valid index: $1$ (holds `20`)\n- Third valid index: $2$ (holds `30`)\n- Last valid index: $3$ (holds `40`), which is $N - 1$\n- Index $4$ does NOT exist! Attempting to access `arr[4]` accesses memory beyond the boundary of the array.',
        'A traversal invariant is a condition that must remain true during every iteration of a loop. For a standard forward linear traversal, the invariant is:\n$$0 \\le i < N$$\nNotice the strict inequality ($<$): the index $i$ must always be strictly less than the total length $N$.',
      ],
      keyTerms: [
        {
          term: 'Last Valid Index',
          definition: 'The highest accessible index in a sequence of length N, exactly equal to N − 1.',
        },
        {
          term: 'Loop Invariant',
          definition: 'A formal logical condition that holds true before and after each iteration of a loop.',
        },
      ],
    },
    {
      id: 'sec-edge-cases-zero-and-one',
      title: '3. Boundary Edge Cases: Empty ($N = 0$) and Single-Element ($N = 1$)',
      lead: 'Robust software engineering requires testing algorithms on boundary extremes.',
      paragraphs: [
        'Edge Case 1: The Empty Sequence ($N = 0$). An empty list `[]` or empty string `""` has length zero. There are NO valid indices! A properly constructed loop initializes $i = 0$ and immediately tests the condition $0 < 0$. Because $0 < 0$ is `FALSE`, the loop body executes zero times and exits cleanly without error. A flawed loop that attempts to unconditionally access `arr[0]` will crash.',
        'Edge Case 2: The Single-Element Sequence ($N = 1$). An array like `[99]` has length 1. The only valid index is $0$ ($N - 1 = 0$). The loop runs for $i = 0$. When incremented to $i = 1$, the condition $1 < 1$ evaluates to `FALSE`, and the loop exits cleanly after processing the single item.',
      ],
    },
    {
      id: 'sec-off-by-one-trap',
      title: '4. The Off-by-One Counterexample (The Fencepost Trap)',
      lead: 'Using $\\le$ instead of $<$ when comparing against length is the most prevalent bug in traversal.',
      paragraphs: [
        'Consider this common beginner loop written for an array of length $N = 4$:\n`for (int i = 0; i <= N; i++)` (FATAL ERROR!)',
        'What happens when $i$ reaches $4$? Because $4 \\le 4$ is `TRUE`, the loop body executes with $i = 4$ and attempts to evaluate `arr[4]`.',
        'Different programming environments react to this out-of-bounds error differently:\n- **Python**: Raises `IndexError: list index out of range` and halts execution.\n- **Java / C#**: Throws `ArrayIndexOutOfBoundsException` and terminates.\n- **C / C++**: Invokes *undefined behavior* under language standards: the program may read arbitrary adjacent memory, trigger a segmentation fault crash, or appear to run normally while creating dangerous security vulnerabilities.\n- **JavaScript**: Evaluates to `undefined`, which silently poisons subsequent arithmetic calculations with `NaN`.',
        'Always verify your upper loop bound: use $i < N$, or if starting from index $1$, use $i \\le N - 1$.',
      ],
    },
    {
      id: 'sec-complexity-and-rubrics',
      title: '5. Elementary Complexity & Practice Boundaries',
      lead: 'Linear traversal visits every item once, taking $O(N)$ time and $O(1)$ auxiliary space.',
      paragraphs: [
        'A single linear traversal of an array with $N$ elements visits each slot once. Its time complexity is $O(N)$ (linear time). Because the loop only tracks a single counter variable ($i$), its auxiliary memory usage is $O(1)$ (constant space).',
        'Pedagogical Note: Tracing loop boundaries on paper is foundational for learning algorithms, but dry-run tracing is distinct from independently verified programming competence. Writing code that passes automated test suites in a live environment is assessed in later milestones.',
      ],
    },
  ],

  diagram: {
    id: 'dia-cm057-array-bounds',
    type: 'ascii-flow',
    title: 'Figure 57.1 — Memory Layout, Indices, and the Out-of-Bounds Trap',
    caption:
      'Array memory layout showing elements at indices 0 through N-1, with the illegal index N sitting outside the allocated boundary.',
    ariaLabel:
      'Diagram showing four contiguous memory cells indexed 0, 1, 2, 3, with an arrow pointing to index 4 labeled Out of Bounds Error.',
    plateLabelEditorial: 'Plate 57.1 — Contiguous Memory Addressing and Boundary Invariants',
  },

  workedExample: {
    id: 'ex-dsa-array-traversal',
    title: 'Worked Example: Step-by-Step Traversal Trace of an Array',
    context:
      'We will trace a linear scan through an array of four integers: `nums = [10, 20, 30, 40]`.',
    scenario:
      'Array: nums = [10, 20, 30, 40]\nLength: N = 4\nLoop structure: For i starting at 0, while i < 4, increment i after each step.',
    steps: [
      {
        stepNumber: 1,
        title: 'Iteration 0 (First valid index)',
        action: 'Test: $0 < 4$ (TRUE). Access `nums[0]`.',
        explanation:
          'Index 0 is valid. The element at `nums[0]` is 10. Process element. Loop counter increments to $i = 1$.',
        codeOrStructure: 'i = 0 | condition: 0 < 4 (TRUE) | nums[0] -> 10',
        expectedOutcome: 'Element 10 visited.',
      },
      {
        stepNumber: 2,
        title: 'Iteration 1',
        action: 'Test: $1 < 4$ (TRUE). Access `nums[1]`.',
        explanation:
          'Index 1 is valid. The element at `nums[1]` is 20. Process element. Loop counter increments to $i = 2$.',
        codeOrStructure: 'i = 1 | condition: 1 < 4 (TRUE) | nums[1] -> 20',
        expectedOutcome: 'Element 20 visited.',
      },
      {
        stepNumber: 3,
        title: 'Iteration 2',
        action: 'Test: $2 < 4$ (TRUE). Access `nums[2]`.',
        explanation:
          'Index 2 is valid. The element at `nums[2]` is 30. Process element. Loop counter increments to $i = 3$.',
        codeOrStructure: 'i = 2 | condition: 2 < 4 (TRUE) | nums[2] -> 30',
        expectedOutcome: 'Element 30 visited.',
      },
      {
        stepNumber: 4,
        title: 'Iteration 3 (Last valid index)',
        action: 'Test: $3 < 4$ (TRUE). Access `nums[3]`.',
        explanation:
          'Index 3 is $N - 1 = 3$. It is the final valid element. Value is 40. Loop counter increments to $i = 4$.',
        codeOrStructure: 'i = 3 | condition: 3 < 4 (TRUE) | nums[3] -> 40',
        expectedOutcome: 'Element 40 visited (last element).',
      },
      {
        stepNumber: 5,
        title: 'Termination Check',
        action: 'Test: $4 < 4$ (FALSE). Loop terminates immediately.',
        explanation:
          'Because 4 is not strictly less than 4, the condition fails. The loop body does NOT run. No out-of-bounds access occurs.',
        codeOrStructure: 'i = 4 | condition: 4 < 4 (FALSE) -> EXIT LOOP',
        expectedOutcome: 'Loop exits safely without index out of bounds error.',
      },
    ],
    takeaway:
      'Notice that the loop stopped precisely when $i = N$. If the loop had used $i \\le N$, iteration 4 would have attempted to read `nums[4]`, crashing the program.',
  },

  misconceptions: [
    {
      id: 'misc-cm057-1',
      misconception: 'The last element in an array of length N is accessed using arr[N].',
      reality:
        'Because indexing begins at 0, the Nth element is located at index N − 1. Index N is one position past the end of the array.',
      whyItMatters:
        'Attempting to access `arr[N]` is the classic off-by-one error responsible for runtime crashes and memory vulnerabilities.',
    },
    {
      id: 'misc-cm057-2',
      misconception: 'Strings cannot be indexed like arrays.',
      reality:
        'In modern programming languages, strings are sequential collections of characters that follow the exact same zero-based indexing rules as arrays.',
      whyItMatters:
        'String manipulation algorithms (e.g. palindromes, substrings, parsers) rely entirely on boundary-accurate index traversal.',
    },
    {
      id: 'misc-cm057-3',
      misconception: 'Empty collections do not need to be considered when designing loops.',
      reality:
        'Software frequently encounters empty inputs (empty search results, empty files). If your loop does not gracefully handle N = 0, your application will crash in production.',
      whyItMatters:
        'Always verify that your loop logic behaves correctly when sequence length is zero.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm057-l01',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-03',
    title: 'Guided Understanding Check: String Traversal Bounds',
    prompt:
      'Consider the string variable `word = "PILOT"`.\n\nWhat is the length of this string, what is the valid index range, and what happens if a program tries to access `word[5]`?',
    codeSnippet: 'word = "PILOT"\n# Index:  0  1  2  3  4\n# Char:   P  I  L  O  T\n# What is word[5]?',
    options: [
      {
        id: 'opt-a',
        text: 'Length is 5; valid indices are 0 through 4; accessing `word[5]` is an out-of-bounds error because 5 is equal to the length.',
        isCorrect: true,
        explanation:
          'Correct! The word "PILOT" has 5 characters. Under zero-based indexing, the characters live at indices 0, 1, 2, 3, and 4 (which is 5 − 1). Index 5 is outside the string boundaries and causes an IndexError or runtime exception.',
      },
      {
        id: 'opt-b',
        text: 'Length is 5; valid indices are 1 through 5; `word[5]` safely returns \'T\'.',
        isCorrect: false,
        explanation:
          'Incorrect: Software indexing begins at 0, not 1. \'T\' is located at index 4.',
      },
      {
        id: 'opt-c',
        text: 'Length is 4; valid indices are 0 through 3; `word[5]` returns an empty string.',
        isCorrect: false,
        explanation:
          'Incorrect: "PILOT" has 5 characters, not 4.',
      },
      {
        id: 'opt-d',
        text: 'Length is 5; valid indices are 0 through 5; `word[5]` returns the null terminator.',
        isCorrect: false,
        explanation:
          'Incorrect: In modern languages like Python and JavaScript, index 5 is an invalid index that throws an exception or returns undefined.',
      },
    ],
    hint: 'Count the characters starting from zero: index 0 is P, index 1 is I... what index does T receive?',
    evidenceNote:
      'Educational Check: Formative self-check evaluated in memory for immediate feedback. Does not award persistent mastery credit or modify stored evidence.',
  },

  independentPractice: {
    id: 'prac-cm057-l01',
    version: '1.0.0',
    rubricRevision: '2026-11-03',
    title: 'Independent Practice: Boundary Audit of an Array Algorithm',
    scenario:
      'A software engineer writes a function to compute the sum of an integer array:\n\nfunction calculateSum(arr):\n    total = 0\n    for i from 0 to arr.length:\n        total = total + arr[i]\n    return total\n\nWhen tested on `arr = [5, 10, 15]`, the program terminates with an uncaught `IndexOutOfBoundsException`.',
    codeSnippet: 'for i from 0 to arr.length:  // Buggy loop bound!\n    total = total + arr[i]',
    prompt:
      'What is the exact boundary bug in this loop, and what would happen if the function were called with an empty array `[]`?',
    options: [
      {
        id: 'p-opt-a',
        text: 'The loop condition tested `i <= arr.length` (up to 3 for length 3), attempting to access `arr[3]`, which does not exist. On an empty array, testing up to index 0 attempts to access `arr[0]` on an empty list, causing an immediate crash.',
        isCorrect: true,
        explanation:
          'Correct! The loop included `arr.length` as an inclusive boundary. For length 3, valid indices are 0, 1, and 2. Reading `arr[3]` crashes. On an empty array (`length = 0`), testing up to 0 attempts to read `arr[0]`, crashing immediately. The correct bound must strictly be `i < arr.length`.',
      },
      {
        id: 'p-opt-b',
        text: 'The variable `total` was initialized to 0 instead of 1.',
        isCorrect: false,
        explanation:
          'Incorrect: A sum accumulator must be initialized to 0 (the additive identity).',
      },
      {
        id: 'p-opt-c',
        text: 'The function crashed because arrays cannot hold negative numbers.',
        isCorrect: false,
        explanation:
          'Incorrect: The array contained positive numbers (5, 10, 15), and arrays can hold negative numbers.',
      },
      {
        id: 'p-opt-d',
        text: 'The loop should have started at index 1 to avoid the zero index penalty.',
        isCorrect: false,
        explanation:
          'Incorrect: Starting at index 1 would skip the first valid element `arr[0]`.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Identifies the inclusive upper bound (i <= length) as the cause of accessing non-existent index N.',
        'Explains the consequence on an empty array (attempted access to arr[0] when length is 0).',
        'States the correct invariant: 0 <= i < length.',
      ],
      evidenceMethod: 'Unfamiliar worked response with conceptual justification rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Educational Practice: Evaluated in memory for learner self-reflection. Verified independent evidence is recorded through persistent local events in later milestones.',
  },

  recap: {
    summaryPoints: [
      'Arrays and strings are indexed starting at 0 (zero-based indexing) representing memory offset.',
      'For any sequence of length $N$, the valid index range is strictly $0 \\le i \\le N - 1$.',
      'The loop invariant for forward linear traversal is $0 \\le i < N$.',
      'An empty sequence ($N = 0$) has no valid indices; traversal loops must terminate before running.',
      'The off-by-one fencepost error ($i \\le N$) attempts to access index $N$, causing crashes or memory bugs.',
      'Linear traversal runs in $O(N)$ time and requires $O(1)$ auxiliary space.',
    ],
    deliberatePracticePrompt:
      'Write down a 5-element array on paper. Write a loop header in two different ways that both avoid off-by-one errors (e.g. using `< N` and using `<= N - 1`). Trace both by hand to confirm they visit identical indices.',
    nextSuggestedOutcome: {
      id: 'CM-057-L02',
      title: 'Count frequencies and find extremes in linear arrays',
      status: 'Planned Outcome',
    },
  },
}
