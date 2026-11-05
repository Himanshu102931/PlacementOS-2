import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM021_L01: LessonDefinition = {
  metadata: {
    id: 'CM-021-L01',
    moduleId: 'CM-021',
    moduleTitle: 'Branches and loops',
    competencyId: 'PROG-PY-03',
    competencyTitle: 'Trace if, elif and else decisions',
    title: 'Tracing Conditional Execution: if, elif, and else Branches in Python',
    family: 'Programming',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-017-L02',
        title: 'Tracing Control Flow: Selection, Iteration, and the Call Stack',
        status: 'satisfied',
        detail: 'Control flow fundamentals and selection branching.',
      },
      {
        id: 'CM-020-L03',
        title: 'Handle missing and invalid user input',
        status: 'satisfied',
        detail: 'Boolean truthiness and conditional checks.',
      },
    ],
    learningObjectives: [
      'Trace linear execution flow through chained `if`, `elif`, and `else` blocks step-by-step.',
      'Contrast mutually exclusive `if...elif...else` ladders with independent sequential `if` statements.',
      'Analyze condition ordering and identify dead code branches masked by earlier broader conditions.',
      'Construct execution trace tables tracking variable states and branch evaluations.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm021l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-021-L01',
      sourceDocumentRef: 'docs/planning/M4_242_CORE_THREE_COMMIT_PLAN.csv',
      authoringMethod: 'structured_manual',
      license: 'CC-BY-4.0 (Original Educational Material)',
      rightsAttribution: 'PlacementOS Curriculum Working Group',
    },
    lastReviewed: '2026-11-04',
    author: 'PlacementOS Curriculum Working Group',
    license: 'CC-BY-4.0 (Original Educational Material)',
    references: [
      {
        title: 'Python Official Tutorial: More Control Flow Tools (if Statements)',
        url: 'https://docs.python.org/3/tutorial/controlflow.html#if-statements',
        note: 'Official Python tutorial on conditional branching syntax and semantics.',
      },
    ],
  },

  epigraph: {
    quote: 'Control flow is the skeleton of computation. A conditional statement is a fork in the road where past state determines future execution.',
    citation: 'Foundations of Programming',
  },

  why: {
    context:
      'Computer programs are not linear scripts that execute the exact same instructions every time. They make decisions: verifying authentication tokens, categorizing HTTP status codes, applying discount tiers, or routing network packets. Understanding how Python evaluates branch conditions from top to bottom is foundational to writing bug-free logic.',
    importance:
      'A single misplaced condition in an if-elif ladder can cause high-priority business rules to be silently skipped or incorrect pricing tiers to be applied.',
    successCriteria: [
      'Accurately predict which branch executes for any given input variable state.',
      'Identify unreachable (dead) branches caused by faulty ordering of conditions.',
      'Construct a trace table mapping input conditions to branch outcomes.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Comparison operators in Python: `==`, `!=`, `<`, `<=`, `>`, `>=`.',
      'Python indentation rules: code blocks inside branches must be indented 4 spaces.',
    ],
    reassurance:
      'Python evaluates chained if-elif conditions strictly in order from top to bottom. The moment ONE condition evaluates to True, Python executes its body and immediately exits the entire chain.',
  },

  sections: [
    {
      id: 'sec-if-elif-mechanics',
      title: 'Mutual Exclusivity: The if-elif-else Ladder',
      lead:
        'An `if-elif-else` construct defines a set of mutually exclusive pathways: at most one branch will ever execute.',
      paragraphs: [
        'Execution begins at the top `if` statement. If its condition evaluates to True, Python executes its indented block and skips all subsequent `elif` and `else` clauses. No further conditions in the chain are evaluated.',
        'If the initial `if` condition evaluates to False, Python moves to the first `elif` (short for "else if"). It evaluates that condition. This continues sequentially down the ladder.',
        'If all `if` and `elif` conditions evaluate to False, the optional `else` block executes as a fallback default. If no `else` block is provided and all conditions are False, nothing in the structure executes and control continues below.',
      ],
      codeBlocks: [
        {
          language: 'python',
          caption: 'Mutually Exclusive HTTP Status Code Router',
          code: `status = 404

if status == 200:
    category = "Success"
elif status == 404:
    category = "Not Found"
elif status >= 500:
    category = "Server Error"
else:
    category = "Other"

print(f"Status Category: {category}")`,
          expectedOutput: 'Status Category: Not Found',
          traceTable: [
            {
              step: 1,
              line: 1,
              variables: { status: '404' },
              explanation: 'Variable status initialized to integer 404.',
            },
            {
              step: 2,
              line: 3,
              variables: { status: '404' },
              explanation: 'Evaluate status == 200 (404 == 200 is False). Move to first elif.',
            },
            {
              step: 3,
              line: 5,
              variables: { status: '404', category: '"Not Found"' },
              explanation: 'Evaluate status == 404 (404 == 404 is True). Assign category = "Not Found". Skip remaining branches.',
            },
          ],
        },
      ],
      keyTerms: [
        {
          term: 'Mutual Exclusivity',
          definition: 'A structural property where exactly one branch among multiple options can execute during a single evaluation pass.',
        },
        {
          term: 'Short-Circuit Branching',
          definition: 'Terminating evaluation of an if-elif ladder immediately after the first True condition is encountered.',
        },
      ],
    },
    {
      id: 'sec-ordering-and-dead-code',
      title: 'Condition Ordering and The Dead Code Trap',
      lead:
        'Because Python evaluates conditions top-to-bottom, placing a broad condition before a narrow condition creates unreachable dead code.',
      paragraphs: [
        'Consider classifying exam scores: A >= 90, B >= 80, C >= 70. If you write `if score >= 70: grade = "C"` first, then an input of `95` will match `>= 70` and receive a `"C"`! The later condition `elif score >= 90:` will never be reached.',
        'Always structure chained conditions from most specific (restrictive) to least specific (broad), or use compound ranges.',
      ],
    },
  ],

  technicalNotes: [
    {
        id: 'tn-independent-if-vs-elif',
        number: '1.1',
      title: 'Chained elif versus Independent if Statements',
      content:
        'Using separate `if` statements instead of `elif` means EVERY condition is checked independently. If multiple conditions are True, multiple blocks will execute. Use `elif` when choices are mutually exclusive; use separate `if` statements when multiple independent actions may all occur.',    },
  ],

  diagram: {
    id: 'diag-branch-flow',
    title: 'Control Flow in an if-elif-else Ladder',
    caption: 'The first matching branch diverts execution to the join point, skipping remaining checks.',
    type: 'ascii-flow',
    asciiArt: `
               [ Start ]
                   |
            +--< if cond1 >--+--TRUE---> [ Execute Block 1 ]
            |      |         |                      |
          FALSE    |         +----------------------+
            v      |                                |
            +--< elif cond2 >--+--TRUE-> [ Execute Block 2 ]
            |      |           |                    |
          FALSE    |           +--------------------+
            v      |                                |
            +--[ else ]--------+-------> [ Execute Block 3 ]
                   |                                |
                   v                                v
            +---------------------------------------+
            | Join Point (Next Sequential Code)     |
            +---------------------------------------+
`,
  },

  workedExample: {
    id: 'wex-cm021-l01',
    title: 'Worked Example: Tracing a Multi-Tier Discount Ladder',
    context: 'E-commerce checkout order calculation.',
    scenario:
      'Trace the execution of an order discount calculator for an order amount of $150: if order > 200: discount = 20%; elif order > 100: discount = 10%; elif order > 50: discount = 5%; else: discount = 0%.',
    steps: [
      {
        stepNumber: 1,
        title: 'Evaluate initial if statement',
        action: 'Check if order > 200 with order = 150.',
        explanation: '150 > 200 evaluates to False. Branch 1 is skipped.',
        codeOrStructure: '150 > 200 -> False',
        expectedOutcome: 'Execution proceeds to first elif.',
      },
      {
        stepNumber: 2,
        title: 'Evaluate first elif branch',
        action: 'Check if order > 100 with order = 150.',
        explanation: '150 > 100 evaluates to True. Branch 2 executes: discount = 0.10.',
        codeOrStructure: '150 > 100 -> True; discount = 0.10',
        expectedOutcome: 'Discount set to 10%.',
      },
      {
        stepNumber: 3,
        title: 'Bypass remaining branches',
        action: 'Skip remaining elif (order > 50) and else clauses.',
        explanation: 'Even though 150 > 50 is also True, Python exits the ladder immediately after branch 2.',
        codeOrStructure: 'Skip elif order > 50 and else',
        expectedOutcome: 'Final discount remains 0.10 (10%).',
      },
    ],
    takeaway:
      'Mutual exclusivity guarantees that only the first truthy branch executes, even if subsequent conditions would also have been satisfied.',
  },

  misconceptions: [
    {
      id: 'misc-cm021-l01-1',
      misconception: 'If multiple elif conditions are True, Python executes the one that matches best.',
      reality:
        'Python has no concept of "best match". It executes the FIRST condition that evaluates to True in textual top-to-bottom order and ignores all others.',
      whyItMatters:
        'Condition order is critical to correct program behavior.',
    },
    {
      id: 'misc-cm021-l01-2',
      misconception: 'Every if statement requires an else branch.',
      reality:
        'The `else` branch is entirely optional. If omitted and no condition matches, the program simply continues past the block with variables unchanged.',
      whyItMatters:
        'Adding unnecessary else blocks clutters code and can introduce unintended default overrides.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm021-l01',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Tracing Sequential Branch Execution',
    prompt:
      'Consider the following code snippet:\n```python\nx = 15\nif x > 20:\n    y = 1\nelif x > 10:\n    y = 2\nelif x > 5:\n    y = 3\nelse:\n    y = 4\n```\nWhat is the final value of y?',
    options: [
      {
        id: 'opt-1',
        text: '2',
        isCorrect: true,
        explanation: 'x is 15. 15 > 20 is False. 15 > 10 is True, so y is assigned 2. The remaining elif and else are skipped.',
      },
      {
        id: 'opt-2',
        text: '3',
        isCorrect: false,
        explanation: 'Although 15 > 5 is True, the earlier elif x > 10 matched first, so x > 5 was never evaluated.',
      },
      {
        id: 'opt-3',
        text: '1',
        isCorrect: false,
        explanation: '15 is not greater than 20.',
      },
      {
        id: 'opt-4',
        text: '4',
        isCorrect: false,
        explanation: 'The else branch only executes if all preceding conditions are False.',
      },
    ],
    hint: 'Trace top-to-bottom: does x > 20 match? Does x > 10 match? What happens once a match is found?',
    evidenceNote: 'Demonstrates ability to trace Python if-elif-else execution and identify short-circuit exit.',
  },

  independentPractice: {
    id: 'prac-cm021-l01',
    title: 'Independent Practice: Diagnosing Masked Condition Bug',
    scenario:
      'A junior developer writes this code to categorize latency (ms):\n```python\ndef categorize_latency(ms):\n    if ms >= 0:\n        return "Normal"\n    elif ms > 1000:\n        return "Critical"\n    elif ms > 200:\n        return "Degraded"\n    else:\n        return "Invalid"\n```\nWhat occurs when `categorize_latency(1500)` is called?',
    prompt:
      'What value is returned by `categorize_latency(1500)`, and why?',
    options: [
      {
        id: 'opt-p1',
        text: 'Returns "Normal" because 1500 >= 0 matches the first branch, masking the "Critical" branch.',
        isCorrect: true,
        explanation: 'Since 1500 >= 0 is True, Python executes the first branch and returns "Normal" immediately, making the "Critical" and "Degraded" branches unreachable for positive numbers.',
      },
      {
        id: 'opt-p2',
        text: 'Returns "Critical" because 1500 is greater than 1000.',
        isCorrect: false,
        explanation: 'Python never reaches ms > 1000 because ms >= 0 matched first.',
      },
      {
        id: 'opt-p3',
        text: 'Returns "Degraded" because 1500 is greater than 200.',
        isCorrect: false,
        explanation: 'Execution stops at the first true condition.',
      },
      {
        id: 'opt-p4',
        text: 'Raises a SyntaxError due to multiple return statements.',
        isCorrect: false,
        explanation: 'Multiple return statements are completely legal and standard in Python.',
      },
    ],
    rubric: {
      targetDepth: 'Control Flow Analysis and Defect Diagnosis',
      observableCriteria: [
        'Traces evaluation of ms >= 0 with input 1500',
        'Recognizes first-match short circuit behavior',
        'Identifies that "Critical" branch is masked by overly broad earlier condition',
        'Identifies return value as "Normal"',
      ],
      evidenceMethod: 'control_flow_masking_diagnosis',
    },
    evidenceNote: 'Candidate diagnoses condition masking and explains why broad conditions must not precede narrow ones.',
  },

  recap: {
    summaryPoints: [
      'An `if-elif-else` ladder evaluates conditions sequentially from top to bottom.',
      'The first branch whose condition evaluates to True executes, and the remainder of the ladder is skipped.',
      'Order conditions from most specific to most general to avoid masking narrower conditions.',
    ],
    deliberatePracticePrompt:
      'Refactor the categorize_latency function so that ms > 1000 returns "Critical", ms > 200 returns "Degraded", and ms >= 0 returns "Normal".',
    nextSuggestedOutcome: {
      id: 'CM-021-L02',
      title: 'Implement for loops over bounded collections',
      status: 'Published Lesson',
    },
  },
}
