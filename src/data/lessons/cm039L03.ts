import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM039_L03: LessonDefinition = {
  metadata: {
    id: 'CM-039-L03',
    moduleId: 'CM-039',
    moduleTitle: 'Computer representation',
    competencyId: 'CS-01',
    competencyTitle: 'Convert storage units and reason about encoding',
    title: 'Binary Data Representation, Character Encodings, and Storage Conversion',
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-039-L01',
        title: 'Operating system principles and processes',
        status: 'satisfied',
        detail: 'Binary bit representations and hex values.',
      },
      {
        id: 'CM-009-L04',
        title: 'Convert units and check magnitude',
        status: 'satisfied',
        detail: 'Bits, bytes, and metric vs binary storage prefixes.',
      },
    ],
    learningObjectives: [
      'Convert values fluently between binary (base 2), decimal (base 10), and hexadecimal (base 16) representations.',
      'Trace the historical evolution of character encodings from 7-bit ASCII to ISO-8859 and the universal Unicode code point standard.',
      'Explain the variable-width UTF-8 encoding scheme, demonstrating backward compatibility with ASCII and calculating byte footprints (1 to 4 bytes).',
      'Diagnose character corruption (mojibake) and buffer overflow vulnerabilities resulting from conflating character counts with byte counts.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm039l03-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-039-L03',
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
        title: 'The Unicode Standard, Version 15.0',
        url: 'https://www.unicode.org/versions/Unicode15.0.0/',
        note: 'Official specification of Unicode code points, UTF-8, UTF-16, and UTF-32.',
      },
      {
        title: 'Joel Spolsky: The Absolute Minimum Every Software Developer Absolutely, Positively Must Know About Unicode and Character Sets',
        url: 'https://www.joelonsoftware.com/2003/10/08/the-absolute-minimum-every-software-developer-absolutely-positively-must-know-about-unicode-and-character-sets-no-excuses/',
        note: 'The seminal essay on character encoding for software engineers.',
      },
    ],
  },

  epigraph: {
    quote: 'There ain\'t no such thing as plain text. Every string of bytes stored on a disk or transmitted across a wire has meaning only when paired with an encoding.',
    citation: 'Joel Spolsky',
  },

  why: {
    context:
      'Computers only store zeros and ones (bits). They have no concept of the letter "A", a rupee sign "₹", or a rocket emoji "🚀". Early software developers assumed 1 character = 1 byte, creating a legacy of broken databases, garbled text ("mojibake" like `Ã©` instead of `é`), and severe buffer overflow security vulnerabilities.',
    importance:
      'Modern software is global. Every web API, mobile app, and database interacts with international Unicode text. Sizing database columns, allocating memory buffers, and avoiding string truncation requires mastery of character encodings.',
    successCriteria: [
      'Convert 4-bit binary nibbles directly into hexadecimal characters (e.g., `1010` -> `A`).',
      'Explain why UTF-8 is the dominant web encoding standard.',
      'Calculate the byte size of a multilingual string in UTF-8 (recognizing that 1 character does NOT equal 1 byte).',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Bits (b) and Bytes (B) from CM-009-L04.',
      'Binary positional values ($2^0, 2^1, 2^2, 2^3, \\dots$) from CM-039-L01.',
    ],
    reassurance:
      'Character encoding is completely logical. It is simply a dictionary that maps abstract numbers (code points) to sequences of binary bytes.',
  },

  sections: [
    {
      id: 'sec-bases-hex',
      title: 'Positional Bases: Binary, Decimal, and Hexadecimal',
      lead:
        'Hexadecimal is programmer shorthand for binary. Exactly four binary bits correspond to one hexadecimal digit.',
      paragraphs: [
        'A single byte consists of 8 bits. Writing raw binary numbers like `11011010` is visually taxing and prone to transcription errors. Hexadecimal (base 16) solves this elegantly because $16 = 2^4$.',
        'Base 16 uses 16 symbols: $0$ through $9$, followed by $A$ (10), $B$ (11), $C$ (12), $D$ (13), $E$ (14), and $F$ (15). A group of 4 bits is called a **nibble**. Because a nibble can represent $2^4 = 16$ unique values ($0000$ to $1111$), every nibble maps exactly to one hex digit:\n- `0000` = `0`, `0001` = `1`, `0010` = `2`, ..., `1010` = `A`, `1111` = `F`.',
        'An 8-bit byte is represented by exactly two hexadecimal digits prefixed with `0x`. For example, `0xFF` represents `1111 1111` in binary ($255$ in decimal). `0x1A` represents `0001 1010` ($16 + 10 = 26$).',
      ],
      codeBlocks: [
        {
          language: 'python',
          caption: 'Converting between bases in Python',
          code: `# Decimal, binary, and hex literals
val = 255
print(bin(val))  # '0b11111111'
print(hex(val))  # '0xff'

# Parsing hex strings
byte_val = int("1A", 16)
print(byte_val)  # 26 (1*16 + 10)`,
          expectedOutput: "0b11111111\n0xff\n26",
        },
      ],
    },
    {
      id: 'sec-ascii-to-unicode',
      title: 'From ASCII to the Universal Unicode Standard',
      lead:
        'Computers started with English-only 7-bit ASCII before unifying all world languages under Unicode.',
      paragraphs: [
        'In 1963, the American Standard Code for Information Interchange (**ASCII**) was standardized using 7 bits ($2^7 = 128$ code points). Values 0 to 31 were control codes (`\\n`, `\\t`, bell), and values 32 to 126 encoded the English alphabet, digits, and basic punctuation (`\'A\' = 65 = 0x41`, `\'a\' = 97 = 0x61`, `\'0\' = 48 = 0x30`).',
        'As computers spread globally, 128 characters proved insufficient. Vendors added the 8th bit ($128 - 255$, "Extended ASCII"), creating dozens of conflicting **Code Pages** (e.g. Windows-1252, ISO-8859-1). A byte like `0xE9` meant `é` in French, but a Cyrillic letter in Russian. Opening a document across systems resulted in **Mojibake** (garbled nonsense text).',
        '**The Unicode Solution**: Founded in 1991, the Unicode Consortium created a single global character set assigning every character, symbol, and emoji a unique integer called a **Code Point**, written conventionally as `U+XXXX` (e.g., `A` is `U+0041`, `€` is `U+20AC`, `🚀` is `U+1F680`). Unicode has over 1.1 million code points.',
      ],
    },
    {
      id: 'sec-utf8-scheme',
      title: 'UTF-8: The Variable-Width Standard of the Internet',
      lead:
        'Unicode defines the numbers (code points); UTF-8 defines how those numbers are packed into bytes on disk.',
      paragraphs: [
        'Invented by Ken Thompson and Rob Pike in 1992, **UTF-8** is a variable-length encoding that uses between 1 and 4 bytes per code point:\n1. **1-Byte Sequence (U+0000 to U+007F)**: Standard ASCII characters are encoded using exactly 1 byte starting with a `0` bit (`0xxxxxxx`). It is 100% backward-compatible with legacy ASCII!\n2. **2-Byte Sequence (U+0080 to U+07FF)**: Latin with accents, Greek, Cyrillic, Hebrew, Arabic (`110xxxxx 10xxxxxx`).\n3. **3-Byte Sequence (U+0800 to U+FFFF)**: Devanagari (Hindi/Sanskrit), Chinese, Japanese, Korean, symbols (`1110xxxx 10xxxxxx 10xxxxxx`).\n4. **4-Byte Sequence (U+10000 to U+10FFFF)**: Emojis, historic scripts, mathematical symbols (`11110xxx 10xxxxxx 10xxxxxx 10xxxxxx`).',
        'Continuation bytes always start with `10xxxxxx`. This self-synchronizing design ensures a parser never confuses a continuation byte with the start of a character, even if data is corrupted mid-stream.',
      ],
      tables: [
        {
          id: 'tbl-utf8-footprints',
          caption: 'Representative UTF-8 Byte Footprint Examples',
          headers: ['Character', 'Unicode Code Point', 'UTF-8 Hex Bytes', 'Byte Count'],
          rows: [
            ['"A"', 'U+0041', '0x41', '1 byte (Standard ASCII)'],
            ['"9"', 'U+0039', '0x39', '1 byte (Standard ASCII)'],
            ['"é"', 'U+00E9', '0xC3 0xA9', '2 bytes (Latin Extended)'],
            ['"₹" (Rupee)', 'U+20B9', '0xE2 0x82 0xB9', '3 bytes (Currency Symbol)'],
            ['"日" (Sun/Day)', 'U+65E5', '0xE6 0x97 0xA5', '3 bytes (CJK Ideograph)'],
            ['"🚀" (Rocket)', 'U+1F680', '0xF0 0x9F 0x9A 0x80', '4 bytes (Emoji)'],
          ],
        },
      ],
    },
    {
      id: 'sec-char-vs-byte',
      title: 'The Golden Invariant: Length in Characters != Size in Bytes',
      lead:
        'In modern software engineering, you must never assume `string.length` equals the number of bytes.',
      paragraphs: [
        'Consider the string `"Hello 🚀"`. It has 7 characters (5 letters + 1 space + 1 emoji). But in UTF-8 storage:\n- "Hello " = 6 characters $\\times$ 1 byte = 6 bytes.\n- "🚀" = 1 emoji $\\times$ 4 bytes = 4 bytes.\n- Total size = $6 + 4 = 10\\text{ bytes}$!',
        'If a database column is declared as `VARCHAR(7)` in a system that enforces byte limits, storing `"Hello 🚀"` triggers a database overflow exception or silently truncates the emoji, corrupting the data.',
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm039-l03',
    title: 'Calculating Database Storage Sizing for Multilingual User Profiles',
    context:
      'A software engineer is designing an international user profile table in PostgreSQL storing user display names. Product specs require supporting up to 20 characters in any world language or emoji set.',
    scenario:
      'Calculate the maximum memory buffer allocation required in bytes to safely store a 20-character display name encoded in UTF-8 without truncation.',
    steps: [
      {
        stepNumber: 1,
        title: 'Determine the maximum bytes per character in UTF-8',
        action: 'Inspect the UTF-8 specification upper bound.',
        explanation:
          'UTF-8 encodes code points in 1, 2, 3, or 4 bytes. In the worst-case scenario, every character in the 20-character string could be a 4-byte character (such as emojis or rare historical glyphs).',
        expectedOutcome: 'Worst-case footprint = 4 bytes / character.',
      },
      {
        stepNumber: 2,
        title: 'Calculate maximum raw payload bytes',
        action: 'Multiply character limit by maximum bytes per character.',
        explanation: '$20\\text{ characters} \\times 4\\text{ bytes/character} = 80\\text{ bytes}$.',
        codeOrStructure: '20 chars * 4 bytes/char = 80 bytes',
        expectedOutcome: 'Maximum text payload is 80 bytes.',
      },
      {
        stepNumber: 3,
        title: 'Account for string termination in C / lower-level memory buffers',
        action: 'Add 1 byte for the null terminator (`\\0`) if allocating a C string buffer.',
        explanation: 'In low-level runtimes or C extensions, strings require an 81-byte buffer (`80 + 1`).',
        codeOrStructure: 'Buffer size = 80 + 1 = 81 bytes',
        expectedOutcome: 'Memory buffer sized safely to 81 bytes.',
      },
    ],
    takeaway:
      'Always size memory buffers and network payloads using the 4-byte worst-case multiplier for UTF-8 when character content is arbitrary user input.',
  },

  misconceptions: [
    {
      id: 'misc-cm039-l03-1',
      misconception: 'All characters in a string occupy 1 byte of memory.',
      reality:
        'In UTF-8, only the 128 basic ASCII characters occupy 1 byte. Accented letters, non-Latin scripts, currency symbols, and emojis occupy 2, 3, or 4 bytes each.',
      whyItMatters:
        'Assuming 1 character = 1 byte causes buffer overflows, truncated names, and database insert rejections.',
    },
    {
      id: 'misc-cm039-l03-2',
      misconception: 'Hexadecimal numbers are a different kind of data from binary.',
      reality:
        'Hexadecimal is simply a human-readable notation for binary bit sequences. 0xA is the exact same electrical pattern as 0b1010; the computer stores them identically.',
      whyItMatters:
        'Understanding that hex is just compact binary makes reading memory dumps and color codes (e.g. #FF0000) second nature.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm039-l03',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Binary, Hex, and UTF-8 Byte Sizing',
    prompt:
      '1. Convert the binary byte `1011 0100` into hexadecimal.\n2. In UTF-8, how many total bytes are required to store the string `"Code ₹"` (4 ASCII letters, 1 space, and the Rupee symbol `₹` which is code point `U+20B9` in the 3-byte range)?',
    options: [
      {
        id: 'opt-a',
        text: '`0xB4`; 8 bytes',
        isCorrect: true,
        explanation:
          'Correct! Nibble 1: 1011 = 8 + 2 + 1 = 11 = B. Nibble 2: 0100 = 4. Hex: 0xB4. For "Code ₹": "Code " = 5 ASCII chars * 1 byte = 5 bytes. "₹" is in the 3-byte range (U+0800 to U+FFFF) = 3 bytes. Total bytes = 5 + 3 = 8 bytes.',
      },
      {
        id: 'opt-b',
        text: '`0xA4`; 6 bytes',
        isCorrect: false,
        explanation:
          'Incorrect. 1011 is 11 (B), not 10 (A). "Code ₹" has 6 characters, but the Rupee symbol takes 3 bytes in UTF-8, not 1.',
      },
      {
        id: 'opt-c',
        text: '`0xB4`; 6 bytes',
        isCorrect: false,
        explanation:
          'Incorrect. Hex conversion is correct, but assuming 6 bytes forgets that ₹ requires 3 bytes in UTF-8.',
      },
      {
        id: 'opt-d',
        text: '`0xC4`; 9 bytes',
        isCorrect: false,
        explanation:
          'Incorrect. 1011 is B, not C (which is 1100).',
      },
    ],
    hint: 'Convert each 4-bit nibble separately (1011 is 11, which is B; 0100 is 4). For the string, count ASCII characters at 1 byte each and add 3 bytes for the Rupee symbol.',
    evidenceNote:
      'Verifies the learner converts binary to hex and computes variable-length UTF-8 byte sizes.',
    version: '1.0.0',
    answerKeyRevision: 'cm039-l03-chk-v1',
  },

  independentPractice: {
    id: 'prac-cm039-l03',
    title: 'Independent Practice: SMS Message Segmentation and Byte Length Audit',
    scenario:
      'Standard SMS mobile gateways permit 160 characters per message when using 7-bit GSM encoding. However, the moment a single non-GSM character (such as an accented character or emoji like `🎉`) is included, the carrier automatically switches to UTF-16 encoding where each character consumes 2 bytes, reducing the single-message limit to 70 characters.',
    prompt:
      'An automated marketing service attempts to send the text message: `"Congratulations on your placement! 🎉"`. What is the character length, and how many SMS segments will be billed by the carrier under the 70-character Unicode threshold?',
    options: [
      {
        id: 'opt-prac-a',
        text: '34 characters; 1 SMS segment (because 34 <= 70)',
        isCorrect: true,
        explanation:
          'Correct! The message length is 33 ASCII characters + 1 emoji = 34 characters. Because it contains the emoji 🎉, the encoding switches to Unicode (70-character limit). Since 34 <= 70, it fits comfortably within a single SMS segment.',
      },
      {
        id: 'opt-prac-b',
        text: '34 characters; 2 SMS segments (because the emoji exceeds 160 characters)',
        isCorrect: false,
        explanation:
          'Incorrect. 34 characters is well under the 70-character Unicode threshold.',
      },
      {
        id: 'opt-prac-c',
        text: '37 characters; 1 SMS segment',
        isCorrect: false,
        explanation:
          'Incorrect. Counting characters in the string gives 34, not 37.',
      },
      {
        id: 'opt-prac-d',
        text: '34 characters; 0 segments (emojis are blocked by SMS standards)',
        isCorrect: false,
        explanation:
          'Incorrect. Modern SMS networks support emojis natively via Unicode segmentation.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Accurately calculates string character length (34 characters).',
        'Recognizes that non-ASCII symbols trigger character limit reduction from 160 to 70.',
        'Determines that 34 characters <= 70 characters, requiring exactly 1 SMS segment.',
      ],
      evidenceMethod: 'character_encoding_audit',
      targetDepth: 'Applied reasoning about character sets and transmission encoding constraints',
    },
    evidenceNote:
      'Assesses independent calculation of character counts under variable encoding threshold rules.',
    version: '1.0.0',
    rubricRevision: 'cm039-l03-prac-v1',
  },

  recap: {
    summaryPoints: [
      'Hexadecimal (base 16) is compact binary shorthand: 4 bits (a nibble) maps directly to 1 hex digit (0-F).',
      'ASCII used 7 bits (128 characters) for English text; Unicode assigns a universal code point (U+XXXX) to over 1.1 million world characters.',
      'UTF-8 is the universal web standard: it encodes ASCII in 1 byte, European/Middle Eastern in 2 bytes, Asian scripts/symbols in 3 bytes, and emojis in 4 bytes.',
      'Never assume 1 character equals 1 byte. Always size memory buffers and database columns using byte lengths.',
    ],
    deliberatePracticePrompt:
      'In Python, test the byte length of different strings using `len("Hello".encode("utf-8"))` vs `len("🚀".encode("utf-8"))` vs `len("₹".encode("utf-8"))`. Compare the byte lengths to `len(string)`.',
    nextSuggestedOutcome: {
      id: 'CM-040-L01',
      title: 'Distinguish processes, threads and programs',
      status: 'published',
    },
  },
}
