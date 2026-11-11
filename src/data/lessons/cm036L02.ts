import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM036_L02: LessonDefinition = {
  metadata: {
    id: 'CM-036-L02',
    moduleId: 'CM-036',
    moduleTitle: 'Executable testing and diagnosis',
    competencyId: 'TOOL-03',
    competencyTitle: 'Write unit tests, reproduce defects, and author actionable bug reports',
    title: 'Reproducing, Isolating, and Minimizing Failing Test Cases',
    family: 'Engineering',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-036-L01',
        title: 'Writing Small Deterministic Automated Unit Tests',
        status: 'satisfied',
        detail: 'Unit test structure and assertion mechanics.',
      },
    ],
    learningObjectives: [
      'Explain the cardinal rule of debugging: reproduce the failure before touching production code.',
      'Construct a Minimal Reproducible Example (MRE) by stripping extraneous dependencies and inputs.',
      'Transform a bug report into an executable automated regression test that fails for the true root cause.',
      'Follow the Red-Green-Refactor cycle to ensure fixes are verifiable and permanent.',
      'Distinguish superficial symptom patching from genuine root-cause remediation.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm036l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-036-L02',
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
        title: 'Stack Overflow: How to create a Minimal, Reproducible Example',
        url: 'https://stackoverflow.com/help/minimal-reproducible-example',
        note: 'Industry standard guidelines for isolating defect triggers.',
      },
      {
        title: 'Andreas Zeller: Why Programs Fail — A Guide to Systematic Debugging',
        url: 'https://www.whyprogramsfail.com/',
        note: 'Foundational computer science textbook on scientific defect isolation and binary search minimization.',
      },
    ],
  },

  epigraph: {
    quote: 'If you cannot reproduce a defect in an automated test, you do not understand the bug. And if you do not understand the bug, you cannot be sure your fix actually resolved it.',
    citation: 'Systematic Debugging Principle',
  },

  why: {
    context:
      'When an issue is reported, junior developers often rush to edit the code immediately based on guesses or intuition ("Maybe if I add an if-check here?"). This "shotgun debugging" approach frequently introduces new secondary bugs while leaving the original root cause lurking in production.',
    importance:
      'Learning to methodically reproduce, isolate, and encode bugs into automated regression tests ensures you fix the actual defect once and prevent it from ever returning.',
    successCriteria: [
      'Reduce a complex bug report down to a minimal input that reliably reproduces the failure.',
      'Write a failing test that fails specifically due to the reported defect before modifying any code.',
      'Verify that the test transitions from Red (failing) to Green (passing) once the fix is implemented.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic unit testing structure (Arrange-Act-Assert).',
      'Using assertions to check expected values.',
    ],
    reassurance:
      'We treat debugging as an objective scientific investigation: hypothesize, construct a minimal test, observe the failure, apply the fix, and verify.',
  },

  sections: [
    {
      id: 'sec-reproduction-rule',
      title: '1. The Cardinal Rule: Reproduce Before Fixing',
      lead: 'Never modify production source code until you can reliably reproduce the defect.',
      paragraphs: [
        'The first step when receiving a bug report is NEVER opening the source file and typing code. The first step is: **Can I reproduce this behavior consistently?**',
        'If you cannot reproduce the bug:',
        '1. You cannot verify whether your proposed change fixed anything.',
        '2. You cannot distinguish a real fix from a lucky coincidence.',
        '3. You risk altering working code that other parts of the application depend upon.',
        'A bug that cannot be reproduced is a mystery; a bug that reproduces deterministically in a 5-line test is practically already solved.',
      ],
      keyTerms: [
        {
          term: 'Defect Reproduction',
          definition: 'The process of recreating the exact conditions, inputs, and environment required to trigger a reported software error on demand.',
        },
        {
          term: 'Regression Test',
          definition: 'A test added to a test suite specifically to verify that a fixed defect does not reappear in future software revisions.',
        },
      ],
    },
    {
      id: 'sec-mre-principles',
      title: '2. Constructing a Minimal Reproducible Example (MRE)',
      lead: 'Strip away every layer of complexity until only the irreducible bug trigger remains.',
      paragraphs: [
        'A bug report from a user might involve: "I clicked checkout on my cart of 14 items, entered a promo code, selected PayPal, and the page crashed with error 500."',
        'Does the bug require 14 items? Does it require PayPal? Does it require a web browser?',
        'To construct a **Minimal Reproducible Example (MRE)**, strip away variables one by one:',
        '1. **Remove UI**: Test the underlying calculation function directly in a script.',
        '2. **Minimize Data**: Does it crash with 1 item? Yes. Does it crash with a $0 item? Yes! Now you know the bug is about zero-dollar items, not checkout UI or PayPal.',
        '3. **Remove Dependencies**: Eliminate database queries or external API calls by substituting static mock inputs.',
      ],
      callout: {
        type: 'analogy',
        title: 'Diagnosing an Engine Noise',
        content:
          'If a car makes a strange rattle at 60 mph on the highway with the radio on and the air conditioner blasting, a good mechanic doesn’t replace the transmission on a hunch. They turn off the radio, turn off the AC, and test at different speeds to isolate the exact component vibrating.',
        limitation:
          'In rare race-condition or multi-threaded timing bugs, stripping background load can occasionally mask the timing window; in such cases, stress harnesses are needed.',
      },
    },
    {
      id: 'sec-red-green-regression',
      title: '3. The Red-to-Green Regression Workflow',
      lead: 'Turn the reproduction into a permanent test that fails before the fix and passes after.',
      paragraphs: [
        'Once you have isolated the minimal trigger, encode it into an automated unit test following the **Red-Green cycle**:',
        '1. **Red**: Run the new test against the CURRENT unmodified codebase. It MUST fail! Furthermore, verify that it fails with the EXACT expected failure message (not an unrelated setup error or missing import).',
        '2. **Fix**: Implement the minimal, clean code change that addresses the root cause.',
        '3. **Green**: Re-run the test. It must now pass cleanly.',
        '4. **Verify Baseline**: Run the ENTIRE test suite to guarantee your fix did not break any existing features (zero regressions).',
        '5. **Commit the Test**: Keep the new test in the repository permanently. It stands guard forever against future developers inadvertently reintroducing the bug.',
      ],
      codeBlocks: [
        {
          language: 'javascript',
          code: `// Bug report: formatCurrency(0) returns "" instead of "$0.00"

// Step 1: Write the failing regression test FIRST:
function testZeroCurrencyFormatting() {
  const result = formatCurrency(0);
  console.assert(result === "$0.00", \`Expected "$0.00" but got "\${result}"\`);
}

// Running this against buggy code fails (Red):
// Assertion failed: Expected "$0.00" but got ""

// Step 2: Inspect buggy function:
// function formatCurrency(amount) {
//   if (!amount) return ""; // ❌ Bug: 0 is falsy!
//   return \`$\${amount.toFixed(2)}\`;
// }

// Step 3: Implement root-cause fix:
function formatCurrency(amount) {
  if (typeof amount !== "number" || Number.isNaN(amount)) return "";
  return \`$\${amount.toFixed(2)}\`;
}

// Step 4: Re-run test -> Passes cleanly (Green)!
testZeroCurrencyFormatting();`,
          caption: 'Complete Red-to-Green regression reproduction workflow.',
        },
      ],
    },
    {
      id: 'sec-root-cause-vs-patch',
      title: '4. Root Cause vs. Superficial Symptom Patching',
      lead: 'Fix the flaw in the logic, not just the specific input string mentioned in the report.',
      paragraphs: [
        'A user reports: "When I enter the username \'admin\', the profile page crashes."',
        'A superficial patch adds: `if (username === "admin") return specialCase;`. This is symptom patching: it masks one instance without understanding why `"admin"` caused a failure (perhaps because the code checked `user[username]` and collided with `Object.prototype` methods).',
        'A root-cause fix investigates why `"admin"` failed, identifies the prototype property collision, and replaces the object lookup with `Object.hasOwn()` or a `Map`. A root-cause fix protects all reserved keywords, not just the one reported by the user.',
      ],
    },
  ],

  workedExample: {
      id: 'ex-cm036-l02-off-by-one-repair',
      title: 'Isolating a Truncated Pagination Bug',
      context: 'Users report that the last item on the last page of search results is always missing.',
      scenario: 'Function paginate(items, page, pageSize) omitted item 10 when items had 10 items and pageSize was 10.',
      steps: [
        {
          stepNumber: 1,
          title: 'Reproduce with minimal inputs',
          action: 'Create test array of 10 numbers [1..10]',
          explanation: 'pageSize = 10, page = 0. Expected length: 10.',
          codeOrStructure: 'const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];\nconst result = paginate(items, 0, 10);',
          expectedOutcome: 'result.length was 9 (missing 10)',
        },
        {
          stepNumber: 2,
          title: 'Encode as failing regression test',
          action: 'Assert result includes last item 10',
          explanation: 'The test fails cleanly with: Expected 10 items, got 9.',
          codeOrStructure: 'console.assert(result.length === 10, "Should return 10 items");\nconsole.assert(result.includes(10), "Should include item 10");',
          expectedOutcome: 'Confirmed Red state',
        },
        {
          stepNumber: 3,
          title: 'Fix slice boundary and verify Green',
          action: 'Change slice(start, end - 1) to slice(start, end)',
          explanation: 'Removed accidental minus-one on exclusive slice bound.',
          codeOrStructure: 'const end = start + pageSize;\nreturn items.slice(start, end);',
          expectedOutcome: 'Test passes (Green); all other tests pass',
        },
      ],
      takeaway: 'Isolating the boundary slice in a 10-item test exposed the exact off-by-one error immediately.',
    },

  misconceptions: [
    {
      id: 'misc-cm036-l02-fix-then-test',
      misconception: 'It is faster to fix the bug first and then write a test to prove it works.',
      reality: 'If you write the test after fixing the code, you cannot be sure the test was capable of failing in the first place! The test might be passing vacuously due to a flaw in the test itself.',
      whyItMatters: 'Always run the test in the failing (Red) state before applying the fix.',
    },
    {
      id: 'misc-cm036-l02-delete-test-after-fix',
      misconception: 'Once the bug is fixed, the reproduction test is no longer needed and can be deleted.',
      reality: 'Bugs have a notorious tendency to resurface when future refactorings occur. The regression test must remain in the test suite permanently.',
      whyItMatters: 'Deleting regression tests invites old bugs to return unnoticed.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm036-l02',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Verifying the Red Phase of TDD',
    prompt:
      'You are assigned to fix a bug where `calculateTax(100, "CA")` returns `0` instead of `7.25`. You write a new unit test for this case. You run the test against the current, unmodified codebase, and the test passes green with zero errors! What does this indicate?',
    options: [
      {
        id: 'opt-a',
        text: 'The test is flawed or not executing properly; a valid regression test MUST fail when run against the buggy codebase before the fix is applied.',
        isCorrect: true,
        explanation:
          'Correct! If your new test passes on the buggy code, the test is either not actually asserting the right condition, testing the wrong function, or passing vacuously. You must see the test fail (Red) for the correct reason before you can trust it to verify a fix.',
      },
      {
        id: 'opt-b',
        text: 'The bug fixed itself automatically in memory.',
        isCorrect: false,
        explanation: 'Incorrect: Software does not fix itself; an unexpected green test indicates a broken or trivial test.',
      },
      {
        id: 'opt-c',
        text: 'You can immediately close the bug ticket because the test passed.',
        isCorrect: false,
        explanation: 'Incorrect: Closing tickets based on invalid tests that never exercised the bug causes customer escalations.',
      },
      {
        id: 'opt-d',
        text: 'The test runner is running in production mode.',
        isCorrect: false,
        explanation: 'Incorrect: Test assertions behave identically regardless of environment mode.',
      },
    ],
    hint: 'If a test is designed to catch a bug, what MUST happen when run against code that currently has that bug?',
    evidenceNote: 'Checks understanding of the mandatory Red phase in defect reproduction.',
    version: '1.0.0',
    answerKeyRevision: 'cm036l02-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm036-l02',
    title: 'Independent Practice: Isolating a Shopping Cart Crash',
    scenario:
      'A user reports: "I added 3 items to my cart, applied promo code \'FALL50\', clicked checkout, but then when I removed the second item, the subtotal displayed NaN and crashed the screen!"\n\nCode under investigation:\n```javascript\nfunction recalculateCart(items, discountRate = 0) {\n  let total = 0;\n  for (let i = 0; i <= items.length; i++) {\n    total += items[i].price;\n  }\n  return total * (1 - discountRate);\n}\n```',
    prompt:
      'What is the Minimal Reproducible Example and root cause of this crash?',
    options: [
      {
        id: 'p-opt-a',
        text: 'MRE: `recalculateCart([{ price: 10 }])`. Root Cause: The loop condition uses `<= items.length` instead of `< items.length`, causing `items[items.length]` to evaluate to `undefined`. `undefined.price` throws a fatal TypeError (or adds `undefined` resulting in `NaN`).',
        isCorrect: true,
        explanation:
          'Correct! The promo code, checkout button, and multiple items were all irrelevant distractions. An array with even 1 item reproduces the crash because the loop index exceeds bounds on the final iteration (i === items.length).',
      },
      {
        id: 'p-opt-b',
        text: 'MRE: Removing items requires a full database reload. Root cause: The network connection was lost when removing the second item.',
        isCorrect: false,
        explanation: 'Incorrect: The bug is a pure in-memory off-by-one loop error, completely independent of the network.',
      },
      {
        id: 'p-opt-c',
        text: 'MRE: The discount code "FALL50" must be passed as 0.50. Root cause: Strings cannot be subtracted.',
        isCorrect: false,
        explanation: 'Incorrect: The crash occurs inside the item loop before discountRate is even applied.',
      },
      {
        id: 'p-opt-d',
        text: 'MRE: An empty cart `[]`. Root cause: The function does not check if items is empty.',
        isCorrect: false,
        explanation: 'Incorrect: While an empty array also triggers it, the root cause is the `<=` loop boundary condition.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Isolates extraneous variables (UI, promo code, item removal) to identify minimal reproduction input.',
        'Identifies exact off-by-one boundary defect (i <= items.length).',
        'Explains how accessing out-of-bounds indices generates undefined property errors.',
      ],
      evidenceMethod: 'MRE construction and root-cause defect diagnosis',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies ability to isolate minimal reproduction cases and diagnose root causes.',
  },

  recap: {
    summaryPoints: [
      'Cardinal rule: Always reproduce the failure before modifying code.',
      'Construct a Minimal Reproducible Example (MRE) by stripping away UI, databases, and irrelevant inputs.',
      'Encode the bug into an automated unit test and verify that it fails (Red) for the right reason.',
      'Implement the root-cause fix and verify the test passes (Green).',
      'Keep the regression test in the test suite permanently to prevent future regressions.',
    ],
    deliberatePracticePrompt:
      'Take a function with a known bug (e.g. an off-by-one error or missing null check). Write a 4-line test that reproduces it. Run the test and observe the failure. Fix the bug and watch the test turn green.',
    nextSuggestedOutcome: {
      id: 'CM-036-L03',
      title: 'Create an actionable bug report with expected versus actual behavior',
      status: 'Planned Outcome',
    },
  },
}
