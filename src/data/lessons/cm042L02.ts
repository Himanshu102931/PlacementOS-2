import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM042_L02: LessonDefinition = {
  metadata: {
    id: 'CM-042-L02',
    moduleId: 'CM-042',
    moduleTitle: 'Memory, files and I/O',
    competencyId: 'CS-04',
    competencyTitle: 'Explain memory management, process I/O and file access',
    title: 'POSIX File Permissions, File Descriptors, and Process Input/Output Streams',
    family: 'CS-Core',
    level: 'Intermediate',
    estimatedMinutes: 25,
    estimatedMinutesLabel: '20–25 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-042-L01',
        title: 'Virtual Memory: Address Spaces, Page Tables, and Translation Lookaside Buffers',
        status: 'satisfied',
      },
    ],
    learningObjectives: [
      'Interpret POSIX read, write, and execute permissions across User, Group, and Other categories.',
      'Convert between symbolic permissions (e.g., rwxr-xr--) and octal numeric modes (e.g., 754).',
      'Explain file descriptors (stdin=0, stdout=1, stderr=2) and how the OS kernel maps them in the Process Control Block.',
      'Trace stream redirection (`>`, `>>`, `2>&1`) and inter-process pipelines (`|`).',
    ],
    status: 'PUBLISHED',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm042l02-v1',
    qaStatus: 'published',
    lastReviewed: '2026-11-04',
    author: 'PlacementOS Curriculum Architecture Team',
    license: 'CC-BY-4.0',
    references: [
      {
        title: 'The Linux Programming Interface (Michael Kerrisk) — File I/O and Permissions',
        note: 'The authoritative reference on open(), read(), write(), and UNIX permissions.',
      },
      {
        title: 'IEEE Std 1003.1 (POSIX.1-2017) — File Access Modes',
        url: 'https://pubs.opengroup.org/onlinepubs/9699919799/',
        note: 'Standard definitions of S_IRUSR, S_IWUSR, S_IXUSR and file descriptor tables.',
      },
    ],
  },

  why: {
    context:
      'In UNIX-like operating systems, "everything is a file"—including disks, network sockets, terminals, and pipes. Every process interacts with the outside world through integer file descriptors managed by the OS kernel under strict permission constraints.',
    importance:
      'Misconfigured permissions cause severe security vulnerabilities (leaking database credentials via 777 modes) or production outages (permission denied on web root). Understanding file descriptors and stream redirection is essential for building reliable deployment pipelines.',
    successCriteria: [
      'Accurately calculate octal permission modes from symbolic requirements and vice versa.',
      'Predict the exact stream output of shell redirection commands including standard error separation.',
      'Explain how `pipe()` connects the standard output of one process to the standard input of another.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Understanding of process structures in operating systems (from CM-040-L01).',
      'Basic command line usage and filesystem navigation (from CM-001-L01).',
    ],
    reassurance:
      'Octal permissions use powers of 2 (Read=4, Write=2, Execute=1). Once you memorize those three numbers, converting permissions takes seconds in your head.',
  },

  sections: [
    {
      id: 'sec-posix-permissions',
      title: '1. POSIX Permission Bits and Octal Modes',
      paragraphs: [
        'Every file and directory in a POSIX filesystem has an owner User (u), an associated Group (g), and an Other (o) category representing all other users. For each category, three permission bits are defined:',
        '• Read (r, numeric 4): Allows viewing file contents or listing directory contents with `ls`.',
        '• Write (w, numeric 2): Allows modifying file contents or creating/deleting files inside a directory.',
        '• Execute (x, numeric 1): Allows running a file as a binary program/script, or entering (`cd`) a directory.',
        'To compute the octal mode, sum the values in each 3-bit triplet. For example, `rwxr-xr--` is (4+2+1=7) for user, (4+0+1=5) for group, and (4+0+0=4) for other, yielding octal `754`.',
      ],
      keyTerms: [
        {
          term: 'Octal Mode',
          definition:
            'A 3-digit base-8 numeric representation of file permissions (e.g. 644, 755), where each digit represents the sum of r(4)+w(2)+x(1).',
        },
        {
          term: 'File Descriptor (FD)',
          definition:
            'A non-negative integer used by a process to identify an open file, socket, or I/O stream inside the kernel\'s file table.',
        },
      ],
      callout: {
        type: 'warning',
        title: 'The Danger of chmod 777',
        content:
          'Setting permissions to 777 gives every user on the system full write and execute access. In production, web servers should typically have 644 for files (read-only for non-owners) and 755 for directories.',
      },
    },
    {
      id: 'sec-file-descriptors',
      title: '2. Standard Streams and File Descriptor Tables',
      paragraphs: [
        'When an operating system creates a new process, it automatically opens three standard file descriptors in the Process Control Block (PCB):',
        '• FD 0 (`stdin`): Standard Input (defaults to keyboard input).',
        '• FD 1 (`stdout`): Standard Output (defaults to terminal display for regular messages).',
        '• FD 2 (`stderr`): Standard Error (defaults to terminal display for diagnostic and error messages).',
        'Because stdout and stderr are separate descriptors, programs can separate normal data output from error logs, even when both stream to the same terminal screen.',
      ],
      codeBlocks: [
        {
          language: 'python',
          caption: 'Demonstrating stdin, stdout, and stderr in Python',
          code: `import sys

# Writing to standard output (FD 1)
sys.stdout.write("Normal operation completed successfully.\\n")

# Writing to standard error (FD 2)
sys.stderr.write("Warning: High memory usage detected!\\n")

# Both print to the console by default, but shell redirection
# can capture them into completely different files!`,
        },
      ],
    },
    {
      id: 'sec-redirection-and-pipes',
      title: '3. Stream Redirection and UNIX Pipelines',
      paragraphs: [
        'The shell allows manipulating file descriptors using redirection operators:',
        '• `>`: Overwrite FD 1 (stdout) into a destination file (`command > out.log`).',
        '• `>>`: Append FD 1 (stdout) to a file (`command >> out.log`).',
        '• `2>`: Redirect FD 2 (stderr) to a file (`command 2> error.log`).',
        '• `2>&1`: Merge FD 2 into FD 1 (`command > all.log 2>&1`).',
        'A pipe (`|`) connects the stdout (FD 1) of the command on the left directly to the stdin (FD 0) of the command on the right in kernel memory via an in-memory buffer without touching disk storage.',
      ],
      callout: {
        type: 'note',
        title: 'How Pipelines Work Internally',
        content:
          'When executing `cat file.txt | grep error`, the shell invokes `pipe()`, creates two child processes via `fork()`, redirects `cat`\'s FD 1 to the write end of the pipe, and redirects `grep`\'s FD 0 to the read end using `dup2()`.',
      },
    },
  ],

  technicalNotes: [
    {
      id: 'tn-directory-execute',
      number: '1.1',
      title: 'Execute Bit on Directories',
      content:
        'On a directory, the `r` bit allows listing directory entries, but the `x` bit is required to traverse into it (`cd`) or access inodes inside. A directory with `r--` allows reading file names, but opening or reading file content inside fails with Permission Denied.',
    },
  ],

  diagram: {
    id: 'diag-file-descriptor-table',
    title: 'Process File Descriptor Table and Redirection',
    caption: 'Kernel File Table points file descriptors to terminal or redirected disk files.',
    type: 'ascii-flow',
    asciiArt: `
Process Control Block (PCB)               Kernel Open File Table
┌─────────────────────────┐               ┌─────────────────────────┐
│ FD 0 (stdin)            ├──────────────►│ Terminal Keyboard (r)   │
├─────────────────────────┤               ├─────────────────────────┤
│ FD 1 (stdout)           ├──────┬───────►│ Terminal Screen (w)     │
├─────────────────────────┤      │        ├─────────────────────────┤
│ FD 2 (stderr)           ├───┐  │        │ out.log File (w)        │
└─────────────────────────┘   │  │        ├─────────────────────────┤
                              │  └───────►│ err.log File (w)        │
  Shell Redirection:          │           └─────────────────────────┘
  command > out.log 2> err.log│                        ▲
                              └────────────────────────┘
`,
  },

  workedExample: {
    id: 'we-octal-conversion',
    title: 'Calculating Permission Modes and Analyzing Redirection',
    context: 'A production script creates a backup archive and logs execution.',
    scenario:
      'We need: Owner can read, write, and execute. Group can read and execute. Others have zero permissions. We also need to capture all stdout to `backup.log` and stderr to `backup_err.log`.',
    steps: [
      {
        stepNumber: 1,
        title: 'Calculate Octal Permissions',
        action: 'Sum the values for User, Group, and Other.',
        codeOrStructure: `User:   rwx = 4 + 2 + 1 = 7\nGroup:  r-x = 4 + 0 + 1 = 5\nOther:  --- = 0 + 0 + 0 = 0`,
        explanation: 'The resulting numeric mode string is 750.',
        expectedOutcome: 'Command: `chmod 750 backup.sh`.',
      },
      {
        stepNumber: 2,
        title: 'Construct Redirection Command',
        action: 'Redirect FD 1 to `backup.log` and FD 2 to `backup_err.log`.',
        codeOrStructure: `./backup.sh > backup.log 2> backup_err.log`,
        explanation:
          '`>` redirects standard output (FD 1). `2>` specifically targets standard error (FD 2).',
        expectedOutcome: 'Diagnostic errors never pollute the normal log file.',
      },
    ],
    takeaway: 'Octal calculation is straightforward bit addition; standard stream numbers govern shell redirection.',
  },

  misconceptions: [
    {
      id: 'misc-pipe-disk',
      misconception: 'UNIX pipes write data to a temporary file on the hard drive.',
      reality:
        'Pipes are pure in-memory circular buffers maintained by the OS kernel (typically 64 KB). Data passes directly between process memory buffers without touching storage.',
      whyItMatters:
        'Pipelines are extremely fast and process data in streaming fashion without creating disk exhaustion.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm042-l02',
    type: 'multiple-choice',
    title: 'Guided Check: Converting Symbolic Permissions to Octal',
    prompt:
      'A web configuration file has symbolic permissions `-rw-r--r--`. What is its corresponding numeric octal mode?',
    options: [
      {
        id: 'opt-a',
        text: '644',
        isCorrect: true,
        explanation:
          'Correct! User has `rw-` (4+2+0=6), Group has `r--` (4+0+0=4), and Other has `r--` (4+0+0=4). The octal mode is 644.',
      },
      {
        id: 'opt-b',
        text: '755',
        isCorrect: false,
        explanation: '755 corresponds to `rwxr-xr-x`, which grants execute permissions.',
      },
      {
        id: 'opt-c',
        text: '664',
        isCorrect: false,
        explanation: '664 grants write permission to the group (`rw-rw-r--`).',
      },
    ],
    evidenceNote: 'Verifies conversion of symbolic permissions to octal mode 644.',
  },

  independentPractice: {
    id: 'prac-cm042-l02',
    title: 'Interpreting Advanced Stream Redirection',
    scenario:
      'A continuous integration job runs the following shell command: `python run_tests.py > test_results.log 2>&1`.',
    prompt:
      'Where do standard output messages and standard error messages end up after this command executes?',
    options: [
      {
        id: 'opt-1',
        text: 'Both stdout and stderr are combined together and written into `test_results.log`.',
        isCorrect: true,
        explanation:
          'Correct! `> test_results.log` directs FD 1 into the file. Then `2>&1` duplicates FD 1 into FD 2, so error messages are written into the exact same file stream.',
      },
      {
        id: 'opt-2',
        text: 'Standard output goes to `test_results.log`, but standard error prints to the terminal.',
        isCorrect: false,
        explanation: '`2>&1` redirects stderr to the same target as stdout.',
      },
      {
        id: 'opt-3',
        text: 'The command creates a file named `1` on disk.',
        isCorrect: false,
        explanation: '`&1` syntax refers to File Descriptor 1, not a file named 1.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Correctly explains stream merging using the `2>&1` descriptor duplication operator.',
        'Accurately predicts output stream destinations.',
      ],
      evidenceMethod: 'Independent analysis of shell descriptor merging syntax.',
      targetDepth: 'Systems administration, shell scripting, and process I/O.',
    },
    evidenceNote: 'Candidate explains combined stream redirection.',
  },

  recap: {
    summaryPoints: [
      'POSIX permissions use Read (4), Write (2), and Execute (1) across User, Group, and Other.',
      'File Descriptors 0, 1, and 2 represent stdin, stdout, and stderr respectively.',
      'Shell redirection (`>`, `2>`, `2>&1`) controls where stream descriptors point.',
      'UNIX pipes (`|`) stream data between processes via kernel memory buffers.',
    ],
    deliberatePracticePrompt:
      'Inspect permissions of files in your home directory using `ls -la` and mentally translate three permission strings into octal numbers.',
    nextSuggestedOutcome: {
      id: 'CM-042-L03',
      title: 'Compare buffered I/O and storage access scenarios',
      status: 'Planned Lesson',
    },
  },
}
