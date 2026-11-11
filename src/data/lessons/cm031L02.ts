import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM031_L02: LessonDefinition = {
  metadata: {
    id: 'CM-031-L02',
    moduleId: 'CM-031',
    moduleTitle: 'JavaScript program control',
    competencyId: 'PROG-JS-02',
    competencyTitle: 'Implement conditions and loops in JavaScript',
    title: 'Designing JavaScript Functions with Parameters, Default Values, and Pure Returns',
    family: 'JavaScript',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-031-L01',
        title: 'Control Flow in JavaScript: Conditionals, Loops, and Iteration Patterns',
        status: 'satisfied',
        detail: 'JavaScript variables, if/else, and loops.',
      },
    ],
    learningObjectives: [
      'Design functions with formal parameters, default values, and rest parameters (...args).',
      'Explain JavaScript\'s lenient argument passing and why omitted arguments evaluate to undefined.',
      'Distinguish explicit return statements from implicit undefined returns.',
      'Apply the principles of pure functions: input determinism and avoidance of external mutation.',
      'Compare function declarations, function expressions, and concise arrow function syntaxes.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm031l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-031-L02',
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
        title: 'MDN Web Docs: Functions in JavaScript',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions',
        note: 'Canonical guide to parameters, arguments, return statements, and arrow functions.',
      },
      {
        title: 'ECMA-262: ECMAScript Language Specification — Function Definitions',
        url: 'https://tc39.es/ecma262/#sec-function-definitions',
        note: 'Official ECMAScript standard defining scope, parameter evaluation, and return semantics.',
      },
    ],
  },

  epigraph: {
    quote: 'Functions are the fundamental building blocks of JavaScript applications. A function that calculates a result without mutating external state is easy to test, easy to reason about, and easy to compose.',
    citation: 'Douglas Crockford, JavaScript: The Good Parts',
  },

  why: {
    context:
      'Unlike languages that strictly enforce argument counts (arity) and throw compiler errors if you pass too few or too many arguments, JavaScript is extremely permissive: calling `fn()` when `fn(a, b)` was defined silently assigns `undefined` to `a` and `b`. Furthermore, omitting a `return` statement silently produces `undefined`.',
    importance:
      'Designing functions intentionally with default parameters, defensive argument checks, and pure return values is the primary defense against elusive `undefined` errors in web applications.',
    successCriteria: [
      'Define functions with ES6 default parameters that activate when arguments are omitted or passed as undefined.',
      'Use rest parameters (`...args`) to accept variable numbers of arguments as a true array.',
      'Refactor an impure function with external side-effects into a pure, deterministic function.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic JavaScript syntax (`let`, `const`, `if/else`).',
      'The difference between primitive types (numbers, strings) and reference objects.',
    ],
    reassurance:
      'We demystify JavaScript parameter passing and return mechanics, showing how modern ES6 defaults and arrow functions eliminate old defensive boilerplate.',
  },

  sections: [
    {
      id: 'sec-parameters-and-defaults',
      title: '1. Parameters, Arguments, and Lenient Arity',
      lead: 'In JavaScript, passing fewer arguments than parameters does not crash; missing parameters become undefined.',
      paragraphs: [
        'A **parameter** is a named variable listed in the function definition (e.g. `function add(x, y)`). An **argument** is the actual value passed into the function when it is invoked (e.g. `add(2, 3)`).',
        'JavaScript does NOT enforce arity (argument count matching). If you call `add(5)`, `x` receives `5`, and `y` receives `undefined`. In arithmetic, `5 + undefined` evaluates to `NaN` (Not a Number).',
        '**ES6 Default Parameters**: You can supply default values directly in the parameter list: `function greet(name = "Learner")`. A default activates if the argument is completely omitted OR if `undefined` is explicitly passed. Passing `null` does NOT trigger the default!',
      ],
      keyTerms: [
        {
          term: 'Arity',
          definition: 'The number of arguments or operands a function takes.',
        },
        {
          term: 'Default Parameter',
          definition: 'A parameter initialized with a default value if no value or undefined is passed during invocation.',
        },
      ],
      codeBlocks: [
        {
          language: 'javascript',
          code: `function calculateTotal(price, taxRate = 0.08) {
  return price + (price * taxRate);
}

console.log(calculateTotal(100));        // 108 (taxRate defaulted to 0.08)
console.log(calculateTotal(100, 0.10));   // 110 (custom taxRate applied)
console.log(calculateTotal(100, undefined)); // 108 (undefined triggers default)
console.log(calculateTotal(100, 0));      // 100 (0 is falsy, but NOT undefined; tax is 0)`,
          caption: 'Default parameters in JavaScript and evaluation rules.',
        },
      ],
    },
    {
      id: 'sec-rest-parameters',
      title: '2. Rest Parameters (...args) vs. Legacy arguments',
      lead: 'Rest syntax gathers an arbitrary number of trailing arguments into a genuine JavaScript Array.',
      paragraphs: [
        'In legacy JavaScript, functions had access to a special `arguments` object. However, `arguments` is an array-like object: it has a `.length` property and indices, but lacks array methods like `.map()`, `.filter()`, and `.reduce()`.',
        'Modern JavaScript uses **rest parameters**: `function sum(...numbers)`. The `...` syntax collects all remaining arguments into a real `Array` instance, allowing direct use of array methods.',
        'A function can have only ONE rest parameter, and it MUST be the final parameter in the signature.',
      ],
      codeBlocks: [
        {
          language: 'javascript',
          code: `// ✅ Modern rest parameter:
function computeAverage(label, ...scores) {
  // scores is a genuine Array!
  if (scores.length === 0) return \`\${label}: No scores\`;
  const total = scores.reduce((acc, curr) => acc + curr, 0);
  return \`\${label}: \${total / scores.length}\`;
}

console.log(computeAverage("Exam 1", 90, 85, 95)); // "Exam 1: 90"`,
          caption: 'Using rest parameters to handle arbitrary argument counts.',
        },
      ],
    },
    {
      id: 'sec-pure-functions',
      title: '3. Return Semantics and Pure Functions',
      lead: 'A function without an explicit return statement returns undefined; pure functions return new values without side effects.',
      paragraphs: [
        'If a function reaches the end of its body without executing a `return` statement (or executes `return;` bare), its evaluated result is `undefined`.',
        'A **pure function** satisfies two fundamental architectural contracts:',
        '1. **Determinism**: Given the identical inputs, it always returns the exact same output.',
        '2. **No Side Effects**: It does not modify variables outside its scope, does not mutate arguments passed by reference (like objects or arrays), and performs no unmanaged I/O.',
        'Pure functions are vastly easier to unit test, debug, and refactor because their behavior is isolated from ambient global state.',
      ],
      callout: {
        type: 'analogy',
        title: 'Vending Machine vs. Pickpocket',
        content:
          'A pure function is like a vending machine: you insert coins (arguments), select a button, and receive a snack (return value). It does not reach into your wallet to alter your remaining cash. An impure function with side effects reaches into your bag to modify your belongings while giving you a snack.',
        limitation:
          'Real software must ultimately perform side effects (saving to a database, rendering to DOM, writing files); the architectural goal is to concentrate business calculations in pure functions and isolate I/O at the application boundary.',
      },
      codeBlocks: [
        {
          language: 'javascript',
          code: `// ❌ Impure: mutates external state and argument array
let systemTax = 0.05;
function applyTaxImpure(cart) {
  for (let i = 0; i < cart.length; i++) {
    cart[i].price += cart[i].price * systemTax; // Mutates original objects!
  }
}

// ✅ Pure: returns a new transformed array without mutating inputs
function applyTaxPure(cart, taxRate) {
  return cart.map(item => ({
    ...item,
    price: item.price + (item.price * taxRate)
  }));
}`,
          caption: 'Impure in-place mutation vs. pure non-mutating transformation.',
        },
      ],
    },
    {
      id: 'sec-syntax-variations',
      title: '4. Function Syntax: Declarations, Expressions, and Arrows',
      lead: 'Arrow functions offer concise syntax and lexical this binding for callback operations.',
      paragraphs: [
        'JavaScript provides three syntactic forms for functions:',
        '- **Function Declaration**: `function add(a, b) { return a + b; }` (hoisted to the top of its scope).',
        '- **Function Expression**: `const add = function(a, b) { return a + b; };` (not hoisted; cannot be called before definition).',
        '- **Arrow Function**: `const add = (a, b) => a + b;` (concise body with implicit return for one-liners, lexical `this`).',
        'When using arrow functions with concise bodies (`=> expr`), the expression value is returned automatically. If curly braces are used (`=> { expr; }`), an explicit `return` is required, or the function returns `undefined`!',
      ],
      codeBlocks: [
        {
          language: 'javascript',
          code: `// Concise body: implicit return
const double = x => x * 2;
console.log(double(4)); // 8

// ❌ Common bug: block body with forgotten return
const tripleBug = x => { x * 3; };
console.log(tripleBug(4)); // undefined!

// ✅ Block body with explicit return:
const tripleCorrect = x => { return x * 3; };
console.log(tripleCorrect(4)); // 12`,
          caption: 'Arrow function concise return vs block body return requirement.',
        },
      ],
    },
  ],

  workedExample: {
      id: 'ex-cm031-l02-discount-calculator',
      title: 'Designing a Robust Discount Calculator',
      context: 'Calculating e-commerce order discounts with tier multipliers.',
      scenario: 'Write a function calculateDiscount(subtotal, tier = "standard", couponRate = 0) returning the final payable amount.',
      steps: [
        {
          stepNumber: 1,
          title: 'Define signature with defaults',
          action: 'Use ES6 default parameters for tier and couponRate',
          explanation: 'Guarantees subtotal can be passed alone without producing NaN.',
          codeOrStructure: 'function calculateDiscount(subtotal, tier = "standard", couponRate = 0) {\n  // ...\n}',
          expectedOutcome: 'Safe parameter fallback initialization',
        },
        {
          stepNumber: 2,
          title: 'Determine multiplier via lookup',
          action: 'Use a dictionary mapping instead of nested switch',
          explanation: 'Cleaner and extensible: VIP gets 20%, Member gets 10%, standard gets 0%.',
          codeOrStructure: 'const tierRates = { vip: 0.20, member: 0.10, standard: 0.0 };\nconst rate = tierRates[tier.toLowerCase()] ?? 0.0;',
          expectedOutcome: 'Correct rate resolved cleanly',
        },
        {
          stepNumber: 3,
          title: 'Compute and return final pure value',
          action: 'Calculate subtotal - discounts and return',
          explanation: 'Returns a single calculated number without modifying any global variable.',
          codeOrStructure: 'const totalDiscount = subtotal * (rate + couponRate);\nreturn Math.max(0, subtotal - totalDiscount);',
          expectedOutcome: 'Pure deterministic return value',
        },
      ],
      takeaway: 'Composing default parameters with lookup tables creates clean, pure calculation functions.',
    },

  misconceptions: [
    {
      id: 'misc-cm031-l02-null-default',
      misconception: 'Passing null to a parameter with a default value triggers the default.',
      reality: 'Default parameters only activate for undefined (or when omitted). Passing null sets the parameter explicitly to null.',
      whyItMatters: 'Writing fn(null) when fn(val = "default") was defined results in val === null, potentially causing TypeError later.',
    },
    {
      id: 'misc-cm031-l02-arrow-brace-return',
      misconception: 'An arrow function with curly braces (() => { a + b }) automatically returns the expression.',
      reality: 'Curly braces define a statement block. Without an explicit return statement, it returns undefined.',
      whyItMatters: 'This is one of the most common bugs in React and JavaScript array map/filter callbacks.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm031-l02',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Arrow Function Returns and Default Parameters',
    prompt:
      'Consider the following JavaScript function definitions and calls:\n\n```javascript\nconst multiply = (a, b = 2) => { a * b; };\nconst square = (x = 5) => x * x;\n\nconst r1 = multiply(4);\nconst r2 = square(undefined);\nconst r3 = square(null);\n```\n\nWhat are the values of `r1`, `r2`, and `r3`?',
    options: [
      {
        id: 'opt-a',
        text: '`r1` is `undefined`, `r2` is `25`, and `r3` is `0`.',
        isCorrect: true,
        explanation:
          'Correct! (1) `multiply` uses curly braces `{ a * b; }` without an explicit `return`, so it evaluates to `undefined`. (2) `square(undefined)` activates the default `x = 5`, returning `5 * 5 = 25`. (3) `square(null)` does NOT trigger the default; in numeric multiplication, `null` is coerced to `0`, returning `0 * 0 = 0`.',
      },
      {
        id: 'opt-b',
        text: '`r1` is `8`, `r2` is `25`, and `r3` is `25`.',
        isCorrect: false,
        explanation: 'Incorrect: multiply has no return statement so it returns undefined, and null does not trigger defaults.',
      },
      {
        id: 'opt-c',
        text: '`r1` is `8`, `r2` is `NaN`, and `r3` is `0`.',
        isCorrect: false,
        explanation: 'Incorrect: multiply is missing return, and undefined triggers the default 5 in square.',
      },
      {
        id: 'opt-d',
        text: '`r1` is `undefined`, `r2` is `25`, and `r3` is `NaN`.',
        isCorrect: false,
        explanation: 'Incorrect: null coerced to a number in JavaScript arithmetic is 0, not NaN (null * null === 0).',
      },
    ],
    hint: 'Check if multiply has a return keyword. Check what undefined does to default parameters vs what null does.',
    evidenceNote: 'Checks precision regarding arrow function return rules and default parameter trigger conditions.',
    version: '1.0.0',
    answerKeyRevision: 'cm031l02-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm031-l02',
    title: 'Independent Practice: Refactoring to Pure Functions',
    scenario:
      'A junior developer wrote the following function to clean and capitalize an array of user names:\n```javascript\nlet processedCount = 0;\nfunction sanitizeNames(nameList) {\n  for (let i = 0; i < nameList.length; i++) {\n    nameList[i] = nameList[i].trim().toUpperCase();\n    processedCount++;\n  }\n}\n```\nThis function mutates the caller’s original array and depends on an external global counter `processedCount`.',
    prompt:
      'Which refactored implementation is completely pure, avoids mutating the original array, and returns the transformed data cleanly?',
    options: [
      {
        id: 'p-opt-a',
        text: '```javascript\nfunction sanitizeNames(nameList = []) {\n  return nameList.map(name => name.trim().toUpperCase());\n}\n```',
        isCorrect: true,
        explanation:
          'Correct! It uses default parameters (`= []`), does not touch any external global state, and uses `.map()` to return an entirely new array containing trimmed and uppercased strings without mutating `nameList`.',
      },
      {
        id: 'p-opt-b',
        text: '```javascript\nfunction sanitizeNames(nameList) {\n  nameList.forEach(name => name.trim().toUpperCase());\n  return nameList;\n}\n```',
        isCorrect: false,
        explanation: 'Incorrect: String methods return new strings; forEach does not modify nameList, so this returns the original un-trimmed names.',
      },
      {
        id: 'p-opt-c',
        text: '```javascript\nconst sanitizeNames = nameList => {\n  nameList.map(name => name.trim().toUpperCase());\n};\n```',
        isCorrect: false,
        explanation: 'Incorrect: The arrow function has curly braces with no return keyword, returning undefined.',
      },
      {
        id: 'p-opt-d',
        text: '```javascript\nfunction sanitizeNames(...nameList) {\n  return nameList.reverse();\n}\n```',
        isCorrect: false,
        explanation: 'Incorrect: Reversing the array does not trim or uppercase strings, and changes the required interface.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Employs non-mutating array transformation (.map) rather than in-place index mutation.',
        'Eliminates dependencies on global state variables (processedCount).',
        'Supplies safe default parameters for empty/absent inputs.',
      ],
      evidenceMethod: 'Functional purity code selection and side-effect audit',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies mastery of pure function design and non-mutating transformation in JavaScript.',
  },

  recap: {
    summaryPoints: [
      'JavaScript allows calling functions with fewer or more arguments than parameters.',
      'Unsupplied arguments evaluate to undefined; use ES6 default parameters to provide safe fallbacks.',
      'Default parameters activate only for undefined or omitted arguments, NOT for null.',
      'Rest parameters (...args) collect arbitrary arguments into a genuine Array instance.',
      'Pure functions return predictable values based strictly on inputs without mutating outside state.',
      'Arrow functions with curly braces require an explicit return statement, or they return undefined.',
    ],
    deliberatePracticePrompt:
      'Write an arrow function `createGreeting(name = "Friend", punctuation = "!")` that returns "Hello, [name][punctuation]". Test it with ("Alex"), (undefined, "?"), and (null, "."). Note the exact outputs.',
    nextSuggestedOutcome: {
      id: 'CM-031-L03',
      title: 'Debug typical JavaScript errors and unintended coercion',
      status: 'Planned Outcome',
    },
  },
}
