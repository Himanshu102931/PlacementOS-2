import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM032_L01: LessonDefinition = {
  metadata: {
    id: 'CM-032-L01',
    moduleId: 'CM-032',
    moduleTitle: 'Arrays, objects and modules',
    competencyId: 'PROG-JS-03',
    competencyTitle: 'Structure complex data using JavaScript arrays, objects, and immutable patterns',
    title: 'Transforming Arrays Immutably with Map, Filter, and Non-Mutating Methods',
    family: 'JavaScript',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-031-L02',
        title: 'Designing JavaScript Functions with Parameters, Default Values, and Pure Returns',
        status: 'satisfied',
        detail: 'Arrow functions, parameters, and pure function concepts.',
      },
    ],
    learningObjectives: [
      'Contrast JavaScript dynamic object arrays with fixed contiguous-memory arrays in lower-level languages.',
      'Distinguish in-place mutating array methods (.sort, .reverse, .splice) from non-mutating alternatives (.map, .filter, .slice, ES2023 .toSorted).',
      'Diagnose the Array.prototype.sort() string coercion trap and supply numeric comparator functions.',
      'Chain .filter() and .map() to process and transform data pipelines immutably.',
      'Explain why immutable array operations are mandatory for predictable UI state management in modern frameworks.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm032l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-032-L01',
      sourceDocumentRef: 'docs/research-baseline/02_SPECIFICATIONS/data/CURRICULUM_427_LEAF_OUTLINES.csv',
      authoringMethod: 'structured_manual',
      license: 'CC-BY-4.0 (Original Educational Material)',
      rightsAttribution: 'PlacementOS Curriculum Working Group',
    },
    lastReviewed: '2026-11-09',
    author: 'PlacementOS Curriculum Working Group',
    license: 'CC-BY-4.0 (Original Educational Material)',
    references: [
      {
        title: 'MDN Web Docs: Array Methods and Mutability',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array',
        note: 'Comprehensive catalog of mutating vs non-mutating Array prototype methods.',
      },
      {
        title: 'ECMAScript 2023: Change Array by Copy',
        url: 'https://tc39.es/proposal-change-array-by-copy/',
        note: 'Specification for toSorted(), toReversed(), toSpliced(), and with().',
      },
    ],
  },

  epigraph: {
    quote: 'In modern state-driven architectures, mutation is the root of evil. If you want a sorted or filtered array, produce a new one; never vandalize the caller’s original reference.',
    citation: 'Frontend Architecture Principle',
  },

  why: {
    context:
      'Beginners frequently call `.sort()`, `.reverse()`, or `.splice()` directly on arrays passed into functions or stored in application state. Because JavaScript arrays are reference objects, mutating an array alters the exact same memory location seen by every other component, causing bizarre state synchronization bugs, broken undo histories, and failed React re-renders.',
    importance:
      'Writing non-mutating array transformations using `.map()`, `.filter()`, the spread operator (`...`), and modern copy-based methods (`toSorted()`) is fundamental to clean functional programming and reliable UI development.',
    successCriteria: [
      'Categorize any standard Array method as either "mutating" (in-place) or "non-mutating" (pure copy).',
      'Sort an array of numbers correctly without altering the original array order.',
      'Construct a multi-stage data processing pipeline using chained .filter() and .map() methods.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'JavaScript array syntax (`[1, 2, 3]`).',
      'Writing arrow functions as callbacks (`x => x * 2`).',
    ],
    reassurance:
      'We provide an unambiguous reference table separating mutating methods from safe copy methods, and show how modern ES2023 methods make immutability effortless.',
  },

  sections: [
    {
      id: 'sec-js-array-nature',
      title: '1. What is a JavaScript Array?',
      lead: 'JavaScript arrays are not fixed contiguous-memory blocks; they are dynamic objects with integer keys.',
      paragraphs: [
        'In languages like C or Rust, an array is a fixed-size chunk of contiguous memory allocated on the stack or heap: every element has a fixed byte width, and the array size cannot change after initialization.',
        'In JavaScript, arrays are specialized **objects**. Their indices (`0`, `1`, `2`) are property names, and they maintain a dynamic `.length` property that tracks the highest integer index plus one. JavaScript arrays can grow and shrink dynamically, contain mixed types, and even be sparse (having empty slots).',
        'Crucially, like all JavaScript objects, arrays are assigned and passed by **reference**. If you assign `const copy = original; copy.push(99);`, both `copy` and `original` refer to the identical underlying object in memory. `original` has been mutated!',
      ],
      keyTerms: [
        {
          term: 'Mutation',
          definition: 'Modifying the internal state or elements of an existing data structure in memory without creating a new reference.',
        },
        {
          term: 'Immutability',
          definition: 'A programming pattern where data structures cannot be modified after creation; transformations produce entirely new copies.',
        },
      ],
    },
    {
      id: 'sec-mutating-vs-nonmutating',
      title: '2. The Mutating vs. Non-Mutating Catalog',
      lead: 'Every JavaScript developer must memorize which array methods vandalize the original array and which return fresh copies.',
      paragraphs: [
        '**Mutating Methods (Avoid in state management!)**:',
        '- `.push()`, `.pop()`: Add/remove at end (mutates).',
        '- `.shift()`, `.unshift()`: Add/remove at beginning (mutates).',
        '- `.splice(start, count, ...items)`: Deletes and inserts in-place (mutates).',
        '- `.sort()`, `.reverse()`: Reorders the array in-place (mutates!).',
        '**Non-Mutating Pure Methods (Produce new arrays)**:',
        '- `.slice(start, stop)`: Shallow copy of a sub-array.',
        '- `.concat(otherArray)`: Joins arrays into a new array.',
        '- `[...array]`: Spread operator, creates a shallow copy.',
        '- `.map(fn)`: Transforms every element into a new array.',
        '- `.filter(fn)`: Returns a new array with elements that pass a test.',
        '- **Modern ES2023 Copies**: `.toSorted()`, `.toReversed()`, `.toSpliced()`.',
      ],
      tables: [
        {
          id: 'tbl-array-method-parity',
          caption: 'Mutating Methods vs. Modern Non-Mutating Equivalents',
          headers: ['Operation', 'Mutating (In-Place)', 'Non-Mutating Pure Equivalent'],
          rows: [
            ['Sort', '`arr.sort()`', '`arr.toSorted()` or `[...arr].sort()`'],
            ['Reverse', '`arr.reverse()`', '`arr.toReversed()` or `[...arr].reverse()`'],
            ['Cut / Splice', '`arr.splice(start, count)`', '`arr.toSpliced(start, count)` or `.slice()`'],
            ['Add item at end', '`arr.push(item)`', '`[...arr, item]` or `arr.concat(item)`'],
          ],
        },
      ],
    },
    {
      id: 'sec-sort-trap',
      title: '3. The Array.prototype.sort() String Coercion Trap',
      lead: 'Calling .sort() without arguments sorts values as strings alphabetically, producing bizarre numeric bugs.',
      paragraphs: [
        'If you run `[10, 2, 5, 20].sort()`, what do you expect? Most people expect `[2, 5, 10, 20]`.',
        'In reality, JavaScript returns `[10, 2, 20, 5]`! Why? Because by default, `sort()` coerces every element into a string (`"10"`, `"2"`, `"5"`, `"20"`) and compares their UTF-16 code units alphabetically. In the dictionary, `"10"` comes before `"2"`, and `"20"` comes before `"5"`.',
        'To sort numbers correctly, you must ALWAYS provide a comparator function `(a, b) => a - b`:',
        '- If `a - b < 0`, `a` comes before `b`.',
        '- If `a - b > 0`, `b` comes before `a`.',
        '- If `a - b === 0`, their relative order remains unchanged.',
      ],
      codeBlocks: [
        {
          language: 'javascript',
          code: `const scores = [10, 2, 20, 5];

// ❌ Buggy: string comparison + in-place mutation!
// scores.sort(); // scores is now [10, 2, 20, 5] (and scores is mutated!)

// ✅ Safe & Immutable numeric sort using ES2023 toSorted():
const sortedAsc = scores.toSorted((a, b) => a - b);
console.log(sortedAsc); // [2, 5, 10, 20]
console.log(scores);    // [10, 2, 20, 5] (Original preserved!)

// For descending order: (a, b) => b - a
const sortedDesc = scores.toSorted((a, b) => b - a);
console.log(sortedDesc); // [20, 10, 5, 2]`,
          caption: 'Numeric comparator with non-mutating toSorted().',
        },
      ],
    },
    {
      id: 'sec-map-filter-chaining',
      title: '4. Chaining .filter() and .map() in Data Pipelines',
      lead: 'Functional pipelines process collections declaratively without temporary index variables or manual loops.',
      paragraphs: [
        'Instead of writing nested `for` loops with manual accumulators, modern JavaScript uses method chaining.',
        '`.filter(predicate)` first selects only the elements that meet a business condition. Because `.filter()` returns a brand-new array, you can immediately chain `.map(transform)` onto it to reshape the remaining items.',
        'This declarative pattern expresses **what** you want to achieve rather than the tedious low-level mechanics of **how** to iterate.',
      ],
      codeBlocks: [
        {
          language: 'javascript',
          code: `const products = [
  { id: 1, title: "Mechanical Keyboard", price: 120, inStock: true },
  { id: 2, title: "Gaming Mouse", price: 45, inStock: false },
  { id: 3, title: "USB-C Hub", price: 30, inStock: true },
  { id: 4, title: "Monitor Stand", price: 80, inStock: true }
];

// Pipeline: Get formatted labels for all in-stock items over $50
const premiumStock = products
  .filter(p => p.inStock && p.price >= 50)
  .map(p => \`\${p.title} ($\${p.price})\`);

console.log(premiumStock);
// ["Mechanical Keyboard ($120)", "Monitor Stand ($80)"]

// Original array remains completely untouched!
console.log(products.length); // 4`,
          caption: 'Declarative data pipeline using chained .filter() and .map().',
        },
      ],
    },
  ],

  workedExample: {
      id: 'ex-cm032-l01-cart-manager',
      title: 'Managing an E-Commerce Shopping Cart Immutably',
      context: 'Updating items in an application state store without mutating state references.',
      scenario: 'Given a cart array of item objects, write pure functions to (1) update the quantity of an item by ID, and (2) remove an item by ID.',
      steps: [
        {
          stepNumber: 1,
          title: 'Implement non-mutating update with .map()',
          action: 'Return a new array with a shallow-copied updated object',
          explanation: 'Iterate with .map(). When item.id matches, return a new object with updated qty using object spread.',
          codeOrStructure: 'function updateQty(cart, itemId, newQty) {\n  return cart.map(item => item.id === itemId ? { ...item, qty: newQty } : item);\n}',
          expectedOutcome: 'New cart array returned; matching item replaced with fresh object',
        },
        {
          stepNumber: 2,
          title: 'Implement non-mutating delete with .filter()',
          action: 'Use .filter() to exclude matching ID',
          explanation: 'Never use .splice(). .filter() returns a new array omitting the target.',
          codeOrStructure: 'function removeItem(cart, itemId) {\n  return cart.filter(item => item.id !== itemId);\n}',
          expectedOutcome: 'New cart array returned without the removed item',
        },
        {
          stepNumber: 3,
          title: 'Verify original array integrity',
          action: 'Assert that original cart is untouched',
          explanation: 'Check lengths and references to confirm zero mutation.',
          codeOrStructure: 'const cart = [{ id: 1, qty: 1 }];\nconst nextCart = updateQty(cart, 1, 3);\nassert cart[0].qty === 1;\nassert nextCart[0].qty === 3;',
          expectedOutcome: 'Immutability verified',
        },
      ],
      takeaway: 'Combine .map() with object spread ({ ...item }) for updates, and .filter() for deletions.',
    },

  misconceptions: [
    {
      id: 'misc-cm032-l01-sort-returns-new',
      misconception: 'const sorted = items.sort() creates a new sorted copy and leaves items intact.',
      reality: 'Array.prototype.sort() mutates the original items array in place and returns a reference to that SAME mutated array.',
      whyItMatters: 'Assuming sort() creates a copy causes accidental mutations in caller data and state managers.',
    },
    {
      id: 'misc-cm032-l01-const-prevents-mutation',
      misconception: 'Declaring an array with const prevents its elements from being modified.',
      reality: 'const only prevents reassigning the variable identifier (arr = other). It does NOT freeze the array object; elements can still be pushed, popped, or changed in-place.',
      whyItMatters: 'Learners mistakenly believe const protects against unwanted mutations.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm032-l01',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Predicting Sort and Mutation Effects',
    prompt:
      'Consider the following JavaScript code snippet:\n\n```javascript\nconst numbers = [40, 100, 1, 5, 25];\nconst result = numbers.sort();\n```\n\nWhat are the values of `result[0]` and `numbers[0]`?',
    options: [
      {
        id: 'opt-a',
        text: 'Both `result[0]` and `numbers[0]` are `1`, because `sort()` sorts lexicographically as strings (treating `"1"` as first) AND mutates `numbers` in place.',
        isCorrect: true,
        explanation:
          'Correct! (1) Without a comparator function, sort() converts elements to strings: "1", "100", "25", "40", "5". Alphabetically, "1" is first. (2) sort() mutates numbers in place, so both result and numbers point to the identical mutated array.',
      },
      {
        id: 'opt-b',
        text: '`result[0]` is `1`, but `numbers[0]` remains `40` because sort() returns a copy.',
        isCorrect: false,
        explanation: 'Incorrect: Array.prototype.sort() mutates the original array in place; it does not return a copy.',
      },
      {
        id: 'opt-c',
        text: 'Both `result[0]` and `numbers[0]` are `40` because numbers was declared with `const`.',
        isCorrect: false,
        explanation: 'Incorrect: const prevents variable reassignment, not internal object mutation.',
      },
      {
        id: 'opt-d',
        text: '`result[0]` is `100` because 100 is the largest number.',
        isCorrect: false,
        explanation: 'Incorrect: Default sort order is ascending alphabetically, not descending.',
      },
    ],
    hint: 'Does default sort() compare numbers or strings? And does sort() mutate the original array or make a copy?',
    evidenceNote: 'Checks understanding of the sort() mutation side-effect and string coercion behavior.',
    version: '1.0.0',
    answerKeyRevision: 'cm032l01-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm032-l01',
    title: 'Independent Practice: Safe Ranking Leaderboard Pipeline',
    scenario:
      'You are building a gaming leaderboard widget. You have an array of player objects: `players = [{ name: "Zack", score: 450 }, { name: "Amy", score: 820 }, { name: "Bob", score: 450 }]`. You need a function `getTopThreeNames(players)` that returns an array of the names of the top 3 highest scoring players in descending score order. Ties must be sorted alphabetically by name. Crucially, the original `players` array must NOT be mutated.',
    prompt:
      'Which implementation achieves this immutably and correctly?',
    options: [
      {
        id: 'p-opt-a',
        text: '```javascript\nfunction getTopThreeNames(players) {\n  return players\n    .toSorted((a, b) => b.score - a.score || a.name.localeCompare(b.name))\n    .slice(0, 3)\n    .map(p => p.name);\n}\n```',
        isCorrect: true,
        explanation:
          'Correct! (1) .toSorted() produces a non-mutating copy. (2) The comparator `b.score - a.score` sorts by descending score; if scores are equal (0), `a.name.localeCompare(b.name)` cleanly breaks ties alphabetically. (3) .slice(0, 3) takes the top 3. (4) .map(p => p.name) extracts the names.',
      },
      {
        id: 'p-opt-b',
        text: '```javascript\nfunction getTopThreeNames(players) {\n  return players\n    .sort((a, b) => b.score - a.score)\n    .splice(0, 3)\n    .map(p => p.name);\n}\n```',
        isCorrect: false,
        explanation: 'Incorrect: Both .sort() and .splice() are mutating methods that will permanently reorder and truncate the caller\'s original players array.',
      },
      {
        id: 'p-opt-c',
        text: '```javascript\nfunction getTopThreeNames(players) {\n  const sorted = [...players].sort();\n  return sorted.map(p => p.name).slice(0, 3);\n}\n```',
        isCorrect: false,
        explanation: 'Incorrect: Calling .sort() without a comparator converts player objects to "[object Object]" strings, producing meaningless order.',
      },
      {
        id: 'p-opt-d',
        text: '```javascript\nfunction getTopThreeNames(players) {\n  return players.map(p => p.name).slice(0, 3);\n}\n```',
        isCorrect: false,
        explanation: 'Incorrect: Fails to sort players by score before taking the first 3.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Uses non-mutating sorting (.toSorted or [...arr].sort) to protect input references.',
        'Implements composite multi-attribute comparator (numeric score descending with string tiebreaker).',
        'Applies .slice(0, 3) and .map() immutably.',
      ],
      evidenceMethod: 'Functional pipeline selection with immutability and tiebreaker verification',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies non-mutating array transformation and multi-key comparator design.',
  },

  recap: {
    summaryPoints: [
      'JavaScript arrays are dynamic objects with index properties, assigned and passed by reference.',
      'Methods like .push, .pop, .splice, .sort, and .reverse mutate arrays in place.',
      'Non-mutating methods (.slice, .map, .filter, .toSorted) return brand new arrays without touching the original.',
      'Array.prototype.sort() defaults to string comparison; always pass a comparator (a, b) => a - b for numbers.',
      'Chain .filter() and .map() to create declarative, side-effect-free data transformation pipelines.',
    ],
    deliberatePracticePrompt:
      'Given an array of student objects with test scores, write a 2-line chained pipeline that filters out failing students (< 60), sorts passing students from highest to lowest, and returns an array of their formatted name cards. Verify the original array is untouched.',
    nextSuggestedOutcome: {
      id: 'CM-032-L02',
      title: 'Represent related fields in objects',
      status: 'Planned Outcome',
    },
  },
}
