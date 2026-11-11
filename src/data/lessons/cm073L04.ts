import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM073_L04: LessonDefinition = {
  metadata: {
    id: 'CM-073-L04',
    moduleId: 'CM-073',
    moduleTitle: 'Verbal ability',
    competencyId: 'APT-04',
    competencyTitle: 'Summarize an argument without adding unsupported facts',
    title: 'Faithful Synthesis: Summarizing Arguments Without Distortions or Extrapolations',
    family: 'Placement',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-073-L01',
        title: 'Reading Comprehension: Distinguishing Primary Claims from Empirical Evidence',
        status: 'satisfied',
        detail: 'Thesis and claim identification.',
      },
      {
        id: 'CM-073-L03',
        title: 'Contextual Vocabulary: Polysemy, Structural Clues, and Precision Interpretation',
        status: 'satisfied',
        detail: 'Lexical precision and context grounding.',
      },
    ],
    learningObjectives: [
      'Define the four criteria of an objective, faithful summary: Completeness, Proportionality, Accuracy, and Zero Extraneous Extrapolation.',
      'Detect the four classic summary traps in placement verbal exams: Too Narrow, Too Broad, Distorted Emphasis, and Unsupported Additions.',
      'Differentiate between an author\'s nuanced conditional conclusion and an over-generalized absolute statement.',
      'Eliminate distractor summary options that inject plausible but unmentioned real-world speculation.',
      'Synthesize multi-paragraph technical and argumentative passages into faithful 1-2 sentence summaries under exam time limits.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm073l04-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-073-L04',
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
        title: 'Graff, Gerald & Birkenstein, Cathy. They Say / I Say: The Moves That Matter in Academic Writing (Chapter 2: The Art of Summarizing)',
        url: 'https://wwnorton.com/books/9780393631678',
        note: 'Authoritative guide to balanced, faithful representation of another writer\'s argument.',
      },
      {
        title: 'Swales, J. M. & Feak, C. B. Academic Writing for Graduate Students (Unit 5: Writing Summaries)',
        url: 'https://www.press.umich.edu/2173936/academic_writing_for_graduate_students_3rd_ed',
        note: 'Guidelines for eliminating author bias, avoiding distortion, and selecting central thesis points.',
      },
    ],
  },

  epigraph: {
    quote: 'To summarize faithfully is to see through another\'s eyes without clouding their vision with your own.',
    citation: 'Rhetorical Analysis Principle',
  },

  why: {
    context:
      'In everyday software development, you will summarize meeting transcripts, write incident post-mortems, and condense multi-page architecture RFCs into executive summaries. In placement verbal exams, "Which choice best summarizes the passage?" is one of the highest-weight question formats across corporate hiring platforms.',
    importance:
      'The most seductive trap in reading exams is the "Unsupported Addition": an answer choice that sounds brilliant, insightful, and completely true, but which adds a conclusion the original author never made. In engineering, reporting unverified extrapolations as established facts causes severe architectural and management failures. Mastering faithful summarization builds professional integrity.',
    successCriteria: [
      'Evaluate candidate summaries against the 4 criteria: complete, proportional, accurate, un-extrapolated.',
      'Identify and eliminate Too Narrow, Too Broad, and Unsupported Addition traps.',
      'Select the unique summary that captures the author\'s main claim and key qualification without distortion.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Identifying primary claims and supporting evidence from CM-073-L01.',
      'Recognizing qualifying words like *some, often, under specific conditions* vs absolute words like *all, always, never*.',
    ],
    reassurance:
      'A great summary does not need to repeat every fact. It acts like a coat hanger: it holds the main jacket (the thesis) and the pants (the primary evidence), leaving the accessories behind.',
  },

  sections: [
    {
      id: 'sec-four-criteria-of-summary',
      title: '1. The Four Pillars of a Faithful Summary',
      lead: 'An objective summary must balance coverage, accuracy, and strict fidelity to the text.',
      paragraphs: [
        'A faithful summary must satisfy four strict criteria:',
        '1. **Accuracy**: Reflects the author\'s true stance without twisting words, inverting causality, or exaggerating certainty.',
        '2. **Proportionality**: Gives the same relative weight to ideas as the author. If an author writes four paragraphs about database index overhead and one sentence acknowledging memory caching, a summary focused primarily on memory caching is disproportionate.',
        '3. **Completeness of Main Claim**: Captures both the thesis AND any critical qualifications or counterarguments the author explicitly included.',
        '4. **Zero Extraneous Extrapolation**: Contains NO opinions, background facts, or future predictions that were not directly stated in the original passage.',
      ],
    },
    {
      id: 'sec-the-four-summary-traps',
      title: '2. The Four Classic Summary Traps in Assessment Exams',
      lead: 'Placement test designers construct four predictable types of incorrect summary options.',
      paragraphs: [
        'When evaluating multiple-choice summary options, check for these four red flags:',
        '1. **Trap 1: The "Too Narrow" Distractor**: Selects a single true detail from one paragraph and presents it as the summary of the whole passage. (e.g., *"The passage explains that B-Trees store data in 4KB disk blocks."* -> True, but misses the central thesis on query optimization).',
        '2. **Trap 2: The "Too Broad" Distractor**: Blows the argument up to an overly grand universal claim that exceeds what the author proved. (e.g., *"The passage proves that all databases will soon be replaced by cloud key-value stores."*)',
        '3. **Trap 3: The "Distorted Emphasis" Distractor**: Takes a minor concession or background point and elevates it above the central thesis, or inverts cause and effect.',
        '4. **Trap 4: The "Unsupported Addition" (Extrapolation Trap)**: The most dangerous trap of all! It presents a sensible, highly believable statement that sounds like a natural next step, but which the text NEVER actually stated or endorsed.',
      ],
      tables: [
        {
          id: 'tbl-cm073-l04-summary-traps',
          caption: 'Diagnostic Rubric for Summary Distractor Traps',
          headers: ['Trap Name', 'Flaw Mechanism', 'Common Indicator', 'Elimination Strategy'],
          rows: [
            ['Too Narrow', 'Only covers one minor body paragraph', 'Mentions specific sub-example without overall thesis', 'Ask: Does this explain the whole text or just one point?'],
            ['Too Broad', 'Exaggerates scope to universal absolutes', '"All", "Every", "Universally", "Guarantees"', 'Check if the author used nuanced qualifiers instead'],
            ['Distorted Emphasis', 'Inverts importance or flips cause/effect', 'Elevates a counter-argument concession into the main point', 'Locate the author\'s primary conclusion sentence'],
            ['Unsupported Addition', 'Injects outside facts or future guesses', 'Sounds very plausible, but zero proof sentences exist', 'Scan the text: Did the author actually say this?'],
          ],
        },
      ],
    },
    {
      id: 'sec-nuance-and-qualifiers',
      title: '3. Respecting Nuance: The Role of Qualifiers',
      lead: 'Authors rarely speak in absolutes; faithful summaries preserve their specific caveats.',
      paragraphs: [
        'Academic and technical authors use careful qualifying language: *tends to, may contribute, in certain network topologies, under high concurrency*.',
        '- If an author states: *"Asynchronous event loops often improve server throughput for I/O-bound workloads"*, a summary stating *"Asynchronous programming always makes all software faster"* is **FALSE**!',
        '- A faithful summary always mirrors the degree of certainty used by the author.',
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm073-l04-summary-evaluation',
    title: 'Evaluating Four Candidate Summaries of a Technical Text',
    context: 'Selecting the best summary in an assessment question.',
    scenario:
      'Passage: "Open-source software libraries have accelerated modern development, allowing startups to build complex platforms in weeks rather than years. However, this convenience introduces hidden security supply-chain risks. Because modern packages routinely depend on hundreds of nested third-party modules, a vulnerability in a single neglected utility package can compromise thousands of downstream enterprise applications. While continuous automated dependency scanners help identify known Common Vulnerabilities and Exposures (CVEs), they cannot detect zero-day exploits or intentional malicious package takeovers. Therefore, engineering organizations must combine automated scanning with selective dependency pinning, strict vendor auditing, and organizational limits on unnecessary external libraries." Which statement best summarizes the passage?',
    steps: [
      {
        stepNumber: 1,
        title: 'Extract central thesis and core qualification',
        action: 'Synthesize the passage core',
        explanation: 'Thesis: Open-source dependencies provide speed but introduce severe supply-chain security risks. Solution/Conclusion: Automated scanning is insufficient on its own; teams must adopt multi-layered defenses (pinning, auditing, limiting libraries).',
        codeOrStructure: 'Core: Speed vs Supply-Chain Risk + Automated Scanning Insufficient alone + Multi-layered defense required',
        expectedOutcome: 'Essence captured',
      },
      {
        stepNumber: 2,
        title: 'Evaluate Option A: "Automated dependency scanners are completely useless against software vulnerabilities."',
        action: 'Check for Distortion / Too Broad',
        explanation: 'Distorted! The author says scanners "help identify known CVEs", not that they are useless. Eliminated.',
        codeOrStructure: 'Option A: Distorted emphasis / Extreme wording',
        expectedOutcome: 'Option A rejected',
      },
      {
        stepNumber: 3,
        title: 'Evaluate Option B: "Startups can build software platforms in weeks by using open-source libraries."',
        action: 'Check for Too Narrow',
        explanation: 'Too Narrow! This is merely the opening introductory fact in Sentence 1. It completely ignores the main topic: supply-chain security! Eliminated.',
        codeOrStructure: 'Option B: Too Narrow',
        expectedOutcome: 'Option B rejected',
      },
      {
        stepNumber: 4,
        title: 'Evaluate Option C: "Governments should pass strict cybersecurity legislation requiring jail time for package maintainers who allow vulnerabilities."',
        action: 'Check for Unsupported Addition',
        explanation: 'Unsupported Addition! The passage never mentions governments, legislation, or jail time. This is wild outside extrapolation. Eliminated.',
        codeOrStructure: 'Option C: Unsupported Addition',
        expectedOutcome: 'Option C rejected',
      },
      {
        stepNumber: 5,
        title: 'Evaluate Option D: "While open-source libraries accelerate development, their nested dependency chains create security risks that require combining automated scanning with defensive management practices."',
        action: 'Check for Accuracy and Completeness',
        explanation: 'Captures the benefits, the specific risk mechanism, the inadequacy of scanning alone, and the author\'s recommended multi-layered approach with zero outside additions. PERFECT!',
        codeOrStructure: 'Option D: Balanced, accurate, grounded.',
        expectedOutcome: 'Option D selected',
      },
    ],
    takeaway: 'Systematically eliminate options that are too narrow, too broad, distorted, or contain unsupported additions.',
  },

  misconceptions: [
    {
      id: 'misc-cm073-l04-plausible-is-authorized',
      misconception: 'If a conclusion makes logical sense as a next step, it belongs in the summary.',
      reality: 'A summary is not a brainstorm of "what should happen next". It is an exact mirror of what the author DID say. Adding unstated policy recommendations or predictions corrupts summary fidelity.',
      whyItMatters: 'Extrapolating beyond the text is the most common reason students fail summary questions.',
    },
    {
      id: 'misc-cm073-l04-longest-is-best',
      misconception: 'The longest answer choice with the most vocabulary words is usually the best summary.',
      reality: 'Long options often pad themselves with irrelevant details or disguised extrapolations. A concise option that accurately connects the thesis with its key condition is far superior.',
      whyItMatters: 'Relying on option length rather than semantic coverage leads to choosing bloated distractors.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm073-l04',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Identifying the Faithful Summary',
    prompt:
      'Read the following short passage:\n\n> "Remote work has undeniably eliminated daily commuting friction, offering engineers flexible schedules and uninterrupted blocks of focus time for complex coding tasks. Yet, long-term organizational surveys reveal an unexpected trade-off: spontaneous cross-team architectural debates and serendipitous problem-solving drop sharply in fully remote environments. Without deliberate, scheduled synchronization rituals, remote engineering departments risk devolving into isolated feature silos that duplicate work and drift out of architectural alignment."\n\nWhich of the following choices represents the most **faithful and balanced summary** of the passage?',
    options: [
      {
        id: 'opt-a',
        text: 'While remote work enhances individual focus and eliminates commutes, it reduces spontaneous cross-team collaboration, creating architectural misalignment risks unless teams establish deliberate synchronization practices.',
        isCorrect: true,
        explanation:
          'Correct! This option captures both sides of the author\'s balanced argument: the benefits (focus, no commutes), the specific downside (loss of spontaneous collaboration leading to silos and misalignment), and the author\'s stated condition (need for deliberate synchronization). It adds zero external assumptions.',
      },
      {
        id: 'opt-b',
        text: 'All technology companies should immediately mandate that software engineers return to physical offices five days a week.',
        isCorrect: false,
        explanation: 'Incorrect: Unsupported Addition! The author never advocates for mandatory return-to-office mandates; they advocate for "deliberate synchronization rituals".',
      },
      {
        id: 'opt-c',
        text: 'Remote work eliminates the stress of traffic and train commutes for software developers.',
        isCorrect: false,
        explanation: 'Incorrect: Too Narrow! This only repeats the introductory concession in Sentence 1 and ignores the entire discussion of architectural silos.',
      },
      {
        id: 'opt-d',
        text: 'Remote software developers are completely unproductive and spend their workdays duplicating tasks.',
        isCorrect: false,
        explanation: 'Incorrect: Distorted Emphasis and Extreme Language! The author notes that remote work provides "uninterrupted blocks of focus time", completely contradicting this exaggerated claim.',
      },
    ],
    hint: 'Look for the choice that captures both the benefit (focus), the risk (silos/misalignment), and the solution (synchronization) without adding return-to-office mandates.',
    evidenceNote: 'Verifies selection of a balanced, non-extrapolated summary and rejection of extreme/unsupported distractors.',
    version: '1.0.0',
    answerKeyRevision: 'cm073l04-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm073-l04',
    title: 'Independent Practice: Detecting the Unsupported Addition Trap',
    scenario:
      'Read the following argument regarding battery recycling:\n\n> "The transition to electric mobility has triggered unprecedented demand for lithium, cobalt, and nickel. While extracting virgin battery minerals through open-pit mining inflicts severe localized ecological damage and consumes millions of gallons of groundwater, current commercial battery recycling facilities capture over 95% of active cathode metals at 60% lower greenhouse gas emissions. Expanding domestic closed-loop recycling infrastructure is therefore the most environmentally viable pathway to sustain the clean transportation transition without exacerbating global mining depletion."\n\nFour candidate summaries are presented.',
    prompt:
      'Which candidate summary commits the **"Unsupported Addition"** fallacy by injecting unmentioned policy claims?',
    options: [
      {
        id: 'p-opt-a',
        text: '"To protect domestic miners from foreign competitors, governments must impose heavy import tariffs on imported recycled lithium batteries."',
        isCorrect: true,
        explanation:
          'Correct! The passage discusses ecological damage, groundwater consumption, and recycling efficiency. It never mentions foreign competitors, domestic miners, trade protectionism, or import tariffs! This is a textbook "Unsupported Addition" distractor that imports an unmentioned political/economic topic.',
      },
      {
        id: 'p-opt-b',
        text: '"Recycling electric vehicle batteries achieves a 95% metal recovery rate with lower emissions than traditional mining."',
        isCorrect: false,
        explanation: 'Incorrect: This is directly stated in the text (though somewhat narrow, it does not commit the unsupported addition trap).',
      },
      {
        id: 'p-opt-c',
        text: '"Expanding battery recycling reduces both mining damage and greenhouse gas emissions, providing a sustainable path for electric vehicle adoption."',
        isCorrect: false,
        explanation: 'Incorrect: This is a faithful, accurate summary of the passage.',
      },
      {
        id: 'p-opt-d',
        text: '"Open-pit mining of battery metals causes severe ecological and groundwater damage."',
        isCorrect: false,
        explanation: 'Incorrect: This is a factual excerpt directly from the text.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Identifies the introduction of foreign competitors and import tariffs as completely ungrounded outside additions.',
        'Distinguishes faithful synthesis from unmentioned political extrapolation.',
        'Demonstrates mastery of text-grounded reading comprehension.',
      ],
      evidenceMethod: 'Unsupported addition detection and argument fidelity verification',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies detection of unsupported extraneous claims in candidate summaries.',
  },

  recap: {
    summaryPoints: [
      'A faithful summary must be accurate, proportional, complete in its core thesis, and free of extraneous additions.',
      'Eliminate the four classic summary traps: Too Narrow, Too Broad, Distorted Emphasis, and Unsupported Additions.',
      'Never select an answer that introduces outside policies, predictions, or opinions not found in the original text.',
      'Preserve the author\'s qualifying language (conditional constraints vs universal absolutes).',
      'The best summary connects the main claim with its primary supporting rationale in concise, balanced prose.',
    ],
    deliberatePracticePrompt:
      'Write a 2-sentence summary of an article you read today. Verify that every single assertion in your summary can be highlighted in the original text.',
    nextSuggestedOutcome: {
      id: 'CM-074-L01',
      title: 'Distinguish untimed learning from timed simulation',
      status: 'Planned Outcome',
    },
  },
}
