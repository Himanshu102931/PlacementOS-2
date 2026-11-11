import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM060_L03: LessonDefinition = {
  metadata: {
    id: 'CM-060-L03',
    moduleId: 'CM-060',
    moduleTitle: 'Recursion',
    competencyId: 'DSA-06',
    competencyTitle: 'Convert a simple recursion to iteration',
    title: 'Algorithmic Transformations: Converting Recursion to Iteration',
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-060-L01',
        title: 'Tracing Recursive Calls: Base Cases, State Transitions, and Call Tree Visualization',
        status: 'satisfied',
        detail: 'Base cases and call stack tracing.',
      },
      {
        id: 'CM-060-L02',
        title: 'Recursive Problem Solving: Divide and Conquer',
        status: 'satisfied',
        detail: 'Recursive state accumulation.',
      },
    ],
    learningObjectives: [
      'Contrast the execution overhead of recursion (call stack memory, stack overflow risk) with iterative loops.',
      'Identify tail recursion and transform tail-recursive functions into simple while / for loops with $O(1)$ auxiliary space.',
      'Simulate the runtime call stack using an explicit data structure (list/stack in heap memory) for non-tail recursive algorithms, recognizing that auxiliary space remains $O(h)$ or $O(N)$.',
      'Prove input/output equivalence between recursive and iterative implementations across boundary conditions (empty, single-element, large inputs).',
      'Analyze auxiliary space complexity trade-offs between $O(N)$ recursive call frames, $O(h)$ explicit heap stacks, and $O(1)$ loop accumulators, distinguishing auxiliary space from input/output storage.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm060l03-v2',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-060-L03',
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
        title: 'Cormen, Leiserson, Rivest, Stein (CLRS). Introduction to Algorithms (Chapter 4: Divide-and-Conquer)',
        url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/',
        note: 'Classic algorithmic textbook covering recursion trees, substitution method, and iterative simulation.',
      },
      {
        title: 'Abelson & Sussman. Structure and Interpretation of Computer Programs (SICP, Section 1.2: Linear Recursion and Iteration)',
        url: 'https://mitpress.mit.edu/9780262510875/structure-and-interpretation-of-computer-programs/',
        note: 'Definitive exposition of the mathematical equivalence between recursive state and iterative state accumulators.',
      },
    ],
  },

  epigraph: {
    quote: 'To iterate is human, to recurse divine, but to compile recursion into iteration is engineering.',
    citation: 'L. Peter Deutsch (adapted)',
  },

  why: {
    context:
      'While recursive algorithms are often elegant to express mathematically, every recursive call allocates a stack frame in operating system memory. In languages without guaranteed tail-call optimization (such as Python and JavaScript), deep recursion on large inputs crashes the program with a fatal `RecursionError: maximum recursion depth exceeded`.',
    importance:
      'Converting recursion to iteration is a core computer science skill. It eliminates call stack overflow hazards. For tail-recursive problems, it reduces auxiliary space consumption from $O(N)$ down to $O(1)$ via in-place state variables. For non-tail recursive algorithms (such as tree traversal or divide-and-conquer), converting to an explicit heap stack avoids OS call stack limits while preserving the necessary $O(h)$ or $O(N)$ auxiliary state in heap memory.',
    successCriteria: [
      'Convert a tail-recursive function into an iterative while loop using state variables.',
      'Convert a non-tail recursive algorithm into an iterative loop using an explicit stack.',
      'Verify that the iterative version handles boundary cases (0, 1, empty collections) identically to the recursive version.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Recursive base cases and recursive steps from CM-060-L01.',
      'Standard loops (while, for) in Python.',
    ],
    reassurance:
      'Any problem that can be solved recursively can also be solved iteratively. We will learn a systematic, recipe-based approach to convert recursive logic into loops.',
  },

  sections: [
    {
      id: 'sec-cost-of-recursion',
      title: '1. The Cost of Recursion: The Call Stack',
      lead: 'Every recursive call consumes stack memory; too many calls trigger a stack overflow.',
      paragraphs: [
        'When a function calls itself, the computer allocates a **stack frame** containing the function\'s parameters, local variables, and return address. These frames pile up on the call stack until a base case is reached.',
        'In Python, the default recursion limit is typically 1,000 frames. If you call `recursive_factorial(1500)`, the program crashes immediately with `RecursionError: maximum recursion depth exceeded`.',
        '**Auxiliary Space vs. Total Space**: In algorithmic analysis, *auxiliary space* refers specifically to temporary working storage allocated by the algorithm to solve a problem, excluding the storage required for input arguments and the final output return value.',
        'When a recursive algorithm can be converted into a loop that updates scalar counters or accumulators in place (as in tail recursion), its auxiliary space drops from $O(N)$ call frames down to strictly $O(1)$ constant auxiliary space. However, when an algorithm requires simulating non-tail call frames on an explicit heap stack, auxiliary space remains proportional to recursion depth ($O(h)$ or $O(N)$), even though it avoids runtime call-stack limits.',
      ],
      keyTerms: [
        {
          term: 'Stack Frame',
          definition: 'A block of memory on the call stack storing the execution state and local variables of an active function invocation.',
        },
        {
          term: 'RecursionError (Stack Overflow)',
          definition: 'A fatal runtime exception thrown when recursive calls exceed the maximum call stack memory allocated by the runtime.',
        },
      ],
    },
    {
      id: 'sec-tail-recursion-to-iteration',
      title: '2. Pattern 1: Converting Tail Recursion to Loops',
      lead: 'A recursive function is tail-recursive if the recursive call is the very last operation before returning.',
      paragraphs: [
        'Converting tail recursion to iteration follows a mechanical 3-step recipe:',
        '1. **Initialize State Variables**: Identify the parameters that change with each recursive call. Declare them as local variables before the loop.',
        '2. **Invert the Base Case**: The recursive base case is the stopping condition (`if n <= 1: return accumulator`). In a `while` loop, invert this condition to become the continuation condition (`while n > 1:`).',
        '3. **Update State In-Place**: Inside the loop, update the state variables using the exact calculations passed into the recursive call, then decrement or update your counter.',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `# 1. Recursive Version (O(N) stack memory):
def factorial_recursive(n: int) -> int:
    if n <= 1:
        return 1
    return n * factorial_recursive(n - 1)

# 2. Converted Iterative Version (O(1) stack memory):
def factorial_iterative(n: int) -> int:
    if n < 0:
        raise ValueError("Factorial undefined for negative numbers.")
    result = 1
    # Loop replaces recursive call chain:
    while n > 1:
        result *= n
        n -= 1
    return result

# Both yield identical output:
assert factorial_recursive(5) == 120
assert factorial_iterative(5) == 120
# Iterative handles n=2000 easily; recursive crashes with RecursionError!`,
          caption: 'Direct mechanical transformation of factorial from recursion to iteration.',
        },
      ],
    },
    {
      id: 'sec-explicit-stack-pattern',
      title: '3. Pattern 2: Simulating Non-Tail Recursion with an Explicit Stack',
      lead: 'When work remains after the recursive call, use an explicit list as a simulated call stack in heap memory.',
      paragraphs: [
        'Not all recursive algorithms are tail-recursive. For example, in tree traversal or depth-first search, a function visits the left child, and *after that returns*, it visits the right child.',
        'To convert non-tail recursion to iteration, we allocate an **explicit stack** (a standard Python `list`) in heap memory:',
        '- To "call" a function, we `push` (`stack.append()`) the parameters onto our explicit stack.',
        '- While the stack is not empty, we `pop()` the top item, process it, and push any sub-problems onto the stack.',
        '**Crucial Complexity Distinction**: Converting non-tail recursion to an explicit heap stack **does NOT reduce auxiliary space complexity to $O(1)$**. The heap stack still requires $O(h)$ auxiliary space (where $h$ is tree height/depth) or $O(N)$ auxiliary space (in linear/unbalanced chains) to store pending frames. However, because heap memory is vast (gigabytes) compared to the restricted OS call stack (typically a few megabytes or 1,000 frames), an explicit heap stack avoids `RecursionError` and makes memory usage completely transparent and controllable.',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `# Reversing a linked list or traversing nested structures iteratively:
def sum_nested_iterative(nested_list: list) -> int:
    total = 0
    # Explicit stack replaces the runtime call stack:
    stack = [nested_list]

    while stack:
        current = stack.pop()
        for item in current:
            if isinstance(item, list):
                # Simulate recursive call: push sub-list to stack
                stack.append(item)
            else:
                total += item
    return total

print(sum_nested_iterative([1, [2, [3, 4], 5], 6]))  # 21`,
          caption: 'Simulating recursive depth-first exploration using an explicit heap stack.',
        },
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm060-l03-fibonacci-conversion',
    title: 'Transforming Recursive Fibonacci to O(1) Iteration',
    context: 'Optimizing a Fibonacci calculation service that times out on n = 40.',
    scenario: 'Refactor naive double recursion fib(n) = fib(n-1) + fib(n-2) into an O(N) time, O(1) space iterative loop.',
    steps: [
      {
        stepNumber: 1,
        title: 'Analyze naive recursion inefficiencies',
        action: 'Trace execution tree',
        explanation: 'The naive recursive version has exponential time complexity O(2^N) and O(N) call stack space because it recomputes identical subtrees thousands of times.',
        codeOrStructure: 'def fib(n): return n if n <= 1 else fib(n-1) + fib(n-2)',
        expectedOutcome: 'fib(40) requires over 2 billion recursive calls',
      },
      {
        stepNumber: 2,
        title: 'Identify state variables needed for iteration',
        action: 'Track previous two numbers',
        explanation: 'At any point, computing the next Fibonacci number only requires knowing the previous two numbers: a and b.',
        codeOrStructure: 'a, b = 0, 1',
        expectedOutcome: 'State localized to 2 integer registers',
      },
      {
        stepNumber: 3,
        title: 'Construct iterative loop and verify boundaries',
        action: 'Loop n times updating (a, b) in place',
        explanation: 'For n = 0 -> returns 0. For n = 1 -> returns 1. For n = 5 -> sequence: 0, 1, 1, 2, 3, 5.',
        codeOrStructure: 'def fib_iter(n: int) -> int:\n    if n <= 1: return n\n    a, b = 0, 1\n    for _ in range(n):\n        a, b = b, a + b\n    return a',
        expectedOutcome: 'O(N) linear time and O(1) constant auxiliary space',
      },
    ],
    takeaway: 'Identify the minimal state needed to advance the computation and track it with loop accumulators.',
  },

  misconceptions: [
    {
      id: 'misc-cm060-l03-python-tco',
      misconception: 'Python automatically optimizes tail-recursive functions into loops under the hood.',
      reality: 'Python does NOT support Tail-Call Optimization (TCO) by design (creator Guido van Rossum intentionally omitted it to preserve full stack traces for debugging). Even a perfectly written tail-recursive function in Python will crash if it exceeds sys.getrecursionlimit().',
      whyItMatters: 'You must manually convert recursive code to loops in Python if it handles unbounded input sizes.',
    },
    {
      id: 'misc-cm060-l03-iteration-different-result',
      misconception: 'Iterative algorithms produce different answers or require different edge-case handling than recursion.',
      reality: 'A correct iterative conversion is mathematically identical to the recursive formulation and must pass the exact same unit tests on all boundary cases.',
      whyItMatters: 'Always run your recursive test suite against the new iterative implementation to prove equivalence.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm060-l03',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Identifying Space Complexity of Recursive vs Iterative Algorithms',
    prompt:
      'Consider the following recursive function that sums the elements of a list:\n\n```python\ndef recursive_sum(arr: list[int]) -> int:\n    if not arr:\n        return 0\n    return arr[0] + recursive_sum(arr[1:])\n```\n\nWhat is the auxiliary memory (space complexity) consumed on the call stack for an input of $N$ elements, and what would the space complexity be if converted to a standard `for` loop with an accumulator?',
    options: [
      {
        id: 'opt-a',
        text: 'Recursive: $O(1)$ space; Iterative: $O(N)$ space',
        isCorrect: false,
        explanation: 'Incorrect: Inverted! Recursion consumes stack frames for each element.',
      },
      {
        id: 'opt-b',
        text: 'Recursive: $O(N)$ stack frames; Iterative: $O(1)$ auxiliary space',
        isCorrect: true,
        explanation:
          'Correct! The recursive version creates $N$ recursive call frames on the stack (and slicing `arr[1:]` additionally copies memory). A standard iterative `for num in arr:` loop updates a single accumulator variable in place, using only $O(1)$ constant auxiliary memory.',
      },
      {
        id: 'opt-c',
        text: 'Both consume $O(N^2)$ space.',
        isCorrect: false,
        explanation: 'Incorrect: The iterative loop uses only O(1) space.',
      },
      {
        id: 'opt-d',
        text: 'Both consume $O(1)$ space because Python optimizes tail calls.',
        isCorrect: false,
        explanation: 'Incorrect: Python does NOT perform tail-call optimization, and this function is not tail-recursive anyway because addition happens after the call returns.',
      },
    ],
    hint: 'How many stack frames exist simultaneously when recursive_sum reaches the empty list base case? How many variables does a for loop need?',
    evidenceNote: 'Verifies understanding of call stack memory consumption and space complexity reduction via iteration.',
    version: '1.0.0',
    answerKeyRevision: 'cm060l03-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm060-l03',
    title: 'Independent Practice: Converting a Recursive String Reversal to Iteration',
    scenario:
      'You are auditing a string processing utility. A junior developer implemented string reversal recursively:\n\n```python\ndef reverse_string_rec(s: str) -> str:\n    if len(s) <= 1:\n        return s\n    return s[-1] + reverse_string_rec(s[:-1])\n```\n\nWhen tested on a 50,000-character text file, it immediately crashes with `RecursionError`. You must implement an iterative replacement that runs in $O(N)$ time, uses zero recursive calls, and handles empty strings `""` and single-character strings identically to the original.',
    prompt:
      'Which iterative implementation correctly matches all boundary behaviors while eliminating recursion?',
    options: [
      {
        id: 'p-opt-a',
        text: '```python\ndef reverse_string_iter(s: str) -> str:\n    chars = list(s)\n    left, right = 0, len(chars) - 1\n    while left < right:\n        chars[left], chars[right] = chars[right], chars[left]\n        left += 1\n        right -= 1\n    return "".join(chars)\n```',
        isCorrect: true,
        explanation:
          'Correct! Uses a two-pointer while loop to reverse the character array in-place. Handles empty strings `""` (left = 0, right = -1 -> while loop skipped -> returns `""`), single characters (left = right -> loop skipped), and arbitrarily large 50,000-character strings without any recursion.',
      },
      {
        id: 'p-opt-b',
        text: '```python\ndef reverse_string_iter(s: str) -> str:\n    import sys\n    sys.setrecursionlimit(100000)\n    return reverse_string_rec(s)\n```',
        isCorrect: false,
        explanation: 'Incorrect: Simply cranking up the recursion limit does not convert recursion to iteration; it risks crashing the OS C-stack with a segmentation fault.',
      },
      {
        id: 'p-opt-c',
        text: '```python\ndef reverse_string_iter(s: str) -> str:\n    if not s:\n        raise ValueError("Cannot reverse empty string")\n    res = ""\n    for char in s:\n        res = char + res\n    return res\n```',
        isCorrect: false,
        explanation: 'Incorrect: Crashes on empty strings (which the original handled cleanly), and repeatedly prepending to strings in a loop creates an O(N^2) quadratic string reallocation bottleneck.',
      },
      {
        id: 'p-opt-d',
        text: '```python\ndef reverse_string_iter(s: str) -> str:\n    return s\n```',
        isCorrect: false,
        explanation: 'Incorrect: Does not reverse the string.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Eliminates all recursive function calls in favor of an iterative loop structure.',
        'Preserves exact boundary behavior on empty string ("") and single-character strings.',
        'Executes in O(N) linear time and handles large inputs without stack overflow.',
      ],
      evidenceMethod: 'Algorithm transformation and boundary condition equivalence verification',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies ability to convert recursive string manipulation into an efficient iterative implementation.',
  },

  recap: {
    summaryPoints: [
      'Recursion allocates stack frames in memory; deep recursion risks fatal stack overflow errors.',
      'Tail recursion can be directly converted into while/for loops using state accumulators with O(1) auxiliary space.',
      'Non-tail recursion can be simulated using an explicit heap stack, moving frames to the heap and preventing call-stack overflow while retaining O(depth) auxiliary space (not O(1)).',
      'Auxiliary space measures only temporary working memory allocated by the algorithm, excluding input and output storage.',
      'Python does not have tail-call optimization; convert unbounded recursive algorithms to iteration.',
      'Always test the iterative version on boundary cases (empty, 1, large) to verify functional equivalence.',
    ],
    deliberatePracticePrompt:
      'Write a recursive countdown function countdown(n). Then convert it into an iterative while loop. Verify that countdown(0) and countdown(-1) behave identically in both.',
    nextSuggestedOutcome: {
      id: 'CM-061-L01',
      title: 'Implement stack and queue operations',
      status: 'Planned Outcome',
    },
  },
}
