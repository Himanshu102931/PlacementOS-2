import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM023_L02: LessonDefinition = {
  metadata: {
    id: 'CM-023-L02',
    moduleId: 'CM-023',
    moduleTitle: 'Sequences and text',
    competencyId: 'PROG-PY-05',
    competencyTitle: 'Manipulate strings, lists, and sequential data with indexing, slicing, and methods',
    title: 'Traversing and Transforming Lists and Strings',
    family: 'Python',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-023-L01',
        title: 'Indexing and Slicing Sequences Safely',
        status: 'satisfied',
        detail: 'Understanding of zero-based indexing and sequence lengths.',
      },
      {
        id: 'CM-005-L03',
        title: 'Explain state changes in a short program',
        status: 'satisfied',
      },
    ],
    learningObjectives: [
      'Iterate over sequences idiomatically using for-in loops without manual counter management.',
      'Use enumerate() when both index positions and element values are required.',
      'Transform sequence elements into new lists using the accumulator pattern and list comprehensions.',
      'Explain the performance penalty of quadratic string concatenation and use str.join() instead.',
      'Respect string immutability by capturing return values from string transformation methods.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm023l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-023-L02',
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
        title: 'Python Tutorial: More on Lists and Data Structures',
        url: 'https://docs.python.org/3/tutorial/datastructures.html',
        note: 'Official guide to list comprehensions, loop techniques, and sequence operations.',
      },
      {
        title: 'Raymond Hettinger: Transforming Code into Beautiful, Idiomatic Python (PyCon)',
        url: 'https://peps.python.org/pep-0279/',
        note: 'PEP 279 introducing enumerate() to replace range(len(seq)).',
      },
    ],
  },

  epigraph: {
    quote: 'Looping over a collection by index is an antique idiom. Loop over the items directly; when you truly need the index, ask enumerate() to count for you.',
    citation: 'Raymond Hettinger, Python Core Developer',
  },

  why: {
    context:
      'Data rarely arrives in the exact format required for analysis or presentation. Programmers constantly traverse collections to clean strings, filter numbers, or reshape records. Beginners often carry over C-style index loops (like range(len(data))), which are verbose, error-prone, and unidiomatic.',
    importance:
      'Mastering idiomatic traversal and transformation allows you to write concise, bug-free, and high-performance Python code while avoiding common pitfalls like quadratic string allocation and in-loop mutation bugs.',
    successCriteria: [
      'Replace manual index-loop patterns with direct iteration or enumerate().',
      'Convert an accumulator for-loop into an equivalent, readable list comprehension.',
      'Demonstrate why str.join() executes in linear O(N) time compared to quadratic O(N^2) loop concatenation.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic for loop syntax in Python (`for x in ...:`).',
      'Knowledge that strings in Python cannot be modified in place (they are immutable).',
    ],
    reassurance:
      'We contrast old-fashioned manual looping with modern Pythonic patterns side-by-side so you can immediately see the clarity and safety advantages.',
  },

  sections: [
    {
      id: 'sec-idiomatic-traversal',
      title: '1. Direct Traversal vs. The range(len()) Anti-Pattern',
      lead: 'Python for-loops are "for-each" iterators: they draw items directly from the sequence.',
      paragraphs: [
        'In languages like C or Java, iterating over an array requires maintaining an index counter `i`, checking `i < length`, and incrementing `i`. Beginners often try to replicate this in Python by writing `for i in range(len(items)): val = items[i]`.',
        'In Python, sequences are directly iterable. Writing `for item in items:` is cleaner, eliminates the possibility of out-of-bounds indexing bugs, and communicates your intent directly.',
        'If your logic genuinely requires the current index (for example, displaying a numbered list to a user), use Python\'s built-in `enumerate(sequence, start=0)`. It yields a tuple of `(index, item)` on each iteration.',
      ],
      keyTerms: [
        {
          term: 'Iterable',
          definition: 'Any Python object capable of returning its members one at a time, allowing it to be iterated over in a for-loop.',
        },
        {
          term: 'enumerate()',
          definition: 'A built-in generator function that yields pairs containing a count (from start, which defaults to 0) and the values obtained from iterating over an iterable.',
        },
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `languages = ["Python", "TypeScript", "Rust", "Go"]

# ❌ Clunky anti-pattern (avoid unless mutating or stepping):
for i in range(len(languages)):
    print(f"{i + 1}. {languages[i]}")

# ✅ Idiomatic direct iteration (when index is not needed):
for lang in languages:
    print(lang.upper())

# ✅ Idiomatic indexed iteration using enumerate():
for idx, lang in enumerate(languages, start=1):
    print(f"{idx}. {lang}")`,
          caption: 'Comparing direct iteration, enumerate(), and the range(len()) anti-pattern.',
        },
      ],
    },
    {
      id: 'sec-accumulating-lists',
      title: '2. Accumulation Patterns and List Comprehensions',
      lead: 'Transforming a sequence typically involves mapping elements through a function or filtering them.',
      paragraphs: [
        'The classical accumulation pattern starts with an empty list `result = []`, iterates over the input collection, evaluates each item, and calls `result.append(new_val)`.',
        'Python provides **list comprehensions**, which compress this map-and-filter workflow into an expressive single expression: `[expression for item in iterable if condition]`.',
        'Comprehensions are not merely syntactic sugar: because their bytecode loop executes at the C level inside the Python interpreter without repeated attribute lookups for `.append`, they are significantly faster than manual accumulator loops.',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `raw_scores = [78, 92, 45, 88, 61, 99, 54]

# Goal: Extract curved scores (+5 points) for passing grades (>= 60)

# Approach 1: Classical accumulator loop
curved_scores = []
for score in raw_scores:
    if score >= 60:
        curved_scores.append(score + 5)

# Approach 2: Idiomatic list comprehension
curved_comp = [score + 5 for score in raw_scores if score >= 60]

print(curved_scores == curved_comp)  # True: [83, 97, 93, 66, 104]`,
          caption: 'Accumulator loop versus equivalent list comprehension.',
        },
      ],
    },
    {
      id: 'sec-string-transformation',
      title: '3. String Immutability and Efficient Joining',
      lead: 'Because strings cannot be modified in place, repeated concatenation inside loops creates massive memory overhead.',
      paragraphs: [
        'Python strings are immutable. When you write `s = s + char`, Python cannot expand the existing string in memory. Instead, it must allocate an entirely new string of length $k + 1$ and copy all previous characters over.',
        'If you concatenate characters inside a loop of length $N$, the total characters copied is $1 + 2 + 3 + \\dots + N = \\frac{N(N+1)}{2}$, resulting in $O(N^2)$ quadratic time complexity. For large strings, this causes noticeable freezes.',
        'The high-performance solution is to collect pieces in a mutable list and join them all at once using `"".join(pieces)`. Python measures the total length beforehand, allocates memory once, and copies all pieces in linear $O(N)$ time.',
      ],
      callout: {
        type: 'analogy',
        title: 'Building a Wall vs. Photocopying',
        content:
          'Repeatedly concatenating strings is like writing a book by photocopying all previously written pages onto a larger binder every time you type a single new word. Using str.join() is like writing each page independently in a notepad and binding them together in a single pass at the end.',
        limitation:
          'Modern CPython includes an internal peephole optimization that allows in-place string concatenation in trivial scripts if there are no other references to the string, but relying on this optimization is brittle and bad practice.',
      },
      codeBlocks: [
        {
          language: 'python',
          code: `# ❌ Inefficient O(N^2) string building:
words = ["PlacementOS", "is", "a", "structured", "system"]
sentence = ""
for w in words:
    sentence += w + " "  # Copies sentence repeatedly!

# ✅ Efficient O(N) string joining:
clean_sentence = " ".join(words)
print(clean_sentence)  # 'PlacementOS is a structured system'

# Stripping and filtering characters cleanly:
messy_text = "  #Data_Science!  "
cleaned = "".join([ch for ch in messy_text if ch.isalnum() or ch == '_'])
print(cleaned)  # 'Data_Science'`,
          caption: 'Efficient string transformation using str.join().',
        },
      ],
    },
  ],

  workedExample: {
      id: 'ex-cm023-l02-slugify',
      title: 'Building a URL-Safe Slug Generator',
      context: 'Converting user-provided article titles into URL-friendly slugs.',
      scenario: 'Given " 10 Quick Tips: Learning Python 3! ", produce "10-quick-tips-learning-python-3".',
      steps: [
        {
          stepNumber: 1,
          title: 'Clean and lowercase',
          action: 'Trim whitespace and convert to lowercase',
          explanation: 'title.strip().lower() creates a clean base string.',
          codeOrStructure: 'text = " 10 Quick Tips: Learning Python 3! ".strip().lower()',
          expectedOutcome: 'text is "10 quick tips: learning python 3!"',
        },
        {
          stepNumber: 2,
          title: 'Filter alphanumeric characters and spaces',
          action: 'Use a comprehension to retain only safe characters',
          explanation: 'Discard punctuation like ":" and "!" while keeping spaces and digits.',
          codeOrStructure: 'filtered = [c if c.isalnum() else " " for c in text]',
          expectedOutcome: 'Punctuation replaced with whitespace',
        },
        {
          stepNumber: 3,
          title: 'Join words with hyphens',
          action: 'Split into word tokens and join with "-"',
          explanation: '"".join(filtered).split() collapses multiple spaces, and "-".join(...) joins them.',
          codeOrStructure: 'slug = "-".join("".join(filtered).split())',
          expectedOutcome: 'slug == "10-quick-tips-learning-python-3"',
        },
      ],
      takeaway: 'Chaining comprehension filtering with split() and join() handles irregular whitespace and punctuation gracefully.',
    },

  misconceptions: [
    {
      id: 'misc-cm023-l02-in-loop-mutation',
      misconception: 'You can safely delete or insert elements into a list while iterating directly over it.',
      reality: 'Mutating a list while iterating over it shifts index positions behind the iterator, causing it to skip elements or repeat iterations unpredictably.',
      whyItMatters: 'If you need to filter a list, create a new list via comprehension or slice a shallow copy (for item in items[:]:).',
    },
    {
      id: 'misc-cm023-l02-string-method-mutation',
      misconception: 'Calling s.upper() modifies the string s in place.',
      reality: 'Strings are immutable. s.upper() returns a new string. If you do not assign the result back (s = s.upper()), the change is lost.',
      whyItMatters: 'Beginners frequently write s.strip() on one line and wonder why s still has trailing spaces on the next line.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm023-l02',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Predicting Transformation Outputs',
    prompt: 'What is the output of the following Python code snippet?\n\n```python\nwords = ["cat", "elephant", "dog", "hippopotamus"]\nresult = [w[:3].upper() for w in words if len(w) > 3]\nprint(result)\n```',
    options: [
      {
        id: 'opt-a',
        text: "['ELE', 'HIP']",
        isCorrect: true,
        explanation:
          'Correct! The filter `if len(w) > 3` filters out "cat" (len 3) and "dog" (len 3). For the remaining words ("elephant" and "hippopotamus"), `w[:3]` takes the first 3 characters ("ele", "hip") and `.upper()` converts them to uppercase ("ELE", "HIP").',
      },
      {
        id: 'opt-b',
        text: "['CAT', 'ELE', 'DOG', 'HIP']",
        isCorrect: false,
        explanation: 'Incorrect: The if condition `len(w) > 3` strictly excludes words with length 3 or less.',
      },
      {
        id: 'opt-c',
        text: "['ELEPHANT', 'HIPPOPOTAMUS']",
        isCorrect: false,
        explanation: 'Incorrect: The expression `w[:3]` extracts only the first 3 characters before uppercasing.',
      },
      {
        id: 'opt-d',
        text: "['CAT', 'DOG']",
        isCorrect: false,
        explanation: 'Incorrect: The condition checks `len(w) > 3`, not `len(w) <= 3`.',
      },
    ],
    hint: 'First filter the list to find which words have more than 3 letters. Then apply w[:3].upper() to each remaining word.',
    evidenceNote: 'Checks ability to trace list comprehension filtering and transformation simultaneously.',
    version: '1.0.0',
    answerKeyRevision: 'cm023l02-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm023-l02',
    title: 'Independent Practice: Formatting User Directory Records',
    scenario:
      'You are given a list of raw email strings from an old database:\n`raw_emails = [" Alice@Example.COM ", "bob@domain.org", "   ", "CHARLIE@CORP.NET "]`\n\nYou need to produce a sorted list of unique, valid email domains in all lowercase (e.g., ["corp.net", "domain.org", "example.com"]).',
    prompt:
      'Which code block extracts the unique lowercase domains correctly without crashing on empty or malformed strings?',
    options: [
      {
        id: 'p-opt-a',
        text: '```python\ndomains = []\nfor email in raw_emails:\n    cleaned = email.strip().lower()\n    if "@" in cleaned:\n        _, domain = cleaned.split("@", 1)\n        if domain not in domains:\n            domains.append(domain)\ndomains.sort()\n```',
        isCorrect: true,
        explanation:
          'Correct! It trims whitespace, ignores blank entries without "@", splits safely on "@" at most once, deduplicates, and sorts the resulting domain names.',
      },
      {
        id: 'p-opt-b',
        text: '```python\ndomains = [e.split("@")[1].strip().lower() for e in raw_emails]\ndomains.sort()\n```',
        isCorrect: false,
        explanation: 'Incorrect: For strings like "   " that have no "@", e.split("@")[1] raises an IndexError.',
      },
      {
        id: 'p-opt-c',
        text: '```python\nfor i in range(len(raw_emails)):\n    if "@" not in raw_emails[i]:\n        raw_emails.pop(i)\n```',
        isCorrect: false,
        explanation: 'Incorrect: Mutating a list in place with .pop() during an index loop causes skipped elements and potential IndexError.',
      },
      {
        id: 'p-opt-d',
        text: '```python\ndomains = raw_emails.strip().split("@")\n```',
        isCorrect: false,
        explanation: 'Incorrect: raw_emails is a list, not a string; calling .strip() directly on a list raises an AttributeError.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Guards against absent delimiters ("@" in string check) before attempting sequence splits.',
        'Normalizes text casing and whitespace defensively.',
        'Avoids mutating sequences in place while traversing them.',
      ],
      evidenceMethod: 'Code selection with edge case and crash scenario validation',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Validates defensive sequence traversal, token splitting, and error prevention.',
  },

  recap: {
    summaryPoints: [
      'Iterate directly over sequence items (for item in items:) rather than using range(len(items)).',
      'Use enumerate(seq, start=0) when you need both the index and the item.',
      'List comprehensions ([expr for x in seq if cond]) provide clean, fast mapping and filtering.',
      'Strings are immutable; repeated concatenation inside loops is O(N^2). Use "".join(list_of_strings) for O(N) performance.',
      'Never insert or delete elements in a list while iterating over it.',
    ],
    deliberatePracticePrompt:
      'Write a function `clean_phone_numbers(raw_list)` that takes strings like ["(555) 123-4567", "555.987.6543", ""] and uses a list comprehension with .isdigit() to return only 10-digit numeric strings. Test it with varied inputs.',
    nextSuggestedOutcome: {
      id: 'CM-023-L03',
      title: 'Identify and repair off-by-one errors',
      status: 'Planned Outcome',
    },
  },
}
