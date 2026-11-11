import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM032_L02: LessonDefinition = {
  metadata: {
    id: 'CM-032-L02',
    moduleId: 'CM-032',
    moduleTitle: 'Arrays, objects and modules',
    competencyId: 'PROG-JS-03',
    competencyTitle: 'Structure complex data using JavaScript arrays, objects, and immutable patterns',
    title: 'Modeling Structured Data with JavaScript Objects and Nested Properties',
    family: 'JavaScript',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-032-L01',
        title: 'Transforming Arrays Immutably with Map, Filter, and Non-Mutating Methods',
        status: 'satisfied',
        detail: 'Immutability and reference types.',
      },
      {
        id: 'CM-031-L03',
        title: 'Debugging Type Coercion, Equality Traps, and Runtime Exceptions in JavaScript',
        status: 'satisfied',
        detail: 'Optional chaining and property lookups.',
      },
    ],
    learningObjectives: [
      'Model domain entities as cohesive records using JavaScript object literals and shorthand properties.',
      'Access properties dynamically using bracket notation vs static dot notation.',
      'Extract properties and provide fallbacks using object destructuring and property renaming.',
      'Apply non-mutating updates using the object spread operator ({ ...original, updatedField }).',
      'Distinguish shallow object copies from deep clones and apply structuredClone() when nested structures exist.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm032l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-032-L02',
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
        title: 'MDN Web Docs: Working with Objects',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects',
        note: 'Canonical guide to object creation, property access, destructuring, and enumeration.',
      },
      {
        title: 'MDN Web Docs: structuredClone() global function',
        url: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone',
        note: 'Standard Web API specification for deep copying nested objects and arrays.',
      },
    ],
  },

  epigraph: {
    quote: 'In JavaScript, almost everything is an object. Structure your objects thoughtfully, treat references with care, and never mistake a shallow copy for an independent clone.',
    citation: 'Douglas Crockford, JavaScript: The Good Parts',
  },

  why: {
    context:
      'In real software, data rarely consists of lone numbers or loose strings; it exists as cohesive records: a user has an ID, email, role, and address. Beginners often struggle with choosing between dot notation and bracket notation, mutating nested objects accidentally via shallow spreads, and writing verbose boilerplate to extract fields.',
    importance:
      'Mastering object modeling, destructuring, and immutable updating patterns is required for everyday full-stack web development, React component props, and API payload modeling.',
    successCriteria: [
      'Choose bracket notation when property keys are dynamic variables or contain non-identifier characters.',
      'Destructure properties with default fallbacks and alias renaming in a single clean statement.',
      'Explain why `{ ...obj }` leaves nested object properties shared by reference, and use `structuredClone()` for deep isolation.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic JavaScript variables (`const`, `let`).',
      'The concept of key-value pairs (similar to Python dictionaries).',
    ],
    reassurance:
      'We organize object techniques into clear practical patterns: creation, dynamic access, destructuring, and safe immutable updates.',
  },

  sections: [
    {
      id: 'sec-object-literals',
      title: '1. Object Literals and Modern Shorthands',
      lead: 'JavaScript objects bundle related state and behaviors into key-value records.',
      paragraphs: [
        'An **object literal** `{}` creates a new object in memory with zero or more properties. Each property consists of a **key** (a string or Symbol) and a **value** (any valid JavaScript expression).',
        'Modern ECMAScript provides ergonomic shorthands:',
        '- **Property Value Shorthand**: If a variable name matches the property key name, you can write `{ name, age }` instead of `{ name: name, age: age }`.',
        '- **Computed Property Names**: You can evaluate dynamic expressions for key names using square brackets: `{ [prefix + "Id"]: 101 }`.',
      ],
      keyTerms: [
        {
          term: 'Object Literal',
          definition: 'A comma-separated list of zero or more key-value pairs enclosed in curly braces {}.',
        },
        {
          term: 'Computed Property Name',
          definition: 'An object literal syntax where an expression inside square brackets is evaluated at runtime to determine the property key.',
        },
      ],
      codeBlocks: [
        {
          language: 'javascript',
          code: `const username = "sarah_c";
const role = "developer";
const fieldKey = "accessLevel";

// Modern object literal with shorthands and computed property:
const userAccount = {
  username,              // Shorthand for username: username
  role,                  // Shorthand for role: role
  isActive: true,
  [fieldKey]: "ADMIN",   // Computed key: accessLevel: "ADMIN"
  createdAt: new Date().toISOString()
};

console.log(userAccount.accessLevel); // "ADMIN"`,
          caption: 'Object literal shorthand and computed property keys.',
        },
      ],
    },
    {
      id: 'sec-dot-vs-bracket',
      title: '2. Dot Notation vs. Bracket Notation',
      lead: 'Dot notation is for static, valid identifiers; bracket notation is for dynamic variables and arbitrary keys.',
      paragraphs: [
        'JavaScript offers two ways to read and write properties: dot notation (`obj.key`) and bracket notation (`obj[expr]`).',
        '1. **Dot Notation (`obj.name`)**: Used when the property key is a known, static, valid JavaScript identifier (letters, digits, `$`, `_`, not starting with a digit).',
        '2. **Bracket Notation (`obj["first-name"]` or `obj[variable]`)**: Mandatory when:',
        '   - The property key is stored in a variable (`const key = "role"; obj[key]`).',
        '   - The key contains spaces, hyphens, or special characters (`obj["Content-Type"]`).',
        '   - The key is a numeric index (`obj[0]`).',
        'Checking property existence safely is done with `Object.hasOwn(obj, "key")` or the `"key" in obj` operator.',
      ],
      codeBlocks: [
        {
          language: 'javascript',
          code: `const headers = {
  "Content-Type": "application/json",
  Authorization: "Bearer token_xyz",
  retryCount: 3
};

// ❌ SyntaxError: headers.Content-Type (hyphen treated as minus!)
// console.log(headers.Content-Type);

// ✅ Bracket notation for keys with special characters:
console.log(headers["Content-Type"]); // "application/json"

// ✅ Bracket notation for dynamic variable lookup:
function getHeader(name) {
  return headers[name] ?? "HEADER_NOT_FOUND";
}
console.log(getHeader("Authorization")); // "Bearer token_xyz"`,
          caption: 'Dot notation limitations vs bracket notation versatility.',
        },
      ],
    },
    {
      id: 'sec-destructuring',
      title: '3. Destructuring and Property Renaming',
      lead: 'Destructuring unpacks properties from objects directly into distinct variables.',
      paragraphs: [
        'Instead of writing repetitive assignments like `const title = book.title; const price = book.price;`, object destructuring extracts multiple properties in a single statement: `const { title, price } = book;`.',
        'Destructuring provides two critical features:',
        '- **Default Fallbacks**: If a property is `undefined`, you can supply a fallback: `const { role = "guest" } = user;`.',
        '- **Property Renaming (Aliasing)**: If a variable name collides with an existing name, rename it using a colon: `const { id: studentId } = student;`. This creates a local variable `studentId` with the value of `student.id`.',
      ],
      codeBlocks: [
        {
          language: 'javascript',
          code: `const learner = {
  id: "L-409",
  profile: { displayName: "Morgan" }
};

// Destructure with renaming and defaults:
const {
  id: learnerId,               // Renamed to learnerId
  status = "ENROLLED",          // Default fallback applied
  profile: { displayName }     // Nested destructuring
} = learner;

console.log(learnerId);    // "L-409"
console.log(status);       // "ENROLLED"
console.log(displayName);  // "Morgan"`,
          caption: 'Object destructuring with renaming, defaults, and nested extraction.',
        },
      ],
    },
    {
      id: 'sec-shallow-vs-deep',
      title: '4. Object Spread and the Shallow Copy Trap',
      lead: 'The spread operator {...obj} creates a shallow copy; nested objects remain shared by reference.',
      paragraphs: [
        'To update an object immutably, developers use the object spread operator: `const updated = { ...user, age: 26 };`. Any properties listed after the spread overwrite prior matching keys.',
        '**The Shallow Copy Trap**: The spread operator `{ ...user }` copies top-level primitive values. However, if `user` contains nested objects (e.g. `user.address`), the spread operator merely copies the reference pointer to that nested address object!',
        'If you modify `updated.address.city = "Boston"`, you have mutated `user.address.city` in the original object as well.',
        '**Deep Cloning with `structuredClone()`**: In modern JavaScript (Node 17+, all modern browsers), use `const clone = structuredClone(user);`. It recursively duplicates all nested objects and arrays, guaranteeing complete reference isolation.',
      ],
      callout: {
        type: 'warning',
        title: 'Shallow Spread Copies Only One Level Deep',
        content:
          'Spread syntax ({ ...obj }) is shallow. Modifying nested properties on a spread copy silently mutates the original object. Use structuredClone() when deep independence is needed.',
      },
      codeBlocks: [
        {
          language: 'javascript',
          code: `const original = {
  name: "Taylor",
  settings: { theme: "light" }
};

// ❌ Shallow spread trap:
const shallowCopy = { ...original };
shallowCopy.settings.theme = "dark";
console.log(original.settings.theme); // "dark" (MUTATED ORIGINAL!)

// ✅ True deep cloning with structuredClone:
const safeOriginal = {
  name: "Taylor",
  settings: { theme: "light" }
};
const deepCopy = structuredClone(safeOriginal);
deepCopy.settings.theme = "dark";
console.log(safeOriginal.settings.theme); // "light" (Safely preserved!)`,
          caption: 'Shallow copy reference trap vs. deep cloning with structuredClone().',
        },
      ],
    },
  ],

  workedExample: {
      id: 'ex-cm032-l02-state-reducer',
      title: 'Immutable User Profile Updater',
      context: 'Updating deep nested user state inside a frontend state manager.',
      scenario: 'Given state = { user: { name: "Sam", preferences: { emailNotifs: true, smsNotifs: false } } }, toggle emailNotifs to false without mutating state.',
      steps: [
        {
          stepNumber: 1,
          title: 'Deconstruct existing hierarchy',
          action: 'Use multi-level nested spread syntax',
          explanation: 'Every level containing a mutation must receive a new object literal.',
          codeOrStructure: 'const nextState = {\n  ...state,\n  user: {\n    ...state.user,\n    preferences: {\n      ...state.user.preferences,\n      emailNotifs: false\n    }\n  }\n};',
          expectedOutcome: 'New references created at state, user, and preferences levels',
        },
        {
          stepNumber: 2,
          title: 'Verify reference inequality',
          action: 'Check identity comparisons',
          explanation: 'nextState.user !== state.user confirms reference change for React re-renders.',
          codeOrStructure: 'assert nextState !== state;\nassert nextState.user !== state.user;\nassert nextState.user.preferences !== state.user.preferences;',
          expectedOutcome: 'Zero mutation and verified reference changes',
        },
        {
          stepNumber: 3,
          title: 'Verify sibling preservation',
          action: 'Confirm smsNotifs remains false',
          explanation: 'Preferences spread preserved unchanged sibling properties.',
          codeOrStructure: 'assert nextState.user.preferences.smsNotifs === false;',
          expectedOutcome: 'Complete state integrity confirmed',
        },
      ],
      takeaway: 'Nested immutable updates require spreading at every tier of the object hierarchy or using structuredClone.',
    },

  misconceptions: [
    {
      id: 'misc-cm032-l02-bracket-quotes',
      misconception: 'Writing obj[key] and obj["key"] are identical.',
      reality: 'obj["key"] looks for the literal string "key". obj[key] evaluates the variable named key and uses its value as the property name.',
      whyItMatters: 'Using quotes when intending dynamic variable lookup is a common beginner bug that returns undefined.',
    },
    {
      id: 'misc-cm032-l02-json-deep-copy',
      misconception: 'JSON.parse(JSON.stringify(obj)) is the best way to deep clone objects.',
      reality: 'JSON serialization strips functions, converts undefined to null, converts Dates to strings, and crashes on circular references. Modern JavaScript provides structuredClone(obj) as the native, standard solution.',
      whyItMatters: 'Relying on JSON hacks causes subtle data corruption in complex entities.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm032-l02',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Tracing Object Destructuring and Aliasing',
    prompt:
      'Look at the following JavaScript snippet:\n\n```javascript\nconst course = {\n  code: "CS-101",\n  meta: { credits: 4, isCore: true }\n};\n\nconst { code: courseCode, maxEnrollment = 30, meta: { credits } } = course;\n```\n\nWhat are the values of `courseCode`, `maxEnrollment`, and `meta` in the current scope?',
    options: [
      {
        id: 'opt-a',
        text: '`courseCode` is `"CS-101"`, `maxEnrollment` is `30`, and attempting to access `meta` throws `ReferenceError: meta is not defined`.',
        isCorrect: true,
        explanation:
          'Correct! (1) `code: courseCode` renames the extracted variable to `courseCode`. (2) `maxEnrollment` is missing from `course`, so the default `30` is applied. (3) The nested destructuring `meta: { credits }` extracts `credits` as a variable, but does NOT create a variable named `meta` in the scope!',
      },
      {
        id: 'opt-b',
        text: '`courseCode` is `"CS-101"`, `maxEnrollment` is `30`, and `meta` is `{ credits: 4, isCore: true }`.',
        isCorrect: false,
        explanation: 'Incorrect: Nested destructuring `meta: { credits }` binds `credits`, not `meta`.',
      },
      {
        id: 'opt-c',
        text: '`courseCode` is `undefined`, and `code` is `"CS-101"`.',
        isCorrect: false,
        explanation: 'Incorrect: The colon in destructuring renames the property: the new variable is courseCode.',
      },
      {
        id: 'opt-d',
        text: 'SyntaxError: Cannot destructure nested properties and use defaults in the same declaration.',
        isCorrect: false,
        explanation: 'Incorrect: Combining nested destructuring, defaults, and aliases in one statement is completely valid JavaScript.',
      },
    ],
    hint: 'Does nested destructuring `meta: { credits }` create a variable named `meta` or only `credits`?',
    evidenceNote: 'Checks precision in understanding variable binding rules during nested destructuring.',
    version: '1.0.0',
    answerKeyRevision: 'cm032l02-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm032-l02',
    title: 'Independent Practice: Safe Nested Entity Configuration',
    scenario:
      'You are building a configuration manager for a web service. Incoming partial updates arrive as: `patch = { logging: { level: "DEBUG" } }`. The existing system configuration is: `currentConfig = { port: 8080, logging: { level: "INFO", format: "json" } }`. You must produce a new configuration object that applies the patch without losing `logging.format` and without mutating `currentConfig`.',
    prompt:
      'Which update expression correctly achieves this deep merge without mutating `currentConfig`?',
    options: [
      {
        id: 'p-opt-a',
        text: '```javascript\nconst newConfig = {\n  ...currentConfig,\n  ...patch,\n  logging: {\n    ...currentConfig.logging,\n    ...patch.logging\n  }\n};\n```',
        isCorrect: true,
        explanation:
          'Correct! Top-level properties are preserved, and spreading `currentConfig.logging` before `patch.logging` ensures `format: "json"` is preserved while `level` is updated to `"DEBUG"`. The original `currentConfig` is completely untouched.',
      },
      {
        id: 'p-opt-b',
        text: '```javascript\nconst newConfig = Object.assign(currentConfig, patch);\n```',
        isCorrect: false,
        explanation: 'Incorrect: Object.assign() mutates currentConfig in place, and shallowly overwrites the logging object, destroying format: "json".',
      },
      {
        id: 'p-opt-c',
        text: '```javascript\nconst newConfig = { ...currentConfig, ...patch };\n```',
        isCorrect: false,
        explanation: 'Incorrect: Top-level spread completely replaces the entire logging object with patch.logging, losing format: "json".',
      },
      {
        id: 'p-opt-d',
        text: '```javascript\ncurrentConfig.logging.level = patch.logging.level;\nconst newConfig = currentConfig;\n```',
        isCorrect: false,
        explanation: 'Incorrect: Direct assignment mutates currentConfig in place and returns the identical reference.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Implements nested object spread at every tier to prevent accidental property erasure.',
        'Preserves unchanged sibling nested attributes (logging.format).',
        'Avoids in-place mutation of input configuration objects.',
      ],
      evidenceMethod: 'Nested object merge pattern selection and reference isolation audit',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies mastery of nested object immutability and multi-level spread updates.',
  },

  recap: {
    summaryPoints: [
      'JavaScript objects represent entities as key-value pairs; use property shorthands { x, y } to reduce boilerplate.',
      'Use dot notation for static property names; use bracket notation for dynamic keys and non-identifier strings.',
      'Destructuring extracts properties cleanly and allows default fallbacks and variable renaming in one step.',
      'The object spread operator {...obj} is shallow; nested objects remain shared by reference.',
      'Use structuredClone() to create deep, independent clones of nested object hierarchies.',
    ],
    deliberatePracticePrompt:
      'Create an object representing a book with title, author, and details: { publisher, year }. Use structuredClone to duplicate it. Change the publisher in the clone and verify the original is unaffected.',
    nextSuggestedOutcome: {
      id: 'CM-035-L03',
      title: 'Practice non-destructive branch recovery',
      status: 'Planned Outcome',
    },
  },
}
