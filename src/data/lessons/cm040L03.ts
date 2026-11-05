import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM040_L03: LessonDefinition = {
  metadata: {
    id: 'CM-040-L03',
    moduleId: 'CM-040',
    moduleTitle: 'Processes and scheduling',
    competencyId: 'CS-02',
    competencyTitle: 'Explain context switching and scheduling trade-offs',
    title: 'Context Switching Overhead, Time Slicing, and Scheduler Trade-offs',
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-040-L02',
        title: 'CPU Scheduling: Tracing Execution Timelines, Gantt Charts, and Waiting Times',
        status: 'satisfied',
        detail: 'CPU scheduling timelines and Gantt charts.',
      },
    ],
    learningObjectives: [
      'Describe the exact hardware and OS kernel operations executed during a context switch.',
      'Explain why context switching represents pure non-productive computational overhead.',
      'Analyze Round Robin (RR) preemptive scheduling and the time quantum trade-off.',
      'Identify the effects of time quantum sizing on CPU throughput, cache performance, and interactive responsiveness.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm040l03-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-040-L03',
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
        title: 'Operating System Concepts (Silberschatz, Galvin, Gagne) - Chapter 3 & 5: Context Switch & Round Robin',
        url: 'https://os-book.com/',
        note: 'Authoritative description of Process Control Block register saving and time quantum selection.',
      },
    ],
  },

  epigraph: {
    quote: 'The illusion of multitasking is maintained by switching between tasks thousands of times a second. But the act of switching is not free: every switch consumes real CPU cycles.',
    citation: 'Computer Systems: A Programmer\'s Perspective',
  },

  why: {
    context:
      'When your computer runs hundreds of apps simultaneously on a few CPU cores, it creates the illusion of concurrency through rapid time-sharing. The CPU executes App A for a few milliseconds, pauses it, executes App B, pauses it, and cycles back. This switching mechanism is called a context switch. Understanding its costs and trade-offs is essential for high-performance server tuning and operating systems engineering.',
    importance:
      'Improperly configured thread pools or scheduling quanta cause excessive context switching (thrashing), reducing useful CPU throughput from 95% down to less than 20%.',
    successCriteria: [
      'Enumerate the state preserved in a Process Control Block (PCB) during a switch.',
      'Explain the relationship between time quantum size $q$ and context switch frequency.',
      'Identify why small time quanta degrade CPU cache hit rates and throughput.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'CPU registers (Program Counter, Stack Pointer, General Purpose Registers).',
      'The Process Control Block (PCB) from CM-040-L01.',
    ],
    reassurance:
      'Context switching is conceptually simple: it is the computer equivalent of saving a game state to memory, loading a different game state, and resuming play.',
  },

  sections: [
    {
      id: 'sec-context-switch-steps',
      title: 'What Happens During a Context Switch?',
      lead:
        'A context switch is the sequence of kernel operations required to stop one process and safely start another.',
      paragraphs: [
        'When a timer interrupt fires or a process requests I/O, the kernel takes control of the CPU.',
        'Step 1: Save State. The kernel saves the current state of Process A into its Process Control Block (PCB): CPU register values, Program Counter (PC), Stack Pointer (SP), and floating-point registers.',
        'Step 2: Update Queues. Process A is moved from Running to Ready (or Blocked).',
        'Step 3: Scheduler Selection. The kernel scheduler picks the next process (Process B).',
        'Step 4: Memory Mapping & State Restore. The kernel switches memory management registers (page table base pointer / CR3 in x86), which flushes or invalidates parts of the Translation Lookaside Buffer (TLB). Then it restores Process B registers from its PCB.',
        'Step 5: Resume Execution. The CPU Program Counter is set to Process B next instruction, and execution resumes.',
      ],
      keyTerms: [
        {
          term: 'Context Switch',
          definition: 'The procedure of saving the execution state of an active process and loading the saved state of another process so execution can resume later.',
        },
        {
          term: 'TLB (Translation Lookaside Buffer)',
          definition: 'A high-speed hardware CPU cache storing recent virtual-to-physical address translations; often invalidated during process context switches.',
        },
      ],
      callout: {
        type: 'warning',
        title: 'Context Switch is Pure Overhead',
        content:
          'During a context switch, the CPU is running kernel management code. Zero user application work is completed. Minimizing unnecessary context switches directly improves application speed.',
      },
    },
    {
      id: 'sec-round-robin-quantum',
      title: 'Round Robin Scheduling and the Time Quantum Dilemma',
      lead:
        'Round Robin (RR) allocates a fixed time slice (time quantum $q$) to each process in circular order.',
      paragraphs: [
        'If a process burst is longer than $q$, it runs for $q$ time units, gets preempted by a timer interrupt, and is placed at the back of the Ready Queue.',
        'If $q$ is extremely large ($q \\to \\infty$), Round Robin degrades into First-Come, First-Served (FCFS), leading to poor responsiveness and the convoy effect.',
        'If $q$ is extremely small (e.g. 1 microsecond), context switch overhead ($s \\approx 10$ microseconds) dominates total time, wasting the vast majority of CPU cycles on overhead rather than productive computation.',
        'Rule of Thumb: In modern operating systems, the time quantum is chosen so that 80% of CPU bursts are shorter than $q$, typically between 10 ms and 100 ms, with context switch overhead taking less than 1% of total time.',
      ],
    },
  ],

  technicalNotes: [
    {
        id: 'tn-threads-vs-processes-cs',
        number: '1.1',
      title: 'Thread vs Process Context Switch Costs',
      content:
        'Switching between threads in the SAME process is significantly faster than switching between different processes because threads share the same virtual memory space (page tables). No TLB flush is required for same-process thread switches.',    },
  ],

  diagram: {
    id: 'diag-quantum-tradeoff',
    title: 'Time Quantum Sizing and Context Switch Overhead',
    caption: 'Small quantum causes context switch overhead (CS) to consume most of the CPU timeline.',
    type: 'ascii-flow',
    asciiArt: `
  Case 1: Quantum q = 10 ms (Overhead < 1%)
  +--------------------------------+----+--------------------------------+
  | Process A (10 ms)              | CS | Process B (10 ms)              |
  +--------------------------------+----+--------------------------------+

  Case 2: Quantum q = 1 ms (Overhead dominates!)
  +----+----+----+----+----+----+----+----+----+----+
  | P1 | CS | P2 | CS | P1 | CS | P2 | CS | P1 | CS |
  +----+----+----+----+----+----+----+----+----+----+
`,
  },

  workedExample: {
    id: 'wex-cm040-l03',
    title: 'Worked Example: Calculating CPU Overhead Percentage',
    context: 'Systems engineering and OS performance tuning.',
    scenario:
      'A server operates with a Round Robin time quantum of q = 4 ms. Each context switch incurs a fixed hardware and kernel overhead of s = 0.5 ms (500 microseconds). Calculate the percentage of CPU time consumed by non-productive context switching.',
    steps: [
      {
        stepNumber: 1,
        title: 'Determine total cycle duration',
        action: 'Calculate combined time for one execution slice plus one context switch.',
        explanation: 'Each slice executes user code for q = 4 ms, followed by s = 0.5 ms of context switch overhead. Total cycle = 4.0 + 0.5 = 4.5 ms.',
        codeOrStructure: 'total_cycle = q + s = 4.0 + 0.5 = 4.5 ms',
        expectedOutcome: 'Total cycle duration is 4.5 ms.',
      },
      {
        stepNumber: 2,
        title: 'Calculate overhead fraction',
        action: 'Divide context switch overhead s by total cycle time.',
        explanation: 'Overhead percentage = (s / total_cycle) * 100% = (0.5 / 4.5) * 100% ≈ 11.11%.',
        codeOrStructure: 'overhead_pct = (0.5 / 4.5) * 100 = 11.11%',
        expectedOutcome: 'Overhead percentage is 11.11%.',
      },
      {
        stepNumber: 3,
        title: 'Evaluate against engineering target',
        action: 'Compare against the recommended < 1% overhead target.',
        explanation: '11.11% is unacceptably high (over 10x the recommended 1% threshold). To fix this, increase time quantum q to 50 ms (0.5 / 50.5 ≈ 0.99%).',
        codeOrStructure: 'recommendation = "Increase quantum q from 4 ms to >= 50 ms"',
        expectedOutcome: 'Engineering remediation identified.',
      },
    ],
    takeaway:
      'If the time quantum is too close to the context switch duration, the CPU spends an intolerable fraction of time switching rather than computing.',
  },

  misconceptions: [
    {
      id: 'misc-cm040-l03-1',
      misconception: 'Making the time quantum as small as possible produces the smoothest user experience without downside.',
      reality:
        'While a tiny quantum improves perceived responsiveness for UI threads, it severely penalizes overall CPU throughput and destroys CPU cache locality.',
      whyItMatters:
        'Setting thread quanta too low causes systems to grind to a halt under load.',
    },
    {
      id: 'misc-cm040-l03-2',
      misconception: 'Context switching only involves copying CPU registers.',
      reality:
        'The hidden indirect cost of a process context switch is cache pollution: the L1/L2 CPU caches and TLB now contain data from the old process, causing costly cache misses for the incoming process.',
      whyItMatters:
        'Indirect cache effects often exceed direct register-saving overhead.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm040-l03',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Consequence of Extremely Large Quantum',
    prompt:
      'What happens to a Round Robin scheduling algorithm if the time quantum `q` is set to an extremely large value (e.g. larger than the longest process burst)?',
    options: [
      {
        id: 'opt-1',
        text: 'It degrades into First-Come, First-Served (FCFS) scheduling.',
        isCorrect: true,
        explanation: 'If q is larger than any burst, no process is ever preempted by the timer interrupt. Each process runs to completion in arrival order, which is the definition of FCFS.',
      },
      {
        id: 'opt-2',
        text: 'The CPU locks into an infinite loop.',
        isCorrect: false,
        explanation: 'Processes continue to execute and terminate normally.',
      },
      {
        id: 'opt-3',
        text: 'Context switch overhead increases to 100%.',
        isCorrect: false,
        explanation: 'Context switch overhead actually decreases toward zero because fewer switches occur.',
      },
      {
        id: 'opt-4',
        text: 'It guarantees the minimum possible average waiting time.',
        isCorrect: false,
        explanation: 'FCFS does not minimize waiting time; Shortest Job First (SJF) does.',
      },
    ],
    hint: 'If no process is ever interrupted before it finishes, what order do they run in?',
    evidenceNote: 'Demonstrates understanding of the asymptotic boundary of Round Robin scheduling.',
  },

  independentPractice: {
    id: 'prac-cm040-l03',
    title: 'Independent Practice: Thread Pool Sizing and Context Thrashing Diagnosis',
    scenario:
      'A backend service running on an 8-core CPU server is configured with a thread pool of 2,000 active worker threads handling database queries. Under load, CPU utilization reports 98%, but query completion rate plummets. A profiling tool reveals that 75% of CPU time is spent in kernel context switching. What is the root cause and engineering fix?',
    prompt:
      'Identify the defect causing low throughput despite high CPU utilization, and the appropriate architecture fix.',
    options: [
      {
        id: 'opt-p1',
        text: 'Thread thrashing due to excessive thread pool size (2,000 threads competing on 8 cores). Reduce worker thread pool to a bounded number (e.g. 16-32) and use asynchronous I/O.',
        isCorrect: true,
        explanation: '2,000 threads on 8 cores forces the OS scheduler into continuous context switching and cache thrashing. Bounding thread pool size matching hardware cores restores high throughput.',
      },
      {
        id: 'opt-p2',
        text: 'The CPU cores are too slow. Double the thread pool to 4,000 threads to process more queries in parallel.',
        isCorrect: false,
        explanation: 'Adding more threads worsens context switch overhead and exacerbates starvation.',
      },
      {
        id: 'opt-p3',
        text: 'Disable timer interrupts so threads never yield.',
        isCorrect: false,
        explanation: 'Disabling timer interrupts in user applications is illegal and would freeze the server.',
      },
      {
        id: 'opt-p4',
        text: 'Switch from Python to C++ without changing thread count.',
        isCorrect: false,
        explanation: 'The architectural bottleneck is OS kernel context thrashing, not programming language execution speed.',
      },
    ],
    rubric: {
      targetDepth: 'Systems Performance Diagnosis and Scheduling Architecture',
      observableCriteria: [
        'Identifies context switch thrashing from disproportionate thread-to-core ratio',
        'Recognizes that 75% kernel time represents non-productive overhead',
        'Recommends bounding thread pool size near CPU core capacity',
        'Proposes asynchronous non-blocking I/O as architectural remedy',
      ],
      evidenceMethod: 'context_switch_overhead_diagnosis',
    },
    evidenceNote: 'Candidate diagnoses thread thrashing and specifies correct architectural remediation for thread pool sizing.',
  },

  recap: {
    summaryPoints: [
      'A context switch saves the PCB registers of the running process and loads the PCB of the next process.',
      'Context switching is pure non-productive overhead; during switching, zero user application code runs.',
      'Round Robin balances responsiveness and throughput: time quantum $q$ must be large enough to minimize switch overhead, but small enough to maintain interactivity.',
    ],
    deliberatePracticePrompt:
      'Explain why thread context switching is faster than process context switching, mentioning page tables and the TLB.',
    nextSuggestedOutcome: {
      id: 'CM-041-L01',
      title: 'Illustrate race conditions with interleaved steps',
      status: 'Published Lesson',
    },
  },
}
