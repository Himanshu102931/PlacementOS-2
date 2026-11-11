import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM004_L03: LessonDefinition = {
  metadata: {
    id: 'CM-004-L03',
    moduleId: 'CM-004',
    moduleTitle: 'Documentation and reliable search',
    competencyId: 'DIG-04',
    competencyTitle: 'Find and evaluate authoritative technical documentation and specifications',
    title: 'Verifying AI-Generated Code and Technical Instructions',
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
      {
        id: 'CM-004-L02',
        title: 'Comparing Claims with Original Sources and Version Dates',
        status: 'satisfied',
        detail: 'Assumes familiarity with checking version dates and changelogs.',
      },
    ],
    learningObjectives: [
      'Explain how Large Language Models generate code probabilistically rather than through logical verification.',
      'Define AI hallucination in technical contexts, including non-existent packages, invented CLI flags, and deprecated APIs.',
      'Execute a 4-step verification protocol before executing any AI-suggested command or terminal script.',
      'Recognize security hazards in AI code, including package typosquatting, insecure defaults, and hardcoded credentials.',
      'Audit AI-generated code against official documentation and local isolated test executions.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm004l03-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-004-L03',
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
        title: 'US Cybersecurity and Infrastructure Security Agency (CISA): Guidelines for Secure AI System Development',
        url: 'https://www.cisa.gov/resources-tools/resources/guidelines-secure-ai-system-development',
        note: 'Guidelines for evaluating risks and automated outputs of machine-learning systems.',
      },
      {
        title: 'OWASP Top 10 for Large Language Model Applications',
        url: 'https://owasp.org/www-project-top-10-for-large-language-model-applications/',
        note: 'Catalog of vulnerabilities in LLM systems, including supply chain risks and hallucinated dependencies.',
      },
      {
        title: 'ACM Digital Library: On the Dangers of Stochastic Parrots',
        url: 'https://dl.acm.org/doi/10.1145/3442188.3445922',
        note: 'Seminal paper examining the statistical nature of generative language modeling.',
      },
    ],
  },

  epigraph: {
    quote: 'An AI assistant is an enthusiastic junior intern who has read every textbook in the library, has zero hands-on experience, and never admits when it is guessing.',
    citation: 'Software Engineering AI Mental Model',
  },

  why: {
    context:
      'Generative AI tools (chatbots, code assistants, automated autocomplete) have become ubiquitous. Many beginners treat AI answers as unquestioned truth, copying complex terminal commands directly into their machines. When the AI hallucinates a non-existent package or invents a destructive shell flag, the developer suffers data loss or introduces security vulnerabilities.',
    importance:
      'AI tools can be productive assistants, but only when operated by developers who possess the critical verification skills to audit their output. Treating AI as an untrusted draft rather than an authoritative source is a mandatory engineering standard.',
    successCriteria: [
      'Explain why LLMs produce confident-sounding incorrect technical output.',
      'Perform a 4-step verification check on any AI-generated shell command or code block.',
      'Verify that every package, function, and CLI flag suggested by an AI exists in the official documentation.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Experience interacting with a chatbot or code assistant.',
      'Basic familiarity with reading official documentation from CM-004-L01.',
    ],
    reassurance:
      'We do not tell you to avoid AI; we teach you how professional engineers verify AI suggestions so you can build software safely and productively.',
  },

  sections: [
    {
      id: 'sec-how-llms-work',
      title: '1. How LLMs Generate Code: Plausibility vs. Correctness',
      lead: 'Language models predict statistically probable text tokens; they do not run, test, or logically verify code.',
      paragraphs: [
        'A Large Language Model (LLM) is a statistical pattern-matching system trained on billions of lines of text and code. When you ask it a technical question, it calculates the most likely sequence of next words or code tokens based on its training data.',
        'Crucially, **the model does not have a compiler, a test harness, or a runtime environment**. It does not "know" if a function exists, nor does it test the logic. It generates code that *looks* like code written by humans for similar problems.',
        'Because incorrect, deprecated, and buggy code exists on the public internet, language models frequently reproduce those exact bugs with complete fluency and authoritative tone. When the model encounters a gap in its training, it does not stop to say "I don\'t know"—it generates a statistically plausible token sequence, creating an invented function or package name.',
      ],
      keyTerms: [
        {
          term: 'Statistical Token Prediction',
          definition: 'The process by which an LLM selects subsequent words or characters based on statistical probabilities learned during training.',
        },
        {
          term: 'AI Hallucination',
          definition: 'The confident generation by a machine-learning model of false, non-existent, or invented facts, APIs, packages, or citations.',
        },
      ],
      callout: {
        type: 'analogy',
        title: 'Analogy: The Confident Actor Reading a Script',
        content:
          'Imagine an actor playing a brain surgeon on a television drama. The actor speaks medical terminology with flawless pronunciation, serious tone, and absolute confidence. However, the actor has never attended medical school and cannot perform surgery. Trusting an LLM without verification is like asking the actor to perform brain surgery based solely on how confident they sounded.',
        limitation:
          'Unlike actors, LLMs synthesize vast volumes of real syntax and can write functional code—but their outputs remain drafts requiring expert verification.',
      },
    },
    {
      id: 'sec-hallucination-risks',
      title: '2. Common Technical AI Failure Modes',
      lead: 'AI code failures follow distinct, predictable patterns: hallucinations, deprecated patterns, and subtle logic flaws.',
      paragraphs: [
        'Watch for these three primary failure modes in AI-generated answers:',
        '1. **Hallucinated Packages and APIs (Dependency Confusion)**: The AI suggests installing a package that sounds logical (e.g. `pip install python-secure-jwt-validator`). The package does not exist in the official repository! Attackers exploit this by registering these hallucinated package names with malicious code (package squatting), so anyone copying the AI prompt infects their computer.',
        '2. **Invented CLI Flags**: The AI suggests a terminal command with non-existent flags (e.g., `tar -xvf archive.tar.gz --preserve-everything`). Running commands with invented flags can cause commands to fail or trigger unexpected destructive options.',
        '3. **Security Inversion**: AI models prioritize giving answers that "work quickly" over security. They regularly generate code that disables SSL verification (`verify=False`), hardcodes API keys in plain text, or uses insecure SQL concatenation vulnerable to SQL injection.',
      ],
      keyTerms: [
        {
          term: 'Package Squatting (Typosquatting)',
          definition: 'A supply-chain attack where a malicious actor registers commonly misspelled or AI-hallucinated package names containing malware.',
        },
        {
          term: 'Security Inversion',
          definition: 'The tendency of AI code generators to disable security controls or validation checks to make a snippet compile with minimal code.',
        },
      ],
    },
    {
      id: 'sec-verification-protocol',
      title: '3. The 4-Step Technical Verification Protocol',
      lead: 'Never execute AI code without running the 4-step verification protocol.',
      paragraphs: [
        'Before you paste any AI-suggested code into your project or execute a command in your terminal, perform these four steps:',
        '1. **Step 1: Inspect the Command**: Read every word and flag. If there is a flag you do not recognize (e.g. `-rf`, `--force`), do not run it. Look up the command in the official manual (run `man <command>` or `<command> --help`).',
        '2. **Step 2: Verify Package Existence**: If the AI suggests installing an external library (via `npm`, `pip`, or `cargo`), search the official package registry (`pypi.org`, `npmjs.com`). Verify that the package has an active maintainer, thousands of downloads, and linked source repository.',
        '3. **Step 3: Check Official API Documentation**: If the AI calls a library function (e.g., `requests.get(..., timeout=5)`), verify the parameter names in the official library documentation.',
        '4. **Step 4: Execute in an Isolated Sandbox**: Run unfamiliar code in an isolated directory, throwaway virtual environment, or scratch REPL before integrating it into a production codebase.',
      ],
      keyTerms: [
        {
          term: 'Verification Protocol',
          definition: 'A systematic procedure for validating the correctness, safety, and authenticity of computer code before execution.',
        },
        {
          term: 'Isolated Sandbox',
          definition: 'A controlled computing environment with restricted access to system files, network connections, and permanent databases.',
        },
      ],
    },
  ],

  diagram: {
    id: 'dia-cm004-ai-protocol',
    type: 'ascii-flow',
    title: 'Figure 4.3 — The 4-Step AI Verification Pipeline',
    caption:
      'AI suggestions must flow through inspection, package verification, doc lookup, and sandboxed testing before production integration.',
    ariaLabel:
      'Flowchart: AI Output -> Step 1: Read & Understand -> Step 2: Verify Registry -> Step 3: Check Official Docs -> Step 4: Run in Sandbox -> Accepted Code.',
    plateLabelEditorial: 'Plate 4.3 — Pipeline for Auditing and Verifying AI-Generated Software Artifacts',
  },

  workedExample: {
    id: 'ex-cm004-ai-audit',
    title: 'Worked Example: Auditing an AI-Generated Data Fetching Script',
    context:
      'A student asks an AI chatbot: "How do I make an HTTP GET request in Python and ignore SSL errors if the certificate is self-signed?" The AI provides a code snippet.',
    scenario:
      'AI Generated Code:\n```python\nimport requests\nresponse = requests.get("https://internal.api.local/data", verify=False)\nprint(response.json())\n```',
    steps: [
      {
        stepNumber: 1,
        title: 'Identify Dangerous Security Flags',
        action: 'Inspect the parameters in the code',
        explanation:
          'The AI included `verify=False`.',
        expectedOutcome: 'Flag identified: Disables TLS certificate verification.',
      },
      {
        stepNumber: 2,
        title: 'Consult the Official Documentation',
        action: 'Look up `requests.get` parameter `verify` on `docs.python-requests.org`',
        explanation:
          'The official documentation warns:\n"Setting verify to False drops all security. Requests can not verify the identity of the server, making the connection vulnerable to Man-in-the-Middle (MITM) attacks. A warning is emitted by default."',
        expectedOutcome: 'Confirmed: Severe security hazard for production code.',
      },
      {
        stepNumber: 3,
        title: 'Evaluate the Missing Robustness Requirements',
        action: 'Check for error handling and timeouts',
        explanation:
          'The AI code omitted the `timeout` argument. In `requests`, omitting `timeout` means the program will hang indefinitely if the remote server fails to respond. Furthermore, it assumes `response.json()` will always succeed without error checking.',
        expectedOutcome: 'Flaws identified: Missing timeout, missing response status check.',
      },
      {
        stepNumber: 4,
        title: 'Produce the Verified, Secure Alternative',
        action: 'Rewrite using documented best practices',
        explanation:
          'Instead of `verify=False`, pass the custom certificate path (`verify="/path/to/custom-ca.pem"`), supply an explicit `timeout=10`, and call `response.raise_for_status()`.',
        expectedOutcome: 'Safe, verified, production-ready code produced.',
      },
    ],
    takeaway:
      'The AI provided the shortest snippet that appeared to work, but it sacrificed security and reliability. The developer\'s verification step caught the flaw before deployment.',
  },

  misconceptions: [
    {
      id: 'misc-cm004-3-1',
      misconception: 'If an AI chatbot gives me code that looks clean and well-commented, it is guaranteed to work.',
      reality:
        'LLMs excel at writing beautiful, well-formatted comments for completely broken or non-existent logic. Visual elegance in code has zero correlation with runtime correctness.',
      whyItMatters:
        'Judging code by its visual formatting rather than its logical behavior leads to severe production bugs.',
    },
    {
      id: 'misc-cm004-3-2',
      misconception: 'An AI model knows when it is making up information.',
      reality:
        'Language models do not possess self-awareness or a truth monitor. They generate tokens based on probabilities. A hallucination is generated with the exact same mathematical confidence as an authentic fact.',
      whyItMatters:
        'Asking the AI "Are you sure?" will usually just yield another confident, fabricated justification.',
    },
    {
      id: 'misc-cm004-3-3',
      misconception: 'AI code assistants should never be used by developers.',
      reality:
        'AI tools are valuable productivity boosters for generating boilerplate, exploring documentation options, and drafting regexes—provided the engineer independently verifies every line against official documentation.',
      whyItMatters:
        'The goal is informed, critical verification, not irrational rejection or blind trust.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm004-l03',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-05',
    title: 'Guided Understanding Check: AI Command Verification',
    prompt:
      'A developer asks an AI assistant: "How do I clear disk space on my Linux server?" The AI responds with:\n`sudo rm -rf /tmp/* /var/log/* --preserve-root --force-clean`\nWhat should the developer do before running this command?',
    options: [
      {
        id: 'opt-a',
        text: 'Immediately copy and paste the command with `sudo` because the AI stated it was designed for Linux servers.',
        isCorrect: false,
        explanation:
          'Incorrect: Running unverified recursive delete commands with root privileges (`sudo rm -rf`) can permanently destroy system files and crash the operating system.',
      },
      {
        id: 'opt-b',
        text: 'Consult the official `man rm` documentation to verify what every flag means, observe that `--force-clean` is a completely hallucinated non-existent flag, and avoid blindly running destructive recursive commands.',
        isCorrect: true,
        explanation:
          'Correct! The AI hallucinated the flag `--force-clean`. Running recursive `rm -rf` commands as root is hazardous. Verifying the command in the official manual exposes the hallucination and prevents accidental system corruption.',
      },
      {
        id: 'opt-c',
        text: 'Ask the AI: "Did you make up `--force-clean`?" and believe whatever answer it provides.',
        isCorrect: false,
        explanation:
          'Incorrect: Asking an LLM to self-evaluate frequently produces confident circular rationalizations.',
      },
      {
        id: 'opt-d',
        text: 'Replace `sudo` with `admin` and run it on Windows.',
        isCorrect: false,
        explanation:
          'Incorrect: `rm` is a Unix command; Windows uses different commands like `del` or PowerShell `Remove-Item`.',
      },
    ],
    hint: 'Look closely at the flags in the command: is `--force-clean` an actual option for the standard Linux `rm` utility?',
    evidenceNote:
      'Formative understanding check. Evaluates learner ability to identify hallucinated flags and destructive command risks.',
  },

  independentPractice: {
    id: 'prac-cm004-l03',
    version: '1.0.0',
    rubricRevision: '2026-11-05',
    title: 'Independent Practice: Supply Chain Defense Against AI Package Hallucinations',
    scenario:
      'You are building a Python utility to validate international phone numbers. An AI assistant generates the following installation instruction and code:\n```bash\npip install py-phonenumber-validator-pro\n```\n```python\nimport phonenumber_validator_pro as pnv\nis_valid = pnv.quick_validate("+1-555-0199")\n```\nBefore running `pip install`, you open `pypi.org` (the official Python Package Index) to verify the package.',
    prompt:
      'What specific evidence on `pypi.org` would prove that this package is an authentic, trusted library rather than a hallucination or malicious typosquat, and what should you do if the search returns zero results?',
    options: [
      {
        id: 'p-opt-a',
        text: 'Authentic package indicators: High weekly download numbers, verified maintainer account, active link to a public GitHub/GitLab source repository with recent commits, and clear documentation. If pypi.org returns zero results: The package is an AI hallucination; do not install it. Instead, search pypi.org for established standard libraries (such as `phonenumbers`, Google’s official port) and check its official documentation.',
        isCorrect: true,
        explanation:
          'Correct! Verifying package health on PyPI (downloads, repository links, release history) protects against supply chain attacks. If a package does not exist, it is a hallucination; searching for the canonical community standard (such as `phonenumbers`) allows you to write safe, working code.',
      },
      {
        id: 'p-opt-b',
        text: 'If pypi.org returns zero results, you should create an empty text file with that name on your desktop to satisfy the import statement.',
        isCorrect: false,
        explanation:
          'Incorrect: Creating an empty file does not provide the validation logic or functionality.',
      },
      {
        id: 'p-opt-c',
        text: 'Any package returned by an AI is automatically approved by the Python Software Foundation and does not require PyPI verification.',
        isCorrect: false,
        explanation:
          'Incorrect: LLMs do not coordinate with package registries; they frequently invent non-existent names.',
      },
      {
        id: 'p-opt-d',
        text: 'Run `pip install --force-reinstall` until the package downloads.',
        isCorrect: false,
        explanation:
          'Incorrect: Forcing reinstallation of a non-existent package will simply fail with 404 Not Found.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Identifies verifiable metrics on official package registries (download count, maintainer history, linked source repository).',
        'Recognizes a zero-result search as conclusive evidence of an AI package hallucination.',
        'Replaces hallucinated packages with authoritative, well-maintained community standards.',
      ],
      evidenceMethod: 'Unfamiliar worked response with supply-chain security auditing rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Session-evaluated formative practice. Measures real-world supply chain threat defense and AI verification skill.',
  },

  recap: {
    summaryPoints: [
      'LLMs generate code through statistical token prediction, not logical execution or verified testing.',
      'AI models frequently hallucinate non-existent package names, invented CLI flags, and deprecated syntax with high confidence.',
      'Treat AI code as an unverified draft written by an enthusiastic intern.',
      'Follow the 4-step verification protocol: inspect commands, verify package existence on official registries, check documentation, and test in an isolated sandbox.',
      'Never execute destructive commands or install unverified packages suggested by an AI assistant.',
    ],
    deliberatePracticePrompt:
      'Open an AI chatbot. Ask it for a Python command to perform an obscure task. Before copying any code, open the official documentation and locate the exact function signature. Did the AI invent any arguments?',
    nextSuggestedOutcome: {
      id: 'CM-005-L02',
      title: 'Predict outputs after arithmetic and string operations',
      status: 'Planned Outcome',
    },
  },
}
