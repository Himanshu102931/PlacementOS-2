import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM030_L01: LessonDefinition = {
  metadata: {
    id: 'CM-030-L01',
    moduleId: 'CM-030',
    moduleTitle: 'JavaScript first principles',
    competencyId: 'PROG-JS-01',
    competencyTitle: 'Run JavaScript in a browser developer console',
    title: 'Running JavaScript in the Browser Developer Console',
    family: 'JavaScript',
    level: 'Absolute Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-002-L04',
        title: 'Inspect a webpage with browser developer tools',
        status: 'satisfied',
        detail: 'Familiarity with opening browser DevTools and locating the Console panel.',
      },
    ],
    learningObjectives: [
      'Use the browser Developer Console as an interactive JavaScript Read-Eval-Print Loop (REPL).',
      'Execute expressions, variable declarations (`let`, `const`), and function calls in the Console.',
      'Log diagnostic output using `console.log()`, `console.warn()`, and `console.error()`.',
      'Differentiate between JavaScript\'s return value of an evaluation and printed console output (`undefined` return).',
      'Observe safe practices by refusing to paste unverified scripts (Self-XSS prevention).',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm030l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-030-L01',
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
        title: 'MDN Web Docs: The Browser Console',
        url: 'https://developer.mozilla.org/en-US/docs/Learn/JavaScript/First_steps/What_is_JavaScript',
        note: 'Introduction to JavaScript execution in modern browsers and the Console interface.',
      },
      {
        title: 'ECMA-262: ECMAScript Language Specification',
        url: 'https://tc39.es/ecma262/',
        note: 'The international standard defining JavaScript execution semantics, scoping, and evaluation.',
      },
    ],
  },

  epigraph: {
    quote: 'The browser console is the fastest playground in software: type an expression, press enter, and the world answers in milliseconds.',
    citation: 'Modern Web Engineering Principles',
  },

  why: {
    context:
      'JavaScript is the universal programming language of the web. Unlike other languages that require installing compilers or build environments, every web browser on your computer or phone already contains a full JavaScript runtime engine.',
    importance:
      'The developer console is the first place you test code snippets, inspect API responses, debug crashes, and manipulate live document state. Mastering the console builds immediate programming feedback loops.',
    successCriteria: [
      'Open the Console panel and evaluate basic arithmetic and string expressions.',
      'Declare variables using `const` and `let` and inspect their values.',
      'Explain why typing `console.log("hello")` prints the text but displays `undefined` on the next line.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Ability to open browser DevTools using F12 or right-click Inspect.',
      'Basic understanding of variables and values.',
    ],
    reassurance:
      'Running JavaScript in your browser console is safe and sandbox-isolated. Typing experimental commands will not damage your operating system or computer.',
  },

  sections: [
    {
      id: 'sec-console-repl',
      title: '1. The Console as a Read-Eval-Print Loop (REPL)',
      lead: 'The browser Console is an interactive command line for JavaScript that evaluates code instantaneously.',
      paragraphs: [
        'A **REPL** stands for Read-Eval-Print Loop. When you type an expression into the browser Console:\n1. **Read**: The browser parses your JavaScript syntax.\n2. **Eval**: The JavaScript engine evaluates the expression.\n3. **Print**: The browser displays the resulting value immediately below.\n4. **Loop**: The console awaits your next command.',
        'Try typing arithmetic directly into the Console:\n```javascript\n> 50 * 12\n< 600\n```\nTo enter multiple lines of code without executing immediately, press `Shift + Enter` to insert a newline. Pressing `Enter` alone executes the block.',
      ],
      keyTerms: [
        {
          term: 'REPL',
          definition: 'Read-Eval-Print Loop: an interactive programming shell that executes single statements and displays results immediately.',
        },
        {
          term: 'JavaScript Engine',
          definition: 'The underlying browser component (like V8 in Chrome, SpiderMonkey in Firefox) that interprets and executes JavaScript code.',
        },
      ],
    },
    {
      id: 'sec-console-logging-and-undefined',
      title: '2. Logging Output vs. Return Values',
      lead: 'Beginners are often confused when `console.log()` prints a message followed by `undefined`. Here is why.',
      paragraphs: [
        'When you execute a function in JavaScript, every function produces a **return value**.\n- If a function has no explicit return statement, JavaScript automatically returns the special primitive value `undefined`.',
        '`console.log("Welcome!")` does two distinct things:\n1. **Side Effect**: It writes the string `"Welcome!"` to the console output stream.\n2. **Return Value**: The `console.log()` function itself returns `undefined`.\nBecause the REPL always prints the return value of every statement you execute, you will see your printed string followed by `undefined`. This is completely normal behavior!',
        'You can also log diagnostics at different severity levels: `console.info()`, `console.warn()` (yellow warning banner), and `console.error()` (red error banner with a stack trace).',
      ],
      keyTerms: [
        {
          term: '`undefined`',
          definition: 'A primitive JavaScript value automatically assigned to uninitialized variables or returned by functions that return nothing explicitly.',
        },
        {
          term: '`console.log()`',
          definition: 'A standard web API method used to print informational messages and object inspections to the debugging console.',
        },
      ],
    },
    {
      id: 'sec-variables-let-const',
      title: '3. Declaring Variables: `const` and `let`',
      lead: 'Modern JavaScript uses `const` and `let` to bind variables to values with block scoping.',
      paragraphs: [
        'When storing data in JavaScript, follow modern ES6 standards:\n- **`const`**: Declares an immutable identifier binding. Once assigned, you cannot rebind the identifier to a new value (`const pi = 3.14159;`). Use `const` by default for all variables unless you know the value will be reassigned.\n- **`let`**: Declares a mutable variable that can be reassigned over time (`let counter = 0; counter = counter + 1;`).\n- **Legacy `var`**: Avoid using `var`. It has confusing function-level hoisting rules that cause subtle scoping bugs in modern applications.',
        'Note: If you declare a variable with `const` or `let` inside the console, declaring it again with the exact same name in the same session may cause a `SyntaxError: Identifier has already been declared`. To start with a clean slate, you can click the "Clear Console" icon (or press `Ctrl + L`) or refresh the tab.',
      ],
      keyTerms: [
        {
          term: '`const`',
          definition: 'A block-scoped declaration keyword for identifiers that cannot be reassigned.',
        },
        {
          term: '`let`',
          definition: 'A block-scoped declaration keyword for variables that can be reassigned new values.',
        },
      ],
    },
  ],

  diagram: {
    id: 'dia-cm030l01-repl',
    title: 'The JavaScript Console Execution Cycle',
    type: 'ascii-flow',
    content: `
USER INPUT:        > let rate = 1.05;
EVALUATION:        (Variable 'rate' bound in global environment)
REPL RETURN:       < undefined

USER INPUT:        > console.log("Rate set to:", rate);
CONSOLE STREAM:    [Log] Rate set to: 1.05       <-- Side effect
REPL RETURN:       < undefined                   <-- Function return value

USER INPUT:        > 200 * rate
EVALUATION:        (Arithmetic computed: 200 * 1.05)
REPL RETURN:       < 210                         <-- Expression result value
`,
    caption: 'Figure: Differentiating printed console side-effects from evaluated return values.',
  },

  workedExample: {
    id: 'ex-cm030l01-console-session',
    title: 'Worked Example: Multi-Step Interactive Console Session',
    context: 'Calculating a shopping cart discount interactively in DevTools.',
    scenario: 'Declare variables, calculate a subtotal, apply a discount rate, and log formatted output.',
    steps: [
      {
        stepNumber: 1,
        title: 'Declare Immutable Base Price',
        action: 'Type `const basePrice = 250;` into console and press Enter.',
        explanation: 'Constant identifier is bound; console prints `< undefined`.',
        codeOrStructure: 'const basePrice = 250;',
        expectedOutcome: 'basePrice established in environment.',
      },
      {
        stepNumber: 2,
        title: 'Declare Reassignable Discount Rate',
        action: 'Type `let discount = 0.15;` into console and press Enter.',
        explanation: 'Mutable variable discount is bound to 0.15.',
        codeOrStructure: 'let discount = 0.15;',
        expectedOutcome: 'discount rate ready for use.',
      },
      {
        stepNumber: 3,
        title: 'Calculate Discounted Price',
        action: 'Evaluate `const finalPrice = basePrice * (1 - discount);`.',
        explanation: 'Expression evaluates 250 * 0.85 = 212.5.',
        codeOrStructure: 'const finalPrice = basePrice * (1 - discount);',
        expectedOutcome: 'finalPrice bound to 212.5.',
      },
      {
        stepNumber: 4,
        title: 'Log Formatted Diagnostic',
        action: 'Execute `console.log("Payable:", finalPrice);`.',
        explanation: 'Console stream logs `Payable: 212.5` followed by REPL return `< undefined`.',
        codeOrStructure: 'console.log("Payable:", finalPrice);',
        expectedOutcome: 'Formatted message visible in output stream.',
      },
    ],
    takeaway: 'Use const for stable references, let for values that change, and understand that console.log returns undefined.',
  },

  misconceptions: [
    {
      id: 'misc-cm030l01-1',
      misconception: 'Typing console.log() returning undefined means something is broken.',
      reality: 'All JavaScript functions return a value; functions without an explicit return statement return undefined. The console prints both the log side effect and the return value.',
      whyItMatters: 'Recognizing undefined as a normal function return value prevents false alarms while debugging.',
    },
    {
      id: 'misc-cm030l01-2',
      misconception: 'JavaScript variables should always be declared with var.',
      reality: 'Legacy var has confusing function-scoping and hoisting rules. Modern JavaScript strictly uses const (immutable bindings) and let (mutable bindings).',
      whyItMatters: 'Using let and const eliminates accidental variable leaks and hoisting bugs.',
    },
    {
      id: 'misc-cm030l01-3',
      misconception: 'The + operator always adds numbers mathematically.',
      reality: 'If either operand is a string, JavaScript silently coerces the other operand to a string and concatenates (50 + "10" = "5010").',
      whyItMatters: 'Failing to parse numeric strings causes subtle string concatenation bugs in forms and calculators.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm030-l01',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-03',
    title: 'Guided Understanding Check: Console Logging and Return Values',
    prompt:
      'Why does typing `console.log("Hello World")` into the console display the text "Hello World" and then display `undefined` on the subsequent line?',
    options: [
      {
        id: 'opt-a',
        text: 'There is a syntax error in the string quotes.',
        isCorrect: false,
        explanation: 'Incorrect: The quotes are valid; if there were a syntax error, no output would print.',
      },
      {
        id: 'opt-b',
        text: '"Hello World" is the output logged by the function, and `undefined` is the return value of `console.log()`.',
        isCorrect: true,
        explanation: 'Correct! `console.log()` prints the argument as a side effect and returns `undefined`. The REPL prints both.',
      },
      {
        id: 'opt-c',
        text: 'The browser cannot find the JavaScript engine.',
        isCorrect: false,
        explanation: 'Incorrect: The browser engine is running and executing the code successfully.',
      },
      {
        id: 'opt-d',
        text: 'The variable "Hello World" was not declared with `let`.',
        isCorrect: false,
        explanation: 'Incorrect: "Hello World" is a string literal, not an undeclared variable identifier.',
      },
    ],
    hint: 'Remember that the REPL always displays what the executed function returns.',
    evidenceNote:
      'Educational Check: Formative self-check evaluated in memory for immediate feedback. Does not award persistent mastery credit or modify stored evidence.',
  },



  independentPractice: {
    id: 'prac-cm030l01-1',
    rubricRevision: '2026-11-03',
    title: 'Independent Practice: Console Variable Declaration and Mutation Trace',
    scenario:
      'A student enters the following three statements sequentially into a clean browser console:\n\n```javascript\nconst maxScore = 100;\nlet currentScore = 80;\ncurrentScore = currentScore + 15;\n```\n\nNext, the student attempts to enter:\n```javascript\nmaxScore = 120;\n```\n\nWhat happens when this fourth statement is evaluated?',
    codeSnippet: 'const maxScore = 100;\nlet currentScore = 80;\ncurrentScore = currentScore + 15;\nmaxScore = 120;',
    prompt:
      'Predict the exact outcome of the fourth statement.',
    options: [
      {
        id: 'p-opt-a',
        text: 'A `TypeError: Assignment to constant variable` is thrown, because identifiers declared with `const` cannot be reassigned.',
        isCorrect: true,
        explanation:
          'Correct! Variables declared with `const` create an immutable binding. Reassigning `maxScore = 120` raises a runtime `TypeError`.',
      },
      {
        id: 'p-opt-b',
        text: '`maxScore` updates to 120 without error.',
        isCorrect: false,
        explanation:
          'Incorrect: If `maxScore` were declared with `let`, this would work; but `const` forbids reassignment.',
      },
      {
        id: 'p-opt-c',
        text: 'The console automatically converts `maxScore` into a string.',
        isCorrect: false,
        explanation:
          'Incorrect: JavaScript does not alter declaration keywords automatically.',
      },
      {
        id: 'p-opt-d',
        text: 'The browser tab crashes.',
        isCorrect: false,
        explanation:
          'Incorrect: A JavaScript TypeError produces a catchable exception and log in the console, not a browser crash.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Recognizes immutable binding semantics of `const` declarations in ECMAScript.',
        'Distinguishes valid reassignment of `let` variable from invalid reassignment of `const`.',
        'Identifies `TypeError: Assignment to constant variable` as the standard runtime error.',
      ],
      evidenceMethod: 'Unfamiliar worked response with conceptual justification rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Educational Practice: Evaluated in memory for learner self-reflection. Verified independent evidence is recorded through persistent local events in later milestones.',
  },

  recap: {
    summaryPoints: [
      'The browser Developer Console is a live JavaScript REPL available on every web browser.',
      '`console.log()` prints output as a side effect and returns `undefined`.',
      'Use `const` for immutable identifier bindings; use `let` for reassignable variables.',
      'Avoid legacy `var` due to tricky scoping and hoisting behaviors.',
      'Beware of implicit string coercion when using `+` on numbers and strings.',
      'Never paste untrusted code into the console (Self-XSS protection).',
    ],
    deliberatePracticePrompt:
      'Open your browser console with F12. Declare `const name = "YourName"`, then compute `2 ** 10`, and inspect the output.',
    nextSuggestedOutcome: {
      id: 'CM-034-L01',
      title: 'Inspect Git status and changes before committing',
      status: 'Published Lesson',
    },
  },
}
