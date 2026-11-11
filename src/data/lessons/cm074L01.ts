import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM074_L01: LessonDefinition = {
  metadata: {
    id: 'CM-074-L01',
    moduleId: 'CM-074',
    moduleTitle: 'Mock screening strategy',
    competencyId: 'APT-05',
    competencyTitle: 'Distinguish untimed learning from timed simulation',
    title: 'Assessment Mastery: Untimed Learning, Deliberate Practice, and Realistic Simulation',
    family: 'Placement',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-072-L04',
        title: 'Constraint Satisfaction: Linear Arrangements, Logic Grids, and Deductive Elimination',
        status: 'satisfied',
        detail: 'Aptitude problem solving.',
      },
      {
        id: 'CM-073-L04',
        title: 'Faithful Synthesis: Summarizing Arguments Without Distortions or Extrapolations',
        status: 'satisfied',
        detail: 'Verbal reasoning and reading comprehension.',
      },
    ],
    learningObjectives: [
      'Differentiate the three developmental phases of technical preparation: Untimed Concept Acquisition, Deliberate Practice with Immediate Feedback, and Full Realistic Timed Simulation.',
      'Explain why self-reported lesson completion or reading a solution is NOT equivalent to independent, timed assessment readiness.',
      'Analyze the psychological and cognitive impact of time pressure on working memory, problem formulation, and calculation errors.',
      'Implement an honest preparation progression that prevents premature test burnout while building pacing stamina.',
      'Establish objective performance metrics (raw accuracy, seconds-per-question, error taxonomy) without self-deception.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm074l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-074-L01',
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
        title: 'Ericsson, K. A., Krampe, R. T., & Tesch-Römer, C. (1993). The role of deliberate practice in the acquisition of expert performance',
        url: 'https://doi.org/10.1037/0033-295X.100.3.363',
        note: 'Foundational psychological study on deliberate practice versus passive familiarity.',
      },
      {
        title: 'Kahneman, Daniel. Thinking, Fast and Slow (Part 1: Two Systems)',
        url: 'https://us.macmillan.com/books/9780374533557',
        note: 'Explores how cognitive load and time stress force reliance on heuristic shortcuts.',
      },
    ],
  },

  epigraph: {
    quote: 'Under pressure, you do not rise to the occasion; you sink to the level of your training.',
    citation: 'Archilochus (adapted)',
  },

  why: {
    context:
      'Many aspiring software developers spend months studying data structures, SQL queries, and reasoning puzzles. They read textbook chapters, watch video walkthroughs, and check off topics on learning checklists. Yet, when sitting for their first actual campus screening exam (with a countdown timer ticking on screen), they freeze up, run out of time on question 15, and score far below their true capability.',
    importance:
      'Understanding a concept when relaxed with unlimited time is entirely different from retrieving and applying that concept in 90 seconds while an automated timer ticks down. In PlacementOS, we explicitly distinguish between learning a topic, practicing it with hints, and simulating an authentic timed exam. Knowing when and how to transition between these phases is the key to genuine exam readiness.',
    successCriteria: [
      'Classify study activities into Phase 1 (Untimed Learning), Phase 2 (Targeted Practice), and Phase 3 (Timed Simulation).',
      'Explain the "illusion of competence" that comes from passively reading solutions.',
      'Design a weekly preparation schedule that balances deep concept learning with high-fidelity timed mocks.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic awareness of campus screening test formats (multiple-choice aptitude + coding round).',
      'Familiarity with timer countdown pressure.',
    ],
    reassurance:
      'Struggling when a timer is first introduced is completely normal. Speed is not a natural talent; it is the natural byproduct of repeated, structured mastery.',
  },

  sections: [
    {
      id: 'sec-the-three-phases',
      title: '1. The Three Distinct Phases of Preparation',
      lead: 'Mastery requires progressing systematically through three distinct cognitive environments.',
      paragraphs: [
        'Effective preparation requires separating your study time into three distinct, non-overlapping phases:',
        '1. **Phase 1: Untimed Concept Acquisition (Exploration)**: In this phase, the clock is turned OFF. Your goal is deep conceptual clarity: understanding *why* an algorithm works, tracing edge cases, and drawing set diagrams. Hints are welcomed. Rushing during this phase causes shallow memorization and brittle mental models.',
        '2. **Phase 2: Deliberate Practice with Immediate Feedback (Refinement)**: Practice specific problem types (e.g., 10 syllogisms in a row) without a ticking countdown clock, but measuring how long each takes. Immediately review incorrect attempts, identify the root misconception, and re-solve.',
        '3. **Phase 3: Realistic Timed Simulation (Performance Testing)**: Full-length mock assessments under strict examination conditions: locked browser, no notes, no hints, strict section timers, and continuous countdown. The focus here is NOT learning new topics, but practicing pacing, emotional composure, triage, and rapid decision-making.',
      ],
      tables: [
        {
          id: 'tbl-cm074-l01-stages',
          caption: 'The Three Stages of Technical Preparation',
          headers: ['Stage', 'Primary Goal', 'Timer Status', 'Assistance / Hints Allowed?', 'Target Metric'],
          rows: [
            ['Phase 1: Untimed Learning', 'Deep conceptual clarity & mental models', 'OFF (Take as long as needed)', 'YES (Freely consult hints/docs)', 'Conceptual accuracy'],
            ['Phase 2: Deliberate Practice', 'Pattern recognition & error elimination', 'Soft tracking (stopwatch, no cutoff)', 'MINIMAL (Review after attempt)', 'Repeatable accuracy'],
            ['Phase 3: Timed Simulation', 'Pacing, stress management & triage', 'STRICT COUNTDOWN (Auto-submit)', 'NONE (Strict exam rules)', 'Overall composite score & speed'],
          ],
        },
      ],
    },
    {
      id: 'sec-illusion-of-competence',
      title: '2. The Illusion of Competence: Recognition vs. Retrieval',
      lead: 'Recognizing a solution when someone explains it is not the same as generating it under pressure.',
      paragraphs: [
        'Cognitive psychologists identify the **"Illusion of Competence"**: when a student reads a worked example or watches an instructor solve a dynamic programming problem, the brain recognizes the logic and feels: *"That makes total sense, I know this!"*',
        'However, **recognition** uses passive neural pathways. In a timed assessment, you must perform **independent retrieval**: recalling the invariant, setting up the data structures, and executing the steps from a blank screen with zero external prompts.',
        '**Rule**: Never mark a topic as mastered simply because you checked off a lesson or read an explanation. Mastery is only proven when you can solve a novel problem on a blank page within the target time constraint.',
      ],
    },
    {
      id: 'sec-managing-cognitive-load',
      title: '3. Cognitive Load Under Time Pressure',
      lead: 'Time stress shrinks working memory capacity; systematic routines prevent panic.',
      paragraphs: [
        'Under acute time stress, the brain releases cortisol and adrenaline, which temporarily impairs working memory (the mental whiteboard where you track variables and deduction steps).',
        '- When candidates panic, they abandon structured methods (like drawing slot grids or using 3-state coloring) and revert to frantic, careless guessing.',
        '- **The Antidote**: Mechanical routines. When you have practiced a standard recipe—such as classifying clues into absolute, relative, and negative—your hands execute the steps automatically, preserving valuable working memory for problem solving.',
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm074-l01-study-schedule-audit',
    title: 'Auditing a Learner\'s Preparation Strategy',
    context: 'A student preparing for upcoming recruitment drives in 6 weeks.',
    scenario:
      'Student profile: Rahul has spent 4 weeks reading DSA blogs and completing untimed lessons on his phone. He has never taken a full timed mock test. His first company drive is in 2 weeks. Diagnose his risk profile and prescribe an adjustment.',
    steps: [
      {
        stepNumber: 1,
        title: 'Diagnose current preparation phase',
        action: 'Evaluate study methods',
        explanation: 'Rahul has spent 100% of his time in Phase 1 (Untimed Learning). He has zero experience with section time limits, negative marking, or transition fatigue across a 90-minute multi-section exam.',
        codeOrStructure: 'Phase distribution: Phase 1: 100%, Phase 2: 0%, Phase 3: 0%',
        expectedOutcome: 'High risk of freezing under time pressure',
      },
      {
        stepNumber: 2,
        title: 'Identify specific failure modes',
        action: 'Predict exam performance',
        explanation: '1) Time misallocation (spending 15 minutes on a 2-mark math puzzle). 2) Panic when encountering unfamiliar phrasing. 3) Careless calculation errors due to cognitive overload.',
        codeOrStructure: 'Failure modes: Pacing breakdown, panic, time-out',
        expectedOutcome: 'Vulnerabilities recognized',
      },
      {
        stepNumber: 3,
        title: 'Prescribe phased transition for remaining 2 weeks',
        action: 'Rebalance preparation routine',
        explanation: 'Shift to: 40% Deliberate Practice (Phase 2), 40% Full Timed Mocks (Phase 3: 2 full mocks per week with honest error reviews), and 20% targeted Untimed remediation (Phase 1) on topics where mock errors occurred.',
        codeOrStructure: 'New allocation: Phase 1 (20%), Phase 2 (40%), Phase 3 (40%)',
        expectedOutcome: 'Balanced, high-yield preparation plan',
      },
    ],
    takeaway: 'Transitioning from untimed learning to deliberate timed simulations is necessary to bridge the gap between knowing a concept and performing on exam day.',
  },

  misconceptions: [
    {
      id: 'misc-cm074-l01-mocks-too-early',
      misconception: 'Taking timed mock tests before finishing 100% of all syllabus topics is a waste of time.',
      reality: 'Waiting to "finish the entire syllabus" means you will never take a mock test, because syllabi are open-ended! Taking diagnostic timed mocks early reveals pacing gaps, question selection weaknesses, and high-priority revision areas.',
      whyItMatters: 'Delaying timed practice until the final week leaves no time to correct pacing flaws.',
    },
    {
      id: 'misc-cm074-l01-completion-equals-readiness',
      misconception: 'Checking off 100% of curriculum lessons guarantees passing the placement screening exam.',
      reality: 'Completing lessons proves you learned the foundational material with assistance; it does NOT measure your speed, endurance, or composure under strict examination conditions.',
      whyItMatters: 'Equating passive course completion with test readiness creates false confidence.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm074-l01',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Choosing the Appropriate Preparation Environment',
    prompt:
      'A learner has repeatedly made mistakes on Dijkstra\'s shortest path algorithm and struggles to understand how edge relaxation works. How should the learner structure their next study session?',
    options: [
      {
        id: 'opt-a',
        text: 'In an **Untimed Learning (Phase 1)** environment: turn off all timers, draw graph diagrams on paper, trace edge relaxation step-by-step with small numbers, and freely review hints until the concept is crystal clear.',
        isCorrect: true,
        explanation:
          'Correct! When a conceptual gap exists, introducing a ticking countdown clock causes anxiety and encourages frantic guessing, compounding confusion. Untimed exploration allows the brain to build robust mental models without stress.',
      },
      {
        id: 'opt-b',
        text: 'In a **Strict Timed Simulation (Phase 3)**: set a 90-second countdown per question to force rapid speed.',
        isCorrect: false,
        explanation: 'Incorrect: Practicing under extreme time pressure before understanding the concept reinforces bad habits and panic.',
      },
      {
        id: 'opt-c',
        text: 'Skip Dijkstra entirely and only study easy sorting algorithms.',
        isCorrect: false,
        explanation: 'Incorrect: Avoiding difficult topics creates permanent blind spots.',
      },
      {
        id: 'opt-d',
        text: 'Memorize the C++ code implementation without understanding the math.',
        isCorrect: false,
        explanation: 'Incorrect: Rote memorization fails immediately when an exam presents a modified graph problem.',
      },
    ],
    hint: 'When you do not understand HOW a concept works, do you need a ticking countdown clock or unhurried focus?',
    evidenceNote: 'Verifies selection of appropriate preparation phase based on learner mastery state.',
    version: '1.0.0',
    answerKeyRevision: 'cm074l01-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm074-l01',
    title: 'Independent Practice: Distinguishing Recognition from Independent Retrieval',
    scenario:
      'Two students, Priya and Vikram, are preparing for a technical coding interview:\n\n- **Priya** spends 2 hours reading 10 problem statements, immediately reading the editorial solution code, and nodding along saying "I understand this logic".\n- **Vikram** spends 2 hours attempting 3 problem statements on a blank IDE without looking at solutions, writing test cases, debugging boundary errors, and successfully solving 2 of them.',
    prompt:
      'According to cognitive science principles of deliberate practice, which student has achieved genuine retrieval readiness and why?',
    options: [
      {
        id: 'p-opt-a',
        text: 'Vikram, because actively generating code from a blank screen exercises retrieval pathways and debugging resilience, whereas Priya fell into the "illusion of competence" through passive recognition.',
        isCorrect: true,
        explanation:
          'Correct! Vikram engaged in active retrieval, problem representation, and error correction—the exact cognitive processes tested in real assessments. Priya engaged only in passive recognition; when presented with a blank editor under exam conditions, recognition memory fails to generate working syntax.',
      },
      {
        id: 'p-opt-b',
        text: 'Priya, because she covered 10 problems while Vikram only covered 3, giving her 3x broader syllabus coverage.',
        isCorrect: false,
        explanation: 'Incorrect: High quantity of passive reading does not build independent problem-solving ability.',
      },
      {
        id: 'p-opt-c',
        text: 'Both students have achieved identical readiness.',
        isCorrect: false,
        explanation: 'Incorrect: Passive reading and active coding engage fundamentally different cognitive memory systems.',
      },
      {
        id: 'p-opt-d',
        text: 'Neither student is studying correctly.',
        isCorrect: false,
        explanation: 'Incorrect: Vikram\'s active deliberate practice is the proven standard for technical skill acquisition.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Identifies Vikram\'s active retrieval practice as superior to Priya\'s passive reading.',
        'Explains the "illusion of competence" mechanism.',
        'Rejects raw problem volume as a substitute for deep independent execution.',
      ],
      evidenceMethod: 'Preparation methodology comparison and cognitive retention evaluation',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies comprehension of active retrieval versus passive recognition in technical training.',
  },

  recap: {
    summaryPoints: [
      'Separate study time into Phase 1 (Untimed Learning), Phase 2 (Deliberate Practice), and Phase 3 (Timed Simulation).',
      'Never confuse passive recognition ("I understand the solution") with active retrieval ("I can solve it from a blank screen").',
      'Time pressure reduces working memory; practicing standard mechanical routines prevents panic and careless errors.',
      'Take diagnostic timed mock exams early to discover pacing weaknesses and triage skills.',
      'True assessment readiness is measured by unassisted, timed performance on novel problems, not checked-off lesson checklists.',
    ],
    deliberatePracticePrompt:
      'Pick one problem you solved earlier this week. Set a 10-minute timer and re-solve it on a completely blank page without opening your previous notes.',
    nextSuggestedOutcome: {
      id: 'CM-074-L02',
      title: 'Review section-specific errors without inflated scores',
      status: 'Planned Outcome',
    },
  },
}
