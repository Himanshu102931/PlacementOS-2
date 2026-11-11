import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM017_L03: LessonDefinition = {
  metadata: {
    id: 'CM-017-L03',
    moduleId: 'CM-017',
    moduleTitle: 'Program semantics in any chosen language',
    competencyId: 'PROG-01',
    competencyTitle: 'Trace execution, evaluate data types, and manage program state and mutability',
    title: 'Understanding Mutability, Aliasing, and Object References',
    family: 'Programming',
    level: 'Beginner',
    estimatedMinutes: 15,
    estimatedMinutesLabel: '12–15 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-017-L01',
        title: 'Distinguish values, variables, expressions and state',
        status: 'satisfied',
        detail: 'Assumes understanding of variable bindings and memory values.',
      },
      {
        id: 'CM-017-L02',
        title: 'Trace selection, iteration and function calls in a chosen language',
        status: 'satisfied',
        detail: 'Assumes ability to trace variables and function calls line by line.',
      },
    ],
    learningObjectives: [
      'Differentiate immutable data types (integers, floats, strings, tuples) from mutable data types (lists, dictionaries, sets).',
      'Explain the object reference model: variables as labeled references pointing to objects in heap memory.',
      'Define aliasing: two or more variable identifiers pointing to the exact same mutable object.',
      'Distinguish in-place modification (e.g. `list.append()`) from reassignment (e.g. `list = [1, 2]`).',
      'Use shallow copying (`list.copy()`, slicing `[:]`) and deep copying (`copy.deepcopy()`) to prevent unintended side effects.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm017l03-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-017-L03',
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
        title: 'Python Software Foundation: Execution Model (Naming and Binding & Mutability)',
        url: 'https://docs.python.org/3/reference/executionmodel.html',
        note: 'The canonical specification of references, identities, and mutable object lifecycles.',
      },
      {
        title: 'ACM/IEEE CS2023 Curriculum Guidelines: Programming Fundamentals (Memory Models & References)',
        url: 'https://csed.acm.org/',
        note: 'Foundations of pointer semantics, aliasing hazards, and immutable programming paradigms.',
      },
      {
        title: 'Fluent Python (2nd Edition, Chapter 6: Object References, Mutability, and Recycling)',
        url: 'https://www.oreilly.com/library/view/fluent-python-2nd/9781492056348/',
        note: 'Definitive guide to Python’s reference memory model and copying semantics.',
      },
    ],
  },

  epigraph: {
    quote: 'Variables are not boxes containing things; variables are sticky notes attached to things in memory.',
    citation: 'Ned Batchelder (Python Memory Pedagogy)',
  },

  why: {
    context:
      'A beginner writes: `list_a = [1, 2, 3]`; `list_b = list_a`; `list_b.append(4)`. They check `list_a` and are shocked to find that `list_a` is now `[1, 2, 3, 4]`! They never touched `list_a`, so how did it change? This bug—unintended aliasing mutation—is one of the most common and dangerous sources of software defects in modern programming.',
    importance:
      'Understanding object references, mutability, and aliasing is the dividing line between beginner guess-and-check coders and professional software engineers. It is critical for managing shared state, passing parameters to functions, and writing concurrency-safe code.',
    successCriteria: [
      'Classify standard Python data types as mutable or immutable.',
      'Explain why assigning `b = a` does not copy a list.',
      'Trace code containing aliased references and predict state changes without error.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic Python variables and list syntax (`[]`).',
      'The concept of memory state from CM-005-L01.',
    ],
    reassurance:
      'We use visual "name tag" diagrams to show exactly where objects live in memory so you never get surprised by aliasing again.',
  },

  sections: [
    {
      id: 'sec-reference-model',
      title: '1. Variables as Named References (The Name Tag Model)',
      lead: 'In high-level languages like Python and JavaScript, variables are named references pointing to objects in memory.',
      paragraphs: [
        'Many beginners imagine variables as physical cardboard boxes where values are stored directly inside. While this mental model works for simple numbers in low-level languages like C, it fails completely in modern object-oriented languages.',
        'A far more accurate mental model is the **Name Tag Model**:',
        '• Objects (integers, strings, lists, dictionaries) live in computer memory (the heap). Each object has a unique identity (memory address, which you can inspect in Python with `id(obj)`), a data type, and a value.',
        '• A variable name is merely a **sticky name tag** attached to that object.',
        'When you execute `a = [1, 2, 3]`, Python creates a list object in memory and attaches the name tag `a` to it.',
        'When you execute `b = a`, Python does NOT copy the list! It simply takes a second name tag labeled `b` and sticks it onto the **very same list object** in memory.',
      ],
      keyTerms: [
        {
          term: 'Object Reference',
          definition: 'A pointer or address in memory that indicates where a specific data object is stored.',
        },
        {
          term: 'Object Identity (`id()`)',
          definition: 'A unique integer assigned to every object in memory for its entire lifetime, representing its memory location.',
        },
      ],
      callout: {
        type: 'analogy',
        title: 'Analogy: Two Nicknames for One Person',
        content:
          'Suppose your friend’s name is Robert ($A$). His family calls him Bob ($B$). Robert and Bob are not two different human beings; they are two different names for the same single person. If Bob gets a haircut, Robert’s hair is also shorter! In the same way, if you alias two variables to one list (`b = a`), any changes made via `b` are immediately visible through `a`.',
        limitation:
          'If someone legally changes their name, that is like rebinding a variable (`b = [9, 9]`). Rebinding moves the name tag to a new person, breaking the shared alias.',
      },
    },
    {
      id: 'sec-mutable-vs-immutable',
      title: '2. Mutable vs. Immutable Objects',
      lead: 'Whether an object can be modified in-place depends strictly on its data type.',
      paragraphs: [
        'Data types in programming belong to one of two categories:',
        '1. **Immutable Types (Cannot be changed after creation)**:\n   • Examples: `int`, `float`, `str`, `tuple`, `bool`, `frozenset`.\n   • If you have `x = 10` and then execute `x = x + 1`, you did NOT modify the number 10! The number 10 is an immutable constant. Python created a brand new integer object `11` and moved the name tag `x` to point to `11`.\n   • Strings are strictly immutable: `s = "cat"`; `s[0] = "b"` raises a `TypeError`. You must create a new string: `s = "b" + s[1:]`.',
        '2. **Mutable Types (Can be modified in-place in memory)**:\n   • Examples: `list`, `dict`, `set`, custom class instances.\n   • When you call `my_list.append(5)` or `my_dict["key"] = "value"`, the object is modified directly at its existing memory location. The object’s identity does not change, but its internal contents evolve.',
      ],
      keyTerms: [
        {
          term: 'Immutable Object',
          definition: 'An object whose state and internal value cannot be modified after it is created in memory (e.g., int, str, tuple).',
        },
        {
          term: 'Mutable Object',
          definition: 'An object whose state and internal contents can be modified in-place without changing its memory identity (e.g., list, dict).',
        },
      ],
    },
    {
      id: 'sec-aliasing-and-copying',
      title: '3. Aliasing Hazards and Copying Strategies',
      lead: 'Aliasing occurs when two names share one mutable object; copying creates independent duplicates.',
      paragraphs: [
        '**The Aliasing Trap**:\nWhen two variables point to the same mutable object, modifying the object through one variable changes it for all aliases:\n```python\na = [1, 2]\nb = a          # Aliasing: b points to the same list as a\nb.append(3)    # In-place mutation!\nprint(a)       # Outputs [1, 2, 3]! a was mutated.\n```',
        '**Reassignment vs. In-Place Mutation**:\nBe careful to distinguish in-place methods (`.append()`, `.extend()`, `[0] = ...`) from reassignment (`=`):\n```python\na = [1, 2]\nb = a\nb = [9, 9]     # Reassignment! b now points to a NEW list.\nprint(a)       # Outputs [1, 2]. a was NOT affected.\n```',
        '**Copying Strategies**:\nIf you want an independent copy so that changes to one list do not affect the other:\n1. **Shallow Copy (`a.copy()` or `list(a)` or `a[:]`)**: Creates a new outer list container with its own identity. Modifying the outer list of `b` will not affect `a`.\n2. **Deep Copy (`import copy; copy.deepcopy(a)`)**: Required if the list contains nested lists or dictionaries. A shallow copy copies the outer list but aliases the nested inner lists. A deep copy recursively duplicates all nested objects.',
      ],
      keyTerms: [
        {
          term: 'Aliasing',
          definition: 'A situation in which data location in memory can be accessed through multiple symbolic names in the program.',
        },
        {
          term: 'Shallow Copy',
          definition: 'A copy of an object that duplicates the outer collection structure, but copies references to the child elements within it.',
        },
        {
          term: 'Deep Copy',
          definition: 'A recursive copy of an object and all child objects it references, producing an entirely independent clone.',
        },
      ],
    },
  ],

  diagram: {
    id: 'dia-cm017-aliasing-memory',
    type: 'ascii-flow',
    title: 'Figure 17.1 — Memory Diagrams: Aliasing vs. Shallow Copying',
    caption:
      'In aliasing (top), two name tags point to one list in heap memory. In copying (bottom), two name tags point to two separate lists.',
    ariaLabel:
      'Diagram contrasting Aliasing: Names a and b both point with arrows to a single list [1, 2] in memory; versus Copying: Name a points to List 1 [1, 2] and Name b points to List 2 [1, 2].',
    plateLabelEditorial: 'Plate 17.1 — Heap Reference Topography: Aliased Pointers vs. Isolated Clones',
  },

  workedExample: {
    id: 'ex-cm017-aliasing-trace',
    title: 'Worked Example: Complete Hand-Trace of Aliased List Operations',
    context:
      'We will trace a multi-variable Python script involving aliasing, copying, and in-place mutations.',
    scenario:
      'Source code:\n```python\n1: x = [10, 20]\n2: y = x\n3: z = x.copy()\n4: y.append(30)\n5: z.append(40)\n6: y = [99, 99]\n```',
    steps: [
      {
        stepNumber: 1,
        title: 'Line 1 & 2: Initialization and Aliasing',
        action: 'Execute x = [10, 20]; y = x',
        explanation:
          'A list `[10, 20]` (List Obj 1) is created. Name tag `x` points to Obj 1. Line 2 aliases `y` to Obj 1. Both `x` and `y` reference the identical object.',
        codeOrStructure: 'x -> Obj 1 [10, 20] | y -> Obj 1 [10, 20]',
        expectedOutcome: 'x and y aliased to Obj 1.',
      },
      {
        stepNumber: 2,
        title: 'Line 3: Shallow Copy',
        action: 'Execute z = x.copy()',
        explanation:
          'A brand new list `[10, 20]` (List Obj 2) is created in memory. Name tag `z` points to Obj 2. `z` is completely independent of `x` and `y`.',
        codeOrStructure: 'z -> Obj 2 [10, 20]',
        expectedOutcome: 'z points to new independent Obj 2.',
      },
      {
        stepNumber: 3,
        title: 'Line 4: Mutating via alias y',
        action: 'Execute y.append(30)',
        explanation:
          '`y` points to Obj 1. Obj 1 is mutated in-place to `[10, 20, 30]`. Because `x` also points to Obj 1, `x` now evaluates to `[10, 20, 30]`. `z` is unaffected.',
        codeOrStructure: 'Obj 1: [10, 20, 30] (both x and y)',
        expectedOutcome: 'x and y see [10, 20, 30].',
      },
      {
        stepNumber: 4,
        title: 'Line 5: Mutating independent copy z',
        action: 'Execute z.append(40)',
        explanation:
          '`z` points to Obj 2. Obj 2 is mutated in-place to `[10, 20, 40]`. Obj 1 is unaffected.',
        codeOrStructure: 'Obj 2: [10, 20, 40] (z only)',
        expectedOutcome: 'z becomes [10, 20, 40]. x remains [10, 20, 30].',
      },
      {
        stepNumber: 5,
        title: 'Line 6: Reassignment of y',
        action: 'Execute y = [99, 99]',
        explanation:
          'A new list Obj 3 `[99, 99]` is created. Name tag `y` is moved to point to Obj 3. The assignment does NOT change Obj 1! Name tag `x` still points to Obj 1 (`[10, 20, 30]`).',
        codeOrStructure: 'x -> Obj 1 [10, 20, 30] | y -> Obj 3 [99, 99] | z -> Obj 2 [10, 20, 40]',
        expectedOutcome: 'Final state: x = [10, 20, 30], y = [99, 99], z = [10, 20, 40].',
      },
    ],
    takeaway:
      'Notice that `y.append(30)` mutated `x`, but `y = [99, 99]` did NOT mutate `x`. In-place method calls modify the underlying shared object; the assignment operator `=` moves the name tag.',
  },

  misconceptions: [
    {
      id: 'misc-cm017-3-1',
      misconception: 'Executing `b = a` creates an independent backup copy of a list or dictionary.',
      reality:
        'The assignment operator `=` NEVER copies objects in Python. It copies the reference (the pointer). `b` and `a` become aliases to the identical object in memory. To create a copy, you must explicitly call `a.copy()` or `list(a)`.',
      whyItMatters:
        'Assuming `=` copies lists is the root cause of countless data corruption bugs in application development.',
    },
    {
      id: 'misc-cm017-3-2',
      misconception: 'Numbers and strings can be aliased and accidentally mutated.',
      reality:
        'Numbers (`int`, `float`) and strings (`str`) are strictly immutable. You can alias them (`y = x`), but because they cannot be changed in-place, any operation like `y += 1` simply binds `y` to a new number, leaving `x` completely untouched.',
      whyItMatters:
        'Understanding that immutability guarantees safety explains why functional programming emphasizes immutable data.',
    },
    {
      id: 'misc-cm017-3-3',
      misconception: 'A shallow copy protects against all mutations, even in nested lists.',
      reality:
        'A shallow copy duplicates only the outermost list. If the list contains inner lists (e.g. `matrix = [[1, 2], [3, 4]]`), the inner lists are still aliased! Modifying an inner list via a shallow copy will mutate the original. To copy nested structures, you must use `copy.deepcopy()`.',
      whyItMatters:
        'Shallow-copying nested configuration objects leads to mysterious cross-environment setting leaks.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm017-l03',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-05',
    title: 'Guided Understanding Check: Tracing Aliased List Mutations',
    prompt:
      'What is the final output of the following Python script?\n```python\nfirst = ["apple", "banana"]\nsecond = first\nsecond.append("cherry")\nfirst = ["date"]\nprint(second)\n```',
    options: [
      {
        id: 'opt-a',
        text: '`["apple", "banana", "cherry"]`',
        isCorrect: true,
        explanation:
          'Correct! Let us trace step by step: Line 1 creates list `["apple", "banana"]`. Line 2 aliases `second` to the same list. Line 3 calls `.append("cherry")` on that shared object, making it `["apple", "banana", "cherry"]`. Line 4 moves name tag `first` to point to a new list `["date"]`. Name tag `second` still points to the original modified list. Thus, printing `second` outputs `["apple", "banana", "cherry"]`!',
      },
      {
        id: 'opt-b',
        text: '`["date"]`',
        isCorrect: false,
        explanation:
          'Incorrect: Line 4 rebound the name `first`, but did not change what `second` points to.',
      },
      {
        id: 'opt-c',
        text: '`["apple", "banana"]`',
        isCorrect: false,
        explanation:
          'Incorrect: Line 3 mutated the shared list in-place by adding "cherry".',
      },
      {
        id: 'opt-d',
        text: 'A TypeError is raised on line 3.',
        isCorrect: false,
        explanation:
          'Incorrect: Lists are mutable in Python; calling `.append()` is completely valid.',
      },
    ],
    hint: 'Draw the name tags! What object does `second` point to? When line 4 reassigns `first = ["date"]`, does that change the object `second` is attached to?',
    evidenceNote:
      'Formative understanding check. Evaluates tracing of list aliasing, in-place mutation, and reassignment isolation.',
  },

  independentPractice: {
    id: 'prac-cm017-l03',
    version: '1.0.0',
    rubricRevision: '2026-11-05',
    title: 'Independent Practice: Debugging a Shared Function Argument Side-Effect',
    scenario:
      'A software engineer writes a function to register default access permissions for new users:\n```python\ndef register_user(username, permissions=[]):\n    permissions.append("read")\n    return {"user": username, "perms": permissions}\n\nuser_1 = register_user("Alice")\nuser_2 = register_user("Bob")\n```\nWhen the engineer inspects `user_2["perms"]`, they are shocked to see `["read", "read"]` instead of `["read"]`! Alice’s permissions somehow leaked into Bob’s account.',
    prompt:
      'Explain the exact mechanism causing this bug by referencing Python’s reference model and default parameter evaluation, and provide the canonical bugfix.',
    options: [
      {
        id: 'p-opt-a',
        text: 'The bug is Python’s infamous "Mutable Default Argument" trap. Default parameter values are evaluated only ONCE when the function definition is first executed, not every time the function is called. The empty list `[]` was created once in memory. Every call that omits the argument aliases that single shared list object and mutates it with `.append()`. Bugfix: Set default parameter to `None` (`permissions=None`) and inside the function check: `if permissions is None: permissions = []`.',
        isCorrect: true,
        explanation:
          'Correct! In Python, default arguments are created at function definition time and retained across all calls. If the default is a mutable object (like a list), all calls share the identical object reference. The standard fix is to use `None` as the sentinel default and create a fresh list inside the function body.',
      },
      {
        id: 'p-opt-b',
        text: 'The bug is that dictionaries cannot store lists as values.',
        isCorrect: false,
        explanation:
          'Incorrect: Dictionaries can store any object as a value, including lists.',
      },
      {
        id: 'p-opt-c',
        text: 'The bug happened because the variable names "user_1" and "user_2" contain underscores.',
        isCorrect: false,
        explanation:
          'Incorrect: Underscores are standard, valid identifier characters in Python.',
      },
      {
        id: 'p-opt-d',
        text: 'The bug is that the `.append()` method can only be used once per file.',
        isCorrect: false,
        explanation:
          'Incorrect: `.append()` can be called arbitrarily many times.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Identifies the mutable default argument trap in Python.',
        'Explains that default arguments are evaluated once at function definition time.',
        'Articulates how repeated calls alias and mutate the single shared list object.',
        'Provides the canonical `permissions=None` sentinel pattern as the fix.',
      ],
      evidenceMethod: 'Unfamiliar worked response with reference semantics debugging rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Session-evaluated formative practice. Measures real-world debugging of mutable object reference leaks in function arguments.',
  },

  recap: {
    summaryPoints: [
      'Variables are named references (sticky labels) attached to objects in memory; they are not direct storage boxes.',
      'Immutable types (`int`, `str`, `tuple`) cannot be changed in-place; modifications create new objects.',
      'Mutable types (`list`, `dict`, `set`) can be modified in-place at their existing memory address.',
      'Assignment `b = a` copies the reference, creating an alias to the same object; it does NOT copy the data.',
      'Use `a.copy()` for an independent shallow copy, and `copy.deepcopy(a)` for nested collections.',
      'Never use mutable objects (`[]`, `{}`) as default function parameter values.',
    ],
    deliberatePracticePrompt:
      'Open Python in your terminal (or scratchpad). Run:\n`a = [1, 2]; b = a; b.append(99); print(a, id(a) == id(b))`\nVerify that `id(a) == id(b)` evaluates to `True`.',
    nextSuggestedOutcome: {
      id: 'CM-018-L01',
      title: 'Convert pseudocode into a callable function',
      status: 'Planned Outcome',
    },
  },
}
