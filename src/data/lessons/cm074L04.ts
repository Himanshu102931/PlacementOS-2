import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM074_L04: LessonDefinition = {
  metadata: {
    id: 'CM-074-L04',
    moduleId: 'CM-074',
    moduleTitle: 'Mock screening strategy',
    competencyId: 'APT-05',
    competencyTitle: 'Identify accommodations and test-condition limits',
    title: 'Testing Rights & Logistics: Navigating Accommodations, Proctoring, and Technical Constraints',
    family: 'Placement',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-074-L03',
        title: 'Strategic Assessment Pacing: Section Budgeting, The 3-Pass Triage, and Negative Marking',
        status: 'satisfied',
        detail: 'Assessment strategy and time budgeting.',
      },
    ],
    learningObjectives: [
      'Identify standard testing accommodations (extended time, screen-reader compatibility, specialized input devices, breaks).',
      'Navigate formal accommodation request procedures: application lead times (typically 2–4 weeks in advance) and provider documentation standards.',
      'Audit hardware, operating system, webcam, and network prerequisites for remote proctored screening platforms (e.g., HackerRank, Mercer Mettl, Pearson VUE).',
      'Recognize technical limitations and proctoring traps: secure browser lockdowns, dual-monitor bans, forbidden browser extensions, and virtual machine restrictions.',
      'Formulate defensive contingency plans for common examination hazards (power outages, router drops, browser freeze) using official appeal procedures.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm074l04-v2',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-074-L04',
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
        title: 'W3C Web Accessibility Initiative (WAI). Web Content Accessibility Guidelines (WCAG) 2.2',
        url: 'https://www.w3.org/WAI/standards-guidelines/wcag/',
        note: 'International standards for accessible software interfaces and assistive technology interoperability.',
      },
      {
        title: 'US Equal Employment Opportunity Commission (EEOC). Employment Tests and Selection Procedures',
        url: 'https://www.eeoc.gov/laws/guidance/employment-tests-and-selection-procedures',
        note: 'Legal and ethical frameworks governing reasonable accommodations in pre-employment screening assessments.',
      },
    ],
  },

  epigraph: {
    quote: 'Fairness in assessment does not mean forcing every mind into the identical mold; it means removing artificial barriers so true competence can shine.',
    citation: 'Educational Equity Principle',
  },

  why: {
    context:
      'Technical recruitment does not happen in a vacuum. It takes place across complex digital assessment platforms operating inside locked-down browser environments, often monitored by automated AI proctors and human webcams. For learners with physical, visual, motor, or cognitive disabilities, accessing reasonable accommodations is a recognized professional right.',
    importance:
      'Understanding testing logistics is essential for every candidate. Many technically brilliant students get disqualified before writing a single line of code due to unapproved background software, unrecognized browser extensions, dual-monitor flags, or unexpected Wi-Fi drops. Furthermore, knowing how and when to request legitimate accommodations ensures a level playing field for all developers.',
    successCriteria: [
      'State the procedure and timeline for requesting official testing accommodations.',
      'Check local hardware and software setup against common platform lockdown requirements.',
      'Prepare defensive backup measures for network or hardware failures during a remote assessment.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'General familiarity with browser-based assessment platforms (e.g., HackerRank, CodeSignal, Mettl).',
      'Basic hardware concepts: webcams, audio inputs, dual displays, network latency.',
    ],
    reassurance:
      'Accommodations are standard professional practices supported by law and corporate policy. Preparing your technical environment in advance eliminates stress on exam day.',
  },

  sections: [
    {
      id: 'sec-reasonable-accommodations',
      title: '1. Testing Accommodations: Rights, Types, and Procedures',
      lead: 'Reasonable accommodations ensure candidates are evaluated on technical ability, not disability barriers.',
      paragraphs: [
        'Assessment providers and employers offer formal accommodations to candidates with documented disabilities or medical conditions:',
        '1. **Common Accommodation Types**:',
        '   - **Extended Time (e.g., 1.5x or 2.0x time)**: For candidates with learning differences (dyslexia, ADHD) or motor processing needs.',
        '   - **Assistive Technology Compatibility**: Support for screen readers (NVDA, JAWS), screen magnifiers, or voice-to-text input.',
        '   - **Physical & Environmental Adjustments**: Ergonomic keyboards, specialized mice, permission to consume medical snacks/water, or scheduled rest breaks.',
        '2. **Request Timelines and Procedures**:',
        '   - Accommodations are **NEVER granted on the day of the exam**. Platforms require advance notice (typically **2 to 4 weeks before the test date**).',
        '   - Candidates submit documentation from a licensed healthcare or educational professional to the employer\'s recruiting coordinator or the testing vendor\'s accessibility desk.',
        '   - **Data Privacy & Boundaries**: Testing accommodations are confidential legal and educational processes. Candidates should never share medical diagnoses publicly or submit sensitive medical history directly into general recruitment forms; documentation must be submitted exclusively through official, secure accommodation channels specified by the employer or accredited testing agency.',
        '   - Every testing vendor (Mercer Mettl, HackerRank, Pearson VUE, CoCubes) has distinct, proprietary accommodation workflows. Treat provider-specific timelines as illustrative examples—always verify the specific provider\'s guidelines directly.',
      ],
    },
    {
      id: 'sec-proctoring-and-lockdowns',
      title: '2. Remote Proctoring Mechanics and Technical Traps',
      lead: 'Secure browser lockdown tools monitor system activity and enforce strict environment limits.',
      paragraphs: [
        'Remote hiring tests routinely use automated proctoring software (e.g., Safe Exam Browser, Mettl Secure Browser, Proctorio) that enforces strict system boundaries:',
        '- **Dual-Monitor Ban**: Most platforms strictly forbid external second monitors. Connecting an external HDMI display triggers an immediate automated lock-out flag.',
        '- **Background Processes & Extensions**: Browser extensions (ad blockers, grammar checkers, translation tools), background Discord/Slack apps, and clipboard managers are flagged as unauthorized aids. Disable all non-essential extensions before launch.',
        '- **Virtual Machines (VMs) & Screen Sharing**: Running the assessment inside a VM (VirtualBox, VMware) or having active screen-sharing software (Zoom, TeamViewer, AnyDesk) is treated as a severe violation.',
        '- **Webcam & Audio Thresholds**: Automated proctoring monitors facial presence and background noise. Ensure your room is well-lit, quiet, and that you do not look away from the screen for prolonged periods.',
      ],
      tables: [
        {
          id: 'tbl-cm074-l04-readiness-checklist',
          caption: 'Pre-Exam Technical Readiness Checklist',
          headers: ['System Component', 'Standard Platform Requirement', 'Common Failure Mode', 'Defensive Preparation'],
          rows: [
            ['Display / Monitor', 'Single built-in or primary monitor only', 'External display plugged in', 'Physically unplug all secondary cables'],
            ['Browser Extensions', 'Zero non-standard extensions active', 'Grammarly or translation bot injection', 'Use a clean, dedicated browser profile'],
            ['Internet Connectivity', 'Stable low-latency broadband (> 5 Mbps)', 'Wi-Fi router drops / unexpected outages', 'Verify if secondary network/hotspot is permitted under provider rules; keep wired Ethernet standby if possible'],
            ['Operating System', 'Genuine native OS (Windows / macOS / Linux)', 'Virtual machine or remote desktop', 'Boot directly into physical hardware'],
          ],
        },
      ],
    },
    {
      id: 'sec-technical-contingency-defenses',
      title: '3. Technical Disaster Recovery: The 3-Step Emergency Plan',
      lead: 'When equipment fails during an exam, calm defensive documentation is your best protection.',
      paragraphs: [
        'Even with careful preparation, power cuts or broadband drops happen. Follow this 3-step disaster protocol:',
        '1. **Step 1: Follow Provider Network Disconnect Protocol**: Before touching a smartphone or secondary device during an active webcam session, be cautious: many strict lockdown platforms treat phone handling or leaving the webcam frame as a major violation. Confirm whether mobile hotspots are permitted by the provider in advance. If permitted and already configured on your computer, switch networks without reaching for external devices; if prohibited, wait for reconnection or follow the platform\'s official offline recovery screen.',
        '2. **Step 2: Document the Outage Safely**: If the platform crashes or locks you out, take an immediate photo or short video showing the timestamped error screen and router indicator lights as evidence of technical failure.',
        '3. **Step 3: Contact Official Support Promptly**: Immediately contact the recruiter and platform support ticket portal with the photo evidence, candidate ID, and a neutral, professional summary of the technical interruption. Prompt official logging demonstrates good faith and preserves eligibility for a retest.',
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm074-l04-readiness-audit',
    title: 'Conducting a Pre-Flight Technical Environment Check',
    context: 'Preparing a home setup 24 hours before a campus recruitment drive.',
    scenario: 'Candidate Ananya is taking an online assessment tomorrow morning on a proctored platform. Conduct a pre-flight inspection of her equipment and identify any violations.',
    steps: [
      {
        stepNumber: 1,
        title: 'Inspect display and peripherals',
        action: 'Check monitor setup',
        explanation: 'Ananya has her laptop plugged into a 27-inch external monitor with the laptop lid closed. Violation risk! Some platforms reject clamshell mode or detect external video adapters. Safe fix: Use the primary display only and physically disconnect the HDMI cable.',
        codeOrStructure: 'Action: Disconnect external monitor',
        expectedOutcome: 'Single display verified',
      },
      {
        stepNumber: 2,
        title: 'Audit browser environment',
        action: 'Inspect active extensions',
        explanation: 'Ananya has 8 active Chrome extensions including an ad blocker and an AI grammar helper. Safe fix: Launch a fresh, dedicated guest profile or disable all extensions to prevent lockdown browser crash.',
        codeOrStructure: 'Action: Disable all extensions or use fresh profile',
        expectedOutcome: 'Zero extension conflicts',
      },
      {
        stepNumber: 3,
        title: 'Verify network redundancy and power',
        action: 'Test backup connection rules',
        explanation: 'Laptop is plugged into AC power. Ananya checks the employer guidelines regarding secondary connections. If authorized, she pairs her backup hotspot on the computer beforehand so no external phone handling is required during the session. If the exam policy strictly forbids mobile devices in the room, she sets up a wired Ethernet fallback instead.',
        codeOrStructure: 'Action: Verified AC power + compliant network contingency',
        expectedOutcome: 'Safe, policy-compliant redundancy established',
      },
    ],
    takeaway: 'Conducting a pre-flight audit 24 hours in advance eliminates technical disqualifications and reduces pre-exam anxiety.',
  },

  misconceptions: [
    {
      id: 'misc-cm074-l04-accommodations-unfair',
      misconception: 'Accommodations give certain students an unfair advantage over others.',
      reality: 'Accommodations are designed by occupational and educational experts to remove structural barriers, not to lower standards. A candidate with dyslexia receives extra time to read the prompt, but must solve the exact same algorithmic problem with the exact same rigor.',
      whyItMatters: 'Recognizing testing equity fosters an inclusive and professional engineering culture.',
    },
    {
      id: 'misc-cm074-l04-ask-day-of-test',
      misconception: 'You can request accommodations or extra time from the proctor right when the test starts.',
      reality: 'Proctors do not have administrative authority to alter test parameters on the fly. All accommodations must be formally approved weeks in advance through official vendor and recruiter channels.',
      whyItMatters: 'Waiting until test day guarantees the accommodation request will be denied.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm074-l04',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Official Accommodation Request Timelines',
    prompt:
      'A student with a documented visual impairment requires screen-magnification software and 1.5x extended time for an upcoming campus placement drive scheduled for October 30th. When and how should the student submit their accommodation request?',
    options: [
      {
        id: 'opt-a',
        text: 'At least 2 to 4 weeks before the exam (early October), by contacting the campus placement coordinator and the testing vendor\'s accessibility desk with formal professional documentation.',
        isCorrect: true,
        explanation:
          'Correct! Accommodations require administrative review, legal verification, and custom technical configuration on the assessment platform. Submitting 2 to 4 weeks in advance ensures the testing vendor has time to verify documentation and configure the candidate\'s profile before the exam date.',
      },
      {
        id: 'opt-b',
        text: 'On the morning of the exam (October 30th), by typing a message in the proctor chat window.',
        isCorrect: false,
        explanation: 'Incorrect: Remote proctors cannot alter timer settings or software allowances during an active live test.',
      },
      {
        id: 'opt-c',
        text: 'Accommodations are not allowed on technical recruitment tests.',
        isCorrect: false,
        explanation: 'Incorrect: Testing accommodations are legally recognized and supported by all major assessment providers.',
      },
      {
        id: 'opt-d',
        text: 'After completing the exam, by sending an email explaining why the score was low.',
        isCorrect: false,
        explanation: 'Incorrect: Accommodations cannot be applied retroactively to an already-completed test.',
      },
    ],
    hint: 'Does setting up specialized test parameters require advance administrative review or can a proctor do it on the fly?',
    evidenceNote: 'Verifies knowledge of official advance accommodation request timelines and procedures.',
    version: '1.0.0',
    answerKeyRevision: 'cm074l04-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm074-l04',
    title: 'Independent Practice: Proctoring Environment Troubleshooting',
    scenario:
      'Five minutes into a high-stakes campus placement exam, a candidate\'s screen suddenly turns red with a warning: *"UNAUTHORIZED BACKGROUND PROCESS DETECTED: SCREEN CAPTURE / SHARING DETECTED. TEST TERMINATION IN 60 SECONDS."*\n\nThe candidate is not cheating, but forgot that their team communication software (Slack/Discord) and a screen recorder were running in the system tray.',
    prompt:
      'What should the candidate do immediately to avoid permanent automated disqualification?',
    options: [
      {
        id: 'p-opt-a',
        text: 'Immediately open Task Manager / Activity Monitor, force-kill all background communication and recording processes, ensure no secondary monitors or virtual devices exist, return to the browser, and alert support if locked.',
        isCorrect: true,
        explanation:
          'Correct! Secure lockdown browsers continuously scan the process table for known screen-sharing, recording, and communication utilities. Force-closing the offending process immediately clears the warning threshold before the 60-second termination countdown expires.',
      },
      {
        id: 'p-opt-b',
        text: 'Ignore the red warning and keep coding; proctor software warnings are always harmless false alarms.',
        isCorrect: false,
        explanation: 'Incorrect: The system will automatically terminate the test and flag the candidate for disciplinary review when the timer expires.',
      },
      {
        id: 'p-opt-c',
        text: 'Unplug the computer from the wall to reset the hardware.',
        isCorrect: false,
        explanation: 'Incorrect: Powering down abruptly marks the session as an unverified crash or intentional disconnect.',
      },
      {
        id: 'p-opt-d',
        text: 'Open a new browser tab to search how to disable the proctor software.',
        isCorrect: false,
        explanation: 'Incorrect: Attempting to open a new tab in a locked-down browser is a severe violation that triggers immediate session cancellation.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Identifies background screen-sharing/recording tools as the root cause of the lockdown violation.',
        'Executes immediate process termination to resolve the security flag within the grace period.',
        'Avoids prohibited actions (opening new tabs, power cycling).',
      ],
      evidenceMethod: 'Proctoring violation diagnosis and immediate remediation verification',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies defensive handling of automated proctoring alerts and environment compliance.',
  },

  recap: {
    summaryPoints: [
      'Reasonable accommodations (extended time, screen readers, ergonomic devices) must be requested in advance (typically 2–4 weeks) with official documentation through secure channels.',
      'Always verify the specific accommodation and proctoring policies of the testing vendor (Mettl, HackerRank, Pearson VUE) and employer.',
      'Lockdown browsers prohibit dual monitors, background communication apps, unapproved extensions, and virtual machines.',
      'Prepare defensive technical redundancies: verify single-monitor setup, ensure AC power, and follow official policy regarding secondary connections.',
      'If a technical glitch occurs, safely document the timestamped error screen and alert official recruiter support promptly.',
    ],
    deliberatePracticePrompt:
      'Perform a 5-minute audit of your computer: check your system tray for background apps, disconnect secondary displays, and test connecting to your mobile hotspot.',
    nextSuggestedOutcome: {
      id: 'CM-001-L01',
      title: 'Review Foundations: File and Device Literacy',
      status: 'Curriculum Complete',
    },
  },
}
