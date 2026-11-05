import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM021_L02: LessonDefinition = {
  metadata: {
    id: 'CM-021-L02',
    moduleId: 'CM-021',
    moduleTitle: 'Branches and loops',
    competencyId: 'PROG-PY-03',
    competencyTitle: 'Implement for loops over bounded collections',
    title: 'Bounded Iteration: Implementing for Loops in Python',
    family: 'Programming',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-021-L01',
        title: 'Trace if, elif and else decisions',
        status: 'satisfied',
        detail: 'Sequential execution and conditional branching.',
      },
    ],
    learningObjectives: [
      'Iterate through bounded collections (strings, lists, tuples) using the standard `for item in collection:` syntax.',
      'Generate bounded numeric sequences using `range(stop)`, `range(start, stop)`, and `range(start, stop, step)`.',
      'Implement accumulator patterns for running sums, filtered counters, and string builders.',
      'Construct execution trace tables tracking loop iteration variables, accumulator state, and loop termination.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm021l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-021-L02',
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
        title: 'Python Official Tutorial: for Statements and the range() Function',
        url: 'https://docs.python.org/3/tutorial/controlflow.html#for-statements',
        note: 'Authoritative documentation on Python iteration protocol and range generator.',
      },
    ],
  },

  epigraph: {
    quote: 'Iteration is the engine of computing. Doing the same structured operation across thousands of items without fatigue is what machines were built for.',
    citation: 'Elements of Software Engineering',
  },

  why: {
    context:
      'In everyday software development, data arrives in collections: a list of user accounts, a stream of log entries, a batch of prices, or characters in a text document. Writing separate lines of code for each item is impossible when dataset sizes vary. A `for` loop executes a block of code once for every element in a sequence automatically.',
    importance:
      'Mastering bounded iteration eliminates manual repetition, prevents index out-of-bounds errors, and forms the foundation for data processing pipelines and algorithmic analysis.',
    successCriteria: [
      'Iterate over any sequence without manually maintaining an index counter.',
      'Use `range()` with correct half-open interval boundaries $[start, stop)$.',
      'Accurately update accumulator variables inside loop bodies.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic variables and assignment (`x = 0`, `x += 1`).',
      'Python indentation blocks (4 spaces).',
    ],
    reassurance:
      'Unlike languages that require complex three-part loop headers (`for (int i=0; i<n; i++)`), Python iterates directly over the items themselves: `for item in items:`.',
  },

  sections: [
    {
      id: 'sec-for-in-syntax',
      title: 'Direct Collection Iteration: The for...in Loop',
      lead:
        'Python iterates directly over elements in an iterable collection.',
      paragraphs: [
        'The general syntax is `for target_var in iterable:`. In each iteration, Python assigns the next element from `iterable` to `target_var` and executes the indented body.',
        'Iterating over a string yields each character in sequence. Iterating over a list yields each item in sequence. Once the collection has no more items, the loop terminates cleanly without error.',
      ],
      codeBlocks: [
        {
          language: 'python',
          caption: 'Direct Character and Item Iteration',
          code: `word = "Python"
for char in word:
    print(char.upper(), end=" ")
# Output: P Y T H O N`,
          expectedOutput: 'P Y T H O N ',
        },
      ],
      keyTerms: [
        {
          term: 'Iterable',
          definition: 'An object capable of returning its members one at a time, such as strings, lists, tuples, or range objects.',
        },
        {
          term: 'Iteration Variable',
          definition: 'The variable declared in the for statement header that receives each successive element from the iterable.',
        },
      ],
    },
    {
      id: 'sec-range-function',
      title: 'Generating Numeric Sequences with range()',
      lead:
        'When you need to repeat an action a specific number of times or generate counting numbers, use `range()`.',
      paragraphs: [
        'The `range()` function generates an immutable sequence of integers. Like string slicing, `range()` operates on half-open intervals: it includes the start value but strictly excludes the stop value.',
        '`range(5)` yields 0, 1, 2, 3, 4 (exactly 5 items, starting at 0). `range(2, 6)` yields 2, 3, 4, 5. `range(0, 10, 2)` yields 0, 2, 4, 6, 8 (stepping by 2).',
      ],
      tables: [
        {
          id: 'table-range-patterns',
          caption: 'Common range() Calling Signatures',
          headers: ['Call Signature', 'Yielded Sequence', 'Total Elements', 'Common Use Case'],
          rows: [
            ['range(4)', '0, 1, 2, 3', '4', 'Repeat an action N times from 0 to N-1'],
            ['range(1, 5)', '1, 2, 3, 4', '4', '1-based counting sequences'],
            ['range(0, 10, 2)', '0, 2, 4, 6, 8', '5', 'Even numbers or alternating steps'],
            ['range(5, 0, -1)', '5, 4, 3, 2, 1', '5', 'Countdown sequences'],
          ],
        },
      ],
    },
  ],

  technicalNotes: [
    {
        id: 'tn-range-memory-efficiency',
        number: '1.1',
      title: 'range() is a Lazy Sequence, Not a List',
      content:
        'In Python 3, `range(1_000_000)` does not allocate a million numbers in memory! It creates a lightweight generator object that yields numbers on demand as the loop requests them, consuming almost zero RAM.',    },
  ],

  diagram: {
    id: 'diag-for-loop-trace',
    title: 'The Bounded for Loop Iteration Cycle',
    caption: 'Each step fetches the next element, executes the body, and checks for sequence exhaustion.',
    type: 'ascii-flow',
    asciiArt: `
  [ Iterable Collection: [10, 20, 30] ]
                 |
                 v
         +-> [ Has Next Item? ] ---NO---> [ Exit Loop ]
         |           |
         |          YES (item = next)
         |           v
         |   [ Execute Loop Body ]
         |           |
         +-----------+
`,
  },

  workedExample: {
    id: 'wex-cm021-l02',
    title: 'Worked Example: Total Revenue Accumulator with Filtering',
    context: 'Financial transaction processing.',
    scenario:
      'Given a list of transaction amounts in dollars: `[120, -15, 250, -40, 310]`, compute the total positive revenue and count how many valid transactions occurred.',
    steps: [
      {
        stepNumber: 1,
        title: 'Initialize accumulator variables',
        action: 'Declare running total and count before the loop.',
        explanation: 'total_revenue = 0; transaction_count = 0.',
        codeOrStructure: 'total_revenue = 0\ntransaction_count = 0',
        expectedOutcome: 'Accumulators initialized to zero.',
      },
      {
        stepNumber: 2,
        title: 'Iterate through transaction list',
        action: 'Write for loop inspecting each amount.',
        explanation: 'for amount in transactions: if amount > 0: update accumulators.',
        codeOrStructure: 'for amount in transactions:\n    if amount > 0:\n        total_revenue += amount\n        transaction_count += 1',
        expectedOutcome: 'Loop body filters positive values and updates counts.',
      },
      {
        stepNumber: 3,
        title: 'Trace execution on items',
        action: 'Item 120 (+120, count 1); -15 (ignored); 250 (+250 = 370, count 2); -40 (ignored); 310 (+310 = 680, count 3).',
        explanation: 'Total revenue = 680, transaction count = 3.',
        codeOrStructure: 'total_revenue == 680\ntransaction_count == 3',
        expectedOutcome: 'Correct accumulated results.',
      },
    ],
    takeaway:
      'Accumulator variables must always be initialized outside the loop before iteration begins. Placing initialization inside the loop resets the state on every iteration.',
  },

  misconceptions: [
    {
      id: 'misc-cm021-l02-1',
      misconception: '`range(1, 10)` generates numbers from 1 through 10 inclusive.',
      reality:
        'In Python, `range(1, 10)` stops strictly before 10, generating numbers up to 9. To include 10, write `range(1, 11)`.',
      whyItMatters:
        'Off-by-one errors from boundary misunderstanding are ubiquitous in loop logic.',
    },
    {
      id: 'misc-cm021-l02-2',
      misconception: 'Reinitializing an accumulator inside the loop preserves prior totals.',
      reality:
        'If `total = 0` is inside the loop body, `total` is wiped back to 0 on every single iteration.',
      whyItMatters:
        'Accumulator scope bugs cause code to report only the very last element instead of the sum.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm021-l02',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: range() Output Sequence',
    prompt:
      'What sequence of numbers does `list(range(2, 11, 3))` produce?',
    options: [
      {
        id: 'opt-1',
        text: '[2, 5, 8]',
        isCorrect: true,
        explanation: 'Starts at 2, steps by +3: 2 + 3 = 5, 5 + 3 = 8. Next would be 11, but the stop value 11 is strictly excluded.',
      },
      {
        id: 'opt-2',
        text: '[2, 5, 8, 11]',
        isCorrect: false,
        explanation: 'The stop boundary 11 is strictly exclusive and will never be included.',
      },
      {
        id: 'opt-3',
        text: '[2, 3, 4, 5, 6, 7, 8, 9, 10]',
        isCorrect: false,
        explanation: 'The third argument 3 is the step increment, so it increments by 3, not 1.',
      },
      {
        id: 'opt-4',
        text: '[3, 6, 9]',
        isCorrect: false,
        explanation: 'The sequence begins at the specified start value 2, not 3.',
      },
    ],
    hint: 'Start at 2. Add 3 repeatedly until you reach or exceed 11. Do not include 11.',
    evidenceNote: 'Demonstrates precise evaluation of range(start, stop, step) boundary invariants.',
  },

  independentPractice: {
    id: 'prac-cm021-l02',
    title: 'Independent Practice: Implementing an Even Number Sum Accumulator',
    scenario:
      'You are asked to write a Python loop that sums all even numbers between 1 and 20 inclusive. Which implementation is both completely correct and most idiomatic?',
    prompt:
      'Select the implementation that correctly computes the sum of all even numbers from 2 through 20 inclusive.',
    options: [
      {
        id: 'opt-p1',
        text: 'total = 0\nfor n in range(2, 21, 2):\n    total += n',
        isCorrect: true,
        explanation: 'range(2, 21, 2) generates exactly 2, 4, 6, ..., 20. Total correctly accumulates 110.',
      },
      {
        id: 'opt-p2',
        text: 'total = 0\nfor n in range(2, 20, 2):\n    total += n',
        isCorrect: false,
        explanation: 'range(2, 20, 2) stops at 18 and misses 20 because the stop boundary is exclusive.',
      },
      {
        id: 'opt-p3',
        text: 'for n in range(1, 21):\n    total = 0\n    if n % 2 == 0:\n        total += n',
        isCorrect: false,
        explanation: 'total is reinitialized to 0 inside the loop, discarding running sums.',
      },
      {
        id: 'opt-p4',
        text: 'total = sum(range(1, 20, 2))',
        isCorrect: false,
        explanation: 'range(1, 20, 2) generates odd numbers (1, 3, 5...), not even numbers.',
      },
    ],
    rubric: {
      targetDepth: 'Loop Implementation and Invariant Verification',
      observableCriteria: [
        'Initializes accumulator variable outside loop header',
        'Sets start parameter to 2 and step parameter to 2',
        'Sets stop parameter to 21 to include 20',
        'Accumulates running sum with +=',
      ],
      evidenceMethod: 'bounded_for_loop_implementation',
    },
    evidenceNote: 'Candidate implements bounded iteration with accurate boundary inclusive stop value.',
  },

  recap: {
    summaryPoints: [
      '`for item in iterable:` iterates directly over items without manual index variables.',
      '`range(start, stop, step)` generates bounded integer sequences with an exclusive upper bound.',
      'Accumulators (sums, counts, lists) must be initialized before entering the loop.',
    ],
    deliberatePracticePrompt:
      'Write a for loop that calculates the factorial of 5 (5 * 4 * 3 * 2 * 1) using range(1, 6) and a product accumulator initialized to 1.',
    nextSuggestedOutcome: {
      id: 'CM-021-L03',
      title: 'Implement while loops and avoid infinite termination errors',
      status: 'Published Lesson',
    },
  },
}
