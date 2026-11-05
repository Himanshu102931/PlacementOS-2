import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM042_L01: LessonDefinition = {
  metadata: {
    id: 'CM-042-L01',
    moduleId: 'CM-042',
    moduleTitle: 'Memory, files and I/O',
    competencyId: 'CS-04',
    competencyTitle: 'Explain memory management, process I/O and file access',
    title: 'Virtual Memory: Address Spaces, Page Tables, and Translation Lookaside Buffers',
    family: 'CS-Core',
    level: 'Intermediate',
    estimatedMinutes: 25,
    estimatedMinutesLabel: '20–25 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-039-L02',
        title: 'Hardware Architecture: CPU, Memory Hierarchy, Storage, and the Instruction Cycle',
        status: 'satisfied',
      },
    ],
    learningObjectives: [
      'Explain the purpose of virtual memory and how virtual address spaces guarantee process isolation.',
      'Trace address translation from Virtual Page Number (VPN) and offset to Physical Frame Number (PFN) via the MMU.',
      'Explain the role and performance impact of the Translation Lookaside Buffer (TLB).',
      'Distinguish minor vs major page faults and explain the demand paging lifecycle.',
    ],
    status: 'PUBLISHED',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm042l01-v1',
    qaStatus: 'published',
    lastReviewed: '2026-11-04',
    author: 'PlacementOS Curriculum Architecture Team',
    license: 'CC-BY-4.0',
    references: [
      {
        title: 'Operating Systems: Three Easy Pieces (Arpaci-Dusseau) — Virtual Memory & Paging',
        url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf',
        note: 'Comprehensive guide to page tables, multi-level paging, and TLBs.',
      },
      {
        title: 'Computer Systems: A Programmer\'s Perspective (Bryant & O\'Hallaron) — Virtual Memory',
        note: 'Covers physical vs virtual addressing, page faults, and memory protection bits.',
      },
    ],
  },

  why: {
    context:
      'In early computers without virtual memory, every program accessed raw physical RAM directly. A rogue pointer in one process could overwrite the operating system kernel or read private passwords from another running application.',
    importance:
      'Virtual memory provides two revolutionary capabilities: strong process memory isolation (every process believes it owns contiguous memory from address 0) and the illusion of having more RAM than physically exists through demand paging from secondary storage.',
    successCriteria: [
      'Calculate physical address given virtual address, page size, and page table entry.',
      'Explain why TLB hits allow memory accesses to execute in ~1 nanosecond without page table walks.',
      'Describe what happens in hardware and kernel space during a page fault.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Understanding of byte addresses and binary offsets (from CM-039-L03).',
      'Understanding of processes as isolated execution environments (from CM-040-L01).',
    ],
    reassurance:
      'Paging mechanics are governed by simple integer arithmetic (division and modulo, implemented as bit shifts). Once you see how VPN and offset divide an address, the architecture clicks into place.',
  },

  sections: [
    {
      id: 'sec-virtual-address-space',
      title: '1. The Virtual Address Space and Process Isolation',
      paragraphs: [
        'A virtual address space is an abstraction provided by the operating system and CPU hardware (the Memory Management Unit, or MMU). When a program executes instructions like reading from address `0x00401000`, that number is a virtual address, not a pin on a physical RAM chip.',
        'Each running process has its own private, isolated virtual address space. Process A and Process B can both have data at virtual address `0x1000`, but the MMU maps them to completely distinct physical RAM locations. If Process A attempts to access memory it does not own, the MMU triggers a hardware protection trap (Segmentation Fault).',
      ],
      keyTerms: [
        {
          term: 'Virtual Address Space',
          definition:
            'The range of memory addresses that an application program can use, mapped dynamically by hardware to physical memory.',
        },
        {
          term: 'Memory Management Unit (MMU)',
          definition:
            'A specialized CPU hardware unit responsible for translating virtual memory addresses to physical RAM addresses on every memory access.',
        },
      ],
      callout: {
        type: 'analogy',
        title: 'The PO Box Analogy',
        content:
          'A virtual address is like a PO Box number (#104). Ten different post offices across the country can each have a box #104. The postal system maps that label to a specific physical shelf in that specific city.',
      },
    },
    {
      id: 'sec-paging-and-translation',
      title: '2. Paging and Page Table Translation',
      paragraphs: [
        'To manage memory efficiently without external fragmentation, virtual memory is divided into fixed-size chunks called pages (most architectures use 4 KB pages = 4,096 bytes = 2^12 bytes). Physical memory is divided into equal-sized chunks called page frames.',
        'A 32-bit or 64-bit virtual address is split into two parts:',
        '1. Virtual Page Number (VPN): The higher-order bits, used as an index into the process\'s Page Table.',
        '2. Offset: The lowest 12 bits (for 4 KB pages), which specify the exact byte location within that 4 KB page. The offset is NEVER translated; it passes through directly to the physical address.',
        'The Page Table contains Page Table Entries (PTEs). Each valid entry holds the Physical Frame Number (PFN) and permission flags (Read, Write, Execute). The MMU replaces the VPN with the PFN and appends the unchanged offset to form the physical address.',
      ],
      codeBlocks: [
        {
          language: 'python',
          caption: 'Address Translation Logic (4 KB Page Size)',
          code: `PAGE_SIZE = 4096  # 4 KB (2^12)
PAGE_MASK = PAGE_SIZE - 1  # 0xFFF (lowest 12 bits)

def translate(virtual_addr: int, page_table: dict[int, int]) -> int:
    vpn = virtual_addr >> 12       # Virtual Page Number
    offset = virtual_addr & PAGE_MASK  # Byte offset within page

    if vpn not in page_table:
        raise MemoryError(f"Page Fault! VPN {vpn} not mapped in RAM")

    pfn = page_table[vpn]         # Physical Frame Number
    physical_addr = (pfn << 12) | offset
    return physical_addr

# Example: Virtual Address 0x00004128
# vpn = 0x4 (page 4), offset = 0x128
# If page 4 maps to frame 0x9:
# physical_addr = (0x9 << 12) | 0x128 = 0x00009128`,
        },
      ],
    },
    {
      id: 'sec-tlb-and-page-faults',
      title: '3. The TLB and the Page Fault Lifecycle',
      paragraphs: [
        'Because the Page Table itself resides in main memory, translating every virtual address would require two RAM accesses per read (one to read the page table, one to read the actual data), cutting memory speed in half.',
        'To prevent this slowdown, CPUs include a tiny, blazing-fast hardware cache called the Translation Lookaside Buffer (TLB). The TLB stores the most recently used (VPN -> PFN) mappings. A TLB hit translates addresses in under 1 nanosecond. Only on a TLB miss does the MMU perform a "page table walk" to read RAM.',
        'If the requested page is not currently in physical RAM (its Valid bit is 0), the MMU triggers a Page Fault interrupt. The OS kernel traps control, allocates a physical frame, reads the page from disk swap space into RAM, updates the page table entry to Valid, and restarts the instruction transparently.',
        'Valid Page Faults vs. Invalid/Protection Faults: A page fault is valid if the virtual address belongs to an allocated virtual memory area (VMA) of the process; the kernel resolves it via demand paging (minor or major). In contrast, if the address falls outside mapped virtual memory (such as dereferencing a NULL pointer at 0x0) or violates page permission bits (such as attempting to write to a read-only text segment), the MMU raises an Invalid or Protection Fault, prompting the kernel to deliver a SIGSEGV (Segmentation Violation) that halts the offending process.',
      ],
      callout: {
        type: 'warning',
        title: 'Minor vs. Major Page Faults',
        content:
          'A minor page fault occurs when the page is already in RAM (e.g. shared library or newly allocated zeroed page), taking microseconds. A major page fault requires reading from disk storage, taking milliseconds—over 100,000 times slower!',
      },
    },
  ],

  technicalNotes: [
    {
      id: 'tn-huge-pages',
      number: '1.1',
      title: 'Huge Pages in High-Performance Systems',
      content:
        'Standard page size is 4 KB. For massive databases with hundreds of gigabytes of RAM, the TLB cannot cache enough 4 KB entries. Modern OSs support Huge Pages (2 MB or 1 GB), drastically reducing TLB miss rates for large in-memory workloads.',
    },
  ],

  diagram: {
    id: 'diag-mmu-translation',
    title: 'MMU Address Translation Flow',
    caption: 'Virtual Page Number is translated to Physical Frame Number; Offset passes unchanged.',
    type: 'ascii-flow',
    asciiArt: `
         Virtual Address: [  VPN (20 bits)  |  Offset (12 bits)  ]
                                  │                     │
                                  ▼                     │
                           ┌─────────────┐              │
                           │   TLB Hit?  │              │
                           └──────┬──────┘              │
                            Yes   │   No                │
                     ┌────────────┴────────────┐        │
                     ▼                         ▼        │
             [ Fast Return PFN ]      [ Walk Page Table ]
                     │                (in RAM / Page Fault)
                     ▼                         │
           Physical Frame (PFN) ◄──────────────┘
                     │
                     ▼
         Physical Address: [  PFN (20 bits)  |  Offset (12 bits)  ]
`,
  },

  workedExample: {
    id: 'we-compute-physical-address',
    title: 'Computing Physical Address from a Virtual Address',
    context: 'A 32-bit system uses 4 KB pages (12-bit offset).',
    scenario:
      'The CPU executes `mov eax, [0x00003050]`. The Page Table maps VPN `3` to Physical Frame `7`.',
    steps: [
      {
        stepNumber: 1,
        title: 'Extract Offset and VPN',
        action: 'Divide address into highest 20 bits and lowest 12 bits.',
        codeOrStructure: `Offset = 0x00003050 & 0x00000FFF = 0x050 (80 in decimal)\nVPN = 0x00003050 >> 12 = 0x00003 (Page 3)`,
        explanation: 'Lowest 12 hex digits (3 nibbles: 050) form the offset inside the 4096-byte page.',
        expectedOutcome: 'VPN = 3, Offset = 0x050.',
      },
      {
        stepNumber: 2,
        title: 'Look Up Physical Frame Number',
        action: 'Query the Page Table at index VPN 3.',
        codeOrStructure: `PageTable[3] -> PFN = 0x7`,
        explanation: 'Page 3 is loaded in physical RAM frame 7.',
        expectedOutcome: 'PFN = 0x7.',
      },
      {
        stepNumber: 3,
        title: 'Combine PFN and Offset',
        action: 'Shift PFN by 12 bits and bitwise OR with Offset.',
        codeOrStructure: `Physical Address = (0x7 << 12) | 0x050 = 0x00007050`,
        explanation: 'The byte offset 0x050 is preserved exactly. The frame base changes from 0x3000 to 0x7000.',
        expectedOutcome: 'Physical Address is 0x00007050.',
      },
    ],
    takeaway: 'Address translation only swaps the page frame base; the intra-page offset is invariant.',
  },

  misconceptions: [
    {
      id: 'misc-page-fault-crash',
      misconception: 'A page fault means the program has crashed with an error.',
      reality:
        'A page fault is an ordinary, routine hardware interrupt. In demand-paged OSs, almost all program memory starts unmapped; the OS deliberately lets pages fault on first touch to load them lazily into RAM.',
      whyItMatters:
        'Only an unrecoverable page fault (accessing an address not allowed in any memory mapping) triggers a Segmentation Fault crash.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm042-l01',
    type: 'multiple-choice',
    title: 'Guided Check: Offset Preservation in Paging',
    prompt:
      'On a computer system with 4 KB pages, two different processes (Process A and Process B) both read from virtual address `0x004012A0`. What is guaranteed about their respective physical addresses?',
    options: [
      {
        id: 'opt-a',
        text: 'Their physical addresses will have completely different lowest 12 bits.',
        isCorrect: false,
        explanation:
          'The lowest 12 bits represent the page offset, which is never modified during translation.',
      },
      {
        id: 'opt-b',
        text: 'Both physical addresses will have identical lowest 12 bits (`0x2A0`), but their Physical Frame Numbers may differ completely.',
        isCorrect: true,
        explanation:
          'Correct! The offset (`0x2A0`) is transferred directly without modification. The VPNs will translate to separate PFNs in physical memory to maintain process isolation.',
      },
      {
        id: 'opt-c',
        text: 'Both processes will be mapped to the exact same physical byte in RAM.',
        isCorrect: false,
        explanation:
          'This would violate process isolation; processes have independent page tables.',
      },
    ],
    evidenceNote: 'Verifies understanding of page offset invariance and process address space isolation.',
  },

  independentPractice: {
    id: 'prac-cm042-l01',
    title: 'Diagnosing Major vs. Minor Page Faults',
    scenario:
      'A database server experiences a sudden 500x latency spike when accessing an in-memory analytics table after a long period of inactivity.',
    prompt:
      'Performance metrics reveal that CPU utilization is under 5%, but disk I/O wait is at 98%, and the kernel reports thousands of page faults per second. What is occurring?',
    options: [
      {
        id: 'opt-1',
        text: 'The table was swapped out to disk storage while idle; accessing it now triggers thousands of Major Page Faults requiring slow disk reads.',
        isCorrect: true,
        explanation:
          'Correct! Inactive pages are evicted to swap space on disk. Touching them triggers major page faults that block the thread on disk I/O, causing high I/O wait and low CPU.',
      },
      {
        id: 'opt-2',
        text: 'The CPU TLB cache has burned out and must be replaced physically.',
        isCorrect: false,
        explanation: 'TLBs do not suffer physical burnout from software access.',
      },
      {
        id: 'opt-3',
        text: 'A Minor Page Fault is occurring because the page is already in RAM.',
        isCorrect: false,
        explanation:
          'Minor page faults do not involve disk I/O and do not cause 98% I/O wait.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Differentiates minor memory-only page faults from major disk-backed page faults.',
        'Correlates operating system metrics (I/O wait, page fault rates) with virtual memory paging behavior.',
      ],
      evidenceMethod: 'Diagnostic scenario analysis with metric correlation.',
      targetDepth: 'Systems architecture, virtual memory, and production debugging.',
    },
    evidenceNote: 'Candidate diagnoses swap eviction and major page fault spikes.',
  },

  recap: {
    summaryPoints: [
      'Virtual memory isolates processes so each program has its own safe, contiguous address space.',
      'The MMU divides virtual addresses into a Virtual Page Number (VPN) and intra-page Offset.',
      'The TLB caches recent VPN-to-PFN translations, delivering sub-nanosecond lookups.',
      'Page faults allow the OS to load pages on demand from disk swap space.',
    ],
    deliberatePracticePrompt:
      'Inspect page fault counts on your machine using `vmstat -s` or `ps -o min_flt,maj_flt` in Linux to see live minor vs major fault rates.',
    nextSuggestedOutcome: {
      id: 'CM-042-L02',
      title: 'Interpret file permissions and process I/O',
      status: 'Planned Lesson',
    },
  },
}
