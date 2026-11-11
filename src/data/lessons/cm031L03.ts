import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM031_L03: LessonDefinition = {
  metadata: {
    id: 'CM-031-L03',
    moduleId: 'CM-031',
    moduleTitle: 'JavaScript program control',
    competencyId: 'PROG-JS-02',
    competencyTitle: 'Implement conditions and loops in JavaScript',
    title: 'Debugging Type Coercion, Equality Traps, and Runtime Exceptions in JavaScript',
    family: 'JavaScript',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-031-L01',
        title: 'Control Flow in JavaScript: Conditionals, Loops, and Iteration Patterns',
        status: 'satisfied',
        detail: 'Truthy/falsy concepts and conditional branching.',
      },
      {
        id: 'CM-031-L02',
        title: 'Designing JavaScript Functions with Parameters, Default Values, and Pure Returns',
        status: 'satisfied',
        detail: 'Function definitions, returns, and undefined parameters.',
      },
    ],
    learningObjectives: [
      'Diagnose implicit type coercion traps involving the plus operator (+) and subtraction (-).',
      'Explain the abstract equality (==) coercion algorithm and enforce strict equality (===) as standard practice.',
      'Distinguish logical OR (||) fallback behavior from nullish coalescing (??) when working with 0 and empty strings.',
      'Trace and resolve the classic TypeError: Cannot read properties of undefined using optional chaining (?.).',
      'Distinguish ReferenceError from TypeError and identify the Temporal Dead Zone (TDZ).',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm031l03-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-031-L03',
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
        title: 'ECMA-262: Type Conversion and Testing Equality',
        url: 'https://tc39.es/ecma262/#sec-type-conversion',
        note: 'Official ECMAScript specification for ToPrimitive, ToNumber, and abstract equality comparisons.',
      },
      {
        title: 'MDN Web Docs: Equality comparisons and sameness',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Equality_comparisons_and_sameness',
        note: 'Detailed matrix comparing strict equality, loose equality, and Object.is.',
      },
    ],
  },

  epigraph: {
    quote: 'JavaScript is one of the only languages where "5" + 2 is "52", but "5" - 2 is 3. Understand the coercion rules, or spend your nights debugging ghosts.',
    citation: 'Kyle Simpson, You Don’t Know JS',
  },

  why: {
    context:
      'JavaScript was originally created in May 1995 with an emphasis on "forgiveness"—trying to avoid throwing errors whenever types mismatched. This design led to implicit type coercion rules where numbers silently turn into strings, booleans turn into numbers, and objects turn into strings. In modern web engineering, this permissiveness is a frequent source of calculation bugs and crashes.',
    importance:
      'Recognizing coercion traps and knowing how to interpret runtime exceptions like `TypeError: Cannot read properties of undefined` is an essential debugging survival skill for every web developer.',
    successCriteria: [
      'Predict the exact output and type of expressions combining numbers, strings, and booleans with + and -.',
      'Explain why `"" == 0` is true while `"" === 0` is false.',
      'Use optional chaining `?.` and nullish coalescing `??` to eliminate nested property access crashes.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'JavaScript primitive types (number, string, boolean, undefined, null).',
      'Basic if/else conditional checks.',
    ],
    reassurance:
      'Coercion seems erratic until you learn the two simple underlying algorithms: the Addition rule and the Abstract Equality rule. Once you know them, behavior becomes 100% predictable.',
  },

  sections: [
    {
      id: 'sec-coercion-rules',
      title: '1. The Addition Operator vs. Other Arithmetic',
      lead: 'In JavaScript, the + operator overloads string concatenation and numeric addition; other operators force numeric conversion.',
      paragraphs: [
        'When evaluating `a + b`, JavaScript checks if EITHER operand is a string. If even one operand is a string (or coerces to one via `ToPrimitive`), JavaScript treats `+` as concatenation and converts the other operand to a string: `"5" + 2` becomes `"52"`.',
        'However, mathematical operators like `-`, `*`, `/`, and `%` do NOT have string meanings. When evaluating `"5" - 2`, JavaScript coerces the string `"5"` into the number `5`, producing the numeric result `3`.',
        'If a string cannot be converted to a valid number (e.g. `"apple" - 2`), the conversion yields `NaN` (Not-a-Number). Any arithmetic performed with `NaN` continues to produce `NaN`.',
      ],
      keyTerms: [
        {
          term: 'Implicit Coercion',
          definition: 'The automatic or unexpected conversion of values from one data type to another by the runtime engine during an operation.',
        },
        {
          term: 'NaN (Not a Number)',
          definition: 'A special numeric value in IEEE 754 floating-point arithmetic representing an undefined or unrepresentable mathematical result.',
        },
      ],
      codeBlocks: [
        {
          language: 'javascript',
          code: `console.log("5" + 3);    // "53" (string concatenation)
console.log("5" - 3);    // 2    (coerced to number: 5 - 3)
console.log("5" * "2");  // 10   (both coerced to numbers: 5 * 2)
console.log(true + 1);   // 2    (true coerced to 1)
console.log(false + 1);  // 1    (false coerced to 0)
console.log("foo" - 1);  // NaN  ("foo" cannot coerce to a number)
console.log(typeof NaN); // "number" (NaN is technically of type number!)`,
          caption: 'Demonstration of + concatenation precedence vs arithmetic coercion.',
        },
      ],
    },
    {
      id: 'sec-equality-traps',
      title: '2. Loose Equality (==) vs. Strict Equality (===)',
      lead: 'Loose equality attempts complex type conversions before comparing; strict equality checks both type and value.',
      paragraphs: [
        'The abstract equality operator `==` follows a multi-step coercion algorithm specified in ECMA-262: if the types differ, it attempts to coerce strings to numbers, booleans to numbers, and objects to primitives before checking equality.',
        'This leads to notorious, counter-intuitive results: `"" == 0` is `true`, `false == 0` is `true`, `[] == 0` is `true`, and `[] == false` is `true`!',
        'However, `null` and `undefined` have a special rule: `null == undefined` is `true`, but neither equals any other value under `==`.',
        '**Industry Best Practice**: NEVER use `==`. ALWAYS use strict equality `===` (and strict inequality `!==`). Strict equality never coerces types: if the types differ, it returns `false` immediately.',
      ],
      codeBlocks: [
        {
          language: 'javascript',
          code: `// ❌ Loose equality traps:
console.log("" == 0);         // true  ("" coerces to 0)
console.log(false == "0");    // true  (both coerce to 0)
console.log([] == false);     // true  ([] -> "" -> 0; false -> 0)
console.log(null == undefined); // true

// ✅ Strict equality (reliable, no surprises):
console.log("" === 0);        // false (string !== number)
console.log(false === "0");   // false (boolean !== string)
console.log([] === false);    // false (object !== boolean)
console.log(null === undefined); // false (different primitive types)`,
          caption: 'Loose equality pitfalls compared with strict equality clarity.',
        },
      ],
    },
    {
      id: 'sec-nullish-coalescing',
      title: '3. Logical OR (||) vs. Nullish Coalescing (??)',
      lead: 'Logical OR falls back on any falsy value; nullish coalescing falls back ONLY on null or undefined.',
      paragraphs: [
        'The logical OR operator `a || b` evaluates `a`. If `a` is **truthy**, it returns `a`; otherwise, it returns `b`.',
        'In JavaScript, there are 8 falsy values: `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, and `NaN`.',
        'If you use `||` to supply default settings, valid inputs like `0` (e.g. 0 retries, 0 error count) or `""` (empty string) are considered falsy, triggering the default fallback incorrectly!',
        'Modern JavaScript introduced the **Nullish Coalescing Operator (`??`)**. It checks ONLY if the left-hand side is `null` or `undefined`. Values like `0`, `false`, and `""` are preserved as valid.',
      ],
      codeBlocks: [
        {
          language: 'javascript',
          code: `const userSettings = {
  maxRetries: 0,
  displayName: ""
};

// ❌ Buggy fallback using || (overwrites valid 0 and empty string):
const retriesOr = userSettings.maxRetries || 3;
console.log(retriesOr); // 3 (WRONG! User explicitly wanted 0 retries)

// ✅ Correct fallback using nullish coalescing ??:
const retriesNullish = userSettings.maxRetries ?? 3;
console.log(retriesNullish); // 0 (Preserved valid zero!)

const nameNullish = userSettings.displayName ?? "Anonymous";
console.log(nameNullish); // "" (Preserved valid empty string!)`,
          caption: 'Logical OR (||) trap versus Nullish Coalescing (??).',
        },
      ],
    },
    {
      id: 'sec-runtime-errors',
      title: '4. Common Exceptions: TypeError and Optional Chaining (?.)',
      lead: 'TypeError: Cannot read properties of undefined is the #1 error in frontend web development.',
      paragraphs: [
        'When you evaluate `user.address.street` and `user.address` is `undefined`, JavaScript halts with: `TypeError: Cannot read properties of undefined (reading \'street\')`.',
        'Historically, developers guarded this with verbose chains: `user && user.address && user.address.street`.',
        'Modern JavaScript provides **Optional Chaining (`?.`)**. Writing `user?.address?.street` checks each level. If any link in the chain is `null` or `undefined`, evaluation short-circuits and safely returns `undefined` instead of throwing a fatal TypeError.',
      ],
      codeBlocks: [
        {
          language: 'javascript',
          code: `const response = {
  data: {
    user: {
      id: 42,
      name: "Jordan"
      // Note: address is omitted
    }
  }
};

// ❌ Throws TypeError: Cannot read properties of undefined (reading 'street'):
// console.log(response.data.user.address.street);

// ✅ Safe property access with optional chaining and fallback:
const street = response?.data?.user?.address?.street ?? "No street provided";
console.log(street); // "No street provided" (Zero crashes!)`,
          caption: 'Preventing TypeErrors with optional chaining (?.) and nullish coalescing (??).',
        },
      ],
    },
  ],

  workedExample: {
      id: 'ex-cm031-l03-query-param-parser',
      title: 'Debugging Form Input Coercion in Financial Calculations',
      context: 'Processing invoice items from HTML form text inputs.',
      scenario: 'A billing script took form inputs itemPrice="25" and shipping="5". The computed total was "$255" instead of "$30"!',
      steps: [
        {
          stepNumber: 1,
          title: 'Inspect runtime types',
          action: 'Log typeof for form values',
          explanation: 'HTML input elements always return values as strings (DOMString), not numbers.',
          codeOrStructure: 'const itemPrice = "25";\nconst shipping = "5";\nconsole.log(typeof itemPrice); // "string"',
          expectedOutcome: 'Identified that inputs are string primitives',
        },
        {
          stepNumber: 2,
          title: 'Diagnose the + operator behavior',
          action: 'Examine string concatenation',
          explanation: 'itemPrice + shipping evaluates to "25" + "5" = "255".',
          codeOrStructure: 'const wrongTotal = itemPrice + shipping; // "255"',
          expectedOutcome: 'Root cause confirmed: string concatenation rather than numeric addition',
        },
        {
          stepNumber: 3,
          title: 'Apply explicit numeric conversion',
          action: 'Use Number() or parseFloat() before addition',
          explanation: 'Explicit conversion prevents runtime guesswork and handles invalid strings as NaN.',
          codeOrStructure: 'const priceNum = Number(itemPrice);\nconst shippingNum = Number(shipping);\nconst correctTotal = priceNum + shippingNum;\nassert correctTotal === 30',
          expectedOutcome: 'Accurate numeric addition verified (30)',
        },
      ],
      takeaway: 'Never perform arithmetic on raw input strings without explicit Number() conversion.',
    },

  misconceptions: [
    {
      id: 'misc-cm031-l03-nan-equality',
      misconception: 'You can check if a value is NaN by writing x === NaN.',
      reality: 'NaN is the only value in JavaScript that is NOT equal to itself! NaN === NaN is false. Always use Number.isNaN(x) or isNaN(x).',
      whyItMatters: 'Writing if (x === NaN) will never execute its body, masking calculation defects.',
    },
    {
      id: 'misc-cm031-l03-reference-vs-type-error',
      misconception: 'ReferenceError and TypeError mean the same thing.',
      reality: 'A ReferenceError occurs when you try to access a variable identifier that has not been declared in scope. A TypeError occurs when a variable exists, but you attempt an operation that is invalid for its type (like calling a number as a function or reading properties off null/undefined).',
      whyItMatters: 'Distinguishing between these two errors points you directly to either variable scoping issues or unexpected null data.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm031-l03',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Distinguishing || from ?? in Fallbacks',
    prompt:
      'Consider the following code snippet configuring an audio volume slider:\n\n```javascript\nfunction configureVolume(savedSettings) {\n  const volume = savedSettings.volume ?? 50;\n  const muted = savedSettings.isMuted ?? false;\n  return { volume, muted };\n}\n\nconst userPrefs = { volume: 0, isMuted: false };\nconst result = configureVolume(userPrefs);\n```\n\nWhat is the value of `result.volume` and what would have happened if `||` were used instead of `??`?',
    options: [
      {
        id: 'opt-a',
        text: '`result.volume` is `0`. If `||` had been used, `0` would be treated as falsy and overridden with `50`.',
        isCorrect: true,
        explanation:
          'Correct! The nullish coalescing operator `??` checks only for `null` and `undefined`. Since `savedSettings.volume` is `0`, it is preserved. If `||` were used, `0` is falsy, which would have incorrectly forced `volume` to 50.',
      },
      {
        id: 'opt-b',
        text: '`result.volume` is `50` because 0 is falsy under all JavaScript operators.',
        isCorrect: false,
        explanation: 'Incorrect: Nullish coalescing (??) specifically ignores general falsiness and checks only for null or undefined.',
      },
      {
        id: 'opt-c',
        text: '`result.volume` is `0`, and using `||` would have produced the identical result.',
        isCorrect: false,
        explanation: 'Incorrect: 0 is falsy; 0 || 50 evaluates to 50.',
      },
      {
        id: 'opt-d',
        text: 'TypeError: Cannot read properties of userPrefs',
        isCorrect: false,
        explanation: 'Incorrect: userPrefs is a valid object containing volume: 0 and isMuted: false.',
      },
    ],
    hint: 'Does ?? check for falsiness or only null/undefined? What happens when a user explicitly sets volume to zero?',
    evidenceNote: 'Checks precision in distinguishing nullish coalescing (??) from logical OR (||).',
    version: '1.0.0',
    answerKeyRevision: 'cm031l03-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm031-l03',
    title: 'Independent Practice: Debugging a Fragile User Profile Parser',
    scenario:
      'You are reviewing a colleague’s profile extraction function that frequently crashes in production with `TypeError: Cannot read properties of undefined` when third-party OAuth providers return incomplete data:\n```javascript\nfunction getProfileHeadline(authPayload) {\n  return authPayload.account.profile.headline.toUpperCase();\n}\n```',
    prompt:
      'Which refactored function safely returns the uppercase headline if present, falls back to "GENERAL MEMBER" if headline is missing or empty, and NEVER throws a TypeError on absent nested objects?',
    options: [
      {
        id: 'p-opt-a',
        text: '```javascript\nfunction getProfileHeadline(authPayload) {\n  const headline = authPayload?.account?.profile?.headline;\n  return (headline && headline.trim()) ? headline.toUpperCase() : "GENERAL MEMBER";\n}\n```',
        isCorrect: true,
        explanation:
          'Correct! Optional chaining `?.` prevents TypeErrors on missing account or profile objects. Then checking `headline && headline.trim()` ensures non-empty strings before uppercasing, cleanly returning "GENERAL MEMBER" otherwise.',
      },
      {
        id: 'p-opt-b',
        text: '```javascript\nfunction getProfileHeadline(authPayload) {\n  return authPayload.account.profile.headline ?? "GENERAL MEMBER";\n}\n```',
        isCorrect: false,
        explanation: 'Incorrect: Without optional chaining, if authPayload.account is missing, it crashes before ?? can even evaluate.',
      },
      {
        id: 'p-opt-c',
        text: '```javascript\nfunction getProfileHeadline(authPayload) {\n  try {\n    return authPayload.account.profile.headline.toUpperCase();\n  } catch {\n    return false;\n  }\n}\n```',
        isCorrect: false,
        explanation: 'Incorrect: Using try/catch to swallow errors returns a boolean false instead of the required "GENERAL MEMBER" string.',
      },
      {
        id: 'p-opt-d',
        text: '```javascript\nfunction getProfileHeadline(authPayload) {\n  return authPayload?.account?.profile?.headline.toUpperCase() ?? "GENERAL MEMBER";\n}\n```',
        isCorrect: false,
        explanation: 'Incorrect: If headline is undefined, headline.toUpperCase() crashes with TypeError before ?? can catch it; the optional chain must be on .toUpperCase() as well (headline?.toUpperCase()).',
      },
    ],
    rubric: {
      observableCriteria: [
        'Applies optional chaining (?.) across all nested object boundaries.',
        'Guards method invocation (.toUpperCase) against undefined properties.',
        'Provides reliable fallback string without exception masking.',
      ],
      evidenceMethod: 'Crash-proof defensive code selection and execution boundary analysis',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies mastery of optional chaining and defensive property access.',
  },

  recap: {
    summaryPoints: [
      'The + operator prioritizes string concatenation if either operand is a string; other arithmetic operators force numeric conversion.',
      'Always use strict equality === and !== to avoid the bizarre coercion traps of loose equality ==.',
      'There are 8 falsy values in JavaScript: false, 0, -0, 0n, "", null, undefined, NaN.',
      'Use nullish coalescing (??) instead of logical OR (||) when 0 or "" are valid values.',
      'Use optional chaining (?.) to prevent fatal "TypeError: Cannot read properties of undefined" on nested data.',
      'NaN is never equal to itself (NaN === NaN is false); check with Number.isNaN().',
    ],
    deliberatePracticePrompt:
      'In a browser console, evaluate `[] + []`, `[] + {}`, and `{} + []`. Note the surprising outputs. Then write a defensive function that parses a form string to a safe integer, returning 0 if NaN.',
    nextSuggestedOutcome: {
      id: 'CM-032-L01',
      title: 'Transform arrays without accidental mutation',
      status: 'Planned Outcome',
    },
  },
}
