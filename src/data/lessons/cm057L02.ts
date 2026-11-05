import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM057_L02: LessonDefinition = {
  metadata: {
    id: 'CM-057-L02',
    moduleId: 'CM-057',
    moduleTitle: 'Arrays, strings and hashing',
    competencyId: 'DSA-03',
    competencyTitle: 'Solve frequency and hash lookup problems',
    title: 'Frequency Counters and Hash Lookups: Eliminating Nested Loops',
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-057-L01',
        title: 'Traversing Arrays and Strings with Boundaries',
        status: 'satisfied',
        detail: 'Sequential 0-indexed traversal and string boundary conditions.',
      },
      {
        id: 'CM-056-L02',
        title: 'Estimating Time and Space Complexity for Iterative Loops',
        status: 'satisfied',
        detail: 'Understanding nested loop $O(N^2)$ time bottlenecks.',
      },
    ],
    learningObjectives: [
      'Construct frequency counters using JavaScript `Map` and object dictionaries to tally element occurrences in $O(N)$ time.',
      'Apply hash lookups to solve the classic Two-Sum problem in a single pass ($O(N)$ time, $O(N)$ auxiliary space) instead of a brute-force nested loop ($O(N^2)$ time).',
      'Identify unique and first non-repeating characters in strings by combining frequency tallying with sequential scanning.',
      'Determine anagram equivalence between strings by comparing character frequency maps.',
      'Evaluate the space-time trade-off: spending $O(N)$ auxiliary memory to achieve an order-of-magnitude reduction in execution runtime.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm057l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-057-L02',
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
        title: 'Introduction to Algorithms (Cormen, Leiserson, Rivest, Stein - CLRS)',
        url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/',
        note: 'Chapter 11: Hash Tables (Direct-address tables, Hash functions, Collision resolution).',
      },
      {
        title: 'Elements of Programming Interviews in Java / Python',
        url: 'https://elementsofprogramminginterviews.com/',
        note: 'Chapter 12: Hash Tables - Lookup patterns, frequency tracking, and two-sum variants.',
      },
    ],
  },

  epigraph: {
    quote: 'Trading memory for speed is the most reliable bargain in computer programming.',
    citation: 'Jon Bentley, Writing Efficient Programs',
  },

  why: {
    context:
      'Nested loops are the single most common cause of algorithmic performance degradation. When candidates face problems involving pairs, frequencies, or duplicate detection, defaulting to nested comparisons results in sluggish $O(N^2)$ solutions.',
    importance:
      'Hash tables provide average $O(1)$ key lookups, enabling developers to replace quadratic pair searches with single-pass linear algorithms that run thousands of times faster.',
    successCriteria: [
      'Build frequency counters to tally elements in $O(N)$ time.',
      'Implement single-pass Two-Sum using complement lookups.',
      'Explain the space-time trade-off between $O(N^2)$ memory-lean brute-force and $O(N)$ memory-assisted hashing.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Loop complexity from CM-056-L02.',
      'Array indexing and traversal from CM-057-L01.',
    ],
    reassurance:
      'A hash map is simply a whiteboard where writing an item and checking if an item is already there takes a single step.',
  },

  sections: [
    {
      id: 'sec-hash-lookups',
      title: 'Hash Tables and O(1) Key-Value Access',
      lead: 'Hash tables map arbitrary keys to memory buckets, providing constant-time access.',
      paragraphs: [
        'Whereas arrays require numeric indices $0, 1, 2, \\dots$, a hash map (`Map` in TypeScript/JS, `dict` in Python) allows looking up values by any unique key.',
        'A **hash function** converts the key into an integer bucket index in $O(1)$ time. Because bucket access is direct memory indexing, retrieving, inserting, and deleting values executes in **$O(1)$ average time**.',
        '**The Space-Time Trade-off**:\nBrute force uses $O(1)$ extra memory but wastes time re-reading data ($O(N^2)$). A hash map uses $O(N)$ auxiliary memory to remember prior observations, dropping runtime to $O(N)$.',
      ],
      keyTerms: [
        {
          term: 'Hash Map',
          definition: 'A data structure that stores key-value pairs and offers average O(1) time complexity for insertions and lookups.',
        },
        {
          term: 'Space-Time Trade-off',
          definition: 'Allocating additional memory to cache intermediate results so redundant calculations are avoided.',
        },
      ],
    },
    {
      id: 'sec-frequency-pattern',
      title: 'The Frequency Counter Pattern',
      lead: 'Tallying occurrences in a single pass eliminates repeated scans.',
      paragraphs: [
        'Instead of repeatedly iterating through a collection to count how often an element appears, make a single $O(N)$ pass to populate a count dictionary:\n```typescript\nconst counts = new Map<string, number>();\nfor (const ch of str) {\n  counts.set(ch, (counts.get(ch) ?? 0) + 1);\n}\n```',
        'Once built in $O(N)$ time, any frequency query ("how often does character X appear?") is answered in instant $O(1)$ time.',
        'This pattern powers anagram validation, duplicate detection, and finding the first non-repeating character.',
      ],
    },
    {
      id: 'sec-complement-lookup',
      title: 'Complement Lookup: The Two-Sum Pattern',
      lead: 'Rewrite mathematical pair searches as instantaneous complement checks.',
      paragraphs: [
        'In problems seeking two numbers that sum to a target ($A + B = \\text{target}$), rewrite the relation as $B = \\text{target} - A$.',
        '**Brute Force ($O(N^2)$ time, $O(1)$ space)**:\nCheck every pair $(i, j)$ using nested loops.',
        '**Single-Pass Hash Map ($O(N)$ time, $O(N)$ space)**:\nIterate through the array. For each number, calculate `complement = target - num`. If the complement exists in the map, return the pair. Otherwise, store `map.set(num, index)`.',
      ],
    },
  ],

  workedExample: {
    id: 'wex-cm057-l02',
    title: 'Worked Example: Single-Pass Two-Sum',
    context: 'Optimizing pair searches from quadratic to linear time.',
    scenario:
      'Given `nums = [2, 7, 11, 15]` and `target = 9`, find the two indices whose values sum to 9.',
    steps: [
      {
        stepNumber: 1,
        title: 'Initialize empty hash map',
        action: 'Declare seen map to store value -> index.',
        explanation: 'The map starts empty so each number can only match a number visited before it.',
        codeOrStructure: `const seen = new Map<number, number>();`,
        expectedOutcome: 'seen = {}',
      },
      {
        stepNumber: 2,
        title: 'Process index 0 (value 2)',
        action: 'Compute complement = 9 - 2 = 7.',
        explanation: 'Check if 7 is in seen. It is not. Store value 2 with index 0.',
        codeOrStructure: `complement = 7; seen.has(7) -> false; seen.set(2, 0);`,
        expectedOutcome: 'seen = { 2: 0 }',
      },
      {
        stepNumber: 3,
        title: 'Process index 1 (value 7)',
        action: 'Compute complement = 9 - 7 = 2.',
        explanation: 'Check if 2 is in seen. `seen.has(2)` is true! Retrieve index `seen.get(2)`.',
        codeOrStructure: `complement = 2; seen.has(2) -> true! Return [0, 1]`,
        expectedOutcome: 'Indices [0, 1] returned in a single pass.',
      },
    ],
    takeaway:
      'By checking the map BEFORE inserting the current number, the algorithm avoids self-pairing bugs and finds matching pairs in a single linear pass.',
  },

  misconceptions: [
    {
      id: 'misc-cm057-l02-1',
      misconception: 'In JavaScript, plain objects {} and Map behave identically for hashing.',
      reality:
        'Plain objects coerce all keys to strings (`obj[1]` becomes `obj["1"]`), collide with prototype properties like `toString`, and lack a fast `.size` property. `Map` supports keys of any type and does not collide with prototype methods.',
      whyItMatters:
        'Using plain objects for numerical keys or untrusted user input can cause type coercion bugs and prototype pollution vulnerabilities.',
    },
    {
      id: 'misc-cm057-l02-2',
      misconception: 'Pre-populating the entire hash map before checking complements is safe.',
      reality:
        'If `target = 6` and `nums = [3, 2, 4]`, a pre-populated map contains `3: 0`. At index 0, the complement is $6 - 3 = 3$. The algorithm matches index 0 with itself and returns `[0, 0]`, which is invalid.',
      whyItMatters:
        'Single-pass complement checks naturally eliminate self-pairing bugs.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm057-l02',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Two-Sum Time and Space Complexity',
    prompt:
      'What are the time and auxiliary space complexities of the single-pass hash map Two-Sum solution for an array of length N?',
    options: [
      {
        id: 'opt-a',
        text: 'Time: O(N), Auxiliary Space: O(1)',
        isCorrect: false,
        explanation: 'Incorrect. The hash map stores up to N elements, consuming O(N) auxiliary space.',
      },
      {
        id: 'opt-b',
        text: 'Time: O(N), Auxiliary Space: O(N)',
        isCorrect: true,
        explanation:
          'Correct! The algorithm visits each of the N elements once with O(1) hash lookups, totaling O(N) time. The hash map stores at most N entries, consuming O(N) auxiliary space.',
      },
      {
        id: 'opt-c',
        text: 'Time: O(N^2), Auxiliary Space: O(1)',
        isCorrect: false,
        explanation: 'Incorrect. O(N^2) time and O(1) space is the brute-force nested loop approach.',
      },
      {
        id: 'opt-d',
        text: 'Time: O(N log N), Auxiliary Space: O(N)',
        isCorrect: false,
        explanation: 'Incorrect. Hash lookups take O(1) average time, not O(log N).',
      },
    ],
    hint: 'How many times do we visit each element, and how many items can the hash map hold in the worst case?',
    evidenceNote:
      'Verifies the learner understands the time and space complexity of hash map optimizations.',
    version: '1.0.0',
    answerKeyRevision: 'cm057-l02-chk-v1',
  },

  independentPractice: {
    id: 'prac-cm057-l02',
    title: 'Independent Practice: Diagnosing Self-Pairing in Two-Sum',
    scenario:
      'A junior developer writes this Two-Sum function:\n\n```typescript\nfunction twoSum(nums: number[], target: number): [number, number] | null {\n  const map = new Map<number, number>();\n  for (let i = 0; i < nums.length; i++) {\n    map.set(nums[i], i);\n  }\n  for (let i = 0; i < nums.length; i++) {\n    const complement = target - nums[i];\n    if (map.has(complement)) {\n      return [i, map.get(complement)!];\n    }\n  }\n  return null;\n}\n```',
    prompt:
      'When tested with `nums = [3, 2, 4]` and `target = 6`, the function returns `[0, 0]`. Why does this bug occur?',
    options: [
      {
        id: 'opt-prac-a',
        text: 'Because the map was fully populated first, the number 3 at index 0 found itself in the map as its own complement (6 - 3 = 3) without checking that `map.get(complement) !== i`.',
        isCorrect: true,
        explanation:
          'Correct! The problem requires two distinct elements. Because index 0 has value 3, its complement is 3, which matches its own pre-stored entry.',
      },
      {
        id: 'opt-prac-b',
        text: 'Because JavaScript Map cannot store the number 3 as a key.',
        isCorrect: false,
        explanation: 'Incorrect. Map supports any numeric key.',
      },
      {
        id: 'opt-prac-c',
        text: 'Because the target 6 is an even number.',
        isCorrect: false,
        explanation: 'Incorrect. Even targets are completely valid.',
      },
      {
        id: 'opt-prac-d',
        text: 'Because array indexing in TypeScript starts at 1.',
        isCorrect: false,
        explanation: 'Incorrect. TypeScript arrays are strictly 0-indexed.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Identifies that pre-populating the map allows an element to match itself as its own complement.',
        'Explains that distinct indices (`i !== j`) are required.',
        'Recommends either single-pass insertion or checking `map.get(complement) !== i`.',
      ],
      evidenceMethod: 'hash_map_bug_diagnosis',
      targetDepth: 'Applied diagnosis of index collisions and self-pairing bugs in hash map algorithms',
    },
    evidenceNote:
      'Assesses independent diagnosis of self-pairing bugs in hash map algorithms.',
    version: '1.0.0',
    rubricRevision: 'cm057-l02-prac-v1',
  },

  recap: {
    summaryPoints: [
      'Hash maps provide average-case $O(1)$ key lookups by converting keys into memory bucket indices.',
      'Frequency counters count item occurrences in a single $O(N)$ pass, enabling instant queries.',
      'The Two-Sum complement pattern ($B = \\text{target} - A$) eliminates nested loops, replacing $O(N^2)$ brute-force with an $O(N)$ linear pass.',
      'Checking complements before inserting items avoids self-pairing bugs.',
    ],
    deliberatePracticePrompt:
      'Implement an anagram checker function using a character frequency map, and verify that "listen" and "silent" return true while "rat" and "car" return false.',
    nextSuggestedOutcome: {
      id: 'CM-070-L02',
      title: 'Solve profit, loss, discounts and interest problems',
      status: 'published',
    },
  },
}
