import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM039_L02: LessonDefinition = {
  metadata: {
    id: 'CM-039-L02',
    moduleId: 'CM-039',
    moduleTitle: 'Computer representation',
    competencyId: 'CS-01',
    competencyTitle: 'Compare CPU, RAM, storage and basic instruction execution',
    title: 'Hardware Architecture: CPU, Memory Hierarchy, Storage, and the Instruction Cycle',
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-039-L01',
        title: 'Operating system principles and processes',
        status: 'satisfied',
        detail: 'Understanding process boundaries and operating systems.',
      },
      {
        id: 'CM-009-L04',
        title: 'Convert units and check magnitude',
        status: 'satisfied',
        detail: 'Understanding nanoseconds, microseconds, milliseconds, and byte units.',
      },
    ],
    learningObjectives: [
      'Deconstruct the Von Neumann computer architecture into CPU (Control Unit, ALU, Registers), Primary Memory (RAM), and Secondary Storage.',
      'Trace the Fetch-Decode-Execute instruction cycle using the Program Counter and Instruction Register.',
      'Analyze the memory hierarchy pyramid, ranking registers, L1/L2/L3 caches, RAM, SSD, and HDD by latency, capacity, and volatility.',
      'Translate hardware access latencies into intuitive human timescales to diagnose real-world software bottlenecks.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm039l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-039-L02',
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
        title: 'Computer Organization and Design: The Hardware/Software Interface (Patterson & Hennessy)',
        note: 'The gold standard textbook on RISC architecture, memory hierarchies, and instruction execution.',
      },
      {
        title: 'Peter Norvig: Teach Yourself Programming in Ten Years (Latency Numbers Every Programmer Should Know)',
        url: 'https://norvig.com/21-days.html',
        note: 'Famous breakdown of computer hardware access times converted to human scales.',
      },
    ],
  },

  epigraph: {
    quote: 'The CPU is a lightning-fast calculator trapped inside a molasses-slow world. Modern computer architecture is largely the art of hiding memory latency so the arithmetic logic unit never sits idle.',
    citation: 'Computer Systems: A Programmer\'s Perspective',
  },

  why: {
    context:
      'Code does not run in a magical cloud; it runs on physical silicon chips governed by the speed of light, electronic capacitance, and bus bandwidth. An algorithm that appears efficient on paper can crawl at a snail\'s pace in production if its memory access pattern constantly misses CPU caches and forces the CPU to wait on slow disk I/O.',
    importance:
      'Understanding the memory hierarchy and instruction execution cycle enables developers to write cache-friendly algorithms, optimize database queries, and pass hardware architecture rounds in technical interviews.',
    successCriteria: [
      'Describe what the Program Counter and ALU do during instruction execution.',
      'Rank computer memory layers from fastest to slowest.',
      'Explain why fetching data from an SSD is ~1,000 times slower than reading from RAM, and why RAM is ~100 times slower than CPU registers.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic units of time (ns, $\\mu$s, ms, s) and storage (KB, MB, GB) from CM-009-L04.',
      'The concept of an operating system managing programs from CM-039-L01.',
    ],
    reassurance:
      'You do not need an electrical engineering degree to understand computer hardware. We will focus on the clear architectural mental models that directly affect how code runs.',
  },

  sections: [
    {
      id: 'sec-von-neumann',
      title: 'The Von Neumann Architecture: Core Components',
      lead:
        'Virtually all modern computers are based on the architecture formulated by John von Neumann in 1945.',
      paragraphs: [
        'A Von Neumann computer comprises three essential subsystems connected by communication channels called **Buses** (Data Bus, Address Bus, Control Bus):\n1. **The Central Processing Unit (CPU)**: The computational brain. It contains the **Control Unit (CU)** (directs flow and decodes instructions), the **Arithmetic Logic Unit (ALU)** (executes integer math and boolean logic), and a small bank of hyper-fast storage slots called **Registers**.\n2. **Main Memory (RAM)**: A linear array of byte-addressable cells storing both executable program instructions and active data. (The stored-program concept: code and data share the same memory space).\n3. **Input / Output (I/O) & Secondary Storage**: Keyboards, network cards, and non-volatile drives (SSDs, HDDs) that persist data when power is disconnected.',
      ],
    },
    {
      id: 'sec-fde-cycle',
      title: 'The Instruction Cycle: Fetch, Decode, Execute',
      lead:
        'A 3 GHz CPU performs approximately 3 billion instruction cycles every second.',
      paragraphs: [
        'Every machine instruction is processed in three repetitive stages:\n1. **Fetch**: The **Program Counter (PC)** register holds the memory address of the next instruction. The CPU places this address on the Address Bus and fetches the binary instruction from RAM across the Data Bus into the **Instruction Register (IR)**. The PC is immediately incremented to point to the following instruction.\n2. **Decode**: The Control Unit analyzes the bit pattern in the IR, determining the operation code (opcode) and identifying required operand registers or memory addresses.\n3. **Execute**: The Control Unit activates the necessary internal pathways. If an addition is required, the ALU adds the values from two registers; if a memory write is required, data is sent across the bus to RAM; if a jump or branch is required, a new target address is written directly into the Program Counter.',
      ],
    },
    {
      id: 'sec-memory-hierarchy',
      title: 'The Memory Hierarchy: The Trade-off of Speed, Size, and Cost',
      lead:
        'Faster memory is physically smaller and exponentially more expensive; larger memory is cheaper but dramatically slower.',
      paragraphs: [
        'The primary challenge of modern computing is the "Memory Wall": CPUs process instructions in under a fraction of a nanosecond, but fetching data from main memory (RAM) takes tens of nanoseconds. To keep the CPU from sitting idle, hardware engineers construct a multi-tiered hierarchy:',
        '1. **Registers (L0)**: Inside the CPU core. Access time: $< 0.5\\text{ ns}$ (single CPU cycle). Holds a few dozen 64-bit words.\n2. **L1, L2, L3 CPU Caches**: On-die SRAM (Static RAM). Access time: $1 - 10\\text{ ns}$. Sizes: 32 KB (L1) to tens of MBs (L3). Hardware automatically caches recently accessed memory.\n3. **Main Memory / RAM**: Off-die DRAM (Dynamic RAM). Access time: $50 - 100\\text{ ns}$. Sizes: 8 GB to 128 GB. Volatile (loses data when powered off).\n4. **NVMe / SSD (Secondary Storage)**: Flash memory. Access time: $10 - 50\\ \\mu\\text{s}$ (microseconds). Sizes: 512 GB to 4 TB. Non-volatile.\n5. **Spinning HDD / Cloud Storage**: Magnetic platters or remote networks. Access time: $5 - 10\\text{ ms}$ (milliseconds). Sizes: tens of TBs.',
      ],
      tables: [
        {
          id: 'tbl-latency-scale',
          caption: 'Latency Numbers Scaled to Human Time (If 1 CPU Cycle = 1 Second)',
          headers: ['Hardware Component', 'Actual Latency', 'Equivalent Human Scale'],
          rows: [
            ['1 CPU Instruction / Register', '0.3 - 1.0 ns', '1 second (a single heartbeat)'],
            ['L1 Cache Reference', '1.0 - 1.5 ns', '3 seconds (reaching for a coffee cup)'],
            ['L2 / L3 Cache Reference', '3 - 10 ns', '15 seconds (glancing out the window)'],
            ['Main Memory (RAM) Access', '60 - 100 ns', '4 minutes (walking to the kitchen)'],
            ['NVMe SSD Random Read', '20,000 ns (20 µs)', '1 day (a full working day and night)'],
            ['Spinning Disk (HDD) Seek', '8,000,000 ns (8 ms)', '3 months (an entire academic semester!)'],
            ['Internet Packet (US to Europe)', '100,000,000 ns (100 ms)', '3 years!'],
          ],
        },
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm039-l02',
    title: 'Diagnosing a Database Latency Spike: Disk Seek vs RAM Cache',
    context:
      'An e-commerce API serves product pages. An engineer observes that fetching a product record normally takes 0.2 milliseconds (200 µs), but during peak load, response times spike to 80 milliseconds—a 400x degradation.',
    scenario:
      'Use memory hierarchy principles to diagnose why the database performance degraded by orders of magnitude.',
    steps: [
      {
        stepNumber: 1,
        title: 'Compare the normal vs degraded latencies against hardware tiers',
        action: 'Map 0.2 ms and 80 ms to storage hierarchy layers.',
        explanation:
          '- Normal: $0.2\\text{ ms} = 200\\ \\mu\\text{s}$. This corresponds to reading from fast NVMe SSD or memory buffer pools.\n- Degraded: $80\\text{ ms} = 80,000\\ \\mu\\text{s}$. This corresponds to multiple mechanical disk seeks or saturated I/O queues.',
        expectedOutcome: 'Identified that degraded latency involves physical disk seek latency.',
      },
      {
        stepNumber: 2,
        title: 'Analyze memory cache saturation (Cache Miss)',
        action: 'Inspect database buffer pool hit rates.',
        explanation:
          'When database traffic spikes, the working dataset exceeds the allocated RAM buffer cache. The database can no longer serve queries from memory (RAM access: 100 ns) and is forced to issue random I/O reads to physical disk storage (HDD seek: ~10 ms).',
        expectedOutcome: 'Cache miss rate explains the 400x latency cliff.',
      },
      {
        stepNumber: 3,
        title: 'Formulate an architectural remediation',
        action: 'Increase RAM buffer pool allocation or introduce an in-memory Redis cache layer.',
        explanation:
          'By keeping frequently queried product records in RAM, queries resolve in nanoseconds/microseconds without triggering millisecond-scale disk reads.',
        expectedOutcome: 'Latency returns to sub-millisecond range.',
      },
    ],
    takeaway:
      'Because RAM is tens of thousands of times faster than secondary storage, keeping the "hot" working set in memory is the single most effective performance optimization in computing.',
  },

  misconceptions: [
    {
      id: 'misc-cm039-l02-1',
      misconception: 'A faster CPU clock speed (e.g. 4.0 GHz vs 3.0 GHz) will automatically make any slow program 33% faster.',
      reality:
        'If a program is memory-bound (waiting for data from RAM) or I/O-bound (waiting on disk reads or network packets), the CPU spends 95% of its time stalled in wait states. A faster clock only makes the CPU wait faster.',
      whyItMatters:
        'Optimizing data locality and caching yields 100x speedups, whereas upgrading CPU clock speed yields single-digit percentage gains.',
    },
    {
      id: 'misc-cm039-l02-2',
      misconception: 'Solid State Drives (SSDs) are basically just as fast as RAM because both have no moving parts.',
      reality:
        'While SSDs use flash silicon, reading from an NVMe SSD still takes ~20 to 50 microseconds (20,000 to 50,000 nanoseconds), compared to 60 nanoseconds for RAM. RAM is still approximately 500 to 1,000 times faster than the fastest SSD.',
      whyItMatters:
        'Assuming SSDs can replace RAM leads to severe architecture sizing failures in backend systems.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm039-l02',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Ranking the Memory Hierarchy',
    prompt:
      'Rank the following memory hardware tiers from FASTEST access latency to SLOWEST access latency:\n\n1. Main Memory (RAM)\n2. CPU L1 Cache\n3. NVMe SSD\n4. CPU Registers',
    options: [
      {
        id: 'opt-a',
        text: 'CPU Registers -> CPU L1 Cache -> Main Memory (RAM) -> NVMe SSD',
        isCorrect: true,
        explanation:
          'Correct! Registers (< 1 ns) are fastest, followed by L1 Cache (1-2 ns), Main Memory RAM (50-100 ns), and NVMe SSD (20-50 µs).',
      },
      {
        id: 'opt-b',
        text: 'CPU L1 Cache -> CPU Registers -> NVMe SSD -> Main Memory (RAM)',
        isCorrect: false,
        explanation:
          'Incorrect. Registers reside directly inside the ALU/core and are faster than L1 cache. RAM is much faster than SSD.',
      },
      {
        id: 'opt-c',
        text: 'Main Memory (RAM) -> CPU L1 Cache -> CPU Registers -> NVMe SSD',
        isCorrect: false,
        explanation:
          'Incorrect. Main memory is off-chip and hundreds of times slower than on-chip registers and L1 cache.',
      },
      {
        id: 'opt-d',
        text: 'CPU Registers -> Main Memory (RAM) -> CPU L1 Cache -> NVMe SSD',
        isCorrect: false,
        explanation:
          'Incorrect. L1 cache sits between registers and RAM to bridge the memory speed gap.',
      },
    ],
    hint: 'On-chip components (inside the CPU) are always faster than off-chip components. Volatile electronic memory is always faster than non-volatile storage.',
    evidenceNote:
      'Verifies the learner correctly orders memory tiers by access latency.',
    version: '1.0.0',
    answerKeyRevision: 'cm039-l02-chk-v1',
  },

  independentPractice: {
    id: 'prac-cm039-l02',
    title: 'Independent Practice: Analyzing Matrix Traversal Cache Locality',
    scenario:
      'A graphics rendering algorithm iterates through a large 2D matrix of pixels `grid[10000][10000]` stored in row-major order in RAM.\n- Algorithm A traverses row-by-row: `grid[row][col]`.\n- Algorithm B traverses column-by-column: `grid[row][col]` where the outer loop iterates col and inner loop iterates row.',
    prompt:
      'Why does Algorithm A execute significantly faster than Algorithm B on modern CPUs, even though both execute the exact same number of operations ($10^8$ steps)?',
    options: [
      {
        id: 'opt-prac-a',
        text: 'Algorithm A accesses sequential memory addresses, triggering CPU hardware prefetchers and maximizing L1/L2 cache hits (spatial locality), while Algorithm B jumps across 10,000-element strides, causing constant cache misses on every access.',
        isCorrect: true,
        explanation:
          'Correct! In row-major order, adjacent elements in the same row reside in contiguous RAM addresses. When one byte is read, the CPU loads an entire 64-byte cache line containing the next several elements for free. Column-major traversal jumps 10,000 * sizeof(element) bytes on each step, missing the cache line completely and forcing slow RAM fetches on every single iteration.',
      },
      {
        id: 'opt-prac-b',
        text: 'Algorithm A uses fewer registers than Algorithm B.',
        isCorrect: false,
        explanation:
          'Incorrect. Both algorithms require the exact same number of loop counters and register bindings.',
      },
      {
        id: 'opt-prac-c',
        text: 'Algorithm B causes the CPU instruction cycle to skip the decode phase.',
        isCorrect: false,
        explanation:
          'Incorrect. The instruction cycle always fetches, decodes, and executes every instruction.',
      },
      {
        id: 'opt-prac-d',
        text: 'Algorithm B triggers hard disk writes on every iteration.',
        isCorrect: false,
        explanation:
          'Incorrect. The matrix resides in RAM; no disk writes are triggered, only CPU cache misses to RAM.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Explains that row-major memory layout stores row elements contiguously in physical RAM addresses.',
        'Identifies spatial locality and CPU cache line loading (typically 64 bytes per line).',
        'Recognizes that large stride jumps in Algorithm B invalidate cache lines and force expensive RAM round-trips.',
      ],
      evidenceMethod: 'computer_architecture_analysis',
      targetDepth: 'Applied evaluation of spatial locality and CPU cache behavior on algorithmic performance',
    },
    evidenceNote:
      'Assesses independent reasoning about memory hierarchy and cache locality impacts on real code execution.',
    version: '1.0.0',
    rubricRevision: 'cm039-l02-prac-v1',
  },

  recap: {
    summaryPoints: [
      'Von Neumann computers consist of the CPU (Control Unit, ALU, Registers), Primary Memory (RAM), and Secondary Storage connected by buses.',
      'The CPU executes code via the Fetch-Decode-Execute cycle, using the Program Counter to track the next instruction.',
      'The memory hierarchy bridges the speed gap between CPU and storage: Registers (< 1 ns) -> Caches (1-10 ns) -> RAM (60-100 ns) -> SSD (20-50 µs) -> HDD (8 ms).',
      'Data locality matters: accessing contiguous memory in CPU cache lines is orders of magnitude faster than jumping across scattered memory addresses.',
    ],
    deliberatePracticePrompt:
      'Calculate the human timescale equivalent of fetching data from RAM vs an NVMe SSD if 1 CPU cycle was equal to 1 second. Write down the two times in minutes and hours.',
    nextSuggestedOutcome: {
      id: 'CM-039-L03',
      title: 'Convert storage units and reason about encoding',
      status: 'published',
    },
  },
}
