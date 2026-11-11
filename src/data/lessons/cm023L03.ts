import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM023_L03: LessonDefinition = {
  metadata: {
    id: 'CM-023-L03',
    moduleId: 'CM-023',
    moduleTitle: 'Sequences and text',
    competencyId: 'PROG-PY-05',
    competencyTitle: 'Manipulate strings, lists, and sequential data with indexing, slicing, and methods',
    title: 'Identifying and Repairing Off-by-One Boundary Errors',
    family: 'Python',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-023-L01',
        title: 'Indexing and Slicing Sequences Safely',
        status: 'satisfied',
        detail: 'Zero-based indexing, negative offsets, and half-open slice intervals.',
      },
      {
        id: 'CM-023-L02',
        title: 'Traversing and Transforming Lists and Strings',
        status: 'satisfied',
        detail: 'Direct loop traversal and comprehension basics.',
      },
    ],
    learningObjectives: [
      'Define the classic fencepost problem and explain why off-by-one errors (OBOEs) are endemic to software.',
      'Identify loop boundary defects caused by <= len(seq) vs < len(seq) and range() exclusivity.',
      'Detect truncation defects where slice stop indices cut off the final required element.',
      'Apply boundary-value testing with n = 0, n = 1, and n = max to expose latent edge errors.',
      'Refactor brittle manual index loops into boundary-safe constructs.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm023l03-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-023-L03',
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
        title: 'CWE-193: Off-by-one Error (Common Weakness Enumeration)',
        url: 'https://cwe.mitre.org/data/definitions/193.html',
        note: 'Industry vulnerability reference for bounds check errors and fencepost conditions.',
      },
      {
        title: 'Kernighan & Pike: The Practice of Programming (Chapter 1: Style & Interfaces)',
        url: 'https://www.cs.princeton.edu/~bwk/tpop.webpage/',
        note: 'Principles of boundary conditions, loop testing, and asymmetric intervals.',
      },
    ],
  },

  epigraph: {
    quote: 'There are only two hard things in Computer Science: cache invalidation, naming things, and off-by-one errors.',
    citation: 'Classic Programmer Adage (attributed to Phil Karlton & Martin Fowler)',
  },

  why: {
    context:
      'An off-by-one error (OBOE) occurs when a program iterates, indexes, or counts one time too many or one time too few. In Python, an OBOE usually manifests as an immediate crash (`IndexError`) or as a silent data defect where the first or last item in a dataset is omitted from calculation.',
    importance:
      'OBOEs are responsible for critical software bugs across industry, from UI pagination glitches and financial rounding bugs to buffer overflows in systems code. Learning to systematically inspect boundary fenceposts makes your code resilient and trustworthy.',
    successCriteria: [
      'Pinpoint whether a given loop or slice processes exactly $N$, $N-1$, or $N+1$ items.',
      'Audit range() calls to verify correct start and non-inclusive stop parameters.',
      'Execute boundary-value test cases on 0-length, 1-length, and multi-length sequences to verify completeness.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Zero-based indexing and slice notation [start:stop].',
      'Using the range(start, stop, step) generator.',
    ],
    reassurance:
      'Off-by-one bugs happen to developers at every experience level. We teach you a dependable 3-point inspection routine (0, 1, last) that reliably reveals them.',
  },

  sections: [
    {
      id: 'sec-fencepost-problem',
      title: '1. The Fencepost Problem: Counting Posts vs. Sections',
      lead: 'The classic fencepost problem illustrates why counting objects differs from counting the intervals between them.',
      paragraphs: [
        'Suppose you want to build a straight fence that is 10 meters long, with posts placed every 1 meter. How many posts do you need?',
        'The intuitive but incorrect answer is 10. In reality, you need 11 posts! A fence with 10 sections requires a post at meter 0, plus a post at the end of each of the 10 sections: $10 + 1 = 11$.',
        'In programming, this manifests whenever you combine boundaries with items. For example, joining $N$ words with commas requires $N - 1$ commas. If you output a comma after every word, you end up with an unsightly trailing comma—a classic fencepost error.',
      ],
      keyTerms: [
        {
          term: 'Off-By-One Error (OBOE)',
          definition: 'A logic error where a calculation or loop produces a result that differs from the correct value by exactly one unit, typically at a sequence boundary.',
        },
        {
          term: 'Fencepost Error',
          definition: 'A specific off-by-one error caused by confusing the number of items in a sequence with the number of gaps between them.',
        },
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `# ❌ Classic fencepost error: trailing comma
tags = ["python", "beginners", "tutorial"]
output = ""
for tag in tags:
    output += tag + ", "
print(f"[{output}]")  # "[python, beginners, tutorial, ]" <- unwanted trailing comma!

# ✅ Clean solution: str.join handles fencepost gaps automatically
clean_output = ", ".join(tags)
print(f"[{clean_output}]")  # "[python, beginners, tutorial]"`,
          caption: 'Demonstration of the fencepost problem in string delimitation.',
        },
      ],
    },
    {
      id: 'sec-range-exclusivity',
      title: '2. The range() Exclusivity Trap',
      lead: 'The range(start, stop) function stops one step before the stop parameter.',
      paragraphs: [
        'Just like sequence slicing, Python\'s `range(a, b)` generates numbers in the half-open interval $[a, b)$. It starts at $a$ and increments until it reaches $b - 1$. It never produces $b$.',
        'Beginners frequently write `range(1, 10)` expecting numbers 1 through 10, but it only generates 1 through 9. To include 10, the call must be `range(1, 11)`.',
        'Similarly, when looping backwards with a negative step, `range(10, 0, -1)` stops at `1`, excluding `0`. If you need to include index 0, the stop bound must be `-1`: `range(10, -1, -1)`.',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `# Want numbers 1 to 5:
# ❌ Generates [1, 2, 3, 4] (missing 5)
wrong = list(range(1, 5))

# ✅ Generates [1, 2, 3, 4, 5]
correct = list(range(1, 6))

# Countdown from 3 to 0:
# ❌ Generates [3, 2, 1] (missing 0!)
bad_countdown = list(range(3, 0, -1))

# ✅ Generates [3, 2, 1, 0] (stops before -1)
good_countdown = list(range(3, -1, -1))
print(good_countdown)  # [3, 2, 1, 0]`,
          caption: 'Stop parameter behavior in forward and reverse range() calls.',
        },
      ],
    },
    {
      id: 'sec-slice-stop-trap',
      title: '3. Slicing Off-by-One Traps',
      lead: 'Slicing off-by-one errors usually result from confusion between cardinal length and zero-based stop indices.',
      paragraphs: [
        'If you have a list `items = ["A", "B", "C", "D", "E"]` and you want the first 3 items, you write `items[:3]`. Because the stop is 3, you get items at indices 0, 1, and 2 (a total of 3 items).',
        'A common mistake is thinking: "The last item I want is at index 2, but stop is exclusive, so maybe I need something else?" Or thinking: "Index 3 is the 4th item, so items[:3] will give me 4 items." Both confusions lead programmers to write `items[:2]` (accidentally getting only 2 items) or `items[:4]` (getting 4 items).',
        'Remember the cardinal rule: for any slice `items[0:k]`, the number of elements returned is exactly $k$.',
      ],
      callout: {
        type: 'note',
        title: 'The Invariant of Half-Open Intervals',
        content:
          'For any non-negative start and stop where start <= stop <= len(seq), len(seq[start:stop]) == stop - start. If you want k items starting from 0, stop must be k.',
      },
    },
    {
      id: 'sec-boundary-inspection',
      title: '4. The 3-Point Boundary Inspection Protocol',
      lead: 'Test edge cases methodically using sequences of length 0, 1, and maximum.',
      paragraphs: [
        'Whenever you write or debug a function that indexes or slices a sequence, test it mentally or with automated assertions against three specific inputs:',
        '1. **The Empty Input ($N = 0$)**: Does your code crash with `IndexError` because it assumed at least one item existed? (e.g. `items[0]` on `[]`).',
        '2. **The Single-Item Input ($N = 1$)**: Does a loop execute once as expected, or does a fencepost condition cause it to execute zero times or twice?',
        '3. **The Final Element ($N = \\text{len}$)**: Does the loop or slice successfully touch the very last element at index $N - 1$, or does it stop prematurely at $N - 2$?',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `def get_first_and_last(seq):
    # Defensive boundary check for empty sequences (N = 0)
    if not seq:
        return None, None
    # Safe access for N >= 1
    return seq[0], seq[-1]

# Boundary verification:
assert get_first_and_last([]) == (None, None)       # N = 0
assert get_first_and_last(["solo"]) == ("solo", "solo") # N = 1
assert get_first_and_last([1, 2, 3]) == (1, 3)     # N = 3`,
          caption: 'Boundary verification protocol on sequence functions.',
        },
      ],
    },
  ],

  workedExample: {
      id: 'ex-cm023-l03-pagination',
      title: 'Fixing an Off-by-One Defect in Database Pagination',
      context: 'A web app displays records in pages of size `page_size`.',
      scenario: 'A developer wrote: `start = page * page_size; end = start + page_size - 1; return items[start:end]`. On page_size=5, each page only showed 4 items!',
      steps: [
        {
          stepNumber: 1,
          title: 'Calculate expected item count',
          action: 'Inspect slice length rule',
          explanation: 'Slice length is end - start. Here: (start + page_size - 1) - start = page_size - 1.',
          codeOrStructure: 'page_size = 5\nend = start + 5 - 1  # end = start + 4\n# slice length is 4, not 5!',
          expectedOutcome: 'Identified root cause: subtract-1 is wrong for slice stop bounds',
        },
        {
          stepNumber: 2,
          title: 'Repair the slice stop boundary',
          action: 'Set end = start + page_size',
          explanation: 'Because stop is non-inclusive, end must be start + page_size to capture all 5 elements.',
          codeOrStructure: 'end = start + page_size\n# items[0:5] captures indices 0, 1, 2, 3, 4 (5 elements)',
          expectedOutcome: 'Slice returns exactly 5 items per page',
        },
        {
          stepNumber: 3,
          title: 'Verify with boundary inputs',
          action: 'Test with items = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]',
          explanation: 'Page 0 returns [0..4] (5 items); Page 1 returns [5..9] (5 items). Clean, non-overlapping partition.',
          codeOrStructure: 'assert items[0:5] == [0, 1, 2, 3, 4]\nassert items[5:10] == [5, 6, 7, 8, 9]',
          expectedOutcome: 'Zero items omitted, zero items duplicated',
        },
      ],
      takeaway: 'Never subtract 1 from a slice stop bound; half-open interval stops already exclude the boundary.',
    },

  misconceptions: [
    {
      id: 'misc-cm023-l03-subtract-one',
      misconception: 'Because indices are zero-based, you should always subtract 1 when slicing.',
      reality: 'Subtract 1 only when targeting a direct index (e.g. seq[len(seq) - 1]). In slices seq[:k], the stop index is already exclusive, so k gives exactly k items.',
      whyItMatters: 'Subtracting 1 in slices silently clips off the last requested item.',
    },
    {
      id: 'misc-cm023-l03-len-in-loop',
      misconception: 'Writing while i <= len(seq): is safe as long as you do not do anything inside the loop.',
      reality: 'If the loop body accesses seq[i], the final iteration when i == len(seq) crashes with IndexError.',
      whyItMatters: 'Always use while i < len(seq): or, better yet, a standard for item in seq: loop.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm023-l03',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Diagnosing Loop Boundary Off-by-One',
    prompt: 'Examine this function intended to sum all elements in a non-empty list of numbers:\n\n```python\ndef compute_sum(numbers):\n    total = 0\n    for i in range(1, len(numbers)):\n        total += numbers[i]\n    return total\n```\n\nWhat off-by-one bug is present in this code?',
    options: [
      {
        id: 'opt-a',
        text: 'It starts at index 1 instead of 0, so the first element (numbers[0]) is silently ignored.',
        isCorrect: true,
        explanation:
          'Correct! In Python, zero-based indexing means the first item is at index 0. range(1, len(numbers)) begins at index 1, completely omitting numbers[0] from the sum.',
      },
      {
        id: 'opt-b',
        text: 'It crashes with IndexError on the last element because len(numbers) is out of bounds.',
        isCorrect: false,
        explanation: 'Incorrect: range(a, b) stops at b - 1, which is len(numbers) - 1 (the valid final index). It does not crash, but it misses numbers[0].',
      },
      {
        id: 'opt-c',
        text: 'It adds the last element twice.',
        isCorrect: false,
        explanation: 'Incorrect: range() increments by 1 and visits each index once.',
      },
      {
        id: 'opt-d',
        text: 'The function has no bug and computes the sum correctly.',
        isCorrect: false,
        explanation: 'Incorrect: For numbers = [10, 20, 30], compute_sum returns 50 instead of 60.',
      },
    ],
    hint: 'Check the start value passed to range(). What index does the first element of numbers have?',
    evidenceNote: 'Assesses ability to identify omission of zero-index element in loop bounds.',
    version: '1.0.0',
    answerKeyRevision: 'cm023l03-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm023-l03',
    title: 'Independent Practice: Fixing Trailing Character Invariants',
    scenario:
      'You are reviewing a colleague\'s code designed to format breadcrumb navigation strings:\n```python\ndef make_breadcrumbs(crumbs):\n    # crumbs is a list of strings, e.g. ["Home", "Settings", "Profile"]\n    res = ""\n    for i in range(len(crumbs)):\n        res += crumbs[i] + " > "\n    return res[:len(res) - 2]\n```\nOn input `["Home"]`, it returns `"Home "` instead of `"Home"`. On `[]`, it crashes with empty string slice weirdness.',
    prompt:
      'Which refactored implementation is completely free of off-by-one defects and handles empty lists gracefully?',
    options: [
      {
        id: 'p-opt-a',
        text: '```python\ndef make_breadcrumbs(crumbs):\n    if not crumbs:\n        return ""\n    return " > ".join(crumbs)\n```',
        isCorrect: true,
        explanation:
          'Correct! Using " > ".join(crumbs) delegates the fencepost delimiter spacing to Python\'s built-in C implementation, perfectly placing delimiters between items and producing "" for empty inputs without string slicing.',
      },
      {
        id: 'p-opt-b',
        text: '```python\ndef make_breadcrumbs(crumbs):\n    return " > ".join(crumbs) if len(crumbs) > 1 else crumbs[0]\n```',
        isCorrect: false,
        explanation: 'Incorrect: If crumbs is empty ([]), crumbs[0] crashes with IndexError.',
      },
      {
        id: 'p-opt-c',
        text: '```python\ndef make_breadcrumbs(crumbs):\n    res = ""\n    for i in range(0, len(crumbs) - 1):\n        res += crumbs[i] + " > "\n    return res + crumbs[-1]\n```',
        isCorrect: false,
        explanation: 'Incorrect: If crumbs is empty ([]), crumbs[-1] crashes with IndexError.',
      },
      {
        id: 'p-opt-d',
        text: '```python\ndef make_breadcrumbs(crumbs):\n    return "".join(crumbs) + " > "\n```',
        isCorrect: false,
        explanation: 'Incorrect: This concats crumbs without separators and appends a trailing " > ".',
      },
    ],
    rubric: {
      observableCriteria: [
        'Recognizes the vulnerability of manual fencepost string slicing (res[:len(res) - 2]).',
        'Tests the empty input boundary condition (N = 0) to prevent IndexError.',
        'Employs str.join() as the canonical solution to inter-element delimiter insertion.',
      ],
      evidenceMethod: 'Code selection with boundary analysis and crash scenario verification',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies mastery over fencepost bugs and boundary handling.',
  },

  recap: {
    summaryPoints: [
      'An off-by-one error (OBOE) is a boundary defect caused by iterating or slicing one time too many or too few.',
      'The fencepost problem reminds us that N items have N - 1 gaps between them.',
      'range(start, stop) stops at stop - 1. To include N, write range(start, N + 1).',
      'In a slice seq[0:k], exactly k elements are extracted; do not subtract 1 from the stop bound.',
      'Always test functions against the 3 boundary conditions: N = 0 (empty), N = 1 (single item), and N = max.',
    ],
    deliberatePracticePrompt:
      'Write a function `chunk_list(data, size)` that splits a list into sublists of length `size`. Use while or range stepping. Test it with len(data) = 0, len(data) < size, and len(data) % size != 0. Verify zero items are lost.',
    nextSuggestedOutcome: {
      id: 'CM-024-L01',
      title: 'Choose lists, tuples, sets and dictionaries appropriately',
      status: 'Planned Outcome',
    },
  },
}
