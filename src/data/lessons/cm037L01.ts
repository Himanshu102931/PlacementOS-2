import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM037_L01: LessonDefinition = {
  metadata: {
    id: 'CM-037-L01',
    moduleId: 'CM-037',
    moduleTitle: 'Documentation and responsible projects',
    competencyId: 'TOOL-05',
    competencyTitle: 'Write project READMEs, reproduction steps, and transparent architecture documentation',
    title: 'Crafting Comprehensive Project READMEs with Setup and Verification Guides',
    family: 'Engineering',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-004-L01',
        title: 'Finding and Navigating Official Technical Documentation',
        status: 'satisfied',
        detail: 'Diataxis documentation framework and authoritative references.',
      },
      {
        id: 'CM-036-L03',
        title: 'Authoring Actionable Defect Reports with Clear Reproduction Steps',
        status: 'satisfied',
        detail: 'Step-by-step reproduction and environment specification.',
      },
    ],
    learningObjectives: [
      'Structure a professional repository README using standard open-source conventions.',
      'Document prerequisite environments, language versions, and dependency installation steps accurately.',
      'Provide copy-pasteable execution instructions for local development servers and test suites.',
      'Document environment variable configurations using a sanitized .env.example template.',
      'Audit a README for "works on my machine" assumptions and stale setup commands.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm037l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-037-L01',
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
        title: 'Make a README: Standard README Template and Guidelines',
        url: 'https://www.makeareadme.com/',
        note: 'Open-source standard for repository documentation and onboarding workflows.',
      },
      {
        title: 'GitHub Docs: About READMEs',
        url: 'https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes',
        note: 'Official GitHub specifications for root README rendering and repository profiles.',
      },
    ],
  },

  epigraph: {
    quote: 'If your software cannot be installed and tested from a fresh git clone in under ten minutes using the README, it does not matter how brilliant your code is; no one will use it.',
    citation: 'Open Source Community Maxim',
  },

  why: {
    context:
      'A repository without a clear README is an abandoned house: visitors cannot tell what the software does, collaborators cannot get it to run on their machines, and potential employers cannot verify your claims. Programmers often assume everyone already has the right database installed, knows the magic environment variables, or knows which script to run.',
    importance:
      'Writing an accurate, reproducible README is the defining mark of a mature software engineer. It provides the front door to your codebase and ensures any developer can clone, install, test, and run your project reliably.',
    successCriteria: [
      'Draft a full Markdown README containing Title, Overview, Prerequisites, Quickstart, Test Commands, and Architecture summary.',
      'Create a sanitized `.env.example` file that documents required environment variables without leaking credentials.',
      'Execute a clean-room verification test by cloning into a fresh directory and following the README instructions verbatim.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic Markdown syntax (headings, code blocks, lists).',
      'Running terminal commands (git clone, npm install, npm test).',
    ],
    reassurance:
      'We break down the README into a reusable, copy-pasteable blueprint that you can apply to every personal, academic, and professional project.',
  },

  sections: [
    {
      id: 'sec-readme-anatomy',
      title: '1. The Anatomical Blueprint of a Professional README',
      lead: 'A repository README serves as the project charter, onboarding manual, and quality receipt.',
      paragraphs: [
        'When developers visit a GitHub repository, the README is the first document rendered below the file tree. A comprehensive README contains six core sections:',
        '1. **Project Title & One-Sentence Pitch**: What is the project, and what concrete problem does it solve?',
        '2. **Architecture & Core Technologies**: What stack does it use? (e.g. React 19, TypeScript, Vite, Python 3.12, SQLite).',
        '3. **Prerequisites**: Explicit runtime and tooling versions required (e.g. `Node.js >= 20.0.0`, `Git >= 2.40`).',
        '4. **Quickstart / Local Setup**: Exact step-by-step terminal commands to clone, install dependencies, and launch the dev server.',
        '5. **Testing & Verification**: How to run the automated test suite, linter, and build check.',
        '6. **Directory Structure & Licensing**: A brief map of repository directories and the open-source license.',
      ],
      keyTerms: [
        {
          term: 'README',
          definition: 'A text or Markdown document in the root directory of a software repository containing essential setup, architecture, and operational instructions.',
        },
        {
          term: 'Clean-Room Verification',
          definition: 'Testing documentation by cloning the repository on a fresh machine or isolated directory to verify that setup steps work without ambient undeclared dependencies.',
        },
      ],
    },
    {
      id: 'sec-quickstart-exactness',
      title: '2. The Quickstart: Verbatim Copy-Pasteable Commands',
      lead: 'Setup commands must be literal, exact, and tested; never leave steps to guesswork.',
      paragraphs: [
        'Avoid vague instructions like "Install the dependencies and set up the database." What command installs dependencies? `npm install`? `pip install -r requirements.txt`? `poetry install`?',
        'A great Quickstart provides fenced shell code blocks with literal commands that users can copy and paste directly into their terminal.',
        'Always specify the exact default port and URL where the application will be accessible (e.g. `http://localhost:5173`).',
      ],
      codeBlocks: [
        {
          language: 'markdown',
          code: `## Quickstart

### 1. Clone the repository
\`\`\`bash
git clone https://github.com/organization/placementos-2.git
cd placementos-2
\`\`\`

### 2. Verify prerequisites
Ensure you have Node.js 20+ and npm installed:
\`\`\`bash
node --version  # Must be >= 20.0.0
npm --version
\`\`\`

### 3. Install dependencies
\`\`\`bash
npm install
\`\`\`

### 4. Start the development server
\`\`\`bash
npm run dev
\`\`\`
Open [http://localhost:5173](http://localhost:5173) in your browser.`,
          caption: 'Exemplary copy-pasteable Quickstart section in Markdown.',
        },
      ],
    },
    {
      id: 'sec-env-configuration',
      title: '3. Environment Variables and the .env.example Protocol',
      lead: 'Never commit secret API keys or passwords; document them using a sanitized .env.example template.',
      paragraphs: [
        'Modern applications rely on environment variables for API endpoints, database credentials, and secrets. A critical security rule: **NEVER commit `.env` files containing real secrets to Git!** Add `.env` to your `.gitignore`.',
        'However, if a new developer clones the repo and `.env` is ignored, how do they know which variables are needed?',
        'The industry protocol is committing a **`.env.example`** file. It lists every required environment variable with dummy placeholder values and explanatory comments.',
        'Document in your README: `cp .env.example .env`, followed by instructions on how to fill in the required keys.',
      ],
      codeBlocks: [
        {
          language: 'bash',
          code: `# .env.example - Copy to .env and configure local values
PORT=3000
DATABASE_URL="file:./dev.db"
API_TIMEOUT_MS=5000

# Optional: third-party analytics (leave blank in local dev)
ANALYTICS_KEY=""`,
          caption: 'Sanitized .env.example template illustrating secret isolation.',
        },
      ],
    },
    {
      id: 'sec-verification-commands',
      title: '4. Documenting Verification and Quality Gates',
      lead: 'A README must document how to verify that the project is healthy using automated tests.',
      paragraphs: [
        'When reviewing a project, senior engineers and hiring managers do not just want to see code; they want to see how quality is verified.',
        'Always include a dedicated **Verification & Testing** section listing the exact commands to:',
        '- Run unit and integration tests (e.g. `npm test` or `pytest`).',
        '- Run code linters (e.g. `npm run lint` or `flake8`).',
        '- Run production builds and typecheckers (e.g. `npm run build` or `mypy .`).',
        'Documenting test commands proves that your project adheres to professional quality engineering standards.',
      ],
      codeBlocks: [
        {
          language: 'markdown',
          code: `## Verification & Quality Gates

Run the automated test suite:
\`\`\`bash
npm test
\`\`\`

Run ESLint static code analysis:
\`\`\`bash
npm run lint
\`\`\`

Verify production TypeScript compilation:
\`\`\`bash
npm run build
\`\`\``,
          caption: 'Standard verification commands in repository documentation.',
        },
      ],
    },
  ],

  workedExample: {
      id: 'ex-cm037-l01-cleanroom-audit',
      title: 'Performing a Clean-Room README Audit',
      context: 'Validating documentation before publishing an open-source library.',
      scenario: 'You want to verify that a teammate on a fresh laptop can get your project running without asking you for help.',
      steps: [
        {
          stepNumber: 1,
          title: 'Clone into a disposable directory',
          action: 'Use a temporary scratch folder',
          explanation: 'Testing in your current working directory masks missing files or global tool dependencies.',
          codeOrStructure: 'git clone . /tmp/test-clone\ncd /tmp/test-clone',
          expectedOutcome: 'Clean isolated repository checkout',
        },
        {
          stepNumber: 2,
          title: 'Follow README instructions literally',
          action: 'Copy-paste each command in sequence without skipping',
          explanation: 'Do not use your memory or shortcut habits; execute only what is written in the README.',
          codeOrStructure: 'npm install\ncp .env.example .env\nnpm test',
          expectedOutcome: 'Dependencies install and tests pass 100%',
        },
        {
          stepNumber: 3,
          title: 'Remediate missing instructions',
          action: 'Identify failure points and update README',
          explanation: 'If a step failed because a package or tool was omitted, document it in Prerequisites.',
          codeOrStructure: '# Added missing requirement to README:\n# Prerequisites: Requires Python >= 3.10 and SQLite3',
          expectedOutcome: 'Guaranteed 100% reproducible onboarding',
        },
      ],
      takeaway: 'A clean-room verification audit exposes missing prerequisites and guarantees effortless onboarding.',
    },

  misconceptions: [
    {
      id: 'misc-cm037-l01-assumed-tools',
      misconception: 'Everyone has the same global command-line tools installed that you have on your laptop.',
      reality: 'Other developers may not have global yarn, pnpm, docker, or specific Python versions installed. Always specify versions and prefer project-local dependencies (e.g. npx).',
      whyItMatters: 'Assuming global tools causes onboarding failures on team member laptops.',
    },
    {
      id: 'misc-cm037-l01-commit-secrets',
      misconception: 'Putting API keys in .env.example is fine if it is just a sandbox or dev test key.',
      reality: 'Public repositories are scanned by automated bots within seconds of being pushed. Any API key in a repository will be scraped, abused, and revoked.',
      whyItMatters: 'Always use placeholder dummy tokens like "your_api_key_here" in .env.example.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm037-l01',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Identifying Flaws in Project Setup Guides',
    prompt:
      'A developer shares a repository for a web app. The README states:\n\n```markdown\n## Setup\nJust run `npm start` and open the app!\n```\n\nA new contributor clones the repository, runs `npm start`, and immediately receives:\n`sh: react-scripts: command not found` followed by `Error: Cannot find module \'./config.json\'`.\n\nWhat critical setup steps did the README fail to document?',
    options: [
      {
        id: 'opt-a',
        text: 'It failed to document installing dependencies (`npm install`) and failed to provide a template or instructions for generating the required `config.json` configuration file.',
        isCorrect: true,
        explanation:
          'Correct! The contributor received "command not found" because `npm install` was never executed to download local packages from package.json, and received "Cannot find module" because a required configuration file was omitted without instructions.',
      },
      {
        id: 'opt-b',
        text: 'It should have instructed the user to restart their operating system first.',
        isCorrect: false,
        explanation: 'Incorrect: Node.js projects do not require OS reboots; they require dependency installation.',
      },
      {
        id: 'opt-c',
        text: 'The developer should have committed the `node_modules` folder to Git.',
        isCorrect: false,
        explanation: 'Incorrect: node_modules should NEVER be committed to Git; it should be installed via npm install.',
      },
      {
        id: 'opt-d',
        text: 'The developer should have required contributors to edit code in root admin mode.',
        isCorrect: false,
        explanation: 'Incorrect: Running development servers with root/sudo permissions is an unsafe security antipattern.',
      },
    ],
    hint: 'What command must be run in a fresh clone before any npm scripts can work? And where was config.json supposed to come from?',
    evidenceNote: 'Checks ability to identify missing dependency installation and configuration steps in README documentation.',
    version: '1.0.0',
    answerKeyRevision: 'cm037l01-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm037-l01',
    title: 'Independent Practice: Structuring an Open-Source Project README',
    scenario:
      'You are open-sourcing a Node.js utility library called `csv-cleaner` that strips malformed UTF-8 characters and trims whitespace from CSV files. It requires Node 18+, has an automated test suite in Vitest, and provides a CLI command `npx csv-cleaner <file>`.',
    prompt:
      'Which README Markdown snippet represents the most professional, accurate, and reproducible documentation structure?',
    options: [
      {
        id: 'p-opt-a',
        text: `# csv-cleaner

A lightweight, zero-dependency Node.js utility to sanitize malformed UTF-8 characters and trim whitespace in CSV data files.

## Prerequisites
- Node.js >= 18.0.0
- npm >= 9.0.0

## Installation
\`\`\`bash
npm install -g csv-cleaner
# Or use directly via npx:
npx csv-cleaner ./data.csv --output ./clean.csv
\`\`\`

## Local Development & Setup
\`\`\`bash
git clone https://github.com/example/csv-cleaner.git
cd csv-cleaner
npm install
\`\`\`

## Running Tests
Run the automated Vitest suite:
\`\`\`bash
npm test
\`\`\`

## License
MIT (c) 2026`,
        isCorrect: true,
        explanation:
          'Correct! Contains a concise one-sentence description, explicit Node/npm version prerequisites, both global and npx usage commands, clone and install instructions, test commands, and license attribution.',
      },
      {
        id: 'p-opt-b',
        text: '# csv-cleaner\n\nRuns fast. Run `node index.js` to see it work. Ping me on Slack for questions.',
        isCorrect: false,
        explanation: 'Incorrect: Un-actionable, lacks prerequisites, install instructions, test commands, and open-source license.',
      },
      {
        id: 'p-opt-c',
        text: '# csv-cleaner\n\nDownload the zip from my Google Drive link and copy node_modules over.',
        isCorrect: false,
        explanation: 'Incorrect: Violates standard Git repository workflows and dependency management practices.',
      },
      {
        id: 'p-opt-d',
        text: '# Documentation\n\nSee code comments for setup instructions.',
        isCorrect: false,
        explanation: 'Incorrect: Forces developers to read source code rather than providing a structured README.',
      },
    ],
    rubric: {
      observableCriteria: [
        'States clear title and one-sentence value proposition.',
        'Specifies explicit runtime version prerequisites (Node >= 18.0.0).',
        'Provides copy-pasteable clone, install, and test commands.',
        'Includes license attribution.',
      ],
      evidenceMethod: 'README specification analysis and reproducible onboarding audit',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies mastery of professional README authoring standards.',
  },

  recap: {
    summaryPoints: [
      'The README is the front door of your repository: charter, setup manual, and quality guide.',
      'Required sections: Overview, Architecture, Prerequisites, Quickstart, Testing, and License.',
      'Provide literal, copy-pasteable terminal commands; never leave dependency steps to guesswork.',
      'Never commit real secrets; provide a sanitized .env.example template.',
      'Always document how to execute the automated test suite (e.g. npm test).',
      'Perform clean-room audits in a fresh directory to verify that your README actually works.',
    ],
    deliberatePracticePrompt:
      'Open one of your personal repositories. Review its README against the 6-part blueprint. Add a missing Prerequisites section with explicit Node/Python versions and a Testing section with exact commands.',
    nextSuggestedOutcome: {
      id: 'CM-044-L02',
      title: 'Select methods and status codes for typical actions',
      status: 'Planned Outcome',
    },
  },
}
