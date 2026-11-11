import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM003_L01: LessonDefinition = {
  metadata: {
    id: 'CM-003-L01',
    moduleId: 'CM-003',
    moduleTitle: 'Web and online safety',
    competencyId: 'DIG-03',
    competencyTitle: 'Navigate web resources, evaluate domain credibility, and protect site origins',
    title: 'Deconstructing URLs, Protocols, and Web Origins',
    family: 'Foundations',
    level: 'Absolute Beginner',
    estimatedMinutes: 15,
    estimatedMinutesLabel: '12–15 minutes (estimated)',
    prerequisites: [
      {
        id: 'NONE',
        title: 'Zero web development background required',
        status: 'satisfied',
        detail: 'Assumes basic experience using a web browser to visit websites.',
      },
    ],
    learningObjectives: [
      'Deconstruct any Uniform Resource Locator (URL) into its protocol, subdomain, registered domain, port, path, and query string.',
      'Distinguish encrypted communication (HTTPS) from web server authenticity and trustworthiness.',
      'Define a web origin using the strict tuple: (protocol, hostname, port).',
      'Explain the purpose and boundaries of the Same-Origin Policy in modern browsers.',
      'Identify deceptive URLs created by abusing subdomains, ports, or lookalike characters.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm003l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-003-L01',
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
        title: 'MDN Web Docs: What is a URL?',
        url: 'https://developer.mozilla.org/en-US/docs/Learn/Common_questions/Web_mechanics/What_is_a_URL',
        note: 'Canonical dissection of URL structure, schemes, authorities, and parameters.',
      },
      {
        title: 'MDN Web Docs: Same-Origin Policy',
        url: 'https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy',
        note: 'The fundamental security boundary isolating web applications in the client browser.',
      },
      {
        title: 'RFC 3986: Uniform Resource Identifier (URI): Generic Syntax',
        url: 'https://datatracker.ietf.org/doc/html/rfc3986',
        note: 'The formal Internet Engineering Task Force (IETF) specification for URIs.',
      },
    ],
  },

  epigraph: {
    quote: 'The browser does not trust human intent; it enforces security boundaries strictly by origin: scheme, host, and port.',
    citation: 'Web Security Architecture Principle',
  },

  why: {
    context:
      'Every interaction on the web begins with a URL. Beginners frequently assume that a green padlock or "https://" guarantees a website is safe, or mistake a deceptive subdomain like "bank.com.login-verify.net" for the legitimate bank. Understanding how URLs work is the foundation of online security and full-stack software development.',
    importance:
      'As a developer, understanding URLs and web origins is essential for configuring APIs, debugging Cross-Origin Resource Sharing (CORS) errors, preventing session hijacking, and avoiding phishing traps.',
    successCriteria: [
      'Accurately dissect any URL into protocol, host, port, path, query, and fragment.',
      'Explain why HTTPS guarantees transport encryption but does not verify that a website owner is benevolent.',
      'Determine whether any two URLs share the identical web origin.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Familiarity with typing website addresses into a browser address bar.',
      'No networking or programming experience is required.',
    ],
    reassurance:
      'We break down the web address into plain English components with visual diagrams. You will master the exact rules that browsers use to protect your data.',
  },

  sections: [
    {
      id: 'sec-url-anatomy',
      title: '1. The Anatomy of a Web Address (URL)',
      lead: 'A URL is an address that tells your browser where to find a specific resource on the internet and how to ask for it.',
      paragraphs: [
        'Consider the URL: `https://learn.example.com:443/courses/cs101?view=full#week1`. While it looks like a single long string, the browser parses it into six distinct functional pieces.',
        '1. **Protocol (Scheme)**: `https://` specifies the communication rulebook. HTTP stands for Hypertext Transfer Protocol. HTTPS is HTTP over Transport Layer Security (TLS), encrypting data between client and server.',
        '2. **Host (Domain)**: `learn.example.com` identifies the server. The domain name reads from right to left: `.com` is the Top-Level Domain (TLD), `example.com` is the registered second-level domain, and `learn.` is a subdomain pointing to a specific service.',
        '3. **Port**: `:443` specifies the network gate on the host. Standard HTTP uses port 80; standard HTTPS uses port 443. When omitted, browsers supply the default port automatically.',
        '4. **Path**: `/courses/cs101` tells the web server which resource or view the client wants.',
        '5. **Query String**: `?view=full` provides key-value pairs (separated by `&`) to filter, search, or configure the requested resource.',
        '6. **Fragment (Hash)**: `#week1` identifies a specific anchor or section inside the web page. The fragment is handled locally by the browser and is never sent across the network to the server.',
      ],
      keyTerms: [
        {
          term: 'URL (Uniform Resource Locator)',
          definition: 'A standardized address string that identifies a web resource and specifies the protocol used to access it.',
        },
        {
          term: 'Domain Name',
          definition: 'A human-readable label mapped to a numerical IP address via the Domain Name System (DNS).',
        },
        {
          term: 'Subdomain',
          definition: 'A prefix added before the registered domain to create distinct sub-services (e.g., mail.google.com).',
        },
      ],
      callout: {
        type: 'analogy',
        title: 'Analogy: International Postal Address',
        content:
          'Think of a URL as an international delivery instruction: The protocol (HTTPS) is shipping via armored secure courier instead of a postcard. The domain (example.com) is the office building address. The port (:443) is the specific loading dock entrance. The path (/courses/cs101) is the room number. The query string (?view=full) is a note asking for the complete binder rather than a summary.',
        limitation:
          'In physical mail, anyone touching the envelope can read the sender and recipient addresses. In HTTPS, while intermediate routers see the domain destination (via DNS and TLS SNI), the path, query string, and page contents are fully encrypted.',
      },
    },
    {
      id: 'sec-https-myth',
      title: '2. The HTTPS Fallacy: Encryption vs. Trustworthiness',
      lead: 'HTTPS protects data in transit; it does not guarantee that the person operating the server is trustworthy.',
      paragraphs: [
        'A widespread misconception is that a website with a padlock icon (`https://`) is "safe from scams". In reality, HTTPS accomplishes two specific technical tasks: (1) **Encryption**: it encrypts data traveling over Wi-Fi, routers, and Internet Service Providers so eavesdroppers cannot read passwords or credit card numbers; and (2) **Integrity**: it ensures the data is not tampered with while traveling across cables.',
        'However, anyone—including a cybercriminal operating a phishing site—can obtain a free, automated TLS certificate. If you type your banking credentials into `https://fake-login-phishing.com`, your password is encrypted while moving across the network, but it is delivered securely straight into the criminal\'s database!',
        'Always verify the actual domain name in the browser address bar, not just the presence of the padlock.',
      ],
      keyTerms: [
        {
          term: 'HTTPS (Hypertext Transfer Protocol Secure)',
          definition: 'An extension of HTTP that encrypts bidirectional client-server traffic using Transport Layer Security (TLS).',
        },
        {
          term: 'TLS Certificate',
          definition: 'A digital credential issued by a trusted Certificate Authority that binds a cryptographic key to a specific domain name.',
        },
      ],
    },
    {
      id: 'sec-same-origin',
      title: '3. Web Origins and the Same-Origin Policy',
      lead: 'An origin is the browser\'s primary security perimeter, defined strictly by (Protocol, Host, Port).',
      paragraphs: [
        'When you open multiple tabs in your browser—such as your email and an unfamiliar blog—the browser must ensure that JavaScript running on the blog cannot reach into your email tab and read your private messages. The mechanism enforcing this isolation is the **Same-Origin Policy (SOP)**.',
        'Two URLs share the **same origin** if and only if all three of the following match exactly:',
        '1. **Protocol** (e.g., both are `https:`)',
        '2. **Host** (e.g., both are `example.com`)',
        '3. **Port** (e.g., both are `443`)',
        'If even a single element differs—such as different subdomains (`api.example.com` vs `app.example.com`), different protocols (`http:` vs `https:`), or different ports (`:3000` vs `:8080`)—they are treated as entirely different origins. Under SOP, scripts from one origin cannot read cookies, localStorage, or DOM elements from another origin.',
      ],
      keyTerms: [
        {
          term: 'Origin',
          definition: 'The security tuple composed of protocol (scheme), host (domain), and port.',
        },
        {
          term: 'Same-Origin Policy (SOP)',
          definition: 'A critical browser security model that restricts how documents or scripts from one origin can interact with resources from another origin.',
        },
      ],
    },
  ],

  diagram: {
    id: 'dia-cm003-url-origin',
    type: 'ascii-flow',
    title: 'Figure 3.1 — URL Breakdown and Origin Boundary',
    caption:
      'The origin boundary is determined strictly by the scheme, host, and port. The path, query parameters, and hash have zero impact on the security origin.',
    ariaLabel:
      'Diagram showing URL parts: https://learn.example.com:443/courses?id=12. A dashed box encloses https, learn.example.com, and port 443 labeled Web Origin.',
    plateLabelEditorial: 'Plate 3.1 — Dissection of a URL and the Web Origin Tuple',
  },

  workedExample: {
    id: 'ex-cm003-origin-comparison',
    title: 'Worked Example: Determining Same-Origin Compatibility',
    context:
      'A software developer is configuring a web frontend hosted at `https://portal.university.edu:443/dashboard`. We evaluate whether four candidate requests share the exact same origin.',
    scenario:
      'Base URL: `https://portal.university.edu:443/dashboard`\nOrigin: `https://portal.university.edu:443`',
    steps: [
      {
        stepNumber: 1,
        title: 'Evaluate Request A: https://portal.university.edu/profile',
        action: 'Compare Protocol, Host, and Port',
        explanation:
          'Protocol: https (match). Host: portal.university.edu (match). Port: omitted default for HTTPS is 443 (match). The path /profile differs, but path is not part of the origin.',
        codeOrStructure: 'Origin A: https://portal.university.edu:443 (SAME ORIGIN)',
        expectedOutcome: 'Same Origin: Access permitted by browser.',
      },
      {
        stepNumber: 2,
        title: 'Evaluate Request B: http://portal.university.edu/dashboard',
        action: 'Compare Protocol, Host, and Port',
        explanation:
          'Protocol is http (port 80) instead of https (port 443). Because the protocol differs, this is a DIFFERENT origin.',
        codeOrStructure: 'Origin B: http://portal.university.edu:80 (CROSS-ORIGIN)',
        expectedOutcome: 'Cross Origin: Blocked by SOP.',
      },
      {
        stepNumber: 3,
        title: 'Evaluate Request C: https://api.university.edu/dashboard',
        action: 'Compare Protocol, Host, and Port',
        explanation:
          'Protocol: https (match). Port: 443 (match). Host is api.university.edu, which differs from portal.university.edu. Subdomains create distinct hosts.',
        codeOrStructure: 'Origin C: https://api.university.edu:443 (CROSS-ORIGIN)',
        expectedOutcome: 'Cross Origin: Blocked by SOP unless explicit CORS headers are sent.',
      },
      {
        stepNumber: 4,
        title: 'Evaluate Request D: https://portal.university.edu:8443/dashboard',
        action: 'Compare Protocol, Host, and Port',
        explanation:
          'Protocol: https (match). Host: portal.university.edu (match). Port is explicitly 8443 instead of 443. Different port means DIFFERENT origin.',
        codeOrStructure: 'Origin D: https://portal.university.edu:8443 (CROSS-ORIGIN)',
        expectedOutcome: 'Cross Origin: Blocked by SOP.',
      },
    ],
    takeaway:
      'Only Request A shares the same origin. Paths and query parameters do not alter origin, but any difference in scheme, host, or port establishes a cross-origin boundary.',
  },

  misconceptions: [
    {
      id: 'misc-cm003-1',
      misconception: 'The padlock symbol means the website is operated by a reputable organization.',
      reality:
        'The padlock indicates that the connection is encrypted with TLS. Scammers regularly generate valid TLS certificates for phishing websites. Always inspect the domain name itself.',
      whyItMatters:
        'Believing HTTPS equals safety makes users vulnerable to credential harvesting on lookalike phishing domains.',
    },
    {
      id: 'misc-cm003-2',
      misconception: 'Subdomains of the same main domain automatically share the same origin.',
      reality:
        '`blog.example.com` and `store.example.com` have different origins under the Same-Origin Policy because their hostnames do not match character-for-character.',
      whyItMatters:
        'Web developers must know why scripts on one subdomain cannot directly access cookies or localStorage from another subdomain without special configuration.',
    },
    {
      id: 'misc-cm003-3',
      misconception: 'The path `/admin` or query string `?id=5` changes the web origin.',
      reality:
        'Origin consists strictly of (protocol, host, port). Everything after the port is part of the resource path and parameters, not the origin perimeter.',
      whyItMatters:
        'Knowing what constitutes an origin allows you to correctly architect authentication and client-side data isolation.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm003-l01',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-05',
    title: 'Guided Understanding Check: Web Origins and Deceptive URLs',
    prompt:
      'A user is logged into their student account at `https://campus.state.edu:443/grades`. Which of the following URLs shares the EXACT SAME ORIGIN under browser security rules?',
    options: [
      {
        id: 'opt-a',
        text: 'http://campus.state.edu/grades',
        isCorrect: false,
        explanation:
          'Incorrect: The scheme is HTTP (default port 80) rather than HTTPS (port 443). Different protocols create different origins.',
      },
      {
        id: 'opt-b',
        text: 'https://state.edu/grades',
        isCorrect: false,
        explanation:
          'Incorrect: `state.edu` is missing the `campus.` subdomain. Subdomains must match exactly to be the same origin.',
      },
      {
        id: 'opt-c',
        text: 'https://campus.state.edu/transcripts?semester=fall',
        isCorrect: true,
        explanation:
          'Correct! Protocol is https, hostname is campus.state.edu, and default HTTPS port is 443. The path (/transcripts) and query string (?semester=fall) differ, but paths and queries do not change the origin.',
      },
      {
        id: 'opt-d',
        text: 'https://campus.state.edu:8080/grades',
        isCorrect: false,
        explanation:
          'Incorrect: Port 8080 does not match port 443. Different ports establish different origins.',
      },
    ],
    hint: 'Remember the origin tuple: (Scheme, Host, Port). Check whether scheme, host, and port match, regardless of what appears after the slash.',
    evidenceNote:
      'Formative understanding check. Evaluated in memory for immediate feedback. Does not modify persistent learner mastery ledger.',
  },

  independentPractice: {
    id: 'prac-cm003-l01',
    version: '1.0.0',
    rubricRevision: '2026-11-05',
    title: 'Independent Practice: Phishing Subdomain Dissection',
    scenario:
      'A student receives an urgent security email instructing them to verify their account. The email link reads:\n`https://payroll.nationalbank.com.account-update-portal.org:443/login?redirect=true`\n\nThe student notices the URL starts with `payroll.nationalbank.com` and has a secure HTTPS padlock, so they wonder if it is legitimate.',
    prompt:
      'What is the actual registered domain of this server, and why is this URL dangerous despite having HTTPS?',
    options: [
      {
        id: 'p-opt-a',
        text: 'The registered domain is `account-update-portal.org`. The attacker added `payroll.nationalbank.com` as a deceptive subdomain prefix to trick users into trusting the link. HTTPS only encrypts traffic to the attacker’s server.',
        isCorrect: true,
        explanation:
          'Correct! Domains are evaluated hierarchically from right to left before the first slash. The TLD is `.org` and the registered domain is `account-update-portal.org`. Everything before that (`payroll.nationalbank.com.`) is merely a subdomain string controlled by the owner of `account-update-portal.org`. The padlock proves TLS encryption exists, but the recipient of that encrypted data is the attacker.',
      },
      {
        id: 'p-opt-b',
        text: 'The registered domain is `nationalbank.com` because the first recognizable brand name in the URL always takes legal ownership of the address.',
        isCorrect: false,
        explanation:
          'Incorrect: Browsers and DNS servers evaluate domains right-to-left from the TLD (.org), not by looking for recognized brand names.',
      },
      {
        id: 'p-opt-c',
        text: 'The URL is safe because modern web browsers automatically block any domain that contains more than two dots in its name.',
        isCorrect: false,
        explanation:
          'Incorrect: Domains can have arbitrarily many subdomains separated by dots. Browsers do not block multi-level subdomains.',
      },
      {
        id: 'p-opt-d',
        text: 'The registered domain is `payroll.nationalbank.com` because port 443 is legally restricted to commercial banks.',
        isCorrect: false,
        explanation:
          'Incorrect: Port 443 is the standard open port for all encrypted web traffic on the internet, accessible to any server on Earth.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Correctly parses the domain hierarchy from right to left, identifying the registered domain and TLD.',
        'Explains how attackers abuse subdomains to simulate trusted brand names.',
        'Articulates the technical boundary of HTTPS encryption without conflating it with organizational legitimacy.',
      ],
      evidenceMethod: 'Unfamiliar worked response with structural justification rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Session-evaluated formative practice. Verifies learner ability to dissect deceptive URLs without credential risk.',
  },

  recap: {
    summaryPoints: [
      'A URL is composed of protocol, host (domain and subdomains), port, path, query string, and fragment.',
      'An origin is strictly defined by the three-part tuple: (protocol, host, port).',
      'The Same-Origin Policy (SOP) prevents malicious scripts on one origin from accessing data on another origin.',
      'HTTPS guarantees end-to-end transport encryption and integrity; it does not guarantee that the site owner is trustworthy.',
      'Attackers disguise malicious sites by using legitimate brand names as subdomain prefixes on unrelated domains.',
    ],
    deliberatePracticePrompt:
      'Open your web browser. Inspect the full URL of three different websites. Write down the scheme, registered domain, subdomains, port (default or explicit), path, and query parameters for each.',
    nextSuggestedOutcome: {
      id: 'CM-003-L02',
      title: 'Recognize risky downloads, permissions and phishing prompts',
      status: 'Planned Outcome',
    },
  },
}
