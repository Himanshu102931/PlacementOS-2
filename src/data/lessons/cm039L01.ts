import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM039_L01: LessonDefinition = {
  metadata: {
    id: 'CM-039-L01',
    moduleId: 'CM-039',
    moduleTitle: 'Computer representation',
    competencyId: 'CS-01',
    competencyTitle: 'Represent numbers and text as bits and bytes',
    title: 'Representing Numbers and Text as Bits and Bytes',
    family: 'CS-Core',
    level: 'Absolute Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-001',
        title: 'Basic computational numeracy',
        status: 'satisfied',
        detail: 'Understanding base-10 place value and powers of two.',
      },
    ],
    learningObjectives: [
      'Define a bit as a binary state (0 or 1) and a byte as an 8-bit group capable of representing 256 discrete states.',
      'Convert positive integers between base-10 decimal and base-2 binary using positional place values.',
      'Explain the relationship between binary and hexadecimal (base-16) nibbles (4 bits = 1 hex digit).',
      'Explain character encoding standards, contrasting 7-bit ASCII with universal, variable-width UTF-8.',
      'Recognize how data types determine whether a raw byte sequence represents an integer, an instruction, or a character.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm039l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-039-L01',
      sourceDocumentRef: 'docs/research-baseline/02_SPECIFICATIONS/data/CURRICULUM_427_LEAF_OUTLINES.csv',
      authoringMethod: 'structured_manual',
      license: 'CC-BY-4.0 (Original Educational Material)',
      rightsAttribution: 'PlacementOS Curriculum Working Group',
    },
    lastReviewed: '2026-11-03',
    author: 'PlacementOS Curriculum Working Group',
    license: 'CC-BY-4.0 (Original Educational Material)',
    references: [
      {
        title: 'Computer Systems: A Programmer\'s Perspective (Bryant & O\'Hallaron)',
        url: 'https://csapp.cs.cmu.edu/',
        note: 'Chapter 2: Representing and Manipulating Information (Information Storage, Integer Representations).',
      },
      {
        title: 'The Unicode Standard: Character Encoding Concepts (Unicode Consortium)',
        url: 'https://www.unicode.org/standard/principles.html',
        note: 'Definitions of character sets, code points, UTF-8 encoding rules, and ASCII backward compatibility.',
      },
    ],
  },

  epigraph: {
    quote: 'At the bottom of all computing lies a switch: off or on. From that singular simplicity, all human knowledge is encoded.',
    citation: 'Elements of Computing Systems',
  },

  why: {
    context:
      'Computers do not understand letters, photos, videos, or numbers. At the physical hardware level, computers are arrays of microscopic electronic switches (transistors) that can only store high or low voltage states. All digital information is an illusion built on bits and bytes.',
    importance:
      'Understanding binary representation and text encoding is essential for systems programming, networking, data compression, cryptography, and debugging character corruption (such as "mojibake" or broken UTF-8 strings).',
    successCriteria: [
      'Convert an 8-bit binary string into its decimal number equivalent.',
      'Convert an unsigned integer from 0 to 255 into an 8-bit binary pattern.',
      'Explain why ASCII is insufficient for international languages and how UTF-8 solves this.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Understanding powers of two: $2^0=1, 2^1=2, 2^2=4, 2^3=8, 2^4=16, 2^5=32, 2^6=64, 2^7=128$.',
      'Basic positional place value in standard decimal (base-10).',
    ],
    reassurance:
      'Binary is just like standard counting, but instead of ten digits (0-9), you only have two (0 and 1). The rules of place value work identically.',
  },

  sections: [
    {
      id: 'sec-bits-and-bytes',
      title: '1. Bits, Bytes, and Positional Base-2',
      lead: 'A bit is the smallest atom of information; a byte is the standard unit of addressable memory.',
      paragraphs: [
        'A **bit** (binary digit) holds one of two binary values: `0` or `1`. A group of 8 bits is called a **byte**.',
        'With 8 bits, there are $2^8 = 256$ possible unique combinations (ranging from `00000000` to `11111111`). When interpreted as an unsigned integer, a byte can represent any whole number from `0` to `255`.',
        '**Positional Place Values in an 8-Bit Byte**:\nEach bit position represents an increasing power of 2 from right (least significant) to left (most significant):\n- Bit 7: $2^7 = 128$\n- Bit 6: $2^6 = 64$\n- Bit 5: $2^5 = 32$\n- Bit 4: $2^4 = 16$\n- Bit 3: $2^3 = 8$\n- Bit 2: $2^2 = 4$\n- Bit 1: $2^1 = 2$\n- Bit 0: $2^0 = 1$\nTo find the decimal value, add up the place values where the bit is `1`.\nExample: `00101010` = 32 + 8 + 2 = `42`.',
      ],
      keyTerms: [
        {
          term: 'Bit',
          definition: 'A binary digit, the fundamental unit of digital information, representing 0 or 1.',
        },
        {
          term: 'Byte',
          definition: 'A sequence of 8 bits, capable of representing 256 distinct values, typically the smallest addressable unit of computer memory.',
        },
        {
          term: 'Positional Notation',
          definition: 'A numerical system where the value of a digit depends on its position within the number.',
        },
      ],
    },
    {
      id: 'sec-hexadecimal-notation',
      title: '2. Hexadecimal: Shorthand for Binary',
      lead: 'Writing long sequences of 1s and 0s is tedious and error-prone; hexadecimal provides a clean human-readable representation.',
      paragraphs: [
        '**Hexadecimal (Base 16)** uses 16 symbols: `0-9` and letters `A-F` (where A=10, B=11, C=12, D=13, E=14, F=15).\nBecause $16 = 2^4$, exactly **4 bits** (called a **nibble**) correspond to one hexadecimal digit.',
        'An 8-bit byte can always be represented by exactly **two hexadecimal digits**:\n- `0000 0000` = `0x00` (decimal 0)\n- `0010 1010` = `0x2A` (decimal 42: 2 * 16 + 10 = 42)\n- `1111 1111` = `0xFF` (decimal 255: 15 * 16 + 15 = 255)\nYou see hexadecimal everywhere in computing: web CSS color codes (`#FF5733`), memory addresses, and MAC addresses.',
      ],
      keyTerms: [
        {
          term: 'Hexadecimal (Base-16)',
          definition: 'A base-16 numbering system using digits 0-9 and letters A-F, where each digit represents exactly 4 binary bits.',
        },
        {
          term: 'Nibble',
          definition: 'A four-bit aggregation, equal to half of a byte or one hexadecimal digit.',
        },
      ],
    },
    {
      id: 'sec-text-encoding-ascii-utf8',
      title: '3. Encoding Text: ASCII vs. Unicode UTF-8',
      lead: 'Computers do not store letters; they store numbers mapped to letters via agreed encoding tables.',
      paragraphs: [
        "To store text, early computer scientists established **ASCII (American Standard Code for Information Interchange)** in 1963. ASCII assigns 7-bit numbers (0 to 127) to English letters, numbers, and basic punctuation:\n- `'A'` is code `65` (`01000001` in binary)\n- `'B'` is code `66`\n- `'a'` is code `97` (`01100001` in binary)\n- `'0'` (the character zero) is code `48`",
        '**The Limitation of ASCII**: With only 128 codes, ASCII cannot represent accented letters, Devanagari, Arabic, Chinese characters, or emojis. In the early days, each region invented incompatible 8-bit code pages, causing text corruption across borders.',
        '**The Modern Solution: Unicode and UTF-8**:\n- **Unicode** is a universal catalog assigning a unique number (called a code point) to every character in every human language.\n- **UTF-8** is a variable-length encoding format that encodes Unicode characters into 1 to 4 bytes.\n- Standard ASCII characters use only 1 byte in UTF-8, making UTF-8 100% backward-compatible with legacy ASCII. Non-Latin characters and emojis use 2, 3, or 4 bytes.',
      ],
      keyTerms: [
        {
          term: 'ASCII',
          definition: 'A 7-bit character encoding standard defining 128 characters for English letters, digits, and control codes.',
        },
        {
          term: 'Unicode',
          definition: 'A universal character set standard mapping over 149,000 characters from all writing systems and emojis to unique numeric code points.',
        },
        {
          term: 'UTF-8',
          definition: 'A dominant variable-width encoding format that represents Unicode code points using 1 to 4 eight-bit bytes, fully backward-compatible with ASCII.',
        },
      ],
    },
  ],

  diagram: {
    id: 'dia-cm039l01-byte-breakdown',
    title: 'Anatomy of an 8-Bit Byte (Representing Decimal 42)',
    type: 'ascii-flow',
    content: `
Bit Position:     [7]   [6]   [5]   [4]   [3]   [2]   [1]   [0]
Place Value:      128    64    32    16     8     4     2     1
Bit Value:         0     0     1     0     1     0     1     0

Sum Calculation:  (0*128) + (0*64) + (1*32) + (0*16) + (1*8) + (0*4) + (1*2) + (0*1)
                = 32 + 8 + 2
                = 42 (Decimal)

Hexadecimal:      [ 0 0 1 0 ]   [ 1 0 1 0 ]
                  Nibble 1 (2)  Nibble 2 (A)
                = 0x2A
ASCII Mapping:    Code 42 is the character '*' (Asterisk)
`,
    caption: 'Figure: How the raw binary pattern 00101010 maps to decimal 42, hex 0x2A, and ASCII character "*".',
  },

  workedExample: {
    id: 'ex-cm039l01-binary-decode',
    title: 'Worked Example: Decoding an 8-Bit Byte into Decimal and Hexadecimal',
    context: 'Parsing a raw network byte from a packet stream.',
    scenario: 'Decode the binary byte `00101010` into its decimal and hexadecimal representations.',
    steps: [
      {
        stepNumber: 1,
        title: 'Map Positional Place Values',
        action: 'Align the 8 bits against powers of 2 (128, 64, 32, 16, 8, 4, 2, 1).',
        explanation: 'Active bits (1) are at position 5 (32), position 3 (8), and position 1 (2).',
        codeOrStructure: '32 + 8 + 2',
        expectedOutcome: 'Active terms identified.',
      },
      {
        stepNumber: 2,
        title: 'Sum Place Values to Find Decimal',
        action: 'Compute arithmetic sum of active terms.',
        explanation: '32 + 8 + 2 = 42.',
        codeOrStructure: 'Decimal value = 42',
        expectedOutcome: 'Decimal integer 42 confirmed.',
      },
      {
        stepNumber: 3,
        title: 'Split into 4-Bit Nibbles for Hexadecimal',
        action: 'Partition byte: high nibble `0010` and low nibble `1010`.',
        explanation: 'High nibble `0010` = 2. Low nibble `1010` = 10, which is `A` in base-16.',
        codeOrStructure: 'High: 2, Low: A => 0x2A',
        expectedOutcome: 'Hexadecimal 0x2A confirmed.',
      },
    ],
    takeaway: 'Positional values provide direct conversion to decimal; grouping 4 bits yields hexadecimal digits instantly.',
  },

  misconceptions: [
    {
      id: 'misc-cm039l01-1',
      misconception: 'Computers store characters as visual letters or fonts.',
      reality: 'Computers only store binary numbers. An encoding table (like ASCII or UTF-8) maps the number to a character, and an OS font engine renders the glyph.',
      whyItMatters: 'Recognizing that text is numbers explains character encoding errors and encoding mismatches.',
    },
    {
      id: 'misc-cm039l01-2',
      misconception: 'A byte can represent numbers up to 256.',
      reality: 'With 8 bits, there are 256 distinct values, but counting starts from 0, so the maximum unsigned value is 255 (0 to 255).',
      whyItMatters: 'Off-by-one errors when sizing byte buffers lead to buffer overflows.',
    },
    {
      id: 'misc-cm039l01-3',
      misconception: 'UTF-8 is inefficient because Unicode characters can take up to 4 bytes.',
      reality: 'UTF-8 is variable-width: standard ASCII English text uses exactly 1 byte per character, maintaining 100% space efficiency and backward compatibility.',
      whyItMatters: 'UTF-8 is the universal standard for web and systems data.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm039-l01',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-03',
    title: 'Guided Understanding Check: Positional Binary Conversion',
    prompt: 'What decimal number is represented by the 8-bit binary pattern `00010101`?',
    options: [
      {
        id: 'opt-a',
        text: '21',
        isCorrect: true,
        explanation: 'Correct! Place values with 1s: bit 4 (16) + bit 2 (4) + bit 0 (1) = 16 + 4 + 1 = 21.',
      },
      {
        id: 'opt-b',
        text: '15',
        isCorrect: false,
        explanation: 'Incorrect: 15 in binary is 00001111 (8 + 4 + 2 + 1).',
      },
      {
        id: 'opt-c',
        text: '42',
        isCorrect: false,
        explanation: 'Incorrect: 42 is 00101010.',
      },
      {
        id: 'opt-d',
        text: '25',
        isCorrect: false,
        explanation: 'Incorrect: 25 would be 16 + 8 + 1 (00011001).',
      },
    ],
    hint: 'Add the place values for the active bits: 16, 4, and 1.',
    evidenceNote:
      'Educational Check: Formative self-check evaluated in memory for immediate feedback. Does not award persistent mastery credit or modify stored evidence.',
  },



  independentPractice: {
    id: 'prac-cm039l01-1',
    rubricRevision: '2026-11-03',
    title: 'Independent Practice: Binary Conversion and Hex Encoding',
    scenario:
      'A network packet header specifies an 8-bit flag field with decimal value `195`.\n\nConvert `195` into its exact 8-bit binary pattern, and then convert that binary pattern into a two-digit hexadecimal representation.',
    codeSnippet: 'Decimal: 195\nTarget 1: 8-bit binary pattern\nTarget 2: Hexadecimal string (0x..)',
    prompt:
      'Identify the correct binary and hexadecimal representations of decimal 195.',
    options: [
      {
        id: 'p-opt-a',
        text: 'Binary: `11000011`, Hex: `0xC3`',
        isCorrect: true,
        explanation:
          'Correct! Decomposing 195 into powers of 2:\n195 = 128 + 64 + 2 + 1.\nBits at positions 7, 6, 1, 0 are 1 => `11000011`.\nHigh nibble: `1100` = 8 + 4 = 12 = `C`.\nLow nibble: `0011` = 2 + 1 = 3 = `3`.\nHex representation: `0xC3`.',
      },
      {
        id: 'p-opt-b',
        text: 'Binary: `10100011`, Hex: `0xA3`',
        isCorrect: false,
        explanation:
          'Incorrect: 10100011 represents 128 + 32 + 2 + 1 = 163, not 195.',
      },
      {
        id: 'p-opt-c',
        text: 'Binary: `11110000`, Hex: `0xF0`',
        isCorrect: false,
        explanation:
          'Incorrect: 11110000 represents 240, not 195.',
      },
      {
        id: 'p-opt-d',
        text: 'Binary: `11000101`, Hex: `0xC5`',
        isCorrect: false,
        explanation:
          'Incorrect: 11000101 represents 128 + 64 + 4 + 1 = 197, not 195.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Decomposes decimal 195 into binary place values: 128 + 64 + 2 + 1 = 195.',
        'Constructs valid 8-bit binary string: 11000011.',
        'Partitions byte into two 4-bit nibbles (1100 and 0011) and converts to hexadecimal digits C and 3.',
      ],
      evidenceMethod: 'Unfamiliar worked response with conceptual justification rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Educational Practice: Evaluated in memory for learner self-reflection. Verified independent evidence is recorded through persistent local events in later milestones.',
  },

  recap: {
    summaryPoints: [
      'A bit is 0 or 1; a byte is 8 bits representing 256 states (0 to 255 unsigned).',
      'Binary uses base-2 positional notation with place values $128, 64, 32, 16, 8, 4, 2, 1$.',
      'Hexadecimal (base-16) groups 4 bits into 1 hex digit (0-9, A-F); 1 byte = 2 hex digits.',
      'ASCII maps 128 English characters to 7-bit numbers (\'A\' = 65).',
      'UTF-8 is the universal standard for text, encoding all Unicode characters in 1 to 4 bytes while remaining backward-compatible with ASCII.',
    ],
    deliberatePracticePrompt:
      'Convert your age or birth date day into an 8-bit binary number on paper. Verify your answer by adding the active power-of-two place values.',
    nextSuggestedOutcome: {
      id: 'CM-056-L01',
      title: 'Compare core data structure operations and costs',
      status: 'Published Lesson',
    },
  },
}
