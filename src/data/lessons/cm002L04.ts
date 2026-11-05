import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM002_L04: LessonDefinition = {
  metadata: {
    id: 'CM-002-L04',
    moduleId: 'CM-002',
    moduleTitle: 'Editor, terminal and browser orientation',
    competencyId: 'DIG-02',
    competencyTitle: 'Inspect a webpage with browser developer tools',
    title: 'Inspecting Webpages with Browser Developer Tools',
    family: 'Foundations',
    level: 'Absolute Beginner',
    estimatedMinutes: 15,
    estimatedMinutesLabel: '12–15 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-002-L01',
        title: 'Distinguish editor, shell, runtime and browser',
        status: 'satisfied',
        detail: 'Recognizing the browser as the client-side document and application renderer.',
      },
    ],
    learningObjectives: [
      'Open browser Developer Tools using keyboard shortcuts and context menus.',
      'Inspect the Document Object Model (DOM) and live CSS styles using the Elements/Inspector panel.',
      'Differentiate between client-side in-memory DOM mutations and persistent changes to underlying source files.',
      'Observe network requests, responses, and HTTP status codes in the Network panel.',
      'Maintain security awareness by identifying Self-XSS social engineering traps and protecting session credentials.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm002l04-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-002-L04',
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
        title: 'Chrome DevTools Overview (Google Chrome Developers)',
        url: 'https://developer.chrome.com/docs/devtools/overview',
        note: 'Comprehensive documentation of the DOM Elements inspector, Console, and Network panels.',
      },
      {
        title: 'MDN Web Docs: What are browser developer tools?',
        url: 'https://developer.mozilla.org/en-US/docs/Learn/Common_questions/Tools_and_setup/What_are_browser_developer_tools',
        note: 'Cross-browser tutorial on inspecting HTML, CSS, debugging JavaScript, and reading logs.',
      },
    ],
  },

  epigraph: {
    quote: 'To the casual visitor, the web is a finished painting. To the developer, it is an open blueprint waiting to be inspected.',
    citation: 'The Open Web Manifesto',
  },

  why: {
    context:
      'When you look at a website in a browser, you see styled buttons, text, and images. But behind that presentation is a live Document Object Model (DOM), cascading stylesheets, network requests, and running JavaScript. Browser Developer Tools allow you to see and diagnose every part of a running web application.',
    importance:
      'Every web developer, QA engineer, and security analyst uses browser DevTools daily to debug layout glitches, inspect HTTP requests, verify accessibility, and profile page load speed.',
    successCriteria: [
      'Open DevTools on any browser using keyboard shortcuts or right-click Inspect.',
      'Locate and temporarily edit a heading or style rule in the Elements panel.',
      'Explain why refreshing the page reverts any edits made inside DevTools.',
      'Identify the danger of pasting unknown scripts into the DevTools Console.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic familiarity with browsing the web.',
      'Awareness that webpages are made of HTML (structure) and CSS (styling).',
    ],
    reassurance:
      'Inspecting and editing a webpage in your browser\'s DevTools changes only the temporary copy in your computer\'s memory. You cannot break the real website on the server, and a simple page refresh restores everything to normal.',
  },

  sections: [
    {
      id: 'sec-opening-devtools',
      title: '1. Opening Developer Tools and Core Panels',
      lead: 'Every modern web browser comes with a built-in suite of developer tools that can be toggled instantly.',
      paragraphs: [
        'To open Developer Tools in Chrome, Edge, Firefox, or Brave:\n- Press `F12` on Windows/Linux, or `Ctrl + Shift + I`.\n- On macOS, press `Cmd + Option + I`.\n- Alternatively, right-click on any element on any webpage and select **Inspect**.',
        'The developer interface is split into specialized tabs. The three most essential panels for beginners are:\n1. **Elements (or Inspector)**: Displays the live HTML tree and active CSS styling rules.\n2. **Console**: Displays JavaScript log messages, warnings, and errors, and lets you execute exploratory JavaScript commands.\n3. **Network**: Records every network request (HTML, CSS, images, API calls) sent between your browser and the remote server.',
      ],
      keyTerms: [
        {
          term: 'Developer Tools (DevTools)',
          definition: 'A suite of web authoring, debugging, and diagnostic tools built directly into modern web browsers.',
        },
        {
          term: 'Elements / Inspector Panel',
          definition: 'The DevTools panel that exposes the active Document Object Model (DOM) tree and CSS style declarations for inspection and live editing.',
        },
      ],
    },
    {
      id: 'sec-inspecting-elements',
      title: '2. Inspecting and Live-Editing the DOM',
      lead: 'DevTools lets you see the live Document Object Model and test styling changes in real time.',
      paragraphs: [
        'When a browser downloads an HTML file, it parses the tags into an in-memory tree called the **Document Object Model (DOM)**. The Elements panel displays this DOM hierarchy.',
        'You can double-click any text inside the Elements panel to change what is displayed on screen, or change a CSS property (such as `color: blue` to `color: red`) to preview styling tweaks instantly.',
        '**The Refresh Rule**: Because your edits take place exclusively in your browser\'s local RAM, refreshing the webpage immediately re-downloads the original code from the server, discarding your local experimental changes. To make changes permanent, you must edit the underlying source code files in your code editor.',
      ],
      keyTerms: [
        {
          term: 'Document Object Model (DOM)',
          definition: 'The live, in-memory tree representation of the HTML document constructed by the browser.',
        },
        {
          term: 'Live Client-Side Mutation',
          definition: 'An in-memory alteration of DOM elements or CSS properties within DevTools that affects only the current browser session until reload.',
        },
      ],
    },
    {
      id: 'sec-security-and-network',
      title: '3. Network Monitoring and DevTools Security',
      lead: 'DevTools provides deep insight into network activity, but requires disciplined security hygiene.',
      paragraphs: [
        'The **Network** panel logs all files requested by the page, their HTTP response codes (such as `200 OK` or `404 Not Found`), file sizes, and load times. This makes it easy to diagnose why an image is broken or a font failed to download.',
        '**Critical Security Warning: Self-XSS**: Malicious actors online often post social engineering messages like: *"Paste this script into your browser Console to unlock free coins or see someone\'s password."* This attack is called **Self-XSS (Self Cross-Site Scripting)**.',
        'Pasting untrusted JavaScript into your Console grants the script full access to your active session, including authentication cookies, authorization tokens, and personal profile data. Modern browsers even display a red warning banner in the Console: *"Stop! If someone told you to copy-paste something here... it is an attack."* Never paste unreviewed code into your developer console.',
      ],
      keyTerms: [
        {
          term: 'Self-XSS',
          definition: 'A social engineering exploit where a user is tricked into executing malicious JavaScript inside their own browser developer console.',
        },
        {
          term: 'Network Panel',
          definition: 'The DevTools tab that tracks and displays every HTTP/HTTPS transaction sent and received by the browser.',
        },
      ],
      callout: {
        type: 'analogy',
        title: 'The X-Ray Machine and Safety Protocol',
        content:
          'Browser DevTools is an X-ray machine and diagnostic stethoscope. It lets you see inside the patient (the webpage) to understand how the bones and organs are behaving. But you wouldn\'t let a stranger on the street hand you a syringe and inject unknown fluid into the patient. Never paste code from strangers into the Console.',
        limitation:
          'An X-ray only observes; DevTools actually lets you alter the live presentation in memory. However, those alterations vanish the second you reload the page.',
      },
    },
  ],

  diagram: {
    id: 'dia-cm002l04-devtools',
    title: 'Architecture of Browser Developer Tools Inspection',
    type: 'ascii-flow',
    content: `
+-------------------------------------------------------------+
|                     WEB BROWSER WINDOW                      |
|                                                             |
|  +-------------------------------------------------------+  |
|  | Rendered Webpage: [ Welcome to PlacementOS ]          |  |
|  +-------------------------------------------------------+  |
|  | DEVTOOLS WINDOW (F12 or Inspect)                      |  |
|  |  [ Elements ]    [ Console ]    [ Network ]           |  |
|  |  +------------+  +-----------+  +------------------+  |  |
|  |  | <h1>Title  |  | > log()   |  | GET /logo.png    |  |  |
|  |  | <p>Lead    |  | Uncaught  |  | Status: 200 OK   |  |  |
|  |  | color: red |  | SyntaxErr |  | Size: 14.2 KB    |  |  |
|  |  +------------+  +-----------+  +------------------+  |  |
|  |                                                       |  |
|  |  * Changes here alter local browser memory ONLY.       |  |
|  |  * Reloading (F5) restores server source files.       |  |
|  +-------------------------------------------------------+  |
+-------------------------------------------------------------+
`,
    caption: 'Figure: DevTools operates on live rendered structures in local client memory.',
  },

  workedExample: {
    id: 'ex-cm002l04-inspect',
    title: 'Worked Example: Diagnosing a Missing Button Style',
    context: 'A call-to-action button on a landing page appears with an unexpected gray background.',
    scenario: 'Developer inspects the button element in DevTools to identify which CSS rule takes precedence.',
    steps: [
      {
        stepNumber: 1,
        title: 'Right-Click and Inspect',
        action: 'Right-click the gray button and select Inspect.',
        explanation: 'DevTools opens with the `<button>` DOM node highlighted in the Elements tree.',
        codeOrStructure: '<button class="btn btn-primary">Start</button>',
        expectedOutcome: 'Button node selected in Elements panel.',
      },
      {
        stepNumber: 2,
        title: 'Review the Styles Subpanel',
        action: 'Observe computed CSS declarations.',
        explanation: 'A conflicting `.btn` rule with `background-color: gray` is overriding `.btn-primary`.',
        codeOrStructure: '.btn { background-color: gray; } /* higher specificity rule */',
        expectedOutcome: 'Culprit CSS rule identified.',
      },
      {
        stepNumber: 3,
        title: 'Test Live Style Fix',
        action: 'Uncheck the offending rule or add `background-color: #2563eb` inline.',
        explanation: 'Button turns blue immediately in browser memory.',
        codeOrStructure: 'element.style { background-color: #2563eb; }',
        expectedOutcome: 'Visual confirmation achieved before editing source files.',
      },
    ],
    takeaway: 'DevTools allows instant root-cause analysis and live visual experimentation without touching disk files.',
  },

  misconceptions: [
    {
      id: 'misc-cm002l04-1',
      misconception: 'Editing HTML in DevTools saves your changes to the server.',
      reality: 'DevTools alters only the in-memory Document Object Model (DOM) in your local browser tab. Reloading discards all edits.',
      whyItMatters: 'To make fixes permanent, you must copy your validated tweaks into the actual source code files.',
    },
    {
      id: 'misc-cm002l04-2',
      misconception: 'Pasting scripts into the Console is safe if the website is safe.',
      reality: 'The console executes commands with the full privileges of your logged-in account, bypassing site security.',
      whyItMatters: 'Self-XSS social engineering attacks trick users into handing over session cookies and tokens.',
    },
    {
      id: 'misc-cm002l04-3',
      misconception: 'The Network panel is only useful for backend engineers.',
      reality: 'Frontend engineers use the Network panel constantly to debug 404 image errors, slow fonts, and failed API calls.',
      whyItMatters: 'Diagnosing asset failures starts by checking the HTTP status code in the Network panel.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm002-l04',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-03',
    title: 'Guided Understanding Check: DevTools Persistence and Refresh Rule',
    prompt:
      'What happens when you edit the text of a headline in the DevTools Elements panel and then refresh the browser page?',
    options: [
      {
        id: 'opt-a',
        text: 'The edited headline is permanently saved to the web server\'s HTML file.',
        isCorrect: false,
        explanation: 'Incorrect: DevTools only alters the client-side DOM in your computer\'s memory; it has no write access to the remote server.',
      },
      {
        id: 'opt-b',
        text: 'The page reloads and displays the original headline from the server; local edits are discarded.',
        isCorrect: true,
        explanation: 'Correct! DevTools mutations are ephemeral. Reloading fetches fresh source code from the server, replacing in-memory edits.',
      },
      {
        id: 'opt-c',
        text: 'The browser displays a database synchronization error.',
        isCorrect: false,
        explanation: 'Incorrect: The browser does not attempt database synchronization on normal page reload.',
      },
      {
        id: 'opt-d',
        text: 'All other users visiting the website will see your edited headline.',
        isCorrect: false,
        explanation: 'Incorrect: DevTools changes are strictly isolated to your local browser tab.',
      },
    ],
    hint: 'Remember the difference between your local computer\'s temporary RAM and the original file stored on the remote web host.',
    evidenceNote:
      'Educational Check: Formative self-check evaluated in memory for immediate feedback. Does not award persistent mastery credit or modify stored evidence.',
  },



  independentPractice: {
    id: 'prac-cm002l04-1',
    rubricRevision: '2026-11-03',
    title: 'Independent Practice: Diagnostic Tab Selection in DevTools',
    scenario:
      'A user reports that a profile picture is failing to show up on their account dashboard, appearing as a broken image icon. As a developer investigating this bug, which DevTools panel should you open first, and what specific information are you looking for?',
    codeSnippet: 'User Report: "Profile avatar is showing as a broken image icon."\nGoal: Determine if the image file is missing, returning a 404, or blocked by CORS.',
    prompt:
      'Choose the most effective DevTools panel and diagnostic focus for identifying the root cause of the broken image.',
    options: [
      {
        id: 'p-opt-a',
        text: 'The Network panel: filter by "Img" and inspect the HTTP status code (e.g. 404 Not Found vs. 200 OK) and response headers for the image URL.',
        isCorrect: true,
        explanation:
          'Correct! The Network panel directly displays every asset transaction, showing whether the image failed to download, returned a 404 Not Found, or encountered a permission error.',
      },
      {
        id: 'p-opt-b',
        text: 'The Console panel: paste a script that deletes all images on the page.',
        isCorrect: false,
        explanation:
          'Incorrect: Deleting images will not diagnose why the existing asset failed to load, and pasting scripts is poor practice.',
      },
      {
        id: 'p-opt-c',
        text: 'The Memory panel: take a heap snapshot to calculate JavaScript garbage collection time.',
        isCorrect: false,
        explanation:
          'Incorrect: Memory heap snapshots diagnose memory leaks, not missing asset requests.',
      },
      {
        id: 'p-opt-d',
        text: 'The Elements panel: delete the parent `<div>` tag so the user no longer sees the broken image.',
        isCorrect: false,
        explanation:
          'Incorrect: Deleting the element hides the bug rather than diagnosing why the asset resource failed to fetch.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Selects the Network panel as the authoritative diagnostic tool for inspecting asset request lifecycles.',
        'Identifies HTTP status codes (such as 404 Not Found) as primary evidence for asset fetch failure.',
        'Rejects destructive or irrelevant debugging actions in favor of disciplined diagnostics.',
      ],
      evidenceMethod: 'Unfamiliar worked response with conceptual justification rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Educational Practice: Evaluated in memory for learner self-reflection. Verified independent evidence is recorded through persistent local events in later milestones.',
  },

  recap: {
    summaryPoints: [
      'Open DevTools via `F12`, `Ctrl+Shift+I` (Windows/Linux), `Cmd+Opt+I` (macOS), or Right Click -> Inspect.',
      'Elements panel shows the live DOM tree and CSS styles; edits are temporary client-side experiments.',
      'Console panel logs JavaScript messages and errors; beware of Self-XSS social engineering scams.',
      'Network panel tracks requests, status codes (200, 404, 500), file sizes, and download speeds.',
      'Refreshing the page clears in-memory DevTools alterations and fetches the original code.',
    ],
    deliberatePracticePrompt:
      'Open any clean webpage (like a local project or documentation page). Press F12, find the Elements panel, change the background color of a container to `#f0f9ff`, observe the change, and then press F5 to observe it revert.',
    nextSuggestedOutcome: {
      id: 'CM-009-L01',
      title: 'Operate with fractions, signed numbers and decimals',
      status: 'Published Lesson',
    },
  },
}
