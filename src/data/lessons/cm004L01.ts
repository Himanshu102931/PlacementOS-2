import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM004_L01: LessonDefinition = {
  metadata: {
    id: 'CM-004-L01',
    moduleId: 'CM-004',
    moduleTitle: 'Documentation and reliable search',
    competencyId: 'DIG-04',
    competencyTitle: 'Find and evaluate authoritative technical documentation and specifications',
    title: 'Finding and Navigating Official Technical Documentation',
    family: 'Foundations',
    level: 'Absolute Beginner',
    estimatedMinutes: 15,
    estimatedMinutesLabel: '12–15 minutes (estimated)',
    prerequisites: [
      {
        id: 'NONE',
        title: 'Zero prior development experience required',
        status: 'satisfied',
        detail: 'Assumes basic search engine and web navigation skills.',
      },
    ],
    learningObjectives: [
      'Distinguish primary authoritative documentation from secondary tutorials, blog posts, and community Q&A forums.',
      'Identify the canonical documentation home for core technologies (Python, MDN, standard RFCs, vendor references).',
      'Use targeted search engine syntax (exact quotes, `site:` filters, version qualifiers) to isolate documentation.',
      'Navigate typical documentation structures: Getting Started guides, API references, tutorials, and release changelogs.',
      'Diagnose technical errors by locating the authoritative specification for standard library functions.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm004l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-004-L01',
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
        title: 'Python Software Foundation: Official Python Documentation',
        url: 'https://docs.python.org/3/',
        note: 'Canonical standard library reference, language tutorial, and language reference.',
      },
      {
        title: 'Mozilla Developer Network (MDN) Web Docs',
        url: 'https://developer.mozilla.org/',
        note: 'The primary open-web standard documentation for HTML, CSS, JavaScript, and Web APIs.',
      },
      {
        title: 'Google Search Central: Refine Web Searches with Search Operators',
        url: 'https://support.google.com/websearch/answer/2466433',
        note: 'Advanced search syntax including site:, filetype:, and quotation modifiers.',
      },
    ],
  },

  epigraph: {
    quote: 'The fastest developer is not the one who memorizes every function, but the one who can locate the authoritative reference in thirty seconds.',
    citation: 'Software Engineering Craft Maxim',
  },

  why: {
    context:
      'Novices often begin troubleshooting by typing vague queries into search engines or AI chats and blindly copying code snippets from unverified blog posts. When those snippets fail or introduce security flaws, the novice has no mental model of how to verify the ground truth. Professional software engineers rely on primary documentation.',
    importance:
      'Technologies evolve continuously. A tutorial written three years ago may teach deprecated patterns. Knowing how to find, read, and verify official documentation is the defining skill that separates self-directed engineers from perpetual copy-paste coders.',
    successCriteria: [
      'Locate the official documentation page for a standard library function in less than one minute.',
      'Differentiate between primary documentation and secondary opinionated summaries.',
      'Formulate precise search queries using domain-specific operators (`site:`, version tags).',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic experience searching the web using search engines.',
      'No programming language experience required.',
    ],
    reassurance:
      'Official documentation can seem intimidating and dense with technical jargon. We teach you how documentation is organized so you can read it like a dictionary rather than a novel.',
  },

  sections: [
    {
      id: 'sec-primary-vs-secondary',
      title: '1. Primary Authoritative Sources vs. Secondary Summaries',
      lead: 'Documentation exists on a hierarchy of credibility: canonical specifications at the top, community commentary below.',
      paragraphs: [
        'When searching for the solution to a technical problem, you will encounter two categories of information:',
        '• **Primary (Canonical) Documentation**: Maintained directly by the creators, standards bodies, or core maintainers of the language or tool. Examples: `docs.python.org` for Python, MDN Web Docs for web standards, `nodejs.org/docs` for Node.js, and IEEE/W3C/IETF RFCs. Primary sources are definitive: they define how the software actually behaves, its parameters, return types, and exceptions.',
        '• **Secondary (Community) Sources**: Tutorials, blog posts, YouTube videos, and forum answers (such as Stack Overflow). Secondary sources are valuable for understanding "how someone else used it", but they are frequently out-of-date, opinionated, or incomplete.',
        'Always anchor your understanding in the primary documentation. Use secondary tutorials for initial orientation, but verify the exact parameters, edge cases, and deprecation notices in the official manual.',
      ],
      keyTerms: [
        {
          term: 'Canonical Documentation',
          definition: 'The official, authoritative reference materials published directly by the creators or governing body of a software project.',
        },
        {
          term: 'Deprecation',
          definition: 'A formal status indicating that a software feature is superseded and will be removed in future versions; developers are warned not to use it.',
        },
      ],
      callout: {
        type: 'analogy',
        title: 'Analogy: The Legal Statute vs. Social Media Commentary',
        content:
          'Think of official documentation as the actual written legal law published in the government gazette. A blog post or forum thread is a conversation among neighbors discussing what they think the law means. When there is a dispute or subtle edge case, the written statute is the only ground truth.',
        limitation:
          'Unlike legal statutes, well-maintained software documentation often includes interactive examples and beginner-friendly tutorials alongside strict specifications.',
      },
    },
    {
      id: 'sec-search-precision',
      title: '2. High-Precision Technical Search Syntax',
      lead: 'Vague natural language queries yield low-quality SEO blogs; technical search operators isolate canonical docs.',
      paragraphs: [
        'Default search engine algorithms prioritize engagement, advertising revenue, and search-engine-optimized (SEO) blog farms. To bypass spam and reach official documentation directly, master these search operators:',
        '• **`site:` Operator**: Restricts results exclusively to a specific trusted domain.\n  Example: `site:docs.python.org json.loads` returns only pages from the official Python documentation.',
        '• **Quotation Marks `""`**: Enforces an exact phrase match, critical when searching for specific error messages or function names.\n  Example: `"TypeError: can only concatenate str"` prevents the search engine from treating words as independent suggestions.',
        '• **Version Qualifiers**: Always include the major version number to avoid viewing ancient documentation.\n  Example: `python 3.12 datetime` instead of just `python datetime`.',
        '• **Minus Sign `-`**: Excludes irrelevant or noisy terms.\n  Example: `python sort list -w3schools`.',
      ],
      keyTerms: [
        {
          term: 'Search Operator',
          definition: 'Special characters and commands that refine the scope and criteria of a web search query (e.g., site:, quotes).',
        },
        {
          term: 'SEO Content Farm',
          definition: 'Websites designed to capture search traffic with low-quality, automated, or rehashed articles rather than accurate, maintained technical insight.',
        },
      ],
    },
    {
      id: 'sec-doc-navigation',
      title: '3. Reading Documentation: Structure and Mental Navigation',
      lead: 'Official documentation is designed for lookup, not cover-to-cover reading.',
      paragraphs: [
        'Most technical documentation suites are structured into four distinct areas (the Diátaxis documentation framework):',
        '1. **Tutorials (Learning-Oriented)**: Step-by-step lessons designed for newcomers to build their first project.',
        '2. **How-To Guides (Problem-Oriented)**: Recipes showing how to accomplish a specific real-world goal (e.g., "How to parse CSV files with custom delimiters").',
        '3. **Reference (Information-Oriented)**: The definitive, comprehensive dictionary of every module, class, function, parameter, and error. This is where you verify exact function signatures.',
        '4. **Explanation / Architecture (Understanding-Oriented)**: Deep-dive articles explaining the design philosophy, memory models, and execution architecture of the system.',
        'When you have an error in code, go straight to the **Reference** documentation. Inspect the function signature: what arguments are required? What default values exist? What exception is raised if an invalid argument is passed?',
      ],
      keyTerms: [
        {
          term: 'API Reference',
          definition: 'Detailed technical descriptions of an Application Programming Interface, cataloging functions, arguments, return types, and exceptions.',
        },
        {
          term: 'Function Signature',
          definition: 'The formal definition of a function specifying its name, parameters, type annotations, and return type.',
        },
      ],
    },
  ],

  diagram: {
    id: 'dia-cm004-doc-hierarchy',
    type: 'ascii-flow',
    title: 'Figure 4.1 — The Documentation Hierarchy and Diátaxis Quadrants',
    caption:
      'Information is divided into learning-oriented tutorials, practical how-to guides, definitive reference specs, and conceptual explanations.',
    ariaLabel:
      'Diagram showing four documentation quadrants: Tutorials (for beginners), How-To Guides (for tasks), Reference (technical specifications), and Explanation (conceptual context).',
    plateLabelEditorial: 'Plate 4.1 — The Four Quadrants of Authoritative Technical Documentation',
  },

  workedExample: {
    id: 'ex-cm004-search-refinement',
    title: 'Worked Example: Resolving a Python Function Signature with Search Operators',
    context:
      'A beginner programmer wants to split a string into a maximum of two parts in Python using the `split()` method. Their initial search for `how to split string in python` returns 20 generic beginner blogs full of ads.',
    scenario:
      'We formulate a targeted search strategy to land directly on the authoritative Python library reference page.',
    steps: [
      {
        stepNumber: 1,
        title: 'Identify the Canonical Home of the Language',
        action: 'Determine the authoritative domain for Python documentation',
        explanation:
          'Python’s canonical documentation is hosted at `docs.python.org`. Any other domain is secondary.',
        expectedOutcome: 'Target domain identified: docs.python.org.',
      },
      {
        stepNumber: 2,
        title: 'Construct the High-Precision Query',
        action: 'Combine the site operator, function name, and version',
        explanation:
          'Query: `site:docs.python.org/3 str.split`\nBy restricting search to `docs.python.org/3`, the search engine skips all third-party blogs and lands on the Python 3 string methods documentation.',
        expectedOutcome: 'First search result is the official library reference.',
      },
      {
        stepNumber: 3,
        title: 'Read the Function Signature in the Reference',
        action: 'Locate str.split() in the documentation table',
        explanation:
          'The official signature reads:\n`str.split(sep=None, maxsplit=-1)`\nThe documentation explicitly states:\n"If maxsplit is given, at most maxsplit splits are done (thus, the list will have at most maxsplit+1 elements)."',
        expectedOutcome: 'Exact parameter identified: `maxsplit=1`.',
      },
      {
        stepNumber: 4,
        title: 'Apply the Verified Knowledge',
        action: 'Write code backed by the official specification',
        explanation:
          'Code: `"user=admin=true".split("=", 1)` returns `["user", "admin=true"]`.',
        expectedOutcome: 'Problem solved correctly with zero guessing.',
      },
    ],
    takeaway:
      'Using the `site:` operator with canonical domains bypasses low-quality SEO farms and delivers the definitive function signature directly.',
  },

  misconceptions: [
    {
      id: 'misc-cm004-1-1',
      misconception: 'The top Google search result is always the most accurate technical answer.',
      reality:
        'Search engine rankings reflect search engine optimization (SEO) algorithms, keywords, and domain popularity, not technical correctness. Low-quality scraper sites frequently outrank official documentation.',
      whyItMatters:
        'Blindly trusting top search results leads developers to adopt outdated, inefficient, or vulnerable code snippets.',
    },
    {
      id: 'misc-cm004-1-2',
      misconception: 'Real software developers never need to read documentation because they memorize all syntax.',
      reality:
        'Professional engineers read official documentation daily. Technologies change constantly, and nobody memorizes thousands of parameters, optional flags, and edge-case exceptions.',
      whyItMatters:
        'Feeling ashamed to check documentation slows down learning; consulting official references is a hallmark of senior engineering practice.',
    },
    {
      id: 'misc-cm004-1-3',
      misconception: 'Stack Overflow answers are authoritative specifications.',
      reality:
        'Stack Overflow is a community Q&A forum. Answers represent individual user opinions that may have been written for a different version of the language ten years ago.',
      whyItMatters:
        'Treating community answers as specifications causes hard-to-diagnose compatibility bugs.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm004-l01',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-05',
    title: 'Guided Understanding Check: Official Documentation Identification',
    prompt:
      'A developer is building a web page and wants to verify the exact allowed values and accessibility rules for the HTML `<dialog>` element. Which of the following sources is the PRIMARY AUTHORITATIVE reference for web platform standards?',
    options: [
      {
        id: 'opt-a',
        text: 'A personal coding tutorial blog post published on Medium in 2021.',
        isCorrect: false,
        explanation:
          'Incorrect: Medium articles are personal opinions and frequently become outdated as browser standards evolve.',
      },
      {
        id: 'opt-b',
        text: 'MDN Web Docs (developer.mozilla.org) or the WHATWG HTML Living Standard.',
        isCorrect: true,
        explanation:
          'Correct! MDN Web Docs is the industry-standard primary documentation maintained collaboratively by browser vendors, and the WHATWG Living Standard is the official open specification governing HTML.',
      },
      {
        id: 'opt-c',
        text: 'An anonymous answer on a community discussion board with 3 upvotes.',
        isCorrect: false,
        explanation:
          'Incorrect: Community forum posts are unverified secondary sources.',
      },
      {
        id: 'opt-d',
        text: 'A video tutorial titled "Learn HTML in 15 Minutes".',
        isCorrect: false,
        explanation:
          'Incorrect: Video tutorials are secondary introductory overviews that rarely cover full API specifications or edge-case accessibility rules.',
      },
    ],
    hint: 'Look for the source maintained directly by browser vendors and web standards bodies.',
    evidenceNote:
      'Formative understanding check. Evaluates learner ability to identify authoritative web documentation.',
  },

  independentPractice: {
    id: 'prac-cm004-l01',
    version: '1.0.0',
    rubricRevision: '2026-11-05',
    title: 'Independent Practice: Formulating High-Precision Documentation Queries',
    scenario:
      'You are developing a Python 3.12 data analysis script. Your code encounters an unexpected error when calling `math.isclose()` with negative tolerances. You need to inspect the official parameter documentation to check whether negative tolerance values are permitted.',
    prompt:
      'Formulate the most precise web search query to find the official parameter documentation on `docs.python.org`, and state which section of the documentation you should navigate to.',
    options: [
      {
        id: 'p-opt-a',
        text: 'Query: `site:docs.python.org/3 "math.isclose"` ; Navigate directly to the Python Standard Library reference for the `math` module to inspect the function signature and ValueError conditions.',
        isCorrect: true,
        explanation:
          'Correct! Using `site:docs.python.org/3` restricts the search to modern Python 3 documentation, and `"math.isclose"` guarantees exact match. Navigating to the standard library reference page reveals that negative tolerances raise a `ValueError` by definition.',
      },
      {
        id: 'p-opt-b',
        text: 'Query: `python math error help please` ; Scroll through random forum threads until someone mentions math.',
        isCorrect: false,
        explanation:
          'Incorrect: Vague queries with words like "help please" trigger low-quality forum chatter rather than technical reference manuals.',
      },
      {
        id: 'p-opt-c',
        text: 'Query: `site:wikipedia.org math tolerance` ; Read the history of mathematics on Wikipedia.',
        isCorrect: false,
        explanation:
          'Incorrect: Wikipedia covers historical and mathematical concepts, not the Python standard library API specification.',
      },
      {
        id: 'p-opt-d',
        text: 'Query: `python math isclose -docs.python.org` ; Exclude the official documentation so you only see third-party tutorials.',
        isCorrect: false,
        explanation:
          'Incorrect: Excluding the official documentation is the exact opposite of good engineering practice.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Applies the `site:` search operator restricted to canonical documentation (`docs.python.org/3`).',
        'Uses exact quotation matching for technical function identifiers.',
        'Identifies the Standard Library Reference as the appropriate documentation quadrant for function signatures.',
      ],
      evidenceMethod: 'Unfamiliar worked response with technical information-retrieval rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Session-evaluated formative practice. Measures real-world documentation retrieval and query formulation skill.',
  },

  recap: {
    summaryPoints: [
      'Primary documentation (official project docs, RFCs) is the ground truth of software behavior; secondary blogs and forums are opinionated commentary.',
      'Use high-precision search operators (`site:docs.python.org/3`, exact quotes) to bypass low-quality SEO farms.',
      'Always qualify search queries with the major version (e.g. Python 3 vs Python 2) to prevent viewing obsolete syntax.',
      'Documentation is structured into Tutorials, How-To Guides, Reference specs, and Explanations (the Diátaxis framework).',
      'When debugging, consult the Reference documentation to inspect function signatures, parameters, default values, and raised exceptions.',
    ],
    deliberatePracticePrompt:
      'Pick a built-in Python function you have heard of (e.g., `enumerate`, `zip`, or `sorted`). Open your browser, search using `site:docs.python.org/3 "<function_name>"`, and read its official signature. What default arguments does it take?',
    nextSuggestedOutcome: {
      id: 'CM-004-L02',
      title: 'Compare claims with original sources and version dates',
      status: 'Planned Outcome',
    },
  },
}
