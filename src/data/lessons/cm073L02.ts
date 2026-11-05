import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM073_L02: LessonDefinition = {
  metadata: {
    id: 'CM-073-L02',
    moduleId: 'CM-073',
    moduleTitle: 'Verbal ability',
    competencyId: 'APT-04',
    competencyTitle: 'Choose grammar and sentence-correction alternatives',
    title: 'Sentence Correction: Subject-Verb Agreement, Dangling Modifiers, and Parallelism',
    family: 'Placement',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-009-L01',
        title: 'Propositional Logic Fundamentals: Truth Tables, Connectives, and Equivalence',
        status: 'satisfied',
        detail: 'Logical conjunction, antecedent-consequent consistency, and formal structure.',
      },
    ],
    learningObjectives: [
      'Identify subject-verb agreement errors across intervening prepositional clauses and compound subjects.',
      'Detect and correct dangling, misplaced, and squinting modifiers in technical writing.',
      'Enforce grammatical parallelism across coordinate conjunctions and correlative pairs.',
      'Resolve pronoun-antecedent ambiguity and ensure tense consistency across complex sentences.',
    ],
    status: 'PUBLISHED',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm073l02-v1',
    qaStatus: 'published',
    lastReviewed: '2026-11-04',
    author: 'PlacementOS Curriculum Engine',
    license: 'CC-BY-4.0',
    references: [
      {
        title: 'The Elements of Style (Strunk & White) - Principles of Composition',
        note: 'Foundational rules for active voice, parallel construction, and modifier placement.',
      },
      {
        title: 'GMAT Official Guide - Verbal Review: Sentence Correction Foundations',
        note: 'Standardized grammatical error taxonomy used in corporate verbal aptitude exams.',
      },
    ],
  },

  epigraph: {
    quote: 'Syntax is to human language what type systems are to code: violations break execution.',
    citation: 'Linguistic Engineering Principles',
  },

  why: {
    context:
      'Verbal ability screening exams for technical roles assess clarity of thought and precision of expression. In large-scale recruitment tests, sentence correction questions reliably separate candidates who write disciplined documentation from those who produce ambiguous, error-prone text.',
    importance:
      'Grammatical rules are not arbitrary stylistic preferences; they are formal structural constraints. Recognizing subject-verb mismatches and dangling modifiers prevents critical ambiguity in software architecture specs, API docs, and incident post-mortems.',
    successCriteria: [
      'Isolate the true grammatical subject by stripping away prepositional phrases.',
      'Ensure introductory participial phrases are immediately followed by their logical subject.',
      'Align grammatical categories (nouns to nouns, infinitives to infinitives) across parallel lists.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic English parts of speech (nouns, verbs, adjectives, prepositions).',
      'Understanding of singular versus plural nouns.',
    ],
    reassurance:
      'Sentence correction on aptitude exams follows strict, finite mechanical rules—exactly like a programming language syntax linter.',
  },

  sections: [
    {
      id: 'section-sva',
      title: 'Subject-Verb Agreement and Distractor Clauses',
      lead: 'The core rule: a singular subject requires a singular verb; a plural subject requires a plural verb.',
      paragraphs: [
        'The primary trick in placement tests is inserting lengthy Prepositional Phrases or Parenthetical Modifiers between the subject and the verb to confuse the reader ear.',
        'Consider: "The quality of these recent software releases (is / are) exceptional."',
        'The noun immediately preceding the verb is "releases" (plural). However, "releases" is the object of the preposition "of". The true grammatical subject is "quality" (singular). Therefore, the correct verb is IS: "The quality... IS exceptional."',
        'Always locate the main verb, ask "Who or what is performing this action?", and ignore everything between commas or prepositions.',
      ],
      keyTerms: [
        {
          term: 'Subject-Verb Agreement (SVA)',
          definition: 'The grammatical rule that the number (singular or plural) of the subject must match the number of the main verb.',
        },
        {
          term: 'Intervening Prepositional Phrase',
          definition: 'A phrase beginning with a preposition (e.g., of, with, along with, in addition to) that modifies a noun but never alters the grammatical number of the subject.',
        },
      ],
      callout: {
        type: 'warning',
        title: 'Additive Phrases Do Not Create Plural Subjects',
        content:
          'Phrases like "along with", "as well as", "together with", and "in addition to" are parenthetical modifiers, NOT conjunctions like "and". "The lead architect, along with five senior developers, IS [not are] presenting today."',
      },
    },
    {
      id: 'section-modifiers',
      title: 'Dangling and Misplaced Modifiers',
      lead: 'A modifier must clearly and directly attach to the exact word it describes.',
      paragraphs: [
        'A Dangling Modifier occurs when an introductory participial phrase (e.g. "Walking into the server room, ...") does not have a logical subject immediately following the comma.',
        'Flawed Example: "Walking into the server room, the cold air chilled the engineers."',
        'Grammatically, whatever follows the comma IS the entity performing the action. In this flawed sentence, the cold air was walking into the server room! This is nonsensical.',
        'Corrected: "Walking into the server room, the engineers were chilled by the cold air."',
        'Rule: The doer of the introductory phrase MUST be the first noun immediately following the comma.',
      ],
      codeBlocks: [
        {
          language: 'markdown',
          caption: 'Modifier Placement Comparison',
          code: `// INCORRECT (Dangling Modifier):
Having compiled the source code without errors, the deployment was initiated by the team.
[The deployment did not compile the code; the team did!]

// CORRECT:
Having compiled the source code without errors, the team initiated the deployment.
[The noun immediately following the comma is the true agent: "the team"]`,
        },
      ],
    },
    {
      id: 'section-parallelism',
      title: 'Parallel Structure (Parallelism)',
      lead: 'Items joined by coordinating conjunctions must share identical grammatical forms.',
      paragraphs: [
        'Whenever a sentence presents a list or comparison joined by "and", "or", "but", or correlatives ("not only... but also", "both... and"), every item in the list must have the same structural form:',
        '1. Gerunds with Gerunds: "Designing systems, writing tests, and deploying containers" (NOT "deploy containers").',
        '2. Infinitives with Infinitives: "To analyze requirements, to design schemas, and to build endpoints".',
        '3. Noun Phrases with Noun Phrases: "High throughput, low latency, and fault tolerance".',
      ],
      tables: [
        {
          id: 'table-grammar-rules',
          caption: 'Summary of High-Frequency Sentence Correction Rules',
          headers: ['Rule Category', 'Common Error', 'Diagnostic Test', 'Correct Form'],
          rows: [
            ['Subject-Verb Agreement', 'Neither of the servers are running.', 'Strip "of the servers". Subject is "Neither" (singular).', 'Neither of the servers is running.'],
            ['Correlative Conjunctions', 'He not only learned React but also TypeScript.', 'Balance parts after "not only" (verb + noun) and "but also" (noun).', 'He learned not only React but also TypeScript.'],
            ['Pronoun Ambiguity', 'The client contacted the server when it crashed.', 'Which crashed: the client or the server?', 'When the server crashed, the client contacted it.'],
            ['Parallelism', 'The job requires focus, diligence, and to be patient.', 'Replace infinitive with third abstract noun.', 'The job requires focus, diligence, and patience.'],
          ],
        },
      ],
    },
  ],

  technicalNotes: [
    {
      id: 'tn-correlative-balance',
      number: '1.1',
      title: 'Correlative Conjunction Symmetry',
      content:
        'With "Either... Or" and "Neither... Nor", the verb agrees with the NEARER subject: "Neither the manager nor the engineers are present" vs "Neither the engineers nor the manager is present".',
    },
    {
      id: 'tn-indefinite-pronouns',
      number: '1.2',
      title: 'Indefinite Pronouns are Grammatically Singular',
      content:
        'Words like "each", "everyone", "anybody", "somebody", "neither", and "either" are grammatically singular in standard written English: "Each of the databases has a backup".',
    },
  ],

  workedExample: {
    id: 'worked-example-sc-audit',
    title: 'Worked Example: Multi-Error Sentence Correction Audit',
    context: 'Dissecting a flawed technical incident report to find the single correct revision.',
    scenario:
      'Analyze the original sentence: "Having analyzed the heap dump, several memory leaks was identified by our team, which will require refactoring the cache service and to reconfigure the GC."',
    steps: [
      {
        stepNumber: 1,
        title: 'Audit Introductory Modifier',
        action: 'Inspect introductory participial phrase',
        explanation:
          '"Having analyzed the heap dump, ..." requires the agent who analyzed the dump to immediately follow the comma. The original has "several memory leaks", which cannot analyze a heap dump. The team analyzed it. The revision must begin with "our team identified...".',
        expectedOutcome: 'Dangling modifier identified.',
      },
      {
        stepNumber: 2,
        title: 'Audit Subject-Verb Agreement',
        action: 'Check "memory leaks was identified"',
        explanation:
          '"memory leaks" is plural, which clashes with the singular verb "was". It should be "were identified".',
        expectedOutcome: 'Agreement error identified.',
      },
      {
        stepNumber: 3,
        title: 'Audit Parallelism in the Predicate List',
        action: 'Check "... refactoring the cache service and to reconfigure the GC"',
        explanation:
          'The conjunction "and" joins a gerund ("refactoring...") with an infinitive ("to reconfigure..."). Both must be gerunds: "refactoring the cache service and reconfiguring the GC".',
        expectedOutcome: 'Faulty parallelism identified.',
      },
      {
        stepNumber: 4,
        title: 'Synthesize the Complete Correct Sentence',
        action: 'Combine all three corrections',
        explanation:
          '"Having analyzed the heap dump, our team identified several memory leaks that will require refactoring the cache service and reconfiguring the GC."',
        expectedOutcome: 'Clean, syntactically and semantically unambiguous sentence created.',
      },
    ],
    takeaway:
      'Sentence correction is a modular inspection: test the modifier, test the verb number, and test list parallelism.',
  },

  misconceptions: [
    {
      id: 'misc-sounds-right',
      misconception: 'If a sentence sounds natural in casual speech, it is grammatically correct.',
      reality:
        'Everyday conversational English frequently violates subject-verb agreement ("There is lots of bugs") and dangling modifiers. Standard written English on aptitude exams strictly enforces formal syntactic rules.',
      whyItMatters:
        'Relying on intuition rather than explicit syntactic tests causes candidates to select colloquial distractors.',
    },
    {
      id: 'misc-longest-best',
      misconception: 'The longest, most formal-sounding option is always the right answer.',
      reality:
        'Standardized tests penalize wordiness and passive constructions. The ideal correction is clear, direct, and concise.',
      whyItMatters:
        'Selecting verbose answers leads directly into wordiness distractor traps.',
    },
  ],

  guidedCheck: {
    id: 'gc-cm073-02',
    type: 'multiple-choice',
    title: 'Subject-Verb Agreement with Intervening Phrase',
    prompt: 'Choose the correct verb form for the following sentence:\n"The cluster of database replicas, which handled millions of concurrent analytical queries during the flash sale, _______ scheduled for maintenance tonight."',
    options: [
      {
        id: 'opt-1',
        text: 'is',
        isCorrect: true,
        explanation:
          'Correct. The subject is "The cluster" (singular). Everything between "cluster" and the verb is an intervening prepositional phrase ("of database replicas") and a relative dependent clause ("which handled..."). The verb must agree with "cluster", so the singular "is" is correct.',
      },
      {
        id: 'opt-2',
        text: 'are',
        isCorrect: false,
        explanation: 'Falsely agrees with the plural noun "replicas" inside the prepositional phrase.',
      },
      {
        id: 'opt-3',
        text: 'were',
        isCorrect: false,
        explanation: 'Falsely plural and past tense for a future scheduled event.',
      },
      {
        id: 'opt-4',
        text: 'have been',
        isCorrect: false,
        explanation: 'Plural auxiliary verb.',
      },
    ],
    evidenceNote: 'Candidate strips intervening descriptive clauses and matches singular subject cluster with is.',
  },

  independentPractice: {
    id: 'ip-cm073-02',
    title: 'Independent Practice: Identifying the Flawless Sentence Revision',
    scenario:
      'Review the following four revisions of a team documentation statement. Only ONE revision correctly resolves all issues of parallelism and modifier placement without introducing new errors.',
    prompt: 'Select the grammatically correct, unambiguous sentence.',
    options: [
      {
        id: 'opt-ip-1',
        text: 'To ensure data consistency across distributed nodes, engineers must implement idempotent handlers, validate incoming payloads, and configure automatic retries.',
        isCorrect: true,
        explanation:
          'Correct. 1. The introductory infinitive purpose clause "To ensure..." correctly attaches to the subject "engineers".\n2. The predicate list maintains strict parallelism across three imperative base verbs: "implement...", "validate...", and "configure...".\n3. No agreement or modifier errors exist.',
      },
      {
        id: 'opt-ip-2',
        text: 'To ensure data consistency across distributed nodes, idempotent handlers must be implemented by engineers, validating incoming payloads, and to configure automatic retries.',
        isCorrect: false,
        explanation: 'Dangling modifier ("To ensure..." attaches to "idempotent handlers") and broken parallelism ("implemented...", "validating...", "to configure...").',
      },
      {
        id: 'opt-ip-3',
        text: 'To ensure data consistency across distributed nodes, engineers must implement idempotent handlers, validation of incoming payloads, and configure automatic retries.',
        isCorrect: false,
        explanation: 'Broken parallelism: "implement" (verb), "validation" (noun), "configure" (verb).',
      },
      {
        id: 'opt-ip-4',
        text: 'To ensure data consistency across distributed nodes, each of the engineers are required to implement idempotent handlers.',
        isCorrect: false,
        explanation: 'Subject-verb agreement error: "each" is singular, so it must be "is required", not "are required".',
      },
    ],
    rubric: {
      targetDepth: 'Grammatical Synthesis and Parallel Verb Conjunction',
      observableCriteria: [
        'Verifies modifier alignment with human agent subject "engineers"',
        'Validates parallel tri-verb sequence: implement, validate, configure',
        'Rejects distractor with "each... are" agreement failure',
      ],
      evidenceMethod: 'sentence_revision_parallelism_and_modifier_audit',
    },
    evidenceNote: 'Candidate identifies pristine parallel structure and active agent modifier pairing.',
  },

  recap: {
    summaryPoints: [
      'Isolate the true grammatical subject by mentally removing prepositional phrases.',
      'Introductory participial modifiers must immediately precede the noun doing the action.',
      'Conjunctions require parallel grammatical structures (gerunds with gerunds, verbs with verbs).',
      'Indefinite pronouns (each, neither, either, everyone) are singular.',
    ],
    deliberatePracticePrompt:
      'Write a 3-part bulleted requirement list using strict verb-first parallelism for a code review checklist.',
    nextSuggestedOutcome: {
      id: 'CM-071-L01',
      title: 'Time and Work: Work Rates, Combined Labor, and Efficiency in Placement Aptitude',
      status: 'Published Lesson',
    },
  },
}
