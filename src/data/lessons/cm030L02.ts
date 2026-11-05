import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM030_L02: LessonDefinition = {
  metadata: {
    id: 'CM-030-L02',
    moduleId: 'CM-030',
    moduleTitle: 'JavaScript first principles',
    competencyId: 'PROG-JS-01',
    competencyTitle: 'Compare declarations, values and type conversions',
    title: 'JavaScript Declarations, Primitive Types, and Explicit Conversions',
    family: 'JavaScript',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-030-L01',
        title: 'Understand web platform fundamentals, DOM, and scripts',
        status: 'satisfied',
        detail: 'Executing JavaScript scripts in the browser environment.',
      },
      {
        id: 'CM-017-L01',
        title: 'Distinguish values, variables, expressions and state',
        status: 'satisfied',
        detail: 'General programming semantics of variables and values.',
      },
    ],
    learningObjectives: [
      'Compare variable declarations (`const`, `let`, `var`), identifying block scoping, temporal dead zones, and mutability differences.',
      'Enumerate the seven primitive types in JavaScript alongside reference objects, identifying the historical `typeof null === "object"` quirk.',
      'Perform explicit type conversions using `String()`, `Number()`, and `Boolean()` constructors.',
      'Diagnose `NaN` (Not-a-Number) generation and verify invalid numeric states safely using `Number.isNaN()`.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm030l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-030-L02',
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
        title: 'ECMA-262: ECMAScript Language Specification (Section 6: ECMAScript Data Types and Values)',
        url: 'https://tc39.es/ecma262/',
        note: 'Official standard defining primitive values, object references, and type conversion algorithms.',
      },
      {
        title: 'MDN Web Docs: JavaScript Data Types and Data Structures',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Data_structures',
        note: 'Authoritative documentation on primitive types, typeof operator, and type coercion.',
      },
    ],
  },

  epigraph: {
    quote: 'In JavaScript, familiarity with types is not optional; it is survival. When an engine treats "5" - 3 as 2, but "5" + 3 as "53", you must either master explicit conversion or surrender to chaos.',
    citation: 'Douglas Crockford, JavaScript: The Good Parts',
  },

  why: {
    context:
      'JavaScript powers every interactive website on Earth, yet it is famous for its permissive dynamic type system. When values arrive from HTML form inputs or JSON APIs, they are strings. A developer who writes `total = price + tax` when `tax` is `"10"` ends up charging `$5010` instead of `$60`.',
    importance:
      'Understanding variable scoping (`const` vs `let`) and explicit type casting eliminates the vast majority of silent bugs in frontend applications.',
    successCriteria: [
      'Choose between `const` and `let` correctly (defaulting to `const`).',
      'Explain what `typeof` returns for numbers, strings, booleans, undefined, objects, and null.',
      'Convert values explicitly using `Number()`, `parseInt()`, and `String()` without triggering unexpected `NaN`.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic HTML and running script tags from CM-030-L01.',
      'Variables as named memory references from CM-017-L01.',
    ],
    reassurance:
      'Modern JavaScript (ES6+) provides clean, reliable tools (`const`, `let`, strict equality) that avoid legacy quirks.',
  },

  sections: [
    {
      id: 'sec-declarations',
      title: 'Declarations: const, let, and the Legacy var',
      lead:
        'Modern JavaScript uses `const` by default, `let` for reassignment, and abandons `var`.',
      paragraphs: [
        'Before ES2015 (ES6), JavaScript had only one declaration keyword: `var`. Variables declared with `var` are function-scoped, can be re-declared without warning, and are hoisted to the top of their enclosing function. This led to notorious bugs in loops and closures.',
        'Modern JavaScript introduces **block-scoped** declarations enclosed by curly braces `{ ... }`:\n- **`const`**: Creates an immutable binding. The variable cannot be reassigned. Attempting `const x = 5; x = 6;` throws an immediate `TypeError: Assignment to constant variable`. Note that if a `const` holds an object or array, the internal properties of that object can still be mutated, but the binding itself cannot point to a new value.\n- **`let`**: Creates a mutable binding that can be reassigned freely. Useful for loop counters and accumulators.',
      ],
      codeBlocks: [
        {
          language: 'javascript',
          caption: 'Scoping differences between let/const and var',
          code: `function testScope() {
  if (true) {
    var legacy = "I leak outside the if-block";
    let modern = "I am trapped inside this block";
    const pi = 3.14159;
  }
  console.log(legacy); // "I leak outside the if-block"
  // console.log(modern); // ReferenceError: modern is not defined
}`,
        },
      ],
      callout: {
        type: 'tip',
        title: 'Golden Rule of Declaration',
        content:
          'Declare every variable with `const` by default. Only change it to `let` when you know the identifier will be reassigned (such as in a `for` loop). Never use `var` in modern codebases.',
      },
    },
    {
      id: 'sec-primitive-types',
      title: 'The Seven Primitive Types in JavaScript',
      lead:
        'In JavaScript, a primitive is data that is not an object and has no methods of its own.',
      paragraphs: [
        'JavaScript has exactly seven primitive types:\n1. **`string`**: Textual data (`"hello"`, `"world"`).\n2. **`number`**: Double-precision 64-bit IEEE 754 floating-point values (`42`, `3.14`, `-0.5`, `NaN`, `Infinity`).\n3. **`boolean`**: Logical values (`true`, `false`).\n4. **`undefined`**: A variable that has been declared but not assigned a value.\n5. **`null`**: An intentional representation of the absence of any object value.\n6. **`bigint`**: Arbitrary-precision integers (`9007199254740995n`).\n7. **`symbol`**: Unique, immutable identifiers used as object keys.',
        'All other entities (arrays, functions, dates, plain objects) are **Reference Types** inheriting from `Object`.',
      ],
      tables: [
        {
          id: 'tbl-typeof-behavior',
          caption: 'The typeof Operator and its Results',
          headers: ['Expression', 'Result of typeof', 'Notes / Historical Quirk'],
          rows: [
            ['typeof 42', '"number"', 'All numbers (integers and floats) share one type'],
            ['typeof NaN', '"number"', 'NaN stands for Not-a-Number, but its type is number'],
            ['typeof "hello"', '"string"', 'Standard textual primitive'],
            ['typeof true', '"boolean"', 'Boolean primitive'],
            ['typeof undefined', '"undefined"', 'Default unassigned state'],
            ['typeof null', '"object"', 'HISTORICAL BUG from 1995! null is a primitive, not an object'],
            ['typeof [1, 2, 3]', '"object"', 'Arrays are specialized objects in JavaScript'],
            ['typeof function(){}', '"function"', 'Functions are objects, but typeof reports "function"'],
          ],
        },
      ],
    },
    {
      id: 'sec-explicit-conversions',
      title: 'Explicit Type Conversion: String, Number, Boolean',
      lead:
        'Never rely on automatic type coercion. Convert types explicitly to ensure predictability.',
      paragraphs: [
        '1. **Converting to Number**: Call `Number(val)`. `Number("42")` becomes `42`. `Number(" 42 ")` becomes `42`. However, if the string contains non-numeric characters (like `"42px"`), `Number()` returns `NaN`. To parse numbers with trailing text, use `parseInt("42px", 10)` (always provide base 10!).',
        '2. **Converting to String**: Call `String(val)` or use template literals `` `${val}` ``. `String(42)` becomes `"42"`. `String(null)` becomes `"null"`.',
        '3. **Converting to Boolean**: Call `Boolean(val)`. JavaScript defines exactly eight **falsy** values that evaluate to `false`: `false`, `0`, `-0`, `0n`, `""` (empty string), `null`, `undefined`, and `NaN`. Every other value (including non-empty strings `"0"`, `"false"`, and empty arrays `[]`) is **truthy**.',
      ],
    },
    {
      id: 'sec-nan-diagnostics',
      title: 'Diagnosing NaN: The Self-Inequality Mystery',
      lead:
        'NaN is the only value in JavaScript that is not equal to itself.',
      paragraphs: [
        'When an invalid mathematical operation occurs (e.g., `Number("hello")` or `0 / 0`), JavaScript produces `NaN`.',
        'Crucial IEEE 754 invariant: `NaN === NaN` evaluates to `false`! You can never check if a variable is NaN using `x === NaN`.',
        'To test for NaN safely, use the standard library function **`Number.isNaN(x)`**. Avoid the older global `isNaN(x)` because the global version attempts to coerce its argument first (`isNaN("hello")` is true), whereas `Number.isNaN(x)` strictly tests if the current value is numeric NaN without coercion.',
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm030-l02',
    title: 'Sanitizing Shopping Cart Inputs and Preventing NaN Billing Traps',
    context:
      'A web checkout form accepts item price (`"49.99"`), discount code string (`"0.10"`), and shipping fee (`"FREE"` or `"5.00"`). The raw inputs arrive as strings from HTML input elements.',
    scenario:
      'Calculate the final price safely, handling non-numeric shipping inputs without producing NaN.',
    steps: [
      {
        stepNumber: 1,
        title: 'Inspect the raw incoming strings',
        action: 'Log incoming data types and values.',
        explanation: 'All form values arrive as strings: `rawPrice = "49.99"`, `rawShipping = "FREE"`.',
        codeOrStructure: `const rawPrice = "49.99";\nconst rawShipping = "FREE";`,
        expectedOutcome: 'typeof rawPrice and typeof rawShipping are "string".',
      },
      {
        stepNumber: 2,
        title: 'Explicitly convert price to number',
        action: 'Use Number() and verify with Number.isNaN().',
        explanation:
          'Convert: `const price = Number(rawPrice)`. Verify `!Number.isNaN(price)`.',
        codeOrStructure: `const price = Number(rawPrice); // 49.99`,
        expectedOutcome: 'price is 49.99 (number).',
      },
      {
        stepNumber: 3,
        title: 'Safely parse shipping with a fallback default',
        action: 'Convert shipping and handle non-numeric cases gracefully.',
        explanation:
          'If `rawShipping` is `"FREE"`, `Number(rawShipping)` produces `NaN`. We check `Number.isNaN()` and fallback to `0.00`.',
        codeOrStructure: `let shipping = Number(rawShipping);\nif (Number.isNaN(shipping)) {\n  shipping = 0.00;\n}`,
        expectedOutcome: 'shipping is cleanly set to 0.00 instead of contaminating the cart with NaN.',
      },
      {
        stepNumber: 4,
        title: 'Calculate final total',
        action: 'Add numeric values together.',
        explanation: '`const total = price + shipping = 49.99 + 0.00 = 49.99`.',
        codeOrStructure: `const total = price + shipping;\nconsole.log("Total: $" + total.toFixed(2));`,
        expectedOutcome: 'Prints "Total: $49.99" reliably.',
      },
    ],
    takeaway:
      'Always parse inputs explicitly with Number() and guard with Number.isNaN(). Unchecked NaN values propagate silently through every arithmetic calculation, turning entire shopping carts into NaN.',
  },

  misconceptions: [
    {
      id: 'misc-cm030-l02-1',
      misconception: 'typeof null returning "object" means null is an object.',
      reality:
        'null is a primitive value. In the original 1995 implementation of JavaScript, values were stored with a type tag in the lower bits. Objects had a type tag of 0, and null was represented as the NULL pointer (0x00), causing typeof to return "object". It is a permanent language bug preserved for backwards compatibility.',
      whyItMatters:
        'Writing `if (typeof x === "object")` inadvertently matches null! Always check `if (x !== null && typeof x === "object")`.',
    },
    {
      id: 'misc-cm030-l02-2',
      misconception: 'Declaring an array or object with const makes its contents immutable.',
      reality:
        'const freezes the variable binding, not the underlying object data. You can still push items into a const array (`items.push(10)`) or change object properties. To freeze an object, you must call Object.freeze().',
      whyItMatters:
        'Confusing binding immutability with data immutability leads to unintended data mutations.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm030-l02',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: JavaScript Scoping and Conversions',
    prompt:
      'What is the output of executing the following JavaScript code snippet?\n\n```javascript\nconst a = Number("20px");\nconst b = parseInt("20px", 10);\nconsole.log(a === a, b, Number.isNaN(a));\n```',
    options: [
      {
        id: 'opt-a',
        text: '`false 20 true`',
        isCorrect: true,
        explanation:
          'Correct! Number("20px") fails because of the trailing "px", returning NaN. Because NaN is not equal to itself, a === a is false. parseInt("20px", 10) parses leading digits, returning 20. Number.isNaN(a) is true.',
      },
      {
        id: 'opt-b',
        text: '`true 20 false`',
        isCorrect: false,
        explanation:
          'Incorrect. a is NaN, and NaN === NaN is false.',
      },
      {
        id: 'opt-c',
        text: '`20 20 false`',
        isCorrect: false,
        explanation:
          'Incorrect. Number("20px") does not strip trailing non-digit characters; it evaluates to NaN.',
      },
      {
        id: 'opt-d',
        text: '`false NaN true`',
        isCorrect: false,
        explanation:
          'Incorrect. parseInt("20px", 10) parses the leading "20" successfully, so b is 20, not NaN.',
      },
    ],
    hint: 'How does Number() differ from parseInt() when encountering trailing characters like "px"? What does a === a evaluate to when a is NaN?',
    evidenceNote:
      'Verifies the learner understands the difference between Number() and parseInt() and recognizes NaN self-inequality.',
    version: '1.0.0',
    answerKeyRevision: 'cm030-l02-chk-v1',
  },

  independentPractice: {
    id: 'prac-cm030-l02',
    title: 'Independent Practice: Implementing Safe Number Extraction from Form Inputs',
    scenario:
      'You are building a client-side calculator for a fitness application. Users type their weight into an input field. Some users type `"70"`, some type `"70.5 kg"`, some type `"154 lbs"`, and some leave it blank (`""`).',
    prompt:
      'Which function safely extracts the leading numeric float value, returning a default of `0.0` if no valid number can be parsed?',
    options: [
      {
        id: 'opt-prac-a',
        text: 'function getWeight(input) {\n  const parsed = parseFloat(String(input).trim());\n  return Number.isNaN(parsed) ? 0.0 : parsed;\n}',
        isCorrect: true,
        explanation:
          'Correct! parseFloat() extracts leading numeric floating-point values (parsing "70.5 kg" into 70.5). If the string has no leading digits (or is empty), it returns NaN, which Number.isNaN() intercepts to return the default 0.0.',
      },
      {
        id: 'opt-prac-b',
        text: 'function getWeight(input) {\n  return Number(input) || 0.0;\n}',
        isCorrect: false,
        explanation:
          'Incorrect. Number("70.5 kg") returns NaN because of the trailing letters. While || 0.0 catches NaN, it fails to parse "70.5 kg" into 70.5.',
      },
      {
        id: 'opt-prac-c',
        text: 'function getWeight(input) {\n  if (typeof input === "number") return input;\n  return parseInt(input, 10);\n}',
        isCorrect: false,
        explanation:
          'Incorrect. parseInt() truncates decimal weights (70.5 becomes 70) and returns NaN for empty inputs without a fallback default.',
      },
      {
        id: 'opt-prac-d',
        text: 'function getWeight(input) {\n  return input === NaN ? 0.0 : Number(input);\n}',
        isCorrect: false,
        explanation:
          'Incorrect. input === NaN is always false because NaN !== NaN. This will return NaN.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Selects parseFloat to accommodate both integer and decimal weights with trailing units.',
        'Uses Number.isNaN() to detect invalid parsing results.',
        'Returns 0.0 as a safe fallback default.',
        'Avoids comparing directly against NaN using equality operators.',
      ],
      evidenceMethod: 'javascript_type_conversion_audit',
      targetDepth: 'Applied parsing of messy user input with IEEE 754 NaN handling',
    },
    evidenceNote:
      'Assesses independent implementation of robust numeric parsing in dynamic JavaScript environments.',
    version: '1.0.0',
    rubricRevision: 'cm030-l02-prac-v1',
  },

  recap: {
    summaryPoints: [
      'Use const by default for immutable bindings; use let only when reassignment is required. Avoid legacy var.',
      'JavaScript has 7 primitive types. Remember the historic quirk: typeof null evaluates to "object".',
      'Explicit conversion with Number(), String(), and Boolean() prevents accidental type coercion bugs.',
      'NaN is produced by invalid numeric operations. Always check for it using Number.isNaN(x), never x === NaN.',
    ],
    deliberatePracticePrompt:
      'Open the browser developer console (F12). Test typeof for 42, "hello", true, undefined, null, and NaN. Type NaN === NaN and observe the result. Then test Number.isNaN(NaN).',
    nextSuggestedOutcome: {
      id: 'CM-030-L03',
      title: 'Explain equality behavior with representative cases',
      status: 'published',
    },
  },
}
