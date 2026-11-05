import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM030_L03: LessonDefinition = {
  metadata: {
    id: 'CM-030-L03',
    moduleId: 'CM-030',
    moduleTitle: 'JavaScript first principles',
    competencyId: 'PROG-JS-01',
    competencyTitle: 'Explain equality behavior with representative cases',
    title: 'Strict versus Loose Equality and Coercion Algorithms in JavaScript',
    family: 'JavaScript',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-030-L02',
        title: 'Compare declarations, values and type conversions',
        status: 'satisfied',
        detail: 'Understanding primitive types and explicit type conversions.',
      },
      {
        id: 'CM-017-L01',
        title: 'Distinguish values, variables, expressions and state',
        status: 'satisfied',
        detail: 'Evaluating boolean expressions and conditional branches.',
      },
    ],
    learningObjectives: [
      'Contrast strict equality (`===`) with loose equality (`==`), explaining why strict equality checks both type and value without coercion.',
      'Deconstruct the ECMA-262 Abstract Equality Comparison Algorithm to explain counter-intuitive edge cases (`"" == 0`, `false == "0"`, `[] == false`).',
      'Analyze reference equality for objects and arrays, recognizing why two distinct objects with identical contents never compare equal (`{} !== {}`).',
      'Audit production JavaScript code to eliminate loose equality bugs and apply the standard lint rule `eqeqeq`.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm030l03-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-030-L03',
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
        title: 'ECMA-262: 7.2.14 Abstract Equality Comparison',
        url: 'https://tc39.es/ecma262/#sec-abstract-equality-comparison',
        note: 'Official specification of the steps executed when the == operator evaluates operands.',
      },
      {
        title: 'ECMA-262: 7.2.15 Strict Equality Comparison',
        url: 'https://tc39.es/ecma262/#sec-strict-equality-comparison',
        note: 'Official specification of the strict === comparison algorithm.',
      },
    ],
  },

  epigraph: {
    quote: 'If two operands are of different types, the == operator attempts coercion through a labyrinth of legacy conversions. If you use ===, the engine asks a simple question: Are they the same type, and do they hold the same value? Choose simplicity.',
    citation: 'ECMAScript Architectural Principles',
  },

  why: {
    context:
      'JavaScript\'s loose equality operator (`==`) is responsible for more humorous conference talks and severe production outages than almost any other language feature. When an API returns `status = 0`, writing `if (status == "")` evaluates to `true`. When checking an empty array, `if ([] == false)` evaluates to `true`, yet inside an if condition, `if ([])` evaluates to `true` as well!',
    importance:
      'Understanding the exact mechanics of equality prevents security vulnerabilities (such as authentication bypasses), data corruption, and failing interview coding challenges.',
    successCriteria: [
      'Predict the exact outcome of classic coercion cases (`0 == false`, `null == undefined`, `"" == 0`).',
      'Explain why `[1, 2] === [1, 2]` is always false.',
      'Identify the single idiom where loose equality is accepted in professional code (`x == null`).',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Primitive data types from CM-030-L02.',
      'Boolean truth values from CM-006.',
    ],
    reassurance:
      'You do not need to memorize every bizarre edge case of `==`. The engineering solution is simple: always use `===`. But understanding *why* builds deep respect for language mechanics.',
  },

  sections: [
    {
      id: 'sec-strict-vs-loose',
      title: 'Strict (===) vs Loose (==) Equality',
      lead:
        'The difference between strict and loose equality is whether type conversion is permitted.',
      paragraphs: [
        '**Strict Equality (`===`)**: Does NOT perform type coercion. If the operands have different types, it immediately evaluates to `false`. If they have the same type, it compares values directly. For primitives, values must match exactly. For objects (including arrays and functions), they must point to the identical memory reference.',
        '**Loose Equality (`==`)**: If operands have the same type, it behaves identically to `===`. But if operands have different types, the JavaScript engine executes the **Abstract Equality Comparison Algorithm**, automatically coercing one or both operands to a common type (usually converting booleans and strings into numbers) before comparing.',
      ],
      codeBlocks: [
        {
          language: 'javascript',
          caption: 'Strict vs Loose comparisons',
          code: `console.log(5 === "5");  // false (number vs string)
console.log(5 == "5");   // true  (string "5" is coerced to number 5)

console.log(true === 1); // false (boolean vs number)
console.log(true == 1);  // true  (boolean true is coerced to number 1)`,
          expectedOutput: "false\ntrue\nfalse\ntrue",
        },
      ],
    },
    {
      id: 'sec-coercion-rules',
      title: 'The Abstract Equality Algorithm & The Trap Cases',
      lead:
        'When evaluating `A == B`, JavaScript applies these specific precedence rules.',
      paragraphs: [
        '1. **Numbers and Strings**: If one is a number and the other is a string, the string is coerced to a number via `ToNumber(string)`.\n   `"42" == 42` becomes `42 == 42` -> `true`.\n   `"" == 0` becomes `0 == 0` -> `true` (an empty string converts to 0!).',
        '2. **Booleans**: If either operand is a boolean, it is converted to a number first (`true -> 1`, `false -> 0`).\n   `false == "0"`: `false` becomes `0`. Now we have `0 == "0"`. The string `"0"` becomes `0`. `0 == 0` -> `true`!\n   `false == ""` becomes `0 == 0` -> `true`!',
        '3. **The Non-Transitive Shock**: In mathematics, if $A = B$ and $B = C$, then $A = C$. In JavaScript loose equality, this does NOT hold:\n   `"" == 0` is `true`.\n   `0 == "0"` is `true`.\n   Yet `"" == "0"` is `false`! Because both are strings, no coercion occurs, and two different strings are compared.',
      ],
      tables: [
        {
          id: 'tbl-classic-coercions',
          caption: 'Classic JavaScript Loose Equality Trap Matrix',
          headers: ['Expression', 'Loose (==)', 'Strict (===)', 'Reason for Loose Result'],
          rows: [
            ['"5" == 5', 'true', 'false', 'String "5" coerces to Number 5'],
            ['0 == false', 'true', 'false', 'false coerces to Number 0'],
            ['"" == 0', 'true', 'false', 'Empty string "" coerces to Number 0'],
            ['"" == false', 'true', 'false', 'Both coerce to Number 0'],
            ['null == undefined', 'true', 'false', 'Special rule: null and undefined loosely equal each other'],
            ['null == 0', 'false', 'false', 'null only equals null or undefined; does not coerce to 0 in =='],
            ['[] == 0', 'true', 'false', '[].toString() is "", which coerces to Number 0'],
            ['[1] == 1', 'true', 'false', '[1].toString() is "1", which coerces to Number 1'],
            ['{} == {}', 'false', 'false', 'Different object instances in memory'],
          ],
        },
      ],
    },
    {
      id: 'sec-null-undefined',
      title: 'The Special null and undefined Rule',
      lead:
        'Under loose equality, null and undefined are loosely equal to each other and to nothing else.',
      paragraphs: [
        '`null == undefined` is `true` by explicit design in the specification. Neither value is converted to a number during loose comparison with each other.',
        'Neither `null` nor `undefined` loosely equals any other value:\n- `null == 0` is `false`.\n- `null == false` is `false`.\n- `null == ""` is `false`.\n- `undefined == 0` is `false`.',
        '**The One Permitted Idiom**: Because `val == null` matches BOTH `null` and `undefined`, experienced engineers occasionally write `if (val == null)` when they want to check if a variable has no value. However, modern JavaScript often prefers the nullish coalescing operator `??` or explicit `val === null || val === undefined`.',
      ],
    },
    {
      id: 'sec-reference-equality',
      title: 'Reference Equality for Objects and Arrays',
      lead:
        'Two objects are equal only if they occupy the identical memory address.',
      paragraphs: [
        'In JavaScript, objects, arrays, and functions are reference types. When you create two arrays with identical elements (`const a = [1, 2]; const b = [1, 2];`), each array is allocated at a distinct memory address.',
        '`a === b` evaluates to `false`, and `a == b` ALSO evaluates to `false`! Because both operands are objects, loose equality does NOT convert them to strings; it directly tests reference identity.',
        'To compare the contents of two arrays or objects, you must perform deep structural equality by inspecting their keys and elements individually.',
      ],
      codeBlocks: [
        {
          language: 'javascript',
          caption: 'Reference vs Value Equality',
          code: `const obj1 = { id: 10 };
const obj2 = { id: 10 };
const obj3 = obj1; // Copies reference

console.log(obj1 === obj2); // false (two distinct objects)
console.log(obj1 === obj3); // true (points to the identical memory cell)

obj3.id = 99;
console.log(obj1.id);        // 99 (mutating via obj3 mutated obj1)`,
          expectedOutput: "false\ntrue\n99",
        },
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm030-l03',
    title: 'Debugging an Authentication Bypass Caused by Loose Equality',
    context:
      'A legacy access control function verifies user permission levels. An administrator role has level `0`, guest has `1`, and banned users have `false`.',
    scenario:
      'Analyze why the legacy code allowed banned users into the admin dashboard, and refactor it to strict equality.',
    steps: [
      {
        stepNumber: 1,
        title: 'Inspect the defective legacy code',
        action: 'Review the condition checking for administrator privileges.',
        explanation: 'The legacy code checked:\n```javascript\nfunction isAdmin(userLevel) {\n  return userLevel == 0;\n}\n```',
        expectedOutcome: 'Loose equality == is used against 0.',
      },
      {
        stepNumber: 2,
        title: 'Trace execution with a banned user',
        action: 'Pass userLevel = false into isAdmin.',
        explanation:
          'When `userLevel = false`, the expression evaluates `false == 0`. By the Abstract Equality Algorithm, `false` coerces to the number `0`. `0 == 0` evaluates to `true`! The banned user is granted admin privileges!',
        codeOrStructure: 'isAdmin(false) => false == 0 => 0 == 0 => true (SECURITY BUG)',
        expectedOutcome: 'Banned user bypasses security check.',
      },
      {
        stepNumber: 3,
        title: 'Trace execution with an unassigned user',
        action: 'Pass userLevel = "" into isAdmin.',
        explanation:
          'When `userLevel = ""`, `"" == 0` evaluates `0 == 0` -> `true`! A user with an empty role also becomes an administrator.',
        expectedOutcome: 'Empty string bypasses security check.',
      },
      {
        stepNumber: 4,
        title: 'Refactor using strict equality',
        action: 'Replace == with === and enforce type safety.',
        explanation:
          '```javascript\nfunction isAdmin(userLevel) {\n  return typeof userLevel === "number" && userLevel === 0;\n}\n```\nNow `false === 0` is false, and `"" === 0` is false. Only the literal number `0` evaluates to true.',
        expectedOutcome: 'Security hole closed permanently.',
      },
    ],
    takeaway:
      'Loose equality is not merely an inconvenience; it creates genuine security vulnerabilities. Enforcing strict equality === is a mandatory security baseline.',
  },

  misconceptions: [
    {
      id: 'misc-cm030-l03-1',
      misconception: 'If [ ] == false is true, then [ ] will evaluate as false in an if-statement.',
      reality:
        'In an if statement (`if ([])`), JavaScript converts the array directly to a boolean via Boolean([]), which is truthy (true)! But in `[] == false`, loose equality coerces both sides to numbers: [].toString() becomes "", which coerces to 0, and false coerces to 0, giving 0 == 0 (true).',
      whyItMatters:
        'Confusing boolean truthiness with loose equality creates severe conditional logic defects.',
    },
    {
      id: 'misc-cm030-l03-2',
      misconception: '=== is slower than == because it has three characters.',
      reality:
        '=== is actually FASTER than == in JavaScript engines because === never triggers type conversion algorithms. It directly compares type tags and values.',
      whyItMatters:
        'Using === provides both algorithmic performance and semantic correctness.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm030-l03',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Evaluating Equality Edge Cases',
    prompt:
      'What are the results of evaluating the following three JavaScript expressions?\n\n1. `null == undefined`\n2. `null === undefined`\n3. `"" == 0`',
    options: [
      {
        id: 'opt-a',
        text: '`true`, `false`, `true`',
        isCorrect: true,
        explanation:
          'Correct! (1) null loosely equals undefined per explicit spec rule -> true. (2) null and undefined have different primitive types -> false. (3) "" coerces to Number 0, so 0 == 0 -> true.',
      },
      {
        id: 'opt-b',
        text: '`false`, `false`, `false`',
        isCorrect: false,
        explanation:
          'Incorrect. null == undefined is explicitly true, and "" == 0 coerces to 0 == 0 (true).',
      },
      {
        id: 'opt-c',
        text: '`true`, `true`, `false`',
        isCorrect: false,
        explanation:
          'Incorrect. null and undefined are not strictly equal (different types).',
      },
      {
        id: 'opt-d',
        text: '`true`, `false`, `false`',
        isCorrect: false,
        explanation:
          'Incorrect. Under loose equality, "" coerces to 0, making "" == 0 true.',
      },
    ],
    hint: 'Remember that null and undefined loosely equal each other, but have different types. What does an empty string convert to when converted to a number?',
    evidenceNote:
      'Verifies the learner accurately evaluates strict vs loose equality across null, undefined, and coerced strings.',
    version: '1.0.0',
    answerKeyRevision: 'cm030-l03-chk-v1',
  },

  independentPractice: {
    id: 'prac-cm030-l03',
    title: 'Independent Practice: Auditing Pull Request Equality Assertions',
    scenario:
      'A junior developer submits a pull request with an order validation helper: `function isEligible(discountCode, cartTotal) { return cartTotal == "0" || discountCode == false; }`.',
    prompt:
      'Which set of inputs exposes a catastrophic defect in this function caused by loose equality coercion?',
    options: [
      {
        id: 'opt-prac-a',
        text: '`cartTotal = 0` and `discountCode = ""` (an empty string)',
        isCorrect: true,
        explanation:
          'Correct! If the cart total is 0, cartTotal == "0" evaluates 0 == 0 -> true. Even worse, if discountCode is an empty string (""), discountCode == false evaluates "" == false -> 0 == 0 -> true! A user who enters no discount code at all is marked eligible for discounts.',
      },
      {
        id: 'opt-prac-b',
        text: '`cartTotal = 100` and `discountCode = "SUMMER20"`',
        isCorrect: false,
        explanation:
          'Incorrect. 100 == "0" is false, and "SUMMER20" == false is false. This input does not trigger the bug.',
      },
      {
        id: 'opt-prac-c',
        text: '`cartTotal = 50` and `discountCode = true`',
        isCorrect: false,
        explanation:
          'Incorrect. 50 == "0" is false, and true == false is false.',
      },
      {
        id: 'opt-prac-d',
        text: '`cartTotal = -10` and `discountCode = "DISCOUNT"`',
        isCorrect: false,
        explanation:
          'Incorrect. -10 == "0" is false, and "DISCOUNT" == false is false.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Recognizes that "" == false evaluates to true due to dual coercion to number 0.',
        'Identifies that empty discount codes trigger the promotional eligibility branch erroneously.',
        'Recommends refactoring with strict equality === and explicit type verification.',
      ],
      evidenceMethod: 'security_audit_triage',
      targetDepth: 'Applied diagnosis of security and business-logic flaws caused by loose equality',
    },
    evidenceNote:
      'Assesses independent diagnosis of loose equality edge cases in business-critical software.',
    version: '1.0.0',
    rubricRevision: 'cm030-l03-prac-v1',
  },

  recap: {
    summaryPoints: [
      'Always use strict equality (=== and !==) in JavaScript. It compares both type and value without coercion.',
      'Loose equality (==) uses complex coercion rules that lead to non-transitive traps like "" == 0 and false == "0".',
      'null and undefined loosely equal each other and nothing else. null == 0 is false.',
      'Objects and arrays compare by memory reference, never by structural contents. {} === {} is always false.',
    ],
    deliberatePracticePrompt:
      'Configure the ESLint rule "eqeqeq": "error" in your JavaScript projects. Run a linter over an existing codebase and observe how many potential coercion bugs are highlighted.',
    nextSuggestedOutcome: {
      id: 'CM-034-L02',
      title: 'Create a local commit and inspect history',
      status: 'published',
    },
  },
}
