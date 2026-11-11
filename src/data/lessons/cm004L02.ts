import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM004_L02: LessonDefinition = {
  metadata: {
    id: 'CM-004-L02',
    moduleId: 'CM-004',
    moduleTitle: 'Documentation and reliable search',
    competencyId: 'DIG-04',
    competencyTitle: 'Find and evaluate authoritative technical documentation and specifications',
    title: 'Comparing Claims with Original Sources and Version Dates',
    family: 'Foundations',
    level: 'Absolute Beginner',
    estimatedMinutes: 15,
    estimatedMinutesLabel: '12–15 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-004-L01',
        title: 'Finding and Navigating Official Technical Documentation',
        status: 'satisfied',
        detail: 'Assumes ability to locate primary documentation pages.',
      },
    ],
    learningObjectives: [
      'Evaluate technical claims by tracing them back to primary documentation and formal specifications.',
      'Explain how Semantic Versioning (SemVer: MAJOR.MINOR.PATCH) signals breaking API changes.',
      'Identify technical obsolescence in online tutorials by inspecting publication dates, changelogs, and deprecation notices.',
      'Audit code snippets from community forums for version compatibility before pasting into a codebase.',
      'Resolve conflicting technical advice by prioritizing the official release notes of the target runtime.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm004l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-004-L02',
      sourceDocumentRef: 'docs/research-baseline/02_SPECIFICATIONS/data/CURRICULUM_427_LEAF_OUTLINES.csv',
      authoringMethod: 'structured_manual',
      license: 'CC-BY-4.0 (Original Educational Material)',
      rightsAttribution: 'PlacementOS Curriculum Working Group',
    },
    lastReviewed: '2026-11-05',
    author: 'PlacementOS Curriculum Working Group',
    license: 'CC-BY-4.0 (Original Educational Material)',
    references: [
      {
        title: 'Semantic Versioning 2.0.0 (SemVer Specification)',
        url: 'https://semver.org/',
        note: 'The global industry standard for communicating breaking changes, features, and patches.',
      },
      {
        title: 'Python Software Foundation: What’s New in Python',
        url: 'https://docs.python.org/3/whatsnew/',
        note: 'The authoritative series of changelogs detailing version-by-version language evolution.',
      },
      {
        title: 'MDN Web Docs: Browser Compatibility Tables',
        url: 'https://developer.mozilla.org/',
        note: 'Cross-browser feature support tables tracking which version introduced or deprecated web APIs.',
      },
    ],
  },

  epigraph: {
    quote: 'Software advice has an expiration date. An answer that was brilliant in 2014 is frequently a critical vulnerability or syntax error today.',
    citation: 'Software Maintenance Maxim',
  },

  why: {
    context:
      'The internet is filled with archived technical advice that never disappears. A beginner copying a Python tutorial written in 2012 will encounter syntax errors because Python 2 was retired. Similarly, web development advice from 2016 recommends outdated frameworks. Learning to check version numbers and publication dates saves hundreds of hours of debugging frustration.',
    importance:
      'In professional software teams, upgrading dependencies and managing breaking changes is a core task. Developers who know how to read changelogs and compare version dates keep systems secure and modern.',
    successCriteria: [
      'Decode any Semantic Versioning tag into its breaking, feature, and bugfix implications.',
      'Locate the release date and changelog for a technical package or language feature.',
      'Determine whether a code snippet from a blog is compatible with your active runtime version.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Understanding of primary vs secondary documentation from CM-004-L01.',
      'Basic awareness that software receives updates over time.',
    ],
    reassurance:
      'Version tracking is straightforward once you know what the three numbers in `v3.12.1` mean. We walk through real-world examples step by step.',
  },

  sections: [
    {
      id: 'sec-semver-model',
      title: '1. Semantic Versioning (SemVer): The Contract of Change',
      lead: 'Software version numbers are not arbitrary labels; they form a formal communication contract.',
      paragraphs: [
        'Most modern software libraries follow **Semantic Versioning (SemVer)**, formatted as three numbers separated by dots: **MAJOR.MINOR.PATCH** (e.g., `2.4.1`).',
        '• **MAJOR (Breaking Changes)**: Incremented when incompatible API changes are made. Code written for version `1.x` may break or fail to compile when updated to version `2.0`. Example: Python 2 to Python 3 changed `print "hello"` from a statement to a function `print("hello")`.',
        '• **MINOR (Backwards-Compatible Features)**: Incremented when functionality is added in a backwards-compatible manner. Code written for `2.3` will continue to run seamlessly on `2.4`.',
        '• **PATCH (Backwards-Compatible Bug Fixes)**: Incremented when internal bug fixes or security patches are applied without adding new features or changing existing behavior. `2.4.1` fixes a bug in `2.4.0`.',
      ],
      keyTerms: [
        {
          term: 'Semantic Versioning (SemVer)',
          definition: 'A versioning convention using MAJOR.MINOR.PATCH to signal the nature of changes between software releases.',
        },
        {
          term: 'Breaking Change',
          definition: 'A modification to an API or programming language that invalidates existing consumer code, requiring manual refactoring.',
        },
        {
          term: 'Backwards Compatibility',
          definition: 'The property of a new software version to run code written for older versions without alteration.',
        },
      ],
      callout: {
        type: 'analogy',
        title: 'Analogy: The Electrical Wall Outlet',
        content:
          'Think of SemVer like power standards: A PATCH is replacing a worn copper screw inside the outlet (same shape, same power, safer). A MINOR update is adding a built-in USB-C charging slot next to the plug (all old plugs still work, but new devices have extra options). A MAJOR update is changing the physical plug shape from American two-prong to European round pins (old plugs physically will not fit without an adapter).',
        limitation:
          'In physical hardware, adapters can bridge plug shapes; in software, major version shifts often require refactoring core logic or rewriting libraries.',
      },
    },
    {
      id: 'sec-technical-obsolescence',
      title: '2. The Danger of Undated and Stale Technical Advice',
      lead: 'Search engines frequently index 10-year-old forum posts as top results without displaying dates.',
      paragraphs: [
        'A dangerous trap for beginners is copying code from an article without checking its date. Consider these common obsolescence traps:',
        '• **The Python 2 Trap**: Python 2 reached official End-of-Life (EOL) in January 2020. Thousands of tutorials still teach `raw_input()` (replaced by `input()` in Python 3), `dict.has_key()` (removed), and old ASCII string behaviors.',
        '• **Frontend Framework Shifts**: In React, tutorials before 2019 taught Class Components (`class MyComponent extends React.Component`). Modern React uses Function Components with Hooks (`useEffect`, `useState`). Mixing the two creates immense confusion.',
        '• **Security Vulnerabilities**: A tutorial from 2015 might show password hashing using MD5 or SHA-1, both of which are cryptographically broken today. Modern systems require salted bcrypt, Argon2, or PBKDF2.',
        'Always check the top or bottom of the article for "Published on" or "Last updated". If an article is more than three years old in a fast-moving ecosystem, assume the advice may be outdated until verified against current documentation.',
      ],
      keyTerms: [
        {
          term: 'End-of-Life (EOL)',
          definition: 'The date after which a software version no longer receives security updates, bug fixes, or official support.',
        },
        {
          term: 'Changelog',
          definition: 'A curated, chronologically ordered log of notable changes, fixes, and deprecations made in each release of a project.',
        },
      ],
    },
    {
      id: 'sec-reconciling-claims',
      title: '3. Reconciling Conflicting Advice: The 3-Step Verification Ladder',
      lead: 'When two tutorials disagree, use a structured verification procedure to find the truth.',
      paragraphs: [
        'When you find two conflicting recommendations online, follow this 3-step ladder:',
        '1. **Step 1: Check the Runtime Version**: Determine the exact version of the language or tool running on your machine (e.g. run `python --version` or `node -v` in your terminal).',
        '2. **Step 2: Consult the Official "What\'s New" or Migration Guide**: Navigate to the official documentation changelog for your target version. Check if the function mentioned was deprecated, renamed, or introduced in a specific release.',
        '3. **Step 3: Test in an Isolated Scratch REPL / Environment**: Run a minimal 2-line test script in your local environment. Do not guess or argue on forums; observe what the language interpreter actually executes.',
      ],
      keyTerms: [
        {
          term: 'Migration Guide',
          definition: 'An official document explaining the exact steps required to transition a codebase from an older major version to a newer one.',
        },
        {
          term: 'REPL (Read-Eval-Print Loop)',
          definition: 'An interactive programming environment where commands are evaluated immediately and the results returned to the user.',
        },
      ],
    },
  ],

  diagram: {
    id: 'dia-cm004-semver-ladder',
    type: 'ascii-flow',
    title: 'Figure 4.2 — Semantic Versioning and the Verification Ladder',
    caption:
      'SemVer structure (Major, Minor, Patch) and the three-step verification workflow for conflicting technical advice.',
    ariaLabel:
      'Diagram illustrating MAJOR.MINOR.PATCH structure, followed by a flow chart: Check Runtime Version -> Consult Official Changelog -> Run Minimal Test in REPL.',
    plateLabelEditorial: 'Plate 4.2 — Semantic Versioning Hierarchy and Source Verification Ladder',
  },

  workedExample: {
    id: 'ex-cm004-version-reconciliation',
    title: 'Worked Example: Resolving Conflicting String Formatting Advice in Python',
    context:
      'A student wants to format a string containing variables `name = "Aria"` and `score = 95`. Two different tutorials give conflicting advice.',
    scenario:
      'Tutorial A (written in 2011) says:\n`message = "Hello %s, your score is %d" % (name, score)`\n\nTutorial B (written in 2024) says:\n`message = f"Hello {name}, your score is {score}"`\n\nThe student needs to know which to use in Python 3.12.',
    steps: [
      {
        stepNumber: 1,
        title: 'Check Publication Dates',
        action: 'Inspect article metadata',
        explanation:
          'Tutorial A was published 13 years ago. Tutorial B was published recently.',
        expectedOutcome: 'Immediate presumption of modernity favors Tutorial B.',
      },
      {
        stepNumber: 2,
        title: 'Check the Official Python Changelog (What’s New in Python 3.6)',
        action: 'Search official docs: `site:docs.python.org/3 "Formatted string literals"`',
        explanation:
          'Official Python 3.6 release notes announce PEP 498: Formatted string literals (f-strings). The documentation describes f-strings as the modern, readable, and computationally efficient standard for string formatting.',
        expectedOutcome: 'Confirmed: f-strings were added in Python 3.6 and are fully supported in Python 3.12.',
      },
      {
        stepNumber: 3,
        title: 'Evaluate Backwards Compatibility',
        action: 'Check status of `%` formatting',
        explanation:
          'The official documentation notes that old `%` formatting is legacy syntax retained for legacy compatibility, but f-strings are preferred for all new code.',
        expectedOutcome: 'Decision: Adopt Tutorial B (`f"..."`) as the modern canonical standard.',
      },
    ],
    takeaway:
      'By checking publication dates and consulting official release notes, the student avoided writing legacy code from 2011.',
  },

  misconceptions: [
    {
      id: 'misc-cm004-2-1',
      misconception: 'Software updates only add new features; old code will always work indefinitely.',
      reality:
        'Major version updates regularly remove deprecated functions to eliminate technical debt and patch security vulnerabilities. Code that is not maintained will eventually break.',
      whyItMatters:
        'Understanding breaking changes prepares engineers to plan and test dependency upgrades systematically.',
    },
    {
      id: 'misc-cm004-2-2',
      misconception: 'If a tutorial worked for someone in a 2015 YouTube video, it will work on my computer today.',
      reality:
        'The speaker in the video was running software versions that existed in 2015. Libraries, operating systems, compilers, and dependencies have undergone multiple major revisions since then.',
      whyItMatters:
        'Assuming video tutorials are timeless leads to hours wasted trying to configure outdated tooling.',
    },
    {
      id: 'misc-cm004-2-3',
      misconception: 'Semantic version `2.10.0` is older than `2.9.0` because 10 is mathematically a decimal.',
      reality:
        'SemVer components are independent integers, not decimal fractions! 10 is greater than 9. Therefore, version 2.10.0 is newer than version 2.9.0.',
      whyItMatters:
        'Treating version numbers as decimals causes developers to misunderstand release chronologies.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm004-l02',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-05',
    title: 'Guided Understanding Check: Semantic Versioning and Breaking Changes',
    prompt:
      'A software library updates its release from version `2.4.3` to version `3.0.0`. According to the rules of Semantic Versioning (SemVer), what must a developer expect when updating their project to this new release?',
    options: [
      {
        id: 'opt-a',
        text: 'The update contains only minor internal bug fixes and is guaranteed to be 100% backwards-compatible with zero code changes required.',
        isCorrect: false,
        explanation:
          'Incorrect: Bug fixes increment the PATCH number (e.g. from 2.4.3 to 2.4.4), not the MAJOR number.',
      },
      {
        id: 'opt-b',
        text: 'The update introduces breaking API changes that may require modifying existing code before the project will run successfully.',
        isCorrect: true,
        explanation:
          'Correct! An increment in the MAJOR version number (from 2.x to 3.0.0) formally signals incompatible API changes that are not backwards-compatible.',
      },
      {
        id: 'opt-c',
        text: 'The library was rewritten in a different programming language.',
        isCorrect: false,
        explanation:
          'Incorrect: SemVer reflects API compatibility; it does not indicate language changes.',
      },
      {
        id: 'opt-d',
        text: 'The update is an experimental alpha release that should never be installed.',
        isCorrect: false,
        explanation:
          'Incorrect: Major releases are production releases that follow formal testing and migration cycles.',
      },
    ],
    hint: 'Focus on which number changed: Major, Minor, or Patch? What does changing the first number mean for your existing code?',
    evidenceNote:
      'Formative understanding check. Evaluates learner ability to interpret Semantic Versioning changes.',
  },

  independentPractice: {
    id: 'prac-cm004-l02',
    version: '1.0.0',
    rubricRevision: '2026-11-05',
    title: 'Independent Practice: Diagnosing Deprecated Tutorial Code',
    scenario:
      'A student is building a file-processing script in Python 3.12. They find a tutorial online from 2014 that processes dictionary keys using this snippet:\n```python\nif data.has_key("user_id"):\n    print "User exists: " + data["user_id"]\n```\nWhen the student runs this code in Python 3.12, the interpreter terminates immediately with:\n`AttributeError: \'dict\' object has no attribute \'has_key\'` and a syntax error on `print`.',
    prompt:
      'Explain why this code failed in Python 3.12 by referencing historical language version changes, and provide the modern, canonical Python 3 equivalent.',
    options: [
      {
        id: 'p-opt-a',
        text: 'The code failed because it was written for Python 2. In Python 3, `has_key()` was removed in favor of the `in` operator (`if "user_id" in data:`), and `print` was changed from a statement to a built-in function requiring parentheses (`print(f"User exists: {data[\'user_id\']}")`).',
        isCorrect: true,
        explanation:
          'Correct! Python 3 made major breaking changes: `dict.has_key()` was permanently deprecated and removed, replaced by the idiomatic `in` keyword. Additionally, `print` became a function `print(...)`. The tutorial code was obsolete.',
      },
      {
        id: 'p-opt-b',
        text: 'The code failed because Python dictionaries cannot store keys named "user_id". Renaming the key to "id" fixes the error.',
        isCorrect: false,
        explanation:
          'Incorrect: Dictionaries can use any hashable object (including any string) as a key.',
      },
      {
        id: 'p-opt-c',
        text: 'The code failed because Python 3.12 disabled all dictionary lookups for security reasons.',
        isCorrect: false,
        explanation:
          'Incorrect: Dictionaries are the core data structure of Python and remain fully enabled.',
      },
      {
        id: 'p-opt-d',
        text: 'The code failed because the student forgot to import the `has_key` library using `import has_key`.',
        isCorrect: false,
        explanation:
          'Incorrect: There is no `has_key` module; the method was a built-in dict method in Python 2 that was completely removed in Python 3.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Identifies the discrepancy between Python 2 legacy syntax and Python 3 runtime requirements.',
        'Explains the removal of `has_key()` in favor of the `in` keyword.',
        'Explains the transition of `print` from statement to function.',
      ],
      evidenceMethod: 'Unfamiliar worked response with historical versioning analysis rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Session-evaluated formative practice. Measures real-world debugging of version-mismatched legacy tutorial code.',
  },

  recap: {
    summaryPoints: [
      'Semantic Versioning (MAJOR.MINOR.PATCH) is a formal contract communicating breaking changes vs safe upgrades.',
      'A change in the MAJOR version number indicates breaking changes that may require code refactoring.',
      'Technical advice online has an expiration date; always inspect publication dates and changelogs.',
      'Check your runtime version first before testing online code snippets.',
      'When advice conflicts, the official "What\'s New" changelog and a minimal local test script reveal the truth.',
    ],
    deliberatePracticePrompt:
      'Open your terminal or command prompt. Run `python --version` (or `node -v` / `git --version`). Write down the exact version number. Identify which part is the Major, Minor, and Patch release.',
    nextSuggestedOutcome: {
      id: 'CM-004-L03',
      title: 'Verify an AI-generated instruction without trusting it blindly',
      status: 'Planned Outcome',
    },
  },
}
