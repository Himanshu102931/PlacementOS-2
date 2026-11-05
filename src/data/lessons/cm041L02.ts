import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM041_L02: LessonDefinition = {
  metadata: {
    id: 'CM-041-L02',
    moduleId: 'CM-041',
    moduleTitle: 'Concurrency and deadlock',
    competencyId: 'CS-03',
    competencyTitle: 'Analyze race conditions and deadlocks in concurrent execution',
    title: 'Locking Mechanisms and Critical Sections in Concurrent Systems',
    family: 'CS-Core',
    level: 'Intermediate',
    estimatedMinutes: 25,
    estimatedMinutesLabel: '20–25 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-041-L01',
        title: 'Concurrency, Race Conditions, and Critical Sections',
        status: 'satisfied',
      },
    ],
    learningObjectives: [
      'Define a critical section and explain how mutual exclusion guarantees safety without corrupting shared state.',
      'Compare mutexes, spinlocks, and semaphores in terms of CPU utilization and wait mechanics.',
      'Evaluate lock granularity trade-offs (coarse-grained vs fine-grained) and avoid holding locks during I/O operations.',
    ],
    status: 'PUBLISHED',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm041l02-v1',
    qaStatus: 'published',
    lastReviewed: '2026-11-04',
    author: 'PlacementOS Curriculum Architecture Team',
    license: 'CC-BY-4.0',
    references: [
      {
        title: 'Operating Systems: Three Easy Pieces (Arpaci-Dusseau) — Concurrency and Locks',
        url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf',
        note: 'Canonical explanation of mutual exclusion hardware primitives and lock implementation.',
      },
      {
        title: 'The Linux Programming Interface (Michael Kerrisk) — POSIX Threads Synchronization',
        note: 'Covers pthread_mutex_t, condition variables, and real-world latency implications.',
      },
    ],
  },

  why: {
    context:
      'In multi-threaded software, when concurrent threads modify shared memory simultaneously, unpredictable race conditions corrupt application state. To protect invariants, developers enclose sensitive instructions within critical sections guarded by synchronization locks.',
    importance:
      'Choosing the wrong locking primitive or lock granularity leads to two extremes: coarse locks serialize execution and destroy multi-core throughput, while fine locks increase complexity and risk deadlocks. Holding locks across network or disk I/O causes system-wide starvation.',
    successCriteria: [
      'Identify the exact boundaries of a critical section.',
      'Select between a sleeping mutex and a CPU-burning spinlock based on expected hold duration.',
      'Explain why I/O calls should never be executed while holding a shared concurrency lock.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Familiarity with threads sharing a single virtual address space (from CM-040-L01).',
      'Understanding of non-atomic Read-Modify-Write cycles and race hazards (from CM-041-L01).',
    ],
    reassurance:
      'Concurrency bugs can seem intimidating because they appear intermittently. By learning how hardware atomic flags enforce mutual exclusion, locking becomes a predictable engineering tool.',
  },

  sections: [
    {
      id: 'sec-critical-sections',
      title: '1. Critical Sections and Mutual Exclusion',
      paragraphs: [
        'A critical section is a sequence of instructions that accesses shared mutable state (such as an in-memory balance, counter, or queue pointer). If multiple threads execute this sequence concurrently without synchronization, the interleaving of machine instructions leads to race conditions.',
        'Mutual exclusion (mutex) is the fundamental property ensuring that at most one execution thread can reside inside the critical section at any given instant. If Thread A has acquired the lock guarding the critical section, Thread B must wait until Thread A releases the lock.',
      ],
      keyTerms: [
        {
          term: 'Critical Section',
          definition:
            'A block of code accessing shared resources that must not be concurrently executed by more than one thread.',
        },
        {
          term: 'Mutual Exclusion (Mutex)',
          definition:
            'A synchronization guarantee that prevents simultaneous access to a shared resource by multiple concurrent threads.',
        },
      ],
      callout: {
        type: 'warning',
        title: 'The Rule of Minimal Critical Sections',
        content:
          'A critical section should enclose ONLY the operations that read or write shared state. Do not compute hashes, parse JSON, or perform file I/O inside the critical section.',
      },
    },
    {
      id: 'sec-lock-mechanics',
      title: '2. Comparing Mutexes, Spinlocks, and Semaphores',
      paragraphs: [
        'Synchronization primitives differ primarily in how waiting threads behave when the requested lock is already held by another thread:',
        '• Mutex (Sleeping Lock): If the lock is held, the calling thread yields the CPU and the OS scheduler places it into a sleeping (blocked) queue. When the lock is released, the OS wakes the thread. This avoids wasting CPU cycles during long waits, but incurs a context switch overhead (typically 1–5 microseconds).',
        '• Spinlock (Busy-Wait Lock): The waiting thread executes a tight loop repeatedly checking an atomic flag (`while (test_and_set(&lock))`). Spinlocks have zero context switch overhead and wake instantaneously, making them ideal for ultra-short waits in kernel interrupt handlers, but they consume 100% of a CPU core while spinning.',
        '• Counting Semaphore: Unlike a binary mutex which has only 0 or 1 owner, a counting semaphore maintains an integer counter representing available resource units. `wait()` (P) decrements the counter or blocks if 0; `post()` (V) increments the counter and unblocks a waiter.',
      ],
      codeBlocks: [
        {
          language: 'python',
          caption: 'Standard Mutex Lock Pattern in Python',
          code: `import threading

class BankAccount:
    def __init__(self, initial_balance: int):
        self._balance = initial_balance
        self._lock = threading.Lock()

    def deposit(self, amount: int) -> None:
        # Pre-lock validation: No need to hold lock here
        if amount <= 0:
            raise ValueError("Deposit must be positive")

        # Critical Section guarded by Mutex
        with self._lock:  # Acquires lock; releases on exit
            current = self._balance
            # Simulated context switch point
            self._balance = current + amount

    def get_balance(self) -> int:
        with self._lock:
            return self._balance`,
        },
      ],
    },
    {
      id: 'sec-granularity',
      title: '3. Lock Granularity and the I/O Anti-Pattern',
      paragraphs: [
        'Lock granularity refers to the scope of data protected by a single lock. Coarse-grained locking uses one lock to guard an entire subsystem (e.g., Python\'s Global Interpreter Lock or a single lock for an entire database). It is easy to write and deadlock-free, but limits concurrency because independent operations block each other.',
        'Fine-grained locking assigns distinct locks to individual data items (e.g., one lock per bank account or hash table bucket). It enables high parallelism across independent keys, but increases memory overhead and introduces deadlock risks if an operation requires multiple locks.',
        'The most severe concurrency performance hazard is holding a lock while waiting for slow external I/O (e.g. disk writes or HTTP calls). Because I/O operations take milliseconds, any lock held during I/O causes all other threads to stall.',
      ],
      callout: {
        type: 'analogy',
        title: 'The Fitting Room Analogy',
        content:
          'Locking a single dressing room cubicle (fine-grained) allows ten shoppers to try on clothes simultaneously. Locking the entrance door of the entire department store (coarse-grained) ensures privacy, but forces all other shoppers outside onto the pavement.',
      },
    },
  ],

  technicalNotes: [
    {
      id: 'tn-lock-contention',
      number: '1.1',
      title: 'Measuring Lock Contention and Overhead',
      content:
        'When thread contention is low, acquiring an uncontended user-space mutex (such as Linux futex) is a fast atomic compare-and-swap instruction (~10–20 ns). Only when contention occurs does the thread execute a kernel transition to put itself to sleep.',
    },
  ],

  diagram: {
    id: 'diag-mutex-lifecycle',
    title: 'Mutex Acquisition, Critical Section, and Wakeup Cycle',
    caption: 'Thread B transitions to SLEEPING state until Thread A executes unlock().',
    type: 'ascii-flow',
    asciiArt: `
Thread A                     Shared Mutex              Thread B
  │                               │                       │
  ├─── 1. lock.acquire() ───────► │ (unlocked -> locked)  │
  │    (Acquired successfully)    │                       │
  │                               │                       │
  │ [In Critical Section]         │ ◄── 2. lock.acquire() ┤
  │   modifies balance...         │     (Already locked!) │
  │                               │     Thread B BLOCKS   ├──► OS puts Thread B
  │                               │                       │     to sleep (0% CPU)
  ├─── 3. lock.release() ───────► │ (locked -> unlocked)  │
  │    (Exits Critical Section)   │                       │
  │                               ├─── 4. OS Wakes Thread ┼──► Thread B resumes
  ▼                               ▼                       ▼    enters Critical Section
`,
  },

  workedExample: {
    id: 'we-refactor-io-lock',
    title: 'Refactoring Critical Section to Eliminate I/O Under Lock',
    context:
      'An auditing payment service logs transactions to disk and updates account balance in memory.',
    scenario:
      'A junior developer placed the slow disk-write operation inside the mutex lock, dropping throughput from 50,000 ops/sec to 120 ops/sec.',
    steps: [
      {
        stepNumber: 1,
        title: 'Diagnose the Bottleneck',
        action: 'Review code holding lock during disk logging.',
        codeOrStructure: `with self.lock:\n    self.balance -= amount\n    log_file.write(f"Debited {amount}\\n")  # SLOW I/O: 8ms`,
        explanation:
          'While writing 8ms to disk, every other thread attempting to check balance or deposit money is completely blocked.',
        expectedOutcome: 'Identify that file logging does not mutate the shared balance variable.',
      },
      {
        stepNumber: 2,
        title: 'Decouple State Mutation from Persistence',
        action: 'Perform memory mutation under lock, then log outside the lock or queue to a worker.',
        codeOrStructure: `with self.lock:\n    self.balance -= amount\n    snapshot_balance = self.balance\n# Lock released here!\nlog_file.write(f"Debited {amount}, new balance: {snapshot_balance}\\n")`,
        explanation:
          'The critical section now lasts less than 50 nanoseconds, releasing the mutex immediately for concurrent threads.',
        expectedOutcome: 'System throughput restored to tens of thousands of operations per second.',
      },
    ],
    takeaway:
      'Never perform blocking system calls, file access, or network requests while holding a mutex.',
  },

  misconceptions: [
    {
      id: 'misc-lock-variables',
      misconception: 'Locks automatically protect variables from being accessed by unlocked code.',
      reality:
        'Locks are cooperative advisory mechanisms. If Thread 1 acquires the lock before writing `x`, but Thread 2 directly reads or writes `x` without acquiring the lock, corruption will still occur.',
      whyItMatters:
        'Every code path accessing shared mutable state must consistently acquire the identical guarding mutex.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm041-l02',
    type: 'multiple-choice',
    title: 'Guided Check: Choosing Between a Spinlock and a Mutex',
    prompt:
      'You are developing a device driver interrupt handler where the waiting period is guaranteed to be under 200 nanoseconds, and the code runs in an execution context that is not allowed to sleep or context-switch. Which synchronization primitive is appropriate?',
    options: [
      {
        id: 'opt-a',
        text: 'A mutex, because sleeping is always more energy efficient than spinning.',
        isCorrect: false,
        explanation:
          'A mutex requires the operating system scheduler to put the thread to sleep, which cannot be done inside an interrupt handler that forbids sleeping.',
      },
      {
        id: 'opt-b',
        text: 'A spinlock, because the wait is extremely brief and interrupt contexts cannot sleep.',
        isCorrect: true,
        explanation:
          'Correct! For sub-microsecond waits where context switching overhead exceeds the wait duration, and in contexts that cannot sleep, spinlocks are the standard choice.',
      },
      {
        id: 'opt-c',
        text: 'A counting semaphore initialized to 10.',
        isCorrect: false,
        explanation:
          'A counting semaphore initialized to 10 allows up to 10 concurrent threads, violating mutual exclusion.',
      },
    ],
    evidenceNote: 'Candidate differentiates sleep-based vs busy-wait synchronization mechanics.',
  },

  independentPractice: {
    id: 'prac-cm041-l02',
    title: 'Critical Section Boundary Audit',
    scenario:
      'Analyze the following concurrent order processing function and identify which lines should be inside the critical section vs outside:',
    prompt:
      'Given: Line 1 (validate order JSON), Line 2 (calculate discount in local variable), Line 3 (decrement shared inventory count), Line 4 (send email receipt over SMTP). Which line(s) MUST be inside the mutex lock?',
    options: [
      {
        id: 'opt-1',
        text: 'Only Line 3 (decrement shared inventory count).',
        isCorrect: true,
        explanation:
          'Correct! Line 1 and Line 2 use only thread-local data, and Line 4 is slow network I/O. Only Line 3 accesses shared mutable state.',
      },
      {
        id: 'opt-2',
        text: 'All lines (1, 2, 3, and 4) to ensure the entire transaction is completely isolated.',
        isCorrect: false,
        explanation:
          'Holding the lock during Line 4 (SMTP email) will serialize the entire application and collapse throughput.',
      },
      {
        id: 'opt-3',
        text: 'Lines 2, 3, and 4.',
        isCorrect: false,
        explanation: 'Local discount calculation and email sending do not require shared locks.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Confines critical section strictly to shared mutable state access.',
        'Excludes local computations and blocking network operations.',
      ],
      evidenceMethod: 'Multiple-choice evaluation with precise architectural justification.',
      targetDepth: 'Intermediate systems programming and concurrency control.',
    },
    evidenceNote: 'Verifies understanding of minimal critical sections.',
  },

  recap: {
    summaryPoints: [
      'A critical section guards shared mutable memory to maintain correctness under concurrent execution.',
      'Mutexes put waiting threads to sleep (saving CPU at the cost of context switch overhead).',
      'Spinlocks busy-wait in a loop, ideal for sub-microsecond kernel waits that cannot sleep.',
      'Never hold a synchronization lock across disk or network I/O operations.',
    ],
    deliberatePracticePrompt:
      'Audit your codebase for any function that holds a lock while awaiting network responses or database queries, and refactor it into snapshot-then-execute pattern.',
    nextSuggestedOutcome: {
      id: 'CM-041-L03',
      title: 'Diagnose deadlock using a wait-for graph',
      status: 'Planned Lesson',
    },
  },
}
