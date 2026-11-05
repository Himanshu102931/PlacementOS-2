import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM040_L02: LessonDefinition = {
  metadata: {
    id: 'CM-040-L02',
    moduleId: 'CM-040',
    moduleTitle: 'Processes and scheduling',
    competencyId: 'CS-02',
    competencyTitle: 'Trace a simple scheduling timeline',
    title: 'CPU Scheduling: Tracing Execution Timelines, Gantt Charts, and Waiting Times',
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-040-L01',
        title: 'Programs, Processes, and Threads: Concurrency Foundations',
        status: 'satisfied',
        detail: 'Process lifecycle, PCB, and states (Ready, Running, Blocked).',
      },
    ],
    learningObjectives: [
      'Construct and interpret Gantt chart timelines for process execution on a single CPU core.',
      'Calculate fundamental CPU scheduling metrics: Arrival Time (AT), Burst Time (BT), Completion Time (CT), Turnaround Time (TAT), and Waiting Time (WT).',
      'Compare First-Come, First-Served (FCFS) non-preemptive scheduling with Shortest Job First (SJF).',
      'Diagnose the convoy effect where a CPU-heavy process delays lightweight interactive tasks.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm040l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-040-L02',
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
        title: 'Operating System Concepts (Silberschatz, Galvin, Gagne) - Chapter 5: CPU Scheduling',
        url: 'https://os-book.com/',
        note: 'Canonical textbook exposition of CPU scheduling algorithms, metrics, and Gantt charts.',
      },
      {
        title: 'Remzi & Andrea Arpaci-Dusseau: Operating Systems: Three Easy Pieces (CPU Scheduling)',
        url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched.pdf',
        note: 'Open-access computer science text on scheduling policies and turn-around time analysis.',
      },
    ],
  },

  epigraph: {
    quote: 'The CPU scheduler is the traffic controller of the operating system. With limited compute resources, its policy determines who moves forward and who waits.',
    citation: 'Operating Systems: Three Easy Pieces',
  },

  why: {
    context:
      'A computer may have only 4 or 8 CPU cores, but hundreds of processes and threads simultaneously demand execution: background updates, music players, browser rendering tabs, and database query handlers. The operating system kernel scheduler decides which process gets the CPU at any millisecond. Understanding scheduling timelines is essential for diagnosing server latency spikes and placement interview algorithms.',
    importance:
      'Poor scheduling policies cause severe system unresponsiveness (starvation and convoy effects). Calculating waiting times allows engineers to quantitatively compare scheduling algorithms.',
    successCriteria: [
      'Draw a Gantt chart showing start and end times for sequential processes.',
      'Compute Turnaround Time ($TAT = CT - AT$) and Waiting Time ($WT = TAT - BT$) for each process.',
      'Calculate Average Waiting Time across a workload.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Process states: Ready (waiting for CPU), Running (on CPU), Terminated.',
      'Basic integer arithmetic and averages.',
    ],
    reassurance:
      'CPU scheduling calculations follow simple arithmetic formulas based on timelines. A Gantt chart is simply a horizontal bar timeline showing who holds the CPU.',
  },

  sections: [
    {
      id: 'sec-scheduling-metrics',
      title: 'The Core Scheduling Metrics: AT, BT, CT, TAT, and WT',
      lead:
        'To compare scheduling algorithms objectively, operating systems evaluate five standard timing metrics.',
      paragraphs: [
        '1. Arrival Time (AT): The moment a process enters the Ready Queue.',
        '2. Burst Time (BT): The total execution time the process requires on the CPU.',
        '3. Completion Time (CT): The moment the process finishes its final execution burst and terminates.',
        '4. Turnaround Time (TAT): The total elapsed time between arrival and completion: $\\text{TAT} = \\text{CT} - \\text{AT}$. It measures how long the user waited from submission to completion.',
        '5. Waiting Time (WT): The total time the process spent sitting in the Ready Queue doing nothing: $\\text{WT} = \\text{TAT} - \\text{BT}$.',
      ],
      tables: [
        {
          id: 'table-metrics-summary',
          caption: 'Mathematical Formulas for Scheduling Performance',
          headers: ['Metric', 'Symbol', 'Formula', 'Physical Interpretation'],
          rows: [
            ['Arrival Time', 'AT', 'Given input', 'When process was queued'],
            ['Burst Time', 'BT', 'Given requirement', 'Active computation duration'],
            ['Completion Time', 'CT', 'From Gantt chart', 'Timestamp when process finishes'],
            ['Turnaround Time', 'TAT', 'CT - AT', 'Total lifespan from arrival to completion'],
            ['Waiting Time', 'WT', 'TAT - BT', 'Idle time spent waiting for the CPU'],
          ],
        },
      ],
      keyTerms: [
        {
          term: 'Gantt Chart',
          definition: 'A visual horizontal bar chart illustrating the allocation of the CPU to processes over a continuous time axis.',
        },
        {
          term: 'Turnaround Time',
          definition: 'The total elapsed time from when a process arrives in the system until it completely finishes execution (CT - AT).',
        },
        {
          term: 'Waiting Time',
          definition: 'The total duration a process spends idle in the Ready Queue waiting to be allocated CPU time (TAT - BT).',
        },
      ],
    },
    {
      id: 'sec-fcfs-and-convoy',
      title: 'First-Come, First-Served (FCFS) and The Convoy Effect',
      lead:
        'FCFS is the simplest non-preemptive scheduling policy: processes run in the exact order they arrive.',
      paragraphs: [
        'Under non-preemptive FCFS, once a process begins execution, it holds the CPU until its burst finishes.',
        'The Convoy Effect: If a massive, CPU-intensive process $P_1$ with $BT = 24$ arrives at time 0, and two quick interactive processes $P_2, P_3$ with $BT = 3$ arrive right behind it, $P_2$ and $P_3$ must wait 24 ms before starting. This drastically inflates the average waiting time, like slow trucks holding up agile sports cars on a single-lane bridge.',
      ],
    },
  ],

  technicalNotes: [
    {
        id: 'tn-preemptive-vs-nonpreemptive',
        number: '1.1',
      title: 'Preemptive vs Non-Preemptive Scheduling',
      content:
        'In non-preemptive scheduling, a running process yields the CPU only when it voluntarily terminates or waits for I/O. In preemptive scheduling, the OS timer interrupt can forcibly suspend a running process to grant the CPU to a higher-priority task.',    },
  ],

  diagram: {
    id: 'diag-fcfs-gantt',
    title: 'FCFS Scheduling Gantt Chart and Timeline',
    caption: 'P1 runs 0-24, P2 runs 24-27, P3 runs 27-30.',
    type: 'ascii-flow',
    asciiArt: `
  +------------------------------------+-------+-------+
  |                 P1                 |  P2   |  P3   |
  +------------------------------------+-------+-------+
  0                                   24      27      30
`,
  },

  workedExample: {
    id: 'wex-cm040-l02',
    title: 'Worked Example: Complete FCFS Waiting Time Calculation',
    context: 'OS exam and performance benchmark problem.',
    scenario:
      'Three processes arrive at time 0: P1 (BT = 24), P2 (BT = 3), P3 (BT = 3). Calculate the Completion Time, Turnaround Time, and Waiting Time for each process under FCFS, and determine the Average Waiting Time.',
    steps: [
      {
        stepNumber: 1,
        title: 'Construct Gantt chart timeline',
        action: 'Sequence processes in arrival order starting at t = 0.',
        explanation: 'P1 runs from 0 to 24 (CT = 24). P2 runs from 24 to 27 (CT = 27). P3 runs from 27 to 30 (CT = 30).',
        codeOrStructure: 'Timeline: [P1: 0-24] [P2: 24-27] [P3: 27-30]',
        expectedOutcome: 'CT: P1=24, P2=27, P3=30.',
      },
      {
        stepNumber: 2,
        title: 'Calculate Turnaround Time (TAT = CT - AT)',
        action: 'Subtract AT = 0 from each CT.',
        explanation: 'TAT(P1) = 24 - 0 = 24. TAT(P2) = 27 - 0 = 27. TAT(P3) = 30 - 0 = 30.',
        codeOrStructure: 'TAT: P1=24, P2=27, P3=30',
        expectedOutcome: 'Turnaround times calculated.',
      },
      {
        stepNumber: 3,
        title: 'Calculate Waiting Time (WT = TAT - BT)',
        action: 'Subtract BT from each TAT.',
        explanation: 'WT(P1) = 24 - 24 = 0. WT(P2) = 27 - 3 = 24. WT(P3) = 30 - 3 = 27.',
        codeOrStructure: 'WT: P1=0, P2=24, P3=27',
        expectedOutcome: 'Waiting times: P1=0 ms, P2=24 ms, P3=27 ms.',
      },
      {
        stepNumber: 4,
        title: 'Compute Average Waiting Time',
        action: 'Sum waiting times and divide by total processes (3).',
        explanation: 'Avg WT = (0 + 24 + 27) / 3 = 51 / 3 = 17.0 ms.',
        codeOrStructure: 'Avg WT = 51 / 3 = 17.0 ms',
        expectedOutcome: 'Average waiting time is 17 ms.',
      },
    ],
    takeaway:
      'In FCFS, when a long job runs first, subsequent short jobs experience massive waiting times, producing a high average waiting time (17 ms).',
  },

  misconceptions: [
    {
      id: 'misc-cm040-l02-1',
      misconception: 'Turnaround Time and Waiting Time are the same thing.',
      reality:
        'Turnaround Time includes the time spent running on the CPU (TAT = WT + BT). Waiting Time measures strictly the unproductive time spent sitting in the Ready Queue (WT = TAT - BT).',
      whyItMatters:
        'Confusing TAT and WT produces incorrect calculations on technical assessments.',
    },
    {
      id: 'misc-cm040-l02-2',
      misconception: 'If two processes have the same burst time, their waiting times must be identical.',
      reality:
        'Waiting time depends on arrival order and when the CPU becomes available. A process that runs earlier waits significantly less than one that runs later.',
      whyItMatters:
        'In the example above, P2 and P3 both had BT = 3, but P2 waited 24 ms while P3 waited 27 ms.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm040-l02',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Turnaround vs Waiting Time Formula',
    prompt:
      'A process arrives at time AT = 2, requires Burst Time BT = 6, and completes execution at CT = 15. What are its Turnaround Time (TAT) and Waiting Time (WT)?',
    options: [
      {
        id: 'opt-1',
        text: 'TAT = 13, WT = 7',
        isCorrect: true,
        explanation: 'TAT = CT - AT = 15 - 2 = 13. WT = TAT - BT = 13 - 6 = 7.',
      },
      {
        id: 'opt-2',
        text: 'TAT = 15, WT = 9',
        isCorrect: false,
        explanation: 'TAT must subtract Arrival Time AT = 2; it is not simply Completion Time.',
      },
      {
        id: 'opt-3',
        text: 'TAT = 7, WT = 13',
        isCorrect: false,
        explanation: 'Inverted values: Turnaround Time is always greater than or equal to Waiting Time.',
      },
      {
        id: 'opt-4',
        text: 'TAT = 13, WT = 11',
        isCorrect: false,
        explanation: 'WT = TAT - BT = 13 - 6 = 7, not 11.',
      },
    ],
    hint: 'Use the formulas: TAT = CT - AT, then WT = TAT - BT.',
    evidenceNote: 'Demonstrates calculation of scheduling metrics from arrival, burst, and completion times.',
  },

  independentPractice: {
    id: 'prac-cm040-l02',
    title: 'Independent Practice: SJF vs FCFS Average Waiting Time Comparison',
    scenario:
      'Consider three processes arriving at time 0: P1 (BT=10), P2 (BT=2), P3 (BT=4). Under Shortest Job First (SJF) non-preemptive scheduling, they execute in order P2, P3, P1. Calculate the Average Waiting Time under SJF.',
    prompt:
      'What is the Average Waiting Time for the workload under Shortest Job First (SJF) scheduling?',
    options: [
      {
        id: 'opt-p1',
        text: '2.67 ms (WT: P2=0, P3=2, P1=6; Total=8; Avg=8/3 ≈ 2.67)',
        isCorrect: true,
        explanation: 'Timeline: P2 runs 0-2 (WT=0). P3 runs 2-6 (WT=2). P1 runs 6-16 (WT=6). Total WT = 0 + 2 + 6 = 8. Avg WT = 8 / 3 ≈ 2.67 ms. (Compared to FCFS where Avg WT would be (0 + 10 + 12)/3 = 7.33 ms!).',
      },
      {
        id: 'opt-p2',
        text: '7.33 ms',
        isCorrect: false,
        explanation: '7.33 ms is the average waiting time under FCFS (P1, P2, P3), not SJF.',
      },
      {
        id: 'opt-p3',
        text: '5.33 ms',
        isCorrect: false,
        explanation: 'Incorrect timeline summation.',
      },
      {
        id: 'opt-p4',
        text: '0 ms',
        isCorrect: false,
        explanation: 'Only the very first process (P2) has a waiting time of 0.',
      },
    ],
    rubric: {
      targetDepth: 'Gantt Chart Construction and Metric Comparison',
      observableCriteria: [
        'Orders processes by burst time: P2 (2), P3 (4), P1 (10)',
        'Constructs Gantt timeline: P2 [0-2], P3 [2-6], P1 [6-16]',
        'Calculates individual waiting times: P2=0, P3=2, P1=6',
        'Computes Average Waiting Time as 8 / 3 ≈ 2.67 ms',
      ],
      evidenceMethod: 'cpu_scheduling_timeline_verification',
    },
    evidenceNote: 'Candidate constructs SJF Gantt chart and demonstrates how SJF minimizes average waiting time.',
  },

  recap: {
    summaryPoints: [
      'Gantt charts map the chronological allocation of CPU time to processes.',
      'Turnaround Time is $\\text{TAT} = \\text{CT} - \\text{AT}$; Waiting Time is $\\text{WT} = \\text{TAT} - \\text{BT}$.',
      'Shortest Job First (SJF) minimizes average waiting time, while FCFS is susceptible to the convoy effect.',
    ],
    deliberatePracticePrompt:
      'Sketch the Gantt chart for processes A (BT=5) and B (BT=2) arriving at t=0 under FCFS vs SJF. Note the difference in average waiting time.',
    nextSuggestedOutcome: {
      id: 'CM-040-L03',
      title: 'Explain context switching and scheduling trade-offs',
      status: 'Published Lesson',
    },
  },
}
