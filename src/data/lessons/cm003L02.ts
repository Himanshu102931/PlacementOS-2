import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM003_L02: LessonDefinition = {
  metadata: {
    id: 'CM-003-L02',
    moduleId: 'CM-003',
    moduleTitle: 'Web and online safety',
    competencyId: 'DIG-03',
    competencyTitle: 'Navigate web resources, evaluate domain credibility, and protect site origins',
    title: 'Recognizing Risky Downloads, Permissions, and Phishing Prompts',
    family: 'Foundations',
    level: 'Absolute Beginner',
    estimatedMinutes: 15,
    estimatedMinutesLabel: '12–15 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-003-L01',
        title: 'Deconstructing URLs, Protocols, and Web Origins',
        status: 'satisfied',
        detail: 'Assumes understanding of URL components, domains, and HTTPS limits.',
      },
    ],
    learningObjectives: [
      'Identify the characteristics of deceptive phishing communications and spear-phishing cues.',
      'Evaluate browser permission prompts (geolocation, notifications, camera/mic) using the principle of least privilege.',
      'Differentiate safe and risky file download types by extension, executable payloads, and archive wrappers.',
      'Explain how lookalike characters (homograph attacks) and punycode disguise malicious hostnames.',
      'Respond safely to coercive fake security warnings and tech support popups.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm003l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-003-L02',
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
        title: 'CISA (Cybersecurity and Infrastructure Security Agency): Recognizing and Avoiding Phishing',
        url: 'https://www.cisa.gov/secure-our-world/recognize-and-report-phishing',
        note: 'Authoritative guidance on identifying social engineering and credential harvest vectors.',
      },
      {
        title: 'W3C / WHATWG: Permissions API Standard',
        url: 'https://www.w3.org/TR/permissions/',
        note: 'Standard governing browser security boundaries for device hardware and notifications.',
      },
      {
        title: 'OWASP Foundation: User Interface Redressing / Clickjacking',
        url: 'https://owasp.org/www-community/attacks/Clickjacking',
        note: 'Deceptive interface prompts designed to trick users into granting permissions.',
      },
    ],
  },

  epigraph: {
    quote: 'Attackers rarely bypass cryptography; they bypass human skepticism through urgency, authority, and lookalike interfaces.',
    citation: 'Practical Cybersecurity Maxim',
  },

  why: {
    context:
      'Computer systems have rigorous security defenses, so attackers focus on social engineering: tricking human users into running malicious installers, granting intrusive permissions, or surrendering passwords. Recognizing these patterns protects both your personal computer and production systems you will administer as a developer.',
    importance:
      'A single compromised developer workstation—infected via a malicious download or stolen API token—can compromise an entire enterprise code repository. Security literacy is a core engineering qualification.',
    successCriteria: [
      'Identify at least three red flags in phishing emails and deceptive web prompts.',
      'Apply the principle of least privilege when responding to browser permission requests.',
      'Classify download file formats as safe text/media versus executable/script risks.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic concept of URLs and domains from CM-003-L01.',
      'Experience downloading files and seeing browser dialogs.',
    ],
    reassurance:
      'You will not need to memorize obscure file formats. We focus on clear mental models and simple rules of thumb to evaluate online prompts with confidence.',
  },

  sections: [
    {
      id: 'sec-phishing-mechanisms',
      title: '1. Phishing Anatomy and Social Engineering Cues',
      lead: 'Phishing exploits psychological manipulation—urgency, fear, and authority—rather than technical exploits.',
      paragraphs: [
        'Phishing is an attack where a perpetrator disguises themselves as a trusted entity (a university administration, bank, cloud provider, or package delivery service) to steal sensitive information such as credentials, payment numbers, or session tokens.',
        'Common indicators of phishing include:',
        '• **Artificial Urgency**: "Your account will be terminated in 24 hours unless you verify immediately."',
        '• **Generic or Mismatched Salutations**: "Dear Valued Customer" from an entity that normally addresses you by your full name.',
        '• **Mismatched Sender Domains**: The display name says "GitHub Security", but the sender email header comes from `@mailer-secure-update-99.biz`.',
        '• **Hidden or Obfuscated Hyperlinks**: Hovering the cursor over a link labeled "Verify Password" reveals a destination URL pointing to a completely different domain or an IP address.',
        '• **Homograph Attacks (Lookalike Characters)**: Using characters from different alphabets (e.g., Cyrillic "а" instead of Latin "a") which look identical on screen but resolve to an attacker-controlled punycode domain (`xn--...`).',
      ],
      keyTerms: [
        {
          term: 'Phishing',
          definition: 'A fraudulent attempt to obtain sensitive information or deploy malware by disguising as a trustworthy entity in electronic communications.',
        },
        {
          term: 'Homograph Attack',
          definition: 'A visual spoofing technique where an attacker registers a domain using internationalized characters that look identical to a legitimate name.',
        },
        {
          term: 'Social Engineering',
          definition: 'The psychological manipulation of people into performing actions or divulging confidential information.',
        },
      ],
      callout: {
        type: 'warning',
        title: 'Safety Warning: The "Urgent Security Action" Trap',
        content:
          'When an email or webpage claims that immediate action is required to avoid financial penalty or account loss, stop. Attackers deliberately induce panic to bypass critical reasoning. Always open a fresh browser tab and navigate to the official service manually rather than clicking the link.',
      },
    },
    {
      id: 'sec-browser-permissions',
      title: '2. Browser Permissions and the Principle of Least Privilege',
      lead: 'Browser permission prompts grant persistent access to your physical hardware and notification tray.',
      paragraphs: [
        'Modern browsers require web pages to request explicit user consent before accessing sensitive capabilities: camera, microphone, precise geolocation, screen sharing, clipboard access, and desktop notifications.',
        'The **Principle of Least Privilege** requires granting only the permissions strictly necessary to accomplish a specific task, for only as long as needed.',
        '• **Notification Abuse**: Malicious websites frequently trick users into clicking "Allow Notifications" by pretending it is a CAPTCHA ("Click Allow to verify you are not a robot"). Once allowed, the website can display spam popups, fake antivirus alerts, and phishing ads directly on your operating system desktop even when the browser tab is closed.',
        '• **Location & Media**: Never grant camera or microphone access to a website unless you are actively engaging in a video call on a known, verified platform.',
      ],
      keyTerms: [
        {
          term: 'Principle of Least Privilege',
          definition: 'A security design principle stating that a user, program, or system should have access only to the specific resources necessary to perform its authorized function.',
        },
        {
          term: 'Desktop Notifications',
          definition: 'System-level alerts displayed by the OS on behalf of a web origin, persisting even after the originating page is backgrounded.',
        },
      ],
    },
    {
      id: 'sec-risky-downloads',
      title: '3. Download Hygiene: Executable Payloads vs. Content Files',
      lead: 'File extensions and wrapper formats dictate what code runs on your operating system.',
      paragraphs: [
        'When you download a file from the web, its format determines whether your operating system executes code or merely displays static content.',
        '• **High Risk (Direct Executables & Scripts)**: Files ending in `.exe`, `.msi`, `.bat`, `.cmd`, `.ps1`, `.sh`, `.vbs`, or `.scr`. These files contain machine instructions or scripts that execute directly on your computer with full user privileges. Never run an executable downloaded from an untrusted or unverified source.',
        '• **Medium Risk (Containers, Archives & Macro Documents)**: `.zip`, `.tar.gz`, `.iso`, `.docm`, `.xlsm`. Attackers frequently hide executable files inside `.zip` or disk image (`.iso`) archives to evade email security scanners. Modern Microsoft Office documents containing macros (`.docm`) can execute malicious code upon opening.',
        '• **Lower Risk (Static Text & Media)**: Plain text (`.txt`), standard images (`.png`, `.jpg`), and videos (`.mp4`). While software bugs in media parsers can rarely be exploited, static content files do not contain direct executable instructions.',
        '• **Double Extensions Trick**: Attackers exploit default Windows settings that hide file extensions by naming a file `Invoice_2026.pdf.exe`. To an untrained eye, it appears to be a PDF, but clicking it executes binary software.',
      ],
      keyTerms: [
        {
          term: 'Executable File',
          definition: 'A file containing compiled machine code or scripts that the operating system can run directly (e.g., .exe, .sh).',
        },
        {
          term: 'Macro',
          definition: 'An automated script embedded inside an office document, historically abused to download and execute secondary malware payloads.',
        },
      ],
    },
  ],

  diagram: {
    id: 'dia-cm003-download-risk',
    type: 'ascii-flow',
    title: 'Figure 3.2 — Download File Risk Continuum',
    caption:
      'Files range from passive static data (low risk) to container archives (medium risk) to direct system binaries and scripts (high risk).',
    ariaLabel:
      'Diagram categorizing file extensions from Low Risk (txt, png, pdf without scripts) to Medium Risk (zip, iso, macro docs) to High Risk (exe, bat, sh, ps1, scr).',
    plateLabelEditorial: 'Plate 3.2 — Risk Categorization of Downloadable File Formats',
  },

  workedExample: {
    id: 'ex-cm003-phishing-analysis',
    title: 'Worked Example: Dissecting a Deceptive Verification Prompt',
    context:
      'A software engineering student receives a desktop browser popup while browsing a programming forum. We analyze the prompt step by step to determine whether it is safe.',
    scenario:
      'The popup reads:\n"CRITICAL SYSTEM WARNING: Your browser has 3 severe vulnerabilities! Click ALLOW to update your Chrome driver and fix system errors."\nBelow the text is a browser permission bar stating: `free-utilities-hub.biz wants to Show notifications [Block] [Allow]`.',
    steps: [
      {
        stepNumber: 1,
        title: 'Evaluate the Claims and Emotional Tone',
        action: 'Inspect the message for coercive urgency',
        explanation:
          'The prompt uses all-caps "CRITICAL SYSTEM WARNING" and claims the browser has "3 severe vulnerabilities". Genuine browser updates are managed directly by your browser settings (e.g. Chrome Settings -> About), never by third-party websites visited in random tabs.',
        expectedOutcome: 'Red flag identified: Coercive alarmism.',
      },
      {
        stepNumber: 2,
        title: 'Inspect the Requested Permission',
        action: 'Check what the browser dialog is actually asking',
        explanation:
          'The webpage text claims to update software, but the actual browser dialog says: "wants to Show notifications". The webpage is lying about the purpose of the button to trick the user into enabling desktop notification spam.',
        expectedOutcome: 'Deceptive prompt mismatch identified.',
      },
      {
        stepNumber: 3,
        title: 'Evaluate the Origin Hostname',
        action: 'Check the domain requesting access',
        explanation:
          'The origin is `free-utilities-hub.biz`. This is not Google, Mozilla, or Apple. A random commercial `.biz` domain has zero authority over browser security.',
        expectedOutcome: 'Unverified, untrusted origin identified.',
      },
      {
        stepNumber: 4,
        title: 'Determine the Correct Action',
        action: 'Dismiss the prompt and close the tab',
        explanation:
          'Click [Block] or close the entire browser tab. Do not click anywhere inside the webpage box (avoiding clickjacking).',
        expectedOutcome: 'Safe resolution: Tab closed, zero permissions granted, zero files downloaded.',
      },
    ],
    takeaway:
      'Webpages cannot scan your computer for viruses. Any webpage claiming your computer is infected or demanding notification permissions to "fix" an error is an active social engineering attack.',
  },

  misconceptions: [
    {
      id: 'misc-cm003-2-1',
      misconception: 'A website can scan my hard drive and detect viruses through a regular browser tab.',
      reality:
        'Modern browsers operate in a strict sandbox. JavaScript on a webpage cannot inspect your local file system, run antivirus scans, or detect OS-level viruses. Any webpage displaying a "Windows Virus Detected" animation is completely fabricated.',
      whyItMatters:
        'Falling for fake virus alerts leads users to download remote access trojans or pay fraudulent tech support scammers.',
    },
    {
      id: 'misc-cm003-2-2',
      misconception: 'Granting notification permissions is harmless because it is just text on screen.',
      reality:
        'Once granted, notification permissions allow websites to display persistent ads, deceptive fake security alerts, and explicit content on your desktop even when the browser is minimized.',
      whyItMatters:
        'Notification spam is one of the most common vectors for tricking non-technical users into secondary malware downloads.',
    },
    {
      id: 'misc-cm003-2-3',
      misconception: 'If an attachment is inside a ZIP file, it has already been scanned and verified safe.',
      reality:
        'Attackers frequently compress malware inside ZIP, RAR, or ISO archives specifically to evade automated email attachment filters and antivirus gateway scanners.',
      whyItMatters:
        'Always inspect the contents of an archive before running files extracted from it.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm003-l02',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-05',
    title: 'Guided Understanding Check: Download Extensions and Phishing Prompts',
    prompt:
      'A learner downloads a course syllabus from an online forum. The downloaded file in their downloads folder is named `Course_Syllabus_Fall2026.pdf.exe`. What does this indicate, and what should the learner do?',
    options: [
      {
        id: 'opt-a',
        text: 'It is a special interactive Adobe PDF file that requires double-clicking to install the document viewer plugin.',
        isCorrect: false,
        explanation:
          'Incorrect: Adobe PDF documents have the extension `.pdf`. A file ending in `.exe` is an executable binary program, not a document.',
      },
      {
        id: 'opt-b',
        text: 'The file is a dangerous executable masquerading as a document via the double-extension trick. The learner should immediately delete the file without running it.',
        isCorrect: true,
        explanation:
          'Correct! The operating system runs files based on their final extension (`.exe`). The attacker inserted `.pdf` in the filename hoping the user would mistake it for a document. Running this file executes arbitrary code on the computer.',
      },
      {
        id: 'opt-c',
        text: 'The file is completely safe as long as the student has an updated web browser.',
        isCorrect: false,
        explanation:
          'Incorrect: Once downloaded and executed locally on the operating system, the browser sandbox no longer protects the computer.',
      },
      {
        id: 'opt-d',
        text: 'The file was corrupted during download; renaming the extension to `.pdf` will safely fix the document.',
        isCorrect: false,
        explanation:
          'Incorrect: The file contains executable binary code, not PDF data. Renaming it does not change its malicious payload and risks accidental execution later.',
      },
    ],
    hint: 'Look at the very last extension after the final period: what does `.exe` tell the operating system to do?',
    evidenceNote:
      'Formative understanding check. Evaluates learner ability to identify masqueraded executable payloads.',
  },

  independentPractice: {
    id: 'prac-cm003-l02',
    version: '1.0.0',
    rubricRevision: '2026-11-05',
    title: 'Independent Practice: Evaluating a Spear-Phishing Communication',
    scenario:
      'You receive an email appearing to come from the "Placement Assistance Office" with the subject "URGENT: Re-confirm placement profile or be removed from recruiting drive".\n\nThe email body contains:\n"Dear Student,\nDue to a server synchronization glitch, your resume file was corrupted. Click the link below immediately to verify your profile:\nhttp://placements-university-support.info/update?student_id=9821\nFailure to update within 6 hours will cancel your campus interview privileges."',
    prompt:
      'List the specific security red flags present in this message and explain the safest procedure to verify whether the placement office genuinely needs your information.',
    options: [
      {
        id: 'p-opt-a',
        text: 'Red flags: Extreme coercive urgency ("within 6 hours"), generic unpersonalized greeting, unencrypted HTTP link, and an unfamiliar third-party `.info` domain instead of the university’s official `.edu` domain. Safe procedure: Do not click the link; contact the university placement office directly through their verified campus phone directory or official internal portal.',
        isCorrect: true,
        explanation:
          'Correct! The email exhibits all hallmarks of social engineering: coercive deadlines, generic greeting, insecure protocol (HTTP), and a lookalike `.info` domain. The only safe verification path is out-of-band communication through established official campus channels.',
      },
      {
        id: 'p-opt-b',
        text: 'The email is legitimate because it mentions real university placement drives and includes a specific student ID number in the link.',
        isCorrect: false,
        explanation:
          'Incorrect: Attackers frequently scrape student rosters or directory data to insert authentic-looking numbers and context (spear-phishing).',
      },
      {
        id: 'p-opt-c',
        text: 'Click the link, but only provide your student email address and not your password.',
        isCorrect: false,
        explanation:
          'Incorrect: Navigating to an attacker-controlled site exposes your IP, browser fingerprint, and risks drive-by download vulnerabilities.',
      },
      {
        id: 'p-opt-d',
        text: 'Forward the email to all other students in your batch so they can update their profiles too.',
        isCorrect: false,
        explanation:
          'Incorrect: Forwarding suspected phishing spreads the threat across the student body.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Identifies social engineering tactics including artificial deadlines and fear of punishment.',
        'Audits the technical properties of the destination URL (unencrypted protocol, third-party TLD).',
        'Recommends an out-of-band verification process using known authentic communication channels.',
      ],
      evidenceMethod: 'Unfamiliar worked response with threat modeling justification rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Session-evaluated formative practice. Measures real-world social engineering identification and out-of-band verification.',
  },

  recap: {
    summaryPoints: [
      'Phishing relies on social engineering (urgency, authority, fear) to bypass human skepticism.',
      'Always inspect the final domain and TLD; beware of lookalike characters and punycode domains.',
      'Webpages running in a browser sandbox cannot detect computer viruses or scan local hardware.',
      'Apply the principle of least privilege: deny notification and hardware prompts unless strictly required by a trusted tool.',
      'Watch out for double extensions (`.pdf.exe`) and never execute untrusted binary payloads or macros.',
    ],
    deliberatePracticePrompt:
      'Check your web browser notification settings right now (e.g. Settings -> Privacy & Security -> Site Settings -> Notifications). Audit the list of allowed sites. Remove any website you do not actively recognize or rely upon.',
    nextSuggestedOutcome: {
      id: 'CM-003-L03',
      title: 'Explain what data a browser and a website may retain',
      status: 'Planned Outcome',
    },
  },
}
