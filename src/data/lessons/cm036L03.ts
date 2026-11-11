import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM036_L03: LessonDefinition = {
  metadata: {
    id: 'CM-036-L03',
    moduleId: 'CM-036',
    moduleTitle: 'Executable testing and diagnosis',
    competencyId: 'TOOL-03',
    competencyTitle: 'Write unit tests, reproduce defects, and author actionable bug reports',
    title: 'Authoring Actionable Defect Reports with Clear Reproduction Steps',
    family: 'Engineering',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-036-L01',
        title: 'Writing Small Deterministic Automated Unit Tests',
        status: 'satisfied',
        detail: 'Unit testing concepts and expected vs actual outcomes.',
      },
      {
        id: 'CM-036-L02',
        title: 'Reproducing, Isolating, and Minimizing Failing Test Cases',
        status: 'satisfied',
        detail: 'Minimal reproducible examples and defect isolation.',
      },
    ],
    learningObjectives: [
      'Contrast vague, un-actionable bug reports with professional, structured defect tickets.',
      'Document step-by-step reproduction sequences with explicit initial state and exact inputs.',
      'Articulate Expected Behavior versus Actual Behavior clearly without ambiguity.',
      'Attach essential diagnostic evidence: environment versions, commit hashes, stack traces, and console logs.',
      'Assign realistic severity and impact classifications based on business and user workflows.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm036l03-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-036-L03',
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
        title: 'Mozilla Developer Network: Writing Good Bug Reports',
        url: 'https://developer.mozilla.org/en-US/docs/MDN/Community/Contributing/Writing_good_bug_reports',
        note: 'Canonical open-source engineering standard for high-quality defect documentation.',
      },
      {
        title: 'Joel Spolsky: Painless Bug Tracking',
        url: 'https://www.joelonsoftware.com/2000/11/08/painless-bug-tracking/',
        note: 'Classic guide on the economics and engineering efficiency of clear bug reporting.',
      },
    ],
  },

  epigraph: {
    quote: 'The single most effective thing you can do to improve engineering velocity is write bug reports that can be reproduced on the first try without a follow-up meeting.',
    citation: 'Joel Spolsky, Painless Bug Tracking (2000)',
  },

  why: {
    context:
      'Engineers frequently waste hours chasing vague bug reports like "the export button is broken" or "profile doesn’t load on mobile". Without exact reproduction steps, environment details, and expected behavior, developers cannot reproduce the issue and end up closing tickets with "Cannot Reproduce", frustrating users and teammates alike.',
    importance:
      'Authoring structured, actionable bug reports is one of the highest-leverage communication skills in software engineering. A great bug report allows an engineer to reproduce, fix, and verify a defect in minutes.',
    successCriteria: [
      'Write a defect report containing Title, Environment, Steps to Reproduce, Expected Behavior, Actual Behavior, and Evidence.',
      'Identify missing critical fields in a poorly written bug ticket.',
      'Differentiate between Severity (technical impact on the system) and Priority (urgency of business remediation).',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Understanding of software environments (OS, browser, runtime versions).',
      'Basic error messages and stack traces.',
    ],
    reassurance:
      'We provide a standard markdown defect template used across top engineering teams that you can adapt for any project or bug tracker.',
  },

  sections: [
    {
      id: 'sec-actionable-anatomy',
      title: '1. The Anatomy of an Actionable Bug Report',
      lead: 'A professional defect report contains seven essential components.',
      paragraphs: [
        'An actionable bug report removes all guesswork. Any engineer on the team should be able to read the report and reproduce the exact error on their machine within 60 seconds.',
        'The seven required sections are:',
        '1. **Descriptive Title**: `[Component] Concise summary of failure under specific condition`.',
        '2. **Environment**: Operating System, browser/runtime version, screen width (if UI), and exact Git commit hash or app version.',
        '3. **Initial State / Prerequisites**: Clean database, specific user role (e.g. logged in as admin vs guest).',
        '4. **Steps to Reproduce**: A numbered list of concrete, literal actions.',
        '5. **Expected Behavior**: What the specification or design intended to happen.',
        '6. **Actual Behavior**: Exactly what happened instead, including verbatim error messages.',
        '7. **Diagnostic Evidence**: Raw stack traces, browser console errors, network payload snippets, or screenshots.',
      ],
      keyTerms: [
        {
          term: 'Actionable Bug Report',
          definition: 'A defect report containing sufficient precision, environment context, and numbered steps to allow immediate, independent reproduction without follow-up questions.',
        },
        {
          term: 'Expected vs. Actual',
          definition: 'The fundamental comparison in testing and defect reporting that defines what the software should have done versus what it actually did.',
        },
      ],
    },
    {
      id: 'sec-bad-vs-good-reports',
      title: '2. Case Study: Vague vs. Actionable Reports',
      lead: 'Compare a useless bug report with its professional, actionable counterpart.',
      paragraphs: [
        'Consider this common useless report: "Hey, saving settings is broken. It crashed when I changed my theme. Fix asap."',
        'Why this is useless:',
        '- Which settings? Which theme? Obsidian Dark or Editorial Night?',
        '- What does "crashed" mean? Did the browser tab freeze, display a white screen, or show an alert dialog?',
        '- On what device or browser? Desktop Chrome or iPhone Safari?',
        '- What was the console error?',
        'Now examine the professional rewrite below.',
      ],
      codeBlocks: [
        {
          language: 'markdown',
          code: `### [Settings] Selecting 'Editorial Night' theme crashes view on mobile viewport

**Environment:**
- Device: Pixel 7 / Android 14
- Browser: Mobile Chrome 124.0.6367.82
- Screen Width: 375px
- Git Commit: f953399 (v2.0.4)

**Prerequisites:**
- User is on fresh local state with default 'System' theme.

**Steps to Reproduce:**
1. Open http://localhost:5173/#/settings.
2. Scroll to the "Appearance & Design" section.
3. Tap the "Editorial Night" theme radio card.

**Expected Behavior:**
The application theme dynamically updates to dark editorial styling with #151413 background; the view remains interactive.

**Actual Behavior:**
The entire viewport turns white with an unhandled exception:
\`TypeError: Cannot read properties of undefined (reading 'accent')\`
Stack trace indicates ThemeContext.tsx:42 in applyPreset().

**Supporting Evidence:**
- Browser console error screenshot attached.
- Console error log: \`Uncaught TypeError: preset.tokens is undefined at applyTheme (theme.ts:88)\``,
          caption: 'Example of an exemplary, highly actionable bug report.',
        },
      ],
    },
    {
      id: 'sec-severity-vs-priority',
      title: '3. Severity vs. Priority',
      lead: 'Severity measures technical impact; Priority measures business urgency.',
      paragraphs: [
        'Engineers and project managers classify bugs along two independent dimensions:',
        '- **Severity**: How destructive is the bug technically?',
        '  - **Blocker / Critical**: Data loss, security breach, application crash with no workaround.',
        '  - **Major**: Core feature broken, but a clumsy workaround exists.',
        '  - **Minor**: Secondary feature glitch, edge case display bug.',
        '  - **Trivial**: Typo, misaligned 1px margin, cosmetic polish.',
        '- **Priority**: How urgently does the business need this fixed in the release cycle? (P0: Immediate hotfix, P1: Current sprint, P2: Next milestone, P3: Backlog).',
        'A typo on the homepage hero banner has low severity (cosmetic) but high priority (hurts brand credibility). A memory leak in an obscure admin tool used once a year has high severity (system crash) but low priority.',
      ],
    },
  ],

  workedExample: {
      id: 'ex-cm036-l03-triage',
      title: 'Triaging an Incomplete Bug Report',
      context: 'You receive a ticket: "Password reset link fails".',
      scenario: 'You need to ask targeted clarifying questions to make the ticket actionable before assigning it to an engineer.',
      steps: [
        {
          stepNumber: 1,
          title: 'Identify missing reproduction steps',
          action: 'Ask for the exact email and token payload',
          explanation: 'Did the link expire, was it clicked twice, or was it malformed?',
          codeOrStructure: 'Question: "What was the exact URL clicked, and had the 15-minute token expired?"',
          expectedOutcome: 'Reproduction context clarified',
        },
        {
          stepNumber: 2,
          title: 'Request HTTP status and console logs',
          action: 'Ask for network tab response',
          explanation: 'Did the server return 400 Bad Request, 404 Not Found, or 500 Server Error?',
          codeOrStructure: 'Question: "What HTTP status code was returned by POST /api/v1/auth/reset?"',
          expectedOutcome: 'Error tier identified (client vs server)',
        },
        {
          stepNumber: 3,
          title: 'Format into updated actionable ticket',
          action: 'Update ticket with verified steps and expected vs actual',
          explanation: 'Ticket now has full environment, steps, expected, and actual behavior.',
          codeOrStructure: 'Updated title: "[Auth] Expired password reset tokens display 500 Internal Error instead of 400 Expired message"',
          expectedOutcome: 'Ticket is immediately actionable',
        },
      ],
      takeaway: 'Triaging vague reports by identifying missing inputs transforms ambiguous complaints into solvable engineering tasks.',
    },

  misconceptions: [
    {
      id: 'misc-cm036-l03-actual-omission',
      misconception: 'Describing what you wanted (Expected Behavior) is enough; developers will figure out what happened.',
      reality: 'Without the exact Actual Behavior (including error messages, console logs, or visual state), developers cannot verify whether what they see on their machine is the same failure you experienced.',
      whyItMatters: 'Both Expected and Actual behaviors must be explicitly stated to establish the delta.',
    },
    {
      id: 'misc-cm036-l03-works-on-my-machine',
      misconception: 'If a developer cannot reproduce a bug on their machine, the user must be lying or incompetent.',
      reality: 'Subtle differences in browser versions, operating systems, screen resolutions, cookies, or database states are often the hidden trigger. Ask for environment details rather than dismissing reports.',
      whyItMatters: 'Dismissing reports without environment comparison causes critical bugs to reach production.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm036-l03',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Evaluating Defect Report Quality',
    prompt:
      'A QA tester files the following bug report:\n\n"Title: Search is broken\nDescription: I searched for Python and nothing showed up. Fix this immediately."\n\nWhat is the most critical information missing from this report that prevents an engineer from fixing it?',
    options: [
      {
        id: 'opt-a',
        text: 'Environment context (URL/view, browser version, commit), explicit reproduction steps (where was search typed?), and actual output (did it show a loading spinner, empty list, or crash?).',
        isCorrect: true,
        explanation:
          'Correct! The report omits which view search was attempted on (Navbar search? Topic catalog?), what browser was used, what network or console errors appeared, and whether an error was thrown. An engineer cannot reproduce this without guessing.',
      },
      {
        id: 'opt-b',
        text: 'The tester forgot to include their employee ID number.',
        isCorrect: false,
        explanation: 'Incorrect: Employee ID numbers are irrelevant to reproducing technical software defects.',
      },
      {
        id: 'opt-c',
        text: 'The tester should have fixed the code themselves before filing the report.',
        isCorrect: false,
        explanation: 'Incorrect: QA testers document defects; they are not required to implement the fix.',
      },
      {
        id: 'opt-d',
        text: 'Search keywords must be submitted in all capital letters.',
        isCorrect: false,
        explanation: 'Incorrect: Search functions should handle standard casing.',
      },
    ],
    hint: 'What specific technical details does an engineer need to open their computer and make the exact same error happen?',
    evidenceNote: 'Checks ability to identify missing critical components in poor defect reports.',
    version: '1.0.0',
    answerKeyRevision: 'cm036l03-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm036-l03',
    title: 'Independent Practice: Structuring a Regression Defect Ticket',
    scenario:
      'During automated testing of PlacementOS 2.0, you discover that clicking the "Restart Lesson" button on CM-001-L02 in mobile view (375px) clears the lesson completion status in localStorage, but fails to update the sidebar checkmark icon until the page is manually refreshed.',
    prompt:
      'Which defect report format is the most actionable and comprehensive according to professional engineering standards?',
    options: [
      {
        id: 'p-opt-a',
        text: `### [LessonView] Restart Lesson clears storage but does not reactively update syllabus checkmark without page refresh

**Environment:**
- Device / Viewport: Mobile emulation (375px x 667px)
- Browser: Chromium 124.0.0 / macOS 14.4
- Commit Hash: f953399 (main branch)

**Prerequisites:**
- Lesson CM-001-L02 is marked as completed (green checkmark visible in syllabus drawer).

**Steps to Reproduce:**
1. Navigate to http://localhost:5173/#/lesson/CM-001-L02.
2. Click the secondary "Restart Lesson" button at the bottom of the reader.
3. Confirm "Restart" in the confirmation modal.
4. Tap the mobile hamburger menu to open the syllabus drawer.

**Expected Behavior:**
The completion checkmark next to CM-001-L02 in the syllabus drawer should immediately disappear, reflecting the fresh uncompleted state.

**Actual Behavior:**
The checkmark icon remains visible in the syllabus drawer. Inspecting localStorage shows \`completed: false\`, but the drawer component failed to re-render until an explicit browser reload (F5).

**Evidence:**
- Video recording attached demonstrating lack of reactive re-render.
- React DevTools shows \`CourseSyllabus\` state did not receive the \`onRestart\` event broadcast.`,
        isCorrect: true,
        explanation:
          'Correct! Contains a specific component-scoped title, exact environment/viewport, prerequisites, numbered reproduction steps, clear Expected vs. Actual behavior, and pinpointed React DevTools diagnostic evidence.',
      },
      {
        id: 'p-opt-b',
        text: 'Title: Restart lesson bug. Description: Restart lesson didn\'t update the checkmark. Please check LessonReader.tsx.',
        isCorrect: false,
        explanation: 'Incorrect: Lacks environment, viewport, reproduction steps, expected behavior, and diagnostic evidence.',
      },
      {
        id: 'p-opt-c',
        text: 'Title: Mobile UI is completely broken. Description: The sidebar checkmarks are out of sync with localStorage.',
        isCorrect: false,
        explanation: 'Incorrect: Hyperbolic title ("completely broken") without steps to reproduce or expected vs actual comparison.',
      },
      {
        id: 'p-opt-d',
        text: 'Title: [Bug] Code fix needed in CourseSyllabus.tsx line 42.',
        isCorrect: false,
        explanation: 'Incorrect: A bug report describes the observable defect and steps to reproduce, not presumptive unverified line numbers.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Includes structured metadata: environment, viewport, commit SHA, and prerequisites.',
        'Provides numbered, sequential reproduction steps.',
        'Contrast Expected Behavior with Actual Behavior explicitly.',
        'Attaches diagnostic evidence (DevTools state, localStorage inspection).',
      ],
      evidenceMethod: 'Bug report specification analysis and actionable criteria audit',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies mastery of professional, actionable bug report documentation.',
  },

  recap: {
    summaryPoints: [
      'An actionable bug report allows any developer to reproduce the defect independently on the first try.',
      'The 7 required fields: Title, Environment, Prerequisites, Steps to Reproduce, Expected, Actual, and Evidence.',
      'Always contrast Expected Behavior (what was supposed to happen) with Actual Behavior (what happened).',
      'Attach raw evidence: error messages, stack traces, console logs, and minimal code snippets.',
      'Distinguish Severity (system destruction) from Priority (business urgency).',
    ],
    deliberatePracticePrompt:
      'The next time you encounter an unexpected error in your code, write out a 7-section bug report in markdown before attempting to fix it. Notice how describing the exact steps clarifies the root cause.',
    nextSuggestedOutcome: {
      id: 'CM-037-L01',
      title: 'Write a README with setup and reproduction steps',
      status: 'Planned Outcome',
    },
  },
}
