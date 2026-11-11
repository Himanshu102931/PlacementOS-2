import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM022_L02: LessonDefinition = {
  metadata: {
    id: 'CM-022-L02',
    moduleId: 'CM-022',
    moduleTitle: 'Functions and modular tasks',
    competencyId: 'PROG-PY-04',
    competencyTitle: 'Write modular Python programs using functions, scope, and clean abstraction',
    title: 'Understanding Local Variables, Call Stack Frames, and Scope',
    family: 'Python',
    level: 'Beginner',
    estimatedMinutes: 15,
    estimatedMinutesLabel: '12–15 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-022-L01',
        title: 'Define functions with parameters and return results',
        status: 'satisfied',
        detail: 'Assumes basic ability to define functions, pass arguments, and return values.',
      },
    ],
    learningObjectives: [
      'Explain the lifetime and visibility of local variables defined inside function bodies.',
      'Visualize function call stack frames: creation upon call invocation and destruction upon return.',
      'Explain the LEGB scope resolution rule (Local, Enclosing, Global, Built-in).',
      'Explain variable shadowing: when a local variable name hides an outer variable without mutating it.',
      'Diagnose common scoping errors, including `NameError` and `UnboundLocalError`.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm022l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-022-L02',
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
        title: 'Python Software Foundation: Execution Model (Naming and Binding & Scopes)',
        url: 'https://docs.python.org/3/reference/executionmodel.html#naming-and-binding',
        note: 'Canonical language specification for Python namespace resolution and scope rules.',
      },
      {
        title: 'ACM/IEEE CS2023 Curriculum Guidelines: Programming Fundamentals (Scope & Lifetimes)',
        url: 'https://csed.acm.org/',
        note: 'The theoretical model of activation records, stack frames, and lexical scoping.',
      },
      {
        title: 'Python Software Foundation: PEP 227 – Statically Nested Scopes',
        url: 'https://peps.python.org/pep-0227/',
        note: 'The foundational architectural specification introducing modern lexical scope to Python.',
      },
    ],
  },

  epigraph: {
    quote: 'Namespaces are one honking great idea — let’s do more of those!',
    citation: 'Tim Peters (The Zen of Python, PEP 20)',
  },

  why: {
    context:
      'Beginners often create a variable inside a function and try to print it outside, only to be stopped by a mysterious `NameError: name is not defined`. Or they modify a variable inside a function and wonder why the original variable outside didn’t change. Understanding scope and the call stack explains where variables live and how long they survive.',
    importance:
      'Scope is the isolation mechanism that keeps software modular. Without local scope, a variable named `i` or `count` in one function would overwrite a variable named `i` or `count` in another function, causing global chaos. Local scope makes functions independent building blocks.',
    successCriteria: [
      'State where a variable is accessible based on where it was assigned.',
      'Explain why a variable created inside a function ceases to exist when the function returns.',
      'Diagnose and fix an `UnboundLocalError` in Python code.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Defining functions with `def` and returning values from CM-022-L01.',
      'Basic variables and trace tables from CM-005-L01.',
    ],
    reassurance:
      'We use visual "room and whiteboard" analogies to make the concept of variable lifetime and call stack frames crystal clear.',
  },

  sections: [
    {
      id: 'sec-scope-and-lifetime',
      title: '1. What is Scope? Local vs. Global Variables',
      lead: 'The scope of a variable is the region of code where that variable name can be seen and accessed.',
      paragraphs: [
        'In Python, every variable has a **scope** (where it is visible) and a **lifetime** (how long it exists in memory):',
        '• **Global Scope**: Variables defined at the top level of a Python file (outside any function) belong to the global scope. They are created when the file runs and persist until the program exits. They can be read from anywhere in the file.',
        '• **Local Scope**: Variables created inside a function (including parameters) belong to that function\'s local scope. They can be read and modified ONLY inside that function. Outside code cannot see or touch them.',
        'Consider this code:\n```python\ndef calculate():\n    temp_score = 42    # Local variable\n    return temp_score\n\ncalculate()\nprint(temp_score)       # Crashes with NameError!\n```\nWhen `calculate()` finishes executing, `temp_score` is automatically deleted from memory. Attempting to access it outside raises `NameError: name \'temp_score\' is not defined`.',
      ],
      keyTerms: [
        {
          term: 'Scope',
          definition: 'The contextual region of source code within which an identifier (variable name) is recognized and bound to a value.',
        },
        {
          term: 'Local Variable',
          definition: 'A variable declared inside a function body, accessible exclusively within that function during its execution.',
        },
        {
          term: 'Lifetime (Extent)',
          definition: 'The interval of execution time during which a variable or object exists in computer memory.',
        },
      ],
      callout: {
        type: 'analogy',
        title: 'Analogy: The Meeting Room Whiteboard',
        content:
          'Think of the global scope as a public bulletin board in the building lobby; anyone walking through can read it. A function call is like booking a private meeting room. Inside the room, you write temporary notes on the room’s whiteboard (local variables). When your meeting ends and you leave the room, the whiteboard is wiped clean. People standing in the lobby cannot see what was written in the private room.',
        limitation:
          'In computing, if two people enter two identical meeting rooms at the same time, each room has its own completely independent whiteboard with identical names (e.g. recursion).',
      },
    },
    {
      id: 'sec-call-stack-frames',
      title: '2. The Call Stack and Stack Frames',
      lead: 'Every function invocation allocates a private stack frame on the call stack.',
      paragraphs: [
        'How does the computer track local variables? Through the **Call Stack**:',
        '1. When a function is called, the computer allocates a chunk of memory called a **Stack Frame** (or Activation Record) and pushes it onto the top of the call stack.',
        '2. The stack frame stores the function\'s parameters, its local variables, and the return address (where to jump back when finished).',
        '3. While the function runs, it reads and writes only inside its own top stack frame.',
        '4. When the function reaches a `return` statement (or reaches the end of its body), its stack frame is **popped off the stack and destroyed**. All local variables inside that frame are discarded.',
        'This explains why calling the same function five times creates five fresh sets of local variables that never interfere with each other.',
      ],
      keyTerms: [
        {
          term: 'Call Stack',
          definition: 'A specialized LIFO (Last-In, First-Out) memory structure used by programming language runtimes to manage active function subroutines.',
        },
        {
          term: 'Stack Frame (Activation Record)',
          definition: 'A segment of the call stack allocated for a single function call, holding its parameters, local variables, and return address.',
        },
      ],
    },
    {
      id: 'sec-legb-and-shadowing',
      title: '3. Variable Shadowing and the LEGB Rule',
      lead: 'Python looks up variable names in a strict order: Local, Enclosing, Global, Built-in.',
      paragraphs: [
        'When you reference a variable name in Python, the interpreter searches four namespaces in order (**LEGB**):',
        '1. **L (Local)**: Inside the current function.',
        '2. **E (Enclosing)**: Inside any enclosing/outer functions (if using nested functions).',
        '3. **G (Global)**: At the top level of the current module file.',
        '4. **B (Built-in)**: Python\'s built-in namespace (`len`, `range`, `print`, `int`).',
        'If the name is not found in any of the four, Python raises a `NameError`.',
        '**Variable Shadowing**:\nIf you create a local variable with the *same name* as a global variable, the local variable "shadows" (hides) the global one inside that function:\n```python\nval = 100               # Global val\n\ndef demo():\n    val = 5             # Local val (shadows global val)\n    print("Inside:", val) # Prints 5\n\ndemo()\nprint("Outside:", val)    # Prints 100! Global val was NEVER modified.\n```\nAssigning to `val` inside `demo()` created a new local variable; it did not touch the outer global variable.',
      ],
      keyTerms: [
        {
          term: 'LEGB Rule',
          definition: 'The search order Python uses for resolving variable names: Local -> Enclosing -> Global -> Built-in.',
        },
        {
          term: 'Variable Shadowing',
          definition: 'A situation where an identifier declared within a local scope has the same name as an identifier in an outer scope, masking the outer name.',
        },
        {
          term: 'UnboundLocalError',
          definition: 'A runtime error raised when code attempts to reference a local variable before it has been assigned a value in that function.',
        },
      ],
    },
  ],

  diagram: {
    id: 'dia-cm022-stack-frames',
    type: 'ascii-flow',
    title: 'Figure 22.1 — Call Stack Frame Lifecycle and LEGB Lookup',
    caption:
      'When demo() is called, its stack frame is pushed onto the stack. Upon return, the frame is popped and destroyed.',
    ariaLabel:
      'Diagram showing Call Stack growing upwards: [Global Frame: val=100] -> pushes [demo() Frame: val=5] -> pops frame on return -> returns to Global Frame.',
    plateLabelEditorial: 'Plate 22.1 — Call Stack Frame Allocation and Lexical Scope Hierarchy',
  },

  workedExample: {
    id: 'ex-cm022-scope-trace',
    title: 'Worked Example: Tracing Variable Shadowing Across Function Calls',
    context:
      'We trace a program containing global and local variables with identical names to understand how Python isolates namespaces.',
    scenario:
      'Source code:\n```python\n1: count = 1\n2: \n3: def add_bonus(score):\n4:     count = 10\n5:     return score + count\n6: \n7: total = add_bonus(50)\n8: print("Total:", total)\n9: print("Count:", count)\n```',
    steps: [
      {
        stepNumber: 1,
        title: 'Line 1: Global variable creation',
        action: 'Execute count = 1 in global scope',
        explanation:
          'In the global stack frame, `count` is bound to integer 1.',
        codeOrStructure: 'Global Frame: { count: 1 }',
        expectedOutcome: 'count = 1 in global scope.',
      },
      {
        stepNumber: 2,
        title: 'Line 7: Function invocation add_bonus(50)',
        action: 'Allocate stack frame for add_bonus',
        explanation:
          'A new stack frame `add_bonus` is pushed onto the call stack. Parameter `score` is initialized to 50.',
        codeOrStructure: 'Call Stack: [Global] -> [add_bonus(score=50)]',
        expectedOutcome: 'Stack frame created for add_bonus.',
      },
      {
        stepNumber: 3,
        title: 'Line 4: Local variable creation inside function',
        action: 'Execute count = 10 inside add_bonus',
        explanation:
          'Python creates a NEW local variable named `count` in the `add_bonus` stack frame with value 10. The global `count` is NOT touched.',
        codeOrStructure: 'add_bonus Frame: { score: 50, count: 10 }',
        expectedOutcome: 'Local count = 10 created.',
      },
      {
        stepNumber: 4,
        title: 'Line 5: Compute return value',
        action: 'Execute return score + count',
        explanation:
          '`score` is 50, local `count` is 10. $50 + 10 = 60$. The value 60 is handed back to line 7.',
        codeOrStructure: 'Return value: 60',
        expectedOutcome: 'Function returns 60.',
      },
      {
        stepNumber: 5,
        title: 'Pop Stack Frame and Assign to total',
        action: 'Destroy add_bonus frame and complete line 7',
        explanation:
          'The `add_bonus` stack frame is destroyed. Local `count` (10) and parameter `score` (50) cease to exist. Global `total` is assigned 60.',
        codeOrStructure: 'Global Frame: { count: 1, total: 60 }',
        expectedOutcome: 'Frame popped. Global count remains 1.',
      },
      {
        stepNumber: 6,
        title: 'Lines 8 and 9: Print outputs',
        action: 'Execute print statements',
        explanation:
          'Line 8 prints `Total: 60`.\nLine 9 prints `Count: 1`. Global `count` was preserved intact!',
        codeOrStructure: 'Output: Total: 60 \\n Count: 1',
        expectedOutcome: 'Prints Total: 60 and Count: 1.',
      },
    ],
    takeaway:
      'Because `count` was a local variable inside `add_bonus`, modifying it had zero side effects on the outer global variable `count`. Local scope keeps functions safe and modular.',
  },

  misconceptions: [
    {
      id: 'misc-cm022-2-1',
      misconception: 'Variables created inside a function can be used anywhere in the file after the function runs.',
      reality:
        'Local variables are destroyed the moment the function finishes running. They exist only in that function\'s stack frame while it is active. Outside code cannot see or access them.',
      whyItMatters:
        'Attempting to read local variables outside functions causes `NameError`. To share data, you must return it explicitly.',
    },
    {
      id: 'misc-cm022-2-2',
      misconception: 'Reassigning a variable inside a function overwrites the global variable of the same name.',
      reality:
        'By default, any assignment statement (`name = ...`) inside a function creates a brand new local variable, shadowing the outer variable without altering it.',
      whyItMatters:
        'Understanding shadowing prevents accidental bugs and explains why functions do not corrupt outer code.',
    },
    {
      id: 'misc-cm022-2-3',
      misconception: 'You can read a global variable and then assign to it in the same function without declaring `global`.',
      reality:
        'If a function assigns to a variable anywhere in its body, Python treats that variable as local for the *entire* function. Reading it before the assignment statement raises `UnboundLocalError: local variable referenced before assignment`.',
      whyItMatters:
        '`UnboundLocalError` is one of the most puzzling errors for beginners until they understand Python’s compile-time scope rules.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm022-l02',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-05',
    title: 'Guided Understanding Check: Predicting Outputs of Local Variable Scopes',
    prompt:
      'What is the exact output of running the following Python code?\n```python\nbalance = 100\n\ndef deposit(amount):\n    balance = 500\n    return balance + amount\n\nresult = deposit(50)\nprint(balance, result)\n```',
    options: [
      {
        id: 'opt-a',
        text: '`100 550`',
        isCorrect: true,
        explanation:
          'Correct! Inside `deposit()`, `balance = 500` creates a local variable that shadows the global `balance`. The function returns $500 + 50 = 550$. Once the function returns, the local `balance` is destroyed. The global `balance` remains untouched at 100. Thus, `print(balance, result)` outputs `100 550`!',
      },
      {
        id: 'opt-b',
        text: '`500 550`',
        isCorrect: false,
        explanation:
          'Incorrect: `balance = 500` inside the function created a local variable; it did not overwrite the global `balance`.',
      },
      {
        id: 'opt-c',
        text: '`150 150`',
        isCorrect: false,
        explanation:
          'Incorrect: The function used its local `balance` (500) to calculate $500 + 50 = 550$.',
      },
      {
        id: 'opt-d',
        text: 'A NameError is raised on line 8.',
        isCorrect: false,
        explanation:
          'Incorrect: Global `balance` exists and is equal to 100.',
      },
    ],
    hint: 'Does assigning to `balance` inside `deposit` modify the outer global variable, or does it create a separate local variable?',
    evidenceNote:
      'Formative understanding check. Evaluates prediction of variable shadowing and global variable immutability.',
  },

  independentPractice: {
    id: 'prac-cm022-l02',
    version: '1.0.0',
    rubricRevision: '2026-11-05',
    title: 'Independent Practice: Diagnosing UnboundLocalError and Scope Refactoring',
    scenario:
      'A student writes an event-logging function:\n```python\ncounter = 0\n\ndef record_event():\n    counter = counter + 1\n    return counter\n\nrecord_event()\n```\nWhen the student runs this code, it crashes with:\n`UnboundLocalError: cannot access local variable \'counter\' where it is not associated with a value`.',
    prompt:
      'Explain why Python raised an `UnboundLocalError` on line 4, and provide the clean, functional refactoring that avoids using shared mutable global state.',
    options: [
      {
        id: 'p-opt-a',
        text: 'Cause: Because line 4 assigns to `counter` (`counter = ...`), Python flags `counter` as a local variable for the entire function. When the right-hand side (`counter + 1`) tries to read it, the local variable has not yet been assigned a value, triggering `UnboundLocalError`. Clean Refactoring: Avoid global state entirely. Pass the current counter as an argument and return the updated count: `def record_event(count): return count + 1`.',
        isCorrect: true,
        explanation:
          'Correct! The assignment operator in the function body makes `counter` local, masking the global one before the right-hand side can read it. The professional, modular solution is pure functional design: pass the value as a parameter and return the new value, eliminating brittle global state.',
      },
      {
        id: 'p-opt-b',
        text: 'The error occurred because Python requires all counters to be named `count` instead of `counter`.',
        isCorrect: false,
        explanation:
          'Incorrect: Variable names can be any valid identifier; name choice does not cause UnboundLocalError.',
      },
      {
        id: 'p-opt-c',
        text: 'The error happened because functions in Python cannot return numbers.',
        isCorrect: false,
        explanation:
          'Incorrect: Functions can return any Python object, including integers.',
      },
      {
        id: 'p-opt-d',
        text: 'The error occurred because the student forgot to write `counter == 0` on line 1.',
        isCorrect: false,
        explanation:
          'Incorrect: Line 1 is an assignment (`=`), which is correct syntax for initializing a variable.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Explains the compile-time mechanism of `UnboundLocalError` (assignment makes identifier local, causing reading on right-hand side to fail).',
        'Identifies why reading outer global state fails when assignment exists in the function body.',
        'Proposes clean parameter-passing refactoring that eliminates reliance on global variables.',
      ],
      evidenceMethod: 'Unfamiliar worked response with scope compilation analysis rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Session-evaluated formative practice. Measures diagnosis of UnboundLocalError and modular parameter-passing refactoring.',
  },

  recap: {
    summaryPoints: [
      'Local variables are created inside functions and exist only during that function call; they are destroyed upon return.',
      'Global variables are defined at the top level and are readable anywhere in the file.',
      'The call stack allocates a stack frame for each active function invocation.',
      'Python resolves names using the LEGB rule: Local -> Enclosing -> Global -> Built-in.',
      'Variable shadowing occurs when a local variable has the same name as an outer variable; the outer variable is NOT mutated.',
      'Pass values into functions via parameters and return results via `return` to keep code modular and pure.',
    ],
    deliberatePracticePrompt:
      'Write a function `test_scope()` that declares `x = 50`. Outside the function, declare `x = 10`. Call `test_scope()`, then print `x`. What prints? Draw the call stack to explain why.',
    nextSuggestedOutcome: {
      id: 'CM-022-L03',
      title: 'Refactor repeated program logic into functions',
      status: 'Planned Outcome',
    },
  },
}
