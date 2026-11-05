import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM017_L02: LessonDefinition = {
  metadata: {
    id: 'CM-017-L02',
    moduleId: 'CM-017',
    moduleTitle: 'Program semantics in any chosen language',
    competencyId: 'PROG-01',
    competencyTitle: 'Trace selection, iteration and function calls in a chosen language',
    title: 'Tracing Control Flow: Selection, Iteration, and the Call Stack',
    family: 'Programming',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-017-L01',
        title: 'Distinguish values, variables, expressions and state',
        status: 'satisfied',
        detail: 'Understanding variables as bindings and expressions evaluating to values.',
      },
      {
        id: 'CM-005-L01',
        title: 'Trace sequential variable assignments by hand',
        status: 'satisfied',
        detail: 'Sequential line-by-line tracing with variable snapshots.',
      },
    ],
    learningObjectives: [
      'Trace conditional branching (selection) deterministically by evaluating boolean predicates against current state.',
      'Analyze loop iteration cycles, identifying initialization, invariant test conditions, and state updates that guarantee termination.',
      'Model the call stack during function invocation, tracking stack frame creation, parameter binding, local scope isolation, and return value substitution.',
      'Construct execution trace tables recording line numbers, stack depths, variable bindings, and console output.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm017l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-017-L02',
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
        title: 'Structure and Interpretation of Computer Programs (Section 1.1.4: Compound Procedures)',
        url: 'https://mitp-content-server.mit.edu/books/content/sectbyfn/books_pres_0/6515/sicp.zip/index.html',
        note: 'Classic MIT text on substitution models and procedural control abstraction.',
      },
      {
        title: 'Modern Compiler Implementation (Chapter 6: Activation Records and Stack Frames)',
        note: 'Authoritative explanation of call stacks, frame pointers, and function returns.',
      },
    ],
  },

  epigraph: {
    quote: 'To understand program execution, you must not gaze upon the code as a static painting, but trace it as an unfolding sequence of state transformations in time.',
    citation: 'Principles of Program Analysis',
  },

  why: {
    context:
      'Beginners frequently read code like a novel—top to bottom, left to right. But real programs jump, loop, invoke functions, pause execution, and return results from completely different locations in memory. Bugs occur when a programmer assumes a line executes because it appears on the page, failing to realize a branch was skipped or a loop terminated prematurely.',
    importance:
      'Manual code tracing is the fundamental skill separating developers who understand what their programs do from those who guess and poke. It is also the primary skill evaluated in technical interviews.',
    successCriteria: [
      'Trace which branch of a conditional executes based on exact variable states.',
      'Predict the exact number of iterations a loop runs and its final accumulator value.',
      'Draw the call stack showing when stack frames are pushed and popped during function calls.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Variables, expressions, and assignment from CM-017-L01.',
      'Boolean comparisons: `==`, `!=`, `<`, `>`, `<=`, `>=`.',
      'The concept of functions as reusable blocks of logic.',
    ],
    reassurance:
      'Tracing does not require guessing or intuition. It is a strictly mechanical process: act as the CPU, keep track of variable values on paper, and follow the arrows of flow control.',
  },

  sections: [
    {
      id: 'sec-selection',
      title: 'Selection: Conditional Branching and Predicate Evaluation',
      lead:
        'Selection statements redirect the flow of execution based on the truth value of a boolean predicate.',
      paragraphs: [
        'In sequential execution, the instruction pointer advances from line $N$ to line $N+1$. A selection construct (`if`, `elif` / `else if`, `else`) evaluates a condition expression (a predicate) against the current program state.',
        'If the predicate evaluates to `true`, the CPU enters the associated block and skips all subsequent mutually exclusive alternative branches. If the predicate evaluates to `false`, the CPU ignores the block completely and advances to the next condition.',
        'A critical semantic rule: In an `if ... else if ... else` ladder, conditions are evaluated top-down in strict order. The very first branch whose condition evaluates to `true` is executed; once it completes, execution immediately jumps past the entire ladder, regardless of whether later conditions might also have been true.',
      ],
      codeBlocks: [
        {
          language: 'python',
          caption: 'Top-down evaluation in an if-elif ladder',
          code: `score = 85

if score >= 90:
    grade = 'A'
elif score >= 80:
    grade = 'B'
elif score >= 70:
    grade = 'C'
else:
    grade = 'F'

print(f"Assigned grade: {grade}")`,
          expectedOutput: 'Assigned grade: B',
        },
      ],
    },
    {
      id: 'sec-iteration',
      title: 'Iteration: Loop Cycles and Termination Invariants',
      lead:
        'Iteration repeats a block of code while a guard condition remains true.',
      paragraphs: [
        'A loop consists of four vital components:\n1. **Initialization**: Setting up loop variables (e.g., counter $i = 0$, accumulator $\\text{sum} = 0$).\n2. **Termination Check**: A boolean predicate tested before each cycle ($i < N$). If false, the loop immediately terminates.\n3. **Loop Body**: The statements executed on each cycle.\n4. **State Update**: Modifying the loop variable ($i = i + 1$) so that the program makes monotonic progress toward the termination condition.',
        'An **infinite loop** occurs when the state update is omitted, moves in the wrong direction, or cannot satisfy the termination check. To debug loops, professional engineers inspect the loop invariant: the condition that must remain true at the start of every cycle.',
      ],
      keyTerms: [
        {
          term: 'Loop Invariant',
          definition:
            'A logical condition or property about the program state that is guaranteed to be true before and after each iteration of a loop.',
        },
        {
          term: 'Off-By-One Error',
          definition:
            'A common logic bug where a loop iterates one time too many or one time too few (e.g., using <= instead of <).',
        },
      ],
    },
    {
      id: 'sec-call-stack',
      title: 'Function Calls and the Call Stack',
      lead:
        'When a function is called, execution pauses at the call site, jumps to the function, and resumes only after a value is returned.',
      paragraphs: [
        'Computers manage function execution using a data structure called the **Call Stack** (operating on Last-In, First-Out semantics).',
        'When a function is invoked:\n1. The current execution point (return address) is remembered.\n2. A new **Stack Frame** (activation record) is pushed onto the call stack.\n3. Function arguments are evaluated and bound to parameter names inside the isolated local frame.\n4. Local variables declared inside the function exist only within this frame; they cannot overwrite or conflict with variables of the same name in the caller.',
        'When the function encounters a `return` statement (or reaches the end of its body):\n1. The return value is evaluated.\n2. The function\'s stack frame is popped off the stack and destroyed.\n3. Control returns to the exact expression in the caller where the function was invoked, with the returned value substituted directly into the calling expression.',
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm017-l02',
    title: 'Tracing a Function Call Inside a Loop With a State Trace Table',
    context:
      'A software engineer is debugging an accumulator program that processes data chunks and sums their processed values.',
    scenario:
      'Trace the execution of the following Python program line-by-line, tracking stack depth, variables, and outputs.',
    steps: [
      {
        stepNumber: 1,
        title: 'Review the source code to trace',
        action: 'Inspect the function definition and loop driver.',
        explanation: 'The code defines a helper `clamp(val, limit)` and accumulates clamped values.',
        codeOrStructure: `def clamp(val, limit):
    if val > limit:
        return limit
    return val

total = 0
items = [15, 8, 25]
for item in items:
    clamped = clamp(item, 20)
    total += clamped
print("Result:", total)`,
        expectedOutcome: 'Ready to construct the execution trace table.',
      },
      {
        stepNumber: 2,
        title: 'Trace Cycle 1 (item = 15)',
        action: 'Execute lines 8-10 with item = 15.',
        explanation:
          'In main: `item = 15`. Call `clamp(15, 20)`. Push stack frame for `clamp` with `val = 15, limit = 20`. In `clamp`, `15 > 20` is False. Execute `return val` (15). Pop frame. In main: `clamped = 15`. `total = 0 + 15 = 15`.',
        expectedOutcome: 'total = 15 after iteration 1.',
      },
      {
        stepNumber: 3,
        title: 'Trace Cycle 2 (item = 8)',
        action: 'Execute lines 8-10 with item = 8.',
        explanation:
          'In main: `item = 8`. Call `clamp(8, 20)`. Push stack frame `val = 8, limit = 20`. `8 > 20` is False. Return 8. Pop frame. In main: `clamped = 8`. `total = 15 + 8 = 23`.',
        expectedOutcome: 'total = 23 after iteration 2.',
      },
      {
        stepNumber: 4,
        title: 'Trace Cycle 3 (item = 25)',
        action: 'Execute lines 8-10 with item = 25.',
        explanation:
          'In main: `item = 25`. Call `clamp(25, 20)`. Push stack frame `val = 25, limit = 20`. In `clamp`, `25 > 20` is True! Execute `return limit` (20). Pop frame. In main: `clamped = 20`. `total = 23 + 20 = 43`.',
        expectedOutcome: 'total = 43 after iteration 3.',
      },
      {
        stepNumber: 5,
        title: 'Loop termination and final output',
        action: 'The list items are exhausted. Step out of the loop and execute line 11.',
        explanation: 'Loop finishes. Line 11 prints `Result: 43`.',
        codeOrStructure: 'print("Result:", total) => "Result: 43"',
        expectedOutcome: 'Final printed output is "Result: 43".',
      },
    ],
    takeaway:
      'Stack frames keep function parameters and local variables completely isolated. In iteration 3, clamp returned 20 instead of 25 because the conditional branch selected the upper bound limit.',
  },

  misconceptions: [
    {
      id: 'misc-cm017-l02-1',
      misconception: 'A return statement just sets a variable and the function keeps executing the remaining lines.',
      reality:
        'A return statement immediately terminates execution of the function. The stack frame is immediately popped off the call stack and control yields back to the caller. No subsequent lines in that function are executed.',
      whyItMatters:
        'Placing cleanup code or logging after a return statement creates dead, unreachable code that never runs.',
    },
    {
      id: 'misc-cm017-l02-2',
      misconception: 'Variables declared inside a function modify variables with the same name in the calling code.',
      reality:
        'By default, local variables exist in their own stack frame. Reassigning a local parameter or variable does not mutate the caller\'s local variable of the same name.',
      whyItMatters:
        'Assuming global mutation causes confusion when debugging functions that appear not to "save" their updates.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm017-l02',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Tracing Call Stack and Returns',
    prompt:
      'Consider the following code snippet:\n\ndef double_it(n):\n    result = n * 2\n    return result\n\ndef process(val):\n    if val > 10:\n        return double_it(val)\n    return val + 5\n\nx = process(12)\n\nWhat is the value of x, and what is the maximum call stack depth reached (counting the main module as depth 1)?',
    options: [
      {
        id: 'opt-a',
        text: 'x = 24, maximum stack depth = 3',
        isCorrect: true,
        explanation:
          'Correct! main calls process(12) (depth 2). Inside process, 12 > 10 is True, so it calls double_it(12) (depth 3). double_it returns 24 to process, which returns 24 to main. x is 24, and maximum stack depth was 3 (main -> process -> double_it).',
      },
      {
        id: 'opt-b',
        text: 'x = 17, maximum stack depth = 2',
        isCorrect: false,
        explanation:
          'Incorrect. 12 > 10 is True, so the if-branch executes; it does not reach return val + 5 (which would have yielded 17).',
      },
      {
        id: 'opt-c',
        text: 'x = 24, maximum stack depth = 2',
        isCorrect: false,
        explanation:
          'Incorrect. While x = 24 is correct, double_it was called while process was still on the stack, reaching a depth of 3.',
      },
      {
        id: 'opt-d',
        text: 'x = 12, maximum stack depth = 1',
        isCorrect: false,
        explanation:
          'Incorrect. Neither function returns the raw input unchanged.',
      },
    ],
    hint: 'Trace the call from main: process(12) is pushed onto the stack. Check the if condition: 12 > 10 is True. Now process calls double_it(12). How many frames are active at that moment?',
    evidenceNote:
      'Verifies the learner traces nested function calls and accurately models call stack depth.',
    version: '1.0.0',
    answerKeyRevision: 'cm017-l02-chk-v1',
  },

  independentPractice: {
    id: 'prac-cm017-l02',
    title: 'Independent Practice: Tracing Loop Execution with Early Exit',
    scenario:
      'A data processing pipeline filters and sums positive transaction amounts up to a daily limit, skipping negative amounts and breaking early if an alert threshold is breached.',
    codeSnippet: `def compute_settlement(transactions, alert_limit):
    total = 0
    for tx in transactions:
        if tx < 0:
            continue
        if total + tx > alert_limit:
            break
        total += tx
    return total

batch = [100, -50, 200, 300, -20, 150]
settled = compute_settlement(batch, 500)`,
    prompt:
      'Trace the execution of compute_settlement(batch, 500). What is the final value of settled, and how many items in the batch array were examined before the function returned?',
    options: [
      {
        id: 'opt-prac-a',
        text: 'settled = 300; 4 items examined',
        isCorrect: true,
        explanation:
          'Correct! Item 1: 100 -> total = 100. Item 2: -50 -> tx < 0 is True, continue. Item 3: 200 -> total = 300. Item 4: 300 -> total + tx = 300 + 300 = 600 > 500! The break executes immediately. Exactly 4 items (100, -50, 200, 300) were examined. Loop ends, returning total = 300.',
      },
      {
        id: 'opt-prac-b',
        text: 'settled = 600; 4 items examined',
        isCorrect: false,
        explanation:
          'Incorrect. The break statement triggers before total += tx executes, so 300 is not added to total.',
      },
      {
        id: 'opt-prac-c',
        text: 'settled = 450; 6 items examined',
        isCorrect: false,
        explanation:
          'Incorrect. The loop does not continue through all items; break halts the loop immediately on item 4.',
      },
      {
        id: 'opt-prac-d',
        text: 'settled = 300; 3 items examined',
        isCorrect: false,
        explanation:
          'Incorrect. Item 2 (-50) was examined and triggered a continue; it still counts as an examined item.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Accurately distinguishes the effect of continue (skips remaining body statements in current cycle, advances to next item) from break (immediately terminates the entire loop).',
        'Traces total after Item 1 (100), Item 2 (skipped), Item 3 (300).',
        'Evaluates total + tx > alert_limit (300 + 300 = 600 > 500) on Item 4 and halts execution.',
        'Counts examined items as 4 (100, -50, 200, 300).',
      ],
      evidenceMethod: 'execution_trace_audit',
      targetDepth: 'Applied control flow tracing with conditional continue and break semantics',
    },
    evidenceNote:
      'Assesses deterministic manual execution tracing of loops containing both continue and break flow redirection.',
    version: '1.0.0',
    rubricRevision: 'cm017-l02-prac-v1',
  },

  recap: {
    summaryPoints: [
      'Selection statements (if-elif-else) evaluate boolean predicates top-to-bottom and execute only the first matching branch.',
      'Loops repeat statements while a test condition holds; termination requires a state update that monotonically progresses toward the exit boundary.',
      'Function calls create temporary stack frames on the call stack that hold isolated parameter bindings and local variables.',
      'The return statement immediately terminates the function, pops its stack frame, and substitutes the return value into the caller expression.',
    ],
    deliberatePracticePrompt:
      'Take a short 10-line function with a loop and a helper call. Draw a vertical table with columns [Step, Line, Stack, Variables, Output] and trace it by hand before running it in Python. Compare your trace table with the actual execution.',
    nextSuggestedOutcome: {
      id: 'CM-019-L03',
      title: 'Read console output and distinguish save from run',
      status: 'published',
    },
  },
}
