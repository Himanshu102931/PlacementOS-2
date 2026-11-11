import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM023_L01: LessonDefinition = {
  metadata: {
    id: 'CM-023-L01',
    moduleId: 'CM-023',
    moduleTitle: 'Sequences and text',
    competencyId: 'PROG-PY-05',
    competencyTitle: 'Manipulate strings, lists, and sequential data with indexing, slicing, and methods',
    title: 'Indexing and Slicing Sequences Safely',
    family: 'Python',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-019-L01',
        title: 'Python Syntax, Variables, and Primitive Types',
        status: 'satisfied',
        detail: 'Basic Python variable assignment and sequence data concepts.',
      },
      {
        id: 'CM-005-L01',
        title: 'Trace sequential variable assignments by hand',
        status: 'satisfied',
      },
    ],
    learningObjectives: [
      'Access elements using zero-based positive indices and understand the memory offset rationale.',
      'Access elements from the end using negative indices without calculating string length manually.',
      'Extract sub-sequences reliably using half-open slicing syntax [start:stop:step].',
      'Distinguish the strict IndexError boundary of direct indexing from the safe clamping behavior of slicing.',
      'Reverse and stride sequences using step intervals.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm023l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-023-L01',
      sourceDocumentRef: 'docs/research-baseline/02_SPECIFICATIONS/data/CURRICULUM_427_LEAF_OUTLINES.csv',
      authoringMethod: 'structured_manual',
      license: 'CC-BY-4.0 (Original Educational Material)',
      rightsAttribution: 'PlacementOS Curriculum Working Group',
    },
    lastReviewed: '2026-11-09',
    author: 'PlacementOS Curriculum Working Group',
    license: 'CC-BY-4.0 (Original Educational Material)',
    references: [
      {
        title: 'Python Official Documentation: Sequence Types — list, tuple, range',
        url: 'https://docs.python.org/3/library/stdtypes.html#typesseq',
        note: 'Authoritative specification for common sequence operations and indexing semantics.',
      },
      {
        title: 'Edsger W. Dijkstra: Why numbering should start at zero (EWD 831)',
        url: 'https://www.cs.utexas.edu/users/EWD/transcriptions/EWD08xx/EWD831.html',
        note: 'Classic monograph establishing mathematical elegance of zero-based half-open intervals.',
      },
    ],
  },

  epigraph: {
    quote: 'To determine how many elements are in a half-open interval [a, b), you simply compute b - a. Numbering from zero makes the start distance equal to zero.',
    citation: 'Edsger W. Dijkstra, Note on Zero-Based Numbering (1982)',
  },

  why: {
    context:
      'Strings and lists are sequential collections of items. When beginners interact with sequences, their most common failure point is the dreaded "IndexError: list index out of range", caused by confusing 1-based human counting with 0-based memory indexing or misunderstanding slice stop boundaries.',
    importance:
      'Every data manipulation task in software engineering—from parsing filenames and extracting URL parameters to tokenizing text and processing financial records—depends on accurate, crash-proof indexing and slicing.',
    successCriteria: [
      'Predict the exact element returned by any valid positive or negative sequence index.',
      'Explain why sequence[len(sequence)] always triggers an IndexError.',
      'Write slices that correctly extract prefixes, suffixes, and reversed copies without throwing exceptions.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic familiarity with Python strings (e.g., "hello") and lists (e.g., [10, 20, 30]).',
      'Understanding of variable assignment.',
    ],
    reassurance:
      'We visualize indexing as fenceposts and offsets rather than mysterious abstract rules. Once you see the geometric model, indexing mistakes disappear.',
  },

  sections: [
    {
      id: 'sec-zero-indexing',
      title: '1. Zero-Based Indexing and Memory Offsets',
      lead: 'In Python, sequence indices start at 0, representing the distance (offset) from the start of the sequence.',
      paragraphs: [
        'When you create a sequence like `fruits = ["apple", "banana", "cherry"]`, Python stores references to these items consecutively. The first item `"apple"` is situated directly at the beginning of the list, which is an offset of `0` positions from the start.',
        'Consequently, the second item is at offset `1`, and the third item is at offset `2`. If a sequence contains $n$ elements, valid positive indices run strictly from $0$ up to $n - 1$.',
        'Attempting to access `fruits[3]` (or `fruits[len(fruits)]`) causes Python to raise an `IndexError: list index out of range`. This occurs because index 3 asks for an item 3 steps beyond the start, which would be the fourth element in a list that only contains three items.',
      ],
      keyTerms: [
        {
          term: 'Zero-Based Indexing',
          definition: 'A numbering scheme where the first element of a sequence is assigned index 0, representing a displacement of zero from the base address.',
        },
        {
          term: 'IndexError',
          definition: 'A built-in Python exception raised when attempting to access a sequence subscript that falls outside the range of existing elements.',
        },
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `cities = ["Tokyo", "Delhi", "Shanghai", "São Paulo"]
print(cities[0])  # 'Tokyo' (first element, offset 0)
print(cities[2])  # 'Shanghai' (third element, offset 2)
print(len(cities)) # 4

# Trap: cities[4] raises IndexError!
# The valid range is 0 to 3.`,
          caption: 'Basic zero-based indexing and length relationship in Python.',
        },
      ],
    },
    {
      id: 'sec-negative-indexing',
      title: '2. Negative Indexing: Counting from the End',
      lead: 'Negative indices provide an ergonomic shorthand for retrieving elements relative to the end of a sequence.',
      paragraphs: [
        'In many languages, accessing the final item of an array requires writing `seq[len(seq) - 1]`. Python introduces negative indexing: `-1` refers to the final item, `-2` refers to the second-to-last item, and `-n` refers to the first item (where $n$ is `len(seq)`).',
        'Internally, Python translates `seq[-k]` directly to `seq[len(seq) - k]`. For a sequence of length 4, `seq[-1]` evaluates to `seq[4 - 1] = seq[3]`, and `seq[-4]` evaluates to `seq[4 - 4] = seq[0]`.',
        'Just as with positive indexing, negative indexing enforces strict boundaries. For a sequence of length 4, accessing `seq[-5]` raises an `IndexError` because `4 - 5 = -1`, which falls before the beginning of the sequence.',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `filename = "report_q4_final.pdf"
print(filename[-1])  # 'f' (last character)
print(filename[-4])  # '.' (extension delimiter)
print(filename[-len(filename)]) # 'r' (first character, equivalent to filename[0])`,
          caption: 'Negative indexing on a string sequence.',
        },
      ],
    },
    {
      id: 'sec-slicing-syntax',
      title: '3. Slicing Syntax: The Half-Open Interval [start:stop:step]',
      lead: 'Slicing extracts a contiguous sub-sequence using the half-open interval syntax [start:stop:step].',
      paragraphs: [
        'A slice expression `seq[start:stop]` extracts all elements starting at index `start` up to, but not including, index `stop`. Mathematically, this is the half-open interval $[\\text{start}, \\text{stop})$.',
        'Half-open intervals offer three profound advantages:',
        '1. The length of the extracted slice is always exactly $\\text{stop} - \\text{start}$. For example, `seq[1:4]` contains $4 - 1 = 3$ elements.',
        '2. Adjacent slices split cleanly without gaps or overlaps: `seq[:k]` and `seq[k:]` divide any sequence into two disjoint parts that can be concatenated back together to produce the original sequence.',
        '3. Defaults are intuitive: omitting `start` defaults to `0` (the beginning), omitting `stop` defaults to `len(seq)` (the end), and omitting `step` defaults to `1`.',
      ],
      callout: {
        type: 'analogy',
        title: 'Fencepost Slice Model',
        content:
          'Imagine indices not as labels inside the boxes, but as boundary lines (fenceposts) drawn between the boxes. Fencepost 0 is before the first element; fencepost 1 is between the first and second elements. A slice [1:3] cuts cleanly from post 1 to post 3, capturing exactly items 1 and 2.',
        limitation:
          'While fenceposts help visualize contiguous cuts, they do not explain negative steps like [::-1], where traversal direction reverses.',
      },
      codeBlocks: [
        {
          language: 'python',
          code: `chars = ['A', 'B', 'C', 'D', 'E', 'F']

# Standard slice [start:stop]
print(chars[1:4])   # ['B', 'C', 'D'] -> length is 4 - 1 = 3

# Prefix and suffix splitting
prefix = chars[:3]  # ['A', 'B', 'C']
suffix = chars[3:]  # ['D', 'E', 'F']
print(prefix + suffix == chars)  # True!

# Stepping and reversal
print(chars[0:6:2]) # ['A', 'C', 'E'] (every 2nd element)
print(chars[::-1])  # ['F', 'E', 'D', 'C', 'B', 'A'] (reversed copy)`,
          caption: 'Slicing variations: intervals, prefixes, suffixes, strides, and sequence reversal.',
        },
      ],
    },
    {
      id: 'sec-safe-clamping',
      title: '4. Safe Clamping: Indexing vs. Slicing Error Boundaries',
      lead: 'Unlike direct indexing which raises IndexError, slicing gracefully clamps out-of-bounds indices.',
      paragraphs: [
        'A critical architectural difference in Python is that direct subscripting (`seq[i]`) and slicing (`seq[start:stop]`) behave completely differently when given out-of-range bounds.',
        'Direct subscripting must return an individual element. If that element does not exist, continuing silently would mask bugs, so Python immediately raises `IndexError`.',
        'Slicing, however, requests a range of elements. Python clamps `start` and `stop` to the valid bounds of the sequence. If `stop` is 1000 on a list of 5 elements, Python simply returns elements up to index 5. If `start >= len(seq)`, Python returns an empty sequence (`[]` or `""`) without crashing.',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `data = [10, 20, 30]

# Direct index out of range:
# print(data[10]) -> raises IndexError: list index out of range

# Slice out of range (gracefully clamped):
print(data[1:100])  # [20, 30]
print(data[50:100]) # [] (empty list, no exception thrown)
print(data[-100:2]) # [10, 20] (clamps negative start to 0)`,
          caption: 'Direct indexing raises IndexError, whereas slicing clamps bounds safely.',
        },
      ],
    },
  ],

  workedExample: {
      id: 'ex-cm023-l01-url-parsing',
      title: 'Extracting Protocol and Domain with Slicing',
      context: 'Parsing a web address string without using external regex libraries.',
      scenario: 'Given the URL "https://api.example.com/v1/users", extract the scheme ("https") and the top-level path prefix.',
      steps: [
        {
          stepNumber: 1,
          title: 'Locate the delimiter',
          action: 'Find the position of "://"',
          explanation: 'scheme_end = url.find("://") locates the boundary offset.',
          codeOrStructure: 'url = "https://api.example.com/v1/users"\nscheme_end = url.find("://")  # 5',
          expectedOutcome: 'scheme_end is 5',
        },
        {
          stepNumber: 2,
          title: 'Slice the scheme prefix',
          action: 'Slice from 0 to scheme_end',
          explanation: 'url[:scheme_end] extracts characters from index 0 to 4 inclusive.',
          codeOrStructure: 'scheme = url[:scheme_end]  # "https"',
          expectedOutcome: 'scheme == "https"',
        },
        {
          stepNumber: 3,
          title: 'Extract the remainder',
          action: 'Slice past the delimiter',
          explanation: 'url[scheme_end + 3:] skips the 3 delimiter characters "://".',
          codeOrStructure: 'rest = url[scheme_end + 3:]  # "api.example.com/v1/users"',
          expectedOutcome: 'rest starts with the domain "api.example.com"',
        },
      ],
      takeaway: 'Combining sequence search methods (.find) with half-open slices provides clean, predictable text extraction.',
    },

  misconceptions: [
    {
      id: 'misc-cm023-l01-stop-inclusive',
      misconception: 'The stop index in a slice seq[a:b] includes the element at index b.',
      reality: 'The stop index is strictly exclusive. seq[0:3] yields elements at indices 0, 1, and 2, but NEVER index 3.',
      whyItMatters: 'Believing stop is inclusive causes learners to write seq[0:2] when trying to get 3 items, cutting off the last item.',
    },
    {
      id: 'misc-cm023-l01-slice-mutation',
      misconception: 'Slicing a list modifies the original list in place.',
      reality: 'Slicing a list produces a new, shallow copy of the requested slice. The original list remains unchanged.',
      whyItMatters: 'Assuming slices mutate the source causes unexpected bugs when callers expect the list to be truncated.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm023-l01',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Slicing Boundaries and Negative Indices',
    prompt: 'Consider the following Python snippet:\n\n```python\nletters = ["a", "b", "c", "d", "e", "f"]\nresult = letters[2:-1]\n```\n\nWhat is the exact value of `result`?',
    options: [
      {
        id: 'opt-a',
        text: '["c", "d", "e"]',
        isCorrect: true,
        explanation:
          'Correct! letters[2] is "c" (offset 2). Negative index -1 points to the last item "f", but because the stop bound is exclusive, "f" is excluded. Thus the slice takes elements at index 2, 3, and 4: ["c", "d", "e"].',
      },
      {
        id: 'opt-b',
        text: '["c", "d", "e", "f"]',
        isCorrect: false,
        explanation: 'Incorrect: The stop boundary in Python slices is always exclusive. letters[-1] ("f") is not included.',
      },
      {
        id: 'opt-c',
        text: '["b", "c", "d", "e"]',
        isCorrect: false,
        explanation: 'Incorrect: Zero-based indexing means letters[2] is the third item ("c"), not "b".',
      },
      {
        id: 'opt-d',
        text: 'IndexError: negative slices are invalid in Python',
        isCorrect: false,
        explanation: 'Incorrect: Python fully supports negative indices in slices, translating -1 to len(letters) - 1.',
      },
    ],
    hint: 'Translate letters[2:-1] into positive indices: letters has length 6, so -1 corresponds to index 6 - 1 = 5. Now evaluate letters[2:5].',
    evidenceNote: 'Checks learner ability to resolve positive start and negative stop boundaries accurately.',
    version: '1.0.0',
    answerKeyRevision: 'cm023l01-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm023-l01',
    title: 'Independent Practice: Safe Sequence Truncation and Sanitization',
    scenario:
      'You are building a logging utility for a web service. Incoming error messages can be arbitrarily long, and you need a function `format_preview(msg, max_len=10)` that returns the first `max_len` characters followed by "..." if the message was longer than `max_len`, or the original string untouched if it was shorter or equal.',
    prompt:
      'Which implementation of `format_preview` is idiomatic, safe, and avoids IndexError even when `max_len` exceeds the message length?',
    options: [
      {
        id: 'p-opt-a',
        text: '```python\ndef format_preview(msg, max_len=10):\n    if len(msg) > max_len:\n        return msg[:max_len] + "..."\n    return msg\n```',
        isCorrect: true,
        explanation:
          'Correct! If len(msg) > max_len, msg[:max_len] extracts exactly max_len characters safely using half-open slicing and appends the ellipsis. If len(msg) <= max_len, the string is returned as-is.',
      },
      {
        id: 'p-opt-b',
        text: '```python\ndef format_preview(msg, max_len=10):\n    return msg[0:max_len + 1] + "..."\n```',
        isCorrect: false,
        explanation: 'Incorrect: This always appends "..." even for short strings, and max_len + 1 extracts 11 characters instead of 10.',
      },
      {
        id: 'p-opt-c',
        text: '```python\ndef format_preview(msg, max_len=10):\n    chars = [msg[i] for i in range(max_len)]\n    return "".join(chars) + "..."\n```',
        isCorrect: false,
        explanation: 'Incorrect: If len(msg) < max_len, msg[i] raises an IndexError when i reaches len(msg).',
      },
      {
        id: 'p-opt-d',
        text: '```python\ndef format_preview(msg, max_len=10):\n    msg.truncate(max_len)\n    return msg\n```',
        isCorrect: false,
        explanation: 'Incorrect: Python strings are immutable and do not have a truncate() method.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Identifies that direct indexing in a range loop can cause IndexError on short inputs.',
        'Uses Python slice prefix msg[:max_len] for clean and bounds-safe string extraction.',
        'Distinguishes between immutable strings and mutable container operations.',
      ],
      evidenceMethod: 'Code selection with error boundary and edge-case analysis',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies defensive string slicing under variable length constraints.',
  },

  recap: {
    summaryPoints: [
      'Python sequences use zero-based indexing: valid indices range from 0 to len(seq) - 1.',
      'Negative indices count backwards from the end: seq[-1] is the last element, seq[-len(seq)] is the first.',
      'Direct index access seq[i] raises IndexError if i is out of range.',
      'Slices seq[start:stop:step] use half-open intervals [start, stop) and clamp gracefully without raising IndexError.',
      'seq[::-1] creates a reversed copy of the sequence.',
    ],
    deliberatePracticePrompt:
      'Open a Python REPL. Create a string `word = "DEVELOPMENT"`. Predict the output of `word[2:7]`, `word[-4:]`, `word[::2]`, and `word[100:200]` before pressing enter. Verify each prediction.',
    nextSuggestedOutcome: {
      id: 'CM-023-L02',
      title: 'Traverse and transform a list or string',
      status: 'Planned Outcome',
    },
  },
}
