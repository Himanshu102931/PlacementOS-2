import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM073_L03: LessonDefinition = {
  metadata: {
    id: 'CM-073-L03',
    moduleId: 'CM-073',
    moduleTitle: 'Verbal ability',
    competencyId: 'APT-04',
    competencyTitle: 'Infer context-sensitive word meanings',
    title: 'Contextual Vocabulary: Polysemy, Structural Clues, and Precision Interpretation',
    family: 'Placement',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-073-L01',
        title: 'Reading Comprehension: Distinguishing Primary Claims from Empirical Evidence',
        status: 'satisfied',
        detail: 'Text-grounded reading comprehension.',
      },
    ],
    learningObjectives: [
      'Define polysemy: words with multiple distinct dictionary definitions whose active meaning is determined solely by sentence context.',
      'Identify four primary types of context clues: Contrast / Antonym Clues, Restatement / Synonymous Apposition Clues, Cause-and-Effect Clues, and Example Clues.',
      'Apply the Substitution Technique: replace an unfamiliar or polysemous word with candidate synonyms to verify semantic coherence.',
      'Avoid selecting the most common everyday definition when a passage utilizes a specialized, technical, or figurative secondary meaning.',
      'Score 100% on "vocabulary-in-context" placement questions by anchoring choices in surrounding sentence syntax.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm073l03-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-073-L03',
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
        title: 'Cruse, D. A. Lexical Semantics (Chapter 3: Context and Meaning)',
        url: 'https://www.cambridge.org/core/books/lexical-semantics/C2B3DE8DC9888915D7FF2A65FF0A2D09',
        note: 'Theoretical exposition of polysemy, context sensitivity, and lexical disambiguation.',
      },
      {
        title: 'Nagy, W. E. & Herman, P. A. (1987). Breadth and depth of vocabulary knowledge',
        url: 'https://psycnet.apa.org/record/1987-98606-000',
        note: 'Empirical research demonstrating how context clues enable rapid, accurate deduction of unknown word meanings.',
      },
    ],
  },

  epigraph: {
    quote: 'A word is not a crystal, transparent and unchanged; it is the skin of a living thought and may vary greatly in color and content according to the circumstances and the time in which it is used.',
    citation: 'Oliver Wendell Holmes Jr. (Towne v. Eisner, 1918)',
  },

  why: {
    context:
      'In technical documentation, bug reports, and placement reading tests, you will encounter words that you thought you knew, used in surprising ways. In software engineering, "race" does not mean a track sprint (it means a concurrency collision); "yield" does not mean giving up (it means pausing a generator function); "compromise" does not mean mutual agreement (it means a security breach).',
    importance:
      'In verbal assessment exams, "vocabulary-in-context" questions test whether you can decipher word meanings dynamically from surrounding text, rather than relying on rote dictionary flashcards. Selecting the most common everyday definition when an author uses a specific secondary meaning is a guaranteed distractor trap.',
    successCriteria: [
      'Identify the 4 major categories of context clues in prose.',
      'Use the Substitution Technique to test candidate synonyms.',
      'Deduce the precise meaning of polysemous words from sentence syntax.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic parts of speech (noun, verb, adjective, adverb).',
      'Synonyms (words with similar meanings) and antonyms (words with opposite meanings).',
    ],
    reassurance:
      'You do not need a photographic memory of the Oxford English Dictionary. The author always leaves structural clues in the surrounding sentences to tell you what they mean.',
  },

  sections: [
    {
      id: 'sec-polysemy-and-context',
      title: '1. The Challenge of Polysemy: Why Dictionaries Aren\'t Enough',
      lead: 'Most English words have multiple distinct definitions. The active meaning is dictated entirely by context.',
      paragraphs: [
        'Consider the common word **"compromise"**:',
        '- In diplomacy: *"The nations reached a peaceful compromise."* (Mutual concession / agreement).',
        '- In cybersecurity: *"The server was compromised by an unauthenticated attacker."* (Security breached / integrity violated).',
        '- In engineering: *"Using substandard bolts will compromise the bridge\'s structural safety."* (Endanger / weaken).',
        'If a reading comprehension passage asks: *"As used in line 4, \'compromise\' most nearly means..."*, choosing "reach an agreement" when the text discusses a database security breach is an immediate blunder. The surrounding sentence structure dictates the active meaning.',
      ],
    },
    {
      id: 'sec-the-four-context-clues',
      title: '2. The Four Pillars of Context Clues',
      lead: 'Authors leave four primary types of structural signals in sentences.',
      paragraphs: [
        'When encountering an unfamiliar or polysemous word, look for these four patterns:',
        '1. **Contrast / Antonym Clues**: The sentence pairs the target word with an opposite concept using pivot words like *however, whereas, although, unlike, conversely*. (e.g., *"Unlike her gregarious and talkative sister, Maya was noticeably **taciturn**."* -> Taciturn means quiet / reserved).',
        '2. **Restatement / Apposition Clues**: The author defines or rephrases the word immediately following commas, dashes, or parentheses. (e.g., *"The system demonstrated high **idempotence**—meaning multiple identical requests produced the exact same database state—preventing duplicate billing."*)',
        '3. **Cause-and-Effect Clues**: A causal relationship explains why something happened using *because, therefore, as a result, consequently*. (e.g., *"Because the legacy codebase was so **convoluted**, even seasoned engineers spent weeks tracing a single function call."* -> Convoluted means overly complicated / tangled).',
        '4. **Example Clues**: Concrete instances clarify the abstract term using *such as, including, for instance*. (e.g., *"The compiler eliminated **redundancies**, such as uncalled helper functions and duplicate variable declarations."* -> Redundancies means unnecessary extra items).',
      ],
      tables: [
        {
          id: 'tbl-cm073-l03-clue-types',
          caption: 'The Four Structural Context Clue Types',
          headers: ['Clue Type', 'Signal Words', 'Example Sentence', 'Inferred Meaning'],
          rows: [
            ['Contrast', 'although, but, whereas, unlike', 'While the initial release was crude, the revision was meticulously refined.', 'Crude = rough / unpolished'],
            ['Restatement', 'that is, meaning, —, in other words', 'The algorithm is deterministic—meaning it always yields the same output for a given input.', 'Deterministic = predictable / repeatable'],
            ['Cause & Effect', 'because, consequently, so that', 'Because the network link was saturated, packet transmission was severely throttled.', 'Throttled = choked / rate-limited'],
            ['Example', 'such as, including, for example', 'Arboreal mammals, including koalas and tree squirrels, have sharp claws.', 'Arboreal = living in trees'],
          ],
        },
      ],
    },
    {
      id: 'sec-substitution-technique',
      title: '3. The Substitution Verification Technique',
      lead: 'To verify your answer, replace the target word with candidate synonyms and read the sentence aloud.',
      paragraphs: [
        'Once you formulate an idea of what the word means:',
        '1. Take each answer choice (A, B, C, D).',
        '2. Mentally insert the candidate word into the original sentence in place of the target word.',
        '3. Ask yourself: *"Does the sentence retain its exact logical relationship with the surrounding paragraph?"*',
        'If a candidate choice changes the sentence from a contrast to an agreement, or introduces an illogical contradiction with neighboring sentences, it must be eliminated.',
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm073-l03-vocabulary-triage',
    title: 'Inferring Secondary Meaning in a Technical Passage',
    context: 'Analyzing a passage on network load balancing.',
    scenario:
      'Passage: "During peak flash sale events, the load balancer must **discriminate** between genuine user checkout requests and automated scraping scripts. If traffic is admitted indiscriminately, database connection pools will be exhausted within seconds." Question: In the context of this passage, the word "discriminate" most nearly means:',
    steps: [
      {
        stepNumber: 1,
        title: 'Analyze sentence context and grammar',
        action: 'Inspect the object of the verb',
        explanation: 'Sentence: "the load balancer must discriminate BETWEEN genuine user checkout requests AND automated scraping scripts". The construction is "discriminate between X and Y".',
        codeOrStructure: 'discriminate between [genuine users] and [automated bots]',
        expectedOutcome: 'Pattern recognized',
      },
      {
        stepNumber: 2,
        title: 'Evaluate candidate meanings',
        action: 'Test candidates against sentence role',
        explanation: 'Everyday meaning: "treat unfairly based on prejudice" (social discrimination). Technical meaning: "distinguish / differentiate between two categories".',
        codeOrStructure: 'Candidate A: Show bias against. Candidate B: Differentiate / distinguish.',
        expectedOutcome: 'Distinction identified',
      },
      {
        stepNumber: 3,
        title: 'Apply Substitution Technique',
        action: 'Substitute Candidate B into sentence',
        explanation: '"the load balancer must differentiate between genuine user checkout requests and automated scraping scripts... If traffic is admitted without differentiation, database pools crash." The sentence is completely coherent and matches the subsequent sentence ("admitted indiscriminately").',
        codeOrStructure: 'Correct: Differentiate / distinguish.',
        expectedOutcome: 'Target meaning verified',
      },
    ],
    takeaway: 'Never pick the most common conversational meaning without checking if the passage uses a technical or precise secondary definition.',
  },

  misconceptions: [
    {
      id: 'misc-cm073-l03-first-dictionary-entry',
      misconception: 'The first definition listed in the dictionary is always the right answer on a verbal test.',
      reality: 'Assessment question designers specifically choose words where the first dictionary definition is a trap! They test whether you can recognize a secondary or tertiary meaning based on context.',
      whyItMatters: 'Picking the familiar first definition without reading the context causes instant error.',
    },
    {
      id: 'misc-cm073-l03-isolated-word-memorization',
      misconception: 'Memorizing 5,000 flashcards of word definitions is the best way to ace verbal reading tests.',
      reality: 'Context clues and syntactical inference are far more effective. In real tests, unfamiliar words are almost always accompanied by contrast, restatement, or causal clues in the text.',
      whyItMatters: 'Context reading strategies outperform brute-force memorization.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm073-l03',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Inferring Polysemous Word Meanings',
    prompt:
      'Read the following sentence from an architecture review:\n\n> "Although the founder spoke with great passion about expanding into international logistics, the board deemed the immediate capital expenditure far too **hazardous** to shareholder value, choosing instead to **husband** their cash reserves for the anticipated macroeconomic recession."\n\nIn the context of this sentence, the word **"husband"** most nearly means:',
    options: [
      {
        id: 'opt-a',
        text: 'Conserve and manage economically',
        isCorrect: true,
        explanation:
          'Correct! Although "husband" is commonly a noun (a married man), as a verb it means to manage or conserve resources frugally. The contrast with "hazardous capital expenditure" and the goal of preparing for "macroeconomic recession" provides a strong causal clue: the board is conserving / saving cash reserves.',
      },
      {
        id: 'opt-b',
        text: 'Marry or wed a partner',
        isCorrect: false,
        explanation: 'Incorrect: This is the common noun/marital meaning, which is completely nonsensical when applied to "cash reserves".',
      },
      {
        id: 'opt-c',
        text: 'Invest aggressively in the stock market',
        isCorrect: false,
        explanation: 'Incorrect: The board rejected "hazardous expenditure"; investing aggressively would contradict the context.',
      },
      {
        id: 'opt-d',
        text: 'Distribute freely to employees',
        isCorrect: false,
        explanation: 'Incorrect: Distributing cash freely is the exact opposite of preparing for a recession.',
      },
    ],
    hint: 'Look at the contrast: they rejected hazardous spending to do what with their cash before a recession? (Verb meaning).',
    evidenceNote: 'Verifies deduction of secondary verb meaning of a common word using contrast and causal clues.',
    version: '1.0.0',
    answerKeyRevision: 'cm073l03-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm073-l03',
    title: 'Independent Practice: Context Clues via Contrast and Restatement',
    scenario:
      'Read the following sentence from a cybersecurity post-mortem report:\n\n> "The penetration testing report noted that while the firewall configurations were exceptionally **robust**, the internal employee access credentials remained alarmingly **lax**, lacking even basic multi-factor authentication or complexity enforcement."\n\nAn assessment question asks you to define the word **"lax"** as used in this sentence.',
    prompt:
      'Based on the contrast clue with "robust" and the explanatory clause that follows, what does **"lax"** most nearly mean?',
    options: [
      {
        id: 'p-opt-a',
        text: 'Loose, careless, and insufficiently strict',
        isCorrect: true,
        explanation:
          'Correct! Two structural clues determine the meaning: 1) The contrast word "while" sets up an antonym relationship: firewall was "robust" (strong/strict), whereas credentials were "lax" (weak/loose). 2) The example that follows explains why: "lacking even basic multi-factor authentication or complexity enforcement". Lax means careless / un-strict.',
      },
      {
        id: 'p-opt-b',
        text: 'Encrypted and mathematically complex',
        isCorrect: false,
        explanation: 'Incorrect: The text explicitly states it lacked complexity enforcement.',
      },
      {
        id: 'p-opt-c',
        text: 'Completely absent or deleted',
        isCorrect: false,
        explanation: 'Incorrect: The credentials existed, but their enforcement was weak/careless.',
      },
      {
        id: 'p-opt-d',
        text: 'Costly and financially wasteful',
        isCorrect: false,
        explanation: 'Incorrect: The passage discusses security configuration rigor, not financial expenditure.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Utilizes the contrast clue ("while... robust") to determine that lax is an opposite of strong.',
        'Utilizes the explanatory clause ("lacking even basic multi-factor authentication") to confirm carelessness/looseness.',
        'Applies the substitution technique cleanly.',
      ],
      evidenceMethod: 'Context clue identification and lexical contrast verification',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies deduction of adjective meaning using contrast and explanatory apposition clues.',
  },

  recap: {
    summaryPoints: [
      'Polysemy means words have multiple meanings; context determines which meaning is active.',
      'Use the four major context clues: Contrast (antonyms), Restatement (synonyms), Cause/Effect, and Examples.',
      'Apply the Substitution Technique: swap candidate synonyms into the sentence to test semantic fit.',
      'Beware of distractor options that offer common everyday definitions that conflict with the passage context.',
      'Rely on sentence syntax and punctuation (dashes, commas, transition words) to decode unfamiliar vocabulary.',
    ],
    deliberatePracticePrompt:
      'Take the word "yield". Write two sentences: one where it means "produce an output" (programming/farming), and one where it means "surrender right-of-way" (traffic).',
    nextSuggestedOutcome: {
      id: 'CM-073-L04',
      title: 'Summarize an argument without adding unsupported facts',
      status: 'Planned Outcome',
    },
  },
}
