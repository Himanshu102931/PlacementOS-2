import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM003_L03: LessonDefinition = {
  metadata: {
    id: 'CM-003-L03',
    moduleId: 'CM-003',
    moduleTitle: 'Web and online safety',
    competencyId: 'DIG-03',
    competencyTitle: 'Navigate web resources, evaluate domain credibility, and protect site origins',
    title: 'Understanding Web State: Cookies, Storage, and Retention',
    family: 'Foundations',
    level: 'Absolute Beginner',
    estimatedMinutes: 15,
    estimatedMinutesLabel: '12–15 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-003-L01',
        title: 'Deconstructing URLs, Protocols, and Web Origins',
        status: 'satisfied',
        detail: 'Assumes familiarity with web origins and the Same-Origin Policy.',
      },
    ],
    learningObjectives: [
      'Differentiate client-side browser storage (cookies, localStorage, IndexedDB) from server-side databases and logs.',
      'Explain how HTTP cookies maintain user session state across stateless HTTP requests.',
      'Distinguish first-party cookies from third-party tracking cookies.',
      'Explain what private/incognito browsing modes actually protect against, and identify their technical limitations.',
      'Describe browser caching and how to inspect or clear stored site data.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm003l03-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-003-L03',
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
        title: 'MDN Web Docs: HTTP Cookies',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies',
        note: 'Comprehensive reference on cookie headers, session management, and SameSite attributes.',
      },
      {
        title: 'MDN Web Docs: Client-Side Storage Overview',
        url: 'https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Client-side_web_APIs/Client-side_storage',
        note: 'Comparative analysis of Web Storage (localStorage, sessionStorage) and IndexedDB.',
      },
      {
        title: 'Electronic Frontier Foundation (EFF): Surveillance Self-Defense',
        url: 'https://ssd.eff.org/',
        note: 'Detailed technical explanation of web tracking, browser fingerprinting, and private browsing.',
      },
    ],
  },

  epigraph: {
    quote: 'The web protocol was designed to be stateless, so we invented storage to give it memory.',
    citation: 'Foundations of Web Architecture',
  },

  why: {
    context:
      'Beginners often imagine that closing a browser tab erases all evidence of their session, or conversely believe that "incognito mode" makes them completely invisible on the internet. Understanding where data lives—in browser caches, local databases, or remote server logs—is essential for data privacy and building reliable web applications.',
    importance:
      'Every web developer must decide where to persist data: in small HTTP cookies, local-first client storage (like IndexedDB in PlacementOS), or central server databases. Understanding data retention prevents security leaks and data corruption.',
    successCriteria: [
      'Classify web data artifacts into local browser storage versus remote server-side retention.',
      'Explain why private browsing prevents local history retention but does not hide activity from network administrators or remote servers.',
      'Differentiate between first-party functionality cookies and third-party advertising trackers.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic familiarity with web browsing and logging into accounts.',
      'Understanding of web origins from CM-003-L01.',
    ],
    reassurance:
      'You will not need to write database queries. We use clear real-world analogies to demystify how web browsers remember you.',
  },

  sections: [
    {
      id: 'sec-client-vs-server',
      title: '1. Where Does Web Data Live? Client vs. Server',
      lead: 'When you interact with a web page, information is partitioned between your local device and the remote web server.',
      paragraphs: [
        'To understand web data retention, you must separate the **client** (your personal device and browser) from the **server** (the remote computer answering requests over the internet).',
        '• **Client-Side Storage (On Your Machine)**: Files and data saved directly in your browser profile directory on your disk drive. This includes HTTP cookies, `localStorage`, `sessionStorage`, `IndexedDB`, and cached images/scripts.',
        '• **Server-Side Storage (On the Remote Host)**: Data stored in the host\'s relational databases, file systems, and web server access logs. When you post a comment on a forum, the text travels across the network to be recorded permanently in the host\'s database.',
        '• **Server Access Logs**: Every time your browser asks a server for an image or page, the server automatically records an entry in its log: your IP address, the exact timestamp, the requested URL, and your browser\'s User-Agent string. You cannot delete server logs from your browser.',
      ],
      keyTerms: [
        {
          term: 'Client-Side Storage',
          definition: 'Data stored directly within the user’s local browser environment on their own computer or phone.',
        },
        {
          term: 'Server Access Log',
          definition: 'An automated text ledger maintained on a remote web server recording every incoming HTTP request, IP address, and timestamp.',
        },
      ],
      callout: {
        type: 'analogy',
        title: 'Analogy: The Restaurant Tab vs. The Guest Ledger',
        content:
          'Imagine dining at a cafe: Client storage is the paper receipt in your pocket—you can throw it away, crumple it, or keep it. Server storage is the cash register’s internal database and security camera footage. Burning your paper receipt does not erase the transaction from the restaurant’s permanent tax records.',
        limitation:
          'In computing, client data can be synchronized back to the server automatically whenever you reconnect to the internet.',
      },
    },
    {
      id: 'sec-cookies-and-storage',
      title: '2. Cookies, LocalStorage, and IndexedDB',
      lead: 'Browsers provide several distinct mechanisms for local data retention.',
      paragraphs: [
        'The foundational protocol of the web, HTTP, is **stateless**: every request is completely independent, and the server forgets who you are the millisecond it sends a response. To allow you to stay logged in, browsers support **HTTP Cookies**.',
        '1. **Cookies**: Small key-value text pairs (up to 4 KB each) sent by the server via `Set-Cookie` headers. Your browser automatically attaches these cookies to every subsequent request to that origin. A session cookie keeps you authenticated as you click from page to page.',
        '2. **First-Party vs. Third-Party Cookies**:',
        '   • **First-Party Cookies**: Created directly by the website you are visiting (e.g., `placementos.org` saving your theme choice). Essential for core website functionality.',
        '   • **Third-Party Cookies**: Placed by an external domain embedded in the page (e.g., an ad network or tracking script from `tracker.com`). As you browse different websites that embed this tracker, it reads the same cookie, reconstructing a timeline of your browsing habits across unrelated sites.',
        '3. **Web Storage (`localStorage` and `sessionStorage`)**: Stores up to 5–10 MB of key-value data per origin. Unlike cookies, Web Storage data is never automatically transmitted to the server with HTTP headers; it is accessible only by client-side JavaScript.',
        '4. **IndexedDB**: A powerful, transactional, client-side database capable of holding hundreds of megabytes of structured records (used by PlacementOS 2.0 to store learning records and practice attempts offline).',
      ],
      keyTerms: [
        {
          term: 'HTTP Cookie',
          definition: 'A small piece of data sent from a website and stored in the user’s browser, automatically transmitted back on future requests.',
        },
        {
          term: 'Third-Party Cookie',
          definition: 'A cookie set by a domain other than the primary website displayed in the browser address bar, commonly used for cross-site behavioral tracking.',
        },
        {
          term: 'IndexedDB',
          definition: 'A low-level, transactional client-side database standard for storing large amounts of structured data in the browser.',
        },
      ],
    },
    {
      id: 'sec-private-browsing-limits',
      title: '3. What Does "Incognito / Private Mode" Actually Do?',
      lead: 'Private browsing protects your privacy from people who share your computer, not from the internet.',
      paragraphs: [
        'Most modern browsers offer a "Private" or "Incognito" window. Widespread myths exist about what this mode accomplishes.',
        '**What Private Mode DOES:**',
        '• Runs with a temporary, disposable profile: cookies, cache, form inputs, and browsing history are isolated.',
        '• When you close all private windows, the browser permanently destroys all temporary cookies, cache files, and history records created during that session.',
        '• Someone sitting at your computer tomorrow will not see your private browsing history in the address bar dropdown.',
        '**What Private Mode DOES NOT DO:**',
        '• It does **NOT** make you anonymous on the network. Your Internet Service Provider (ISP), campus network administrator, and employer router can still see every domain name you connect to.',
        '• It does **NOT** hide your identity from websites you log into. If you open an incognito window and log into your social media or university account, that service knows exactly who you are and logs your activity.',
        '• It does **NOT** change your public IP address or prevent server-side access logging.',
      ],
      keyTerms: [
        {
          term: 'Private Browsing Mode',
          definition: 'A browser session mode that isolates and discards local history, cookies, and cache upon closing all session windows.',
        },
        {
          term: 'IP Address (Internet Protocol Address)',
          definition: 'A numerical label assigned to every device connected to a computer network, visible to all intermediate routers and destination servers.',
        },
      ],
    },
  ],

  diagram: {
    id: 'dia-cm003-storage-taxonomy',
    type: 'ascii-flow',
    title: 'Figure 3.3 — Web Data Retention Architecture',
    caption:
      'Data is split between volatile/persistent client stores on the left and remote server logs/databases on the right.',
    ariaLabel:
      'Architecture diagram showing Client Storage (Cookies, localStorage, IndexedDB, Cache) inside the user computer, communicating across network to Server Storage (Access Logs, SQL Database).',
    plateLabelEditorial: 'Plate 3.3 — Taxonomy of Client-Side vs. Server-Side Data Retention',
  },

  workedExample: {
    id: 'ex-cm003-incognito-audit',
    title: 'Worked Example: Auditing the Artifacts of an Incognito Session',
    context:
      'A college student connects their laptop to the campus Wi-Fi network, opens an Incognito/Private window, visits `https://jobs-portal.org/search?q=developer`, applies for an internship by logging in, and then closes the window.',
    scenario:
      'We examine five specific data artifacts to determine whether they persisted or were erased.',
    steps: [
      {
        stepNumber: 1,
        title: 'Check Local Browser History',
        action: 'Inspect local browser history file on the student laptop',
        explanation:
          'Because the session ran in Private mode, the browser discarded the history upon closing all private windows. The URL does NOT appear in the laptop’s local history ledger.',
        expectedOutcome: 'ERASED LOCALLY.',
      },
      {
        stepNumber: 2,
        title: 'Check Local Session Cookies',
        action: 'Inspect browser cookie jar for jobs-portal.org',
        explanation:
          'Session cookies created during the private window were held in temporary memory and deleted when the window was closed.',
        expectedOutcome: 'ERASED LOCALLY.',
      },
      {
        stepNumber: 3,
        title: 'Check Campus Wi-Fi Router Logs',
        action: 'Inspect the university campus network router connection logs',
        explanation:
          'The router handled the DNS resolution and TCP/TLS handshake. The campus network administrator’s logs show that the student’s MAC and IP address connected to `jobs-portal.org` at that exact timestamp. Incognito mode has zero effect on network routers.',
        expectedOutcome: 'PRESERVED ON CAMPUS SERVER.',
      },
      {
        stepNumber: 4,
        title: 'Check Remote Web Server Access Logs',
        action: 'Inspect the web server logs at jobs-portal.org',
        explanation:
          'The web server received the HTTP request and wrote the student’s campus IP address, time, and requested path (`/search?q=developer`) into its Apache/Nginx access log.',
        expectedOutcome: 'PRESERVED ON REMOTE SERVER.',
      },
      {
        stepNumber: 5,
        title: 'Check Web Application Database',
        action: 'Inspect the jobs-portal.org database for the submitted application',
        explanation:
          'The student logged into their account and submitted an application. That record is stored permanently in the portal’s backend SQL database.',
        expectedOutcome: 'PRESERVED IN APPLICATION DATABASE.',
      },
    ],
    takeaway:
      'Closing the private window only erased local artifacts on the laptop. Network logs, server logs, and application database records were unaffected.',
  },

  misconceptions: [
    {
      id: 'misc-cm003-3-1',
      misconception: 'Private browsing hides my web traffic from my school or company network administrator.',
      reality:
        'Private browsing only prevents your local browser from saving history to your hard drive. All network packets still pass through the Wi-Fi router, switches, and firewalls, where hostnames and IP addresses are plainly logged.',
      whyItMatters:
        'Believing incognito mode provides network anonymity causes students and employees to violate organizational acceptable-use policies.',
    },
    {
      id: 'misc-cm003-3-2',
      misconception: 'Cookies are malicious viruses designed to destroy computer files.',
      reality:
        'Cookies are inert plain-text strings. They cannot execute code, corrupt hard drives, or install software. They are simple memory tags used by websites to remember preferences and logins.',
      whyItMatters:
        'Understanding that cookies are harmless text data helps you distinguish real tracking concerns from tech myths.',
    },
    {
      id: 'misc-cm003-3-3',
      misconception: 'Clearing your browser cache deletes your online accounts.',
      reality:
        'Clearing the cache only removes downloaded images, stylesheets, and temporary script files stored on your local hard drive. Your actual user accounts and saved data live on remote servers and remain completely intact.',
      whyItMatters:
        'Knowing what cache clearing does gives developers confidence when diagnosing visual bugs or stale frontend assets.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm003-l03',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-05',
    title: 'Guided Understanding Check: Web Data Retention and Private Browsing',
    prompt:
      'Which of the following is an accurate statement about what occurs when a user closes a private/incognito browsing window?',
    options: [
      {
        id: 'opt-a',
        text: 'The remote web servers visited by the user automatically purge their internal access logs for that IP address.',
        isCorrect: false,
        explanation:
          'Incorrect: Remote web servers have no obligation or ability to delete their internal server logs when you close a browser window.',
      },
      {
        id: 'opt-b',
        text: 'The local browser erases cookies, browsing history, and cached assets created during that private session, but network logs and remote server records remain intact.',
        isCorrect: true,
        explanation:
          'Correct! Private browsing is strictly a local privacy feature: it ensures that subsequent users of the same physical computer cannot inspect what was viewed, but it has zero impact on remote network or server records.',
      },
      {
        id: 'opt-c',
        text: 'The user’s internet service provider (ISP) is prevented from knowing which domain names were contacted.',
        isCorrect: false,
        explanation:
          'Incorrect: ISPs route all network traffic and can observe every domain name resolved via DNS and TLS connections.',
      },
      {
        id: 'opt-d',
        text: 'All account profile updates submitted during the session are canceled on the remote server.',
        isCorrect: false,
        explanation:
          'Incorrect: Data submitted to a remote server database (e.g. form submissions, password changes) remains saved on that server.',
      },
    ],
    hint: 'Think about where the files live: does closing your laptop window have any physical power over a computer server located across the country?',
    evidenceNote:
      'Formative understanding check. Evaluates learner conceptual understanding of client vs server state retention.',
  },

  independentPractice: {
    id: 'prac-cm003-l03',
    version: '1.0.0',
    rubricRevision: '2026-11-05',
    title: 'Independent Practice: Client Storage Architecture Selection',
    scenario:
      'You are designing a web application for an online coding platform. You must store three distinct pieces of data:\n1. A session authentication token (needs to be sent to the API with every request).\n2. The user’s UI appearance theme preference (dark/light, only needed by the browser to style CSS).\n3. A full offline curriculum database with 100 lesson manuscripts (50 MB of structured text and practice records).',
    prompt:
      'Assign each of the three data items to its most appropriate client-side storage technology (HTTP Cookie, LocalStorage, or IndexedDB) and justify your choices based on technical constraints.',
    options: [
      {
        id: 'p-opt-a',
        text: 'Item 1 -> Secure HTTP-Only Cookie (automatically attached to API requests, protected from malicious scripts); Item 2 -> LocalStorage (simple string key-value storage, instantly accessible synchronously on page load); Item 3 -> IndexedDB (supports large multi-megabyte structured storage with asynchronous transactional access without blocking the UI).',
        isCorrect: true,
        explanation:
          'Correct! Cookies are ideal for small session tokens sent with network requests. LocalStorage is ideal for small UI preferences like theme settings. IndexedDB is designed specifically for large, structured, local-first data storage (like PlacementOS 2.0 learning records) exceeding LocalStorage’s 5 MB limit.',
      },
      {
        id: 'p-opt-b',
        text: 'Store all 50 MB of lessons in an HTTP Cookie so the server receives the entire curriculum on every click.',
        isCorrect: false,
        explanation:
          'Incorrect: Cookies have a hard limit of ~4 KB each, and sending 50 MB with every single HTTP header would completely break network communication.',
      },
      {
        id: 'p-opt-c',
        text: 'Store the session authentication token in a public text file on the desktop and read it using an image tag.',
        isCorrect: false,
        explanation:
          'Incorrect: Browsers cannot read arbitrary desktop files via image tags due to client sandbox restrictions.',
      },
      {
        id: 'p-opt-d',
        text: 'Store everything in the browser cache because cache files never expire.',
        isCorrect: false,
        explanation:
          'Incorrect: The browser cache is designed for static assets (images, CSS) and is subject to automatic eviction when disk space is needed.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Correctly maps authentication tokens to HTTP Cookies based on transport requirements.',
        'Assigns small UI preferences to Web Storage (localStorage).',
        'Assigns large, structured local-first offline datasets to IndexedDB, citing storage size constraints.',
      ],
      evidenceMethod: 'Unfamiliar worked response with technical architecture justification rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Session-evaluated formative practice. Measures real-world architectural decision-making for client-side storage.',
  },

  recap: {
    summaryPoints: [
      'Client-side storage (cookies, localStorage, IndexedDB) resides on the user’s local machine; server storage lives in remote databases and access logs.',
      'Cookies are small text records automatically sent with HTTP requests to maintain session state.',
      'Third-party cookies are set by external domains embedded in a page, enabling cross-site tracking across the web.',
      'Private/incognito mode erases local cookies, history, and cache when closed; it does not hide activity from routers, ISPs, or remote servers.',
      'IndexedDB is the modern web standard for high-capacity, local-first offline storage in web applications.',
    ],
    deliberatePracticePrompt:
      'Open your browser’s Developer Tools (F12 or right-click -> Inspect). Navigate to the "Application" or "Storage" tab. Expand the "Cookies", "Local Storage", and "IndexedDB" sections for the current website you are viewing. Observe what data is stored.',
    nextSuggestedOutcome: {
      id: 'CM-004-L01',
      title: 'Find official documentation for a technical problem',
      status: 'Planned Outcome',
    },
  },
}
