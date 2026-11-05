import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM031_L01: LessonDefinition = {
  metadata: {
    id: 'CM-031-L01',
    moduleId: 'CM-031',
    moduleTitle: 'JavaScript program control',
    competencyId: 'PROG-JS-02',
    competencyTitle: 'Implement conditions and loops in JavaScript',
    title: 'Control Flow in JavaScript: Conditionals, Loops, and Iteration Patterns',
    family: 'JavaScript',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-030-L02',
        title: 'JavaScript Declarations, Primitive Types, and Explicit Conversions',
        status: 'satisfied',
        detail: 'Variable scoping and truthy/falsy type conversions.',
      },
      {
        id: 'CM-030-L03',
        title: 'Strict versus Loose Equality and Coercion Algorithms in JavaScript',
        status: 'satisfied',
        detail: 'Strict equality (===) comparison semantics.',
      },
    ],
    learningObjectives: [
      'Implement branching logic using JavaScript `if`, `else if`, and `else` statements with strict equality checks (`===`).',
      'Evaluate JavaScript truthy and falsy expressions accurately across conditional test statements.',
      'Construct traditional three-clause `for (let i = 0; i < n; i++)` loops and modern `for...of` collection iterators.',
      'Apply `while` loops with guarded termination to avoid main-thread browser freezing.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm031l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-031-L01',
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
        title: 'MDN Web Docs: Control flow and error handling',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling',
        note: 'Complete guide to JavaScript conditional expressions and branching.',
      },
      {
        title: 'MDN Web Docs: Loops and iteration',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration',
        note: 'Guide to for, while, and for...of iteration in modern ECMAScript.',
      },
    ],
  },

  epigraph: {
    quote: 'In the browser, JavaScript runs on a single event-driven thread. Understanding loops and conditions is not just about logic—it is about keeping the user interface responsive.',
    citation: 'Browser Architecture Guide',
  },

  why: {
    context:
      'JavaScript powers the interactive web. When a user clicks a button, submits a form, or streams live data, JavaScript conditionals decide what DOM elements to show, what API calls to trigger, and what errors to display. Loops allow processing arrays of server records and generating dynamic user interface elements.',
    importance:
      'Because JavaScript is single-threaded in the browser, an un-terminated loop freezes the entire web page, preventing user input, scrolling, and rendering.',
    successCriteria: [
      'Write conditional branches using strict equality (`===`) and explicit falsy handling.',
      'Iterate over arrays using both index-based `for` loops and `for...of` loops.',
      'Avoid blocking the JavaScript event loop with unbounded synchronous iterations.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'JavaScript variable declarations: `const` and `let` (block scoped).',
      'The six falsy values in JavaScript: `false`, `0`, `""`, `null`, `undefined`, and `NaN`.',
    ],
    reassurance:
      'JavaScript control flow syntax matches standard C-family languages (`if (...) { ... }`, `for (...) { ... }`), making it intuitive to read and write.',
  },

  sections: [
    {
      id: 'sec-js-conditionals',
      title: 'Conditionals and Truthiness in JavaScript',
      lead:
        'JavaScript conditionals evaluate expressions inside parentheses: `if (condition) { ... }`.',
      paragraphs: [
        'JavaScript converts the test expression to a boolean. Understanding the six falsy values is essential: `false`, `0` (and `-0`), `""` (empty string), `null`, `undefined`, and `NaN`. Everything else in JavaScript is truthy, including empty arrays `[]` and empty objects `{}`!',
        'Always use strict equality (`===` and `!==`) in conditional comparisons to avoid surprising implicit type coercion bugs.',
      ],
      codeBlocks: [
        {
          language: 'javascript',
          caption: 'Strict Equality Branching in JavaScript',
          code: `function getLogLevel(statusCode) {
  if (statusCode === 200) {
    return 'INFO';
  } else if (statusCode === 404) {
    return 'WARN';
  } else if (statusCode >= 500) {
    return 'ERROR';
  } else {
    return 'DEBUG';
  }
}

console.log(getLogLevel(404)); // 'WARN'`,
          expectedOutput: 'WARN',
        },
      ],
      keyTerms: [
        {
          term: 'Falsy',
          definition: 'A value that evaluates to false when encountered in a Boolean context: false, 0, -0, 0n, "", null, undefined, and NaN.',
        },
        {
          term: 'Block Scope',
          definition: 'Variables declared with let or const inside { ... } curly braces exist only within that block.',
        },
      ],
    },
    {
      id: 'sec-js-loops',
      title: 'Three-Clause for and for...of Iteration',
      lead:
        'JavaScript offers multiple loop constructs tailored for indexing, collections, and conditions.',
      paragraphs: [
        'The classical three-clause loop `for (let i = 0; i < array.length; i++)` provides full index access. Declaring `let i` ensures `i` is block-scoped to each loop pass.',
        'The modern `for (const item of array)` loop iterates directly over collection values cleanly without index plumbing. Use `for...of` for read-only array sweeps.',
      ],
      tables: [
        {
          id: 'table-js-loop-types',
          caption: 'JavaScript Loop Comparison',
          headers: ['Construct', 'Syntax', 'Primary Use Case'],
          rows: [
            ['Traditional for', 'for (let i = 0; i < n; i++)', 'Index-sensitive iteration or counting'],
            ['for...of', 'for (const x of iterable)', 'Clean value traversal over arrays and sets'],
            ['while', 'while (condition) { ... }', 'Condition-driven repetition until state changes'],
            ['do...while', 'do { ... } while (condition);', 'Guaranteed at-least-once execution pass'],
          ],
        },
      ],
    },
  ],

  technicalNotes: [
    {
        id: 'tn-for-in-warning',
        number: '1.1',
      title: 'Do Not Use for...in for Arrays',
      content:
        '`for...in` iterates over enumerable property keys (including prototype properties and string indices). Always use `for...of` or standard `for` loops when iterating over arrays in JavaScript.',    },
  ],

  diagram: {
    id: 'diag-js-truthy-branch',
    title: 'JavaScript Truthiness Evaluation Path',
    caption: 'Test expressions are coerced via ToBoolean. Note that [] and {} are truthy!',
    type: 'ascii-flow',
    asciiArt: `
  [ Test Expression ]
          |
   Is it 0, "", null, undefined, NaN, or false?
         / \\
       YES  NO
       /     \\
      v       v
  [ FALSY ]  [ TRUTHY ]
   (Skip)     (Execute Body)
`,
  },

  workedExample: {
    id: 'wex-cm031-l01',
    title: 'Worked Example: Filtering and Transforming an Array of Sensor Readings',
    context: 'Front-end dashboard telemetry filter.',
    scenario:
      'Given an array of raw sensor temperatures `[22.5, null, 28.1, -999, 24.0]`, write a function using a loop and conditionals to extract all valid positive readings (excluding null and -999 error codes) and return their average.',
    steps: [
      {
        stepNumber: 1,
        title: 'Initialize accumulators',
        action: 'Declare sum and count variables using let.',
        explanation: 'let sum = 0; let count = 0;',
        codeOrStructure: 'let sum = 0;\nlet count = 0;',
        expectedOutcome: 'Accumulators initialized to 0.',
      },
      {
        stepNumber: 2,
        title: 'Iterate with for...of and apply guard conditions',
        action: 'Loop over readings, check for null and error code -999.',
        explanation: 'for (const temp of readings) { if (temp !== null && temp > 0) { sum += temp; count++; } }',
        codeOrStructure: 'for (const temp of readings) {\n  if (temp !== null && temp > 0) {\n    sum += temp;\n    count++;\n  }\n}',
        expectedOutcome: 'Valid readings accumulated (22.5 + 28.1 + 24.0 = 74.6, count = 3).',
      },
      {
        stepNumber: 3,
        title: 'Calculate average with division-by-zero protection',
        action: 'If count is 0 return 0, else return sum / count.',
        explanation: 'count === 3, so 74.6 / 3 = 24.866... Rounded to 1 decimal place: 24.9.',
        codeOrStructure: 'return count === 0 ? 0 : Number((sum / count).toFixed(1));',
        expectedOutcome: 'Returns 24.9 degrees Celsius.',
      },
    ],
    takeaway:
      'Combine for...of with explicit non-null guards (temp !== null) to safely process nullable sensor streams in JavaScript.',
  },

  misconceptions: [
    {
      id: 'misc-cm031-l01-1',
      misconception: 'An empty array `[]` or empty object `{}` evaluates to false in an `if` check.',
      reality:
        'In JavaScript, all objects and arrays (even empty ones `[]` and `{}`) are TRUTHY! To check if an array is empty, check its length: `if (arr.length === 0)`.',
      whyItMatters:
        'Writing `if (items)` thinking it checks for non-empty array causes empty UI tables to render incorrectly.',
    },
    {
      id: 'misc-cm031-l01-2',
      misconception: 'Declaring `var i` inside a for loop isolates `i` to that loop.',
      reality:
        '`var` is function-scoped or global, leaking outside the loop! Always declare loop variables with `let`: `for (let i = 0; ...)` to ensure block scoping.',
      whyItMatters:
        'Using `var` in asynchronous loop callbacks causes the infamous all-callbacks-share-the-final-index bug.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm031-l01',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: JavaScript Truthiness Evaluation',
    prompt:
      'Which of the following values will execute the `if` block in JavaScript: `if (value) { /* executes */ }`?',
    options: [
      {
        id: 'opt-1',
        text: '[] (an empty array)',
        isCorrect: true,
        explanation: 'In JavaScript, all objects and arrays are truthy, even empty arrays []. 0, "", and null are strictly falsy.',
      },
      {
        id: 'opt-2',
        text: '0 (the number zero)',
        isCorrect: false,
        explanation: '0 is one of the six falsy values in JavaScript.',
      },
      {
        id: 'opt-3',
        text: '"" (an empty string)',
        isCorrect: false,
        explanation: 'An empty string is falsy.',
      },
      {
        id: 'opt-4',
        text: 'null',
        isCorrect: false,
        explanation: 'null is falsy.',
      },
    ],
    hint: 'Remember the six falsy values: false, 0, "", null, undefined, and NaN. Is an empty array in that list?',
    evidenceNote: 'Demonstrates mastery of JavaScript truthiness rules regarding objects and primitive values.',
  },

  independentPractice: {
    id: 'prac-cm031-l01',
    title: 'Independent Practice: Implementing Safe Array Element Accumulator',
    scenario:
      'You are writing a utility in JavaScript to calculate the product of all non-zero numbers in an array. If the array is empty or contains only zeros, return 0. Which implementation is correct?',
    prompt:
      'Select the correct JavaScript function implementation.',
    options: [
      {
        id: 'opt-p1',
        text: `function productNonZero(nums) {
  let product = 1;
  let hasNonZero = false;
  for (const n of nums) {
    if (n !== 0) {
      product *= n;
      hasNonZero = true;
    }
  }
  return hasNonZero ? product : 0;
}`,
        isCorrect: true,
        explanation: 'Accurately tracks whether any non-zero element was processed, accumulates product with for...of, and returns 0 if no non-zero numbers were present.',
      },
      {
        id: 'opt-p2',
        text: `function productNonZero(nums) {
  if (nums) return 0;
  let p = 1;
  for (let i in nums) { p *= nums[i]; }
  return p;
}`,
        isCorrect: false,
        explanation: 'if (nums) is always truthy for any array, immediately returning 0 without doing calculations.',
      },
      {
        id: 'opt-p3',
        text: `function productNonZero(nums) {
  return nums.reduce((a, b) => a * b, 0);
}`,
        isCorrect: false,
        explanation: 'Multiplying by seed value 0 produces 0 for any input array.',
      },
      {
        id: 'opt-p4',
        text: `function productNonZero(nums) {
  let p = 1;
  for (var i = 0; i <= nums.length; i++) { p *= nums[i]; }
  return p;
}`,
        isCorrect: false,
        explanation: 'Uses <= nums.length which causes an off-by-one error, accessing undefined and producing NaN.',
      },
    ],
    rubric: {
      targetDepth: 'Control Flow and Collection Processing in JavaScript',
      observableCriteria: [
        'Iterates array using for...of without off-by-one errors',
        'Guards against zero elements with strict inequality (n !== 0)',
        'Tracks hasNonZero flag to handle all-zero or empty array edge cases',
        'Returns correct mathematical product without NaN contamination',
      ],
      evidenceMethod: 'javascript_control_flow_accumulator',
    },
    evidenceNote: 'Candidate implements robust array processing loop with strict comparison and edge case guards in JavaScript.',
  },

  recap: {
    summaryPoints: [
      'JavaScript conditionals test truthiness: only `false`, `0`, `""`, `null`, `undefined`, and `NaN` are falsy.',
      'Always use strict equality `===` rather than loose equality `==` in conditionals.',
      'Use `for...of` for clean value iteration over arrays; avoid `for...in` for arrays.',
    ],
    deliberatePracticePrompt:
      'Write a JavaScript loop that counts how many vowels ("a", "e", "i", "o", "u") appear in a string using for...of.',
    nextSuggestedOutcome: {
      id: 'CM-035-L01',
      title: 'Create and switch branches for isolated changes',
      status: 'Published Lesson',
    },
  },
}
