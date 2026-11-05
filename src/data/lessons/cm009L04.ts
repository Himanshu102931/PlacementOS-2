import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM009_L04: LessonDefinition = {
  metadata: {
    id: 'CM-009-L04',
    moduleId: 'CM-009',
    moduleTitle: 'Numeracy and percentages',
    competencyId: 'MATH-01',
    competencyTitle: 'Convert units and check magnitude',
    title: 'Unit Conversions and Order-of-Magnitude Estimation',
    family: 'Mathematics',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-009-L01',
        title: 'Operate with fractions, signed numbers and decimals',
        status: 'satisfied',
        detail: 'Fraction multiplication and decimal positioning.',
      },
      {
        id: 'CM-009-L02',
        title: 'Compute and interpret ratios and proportions',
        status: 'satisfied',
        detail: 'Setting up proportional equations with conversion factors.',
      },
    ],
    learningObjectives: [
      'Apply the factor-label dimensional analysis method to convert between physical and computational units systematically.',
      'Differentiate decimal metric storage prefixes (KB, MB, GB as powers of 10) from binary IEC prefixes (KiB, MiB, GiB as powers of 2).',
      'Convert between data transmission rates (bits per second, Mbps/Gbps) and storage quantities (bytes, MB/GB) using the 8:1 ratio.',
      'Perform order-of-magnitude Fermi calculations to verify the plausibility of software calculations and system capacity estimates.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm009l04-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-009-L04',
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
        title: 'IEC 60027-2: Letter symbols to be used in electrical technology - Telecommunications and electronics',
        url: 'https://webstore.iec.ch/publication/146',
        note: 'International standard establishing binary prefixes (kibi-, mebi-, gibi-) to eliminate ambiguity with SI prefixes.',
      },
      {
        title: 'NIST Reference on Constants, Units, and Uncertainty: Metric Prefixes',
        url: 'https://physics.nist.gov/cuu/Units/prefixes.html',
        note: 'Authoritative decimal metric prefix definitions from the National Institute of Standards and Technology.',
      },
      {
        title: 'Communications of the ACM: The Power of Fermi Problems in Computing',
        note: 'Foundational paper on back-of-the-envelope estimation for systems engineering.',
      },
    ],
  },

  epigraph: {
    quote: 'It is better to be roughly right than precisely wrong. In engineering systems, an error in magnitude is fatal, while an error in the third decimal place is merely a rounding nuance.',
    citation: 'Adapted from Carveth Read & John Maynard Keynes',
  },

  why: {
    context:
      'Computer systems span immense physical and mathematical ranges—from nanoseconds ($10^{-9}$ s) in CPU registers to gigabytes ($10^9$ bytes) on solid-state drives. Novice programmers frequently trigger catastrophic system crashes, memory out-of-bounds panics, or cloud billing shocks not from faulty logic, but from multiplying by 1,000 instead of 1,024, or confusing bits with bytes.',
    importance:
      'System design, database capacity planning, and technical interview problem solving require you to effortlessly translate units and sanity-check calculations in your head before writing code.',
    successCriteria: [
      'Convert times, storage values, and bandwidth accurately using dimensional analysis.',
      'Distinguish 1 megabyte (1,000,000 bytes) from 1 mebibyte (1,048,576 bytes) without hesitation.',
      'Spot magnitude errors off by factors of 8, 1,000, or 1,024 during system estimation.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic multiplication and division of whole numbers and fractions.',
      'Powers of ten ($10^3 = 1,000$, $10^6 = 1,000,000$).',
      'Familiarity with files and bytes from Module CM-001.',
    ],
    reassurance:
      'You do not need mental arithmetic speed; you only need the dimensional cancellation method that guarantees your units cancel cleanly like fractions.',
  },

  sections: [
    {
      id: 'sec-dimensional-analysis',
      title: 'The Factor-Label Method: Canceling Units Like Numbers',
      lead:
        'Unit conversion is not a guessing game of whether to multiply or divide. It is a systematic algebraic process where units are treated as mathematical factors.',
      paragraphs: [
        'In the factor-label method (dimensional analysis), you multiply your starting quantity by conversion fractions equal to 1. Because any quantity multiplied by 1 remains unchanged, multiplying by a ratio where the numerator equals the denominator (such as $\\frac{1\\text{ minute}}{60\\text{ seconds}}$ or $\\frac{1,000\\text{ ms}}{1\\text{ second}}$) alters only the expressed units, not the underlying quantity.',
        'To eliminate an unwanted unit, position that unit in the opposite part of the conversion fraction. If your starting unit is in the numerator, place that unit in the denominator of the conversion factor so it cancels algebraically: $\\text{seconds} \\times \\frac{\\text{milliseconds}}{\\text{seconds}} = \\text{milliseconds}$.',
        'If your final units do not match your target destination, you have inverted the fraction. The units themselves provide an automated error-detection check.',
      ],
      keyTerms: [
        {
          term: 'Conversion Factor',
          definition:
            'A mathematical ratio of two equivalent quantities expressed in different measurement units, equaling exactly 1 (e.g., 8 bits / 1 byte).',
        },
        {
          term: 'Dimensional Analysis',
          definition:
            'A problem-solving method that treats measurement units as algebraic quantities that can cancel through multiplication and division.',
        },
      ],
      callout: {
        type: 'tip',
        title: 'The Cancellation Rule',
        content:
          'Always write units explicitly next to every number in your calculation scratchpad. If your units do not cancel to produce the target unit, your numerical answer is guaranteed to be incorrect.',
      },
    },
    {
      id: 'sec-bits-vs-bytes',
      title: 'Bits versus Bytes: The Crucial 8:1 Multiplier',
      lead:
        'The most frequent source of throughput miscalculations in software engineering is confusing bits (b) with bytes (B).',
      paragraphs: [
        'By universal convention: a lowercase "b" represents bits (binary digits: 0 or 1), while an uppercase "B" represents bytes (an 8-bit collection). Internet service providers, network switches, and network adapters quote transmission speeds in bits per second (e.g., $100\\text{ Mbps}$ or $1\\text{ Gbps}$). Filesystems, databases, and memory hardware quote capacities in bytes (e.g., $50\\text{ MB}$ or $16\\text{ GB}$).',
        'To download an $80\\text{ Megabyte}$ ($80\\text{ MB}$) file over a $80\\text{ Megabits per second}$ ($80\\text{ Mbps}$) connection does NOT take 1 second. It takes 8 seconds because $80\\text{ MB} = 80 \\times 8\\text{ Mb} = 640\\text{ Mb}$.',
      ],
      tables: [
        {
          id: 'tbl-bit-byte-symbols',
          caption: 'Standard Symbol & Metric Comparison Table',
          headers: ['Unit Name', 'Symbol', 'Equivalent', 'Typical Usage Context'],
          rows: [
            ['bit', 'b', '1 binary digit (0 or 1)', 'Network bandwidth, bus width'],
            ['byte', 'B', '8 bits', 'RAM capacity, file storage, cache lines'],
            ['Megabit / sec', 'Mbps', '1,000,000 bits / s', 'Consumer internet connection speeds'],
            ['Megabyte / sec', 'MB/s', '8,000,000 bits / s', 'Disk write speeds, file transfer progress'],
            ['Gigabit / sec', 'Gbps', '1,000,000,000 bits / s', 'Data center fiber links, PCIe lanes'],
            ['Gigabyte', 'GB', '8,000,000,000 bits', 'SSD capacity, cloud storage quotas'],
          ],
        },
      ],
    },
    {
      id: 'sec-metric-vs-binary',
      title: 'Decimal (SI) versus Binary (IEC) Prefixes',
      lead:
        'In computing, the prefix "kilo" can mean either 1,000 or 1,024 depending on who manufactured the component.',
      paragraphs: [
        'The International System of Units (SI) defines metric prefixes strictly in powers of ten: kilo ($10^3 = 1,000$), mega ($10^6 = 1,000,000$), giga ($10^9 = 1,000,000,000$). Hard drive and SSD manufacturers use these decimal standards because $1\\text{ Terabyte}$ packaged as $10^{12}$ bytes sounds larger than its binary counterpart.',
        'However, computer architecture addresses memory along binary address lines, naturally operating in powers of two: $2^{10} = 1,024$, $2^{20} = 1,048,576$, $2^{30} = 1,073,741,824$. In 1998, the International Electrotechnical Commission (IEC) established official binary prefixes: kibibyte (KiB), mebibyte (MiB), and gibibyte (GiB) to resolve this dangerous confusion.',
        'When you buy a "1 TB" drive, you receive $1,000,000,000,000$ bytes. When your operating system reads it using traditional binary units, it computes $\\frac{10^{12}}{1,024^3} \\approx 931.3\\text{ GiB}$, prompting uninformed users to mistakenly complain that 70 GB went missing.',
      ],
      callout: {
        type: 'warning',
        title: 'The Divergence Grows With Scale',
        content:
          'At the kilo level, the difference between 1,000 and 1,024 is only 2.4%. But at the terabyte level ($10^{12}$ vs $2^{40}$), the discrepancy widens to 9.95%, and at the petabyte level it exceeds 12.6%. Always check whether your software libraries expect decimal (SI) or binary (IEC) units.',
      },
    },
    {
      id: 'sec-fermi-estimation',
      title: 'Order-of-Magnitude Sanity Checks (Fermi Problems)',
      lead:
        'A Fermi problem is a back-of-the-envelope estimation designed to verify scale before executing detailed implementation.',
      paragraphs: [
        'Named after physicist Enrico Fermi, order-of-magnitude calculations round all inputs to the nearest power of ten to determine whether a proposal is feasible. In software design, a Fermi estimate answers critical questions: Will this log dataset fit in RAM? Can a single database server handle this request volume? Does this batch job take minutes or months?',
        'Key mental constants every software engineer should memorize: There are approximately $86,400\\text{ seconds}$ in a day (round to $10^5$ for Fermi estimates); 1 million requests per day translates to roughly $12\\text{ requests per second}$; 1 millisecond ($1\\text{ ms}$) is $10^{-3}$ seconds, whereas 1 microsecond ($\\mu\\text{s}$) is $10^{-6}$ seconds, and 1 nanosecond ($\\text{ns}$) is $10^{-9}$ seconds.',
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm009-l04',
    title: 'Calculating Backup Transmission Time over a Metered Network',
    context:
      'A software engineer needs to upload a daily compressed database snapshot of 18 Gigabytes (18 GB, decimal) to a remote backup vault over an uplink rated at 40 Mbps (Megabits per second).',
    scenario:
      'Calculate the exact minimum theoretical transmission time in minutes, and verify the magnitude using a 10-second mental estimate.',
    steps: [
      {
        stepNumber: 1,
        title: 'Convert the storage quantity into bits',
        action: 'Express 18 GB in bits using SI decimal definitions and the 8:1 byte-to-bit factor.',
        explanation:
          '$18\\text{ GB} = 18 \\times 10^9\\text{ bytes} = 18,000,000,000\\text{ bytes}$. Multiply by $8\\text{ bits/byte}$ to get bits.',
        codeOrStructure: '18 * 10^9 bytes * 8 bits/byte = 144 * 10^9 bits = 144,000,000,000 bits (144 Gb)',
        expectedOutcome: 'Total data payload = 144 Gigabits.',
      },
      {
        stepNumber: 2,
        title: 'Calculate transmission duration in seconds',
        action: 'Divide total bits by the network throughput in bits per second.',
        explanation:
          'Throughput = $40\\text{ Mbps} = 40 \\times 10^6\\text{ bits/second}$.',
        codeOrStructure: 'Duration = (144 * 10^9 bits) / (40 * 10^6 bits/second) = 144,000 / 40 = 3,600 seconds',
        expectedOutcome: 'Transmission time = 3,600 seconds.',
      },
      {
        stepNumber: 3,
        title: 'Convert seconds to minutes and hours',
        action: 'Multiply by conversion factor (1 minute / 60 seconds).',
        explanation:
          '$\\frac{3,600\\text{ seconds}}{60\\text{ seconds/minute}} = 60\\text{ minutes} = 1.0\\text{ hour}$.',
        codeOrStructure: '3600 / 60 = 60 minutes',
        expectedOutcome: 'The upload requires exactly 60 minutes (1 hour) of uninterrupted line throughput.',
      },
      {
        stepNumber: 4,
        title: 'Perform quick Fermi order-of-magnitude sanity check',
        action: 'Round 18 GB to ~20 GB -> ~160 Gb. 40 Mbps translates to ~5 MB/s.',
        explanation:
          'At $5\\text{ MB/s}$, each minute transfers $5 \\times 60 = 300\\text{ MB} \\approx 0.3\\text{ GB}$. To transfer $18\\text{ GB}$ at $\\approx 0.3\\text{ GB/min}$: $18 / 0.3 = 60\\text{ minutes}$.',
        expectedOutcome: 'The quick check matches 60 minutes exactly.',
      },
    ],
    takeaway:
      'Always convert through a common baseline unit (bits or bytes) before dividing by rate. Forgetting the 8:1 bit-to-byte ratio would have produced a dangerously optimistic estimate of 7.5 minutes instead of 60 minutes.',
  },

  misconceptions: [
    {
      id: 'misc-cm009-l04-1',
      misconception: 'A 100 Mbps broadband connection can download a 100 Megabyte file in 1 second.',
      reality:
        '100 Mbps is 100 Megabits per second. A 100 Megabyte file contains 800 Megabits. At full line rate with zero overhead, it requires a minimum of 8.0 seconds.',
      whyItMatters:
        'Engineers who confuse Mb and MB consistently underestimate infrastructure costs and file transfer SLAs by 800%.',
    },
    {
      id: 'misc-cm009-l04-2',
      misconception: 'Operating systems lie or steal storage because a 500 GB drive only shows ~465 GB in the file manager.',
      reality:
        'The drive contains 500,000,000,000 bytes (decimal GB). The operating system displays capacity using binary gibibytes (GiB): $500 \\times 10^9 / 1,024^3 \\approx 465.66\\text{ GiB}$. No storage is lost.',
      whyItMatters:
        'Understanding technical standards prevents false bug reports and builds credibility when diagnosing hardware specs.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm009-l04',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Network Throughput & Unit Cancellation',
    prompt:
      'A server application logs telemetry events. Each event payload is exactly 500 bytes. The server transmits 4,000 events every second across a network pipe. What is the minimum network bandwidth required, expressed in Megabits per second (Mbps)?',
    options: [
      {
        id: 'opt-a',
        text: '2.0 Mbps',
        isCorrect: false,
        explanation:
          'Incorrect. 500 bytes * 4,000 events = 2,000,000 bytes/sec = 2.0 Megabytes/sec (MB/s). But network bandwidth is measured in Megabits per second (Mbps), requiring multiplication by 8.',
      },
      {
        id: 'opt-b',
        text: '16.0 Mbps',
        isCorrect: true,
        explanation:
          'Correct! 500 bytes * 4,000 = 2,000,000 bytes/sec (2 MB/s). Multiply by 8 bits per byte: 2,000,000 * 8 = 16,000,000 bits/sec = 16.0 Mbps.',
      },
      {
        id: 'opt-c',
        text: '16,000 Mbps',
        isCorrect: false,
        explanation:
          'Incorrect. You computed 16,000,000 bits/sec, which is 16 Mbps, not 16,000 Mbps (an off-by-1,000 magnitude error).',
      },
      {
        id: 'opt-d',
        text: '1.91 Mbps',
        isCorrect: false,
        explanation:
          'Incorrect. This inappropriately divides by 1,024^2 for binary mebibytes without converting bytes to bits.',
      },
    ],
    hint: 'First find the total bytes per second: 500 bytes * 4,000 events. Then convert bytes to bits by multiplying by 8, and finally convert bits to Megabits (1,000,000 bits).',
    evidenceNote:
      'Verifies the learner accurately applies the 8:1 byte-to-bit conversion and SI prefix scale.',
    version: '1.0.0',
    answerKeyRevision: 'cm009-l04-chk-v1',
  },

  independentPractice: {
    id: 'prac-cm009-l04',
    title: 'Independent Practice: Video Stream Storage Sizing & Order-of-Magnitude Audit',
    scenario:
      'A campus security operations team plans to archive video feeds from 10 high-definition cameras continuously for 30 days. Each camera stream produces an average bitrate of 4.0 Mbps (Megabits per second). The storage vendor quotes a 12 Terabyte (12 TB decimal, $12 \\times 10^{12}$ bytes) storage array.',
    prompt:
      'Determine whether the 12 TB storage array is sufficient to retain 30 days of continuous footage from all 10 cameras, and identify the required storage in Terabytes (TB, decimal).',
    options: [
      {
        id: 'opt-prac-a',
        text: 'Insufficient: The streams require approximately 129.6 TB of storage.',
        isCorrect: true,
        explanation:
          'Correct! Total bitrate = 10 cameras * 4.0 Mbps = 40 Mbps = 5 Megabytes/second (MB/s). Over 30 days: 30 * 86,400 seconds = 2,592,000 seconds. Total data = 5 MB/s * 2,592,000 s = 12,960,000 MB = 12,960 GB = 12.96 TB. Wait! Notice that 10 * 4 = 40 Mbps. 40 / 8 = 5 MB/s. 5 * 2,592,000 = 12,960,000 MB = 12.96 TB. Thus 12.96 TB exceeds the 12 TB drive by nearly 1 TB!',
      },
      {
        id: 'opt-prac-b',
        text: 'Sufficient: The streams require only 1.296 TB of storage.',
        isCorrect: false,
        explanation:
          'Incorrect. Off-by-10 magnitude error from dropping one camera or mishandling the second-to-day conversion factor.',
      },
      {
        id: 'opt-prac-c',
        text: 'Sufficient: The streams require exactly 10.36 TB of storage.',
        isCorrect: false,
        explanation:
          'Incorrect. This calculation omitted the 8:1 bit-to-byte division and incorrectly divided by 10.',
      },
      {
        id: 'opt-prac-d',
        text: 'Insufficient: The streams require approximately 103.68 TB of storage.',
        isCorrect: false,
        explanation:
          'Incorrect. This failed to divide the 40 Mbps bitstream by 8 bits per byte, calculating in bits instead of bytes.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Multiplies individual camera stream bitrate by total number of cameras (10 * 4 = 40 Mbps).',
        'Converts network bitrate to byte storage rate using 8 bits per byte (40 Mbps / 8 = 5 MB/s).',
        'Computes total seconds across 30 days (30 * 24 * 3600 = 2,592,000 seconds).',
        'Multiplies rate by duration (5 MB/s * 2,592,000 s = 12,960,000 MB = 12.96 TB) and correctly concludes 12.96 TB > 12 TB.',
      ],
      evidenceMethod: 'algebraic_step_audit',
      targetDepth: 'Applied system capacity sizing with strict unit cancellation',
    },
    evidenceNote:
      'Assesses multi-step dimensional conversion spanning stream rates, duration, and aggregate storage capacity.',
    version: '1.0.0',
    rubricRevision: 'cm009-l04-prac-v1',
  },

  recap: {
    summaryPoints: [
      'The factor-label method ensures units cancel algebraically like numbers, preventing inverse conversions.',
      'Always distinguish lowercase "b" (bits, used for network transmission) from uppercase "B" (bytes, used for storage). 1 byte = 8 bits.',
      'Decimal prefixes (KB, MB, GB) scale by powers of 10 ($10^3, 10^6, 10^9$). Binary IEC prefixes (KiB, MiB, GiB) scale by powers of 2 ($2^{10}, 2^{20}, 2^{30}$).',
      'Use Fermi order-of-magnitude estimations as an automatic mental sanity check before trusting complex calculations.',
    ],
    deliberatePracticePrompt:
      'Look at your computer storage settings. Check the advertised disk capacity on your machine vs what the operating system reports. Calculate the theoretical ratio (10^9 / 1024^3 for GB, or 10^12 / 1024^4 for TB) and verify the difference.',
    nextSuggestedOutcome: {
      id: 'CM-010-L01',
      title: 'Solve single-variable and simultaneous equations',
      status: 'published',
    },
  },
}
