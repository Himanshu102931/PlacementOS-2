import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM060_L02: LessonDefinition = {
  metadata: {
    id: 'CM-060-L02',
    moduleId: 'CM-060',
    moduleTitle: 'Recursion',
    competencyId: 'DSA-06',
    competencyTitle: 'Explain recursion stack frames and termination',
    title: 'Recursion Stack Frames: Activation Records, Memory Limits, and Termination Proofs',
    family: 'DSA',
    level: 'Intermediate',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-060-L01',
        title: 'Tracing Recursive Calls: Base Cases, State Transitions, and Call Tree Visualization',
        status: 'satisfied',
        detail: 'Base cases, linear recursion, and call tree traversal.',
      },
      {
        id: 'CM-042-L01',
        title: 'Virtual Memory, Address Spaces, Page Tables, and Fault Handlers',
        status: 'satisfied',
        detail: 'Process address space layout: stack, heap, and text segments.',
      },
    ],
    learningObjectives: [
      'Dissect the physical architecture of an activation record (stack frame) during function execution.',
      'Explain the exact hardware and runtime causes of stack overflow exceptions.',
      'Analyze tail position and the mechanics of Tail Call Optimization (TCO).',
      'Formulate formal variant functions to prove recursive termination mathematically.',
    ],
    status: 'PUBLISHED',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm060l02-v1',
    qaStatus: 'published',
    lastReviewed: '2026-11-04',
    author: 'PlacementOS Curriculum Engine',
    license: 'CC-BY-4.0',
    references: [
      {
        title: 'Computer Systems: A Programmer’s Perspective (CS:APP) - Chapter 3: Machine-Level Representation of Programs',
        note: 'Stack frames, calling conventions, and register allocation.',
      },
      {
        title: 'ECMA-262 Specification - Tail Call Optimization Semantics',
        note: 'Language-level tail call requirements and browser implementation realities.',
      },
    ],
  },

  epigraph: {
    quote: 'The call stack is the physical memory journal of unfinished promises. When promises exceed capacity, the machine terminates.',
    citation: 'Systems Programming Canon',
  },

  why: {
    context:
      'Beginner engineers often view recursion as purely mathematical logic. But in production systems, every recursive call occupies physical RAM on the OS thread stack. Understanding stack frames is necessary to avoid catastrophic crashes in production environments.',
    importance:
      'Uncontrolled recursion causes `RangeError: Maximum call stack size exceeded` in JavaScript or unrecoverable segmentation faults (`SIGSEGV`) in native runtimes. Mastery of activation records and termination invariants enables developers to write robust algorithms or safely convert them to iterative structures.',
    successCriteria: [
      'Diagram the layout of an activation record including return address, saved registers, arguments, and local state.',
      'Determine whether a function can exceed the execution environment call stack limit.',
      'Identify whether a recursive call is in strict tail position.',
      'Construct a variant function that strictly decreases toward a base condition.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Linear recursion tracing and base case identification (CM-060-L01).',
      'Basic process memory layout (stack vs heap).',
    ],
    reassurance:
      'We will inspect the exact assembly and runtime reality of what happens when a function calls another function, grounding abstract concepts in physical memory.',
  },

  sections: [
    {
      id: 'section-activation-record',
      title: 'The Structure of an Activation Record',
      lead: 'A stack frame stores the complete execution context required to resume a caller when its callee returns.',
      paragraphs: [
        'When a function is invoked, the CPU pushes a new Activation Record (also called a Stack Frame) onto the call stack. The call stack grows downward or upward in memory depending on architecture (downward toward lower addresses on x86/ARM).',
        'An activation record contains four essential components:',
        '1. Parameters: Values or references passed into the function.',
        '2. Return Address: The instruction pointer address in the caller code where execution must resume once the callee finishes.',
        '3. Saved Frame Pointer (EBP/RBP): The base pointer of the caller frame, allowing the CPU to restore the caller stack frame boundary upon exit.',
        '4. Local Variables: Temporary storage allocated for variables declared within the function body.',
      ],
      keyTerms: [
        {
          term: 'Activation Record',
          definition: 'A contiguous block of memory allocated on the call stack storing parameters, local variables, and return address for an active function call.',
        },
        {
          term: 'Stack Pointer (ESP/RSP)',
          definition: 'A CPU register that always points to the top of the current stack frame.',
        },
        {
          term: 'Frame Pointer (EBP/RBP)',
          definition: 'A fixed CPU register pointing to the base of the current frame, providing a stable anchor for accessing parameters and local variables.',
        },
      ],
      callout: {
        type: 'note',
        title: 'Stack vs Heap Allocation',
        content:
          'Stack allocation is nearly instantaneous: advancing the stack pointer register (`sub rsp, 32`). Deallocation is equally fast (`add rsp, 32`). However, total thread stack size is strictly limited (typically 1MB to 8MB in native threads, or ~10,000 frames in V8).',
      },
    },
    {
      id: 'section-stack-overflow',
      title: 'Stack Overflow and Termination Invariants',
      lead: 'Stack overflow occurs when call frame allocations exceed the reserved memory boundaries of the thread stack.',
      paragraphs: [
        'The OS thread stack is bounded by a designated memory guard page. If a program recursively pushes frames past this boundary, the CPU MMU encounters an unmapped page or write-protected guard page, immediately raising a Page Fault that the OS kernel translates into a SIGSEGV (segmentation violation) or an engine RangeError.',
        'To mathematically guarantee that a recursive algorithm terminates and cannot cause a stack overflow on valid inputs, computer scientists construct a Variant Function (or Metric) $v(x)$:',
        '1. $v(x)$ maps the current state to a non-negative integer $\\mathbb{N}$.',
        '2. For every recursive step from state $x$ to state $x\'$, $v(x\') < v(x)$ (strict monotonic decrease).',
        '3. If $v(x) = 0$, the base case is guaranteed to be reached.',
      ],
      codeBlocks: [
        {
          language: 'typescript',
          caption: 'Demonstrating stack overflow vs guarded termination',
          code: `// Flawed: non-decreasing variant for negative inputs
function buggyCountdown(n: number): void {
  if (n === 0) return;
  buggyCountdown(n - 1); // If n = -1, variant decreases infinitely: -1, -2, -3...
}
// Calling buggyCountdown(-1) -> RangeError: Maximum call stack size exceeded!

// Correct: Proven variant v(n) = Math.max(0, n)
function safeCountdown(n: number): void {
  if (n <= 0) return; // Base case guarantees halting for all n <= 0
  safeCountdown(n - 1); // Strictly decreases v(n) by 1 until v(n) = 0
}`,
        },
      ],
    },
    {
      id: 'section-tail-recursion',
      title: 'Tail Calls and Tail Call Optimization (TCO)',
      lead: 'A recursive call is in tail position if and only if the caller does nothing with the child result except immediately return it.',
      paragraphs: [
        'Compare these two factorial implementations:',
        '1. Non-Tail Recursive: `return n * fact(n - 1)`. The caller CANNOT discard its frame, because after `fact(n - 1)` returns, the caller must still perform multiplication by `n`. All $N$ frames remain pinned in memory.',
        '2. Tail Recursive: `return factTail(n - 1, n * acc)`. The caller does NO work after the child returns. The callee return value IS the caller return value.',
        'Under Tail Call Optimization (TCO), an optimizing compiler or runtime reuses the current stack frame instead of pushing a new one, converting recursion into an $O(1)$ space loop. However, outside of functional languages like Haskell, Scala, or Scheme, production JavaScript/TypeScript and Python runtimes generally DO NOT guarantee TCO. Therefore, deep recursive loops in production should be written iteratively.',
      ],
      tables: [
        {
          id: 'table-tco-comparison',
          caption: 'Non-Tail vs Tail Recursive Factorial Memory Dynamics',
          headers: ['Property', 'Non-Tail: fact(n)', 'Tail Recursive: factTail(n, acc)'],
          rows: [
            ['Expression', 'return n * fact(n - 1)', 'return factTail(n - 1, n * acc)'],
            ['Post-call Operation', 'Multiplication by n', 'None (pure return)'],
            ['Stack Frame Reuse', 'Impossible (frame needed for multiplication)', 'Theoretically possible (TCO)'],
            ['V8 / Node.js Behavior', 'Pushes N stack frames', 'Pushes N stack frames (TCO disabled in V8)'],
            ['Production Safe Limit', 'Up to ~8,000 depth', 'Use while loop for deep depths'],
          ],
        },
      ],
    },
  ],

  technicalNotes: [
    {
      id: 'tn-tco-node',
      number: '2.1',
      title: 'Why V8 and Node.js Disabled TCO',
      content:
        'Although ES2015 specified Proper Tail Calls (PTC), V8 disabled it because it destroys stack traces during debugging (`Error.stack`), makes error post-mortems difficult, and complicates polymorphic function inlining.',
    },
    {
      id: 'tn-trampoline',
      number: '2.2',
      title: 'Trampoline Pattern for Deep Recursion',
      content:
        'In environments without TCO, engineers wrap recursive functions in a Trampoline: instead of calling itself directly, the function returns a thunk (closure). A top-level while loop invokes each thunk in $O(1)$ stack space.',
    },
  ],

  workedExample: {
    id: 'worked-example-frame-trace',
    title: 'Worked Example: Tracing Activation Records for gcd(48, 18)',
    context: 'Tracing Euclidean algorithm stack frames and termination invariant.',
    scenario:
      'We evaluate Euclidean GCD: function gcd(a, b) { if (b === 0) return a; return gcd(b, a % b); } with inputs a=48, b=18.',
    steps: [
      {
        stepNumber: 1,
        title: 'Define Invariant and Variant',
        action: 'Formulate termination metric',
        explanation: 'Variant function $v(a, b) = b$. Since $a \\pmod b < b$, each step strictly reduces the second argument: $b_{k+1} < b_k$. Since $b \\ge 0$, it must reach $b=0$.',
        expectedOutcome: 'Termination is mathematically proven.',
      },
      {
        stepNumber: 2,
        title: 'Push Frame 1: gcd(48, 18)',
        action: 'Allocate Frame 1',
        explanation: 'Frame 1: a=48, b=18. b !== 0. Compute 48 % 18 = 12. Invoke gcd(18, 12).',
        expectedOutcome: 'Frame 1 pauses, awaiting child return.',
      },
      {
        stepNumber: 3,
        title: 'Push Frame 2: gcd(18, 12)',
        action: 'Allocate Frame 2',
        explanation: 'Frame 2: a=18, b=12. b !== 0. Compute 18 % 12 = 6. Invoke gcd(12, 6).',
        expectedOutcome: 'Frame 2 pauses, awaiting child return.',
      },
      {
        stepNumber: 4,
        title: 'Push Frame 3: gcd(12, 6)',
        action: 'Allocate Frame 3',
        explanation: 'Frame 3: a=12, b=6. b !== 0. Compute 12 % 6 = 0. Invoke gcd(6, 0).',
        expectedOutcome: 'Frame 3 pauses, awaiting child return.',
      },
      {
        stepNumber: 5,
        title: 'Push Frame 4: gcd(6, 0) & Unwind',
        action: 'Base case evaluation and frame collapse',
        explanation: 'Frame 4: a=6, b=0. b === 0 hit! Returns 6 immediately. Frame 4 pops. Since return is in tail position, 6 propagates through Frame 3, 2, and 1 unchanged.',
        expectedOutcome: 'Final result 6 returned to caller. All 4 stack frames cleared.',
      },
    ],
    takeaway:
      'The Euclidean algorithm terminates in $O(\\log(\\min(a, b)))$ steps because the variant $b$ decreases by at least half every two steps.',
  },

  misconceptions: [
    {
      id: 'misc-tco-js',
      misconception: 'Writing tail-recursive code in JavaScript automatically guarantees $O(1)$ stack space.',
      reality:
        'Major JavaScript engines (V8 in Chrome/Node.js) do not implement TCO due to debugging and tooling concerns. Tail-recursive functions in Node.js will still overflow the stack at ~10,000 iterations.',
      whyItMatters:
        'Assuming TCO exists in Node leads developers to deploy recursive stream/data parsers that crash unpredictably under production loads.',
    },
    {
      id: 'misc-tail-return',
      misconception: 'Any recursive call appearing on the last line of a function is tail recursive.',
      reality:
        'Tail position requires that NO operations occur after the call. `return 1 + f(n - 1)` is on the last line, but the addition happens after the call returns, making it non-tail.',
      whyItMatters:
        'Engineers mistakenly believe putting code on the final line creates a tail call, leading to false architectural assumptions.',
    },
  ],

  guidedCheck: {
    id: 'gc-cm060-02',
    type: 'multiple-choice',
    title: 'Auditing Tail Position',
    prompt: 'Which of the following recursive functions is in STRICT tail position?',
    options: [
      {
        id: 'opt-1',
        text: 'function sumArr(arr: number[], idx: number, acc: number): number { if (idx >= arr.length) return acc; return sumArr(arr, idx + 1, acc + arr[idx]); }',
        isCorrect: true,
        explanation:
          'Correct. The return statement directly returns the result of sumArr with no subsequent arithmetic or transformation. The accumulator is updated inside the argument list before the call occurs.',
      },
      {
        id: 'opt-2',
        text: 'function sumArr(arr: number[], idx: number): number { if (idx >= arr.length) return 0; return arr[idx] + sumArr(arr, idx + 1); }',
        isCorrect: false,
        explanation: 'The addition `arr[idx] + ...` occurs after sumArr returns, so the frame must stay on the stack.',
      },
      {
        id: 'opt-3',
        text: 'function check(n: number): boolean { if (n === 0) return true; return !check(n - 1); }',
        isCorrect: false,
        explanation: 'The logical NOT `!` operator evaluates after check(n - 1) returns.',
      },
      {
        id: 'opt-4',
        text: 'function maxArr(arr: number[], idx: number): number { if (idx === arr.length - 1) return arr[idx]; return Math.max(arr[idx], maxArr(arr, idx + 1)); }',
        isCorrect: false,
        explanation: 'Math.max executes after maxArr returns.',
      },
    ],
    evidenceNote: 'Candidate differentiates strict tail position where callee return is untouched by the caller from deferred operations.',
  },

  independentPractice: {
    id: 'ip-cm060-02',
    title: 'Independent Practice: Termination Invariant Analysis',
    scenario:
      'Consider the following algorithm for integer division:\nfunction divide(dividend: number, divisor: number): number {\n  if (dividend < divisor) return 0;\n  return 1 + divide(dividend - divisor, divisor);\n}\nAssuming positive integer inputs (dividend > 0, divisor > 0), what is the variant function that proves termination, and what input would cause a stack overflow?',
    prompt: 'Identify the variant function and failure condition.',
    options: [
      {
        id: 'opt-ip-1',
        text: 'Variant function is v(dividend) = dividend, which decreases by divisor on each call. If divisor <= 0 (e.g. divisor = 0), dividend never decreases, causing infinite recursion.',
        isCorrect: true,
        explanation:
          'Correct. For positive divisor, dividend - divisor is strictly smaller than dividend, decreasing monotonically toward the base condition dividend < divisor. If divisor is 0 or negative, dividend - divisor does not decrease or stays equal, preventing termination.',
      },
      {
        id: 'opt-ip-2',
        text: 'Variant function is v(divisor) = divisor. It overflows when dividend is odd.',
        isCorrect: false,
        explanation: 'The divisor does not change across calls; the state variable being reduced is the dividend.',
      },
      {
        id: 'opt-ip-3',
        text: 'Variant is constant, and it always terminates regardless of divisor.',
        isCorrect: false,
        explanation: 'If divisor is 0, divide(5, 0) calls divide(5, 0) indefinitely.',
      },
      {
        id: 'opt-ip-4',
        text: 'Variant is v = dividend * divisor and it overflows for even numbers.',
        isCorrect: false,
        explanation: 'Parity has no effect on this subtraction-based division.',
      },
    ],
    rubric: {
      targetDepth: 'Variant Function Formulation and Boundary Vulnerability',
      observableCriteria: [
        'Identifies dividend as the monotonic decreasing state variable',
        'Validates that step size is positive divisor',
        'Demonstrates failure condition when divisor <= 0 violating the invariant',
      ],
      evidenceMethod: 'variant_function_audit_and_boundary_case',
    },
    evidenceNote: 'Candidate identifies state reduction metric and boundary conditions causing invariant collapse.',
  },

  recap: {
    summaryPoints: [
      'Each function invocation allocates a stack frame storing arguments, return address, and local variables.',
      'Stack overflow is an abrupt crash caused by exceeding the OS/engine stack size limit.',
      'Tail call optimization enables frame reuse, but is not guaranteed in modern JavaScript runtimes.',
      'Every recursive algorithm requires a provable variant function $v(x)$ that strictly decreases toward zero.',
    ],
    deliberatePracticePrompt:
      'Rewrite the divide(dividend, divisor) function using an iterative while loop with an accumulator, and verify that its stack space is $O(1)$.',
    nextSuggestedOutcome: {
      id: 'CM-011-L01',
      title: 'Represent simple problems using sets and relations',
      status: 'Published Lesson',
    },
  },
}
