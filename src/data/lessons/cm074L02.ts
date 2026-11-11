import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM074_L02: LessonDefinition = {
  metadata: {
    id: 'CM-074-L02',
    moduleId: 'CM-074',
    moduleTitle: 'Mock screening strategy',
    competencyId: 'APT-05',
    competencyTitle: 'Review section-specific errors without inflated scores',
    title: 'Post-Assessment Error Taxonomy: Honest Scoring, Error Logging, and Targeted Remediation',
    family: 'Placement',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-074-L01',
        title: 'Assessment Mastery: Untimed Learning, Deliberate Practice, and Realistic Simulation',
        status: 'satisfied',
        detail: 'Preparation phases and timed simulations.',
      },
    ],
    learningObjectives: [
      'Deconstruct mock test results into a 5-tier Error Taxonomy: Conceptual Gap, Execution/Calculation Slip, Misread Prompt, Time-Pressure Panic, and Lucky Guess.',
      'Calculate un-inflated raw accuracy by discounting lucky guesses and identifying assisted vs unassisted attempts.',
      'Construct an actionable Error Log spreadsheet tracking question type, root cause, time spent, and corrective action.',
      'Avoid artificial score inflation (such as giving oneself "partial credit" for questions where the final answer was wrong).',
      'Translate section-specific error patterns into targeted remediation study sessions.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm074l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-074-L02',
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
        title: 'Black, P., & Wiliam, D. (1998). Assessment and classroom learning. Assessment in Education',
        url: 'https://doi.org/10.1080/0969595980050102',
        note: 'Foundational study on formative diagnostic feedback and error correction.',
      },
      {
        title: 'Brown, P. C., Roediger, H. L., & McDaniel, M. A. Make It Stick: The Science of Successful Learning',
        url: 'https://www.hup.harvard.edu/books/9780674729018',
        note: 'Covers calibration, testing as a learning tool, and overcoming self-deception in scoring.',
      },
    ],
  },

  epigraph: {
    quote: 'An error you fail to analyze becomes a habit you are destined to repeat.',
    citation: 'Performance Engineering Principle',
  },

  why: {
    context:
      'After finishing a 60-minute mock test, most students look at their score: "I got 18 out of 30 (60%)". They glance over the answer key, think "Ah, I knew that formula, it was just a silly slip", and move on. Two weeks later on the actual recruitment exam, they make the exact same mistakes.',
    importance:
      'Taking mock tests without performing a rigorous, honest error audit is like a doctor ordering blood tests and throwing away the results. Furthermore, candidates routinely deceive themselves by counting lucky guesses as "mastered topics" or excusing algebraic errors as "trivial". Professional engineering demands honest instrumentation: tracking errors down to their root causes so they can be permanently eliminated.',
    successCriteria: [
      'Categorize every missed or guessed question into the 5-tier Error Taxonomy.',
      'Calculate true un-inflated accuracy by auditing lucky guesses.',
      'Maintain an active Error Log with root-cause classifications and action items.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic mock exam scoring (raw score = correct answers / total questions).',
      'The emotional discipline to examine mistakes objectively without defensive rationalization.',
    ],
    reassurance:
      'Every mistake in a mock test is a gift. A mistake in practice is a point saved on exam day.',
  },

  sections: [
    {
      id: 'sec-error-taxonomy',
      title: '1. The 5-Tier Error Taxonomy',
      lead: 'Not all mistakes are created equal. Diagnose the precise root cause before prescribing study.',
      paragraphs: [
        'When reviewing a mock exam, every question you got wrong—plus every question you guessed—must be tagged with one of five categories:',
        '1. **Type 1: Conceptual Gap (Knowledge Deficit)**: You did not know the underlying rule, theorem, or algorithm (e.g., did not know that tree height can be -1, or did not know Modus Tollens). *Fix: Return to Phase 1 untimed study.*',
        '2. **Type 2: Misread Prompt (Comprehension Error)**: You knew the concept, but misread the question (e.g., prompt asked "Which statement is FALSE?", but you selected the first true option). *Fix: Physical pencil/mouse pointing to keywords.*',
        '3. **Type 3: Execution / Calculation Slip**: You understood the concept and read the prompt correctly, but made an arithmetic error or off-by-one pointer slip. *Fix: Double-check scratchpad calculations.*',
        '4. **Type 4: Time-Pressure Panic**: You ran out of time or rushed through the problem in under 20 seconds, abandoning your structured routine. *Fix: Section triage and pacing drills.*',
        '5. **Type 5: Lucky Guess (The Hidden Danger)**: You selected an option on intuition or a 50/50 hunch, and it happened to be correct! *Fix: Treat lucky guesses as INCORRECT during review; log them in your error sheet!*',
      ],
      tables: [
        {
          id: 'tbl-cm074-l02-error-taxonomy',
          caption: 'The Diagnostic Error Taxonomy',
          headers: ['Error Category', 'Root Cause', 'Danger Level', 'Prescribed Corrective Action'],
          rows: [
            ['Type 1: Conceptual Gap', 'Missing theory or invariant', 'High (Guaranteed fail on variation)', 'Phase 1 untimed re-study with worked examples'],
            ['Type 2: Misread Prompt', 'Rushing, skimming, ignoring "NOT"', 'Medium (Easily preventable)', 'Read prompt twice; underline "NOT", "EXCEPT", "MUST"'],
            ['Type 3: Execution Slip', 'Scratchpad calculation error', 'Low-Medium (Sloppy mechanics)', 'Keep scratchpad organized with labeled steps'],
            ['Type 4: Time Pressure', 'Stuck on earlier questions', 'High (Systemic pacing flaw)', 'Strict 2-minute timeboxing per question'],
            ['Type 5: Lucky Guess', 'Unjustified intuition that got lucky', 'CRITICAL (Creates false security)', 'Treat as a mistake; re-solve completely unassisted'],
          ],
        },
      ],
    },
    {
      id: 'sec-honest-scoring',
      title: '2. The Danger of Score Inflation',
      lead: 'Giving yourself partial credit or counting lucky guesses blinds you to critical weaknesses.',
      paragraphs: [
        'Candidates routinely inflate their scores through defensive rationalizations:',
        '- *"I chose B, but I was thinking about C, so I basically got it right."* -> **NO! You got it wrong.**',
        '- *"I had the right logic, I just flipped a minus sign at the end."* -> **NO! In competitive screening, automated graders mark wrong answers as 0 (or negative marks).**',
        '- *"I guessed between A and B and got it right."* -> **If you cannot explain why C and D are false, your true score on that question is 0.**',
        'Calculating un-inflated scores provides an accurate baseline. It is far better to see an honest 55% in practice and fix your blind spots than to boast a fake 85% and fail the company screening.',
      ],
    },
    {
      id: 'sec-the-error-log',
      title: '3. Maintaining the Living Error Log',
      lead: 'An error log turns ephemeral practice tests into compounding engineering growth.',
      paragraphs: [
        'Top performers maintain a simple spreadsheet or notebook called the **Error Log**:',
        '- Column 1: Test Date & Section (e.g., Mock #3 - Logical Reasoning)',
        '- Column 2: Question Topic (e.g., Syllogisms - Universal Negative)',
        '- Column 3: Error Type (Type 1 Conceptual, Type 2 Misread, etc.)',
        '- Column 4: Why I Chose the Wrong Answer (My flawed reasoning)',
        '- Column 5: The Correct Invariant (The formal rule that breaks my mistake)',
        '- Column 6: Remediation Status (Pending / Re-tested / Mastered)',
        'Reviewing this log before every mock exam ensures you never make the same category of mistake twice.',
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm074-l02-error-log-audit',
    title: 'Auditing a 30-Question Aptitude Mock Result',
    context: 'Reviewing an aptitude mock test score sheet.',
    scenario: 'A student scores 21/30 on a 30-question test. Reviewing the 21 correct answers reveals that 3 were blind 50/50 guesses. The 9 wrong answers consist of: 4 conceptual gaps, 3 misread prompts, and 2 arithmetic slips. Calculate the honest diagnostic metrics.',
    steps: [
      {
        stepNumber: 1,
        title: 'Calculate honest un-inflated raw accuracy',
        action: 'Deduct lucky guesses from true mastery',
        explanation: 'Reported score: 21/30 (70%). But 3 correct answers were lucky guesses where the student had no solid reasoning. True verified mastery: 21 - 3 = 18/30 (60%).',
        codeOrStructure: 'Reported: 70%, True Verified Mastery: 60%',
        expectedOutcome: 'Score inflation eliminated',
      },
      {
        stepNumber: 2,
        title: 'Classify total mistakes requiring remediation',
        action: 'Combine 9 wrong answers + 3 lucky guesses = 12 total gaps',
        explanation: '12 items need review: 4 Conceptual Gaps (Type 1), 3 Misread Prompts (Type 2), 2 Execution Slips (Type 3), and 3 Conceptual Guesses (Type 5).',
        codeOrStructure: 'Total items for Error Log: 12',
        expectedOutcome: 'Complete remediation scope defined',
      },
      {
        stepNumber: 3,
        title: 'Formulate action plan',
        action: 'Prioritize Type 1 and Type 5 conceptual gaps',
        explanation: '4 + 3 = 7 conceptual topics need immediate Phase 1 untimed study. The 3 misread prompts require a new reading rule (underlining keywords). The 2 execution slips require scratchpad neatness.',
        codeOrStructure: 'Remediation: 7 topics re-studied; reading & scratchpad discipline instituted',
        expectedOutcome: 'Actionable targeted study plan',
      },
    ],
    takeaway: 'Discounting lucky guesses and categorizing errors transforms a raw percentage into an exact blueprint for score improvement.',
  },

  misconceptions: [
    {
      id: 'misc-cm074-l02-silly-mistake-dismissal',
      misconception: '"That was just a silly calculation mistake; I don\'t need to review it."',
      reality: 'There is no such thing as a "silly mistake"—there are only execution errors under stress. If you make 3 calculation slips per test, that is a 10% penalty on your total score! Execution habits must be trained as rigorously as conceptual theory.',
      whyItMatters: 'Dismissing slips leads to chronic underperformance on exam day.',
    },
    {
      id: 'misc-cm074-l02-high-mock-score-security',
      misconception: 'If I scored 80% on a mock test, I am guaranteed to pass the 70% company cutoff.',
      reality: 'Mock tests vary in difficulty, and commercial platforms often inflate scores to make users feel good. Furthermore, lucky guesses create a false cushion. Only consistent unassisted performance across diverse mock batteries reflects true readiness.',
      whyItMatters: 'Overconfidence prevents needed late-stage revision.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm074-l02',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Categorizing Error Types',
    prompt:
      'During a mock exam review, a student reviews a missed question about Binary Search Trees. The student notes: *"I knew that inorder traversal produces sorted keys, and I knew how to traverse the tree. But the question asked \'Which key is visited THIRD?\', and in my rush, I wrote down the key that was visited SECOND."*\n\nHow should this mistake be classified in the Error Taxonomy?',
    options: [
      {
        id: 'opt-a',
        text: 'Type 2: Misread Prompt / Execution Slip (the conceptual understanding was sound, but attention failure on the target ordinal caused the error).',
        isCorrect: true,
        explanation:
          'Correct! The student did not lack conceptual knowledge (they knew BST inorder traversal and how to execute it). The root cause was an attention failure regarding the specific question constraint ("THIRD" vs "SECOND"). It should be tagged as Type 2 (Misread/Attention) to reinforce careful prompt reading.',
      },
      {
        id: 'opt-b',
        text: 'Type 1: Conceptual Gap in tree theory.',
        isCorrect: false,
        explanation: 'Incorrect: The student demonstrated clear conceptual understanding of BST traversals.',
      },
      {
        id: 'opt-c',
        text: 'Type 5: Lucky Guess.',
        isCorrect: false,
        explanation: 'Incorrect: The student did not guess; they made an execution error.',
      },
      {
        id: 'opt-d',
        text: 'A completely irrelevant error that should not be logged.',
        isCorrect: false,
        explanation: 'Incorrect: Every error must be logged to detect recurring attention slip patterns.',
      },
    ],
    hint: 'Did the student fail because they did not know tree algorithms, or because they misread which ordinal (3rd vs 2nd) was requested?',
    evidenceNote: 'Verifies correct root-cause error taxonomy tagging during post-exam review.',
    version: '1.0.0',
    answerKeyRevision: 'cm074l02-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm074-l02',
    title: 'Independent Practice: Calculating Honest Diagnostic Scores',
    scenario:
      'A candidate takes a 40-question mock test. Results:\n\n- Correct answers: 28 questions (including 4 questions where the candidate admits they had no idea and made a wild 1-in-4 guess).\n- Incorrect answers: 12 questions.\n\nThe candidate wants an honest assessment of their true independent retrieval rate.',
    prompt:
      'What is the candidate\'s reported score versus their **true verified mastery score**, and how many total questions require entry into the Error Log?',
    options: [
      {
        id: 'p-opt-a',
        text: 'Reported score: 28/40 (70%); True verified mastery: 24/40 (60%); 16 questions require entry into the Error Log (12 incorrect + 4 lucky guesses).',
        isCorrect: true,
        explanation:
          'Correct! Reported accuracy is 28/40 = 70%. Deducting the 4 wild guesses yields 24 verified correct answers (24/40 = 60%). The Error Log must record every question where mastery was absent: the 12 incorrect questions PLUS the 4 lucky guesses = 16 total questions.',
      },
      {
        id: 'p-opt-b',
        text: 'Reported score: 28/40 (70%); True verified mastery: 28/40 (70%); only 12 questions require logging.',
        isCorrect: false,
        explanation: 'Incorrect: Counting lucky guesses inflates the mastery score and hides 4 knowledge gaps.',
      },
      {
        id: 'p-opt-c',
        text: 'Reported score: 24/40 (60%); True verified mastery: 20/40 (50%); 20 questions require logging.',
        isCorrect: false,
        explanation: 'Incorrect: Calculation errors on reported score.',
      },
      {
        id: 'p-opt-d',
        text: 'Reported score: 70%; all questions should be deleted because mock scores do not matter.',
        isCorrect: false,
        explanation: 'Incorrect: Mock test analytics are the foundation of score improvement.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Deducts lucky guesses from reported scores to calculate true verified mastery.',
        'Combines incorrect questions with lucky guesses to determine total error log entries.',
        'Eliminates self-deception in performance measurement.',
      ],
      evidenceMethod: 'Diagnostic score calculation and error log scope determination',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies calculation of un-inflated diagnostic metrics and complete error logging.',
  },

  recap: {
    summaryPoints: [
      'Classify every missed or guessed question into the 5-Tier Error Taxonomy.',
      'Always deduct lucky guesses to calculate your true, un-inflated verified mastery.',
      'Never dismiss calculation or reading errors as "silly mistakes"—execution discipline is as critical as theory.',
      'Maintain an active Error Log tracking root causes, flawed thinking, and corrective invariants.',
      'Use error patterns to prescribe targeted Phase 1 study rather than repeating random mock tests blindly.',
    ],
    deliberatePracticePrompt:
      'Review your most recent test or quiz. Identify at least one question you got right by guessing, and log it in an error journal with the formal proof.',
    nextSuggestedOutcome: {
      id: 'CM-074-L03',
      title: 'Plan aptitude and coding time allocation',
      status: 'Planned Outcome',
    },
  },
}
