import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM036_L01: LessonDefinition = {
  metadata: {
    id: 'CM-036-L01',
    moduleId: 'CM-036',
    moduleTitle: 'Executable testing and diagnosis',
    competencyId: 'TOOL-03',
    competencyTitle: 'Write unit tests, reproduce defects, and author actionable bug reports',
    title: 'Writing Small Deterministic Automated Unit Tests',
    family: 'Engineering',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-031-L02',
        title: 'Designing JavaScript Functions with Parameters, Default Values, and Pure Returns',
        status: 'satisfied',
        detail: 'Pure functions and deterministic returns.',
      },
      {
        id: 'CM-034-L01',
        title: 'Initializing a Git Repository and Tracking Local Changes',
        status: 'satisfied',
      },
    ],
    learningObjectives: [
      'Structure unit tests using the Arrange-Act-Assert (AAA) architectural pattern.',
      'Define test determinism and identify sources of flakiness such as ambient time and unseeded random numbers.',
      'Write deterministic assertions that verify public interfaces rather than private implementation details.',
      'Isolate test runs from external dependencies like network requests and ambient filesystems.',
      'Explain why fast, automated tests provide a safety net for confident code refactoring.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm036l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-036-L01',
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
        title: 'Martin Fowler: Unit Test Architecture and Taxonomy',
        url: 'https://martinfowler.com/bliki/UnitTest.html',
        note: 'Foundational guide to solitary vs sociable unit tests and test isolation.',
      },
      {
        title: 'Kent Beck: Test-Driven Development by Example',
        url: 'https://www.oreilly.com/library/view/test-driven-development/0321146530/',
        note: 'Classic work establishing Arrange-Act-Assert and deterministic test suites.',
      },
    ],
  },

  epigraph: {
    quote: 'A test that fails intermittently is worse than no test at all. Determinism is not an optional bonus; it is the fundamental contract of automated testing.',
    citation: 'Martin Fowler, Eradicating Non-Determinism in Tests',
  },

  why: {
    context:
      'Manual testing—clicking around in a browser or printing variables to the terminal—is slow, tedious, and easy to forget. Every time you change code, you risk silently breaking features that worked yesterday. Automated unit tests run in milliseconds, instantly telling you whether your code still works.',
    importance:
      'Writing automated tests that are small, fast, and completely deterministic gives you the freedom to refactor and optimize code fearlessly without fear of regressions.',
    successCriteria: [
      'Write a test using the three distinct phases: Arrange, Act, and Assert.',
      'Identify and eliminate non-deterministic inputs (like new Date() or Math.random()) from test cases.',
      'Write assertions with descriptive failure messages that explain why a test failed.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Writing functions with parameters and return values.',
      'Basic boolean logic and conditional checks.',
    ],
    reassurance:
      'We write tests using simple, readable assertions before introducing framework runners like Vitest or Jest. The principles of testing are universal across all languages.',
  },

  sections: [
    {
      id: 'sec-aaa-pattern',
      title: '1. The Arrange-Act-Assert (AAA) Pattern',
      lead: 'Every effective unit test follows three clear, sequential phases.',
      paragraphs: [
        'A **unit test** verifies that a single isolated "unit" of code (usually a function or method) behaves exactly as specified under known conditions.',
        'To keep tests readable and maintainable, engineers structure each test according to the **AAA Pattern**:',
        '1. **Arrange**: Set up the inputs, prerequisites, and test fixtures required for the scenario.',
        '2. **Act**: Invoke the target function or behavior with the arranged inputs and capture the result.',
        '3. **Assert**: Verify that the actual outcome matches the expected outcome. If the condition is false, raise an assertion error.',
      ],
      keyTerms: [
        {
          term: 'Unit Test',
          definition: 'An automated test that exercises a small, isolated unit of code (typically a pure function) in complete isolation from external systems.',
        },
        {
          term: 'Arrange-Act-Assert (AAA)',
          definition: 'A standard structural pattern for organizing unit tests into setup (Arrange), execution (Act), and verification (Assert) phases.',
        },
      ],
      codeBlocks: [
        {
          language: 'javascript',
          code: `// Function under test:
function calculateCartDiscount(subtotal, isVip) {
  if (subtotal < 0) throw new RangeError("Subtotal cannot be negative");
  const discountRate = isVip ? 0.20 : 0.05;
  return subtotal - (subtotal * discountRate);
}

// Unit test following the AAA pattern:
function testVipDiscountApplied() {
  // 1. Arrange: setup inputs and expectations
  const subtotal = 100;
  const isVip = true;
  const expectedTotal = 80;

  // 2. Act: invoke the function
  const actualTotal = calculateCartDiscount(subtotal, isVip);

  // 3. Assert: verify correctness
  if (actualTotal !== expectedTotal) {
    throw new Error(\`Test Failed: Expected \${expectedTotal}, but got \${actualTotal}\`);
  }
  console.log("✓ testVipDiscountApplied passed");
}

testVipDiscountApplied();`,
          caption: 'Arrange-Act-Assert structure in a lightweight unit test.',
        },
      ],
    },
    {
      id: 'sec-determinism-vs-flakiness',
      title: '2. Determinism vs. Flaky Tests',
      lead: 'A test is deterministic if identical source code produces the identical outcome 100% of the time.',
      paragraphs: [
        'A **flaky test** is an automated test that passes sometimes and fails other times without any change to the code under test. Flaky tests erode team trust in CI/CD pipelines until developers begin ignoring test failures altogether.',
        'The primary causes of flakiness are non-deterministic inputs:',
        '- **System Clock / Ambient Time**: Tests that check `new Date()` or `Date.now()`. A test that passes at 11:59 PM might fail at 12:01 AM across month or year boundaries.',
        '- **Unseeded Randomness**: Calling `Math.random()` inside business logic. Tests pass until an unlucky random number hits an uncovered branch.',
        '- **External I/O and Network**: Tests that make live HTTP requests or depend on third-party web services. If Wi-Fi blips or an API rate-limits, the test fails.',
        '**Rule of Determinism**: Inject time, random seeds, and dependencies as parameters into functions so tests can supply fixed, predictable mock values.',
      ],
      codeBlocks: [
        {
          language: 'javascript',
          code: `// ❌ Flaky: depends on ambient system time
function isSubscriptionExpiredFlaky(expiresAt) {
  return new Date() > expiresAt; // Fails when clock crosses expiration during test!
}

// ✅ Deterministic: accepts current time as a parameter
function isSubscriptionExpired(expiresAt, currentTime = new Date()) {
  return currentTime > expiresAt;
}

// Test can now supply frozen time fixtures:
function testSubscriptionExpiration() {
  const expires = new Date("2026-11-01T00:00:00Z");
  const frozenPast = new Date("2026-10-31T00:00:00Z");
  const frozenFuture = new Date("2026-11-02T00:00:00Z");

  // Fully deterministic: will pass today, tomorrow, and 50 years from now
  console.assert(!isSubscriptionExpired(expires, frozenPast), "Should not be expired in past");
  console.assert(isSubscriptionExpired(expires, frozenFuture), "Should be expired in future");
}`,
          caption: 'Eliminating time flakiness through parameter injection.',
        },
      ],
    },
    {
      id: 'sec-test-boundaries',
      title: '3. Testing Behavior, Not Implementation',
      lead: 'Tests should verify what the function outputs, not the internal private variable names it used.',
      paragraphs: [
        'A common beginner mistake is testing internal implementation details (e.g. verifying whether a loop used `for` or `while`, or checking internal temporary variables).',
        'If you test implementation details, refactoring your code without changing its behavior causes your tests to break. This is called **test fragility**.',
        'Test the **public contract**: given input $X$, does the function return output $Y$ or raise error $Z$? As long as the inputs and outputs conform to the specification, how the function achieves that result internally is free to be refactored.',
      ],
      callout: {
        type: 'note',
        title: 'The Black Box Perspective',
        content:
          'Treat the function under test as a black box: observe what goes into the box (parameters) and observe what comes out of the box (return values or thrown exceptions). Never pry open the box to test internal temporary wiring.',
      },
    },
    {
      id: 'sec-edge-case-testing',
      title: '4. Designing Happy Path and Edge Case Tests',
      lead: 'Comprehensive unit tests cover nominal cases, boundary limits, and expected failure modes.',
      paragraphs: [
        'When testing a function, construct at least three categories of tests:',
        '1. **The Happy Path**: The typical, expected usage scenario with standard inputs.',
        '2. **Boundary and Edge Cases**: Extremes of input domains—empty arrays `[]`, zero `0`, negative numbers, maximum length strings, and boundary limits.',
        '3. **Error Paths**: Verifying that invalid inputs raise the expected exception (e.g. `RangeError` or `TypeError`) rather than failing silently.',
      ],
      codeBlocks: [
        {
          language: 'javascript',
          code: `function divide(a, b) {
  if (b === 0) throw new RangeError("Division by zero");
  return a / b;
}

// 1. Happy path:
console.assert(divide(10, 2) === 5, "10 / 2 should be 5");

// 2. Boundary / edge case:
console.assert(divide(0, 5) === 0, "0 / 5 should be 0");

// 3. Error path:
let threwError = false;
try {
  divide(10, 0);
} catch (err) {
  threwError = err instanceof RangeError;
}
console.assert(threwError, "Division by zero must throw RangeError");`,
          caption: 'Testing happy paths, boundary limits, and expected error exceptions.',
        },
      ],
    },
  ],

  workedExample: {
      id: 'ex-cm036-l01-palindrome-test',
      title: 'Testing a Palindrome Checker Function',
      context: 'Authoring a unit test suite for a text validation algorithm.',
      scenario: 'Write an isolated test suite for isPalindrome(str) that handles case sensitivity and punctuation.',
      steps: [
        {
          stepNumber: 1,
          title: 'Test standard palindromes',
          action: 'Assert true for standard words',
          explanation: '"racecar" is identical backwards and forwards.',
          codeOrStructure: 'console.assert(isPalindrome("racecar") === true, "racecar is palindrome");',
          expectedOutcome: 'Passes nominal true case',
        },
        {
          stepNumber: 2,
          title: 'Test non-palindromes',
          action: 'Assert false for asymmetry',
          explanation: '"hello" is not a palindrome.',
          codeOrStructure: 'console.assert(isPalindrome("hello") === false, "hello is not palindrome");',
          expectedOutcome: 'Passes nominal false case',
        },
        {
          stepNumber: 3,
          title: 'Test empty and single-character edge boundaries',
          action: 'Assert true for trivial strings',
          explanation: 'Mathematically, an empty string "" and single char "a" are palindromes.',
          codeOrStructure: 'console.assert(isPalindrome("") === true, "empty string is palindrome");\nconsole.assert(isPalindrome("a") === true, "single char is palindrome");',
          expectedOutcome: 'Passes boundary edge cases',
        },
      ],
      takeaway: 'Testing standard, negative, and edge-boundary inputs ensures robust algorithmic verification.',
    },

  misconceptions: [
    {
      id: 'misc-cm036-l01-100-percent-coverage',
      misconception: '100% test line coverage means your code has zero bugs.',
      reality: 'Line coverage only measures whether a line was touched by a test, not whether the test asserted correct behavior or tested edge cases.',
      whyItMatters: 'Relying on vanity coverage metrics without rigorous boundary assertions gives false confidence.',
    },
    {
      id: 'misc-cm036-l01-sleep-in-tests',
      misconception: 'Using setTimeout() or sleep to wait for async code in tests is fine.',
      reality: 'Arbitrary sleep timers make test suites painfully slow and cause flakiness under heavy CI loads. Always use proper promise awaiting or event triggers.',
      whyItMatters: 'Sleep calls turn a 1-second test suite into a 5-minute crawl.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm036-l01',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Identifying Flaky Test Antipatterns',
    prompt:
      'Consider the following unit test intended to verify an authentication session timeout:\n\n```javascript\nfunction testSessionTimeout() {\n  const session = createSession("user123");\n  // Wait 100 milliseconds\n  const start = Date.now();\n  while (Date.now() - start < 100) {}\n  const isExpired = checkSessionExpired(session);\n  console.assert(isExpired === false, "Session should not expire in 100ms");\n}\n```\n\nWhy is this test considered fragile and non-deterministic?',
    options: [
      {
        id: 'opt-a',
        text: 'It relies on real wall-clock elapsed time and CPU spin-locks (`while Date.now()`), which can freeze or exceed timeouts if the CI server is under heavy load, causing random failures.',
        isCorrect: true,
        explanation:
          'Correct! Using real system clock spin-locks is a classic flaky anti-pattern. If CPU scheduling delays execution, the loop could easily run longer than expected, causing random test failures. The session function should accept a mock clock or injected timestamp.',
      },
      {
        id: 'opt-b',
        text: 'The test uses `console.assert` instead of throwing an error.',
        isCorrect: false,
        explanation: 'Incorrect: While test frameworks provide rich assertion libraries, console.assert is functionally deterministic.',
      },
      {
        id: 'opt-c',
        text: 'The function name starts with "test", which JavaScript does not allow.',
        isCorrect: false,
        explanation: 'Incorrect: JavaScript function names can freely start with "test".',
      },
      {
        id: 'opt-d',
        text: 'The test creates a session for "user123" without hashing the username.',
        isCorrect: false,
        explanation: 'Incorrect: Mock usernames in test fixtures do not require hashing.',
      },
    ],
    hint: 'What happens to `Date.now() - start` if the server is running 50 other processes simultaneously?',
    evidenceNote: 'Checks ability to spot wall-clock timing flakiness in automated test suites.',
    version: '1.0.0',
    answerKeyRevision: 'cm036l01-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm036-l01',
    title: 'Independent Practice: Structuring a Clean Unit Test with AAA',
    scenario:
      'You are building a shopping coupon calculator `applyCoupon(cartTotal, couponCode)`. Valid coupons: `"SAVE10"` gives $10 off (for totals >= 50), `"SAVE20"` gives $20 off (for totals >= 100). Invalid coupons return the cartTotal unchanged. If cartTotal is negative, it throws `RangeError`.',
    prompt:
      'Which test implementation correctly exercises the error boundary case using the Arrange-Act-Assert pattern and verifies the exception type?',
    options: [
      {
        id: 'p-opt-a',
        text: '```javascript\nfunction testNegativeSubtotalThrowsRangeError() {\n  // Arrange\n  const invalidTotal = -10;\n  const coupon = "SAVE10";\n\n  // Act & Assert\n  let caughtError = null;\n  try {\n    applyCoupon(invalidTotal, coupon);\n  } catch (err) {\n    caughtError = err;\n  }\n\n  if (!(caughtError instanceof RangeError)) {\n    throw new Error(`Expected RangeError, but got ${caughtError}`);\n  }\n}\n```',
        isCorrect: true,
        explanation:
          'Correct! It clearly divides the test into Arrange (setup invalid inputs), Act (invoke function inside try/catch), and Assert (verify that the caught error is an instance of RangeError).',
      },
      {
        id: 'p-opt-b',
        text: '```javascript\nfunction testNegative() {\n  try {\n    applyCoupon(-10, "SAVE10");\n    console.log("Success");\n  } catch {}\n}\n```',
        isCorrect: false,
        explanation: 'Incorrect: An empty catch block silently ignores any error, causing the test to pass even if the wrong error or no error was thrown!',
      },
      {
        id: 'p-opt-c',
        text: '```javascript\nfunction testNegative() {\n  const result = applyCoupon(-10, "SAVE10");\n  if (result !== -10) throw new Error("Failed");\n}\n```',
        isCorrect: false,
        explanation: 'Incorrect: The requirement specified that negative totals must throw RangeError, not return -10.',
      },
      {
        id: 'p-opt-d',
        text: '```javascript\nfunction testNegative() {\n  applyCoupon(-10, "SAVE10");\n}\n```',
        isCorrect: false,
        explanation: 'Incorrect: This throws an unhandled exception that crashes the test runner without verifying the error type.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Structures test using Arrange-Act-Assert pattern.',
        'Properly intercepts expected exception and asserts specific error type (RangeError).',
        'Avoids swallowing errors in silent catch blocks.',
      ],
      evidenceMethod: 'Unit test code selection and exception assertion audit',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies mastery of Arrange-Act-Assert unit test structure and error boundary testing.',
  },

  recap: {
    summaryPoints: [
      'Unit tests follow the Arrange-Act-Assert (AAA) pattern: setup, execute, verify.',
      'Tests must be deterministic: same code must produce the same result every single time.',
      'Avoid ambient time (Date.now()), unseeded randomness (Math.random()), and live network calls in unit tests.',
      'Test public behaviors and return contracts, not private internal implementation details.',
      'Cover the happy path, boundary/edge conditions, and error exception paths.',
    ],
    deliberatePracticePrompt:
      'Write a pure function `formatFileSize(bytes)` that converts numbers like 1024 to "1.0 KB" and 1048576 to "1.0 MB". Write 4 small deterministic unit tests covering 0 bytes, exact 1024 boundary, large gigabyte numbers, and negative inputs.',
    nextSuggestedOutcome: {
      id: 'CM-036-L02',
      title: 'Reproduce and isolate a failing test',
      status: 'Planned Outcome',
    },
  },
}
