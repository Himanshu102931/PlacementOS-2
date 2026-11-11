import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM050_L01: LessonDefinition = {
  metadata: {
    id: 'CM-050-L01',
    moduleId: 'CM-050',
    moduleTitle: 'Requirements and SDLC',
    competencyId: 'CS-12',
    competencyTitle: 'Elicit requirements and identify acceptance criteria',
    title: 'Software Requirements: User Stories, Acceptance Criteria, and Observable Specifications',
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-036-L03',
        title: 'Create an actionable bug report with expected versus actual behavior',
        status: 'satisfied',
        detail: 'Expected vs. actual behavior and reproduction steps.',
      },
      {
        id: 'CM-037-L01',
        title: 'Write a README with setup and reproduction steps',
        status: 'satisfied',
        detail: 'Clear technical documentation.',
      },
    ],
    learningObjectives: [
      'Distinguish between user needs, requirements, technical constraints, and implementation decisions.',
      'Format user requirements using the standard User Story structure: As a [role], I want [goal], so that [benefit].',
      'Author testable, observable Acceptance Criteria using the Given-When-Then (Gherkin) framework.',
      'Differentiate functional requirements (what the system does) from non-functional requirements (how the system behaves: performance, accessibility, security).',
      'Audit requirement statements for ambiguity, untestability, and premature implementation assumptions.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm050l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-050-L01',
      sourceDocumentRef: 'docs/research-baseline/02_SPECIFICATIONS/data/CURRICULUM_427_LEAF_OUTLINES.csv',
      authoringMethod: 'structured_manual',
      license: 'CC-BY-4.0 (Original Educational Material)',
      rightsAttribution: 'PlacementOS Curriculum Working Group',
    },
    lastReviewed: '2026-11-10',
    author: 'PlacementOS Curriculum Working Group',
    license: 'CC-BY-4.0 (Original Educational Material)',
    references: [
      {
        title: 'Cohn, Mike. User Stories Applied: For Agile Software Development',
        url: 'https://www.mountaingoatsoftware.com/books/user-stories-applied',
        note: 'Foundational text on user story formulation, INVEST criteria, and acceptance criteria.',
      },
      {
        title: 'IEEE 29148-2018: Systems and software engineering — Life cycle processes — Requirements engineering',
        url: 'https://standards.ieee.org/ieee/29148/7107/',
        note: 'International standard for specifying unambiguous, verifiable, and observable software requirements.',
      },
    ],
  },

  epigraph: {
    quote: 'If you cannot write a test that unequivocally proves a requirement has been met, you have not written a requirement; you have written a wish.',
    citation: 'Software Quality Assurance Maxim',
  },

  why: {
    context:
      'Most software failures do not happen because engineers wrote buggy code; they happen because engineers built the completely wrong thing. When requirements are vague, conflicting, or untestable, developers waste weeks building features that do not satisfy users or fail in production.',
    importance:
      'The ability to translate vague stakeholder desires ("make the search fast and easy") into concrete, testable specifications with observable acceptance criteria is what separates professional software engineers from amateur coders.',
    successCriteria: [
      'Categorize statements as Requirement, Constraint, User Story, Acceptance Criterion, or Implementation Detail.',
      'Write a user story following the role-goal-benefit format.',
      'Define observable Acceptance Criteria using Given-When-Then.',
      'Identify and rewrite untestable, subjective adjectives (e.g. "user-friendly", "fast", "modern").',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic familiarity with automated tests and expected vs. actual outcomes from CM-036-L01 and CM-036-L03.',
    ],
    reassurance:
      'Requirements engineering is not bureaucratic red tape. It is simply the science of making sure everyone agrees on what "done" looks like before a single line of code is written.',
  },

  sections: [
    {
      id: 'sec-taxonomy-of-requirements',
      title: '1. The Requirements Taxonomy: Distinguishing Core Concepts',
      lead: 'Avoid confusing user needs, functional requirements, technical constraints, and implementation details.',
      paragraphs: [
        'In software development, five concepts are frequently conflated:',
        '1. **User Need (Problem)**: The fundamental human problem or desire (e.g. "Students lose track of upcoming interview deadlines").',
        '2. **User Story (Intent)**: A short, user-centric description of a feature: *As a [role], I want [action], so that [benefit]* (e.g. "As an applicant, I want to receive an email reminder 24 hours before an interview, so that I never miss an appointment").',
        '3. **Functional Requirement (Behavior)**: What the system MUST do (e.g. "The system shall send an automated notification to the user\'s registered email exactly 24 hours prior to the scheduled interview start time").',
        '4. **Technical Constraint (Boundary)**: A non-negotiable architectural boundary (e.g. "All emails must be delivered through the existing AWS SES gateway using TLS 1.3").',
        '5. **Implementation Decision (How)**: The specific code or tool choice (e.g. "Use a Celery background worker with Redis on Python 3.12"). Requirements should specify *what*, not dictate *how*.',
      ],
      keyTerms: [
        {
          term: 'User Story',
          definition: 'A concise, high-level statement expressing who wants a feature, what they want, and why they want it.',
        },
        {
          term: 'Acceptance Criteria',
          definition: 'A set of predefined, observable conditions that a software feature must satisfy to be accepted as complete.',
        },
      ],
    },
    {
      id: 'sec-acceptance-criteria-gherkin',
      title: '2. Acceptance Criteria and the Given-When-Then Format',
      lead: 'Acceptance criteria define the exact boundary between incomplete work and "Done".',
      paragraphs: [
        'How does a developer know when a feature is truly finished? Through **Acceptance Criteria (AC)**.',
        'Acceptance criteria must be **binary and observable**: a QA tester or automated test must be able to verify whether the condition passed or failed without asking the author.',
        'The gold standard format for acceptance criteria is **Given-When-Then** (BDD / Gherkin syntax):',
        '- **Given [Context]**: The initial state of the world before the action happens.',
        '- **When [Event]**: The specific action taken by the user or system.',
        '- **Then [Outcome]**: The observable, verifiable state change or output.',
      ],
      codeBlocks: [
        {
          language: 'markdown',
          code: `### User Story:
**As a** student applicant,
**I want** to upload my resume as a PDF file,
**So that** recruiters can review my qualifications in a standard format.

### Acceptance Criteria:
**Scenario 1: Successful PDF Upload**
- **Given** an authenticated student on the profile page,
- **When** the student selects a valid PDF file under 5 MB and clicks "Upload",
- **Then** the file is saved, a green "Upload Successful" toast appears, and the resume filename is displayed.

**Scenario 2: Rejecting Unsupported File Formats**
- **Given** an authenticated student on the profile page,
- **When** the student selects an image (.png) or Word document (.docx) and clicks "Upload",
- **Then** the system rejects the file, does NOT upload to storage, and displays error: "Only PDF files are accepted."

**Scenario 3: Rejecting Oversized Files**
- **Given** an authenticated student on the profile page,
- **When** the student selects a PDF file exceeding 5 MB (e.g. 6.2 MB),
- **Then** the upload is blocked and an error message states: "File size exceeds 5 MB limit."`,
          caption: 'User story accompanied by three observable Given-When-Then acceptance criteria.',
        },
      ],
    },
    {
      id: 'sec-eliminating-ambiguity',
      title: '3. Eliminating Ambiguous and Untestable Adjectives',
      lead: 'Subjective adjectives cannot be verified by automated tests or QA engineers.',
      paragraphs: [
        'A requirement stating: *"The dashboard search should be fast and user-friendly"* is **unacceptable**. What does "fast" mean? 10 milliseconds? 2 seconds? What does "user-friendly" mean?',
        'When writing requirements, eliminate subjective adjectives and replace them with measurable thresholds:',
        '- Replace "fast" with: *"Search query results shall render on screen within 200 ms of the user pressing Enter under a dataset of 100,000 records."*',
        '- Replace "user-friendly" with: *"The search input shall be reachable via keyboard Tab key, include an explicit aria-label, and support keyboard Escape dismissal."*',
        '- Replace "secure" with: *"Passwords must contain at least 12 characters, and all network requests must be transmitted over HTTPS."*',
      ],
      callout: {
        type: 'warning',
        title: 'The Anti-Adjective Rule',
        content:
          'Whenever you see words like "fast", "easy", "modern", "robust", or "seamless" in a requirement, stop immediately. Ask: "How will the test assertion measure this?" and convert the adjective into an observable number or behavioral state.',
      },
    },
  ],

  workedExample: {
    id: 'ex-cm050-l01-refactor-feature-spec',
    title: 'Transforming a Vague Feature Request into Observable Acceptance Criteria',
    context: 'A product manager sends a Slack message: "We need a password reset feature. Make it secure and send them a link."',
    scenario: 'Refactor this vague request into an engineering-grade user story with 3 distinct acceptance criteria.',
    steps: [
      {
        stepNumber: 1,
        title: 'Formulate the User Story',
        action: 'Identify role, goal, and benefit',
        explanation: 'Role: Registered user. Goal: Request a secure password reset link via email. Benefit: Regain access to my account if I forget my password.',
        codeOrStructure: 'As a registered user, I want to request a password reset email, so that I can regain access if I forget my password.',
        expectedOutcome: 'Clear user story establishing value and purpose',
      },
      {
        stepNumber: 2,
        title: 'Define Happy Path Acceptance Criterion',
        action: 'Write Given-When-Then for valid email',
        explanation: 'When a valid registered email is submitted, a cryptographically random single-use token valid for 15 minutes is generated and emailed.',
        codeOrStructure: 'Given a registered user with email "alice@example.com",\nWhen they submit "alice@example.com" on the Forgot Password form,\nThen a reset token expiring in 15 minutes is generated\n  And an email containing the reset link is dispatched.',
        expectedOutcome: 'Observable happy path criterion',
      },
      {
        stepNumber: 3,
        title: 'Define Security and Edge-Case Criteria',
        action: 'Address user enumeration and token expiration',
        explanation: 'To prevent username enumeration attacks, submitting an unregistered email must display the exact same generic success message without leaking account existence.',
        codeOrStructure: 'Given an unregistered email "unknown@example.com",\nWhen the email is submitted on the Forgot Password form,\nThen the system displays the identical generic message:\n  "If that email exists, a reset link was sent"\n  And dispatches NO email.',
        expectedOutcome: 'Observable security criterion preventing account enumeration',
      },
    ],
    takeaway: 'Convert vague feature wishes into specific Given-When-Then scenarios covering both happy paths and security edge cases.',
  },

  misconceptions: [
    {
      id: 'misc-cm050-l01-user-story-is-spec',
      misconception: 'A user story alone is a complete specification.',
      reality: 'A user story is merely an invitation to a conversation. Without detailed Acceptance Criteria, a user story leaves edge cases, validation rules, and error states unspecified.',
      whyItMatters: 'Coding directly from a one-sentence user story without agreed acceptance criteria guarantees rework and disputed deliverables.',
    },
    {
      id: 'misc-cm050-l01-constraints-in-stories',
      misconception: 'Acceptance criteria should specify internal database schemas and variable names.',
      reality: 'Acceptance criteria specify observable behaviors from the system\'s external boundary (inputs and outputs), not internal variable names or table column layouts.',
      whyItMatters: 'Specifying internal implementation in acceptance criteria prevents engineers from refactoring internal architecture without breaking requirements.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm050-l01',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Identifying Observable Acceptance Criteria',
    prompt:
      'Which of the following statements represents a **testable, observable Acceptance Criterion** rather than an ambiguous wish or implementation decision?',
    options: [
      {
        id: 'opt-a',
        text: '"The login system must be extremely secure and user-friendly."',
        isCorrect: false,
        explanation: 'Incorrect: "Extremely secure" and "user-friendly" are subjective, unmeasurable adjectives.',
      },
      {
        id: 'opt-b',
        text: '"Use a PostgreSQL B-Tree index on the user_email column."',
        isCorrect: false,
        explanation: 'Incorrect: This is an internal implementation decision, not an observable functional acceptance criterion.',
      },
      {
        id: 'opt-c',
        text: '"Given an authenticated user with an unpaid balance, when they click \'Download Certificate\', then the download is blocked and a modal dialog displays: \'Please clear your balance to access official certificates.\'"',
        isCorrect: true,
        explanation:
          'Correct! Follows Given-When-Then, specifies the exact initial state, the user action, and the concrete, observable system outcome (modal blocked with exact message). An automated integration test can immediately verify this.',
      },
      {
        id: 'opt-d',
        text: '"As a student, I want to download my certificate so that I can show my employer."',
        isCorrect: false,
        explanation: 'Incorrect: This is a User Story, not an Acceptance Criterion.',
      },
    ],
    hint: 'Look for the Given-When-Then structure that specifies exact observable inputs and outputs.',
    evidenceNote: 'Verifies ability to distinguish observable acceptance criteria from user stories and subjective wishes.',
    version: '1.0.0',
    answerKeyRevision: 'cm050l01-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm050-l01',
    title: 'Independent Practice: Writing Acceptance Criteria for an Account Deletion Feature',
    scenario:
      'You are specifying the "Delete Account" feature for a social learning platform under data privacy regulations (GDPR). The user story is: "As a registered learner, I want to delete my account, so that my personal data is permanently removed from the platform."',
    prompt:
      'Which set of acceptance criteria correctly provides testable, observable specifications covering confirmation, active subscriptions, and data erasure?',
    options: [
      {
        id: 'p-opt-a',
        text: `### Acceptance Criteria:
1. **Confirmation Prompt**: Given a learner on Settings, when they click "Delete Account", then a red modal dialog opens requiring them to type the exact word "DELETE" before the confirm button enables.
2. **Active Subscription Guard**: Given a learner with an active auto-renewing subscription, when they confirm account deletion, then deletion is paused and a message displays: "Please cancel your active subscription in Billing before deleting your account."
3. **Data Erasure**: Given a confirmed deletion without active subscriptions, when deletion completes, then user session cookies are cleared, personal email and name are wiped from the database, and the browser redirects to the landing page with toast: "Your account has been deleted."`,
        isCorrect: true,
        explanation:
          'Correct! Each scenario specifies the initial state (Given), user trigger (When), and concrete observable outcome (Then). It covers the destructive safety prompt, subscription edge-case guard, and post-deletion verification state.',
      },
      {
        id: 'p-opt-b',
        text: 'The deletion feature should be very fast, reliable, and modern.',
        isCorrect: false,
        explanation: 'Incorrect: Vague, unmeasurable adjectives with zero testability.',
      },
      {
        id: 'p-opt-c',
        text: 'Write an SQL DELETE FROM users WHERE id = user_id statement in Python using SQLAlchemy ORM.',
        isCorrect: false,
        explanation: 'Incorrect: This is an internal code implementation snippet, not a user-facing acceptance criterion.',
      },
      {
        id: 'p-opt-d',
        text: 'Allow users to delete their account whenever they want.',
        isCorrect: false,
        explanation: 'Incorrect: Circular repetition of the goal without any observable criteria or edge-case handling.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Defines clear Given-When-Then scenarios covering happy paths and constraint edge cases.',
        'Specifies observable user-interface and data outcomes without ambiguous adjectives.',
        'Distinguishes external system behavior from internal code implementation choices.',
      ],
      evidenceMethod: 'Requirements specification and acceptance criteria testability evaluation',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies mastery of authoring observable, unambiguous acceptance criteria.',
  },

  recap: {
    summaryPoints: [
      'Distinguish User Need (problem), User Story (goal), Requirement (behavior), and Constraint (boundary).',
      'Format user stories as: As a [role], I want [action], so that [benefit].',
      'Specify testable Acceptance Criteria using Given-When-Then (Gherkin format).',
      'Eliminate subjective adjectives ("fast", "modern", "user-friendly") in favor of measurable thresholds.',
    ],
    deliberatePracticePrompt:
      'Take a feature from an app you use daily (e.g. "Like a post"). Write one user story and two Given-When-Then acceptance criteria for it.',
    nextSuggestedOutcome: {
      id: 'CM-060-L03',
      title: 'Convert a simple recursion to iteration',
      status: 'Planned Outcome',
    },
  },
}
