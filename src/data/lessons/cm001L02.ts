import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM001_L02: LessonDefinition = {
  metadata: {
    id: 'CM-001-L02',
    moduleId: 'CM-001',
    moduleTitle: 'File and device literacy',
    competencyId: 'DIG-01',
    competencyTitle: 'Navigate files folders extensions downloads and safe backups',
    title: 'Filenames, Extensions, and File Types',
    family: 'Foundations',
    level: 'Absolute Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-001-L01',
        title: 'Locate and organize a project folder on a computer',
        status: 'satisfied',
        detail: 'Understanding files, folders, and project roots provides the context for examining individual file formats.',
      },
    ],
    learningObjectives: [
      'Distinguish between a file base name, its extension, and its actual underlying binary or text format.',
      'Identify common source code, document, media, archive, and executable extensions used in software engineering.',
      'Explain how operating systems associate file extensions with default applications and why extension hiding is dangerous.',
      'Detect misleading double extensions (such as document.pdf.exe) and safely inspect untrusted downloads without executing them.',
      'Explain why changing a file extension does not convert or re-encode the file contents.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm001l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-001-L02',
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
        title: 'RFC 2046: Multipurpose Internet Mail Extensions (MIME) Part Two: Media Types',
        url: 'https://datatracker.ietf.org/doc/html/rfc2046',
        note: 'Defines formal media types and format specifications across computer networks.',
      },
      {
        title: 'NIST Special Publication 800-83: Guide to Malware Incident Prevention and Handling',
        url: 'https://csrc.nist.gov/pubs/sp/800/83/r1/final',
        note: 'Analyzes executable extension obfuscation and user deception techniques.',
      },
      {
        title: 'Microsoft Support: Show or Hide File Name Extensions in Windows',
        url: 'https://support.microsoft.com/en-us/windows/common-file-name-extensions-in-windows-da4a429d-9e58-d318-a5f4-0e3674645c3b',
        note: 'Official guidance on displaying full file extensions in File Explorer.',
      },
    ],
  },

  epigraph: {
    quote: 'Never judge a file by its icon, nor its contents by its name.',
    citation: 'Systems Security Axiom',
  },

  why: {
    context:
      'In everyday computer use, operating systems hide file extensions to make interfaces look clean and consumer-friendly. An icon of a music note suggests an audio track, while an icon of a notebook suggests a text file. But in software engineering and systems administration, this surface-level illusion creates frequent bugs and severe security hazards.',
    importance:
      'Computer programs do not guess. A web browser cannot run a Python file disguised as an image, and a compiler will reject code with an incorrect suffix. More critically, attackers routinely disguise dangerous executable malware by naming files `invoice.pdf.exe` knowing that default operating system settings hide the trailing `.exe`. Understanding filenames, extensions, and actual file contents is essential to keeping your code working and your computer secure.',
    successCriteria: [
      'Separate any filename into its base name and extension.',
      'Configure operating system file managers to always display full file extensions.',
      'Explain the difference between renaming an extension and converting file data.',
      'Safely determine the true type of an unknown or suspicious file before opening it.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic familiarity with opening files and folders in a computer operating system.',
      'Completion of CM-001-L01 (Files, Folders, and Project Organization).',
      'No programming language experience required.',
    ],
    reassurance:
      'If you have ever wondered why a file failed to open after you changed its name or why an email attachment looked suspicious, this lesson explains exactly how the operating system connects filenames to program execution.',
  },

  sections: [
    {
      id: 'sec-anatomy',
      title: '1. The Anatomy of a Filename: Base Name vs. Extension',
      lead: 'A filename is composed of two primary parts separated by a dot: the base name and the extension.',
      paragraphs: [
        'Consider the file `portfolio_notes.txt`. The portion before the period (`portfolio_notes`) is the base name. Its purpose is human-readable identification: it tells you what the file contains or what project it belongs to.',
        'The period (`.`) acts as a delimiter, and the characters following the period (`txt`) represent the file extension. The extension acts as a compact label communicating the format of the file to the operating system and installed software.',
        'When you double-click a file in your operating system, the system does not analyze the bytes of the file immediately. Instead, it reads the extension, checks its internal registry of "file associations", and launches whichever default program is registered to handle that extension (such as Notepad for `.txt` or Adobe Acrobat for `.pdf`).',
      ],
      keyTerms: [
        {
          term: 'Base Name',
          definition: 'The primary human-readable name of a file prior to the final extension delimiter.',
        },
        {
          term: 'File Extension',
          definition: 'The suffix following the final period in a filename (e.g., .html, .py, .png) indicating its intended format.',
        },
        {
          term: 'File Association',
          definition: 'An operating system mapping that connects a specific file extension to a default application responsible for opening it.',
        },
      ],
    },
    {
      id: 'sec-byte-reality',
      title: '2. Extension vs. Format: The Byte Reality',
      lead: 'An extension is only a label; it does not dictate or alter the underlying bytes stored on disk.',
      paragraphs: [
        'A file on your storage drive is simply a sequence of binary bytes (ones and zeroes). An image format like PNG encodes pixel colors using deflate compression algorithms. A plain text file stores characters using ASCII or UTF-8 byte encodings.',
        'A common beginner misconception is that renaming a file changes its format. For example, if you rename `photograph.jpg` to `photograph.png`, you have NOT converted the image into a PNG! The file still contains JPEG-encoded data. You have merely placed a misleading label on the outside of the container.',
        'When an application attempts to open `photograph.png`, it expects PNG header structures. When it encounters raw JPEG bytes instead, it either throws an error ("Corrupt image format") or fails to render properly.',
      ],
      callout: {
        type: 'analogy',
        title: 'Analogy: The Relabeled Pantry Jar',
        content:
          'Imagine taking a glass jar full of white table salt and sticking a label on the front that reads "White Sugar". Changing the label took two seconds, but the physical crystals inside the jar remain sodium chloride (salt). When you pour it into your coffee expecting sugar, the result is completely ruined.',
        limitation:
          'In physical life, you can smell or taste the white powder before putting it in your food. In software, if a file labeled `statement.pdf` is actually an executable binary (`.exe`), double-clicking it immediately runs computer code on your CPU before you have any opportunity to inspect its contents.',
      },
    },
    {
      id: 'sec-common-extensions',
      title: '3. Common File Extensions in Software Development',
      lead: 'Software engineers work across distinct classes of file formats every day.',
      paragraphs: [
        'Each engineering domain uses specialized extensions to signal to compilers, bundlers, and editors how to interpret source files.',
        'Below is an essential reference table of common file extensions grouped by operational category:',
      ],
      tables: [
        {
          id: 'tbl-extensions-reference',
          caption: 'Essential Software Engineering File Extensions',
          headers: ['Category', 'Extensions', 'Description', 'Execution Nature'],
          rows: [
            ['Plain Text & Source Code', '.txt, .py, .js, .html, .css, .json, .md', 'Human-readable character text editable in any code editor.', 'Non-executable on its own; interpreted or parsed by software.'],
            ['Compiled & Direct Executables', '.exe, .bin, .app, .msi, .com', 'Machine code instructions executed directly by the CPU or OS loader.', 'DIRECTLY EXECUTABLE. High security sensitivity.'],
            ['Script & Command Files', '.sh, .bat, .cmd, .ps1', 'Sequences of terminal commands executed by an operating system shell.', 'EXECUTABLE BY SHELL. Can modify or delete files.'],
            ['Media & Raster Assets', '.png, .jpg, .svg, .webp, .mp3, .mp4', 'Encoded graphics, audio, or video used for user interfaces and content.', 'Data only. Read by media decoders; not directly executable.'],
            ['Archive & Compressed', '.zip, .tar.gz, .rar, .7z', 'Containers bundling multiple files and folders with lossless compression.', 'Container. Must be extracted before source files can be used.'],
          ],
        },
      ],
    },
    {
      id: 'sec-hidden-extensions',
      title: '4. The Security Danger of Hidden Extensions',
      lead: 'Default consumer operating system configurations frequently conceal the most important part of a filename.',
      paragraphs: [
        'By default, Microsoft Windows ships with an option enabled titled "Hide extensions for known file types". When this option is active, a file whose true name is `document.txt` appears on screen simply as `document`. The operating system assumes that showing the Notepad icon is sufficient.',
        'Attackers exploit this setting through a technique called Double Extension Spoofing. An attacker creates a dangerous program and names it `payroll_summary.pdf.exe`. They assign an icon resembling Adobe Acrobat to the executable.',
        'When an unsuspecting user with default settings views this file in their folder, Windows hides the trailing `.exe`. The user sees `payroll_summary.pdf` with a PDF icon! Believing they are opening a passive text document, they double-click it. The operating system executes the hidden `.exe` payload with full user privileges.',
      ],
      keyTerms: [
        {
          term: 'Double Extension Spoofing',
          definition: 'A social engineering tactic where an executable file is named with two extensions (e.g., file.txt.exe) to deceive users when extension hiding is enabled.',
        },
        {
          term: 'Executable Payload',
          definition: 'Binary machine code or script instructions designed to run actions on a computer operating system.',
        },
      ],
    },
    {
      id: 'sec-safe-inspection',
      title: '5. Safe Inspection of Unknown Files',
      lead: 'Professional developers always enable full extensions and inspect untrusted files safely.',
      paragraphs: [
        'The very first configuration step every software developer performs on a new machine is enabling full filename extensions:',
        'On Windows: Open File Explorer -> select "View" -> choose "Show" -> enable "File name extensions".',
        'On macOS: Open Finder -> Settings -> Advanced -> check "Show all filename extensions".',
        'When you receive an unfamiliar file from the Internet or an unknown sender, follow three golden safety rules:',
        '1. Never double-click an unknown file to discover what it is.',
        '2. Inspect the file properties (Right Click -> Properties / Get Info) to examine the official "Type of file" reported by the operating system metadata.',
        '3. If you must inspect text content, open your text editor first (such as VS Code or Notepad), and drag the file into the editor window. A text editor reads bytes as characters; it does NOT execute programs.',
      ],
    },
  ],

  technicalNotes: [
    {
      id: 'note-magic-numbers',
      number: '2.1',
      title: 'File Signatures (Magic Numbers)',
      content:
        'Professional operating systems and security tools verify file formats using "magic numbers"—fixed byte sequences at the very beginning of a file. For example, PDF files start with `%PDF-` (bytes `25 50 44 46`), while Windows executables start with `MZ` (bytes `4D 5A`). Even if a file is renamed `malware.jpg`, a security scanner reads the `MZ` signature and immediately detects the executable binary.',
    },
    {
      id: 'note-multiple-dots',
      number: '2.2',
      title: 'Legitimate Multi-Dot Filenames',
      content:
        'Multiple dots in filenames are not always malicious. In software engineering, compound extensions like `archive.tar.gz` (a tarball compressed with gzip), `bundle.min.js` (minified JavaScript), and `test.spec.ts` (TypeScript test suite) are standard industry conventions.',
    },
    {
      id: 'note-case-sensitivity',
      number: '2.3',
      title: 'Extension Case Sensitivity',
      content:
        'Windows and macOS default filesystems are case-insensitive (`index.HTML` is treated as `index.html`), but Linux servers are strictly case-sensitive. In web projects, always use strictly lowercase extensions (`.jpg`, `.html`, `.css`) to avoid broken links when deploying to production Linux servers.',
    },
  ],

  workedExample: {
    id: 'ex-double-extension-investigation',
    title: 'Worked Example: Unmasking a Spoofed Double-Extension File',
    context:
      'A teammate receives an email attachment named `student_roster.xlsx` and notices the icon looks slightly blurred.',
    scenario:
      'The file manager currently has extension hiding enabled. The file sits in the `Downloads/` directory.',
    steps: [
      {
        stepNumber: 1,
        title: 'Enabling Filename Extensions in the File Manager',
        action: 'In the Windows File Explorer ribbon, click View -> Show -> check "File name extensions".',
        explanation:
          'Instantly, the filename display refreshes. What previously appeared as `student_roster.xlsx` now reveals its true name: `student_roster.xlsx.exe`!',
        codeOrStructure: 'student_roster.xlsx  -->  student_roster.xlsx.exe',
        expectedOutcome: 'The hidden executable extension (.exe) is fully visible.',
      },
      {
        stepNumber: 2,
        title: 'Verifying Type in File Properties',
        action: 'Right-click `student_roster.xlsx.exe` and select Properties.',
        explanation:
          'Under the General tab, look at "Type of file". Instead of "Microsoft Excel Worksheet", the operating system reports "Application (.exe)".',
        codeOrStructure: 'Type of file: Application (.exe)\nDescription: Setup Launcher',
        expectedOutcome: 'Confirms that the file is an executable program, NOT an Excel spreadsheet.',
      },
      {
        stepNumber: 3,
        title: 'Safe Disposal without Execution',
        action: 'Select the file and press Shift+Delete to permanently remove it without double-clicking.',
        explanation:
          'Because the file was never double-clicked or opened with an application loader, the CPU never executed any instructions from the binary. The computer remains clean.',
        codeOrStructure: 'Action: Shift+Delete (Permanent deletion without launching)',
        expectedOutcome: 'Malicious payload deleted safely.',
      },
    ],
    takeaway:
      'Enabling file extensions permanently is the single most effective defense against double-extension social engineering attacks.',
  },

  misconceptions: [
    {
      id: 'misc-rename-conversion',
      misconception: 'Renaming photograph.jpg to photograph.png converts the image to PNG.',
      reality:
        'Renaming an extension changes only the file label and operating system association. The internal bytes remain JPEG. True format conversion requires an image processor or converter program that decodes the JPEG bytes and re-encodes them into PNG binary data.',
      whyItMatters:
        'Changing extensions causes browser image render failures, compiler syntax errors, and corrupted file reports.',
    },
    {
      id: 'misc-icon-truth',
      misconception: 'The icon next to a file proves what kind of file it is.',
      reality:
        'Icons can be arbitrarily embedded inside executable files. An attacker compiling a `.exe` file can embed a PDF icon, a Word document icon, or a folder icon into the binary.',
      whyItMatters:
        'Never trust an icon. Always look at the full filename extension and the official file properties reported by your operating system.',
    },
    {
      id: 'misc-all-dots-bad',
      misconception: 'Any file with more than one dot in its name is a virus.',
      reality:
        'Many legitimate engineering tools use compound dots: `styles.min.css` indicates minified CSS, `backup.tar.gz` indicates a compressed archive, and `app.test.js` indicates automated test code.',
      whyItMatters:
        'Look at the FINAL extension. If the final extension is `.exe`, `.bat`, `.cmd`, or `.sh` on a file you expected to be passive text or data, exercise extreme caution.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm001-l02',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-03',
    title: 'Guided Understanding Check: Identifying Misleading File Types',
    prompt:
      'You download a file from an online discussion forum named `project_assignment.pdf.exe`. When you look at the file on a colleague’s computer with default Windows settings, it appears as `project_assignment.pdf` with an Adobe Reader icon.\n\nWhat is this file, and what will happen if you double-click it?',
    options: [
      {
        id: 'opt-a',
        text: 'It is a special high-security PDF document that uses an executable viewer to open safely.',
        isCorrect: false,
        explanation:
          'Incorrect: Standard PDF documents never end in `.exe`. Legitimate documents end in `.pdf` and are opened by your installed PDF reader.',
      },
      {
        id: 'opt-b',
        text: 'It is an executable program (.exe) disguised with a fake double extension. Double-clicking it will run computer code directly on your operating system.',
        isCorrect: true,
        explanation:
          'Correct! The trailing extension after the final period (`.exe`) determines the file type. The `.pdf` part is merely part of the base name intended to deceive users whose systems hide known extensions.',
      },
      {
        id: 'opt-c',
        text: 'The computer will automatically convert the file to a normal PDF before opening it.',
        isCorrect: false,
        explanation:
          'Incorrect: Computers do not convert file formats on launch. The operating system will hand the binary directly to the program execution loader.',
      },
      {
        id: 'opt-d',
        text: 'Because the icon is a PDF icon, the operating system guarantees it cannot contain executable code.',
        isCorrect: false,
        explanation:
          'Incorrect: Icons are customizable visual assets embedded inside programs. Attackers routinely embed PDF icons into dangerous executables to fool unsuspecting users.',
      },
    ],
    hint: 'Look at the very last extension after the final dot. What kind of file ends in .exe? Does an icon prove what bytes are inside?',
    evidenceNote:
      'Formative Practice: Evaluated locally in session memory. Self-reported practice checks have no competency evidence tier.',
  },

  independentPractice: {
    id: 'prac-cm001-l02',
    version: '1.0.0',
    rubricRevision: '2026-11-03',
    title: 'Independent Practice: Diagnosing Broken File Conversions',
    scenario:
      'A junior developer needs to send a customer database to an accounting department that requested an Excel spreadsheet. The developer exports a comma-separated text file named `customers.csv`. The developer then simply renames the file in File Explorer to `customers.xlsx` and emails it.\n\nWhen the accounting manager double-clicks `customers.xlsx`, Microsoft Excel opens with a warning: "The file format and extension of customers.xlsx don’t match. The file could be corrupted or unsafe. Do you want to open it anyway?"',
    prompt:
      'Why did Excel display this warning, and what is the technically correct way to resolve the problem?',
    options: [
      {
        id: 'p-opt-a',
        text: 'Renaming the extension changed only the filename label; the file contents remain plain comma-separated text (CSV) rather than a binary OpenXML spreadsheet workbook (.xlsx). The developer must open the CSV in Excel and use "Save As" to convert the data into an authentic .xlsx workbook.',
        isCorrect: true,
        explanation:
          'Correct technical analysis! Renaming an extension never changes the internal byte encoding. Excel inspected the internal file header (magic numbers), found plain text rather than the zip-compressed XML structure of modern `.xlsx` files, and correctly warned the user of the mismatch.',
      },
      {
        id: 'p-opt-b',
        text: 'The developer should rename the file to `customers.xlsx.csv` so both programs can read it simultaneously.',
        isCorrect: false,
        explanation:
          'Incorrect: Adding multiple extensions creates confusion and makes the file open as a CSV again rather than an Excel workbook.',
      },
      {
        id: 'p-opt-c',
        text: 'Excel failed because filenames with more than 8 letters are prohibited in modern spreadsheet applications.',
        isCorrect: false,
        explanation:
          'Incorrect: Modern operating systems and office software support long filenames up to 255 characters without issue.',
      },
      {
        id: 'p-opt-d',
        text: 'The file was infected by a virus during transmission because renaming files automatically damages the operating system.',
        isCorrect: false,
        explanation:
          'Incorrect: The file is not infected; it is simply a plain text file wearing a misleading spreadsheet label.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Explains that changing a file extension alters only the filename string, not the underlying byte structure.',
        'Identifies that office applications inspect internal file headers (magic numbers) and detect format mismatches.',
        'Prescribes the correct workflow: opening the source data and performing an explicit conversion/export via software.',
      ],
      evidenceMethod: 'Independent scenario evaluation with technical justification rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, Tier 2 Self-Checked Practice)',
    },
    evidenceNote:
      'Formative Check: Recorded locally in session memory as Tier 2 Self-Checked Practice.',
  },

  recap: {
    summaryPoints: [
      'A filename consists of a base name (human identifier) and an extension (format hint) separated by a period.',
      'An extension tells the operating system which program to launch, but does NOT dictate or convert the underlying file bytes.',
      'Renaming an extension changes only the label; converting file formats requires software that re-encodes the data.',
      'Operating systems that hide file extensions expose users to double-extension spoofing (e.g., invoice.pdf.exe).',
      'Always configure your file manager to display full file extensions and inspect file properties before opening unknown files.',
    ],
    deliberatePracticePrompt:
      'Open your computer’s file manager right now. Check your settings to ensure "File name extensions" is checked and active. Locate 5 different files on your computer and identify both their base names and their extensions.',
    nextSuggestedOutcome: {
      id: 'CM-001-L03',
      title: 'Copy, rename and back up a small project safely',
      status: 'Published Lesson',
    },
  },
}
