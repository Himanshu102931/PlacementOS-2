import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM041_L03: LessonDefinition = {
  metadata: {
    id: 'CM-041-L03',
    moduleId: 'CM-041',
    moduleTitle: 'Concurrency and deadlock',
    competencyId: 'CS-03',
    competencyTitle: 'Analyze race conditions and deadlocks in concurrent execution',
    title: 'Deadlock Diagnosis: The Four Coffman Conditions and Resource Wait-For Graphs',
    family: 'CS-Core',
    level: 'Intermediate',
    estimatedMinutes: 25,
    estimatedMinutesLabel: '20–25 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-041-L02',
        title: 'Locking Mechanisms and Critical Sections in Concurrent Systems',
        status: 'satisfied',
      },
    ],
    learningObjectives: [
      'State and explain the four Coffman conditions necessary and sufficient for system deadlock.',
      'Construct and analyze a Wait-For Graph (WFG) to detect circular wait cycles in multi-threaded processes.',
      'Distinguish deadlock from starvation and normal lock contention.',
      'Apply strict lock acquisition ordering to mathematically eliminate circular wait.',
    ],
    status: 'PUBLISHED',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm041l03-v1',
    qaStatus: 'published',
    lastReviewed: '2026-11-04',
    author: 'PlacementOS Curriculum Architecture Team',
    license: 'CC-BY-4.0',
    references: [
      {
        title: 'System Deadlocks (Coffman, Elphick, and Shoshani, 1971)',
        url: 'https://dl.acm.org/doi/10.1145/356586.356588',
        note: 'The seminal ACM Computing Surveys paper defining the four conditions of deadlock.',
      },
      {
        title: 'Modern Operating Systems (Tanenbaum & Bos) — Chapter on Deadlocks',
        note: 'Resource allocation graphs, Bankers Algorithm, and circular wait prevention.',
      },
    ],
  },

  why: {
    context:
      'When concurrent threads acquire multiple locks in inconsistent order, a circular dependency can freeze the application forever. Because neither thread can proceed nor release its held resources, all affected workflows freeze completely.',
    importance:
      'Deadlocks in production systems cause silent freezes, thread exhaustion, and cascading timeouts that require full process restarts. Diagnosing them with wait-for graphs and preventing them via lock hierarchies is an essential backend systems skill.',
    successCriteria: [
      'Verify whether all four Coffman conditions are present in a given concurrency scenario.',
      'Draw a Wait-For Graph and locate any directed cycles indicating permanent deadlock.',
      'Refactor multi-resource lock acquisition sequences into a globally total ordered hierarchy.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Understanding of mutual exclusion locks and sleeping threads (from CM-041-L02).',
      'Basic graph concepts (nodes, directed edges, and cycles).',
    ],
    reassurance:
      'Deadlock may sound catastrophic, but its mathematical cause is elegant and simple. If you eliminate even one of the four Coffman conditions, deadlock becomes physically impossible.',
  },

  sections: [
    {
      id: 'sec-coffman-conditions',
      title: '1. The Four Coffman Conditions',
      paragraphs: [
        'In 1971, computer scientists Edward Coffman Jr., Michael Elphick, and Arie Shoshani proved that a system deadlock can occur if and only if all four of the following conditions hold simultaneously:',
        '1. Mutual Exclusion: At least one resource must be held in a non-shareable mode (only one thread can use it at a time).',
        '2. Hold and Wait: A thread currently holding at least one resource is requesting additional resources that are currently held by other threads.',
        '3. No Preemption: Resources cannot be forcibly confiscated from a thread; a resource can only be released voluntarily by the thread holding it.',
        '4. Circular Wait: A closed chain of threads exists such that each thread holds a resource needed by the next thread in the chain (e.g., T1 waits for T2, T2 waits for T3, and T3 waits for T1).',
      ],
      keyTerms: [
        {
          term: 'Deadlock',
          definition:
            'A state where a set of threads are permanently blocked because each thread is waiting for a resource held by another thread in the set.',
        },
        {
          term: 'Circular Wait',
          definition:
            'A condition where thread T0 waits for a resource held by T1, T1 waits for T2, and Tn waits for T0, forming a closed cycle.',
        },
      ],
      callout: {
        type: 'note',
        title: 'The Invariance Principle',
        content:
          'If you break even ONE of the four conditions (most commonly Circular Wait by establishing a global lock order), deadlock is mathematically guaranteed never to occur.',
      },
    },
    {
      id: 'sec-wait-for-graphs',
      title: '2. Wait-For Graphs and Cycle Detection',
      paragraphs: [
        'A Wait-For Graph (WFG) is a directed graph used to model resource relationships between active threads. In a WFG:',
        '• Nodes represent active threads (e.g., T1, T2, T3).',
        '• A directed edge T_A -> T_B indicates that Thread A is currently blocked and waiting for a resource held by Thread B.',
        'For single-instance resource systems (where each lock has only one copy), a directed cycle in the Wait-For Graph is both necessary and sufficient proof of a deadlock. If a cycle exists (e.g., T1 -> T2 -> T1), the system is deadlocked.',
      ],
      codeBlocks: [
        {
          language: 'python',
          caption: 'Classic Deadlock Trap: Inconsistent Lock Order',
          code: `import threading

lock_a = threading.Lock()
lock_b = threading.Lock()

def thread_1_work():
    # Acquires A, then requests B
    with lock_a:
        # Preempted here by OS scheduler!
        with lock_b:
            print("Thread 1 finished")

def thread_2_work():
    # Acquires B, then requests A (Reverse Order!)
    with lock_b:
        with lock_a:
            print("Thread 2 finished")

# If thread_1 acquires A and thread_2 acquires B:
# T1 waits for T2 (holds lock_b)
# T2 waits for T1 (holds lock_a)
# Result: WFG has directed cycle T1 <-> T2. DEADLOCK!`,
        },
      ],
    },
    {
      id: 'sec-deadlock-vs-starvation',
      title: '3. Deadlock vs. Starvation vs. Contention',
      paragraphs: [
        'It is crucial not to confuse deadlock with other concurrency delays:',
        '• Lock Contention: A temporary state where multiple threads want the same lock. Progress is still made; threads take turns as the lock is quickly released.',
        '• Starvation: A thread is perpetually denied a resource because other higher-priority threads greedily acquire it first. The system as a whole is making progress, but the starved thread is not. Starvation can be resolved by using fair FIFO queues.',
        '• Deadlock: Zero progress is being made by ANY of the deadlocked threads. No amount of CPU time or waiting will ever resolve it without external intervention.',
      ],
      callout: {
        type: 'warning',
        title: 'Prevention: Strict Lock Hierarchy',
        content:
          'To prevent deadlocks in production, assign a global integer ID to every lock. Always acquire locks in ascending numeric order (Lock 1, then Lock 2, then Lock 3). This guarantees that circular wait can never form.',
      },
    },
  ],

  technicalNotes: [
    {
      id: 'tn-deadlock-detection',
      number: '1.1',
      title: 'Kernel & Database Deadlock Detectors',
      content:
        'Relational databases (like PostgreSQL) maintain live wait-for graphs. If a transaction waits beyond `deadlock_timeout`, background cycle-detection (Tarjan DFS) runs and forcibly aborts one transaction (preempting Coffman Condition 3) to break the cycle.',
    },
  ],

  diagram: {
    id: 'diag-wait-for-graph',
    title: 'Wait-For Graph with Two Deadlocked Threads',
    caption: 'Directed cycle between T1 and T2 proves permanent deadlock.',
    type: 'ascii-flow',
    asciiArt: `
         Holds Lock A                      Holds Lock B
      ┌────────────────┐                ┌────────────────┐
      │    Thread 1    │                │    Thread 2    │
      └───────┬────────┘                └───────┬────────┘
              │                                 │
              │ Wants Lock B                    │ Wants Lock A
              ▼                                 ▼
         [Waiting for]                     [Waiting for]
              │                                 │
              └────────► Directed Cycle ◄───────┘
                     (T1 -> T2 -> T1)
`,
  },

  workedExample: {
    id: 'we-diagnose-wfg',
    title: 'Diagnosing a Multi-Thread Wait-For Graph',
    context: 'A three-service financial pipeline has frozen. We trace lock holdings.',
    scenario:
      'Service A holds Lock 1 and requests Lock 2. Service B holds Lock 2 and requests Lock 3. Service C holds Lock 3 and requests Lock 1.',
    steps: [
      {
        stepNumber: 1,
        title: 'Draw the Nodes and Edges',
        action: 'Map each waiting relationship into a directed edge.',
        codeOrStructure: `Thread A -> Thread B (because B holds Lock 2)\nThread B -> Thread C (because C holds Lock 3)\nThread C -> Thread A (because A holds Lock 1)`,
        explanation:
          'Each arrow represents "is waiting for the resource currently locked by".',
        expectedOutcome: 'A directed graph with 3 nodes and 3 edges.',
      },
      {
        stepNumber: 2,
        title: 'Inspect for Cycles',
        action: 'Follow the edges from Thread A.',
        codeOrStructure: `A -> B -> C -> A`,
        explanation:
          'Following edges from A returns back to A. This is a closed directed cycle.',
        expectedOutcome: 'Confirmed: The system is deadlocked.',
      },
      {
        stepNumber: 3,
        title: 'Apply Lock Ordering Hierarchy',
        action: 'Enforce that all services must acquire locks in ascending order: Lock 1 -> Lock 2 -> Lock 3.',
        codeOrStructure: `Service C must acquire Lock 1 before Lock 3!`,
        explanation:
          'Because Lock 1 is already held by A, Service C cannot acquire Lock 3 first. The cycle is impossible to form.',
        expectedOutcome: 'Circular wait is eliminated.',
      },
    ],
    takeaway: 'Ascending lock order enforcement completely breaks circular wait.',
  },

  misconceptions: [
    {
      id: 'misc-deadlock-vs-infinite-loop',
      misconception: 'Deadlock causes 100% CPU usage because threads are stuck.',
      reality:
        'Deadlocked threads using mutexes are SLEEPING in the OS wait queue. The CPU usage drops to 0%, while the application becomes completely unresponsive.',
      whyItMatters:
        'Do not look for high CPU usage to detect deadlocks; look for threads stuck in BLOCKED/WAITING states with zero progress.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm041-l03',
    type: 'multiple-choice',
    title: 'Guided Check: Identifying Coffman Conditions',
    prompt:
      'In a system, threads share access to read-only files. Thread 1 is reading File A and wants to read File B. Thread 2 is reading File B and wants to read File A. Can a deadlock occur?',
    options: [
      {
        id: 'opt-a',
        text: 'Yes, because there is a circular dependency between File A and File B.',
        isCorrect: false,
        explanation:
          'Circular wait alone is not enough; all four Coffman conditions must hold.',
      },
      {
        id: 'opt-b',
        text: 'No, because read-only access does not require Mutual Exclusion (Condition 1 is false).',
        isCorrect: true,
        explanation:
          'Correct! Read-only files can be shared simultaneously by arbitrarily many threads. Without mutual exclusion, Coffman Condition 1 fails, so deadlock is impossible.',
      },
      {
        id: 'opt-c',
        text: 'Yes, because hold and wait is active.',
        isCorrect: false,
        explanation:
          'Without mutual exclusion, neither thread is blocked from opening the file.',
      },
    ],
    evidenceNote: 'Verifies necessary condition of mutual exclusion for deadlocks.',
  },

  independentPractice: {
    id: 'prac-cm041-l03',
    title: 'Cycle Detection on Resource Graphs',
    scenario:
      'Given four threads (T1, T2, T3, T4) and the following dependency edges: T1 -> T2, T2 -> T3, T3 -> T4, T4 -> T2. Which threads are deadlocked?',
    prompt:
      'Determine which threads are involved in the deadlock cycle, and which threads are unaffected or merely waiting on deadlocked threads.',
    options: [
      {
        id: 'opt-1',
        text: 'T2, T3, and T4 form the deadlock cycle; T1 is blocked waiting on the deadlocked set.',
        isCorrect: true,
        explanation:
          'Correct! The directed cycle is T2 -> T3 -> T4 -> T2. T1 is not in the cycle, but because it waits on T2, it is permanently starved as a consequence.',
      },
      {
        id: 'opt-2',
        text: 'All four threads are part of the deadlock cycle.',
        isCorrect: false,
        explanation: 'No edge leads into T1; T1 is not part of the directed cycle.',
      },
      {
        id: 'opt-3',
        text: 'There is no deadlock because T1 has no incoming edge.',
        isCorrect: false,
        explanation:
          'A cycle exists among T2, T3, and T4 regardless of T1.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Accurately identifies directed cycles in a wait-for graph.',
        'Distinguishes cycle participants from dependent bystander threads.',
      ],
      evidenceMethod: 'Independent graph cycle analysis and dependency classification.',
      targetDepth: 'Systems architecture and deadlock cycle analysis.',
    },
    evidenceNote: 'Candidate identifies cycle members in dependency graphs.',
  },

  recap: {
    summaryPoints: [
      'Deadlock requires all four Coffman conditions: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.',
      'A directed cycle in a single-instance Wait-For Graph proves deadlock.',
      'Deadlock leaves threads sleeping (0% CPU), unlike infinite loops.',
      'Acquiring locks in globally ascending hierarchy order eliminates Circular Wait.',
    ],
    deliberatePracticePrompt:
      'In any multi-lock routine (like transferring money between two accounts `from_acc` and `to_acc`), order lock acquisition by `min(from_acc.id, to_acc.id)` then `max(from_acc.id, to_acc.id)` to guarantee deadlock freedom.',
    nextSuggestedOutcome: {
      id: 'CM-042-L01',
      title: 'Explain virtual memory and address spaces',
      status: 'Planned Lesson',
    },
  },
}
