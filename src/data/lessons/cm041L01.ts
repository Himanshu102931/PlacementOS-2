import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM041_L01: LessonDefinition = {
  metadata: {
    id: 'CM-041-L01',
    moduleId: 'CM-041',
    moduleTitle: 'Concurrency and deadlock',
    competencyId: 'CS-03',
    competencyTitle: 'Illustrate race conditions with interleaved steps',
    title: 'Concurrency and Race Conditions: Interleaved Execution and Critical Sections',
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-040-L01',
        title: 'Programs, Processes, and Threads: Concurrency Foundations',
        status: 'satisfied',
        detail: 'Shared memory between threads in a process.',
      },
    ],
    learningObjectives: [
      'Deconstruct high-level statements (e.g. `counter += 1`) into non-atomic machine-level steps: Load, Modify, and Store.',
      'Construct interleaved execution timelines showing how arbitrary thread preemption produces lost updates.',
      'Define a Race Condition and identify Critical Sections in shared-memory concurrent code.',
      'Explain the fundamental requirement of Mutual Exclusion to guarantee data consistency.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm041l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-041-L01',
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
        title: 'Operating Systems: Three Easy Pieces (Arpaci-Dusseau) - Concurrency: An Introduction',
        url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf',
        note: 'Canonical explanation of non-atomic instructions, race conditions, and critical sections.',
      },
    ],
  },

  epigraph: {
    quote: 'In concurrent systems, order is an illusion. Two operations that appear simultaneous will be interleaved by hardware in ways you never anticipated.',
    citation: 'Concurrent Programming Foundations',
  },

  why: {
    context:
      'Modern computers execute multiple threads simultaneously across multiple CPU cores. In a web server, thousands of threads access shared database connection counters, user account balances, or shopping cart totals. When two threads modify the same shared variable without synchronization, their operations can interleave, corrupting data silently without throwing an error.',
    importance:
      'Race conditions are among the most difficult bugs in software engineering: they are non-deterministic, passing 10,000 automated tests in development, only to corrupt account balances in production under heavy user concurrency.',
    successCriteria: [
      'Break a simple increment down into three machine instructions: Read, Modify, Write.',
      'Trace an interleaved timeline demonstrating how two increments result in a final count of 1 instead of 2.',
      'Identify critical sections in shared-state concurrent code.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Threads share the same virtual address space and heap memory (from CM-040-L01).',
      'The CPU executes machine instructions sequentially.',
    ],
    reassurance:
      'Understanding race conditions does not require low-level assembly mastery; it simply requires realizing that a single line of high-level code compiles into multiple machine steps.',
  },

  sections: [
    {
      id: 'sec-non-atomic-increment',
      title: 'The Illusion of Atomicity: Read, Modify, Write',
      lead:
        'A statement like `balance = balance + 10` looks like one action. To the CPU, it is three separate operations.',
      paragraphs: [
        'An operation is atomic if it completes in a single indivisible step that cannot be interrupted midway.',
        'High-level language expressions are NOT atomic. When a thread executes `counter += 1`, the CPU executes three separate machine instructions:',
        '1. LOAD: Read the current value of `counter` from main memory (RAM) into a CPU register: `R1 = counter`.',
        '2. MODIFY: Increment the value inside the CPU register: `R1 = R1 + 1`.',
        '3. STORE: Write the updated register value back to main memory: `counter = R1`.',
      ],
      tables: [
        {
          id: 'table-read-modify-write',
          caption: 'The Three Micro-Steps of an Increment Operation',
          headers: ['Step Name', 'CPU Action', 'Register State (R1)', 'Main Memory (counter)'],
          rows: [
            ['1. LOAD', 'Read memory into register', 'R1 = 50', 'counter = 50'],
            ['2. MODIFY', 'Increment register in ALU', 'R1 = 51', 'counter = 50 (still unchanged!)'],
            ['3. STORE', 'Write register back to memory', 'R1 = 51', 'counter = 51 (now updated)'],
          ],
        },
      ],
      keyTerms: [
        {
          term: 'Atomic Operation',
          definition: 'An operation that executes completely as an indivisible unit without possibility of interruption or interleaving.',
        },
        {
          term: 'Race Condition',
          definition: 'A flaw in concurrent software where the outcome depends unpredictably on the relative execution timing or interleaving of multiple threads.',
        },
        {
          term: 'Critical Section',
          definition: 'A block of code accessing shared resources (such as memory or files) that must not be concurrently accessed by more than one thread.',
        },
      ],
    },
    {
      id: 'sec-interleaved-lost-update',
      title: 'Tracing the Lost Update: Interleaved Execution',
      lead:
        'When the OS scheduler switches threads between the Load and Store steps, updates are silently erased.',
      paragraphs: [
        'Suppose `counter = 0`. Thread 1 and Thread 2 both want to increment `counter` by 1. The expected final result is `2`.',
        'Step 1: Thread 1 runs LOAD: `R1_A = counter` (`R1_A = 0`).',
        'Step 2: Thread 1 runs MODIFY: `R1_A = 1`.',
        'Suddenly, a timer interrupt fires! The OS context-switches to Thread 2 BEFORE Thread 1 can run STORE.',
        'Step 3: Thread 2 runs LOAD: `R1_B = counter`. Since Thread 1 never stored its result, main memory still holds `0`! So `R1_B = 0`.',
        'Step 4: Thread 2 runs MODIFY: `R1_B = 1`.',
        'Step 5: Thread 2 runs STORE: `counter = R1_B` (`counter = 1`).',
        'Step 6: Context switch back to Thread 1. Thread 1 resumes where it left off, executing its STORE step: `counter = R1_A` (`counter = 1`).',
        'Outcome: Both threads ran. Two increments occurred. But `counter` is 1! Thread 2 update was completely overwritten and lost.',
      ],
    },
  ],

  technicalNotes: [
    {
        id: 'tn-heisenbugs',
        number: '1.1',
      title: 'Non-Deterministic "Heisenbugs"',
      content:
        'Race conditions are called "Heisenbugs" because adding print statements or running in a debugger changes thread timing, making the bug disappear during investigation. Reliable testing requires stress test harnesses and concurrency sanitizers (TSan).',    },
  ],

  diagram: {
    id: 'diag-lost-update-timeline',
    title: 'Interleaved Execution Timeline Causing Lost Update',
    caption: 'Thread 1 gets preempted before storing; Thread 2 reads stale memory; final value is 1 instead of 2.',
    type: 'ascii-flow',
    asciiArt: `
  Time | Thread 1 (T1)       | Thread 2 (T2)       | Main Memory (counter)
  -----+---------------------+---------------------+----------------------
   t0  |                     |                     | counter = 0
   t1  | LOAD: R1 = 0        | (Idle)              | counter = 0
   t2  | MODIFY: R1 = 1      | (Idle)              | counter = 0
  ===== CONTEXT SWITCH ===================================================
   t3  | (Suspended)         | LOAD: R2 = 0        | counter = 0 (STALE!)
   t4  | (Suspended)         | MODIFY: R2 = 1      | counter = 0
   t5  | (Suspended)         | STORE: counter = 1  | counter = 1
  ===== CONTEXT SWITCH ===================================================
   t6  | STORE: counter = 1  | (Finished)          | counter = 1 (LOST!)
`,
  },

  workedExample: {
    id: 'wex-cm041-l01',
    title: 'Worked Example: Bank Account Double Withdrawal Race Condition',
    context: 'Financial transaction ledger concurrency.',
    scenario:
      'A joint bank account has balance = $100. Two ATM machines (Thread A and Thread B) simultaneously attempt to withdraw $80: `if balance >= 80: balance -= 80`. Trace an interleaving where both withdrawals succeed, overdrafting the account to an illegal state.',
    steps: [
      {
        stepNumber: 1,
        title: 'Thread A evaluates balance condition',
        action: 'Thread A checks if balance >= 80 with balance = 100.',
        explanation: '100 >= 80 is True. Thread A prepares to subtract 80.',
        codeOrStructure: 'Thread A: if 100 >= 80 -> True',
        expectedOutcome: 'Thread A enters critical section.',
      },
      {
        stepNumber: 2,
        title: 'Context switch before deduction occurs',
        action: 'Timer interrupt pauses Thread A before balance -= 80 executes.',
        explanation: 'Thread B runs on CPU. Main memory balance is still $100.',
        codeOrStructure: 'Context switch: Thread A paused; Thread B scheduled',
        expectedOutcome: 'Thread B checks balance = 100.',
      },
      {
        stepNumber: 3,
        title: 'Thread B evaluates condition and deducts funds',
        action: 'Thread B checks 100 >= 80 (True), deducts $80, and stores balance = $20.',
        explanation: 'Thread B successfully dispenses $80 cash. Balance in memory is now $20.',
        codeOrStructure: 'Thread B: balance = 100 - 80 = 20; dispenses $80 cash',
        expectedOutcome: 'Balance in memory becomes $20.',
      },
      {
        stepNumber: 4,
        title: 'Thread A resumes and executes its deduction',
        action: 'Thread A was already past the check, so it proceeds to deduct $80 from current balance $20.',
        explanation: 'Thread A runs balance -= 80 => 20 - 80 = -$60! Thread A dispenses another $80 cash.',
        codeOrStructure: 'Thread A: balance = 20 - 80 = -60; dispenses $80 cash',
        expectedOutcome: 'Total cash dispensed = $160; account balance = -$60.',
      },
    ],
    takeaway:
      'Checking a condition and acting on it (Check-Then-Act) is a critical section that must be protected with mutual exclusion (such as locks/mutexes) to prevent race conditions.',
  },

  misconceptions: [
    {
      id: 'misc-cm041-l01-1',
      misconception: 'If code is only a single line (like `counter += 1`), it is atomic and thread-safe.',
      reality:
        'High-level single lines compile to multiple CPU instructions (Load, Modify, Store). Any line involving shared state can be preempted between instructions.',
      whyItMatters:
        'Assuming syntactic brevity implies atomicity is the number one cause of race conditions.',
    },
    {
      id: 'misc-cm041-l01-2',
      misconception: 'Running tests on a fast multi-core computer guarantees race conditions will be detected.',
      reality:
        'Race conditions depend on microscopic timing coincidences (nanosecond scale). Code with critical race conditions often passes billions of test passes before failing under production load.',
      whyItMatters:
        'Concurrency bugs cannot be proven absent by standard unit tests; they require mathematical proof or synchronization primitives.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm041-l01',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Three Steps of Non-Atomic Operation',
    prompt:
      'Which sequence accurately represents the machine-level steps executed by the CPU when evaluating `count += 1` on a shared memory variable?',
    options: [
      {
        id: 'opt-1',
        text: '1. Load variable from memory into CPU register; 2. Add 1 to register in ALU; 3. Store register value back to memory.',
        isCorrect: true,
        explanation: 'This is the classic Read-Modify-Write sequence. Preemption between steps 1 and 3 produces race conditions.',
      },
      {
        id: 'opt-2',
        text: 'The CPU modifies memory directly in a single indivisible clock cycle.',
        isCorrect: false,
        explanation: 'CPUs cannot perform arithmetic directly inside main memory; data must be loaded into registers first.',
      },
      {
        id: 'opt-3',
        text: '1. Lock memory bus; 2. Flush cache; 3. Execute increment.',
        isCorrect: false,
        explanation: 'Standard increments do not lock the memory bus unless explicit atomic hardware instructions (e.g. LOCK XADD) are used.',
      },
      {
        id: 'opt-4',
        text: 'The operating system automatically queues threads to prevent simultaneous access.',
        isCorrect: false,
        explanation: 'The OS does not automatically synchronize user variables unless developers explicitly use mutexes or locks.',
      },
    ],
    hint: 'Think about how the CPU ALU operates on data stored in main RAM.',
    evidenceNote: 'Demonstrates understanding of the Read-Modify-Write cycle and lack of default atomicity.',
  },

  independentPractice: {
    id: 'prac-cm041-l01',
    title: 'Independent Practice: Diagnosing Interleaved Reservation Race Condition',
    scenario:
      'A concert ticketing API has a shared database counter `available_seats = 1`. Two users simultaneously submit reservation requests:\n```python\nif available_seats > 0:\n    # Point X: Context switch occurs here!\n    available_seats -= 1\n    confirm_ticket()\n```\nWhat occurs when both threads interleave at Point X?',
    prompt:
      'What is the consequence of both threads evaluating the condition before either decrements the counter?',
    options: [
      {
        id: 'opt-p1',
        text: 'Both threads see available_seats > 0 as True, both decrement the seat, and two tickets are confirmed for a single seat (overbooking/lost update).',
        isCorrect: true,
        explanation: 'Both threads pass the check before either updates state, causing available_seats to become -1 and overbooking the venue.',
      },
      {
        id: 'opt-p2',
        text: 'The second thread detects that Point X was reached and automatically aborts.',
        isCorrect: false,
        explanation: 'Threads have no awareness of each other execution points without explicit locks.',
      },
      {
        id: 'opt-p3',
        text: 'Python raises a ConcurrencyError and halts the process.',
        isCorrect: false,
        explanation: 'Python does not raise errors on race conditions; it silently produces corrupted state.',
      },
      {
        id: 'opt-p4',
        text: 'One thread is killed by the OS kernel.',
        isCorrect: false,
        explanation: 'The kernel treats both threads as normal valid execution paths.',
      },
    ],
    rubric: {
      targetDepth: 'Check-Then-Act Race Condition Analysis',
      observableCriteria: [
        'Identifies Check-Then-Act vulnerability in ticket reservation logic',
        'Traces interleaving where both threads evaluate condition against available_seats = 1',
        'Recognizes both threads enter critical section and decrement counter',
        'Concludes venue is overbooked (final count -1, two tickets issued)',
      ],
      evidenceMethod: 'check_then_act_race_condition_trace',
    },
    evidenceNote: 'Candidate identifies race condition consequence and explains how un-synchronized critical sections produce overbooking.',
  },

  recap: {
    summaryPoints: [
      'High-level operations like `x += 1` are not atomic; they compile to Load, Modify, and Store instructions.',
      'A race condition occurs when concurrent thread interleaving causes outcomes to depend on arbitrary timing.',
      'Critical sections require Mutual Exclusion (locks, mutexes) to ensure only one thread executes them at a time.',
    ],
    deliberatePracticePrompt:
      'Draw the timeline for two threads incrementing counter = 10, showing how an unlucky context switch produces counter = 11 instead of 12.',
    nextSuggestedOutcome: {
      id: 'CM-057-L03',
      title: 'Explain complexity and collision-related assumptions',
      status: 'Published Lesson',
    },
  },
}
