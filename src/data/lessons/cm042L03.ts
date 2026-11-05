import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM042_L03: LessonDefinition = {
  metadata: {
    id: 'CM-042-L03',
    moduleId: 'CM-042',
    moduleTitle: 'Memory, files and I/O',
    competencyId: 'CS-04',
    competencyTitle: 'Explain memory management, process I/O and file access',
    title: 'Storage Access Latency: Buffered I/O, Kernel Page Cache, and Direct Storage Operations',
    family: 'CS-Core',
    level: 'Intermediate',
    estimatedMinutes: 25,
    estimatedMinutesLabel: '20–25 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-042-L02',
        title: 'POSIX File Permissions, File Descriptors, and Process Input/Output Streams',
        status: 'satisfied',
      },
    ],
    learningObjectives: [
      'Compare orders of magnitude for storage access latencies (L1 cache, RAM, NVMe SSD, spinning HDD).',
      'Explain the three-tier I/O hierarchy: User-Space Buffers, Kernel Page Cache, and Physical Storage Media.',
      'Analyze why small, unbuffered write syscalls degrade application throughput.',
      'Explain the purpose and performance consequences of `fsync()` and durable writes.',
    ],
    status: 'PUBLISHED',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm042l03-v1',
    qaStatus: 'published',
    lastReviewed: '2026-11-04',
    author: 'PlacementOS Curriculum Architecture Team',
    license: 'CC-BY-4.0',
    references: [
      {
        title: 'Latency Numbers Every Programmer Should Know (Peter Norvig / Colin Scott)',
        url: 'https://colin-scott.github.io/personal_website/research/interactive_latency.html',
        note: 'Interactive breakdown of hardware latencies scaled to human comprehensible timeframes.',
      },
      {
        title: 'Linux Kernel Development (Robert Love) — The Page Cache and Page Writeback',
        note: 'Covers dirty pages, pdflush/flusher threads, and synchronous disk flushing.',
      },
    ],
  },

  why: {
    context:
      'Beginners often assume calling `file.write("hello")` writes data directly onto physical disk platters immediately. In reality, modern operating systems intercept writes through multiple caching layers to prevent physical storage from stalling CPU cores.',
    importance:
      'A single mechanical disk seek takes 10 milliseconds—the same time a CPU can execute 30,000,000 instructions! Software that issues millions of unbuffered 1-byte writes can take hours to run, whereas buffered batching completes the exact same work in seconds.',
    successCriteria: [
      'Contrast CPU cycle times (~0.3 ns) against RAM (~100 ns), NVMe SSDs (~100 μs), and HDDs (~10 ms).',
      'Explain how user-space buffer libraries (e.g. C stdio, Python io.BufferedWriter) reduce system call overhead.',
      'Describe the durability trade-off between asynchronous page-cache writes and synchronous `fsync()` flushing.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Understanding of file descriptors and I/O streams (from CM-042-L02).',
      'Memory hierarchy basics (from CM-039-L02).',
    ],
    reassurance:
      'We will scale computer times to human times. Thinking of a RAM access as "walking down the hall" and a disk seek as "flying across the planet" makes storage latency intuitive and unforgettable.',
  },

  sections: [
    {
      id: 'sec-latency-numbers',
      title: '1. Latency Numbers Every Programmer Must Know',
      paragraphs: [
        'Hardware components operate at radically different speeds. A modern 3 GHz CPU executes an instruction every ~0.3 nanoseconds (ns). Here is the hierarchy of real-world access latencies:',
        '• L1 Cache Reference: ~1 ns (3–4 CPU cycles).',
        '• Main Memory (RAM) Access: ~100 ns (300 CPU cycles).',
        '• Read 1 MB sequentially from RAM: ~3,000 ns (3 μs).',
        '• NVMe SSD Random Read: ~100,000 ns (100 μs = 0.1 ms).',
        '• Mechanical Hard Drive (HDD) Seek: ~10,000,000 ns (10 ms).',
        'If we scale 1 CPU cycle to 1 second: L1 cache takes 3 seconds, RAM takes 5 minutes, SSD takes 4 days, and a spinning hard drive seek takes 12 months! Waiting for an unbuffered mechanical disk read is the computational equivalent of waiting an entire year.',
      ],
      keyTerms: [
        {
          term: 'Latency',
          definition:
            'The time elapsed between issuing an I/O request and receiving the first byte of the response.',
        },
        {
          term: 'System Call Overhead',
          definition:
            'The CPU cost of switching from user mode to kernel privilege mode and back (~100–1000 ns) during an OS operation.',
        },
      ],
      callout: {
        type: 'analogy',
        title: 'The Grocery Shopping Analogy',
        content:
          'Reading from L1 cache is reaching into your pocket for an apple. Reading from RAM is walking to your kitchen pantry. Reading from disk is driving 20 miles to the supermarket every time you want a single grape.',
      },
    },
    {
      id: 'sec-three-tier-io',
      title: '2. The Three-Tier I/O Pipeline',
      paragraphs: [
        'To prevent programs from choking on slow storage, modern operating systems implement a three-tier I/O pipeline:',
        '1. User-Space Buffer: Application runtimes (like Python\'s `io` module or C\'s `stdio.h`) accumulate small writes in an in-memory byte buffer (typically 4 KB or 8 KB). Only when the buffer fills does it issue a kernel `write()` system call, amortizing the context switch cost.',
        '2. Kernel Page Cache: When `write()` executes, the OS kernel does NOT write to disk immediately. It copies the data into kernel RAM pages called the Page Cache and marks them "dirty". The syscall returns almost instantly (in microseconds). A background kernel daemon (`kswapd` or `flusher`) writes dirty pages to physical media asynchronously.',
        '3. Physical Storage Media: NVMe flash chips or magnetic platters where bits are permanently persisted.',
      ],
      codeBlocks: [
        {
          language: 'python',
          caption: 'Measuring the Power of Buffered I/O in Python',
          code: `import time

N = 100_000

# Approach 1: Unbuffered / Flushed every byte (Terrible performance)
start = time.perf_counter()
with open("test_slow.txt", "w", buffering=1) as f:
    for i in range(N):
        f.write("x")
        f.flush()  # Forces system call every single character!
slow_duration = time.perf_counter() - start

# Approach 2: Default 8 KB Buffered I/O (Hundreds of times faster!)
start = time.perf_counter()
with open("test_fast.txt", "w") as f:
    for i in range(N):
        f.write("x")  # Accumulates in 8 KB RAM buffer; writes in chunks!
fast_duration = time.perf_counter() - start

print(f"Unbuffered time: {slow_duration:.2f}s")
print(f"Buffered time:   {fast_duration:.2f}s")`,
        },
      ],
    },
    {
      id: 'sec-durability-fsync',
      title: '3. Durability, Crash Safety, and fsync()',
      paragraphs: [
        'Because the kernel returns success from `write()` while data is still sitting in the volatile RAM Page Cache, a sudden power failure or OS crash will lose recently written data!',
        'For databases and financial ledgers where loss is unacceptable, programs call `fsync(fd)`. The `fsync()` system call blocks the calling thread until the kernel page cache flushes all dirty pages for that file descriptor to non-volatile physical storage.',
        'Durability is a fundamental trade-off: `write()` is fast (~microseconds) but volatile; `fsync()` is durable but orders of magnitude slower (~milliseconds). High-performance databases batch transactions into a Write-Ahead Log (WAL) to minimize the frequency of `fsync()` invocations.',
      ],
      callout: {
        type: 'warning',
        title: 'fsync() Bottlenecks in Production',
        content:
          'Calling `fsync()` on every single incoming HTTP request limits a server to roughly 100 to 1,000 writes per second (the physical write latency of the disk). Production systems group writes into group commits.',
      },
    },
  ],

  technicalNotes: [
    {
      id: 'tn-direct-io',
      number: '1.1',
      title: 'Direct I/O (O_DIRECT)',
      content:
        'Advanced database engines (like Oracle or PostgreSQL) often open data files with the `O_DIRECT` flag. This bypasses the OS page cache entirely, allowing the database to manage its own specialized caching algorithms without double-buffering.',
    },
  ],

  diagram: {
    id: 'diag-io-hierarchy',
    title: 'Three-Tier I/O Data Flow',
    caption: 'User-space buffer batches writes to kernel page cache; fsync flushes to physical media.',
    type: 'ascii-flow',
    asciiArt: `
Application Process (User Space)
  │
  ├── 1. write("a"), write("b") (Tiny writes accumulate in 8 KB buffer)
  ▼
User-Space Buffer (stdio / runtime)
  │
  ├── 2. Buffer full -> triggers write() syscall (Amortized context switch)
  ▼
OS Kernel Page Cache (RAM)
  │  (Data is marked DIRTY; write() returns instantly in ~1-5 microseconds)
  │
  ├── 3a. Background kernel thread writes to disk lazily (Asynchronous)
  │       OR
  └── 3b. Application calls fsync() -> BLOCKS until physical write finishes!
          │
          ▼
Physical Storage Media (NVMe SSD / HDD Platters)
  (Non-volatile, durable persistence: ~100 μs to 10 ms)
`,
  },

  workedExample: {
    id: 'we-compare-io-scenarios',
    title: 'Calculating the Throughput Cost of Unbuffered Writes',
    context: 'A logging service records 1,000,000 small log entries (100 bytes each = 100 MB total).',
    scenario:
      'We compare Scenario A (issuing 1,000,000 individual unbuffered write syscalls) vs Scenario B (using an 8 KB user-space buffer).',
    steps: [
      {
        stepNumber: 1,
        title: 'Calculate System Call Count in Scenario A',
        action: 'Each 100-byte write triggers an independent syscall.',
        codeOrStructure: `Total Syscalls = 1,000,000\nAt 500 ns per context switch: 1,000,000 * 500 ns = 0.5 seconds of pure CPU overhead!`,
        explanation: 'The CPU spends substantial time merely transitioning between user and kernel mode.',
        expectedOutcome: 'High system CPU overhead.',
      },
      {
        stepNumber: 2,
        title: 'Calculate System Call Count in Scenario B',
        action: 'An 8,192-byte buffer holds ~81 entries before flushing.',
        codeOrStructure: `Total Syscalls = 100,000,000 bytes / 8,192 bytes = ~12,207 syscalls\nCPU Syscall Overhead = 12,207 * 500 ns = 0.006 seconds!`,
        explanation: 'Batching reduced the number of kernel transitions by 98.8%.',
        expectedOutcome: 'Syscall overhead drops from 500 ms to 6 ms.',
      },
    ],
    takeaway: 'User-space buffering drastically reduces system call frequency and maximizes throughput.',
  },

  misconceptions: [
    {
      id: 'misc-write-guarantee',
      misconception: 'When file.write() returns in my code, the data is safely written to disk.',
      reality:
        'In almost all modern operating systems, `write()` returns as soon as the data is copied into volatile RAM (the kernel Page Cache). If the server loses power a millisecond later, the data is lost.',
      whyItMatters:
        'Applications requiring guaranteed durability must explicitly call `flush()` and `os.fsync()` or rely on a database transaction log.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm042-l03',
    type: 'multiple-choice',
    title: 'Guided Check: Identifying Storage Latency Tiers',
    prompt:
      'Order the following operations from FASTEST to SLOWEST: (1) Main memory RAM access, (2) L1 CPU cache reference, (3) Mechanical HDD random seek, (4) NVMe SSD random read.',
    options: [
      {
        id: 'opt-a',
        text: 'L1 Cache (2) -> RAM (1) -> NVMe SSD (4) -> Mechanical HDD (3)',
        isCorrect: true,
        explanation:
          'Correct! L1 cache (~1 ns) is faster than RAM (~100 ns), which is faster than NVMe flash (~100 μs), which is dramatically faster than mechanical disk seeks (~10 ms).',
      },
      {
        id: 'opt-b',
        text: 'RAM (1) -> L1 Cache (2) -> NVMe SSD (4) -> Mechanical HDD (3)',
        isCorrect: false,
        explanation: 'L1 cache is integrated directly on the CPU core and is ~100x faster than main RAM.',
      },
      {
        id: 'opt-c',
        text: 'L1 Cache (2) -> NVMe SSD (4) -> RAM (1) -> Mechanical HDD (3)',
        isCorrect: false,
        explanation: 'RAM operates in nanoseconds, whereas SSDs operate in microseconds.',
      },
    ],
    evidenceNote: 'Verifies knowledge of relative latency across the memory and storage hierarchy.',
  },

  independentPractice: {
    id: 'prac-cm042-l03',
    title: 'Durable Database Commit Strategy',
    scenario:
      'You are designing a high-throughput payment transaction processor that receives 20,000 transactions per second. Calling `fsync()` after every transaction takes 2 milliseconds (limiting throughput to 500 TPS).',
    prompt:
      'Which architectural strategy provides both high transaction throughput and crash-safe durability?',
    options: [
      {
        id: 'opt-1',
        text: 'Group Commit: Aggregate multiple concurrent transactions into a single batch and issue a single amortized `fsync()` call to the Write-Ahead Log.',
        isCorrect: true,
        explanation:
          'Correct! Group commit allows hundreds of concurrent transactions waiting for disk persistence to be flushed in a single physical write, achieving 20,000+ TPS while guaranteeing durability.',
      },
      {
        id: 'opt-2',
        text: 'Disable `fsync()` entirely and assume modern servers never lose power.',
        isCorrect: false,
        explanation: 'Power cuts and OS crashes will silently lose financial ledger entries.',
      },
      {
        id: 'opt-3',
        text: 'Replace the SSD with additional CPU cores.',
        isCorrect: false,
        explanation: 'Adding CPU cores does not reduce physical storage write latency.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Recognizes the physical write bottleneck of per-transaction `fsync()` calls.',
        'Applies group commit batching to achieve high throughput with durability guarantees.',
      ],
      evidenceMethod: 'High-concurrency systems design scenario analysis.',
      targetDepth: 'Systems architecture, storage I/O, and database internals.',
    },
    evidenceNote: 'Candidate applies group commit to resolve fsync bottleneck.',
  },

  recap: {
    summaryPoints: [
      'Latency spans orders of magnitude: L1 (~1 ns) < RAM (~100 ns) < SSD (~100 μs) < HDD (~10 ms).',
      'The three-tier I/O model uses User-Space Buffers and Kernel Page Cache to prevent CPU stalling.',
      '`write()` copies data to volatile RAM; `fsync()` forces physical persistence to media.',
      'Batching I/O amortizes both syscall overhead and physical disk write latency.',
    ],
    deliberatePracticePrompt:
      'Benchmark writing 100,000 records using individual `write()` vs a single buffered write in Python to observe the real-world difference in execution time.',
    nextSuggestedOutcome: {
      id: 'CM-043-L01',
      title: 'Trace DNS resolution and an IP-based connection',
      status: 'Planned Lesson',
    },
  },
}
