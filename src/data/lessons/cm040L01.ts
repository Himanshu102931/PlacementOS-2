import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM040_L01: LessonDefinition = {
  metadata: {
    id: 'CM-040-L01',
    moduleId: 'CM-040',
    moduleTitle: 'Processes and scheduling',
    competencyId: 'CS-02',
    competencyTitle: 'Distinguish processes, threads and programs',
    title: 'Programs, Processes, and Threads: Concurrency Foundations',
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-039-L01',
        title: 'Operating system principles and processes',
        status: 'satisfied',
        detail: 'Understanding process isolation and system calls.',
      },
      {
        id: 'CM-039-L02',
        title: 'Hardware Architecture: CPU, Memory Hierarchy, Storage, and the Instruction Cycle',
        status: 'satisfied',
        detail: 'CPU execution, RAM, and the Program Counter.',
      },
    ],
    learningObjectives: [
      'Differentiate a program (passive disk binary), a process (active executing instance with isolated memory), and a thread (lightweight unit of CPU scheduling).',
      'Analyze memory layout boundaries, contrasting process-isolated address spaces with thread-shared heap, code, and global data.',
      'Compare context switching overhead between processes (MMU/page table reload) and threads (register/stack swap).',
      'Identify race conditions and synchronization hazards arising when multiple concurrent threads mutate shared memory without locks.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm040l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-040-L01',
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
        title: 'Operating Systems: Three Easy Pieces (Arpaci-Dusseau, Chapter 4: Processes, Chapter 26: Concurrency and Threads)',
        url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/',
        note: 'Authoritative free textbook on virtualization, CPU scheduling, and concurrency models.',
      },
      {
        title: 'Silberschatz, Galvin, and Gagne: Operating System Concepts (Chapter 3: Processes, Chapter 4: Threads)',
        note: 'Classic university reference on process control blocks and multithreading.',
      },
    ],
  },

  epigraph: {
    quote: 'A program is a recipe written on paper in a kitchen drawer. A process is a cook in the kitchen actively following the recipe with ingredients on the counter. A thread is an additional pair of hands sharing the same counter and stove.',
    citation: 'Operating Systems Pedagogical Analogy',
  },

  why: {
    context:
      'Modern computers have multi-core CPUs capable of executing billions of instructions simultaneously. Yet software developers who do not understand the difference between processes and threads frequently write programs that lock up graphical user interfaces, corrupt database states, or spawn thousands of heavy processes that crash servers with out-of-memory panics.',
    importance:
      'Understanding execution models is required for backend web servers (handling thousands of simultaneous requests), desktop/mobile UI development (keeping buttons responsive while downloading data), and system architecture interviews.',
    successCriteria: [
      'Contrast the memory boundaries of two processes vs two threads in the same process.',
      'Explain what happens when a thread crashes vs when a process crashes.',
      'Describe why shared mutable state between threads requires synchronization locks.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Files on disk vs volatile RAM from CM-019-L03 and CM-039-L02.',
      'Call stacks and stack frames from CM-017-L02.',
    ],
    reassurance:
      'Concurrency sounds intimidating, but the physical reality is straightforward: it is all about who owns the memory and who shares it.',
  },

  sections: [
    {
      id: 'sec-program-vs-process',
      title: 'Program vs Process: From Passive File to Active Entity',
      lead:
        'A program is static bytes on a storage drive; a process is dynamic state in operating system memory.',
      paragraphs: [
        'A **Program** is a passive collection of compiled machine instructions or script text stored on disk (e.g., `/usr/bin/python3` or `C:\\Program Files\\app.exe`). It has no state, consumes zero CPU cycles, and occupies only disk space.',
        'When you launch a program, the operating system kernel performs several initialization steps to create a **Process**:\n1. Allocates a unique Process Identifier (**PID**).\n2. Loads executable code and static data from disk into a newly created **Virtual Address Space** in RAM.\n3. Allocates memory segments: the **Code Segment** (read-only machine instructions), **Data/BSS Segment** (global variables), **Heap** (dynamically allocated memory), and **User Stack** (local variables and call frames).\n4. Initializes file descriptors (`stdin`, `stdout`, `stderr`).\n5. Creates a Process Control Block (**PCB**) in kernel space to track CPU register states and execution priority.',
        'You can run the same program five times simultaneously (e.g. opening five terminal windows). This produces **one program on disk**, but **five distinct processes in memory**, each with its own isolated PID and private address space.',
      ],
      callout: {
        type: 'note',
        title: 'Memory Protection',
        content:
          'Processes are completely isolated by the CPU Memory Management Unit (MMU). Process A cannot read or write the memory of Process B. If Process A attempts to touch Process B\'s memory, the hardware triggers a Segmentation Fault (SIGSEGV) and the OS halts Process A immediately.',
      },
    },
    {
      id: 'sec-process-vs-thread',
      title: 'Threads: The Lightweight Unit of CPU Execution',
      lead:
        'A thread is a single sequential flow of control within a process.',
      paragraphs: [
        'Traditionally, a process had only one thread of execution. Modern operating systems allow a single process to contain multiple **Threads** running concurrently across CPU cores.',
        '**What Threads Share (Process Scope)**:\n- The entire Virtual Address Space (Heap, Global variables, Code segment).\n- Open file descriptors and network sockets.\n- Working directory and OS environment permissions.',
        '**What Each Thread Has Privately (Thread Scope)**:\n- Its own **Thread ID (TID)**.\n- Its own **Program Counter (PC)** tracking where it is executing.\n- Its own private **Call Stack** (local function variables and stack frames).\n- A copy of CPU registers during context switches.',
      ],
      tables: [
        {
          id: 'tbl-process-vs-thread',
          caption: 'Architectural Comparison: Process vs Thread',
          headers: ['Feature', 'Process', 'Thread'],
          rows: [
            ['Definition', 'Independent executing program instance', 'Lightweight execution path inside a process'],
            ['Memory Space', 'Private, isolated virtual address space', 'Shares heap, globals, and code with sibling threads'],
            ['Creation Cost', 'Heavyweight (allocates page tables, PCB, memory)', 'Lightweight (allocates only a small stack and TCB)'],
            ['Communication', 'Inter-Process Communication (IPC: sockets, pipes)', 'Direct shared memory reads and writes (fast)'],
            ['Crash Isolation', 'If one process crashes, others continue running', 'If one thread causes a segfault, the ENTIRE process crashes'],
            ['Context Switch', 'Slow (requires TLB flush and page table switch)', 'Fast (swaps only registers and stack pointer)'],
          ],
        },
      ],
    },
    {
      id: 'sec-concurrency-hazards',
      title: 'The Danger of Shared State: Race Conditions',
      lead:
        'Because threads share the same heap, unsynchronized writes produce non-deterministic data corruption.',
      paragraphs: [
        'Suppose two threads simultaneously execute `counter += 1`. At machine level, `counter += 1` is NOT a single atomic operation; it takes three distinct CPU instruction cycles:\n1. Read `counter` from RAM into a CPU register.\n2. Add `1` to the register.\n3. Write the register value back to `counter` in RAM.',
        'If Thread 1 reads `counter` (value = 10), and the OS preempts it before it can write, Thread 2 runs and reads `counter` (still 10), adds 1, and writes `11`. When Thread 1 resumes, it adds 1 to its old register value (10 + 1 = 11) and writes `11` back! Two increments occurred, but the counter increased by only 1. This is a **Race Condition**.',
        'To prevent race conditions, concurrent programs use synchronization primitives such as **Mutual Exclusion Locks (Mutexes)**, ensuring only one thread can execute a critical section at any given instant.',
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm040-l01',
    title: 'Architecting a Responsive Web Browser: Multi-Process vs Multi-Threaded',
    context:
      'Early web browsers ran all open tabs as threads inside a single process. When a buggy JavaScript loop or flash plugin crashed in Tab 3, the entire browser window closed, losing work in all 15 open tabs.',
    scenario:
      'Contrast the monolithic multi-threaded browser architecture with modern multi-process architectures (like Google Chrome and modern Firefox).',
    steps: [
      {
        stepNumber: 1,
        title: 'Identify the failure mode of the multi-threaded architecture',
        action: 'Analyze crash propagation across threads.',
        explanation:
          'Because all threads share the same address space, an unhandled memory fault in one tab triggers process termination by the operating system, killing all sibling threads instantly.',
        expectedOutcome: 'Zero crash isolation: 1 tab crash = entire browser dies.',
      },
      {
        stepNumber: 2,
        title: 'Evaluate the multi-process architecture model',
        action: 'Map each browser tab to a dedicated operating system process.',
        explanation:
          'The browser main process spawns an independent child process for each tab. Each tab has its own isolated memory space. If Tab 3 encounters an unhandled crash, the OS terminates only Tab 3\'s process.',
        codeOrStructure: `Browser Main Process (UI, bookmarks, network)
  ├── Tab 1 Process (PID: 1042) -> Isolated Memory
  ├── Tab 2 Process (PID: 1043) -> Isolated Memory
  └── Tab 3 Process (PID: 1044) -> Crashes! -> Shows sad tab icon, main browser intact.`,
        expectedOutcome: 'Total crash isolation achieved.',
      },
      {
        stepNumber: 3,
        title: 'Examine the trade-off',
        action: 'Compare memory consumption.',
        explanation:
          'The multi-process model consumes significantly more RAM because each process duplicates runtime engines and base libraries. The engineering team accepts higher RAM usage to achieve stability and security sandbox isolation.',
        expectedOutcome: 'Stability and security gained at the expense of higher memory footprint.',
      },
    ],
    takeaway:
      'Choose multi-processing when crash isolation and security boundaries are paramount. Choose multi-threading when lightweight tasks need high-speed shared data access without memory duplication.',
  },

  misconceptions: [
    {
      id: 'misc-cm040-l01-1',
      misconception: 'Running more threads always makes a program execute faster.',
      reality:
        'If you spawn 100 threads on a 4-core CPU, the CPU spends more time switching between threads (context switching overhead) than doing actual work. Furthermore, if threads lock the same shared resource, they spend all their time waiting in line.',
      whyItMatters:
        'Over-threading degrades performance and can lead to thread starvation and deadlocks.',
    },
    {
      id: 'misc-cm040-l01-2',
      misconception: 'Threads have their own private heaps.',
      reality:
        'Threads share the single heap of their parent process. Only the stack and CPU registers are private to each thread.',
      whyItMatters:
        'Understanding that heap memory is shared explains why pointer references can be accessed across threads, and why synchronization locks are required.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm040-l01',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Memory Sharing Across Execution Units',
    prompt:
      'Two execution units running in an operating system need to share a large 1 GB in-memory lookup table without copying data. If one unit crashes due to a null-pointer dereference, what happens if they are Threads versus if they are Processes?',
    options: [
      {
        id: 'opt-a',
        text: 'If they are Threads: they share the 1 GB heap natively without copying, but if one thread crashes, the entire process (and both threads) dies. If they are Processes: they have isolated memory and one crash leaves the other safe, but sharing 1 GB requires explicit OS shared-memory IPC.',
        isCorrect: true,
        explanation:
          'Correct! Threads share memory natively on the process heap, but lack fault isolation (one crash kills all threads). Processes have total fault isolation, but memory is private by default, requiring IPC techniques to share data.',
      },
      {
        id: 'opt-b',
        text: 'If they are Threads: one crash leaves the other unharmed. If they are Processes: one crash kills both.',
        isCorrect: false,
        explanation:
          'Incorrect. The opposite is true: processes have crash isolation, while threads do not.',
      },
      {
        id: 'opt-c',
        text: 'Both threads and processes provide complete crash isolation and share memory identically.',
        isCorrect: false,
        explanation:
          'Incorrect. Threads share address spaces; processes have separate address spaces enforced by hardware.',
      },
      {
        id: 'opt-d',
        text: 'Threads cannot access memory allocated by other threads.',
        isCorrect: false,
        explanation:
          'Incorrect. All threads in a process share the same global heap.',
      },
    ],
    hint: 'Do threads share the same virtual address space? What happens when a process receives a fatal SIGSEGV signal from the OS kernel?',
    evidenceNote:
      'Verifies the learner distinguishes thread shared memory vs process isolation trade-offs.',
    version: '1.0.0',
    answerKeyRevision: 'cm040-l01-chk-v1',
  },

  independentPractice: {
    id: 'prac-cm040-l01',
    title: 'Independent Practice: Diagnosing a Multi-Threaded Counter Race Condition',
    scenario:
      'A telemetry agent spawns 10 concurrent threads. Each thread loops 10,000 times, executing `global_counter += 1`. No locks or mutexes are used. When all threads complete, the developer expects `global_counter` to equal 100,000. However, upon running the program, `global_counter` evaluates to `68,412`. Upon re-running, it evaluates to `72,105`.',
    prompt:
      'What explains why the final count is less than 100,000 and varies on every run?',
    options: [
      {
        id: 'opt-prac-a',
        text: '`global_counter += 1` is a non-atomic read-modify-write operation. Multiple threads simultaneously read identical values from the shared heap and overwrite each other\'s increments due to non-deterministic thread scheduling.',
        isCorrect: true,
        explanation:
          'Correct! Because the operation is not atomic, thread interleaving causes increments to be lost whenever two threads read the counter before either has written back its increment. Because the OS scheduler is non-deterministic, the exact number of lost updates differs on every run.',
      },
      {
        id: 'opt-prac-b',
        text: 'The operating system terminates threads early if they execute more than 5,000 loop cycles.',
        isCorrect: false,
        explanation:
          'Incorrect. Operating systems do not kill threads based on loop counts.',
      },
      {
        id: 'opt-prac-c',
        text: 'Integer overflow wrapped the 32-bit counter value around to negative numbers.',
        isCorrect: false,
        explanation:
          'Incorrect. 100,000 is vastly smaller than the 32-bit integer maximum of 2,147,483,647.',
      },
      {
        id: 'opt-prac-d',
        text: 'The threads were executing in isolated process address spaces and could not see each other.',
        isCorrect: false,
        explanation:
          'Incorrect. If they were in isolated processes, each would have its own counter, not a shared global.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Identifies the non-atomic nature of read-modify-write operations at the CPU instruction level.',
        'Explains that threads share global memory without synchronization, producing lost updates.',
        'Recognizes non-deterministic OS scheduling as the reason for varying final totals.',
      ],
      evidenceMethod: 'concurrency_race_condition_analysis',
      targetDepth: 'Applied diagnosis of multi-threaded race conditions on shared memory structures',
    },
    evidenceNote:
      'Assesses independent diagnosis of race conditions and synchronization hazards in concurrent programs.',
    version: '1.0.0',
    rubricRevision: 'cm040-l01-prac-v1',
  },

  recap: {
    summaryPoints: [
      'A program is passive code stored on disk; a process is an active executing instance with its own isolated virtual memory space.',
      'A thread is a lightweight unit of CPU execution inside a process. Sibling threads share the heap, globals, and code, but have private stacks and registers.',
      'Process isolation prevents crashes from propagating but makes communication heavy (IPC). Threads communicate effortlessly via shared memory, but a crash in one thread kills the entire process.',
      'Unsynchronized concurrent access to shared mutable data causes race conditions. Use locks (mutexes) to protect critical sections.',
    ],
    deliberatePracticePrompt:
      'Open your system task manager (Activity Monitor on Mac, Task Manager on Windows, or htop on Linux). Look at the Chrome or browser process tree: observe how many separate processes and threads are currently active.',
    nextSuggestedOutcome: {
      id: 'CM-056-L02',
      title: 'Estimate time and space for simple loops',
      status: 'published',
    },
  },
}
