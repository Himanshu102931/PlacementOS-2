import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM073_L01: LessonDefinition = {
  metadata: {
    id: 'CM-073-L01',
    moduleId: 'CM-073',
    moduleTitle: 'Verbal ability',
    competencyId: 'APT-04',
    competencyTitle: 'Find claims and evidence in reading passages',
    title: 'Reading Comprehension: Distinguishing Primary Claims from Empirical Evidence',
    family: 'Placement',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-072-L03',
        title: 'Conditional Reasoning: Modus Ponens, Modus Tollens, and Fallacies of Plausibility',
        status: 'satisfied',
        detail: 'Logical inference and evidence evaluation.',
      },
    ],
    learningObjectives: [
      'Deconstruct non-fiction passages into three core rhetorical tiers: Thesis / Main Claim, Empirical Evidence, and Author Commentary / Speculation.',
      'Differentiate between verifiable empirical evidence (data, measurements, citations) and subjective opinions or value judgments.',
      'Locate textual proof sentences that directly support an author\'s central claim without importing external assumptions.',
      'Detect distractors in reading comprehension exams (statements that are true in real life but unmentioned or unsupported by the text).',
      'Answer claim-evidence reading comprehension questions with 100% text-grounded accuracy under timed conditions.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm073l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-073-L01',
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
        title: 'Toulmin, Stephen. The Uses of Argument (Updated Edition)',
        url: 'https://www.cambridge.org/core/books/uses-of-argument/272C3D37F2C77AC7C7C5BF46C0A19586',
        note: 'Foundational framework for dissecting arguments into Claims, Data/Evidence, and Warrants.',
      },
      {
        title: 'Educational Testing Service (ETS). GRE Verbal Reasoning Practice & Argument Analysis',
        url: 'https://www.ets.org/gre',
        note: 'Standard methodology for objective, passage-grounded reading comprehension assessment.',
      },
    ],
  },

  epigraph: {
    quote: 'In reading comprehension, the text is the only world that exists. What is not written does not count.',
    citation: 'Verbal Assessment Principle',
  },

  why: {
    context:
      'Every major campus hiring test (TCS Verbal, Infosys Verbal Ability, AMCAT, eLitmus) includes reading comprehension passages followed by analytical questions. These tests evaluate whether an aspiring engineer can read technical documentation, business requirements, or bug reports and separate hard verifiable evidence from opinion.',
    importance:
      'The #1 mistake candidates make is bringing their own outside knowledge into the passage. A question asks: "What evidence does the author provide?", and candidates choose an answer that sounds scientifically true in real life, but which the passage never actually stated! Mastering text-grounded reading comprehension ensures you score full marks without falling for outside-knowledge traps.',
    successCriteria: [
      'Identify the main claim (thesis) of an original passage.',
      'Pinpoint the exact sentence containing factual evidence supporting a claim.',
      'Reject tempting distractor options that import unstated external facts.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic paragraph structure (topic sentence, body, concluding sentence).',
      'The difference between a fact (verifiable measurement) and an opinion (subjective belief).',
    ],
    reassurance:
      'You never need prior expertise in the passage\'s topic. The correct answer is always stated or directly entailed by the words on the page.',
  },

  sections: [
    {
      id: 'sec-claim-vs-evidence-structure',
      title: '1. Anatomy of an Argument: Claim, Evidence, and Commentary',
      lead: 'An argument consists of what the author wants you to believe (claim) and the proof offered (evidence).',
      paragraphs: [
        'When reading an assessment passage, categorize every sentence into one of three structural tiers:',
        '1. **Primary Claim (Thesis)**: The central assertion or conclusion the author argues for. (e.g., *"Distributed asynchronous microservices increase overall system resilience during peak traffic."*)',
        '2. **Empirical Evidence (Data / Proof)**: Verifiable facts, experimental metrics, historical records, or measurable observations that substantiate the claim. (e.g., *"During Black Friday testing, the asynchronous architecture processed 45,000 requests per second with zero connection dropouts."*)',
        '3. **Commentary / Speculation**: The author\'s personal interpretation, prediction, or recommendation that extends beyond the observed data. (e.g., *"Therefore, every software company should abandon monolithic architectures immediately."*)',
      ],
      tables: [
        {
          id: 'tbl-cm073-l01-tiers',
          caption: 'The Three Tiers of Textual Arguments',
          headers: ['Component', 'Definition', 'Signal Words / Indicators', 'Verification Test'],
          rows: [
            ['Claim', 'The central statement being argued', '"Thus", "Therefore", "It is evident that", "We contend"', 'Can be challenged with "Why should I believe this?"'],
            ['Evidence', 'Verifiable factual support or data', '"Studies show", "Measured at", "According to data", "For example"', 'Can be verified objectively with numbers or records'],
            ['Commentary', 'Subjective interpretation or advice', '"Ideally", "Perhaps", "Crucially", "Should", "Must"', 'Reflects author values or future forecasts'],
          ],
        },
      ],
    },
    {
      id: 'sec-the-outside-knowledge-trap',
      title: '2. The Outside-Knowledge Trap: Grounding in the Text',
      lead: 'Exam test-makers design incorrect options that are true in real life but completely absent from the passage.',
      paragraphs: [
        'Consider a passage about electric vehicle battery wear. In real life, you might know that lithium-ion batteries degrade in freezing temperatures. If the question asks: "What causes battery wear according to the passage?", and the text ONLY mentions high-speed charging heat, choosing "freezing weather" is **WRONG**!',
        '**The Golden Rule of Reading Comprehension**:',
        '- You must treat the passage as a closed, self-contained universe.',
        '- If a statement cannot be proven using an exact sentence in the text, it is **unsupported**—even if it won a Nobel Prize in real life.',
        '- Before selecting an answer, always locate the exact "proof sentence" in the passage.',
      ],
    },
    {
      id: 'sec-evidence-types',
      title: '3. Strong Evidence vs. Weak Anecdote',
      lead: 'Differentiate between robust empirical data and single isolated anecdotes.',
      paragraphs: [
        'Authors frequently use different forms of support, which questions ask you to evaluate:',
        '- **Empirical / Statistical Evidence**: Quantitative data collected across controlled samples (e.g., a double-blind trial of 1,000 subjects). This provides strong generalization.',
        '- **Anecdotal Evidence**: A single story or individual observation (e.g., *"My uncle switched to Linux and experienced zero crashes"*). Anecdotes illustrate an idea, but they do NOT constitute rigorous proof.',
        '- Recognizing whether an author supports a claim with systematic data or merely an isolated anecdote is a key critical thinking skill in placement verbal sections.',
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm073-l01-passage-analysis',
    title: 'Dissecting an Original Argument Passage',
    context: 'Analyzing a passage on developer pair programming.',
    scenario:
      'Passage: "Although many engineering managers worry that pair programming cuts engineering output by half, empirical telemetry shows otherwise. In a six-month controlled study across 40 software teams at a telecommunications firm, teams utilizing continuous pair programming produced 15% fewer production defects compared to solo programmers, while completing feature stories only 12% slower in wall-clock time. While pairing may initially feel socially exhausting to introverted developers, its reduction in post-release hotfixes makes it an essential engineering practice for mission-critical software." Question: What specific evidence does the author provide to counter the concern that pair programming halves output?',
    steps: [
      {
        stepNumber: 1,
        title: 'Locate the targeted counter-claim in the passage',
        action: 'Find where the author addresses output reduction',
        explanation: 'Sentence 1 introduces the manager worry: "pair programming cuts engineering output by half". Sentence 2 presents the evidence.',
        codeOrStructure: 'Target: Counter to output being halved',
        expectedOutcome: 'Proof sentence located',
      },
      {
        stepNumber: 2,
        title: 'Extract the specific empirical evidence from Sentence 2',
        action: 'Read the data metrics',
        explanation: 'The author cites: "In a six-month controlled study across 40 software teams... completing feature stories only 12% slower in wall-clock time" (with 15% fewer defects).',
        codeOrStructure: 'Empirical data: 40 teams, 6 months, 12% slower (not 50% slower!)',
        expectedOutcome: 'Quantitative metrics extracted',
      },
      {
        stepNumber: 3,
        title: 'Evaluate answer choices against the exact text',
        action: 'Reject unmentioned claims',
        explanation: 'Evidence is the 12% speed reduction in a 40-team study. Do not select options mentioning "pair programmers are happier" or "it saves company money", because the text does not state those claims.',
        codeOrStructure: 'Correct: The 40-team study showing feature completion was only 12% slower.',
        expectedOutcome: 'Text-grounded answer chosen',
      },
    ],
    takeaway: 'Find the exact sentence with empirical metrics to support the claim, rejecting any outside extrapolations.',
  },

  misconceptions: [
    {
      id: 'misc-cm073-l01-common-sense-substitution',
      misconception: 'If an answer choice is common sense, it is automatically the right answer.',
      reality: 'Assessment test-writers deliberately construct incorrect "trap" options using popular common-sense beliefs. If the text does not explicitly mention that fact, choosing it results in an immediate deduction.',
      whyItMatters: 'Relying on common sense instead of passage evidence causes high failure rates on verbal tests.',
    },
    {
      id: 'misc-cm073-l01-claim-is-evidence',
      misconception: 'A boldly stated assertion is the same thing as evidence.',
      reality: 'A claim is an assertion ("Remote work increases productivity"). Evidence is the verifiable proof that backs it up ("Telemetry across 500 remote staff showed a 22% increase in completed tickets").',
      whyItMatters: 'Confusing claims with evidence leads to picking topic sentences instead of data sentences.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm073-l01',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Identifying Text-Grounded Evidence',
    prompt:
      'Read the following short original passage:\n\n> "Urban rooftop farming has gained widespread popularity, with advocates promoting it as the ultimate solution to metropolitan food scarcity. However, recent agricultural audits suggest caution. A 2025 environmental survey of 85 rooftop plots in Chicago found that high wind speeds and intense solar exposure increased soil evaporation by 40% compared to ground-level gardens, requiring double the municipal water usage. While localized produce reduces transportation emissions, the severe water footprint of rooftop soil beds remains a serious barrier to large-scale adoption."\n\nAccording to the passage, what **specific evidence** does the author present to justify caution regarding rooftop farming?',
    options: [
      {
        id: 'opt-a',
        text: 'A 2025 survey of 85 Chicago rooftop plots showing a 40% increase in soil evaporation and double the municipal water usage.',
        isCorrect: true,
        explanation:
          'Correct! This is the explicit empirical evidence presented in Sentence 3 ("A 2025 environmental survey of 85 rooftop plots in Chicago found that high wind speeds... increased soil evaporation by 40%... requiring double the municipal water usage"). It is directly stated in the text with precise data.',
      },
      {
        id: 'opt-b',
        text: 'Rooftop vegetables contain dangerous chemical pollutants from city smog.',
        isCorrect: false,
        explanation: 'Incorrect: While this might sound plausible in real life, the passage never mentions chemical smog or vegetable toxicity!',
      },
      {
        id: 'opt-c',
        text: 'The weight of wet soil damages the structural integrity of residential building roofs.',
        isCorrect: false,
        explanation: 'Incorrect: Structural roof damage is an outside assumption not discussed in the text.',
      },
      {
        id: 'opt-d',
        text: 'Urban rooftop farming has failed to reduce transportation emissions.',
        isCorrect: false,
        explanation: 'Incorrect: The text explicitly states the opposite: "While localized produce reduces transportation emissions...".',
      },
    ],
    hint: 'Look for the sentence with numbers and measurements (Chicago, 85 plots, 40%, water usage).',
    evidenceNote: 'Verifies identification of explicit empirical evidence and rejection of ungrounded distractor choices.',
    version: '1.0.0',
    answerKeyRevision: 'cm073l01-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm073-l01',
    title: 'Independent Practice: Distinguishing Author Opinion from Factual Evidence',
    scenario:
      'Consider the following passage:\n\n> "Modern code review tools have transformed open-source collaboration. Automated linters and continuous integration bots now flag formatting issues and regression test failures instantly. A two-year audit of the Linux kernel repository revealed that automated bot triage reduced initial patch review turnaround times from 72 hours down to 18 hours. In my judgment, this proves that human code reviewers will soon become entirely obsolete, and developers who resist AI-driven pull request mergers are clinging to an outdated past."\n\nAn assessment question asks you to analyze the structure of this argument.',
    prompt:
      'Which statement correctly classifies the factual evidence versus the author\'s commentary in this passage?',
    options: [
      {
        id: 'p-opt-a',
        text: 'The factual evidence is the repository audit showing patch review turnaround decreased from 72 hours to 18 hours; the claim that human code reviewers will become entirely obsolete is subjective commentary.',
        isCorrect: true,
        explanation:
          'Correct! The two-year audit of turnaround time (72h to 18h) is measurable empirical data. The assertion that "human reviewers will soon become obsolete" is introduced with "In my judgment" and represents the author\'s subjective speculation, unsupported by long-term extinction data.',
      },
      {
        id: 'p-opt-b',
        text: 'The obsolescence of human code reviewers is proven factual evidence; the 72-to-18-hour turnaround is an unverified anecdote.',
        isCorrect: false,
        explanation: 'Incorrect: Inverted! Turnaround times are measured empirical facts; human obsolescence is future speculation.',
      },
      {
        id: 'p-opt-c',
        text: 'Both statements are verifiable empirical facts.',
        isCorrect: false,
        explanation: 'Incorrect: A future prediction introduced with "In my judgment" cannot be an empirical fact.',
      },
      {
        id: 'p-opt-d',
        text: 'The passage contains zero factual evidence.',
        isCorrect: false,
        explanation: 'Incorrect: The kernel repository telemetry audit provides verifiable evidence.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Distinguishes empirical telemetry (72h to 18h turnaround) from subjective opinion ("In my judgment... human reviewers will become obsolete").',
        'Recognizes signal words indicating author opinion and future extrapolation.',
        'Accurately classifies argument components without bias.',
      ],
      evidenceMethod: 'Argument component classification and empirical vs opinion verification',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies ability to separate verifiable empirical evidence from subjective commentary in technical prose.',
  },

  recap: {
    summaryPoints: [
      'A primary claim is the central thesis; empirical evidence is the verifiable data that proves it.',
      'Always treat reading comprehension passages as closed universes; never import unmentioned real-world facts.',
      'Pinpoint the exact "proof sentence" before selecting an answer choice.',
      'Distinguish quantitative empirical studies from isolated subjective anecdotes and opinions.',
      'Watch out for distractor options that are true in real life but absent from the text.',
    ],
    deliberatePracticePrompt:
      'Read a short tech blog post. Underline the main claim in blue, the numerical evidence in green, and the author\'s opinion in red.',
    nextSuggestedOutcome: {
      id: 'CM-073-L03',
      title: 'Infer context-sensitive word meanings',
      status: 'Planned Outcome',
    },
  },
}
