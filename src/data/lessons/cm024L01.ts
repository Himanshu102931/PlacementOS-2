import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM024_L01: LessonDefinition = {
  metadata: {
    id: 'CM-024-L01',
    moduleId: 'CM-024',
    moduleTitle: 'Collections and lookup',
    competencyId: 'PROG-PY-06',
    competencyTitle: 'Apply lists, tuples, sets, and dictionaries with appropriate time complexity trade-offs',
    title: 'Choosing Appropriate Data Structures: Lists, Tuples, Sets, and Dictionaries',
    family: 'Python',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-023-L01',
        title: 'Indexing and Slicing Sequences Safely',
        status: 'satisfied',
        detail: 'Familiarity with Python sequence types and indexing operations.',
      },
      {
        id: 'CM-017-L03',
        title: 'Explain mutability, aliasing and references with examples',
        status: 'satisfied',
      },
    ],
    learningObjectives: [
      'Compare lists, tuples, sets, and dictionaries across mutability, ordering, uniqueness, and lookup complexity.',
      'Select tuples for fixed heterogeneous records and hashable dictionary keys.',
      'Leverage sets for instant O(1) membership testing and automatic element deduplication.',
      'Use dictionaries for key-value associations and structured record lookups.',
      'Avoid performance traps like linear O(N) membership testing in large lists.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm024l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-024-L01',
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
        title: 'Python Documentation: Data Structures (Chapter 5)',
        url: 'https://docs.python.org/3/tutorial/datastructures.html',
        note: 'Canonical guide to built-in compound data types and their capabilities.',
      },
      {
        title: 'Python TimeComplexity Wiki',
        url: 'https://wiki.python.org/moin/TimeComplexity',
        note: 'Official algorithmic asymptotic complexity for standard operations on Python collections.',
      },
    ],
  },

  epigraph: {
    quote: 'Data structures, not algorithms, are central to programming. Choose the right data representation, and the algorithms will almost write themselves.',
    citation: 'Rob Pike, Rules of Programming (1989)',
  },

  why: {
    context:
      'Beginners often default to using lists for everything: searching for items, storing key-value pairs as pairs of lists, and collecting unique entries. While lists are flexible, using a list where a set or dictionary belongs leads to sluggish programs that slow to a crawl on large datasets and code cluttered with manual lookup loops.',
    importance:
      'Understanding the trade-offs between Python’s four primary compound types (list, tuple, set, dict) is the cornerstone of writing clean, fast, and scalable Python applications.',
    successCriteria: [
      'State from memory the mutability and lookup time complexity of list, tuple, set, and dict.',
      'Choose the most optimal data structure for a given engineering scenario with justification.',
      'Refactor an O(N) list search into an O(1) set membership check.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic list operations (.append, indexing).',
      'The difference between mutable and immutable objects in Python.',
    ],
    reassurance:
      'We organize the comparison into a clear decision framework based on three simple questions: Do you need keys? Do you need order? Do items need to be unique?',
  },

  sections: [
    {
      id: 'sec-collection-matrix',
      title: '1. The Four Built-in Compound Structures',
      lead: 'Python provides four foundational collection types, each engineered for distinct computational trade-offs.',
      paragraphs: [
        'Each collection type balances three primary attributes: **mutability** (can elements be added, removed, or replaced in-place?), **ordering** (is the sequence order guaranteed?), and **uniqueness** (are duplicate elements allowed?).',
        '1. **List (`[...]`)**: An ordered, mutable sequence of arbitrary objects. Excellent for sequences where insertion order matters and elements change frequently.',
        '2. **Tuple (`(...)`)**: An ordered, immutable sequence. Used to bundle fixed heterogeneous records (like coordinates or database row fields) and as hashable keys in dictionaries.',
        '3. **Set (`{...}`)**: An unordered collection of unique, hashable objects. Optimized for lightning-fast membership testing (`x in s`) and mathematical set operations.',
        '4. **Dictionary (`{k: v}`)**: A mutable mapping of unique keys to arbitrary values. Insertion order is preserved (guaranteed since Python 3.7). Optimized for fast lookup by key.',
      ],
      tables: [
        {
          id: 'tbl-collection-comparison',
          caption: 'Comprehensive Comparison of Python Built-in Collections',
          headers: ['Type', 'Syntax', 'Mutable?', 'Ordered?', 'Duplicates?', 'Lookup Complexity (in)'],
          rows: [
            ['List', '`[1, 2, 3]`', 'Yes', 'Yes', 'Yes', '$O(N)$ (linear scan)'],
            ['Tuple', '`(1, 2, 3)`', 'No', 'Yes', 'Yes', '$O(N)$ (linear scan)'],
            ['Set', '`{1, 2, 3}`', 'Yes', 'No', 'No (unique)', '$O(1)$ (hash table average)'],
            ['Dictionary', '`{"a": 1}`', 'Yes', 'Yes (keys)', 'Keys: No, Values: Yes', '$O(1)$ (hash table average)'],
          ],
        },
      ],
    },
    {
      id: 'sec-lookup-complexity',
      title: '2. The O(N) vs. O(1) Membership Performance Gap',
      lead: 'Searching for an item in a list checks every element; searching in a set or dictionary jumps directly to the memory bucket.',
      paragraphs: [
        'When you check `target in my_list`, Python starts at index 0 and inspects each element one-by-one until it finds a match or reaches the end. For a list with 1,000,000 items, checking for an absent item requires 1,000,000 equality checks ($O(N)$ linear time).',
        'In contrast, sets and dictionaries use an underlying **hash table**. Python passes the search key through a hash function `hash(key)` to compute an integer offset and jumps directly to that memory bucket. Whether the set contains 10 elements or 10,000,000 elements, membership testing executes almost instantaneously ($O(1)$ constant time).',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `# Simulating membership check performance:
registered_users = ["usr_1", "usr_2", "usr_3", "usr_999999"] # 1M items
user_set = set(registered_users)

target = "usr_999999"

# ❌ In a list: Python checks up to 1,000,000 elements sequentially (slow)
if target in registered_users:
    pass

# ✅ In a set: Python computes hash(target) and inspects the bucket in 1 step (instant)
if target in user_set:
    pass`,
          caption: 'O(N) list search versus O(1) set hash lookup.',
        },
      ],
    },
    {
      id: 'sec-tuples-as-records',
      title: '3. Tuples: Immutability and Structural Integrity',
      lead: 'Tuples are not merely "read-only lists"; they represent cohesive multi-field records.',
      paragraphs: [
        'A common mental trap is viewing tuples as inferior lists with methods removed. In software architecture, immutability is a feature, not a limitation.',
        'Because tuples cannot be modified after creation, passing a tuple to a function guarantees that the function cannot accidentally mutate your data. Furthermore, because tuples containing only immutable objects are hashable, they can serve as dictionary keys or set elements (for example, a grid coordinate `(x, y)` as a map key).',
        'Lists cannot be dictionary keys because their contents can mutate, which would invalidate the hash table bucket location.',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `# Using tuples as dictionary keys for 2D grid coordinates:
elevation_map = {
    (0, 0): 120.5,
    (0, 1): 122.0,
    (1, 0): 119.8,
}
print(elevation_map[(0, 1)])  # 122.0

# ❌ TypeError: unhashable type: 'list'
# bad_map = {[0, 0]: 120.5}`,
          caption: 'Tuples as hashable keys in a dictionary.',
        },
      ],
    },
    {
      id: 'sec-decision-framework',
      title: '4. The Practical Selection Framework',
      lead: 'Follow this three-question decision tree when designing data schemas in Python.',
      paragraphs: [
        '1. **Do you need to associate keys with values?** If yes, use a **dict** (`{"id": 101, "status": "active"}`).',
        '2. **Do you only care about uniqueness or membership testing?** If yes, use a **set** (`{"admin", "editor", "viewer"}`).',
        '3. **Do you have an ordered sequence?**',
        '   - If the sequence represents a fixed record with heterogeneous fields (e.g. `(latitude, longitude, timestamp)`), use a **tuple**.',
        '   - If the sequence contains homogeneous items that will grow, shrink, or be reordered (e.g. `[task1, task2, task3]`), use a **list**.',
      ],
    },
  ],

  workedExample: {
      id: 'ex-cm024-l01-user-dedup',
      title: 'Architecting an Event Processing Pipeline',
      context: 'Processing a stream of server telemetry event records.',
      scenario: 'You need to track: (a) distinct IP addresses that made requests, (b) total requests per endpoint, and (c) a chronological audit log of all events.',
      steps: [
        {
          stepNumber: 1,
          title: 'Select structure for distinct IP addresses',
          action: 'Use a set',
          explanation: 'Only unique IPs matter, and checking if an IP has been seen before requires fast O(1) membership.',
          codeOrStructure: 'unique_ips = set()\nunique_ips.add("192.168.1.1")',
          expectedOutcome: 'Duplicate IPs automatically discarded',
        },
        {
          stepNumber: 2,
          title: 'Select structure for endpoint request counts',
          action: 'Use a dictionary',
          explanation: 'Mapping endpoint strings (keys) to integer hit counts (values) requires key-value mapping.',
          codeOrStructure: 'endpoint_counts = {}\nendpoint_counts["/api/v1/users"] = endpoint_counts.get("/api/v1/users", 0) + 1',
          expectedOutcome: 'Direct count tracking per endpoint',
        },
        {
          stepNumber: 3,
          title: 'Select structure for chronological audit log',
          action: 'Use a list of tuples',
          explanation: 'Chronological order must be preserved with appending, and each event record has fixed fields (timestamp, ip, endpoint).',
          codeOrStructure: 'audit_log = []\naudit_log.append((1731150000, "192.168.1.1", "/api/v1/users"))',
          expectedOutcome: 'Full ordered audit trail preserved',
        },
      ],
      takeaway: 'Composing sets, dicts, and lists of tuples according to access patterns creates an efficient, self-documenting system.',
    },

  misconceptions: [
    {
      id: 'misc-cm024-l01-empty-set',
      misconception: 'Writing s = {} creates an empty set.',
      reality: 's = {} creates an empty dictionary. To create an empty set, you must write s = set().',
      whyItMatters: 'Calling .add() on {} raises an AttributeError because dicts use key assignment or .update(), not .add().',
    },
    {
      id: 'misc-cm024-l01-set-ordering',
      misconception: 'Sets maintain the order in which items were inserted.',
      reality: 'Sets are mathematically unordered. While they may appear ordered in small demonstrations due to hash bucket layouts, order is not guaranteed and cannot be relied upon.',
      whyItMatters: 'Relying on set iteration order creates subtle non-deterministic bugs across different Python sessions and architectures.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm024-l01',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Selecting the Optimal Collection Type',
    prompt:
      'You are developing a feature for a multiplayer game that tracks which players are currently inside a special danger zone. The system checks whether a player is in the zone 60 times per second for thousands of players, and players enter and leave frequently. Which data structure should represent the players in the danger zone?',
    options: [
      {
        id: 'opt-a',
        text: 'A `set` of player IDs',
        isCorrect: true,
        explanation:
          'Correct! Checking `player_id in danger_zone` executes in O(1) average time, and adding/removing players via `.add()` and `.discard()` is also O(1). This easily handles 60 Hz checks for thousands of entities.',
      },
      {
        id: 'opt-b',
        text: 'A `list` of player IDs',
        isCorrect: false,
        explanation:
          'Incorrect: Checking `player_id in list` requires scanning through up to all players (O(N) time). Doing this 60 times a second for thousands of players will cause severe frame drops.',
      },
      {
        id: 'opt-c',
        text: 'A `tuple` of player IDs',
        isCorrect: false,
        explanation:
          'Incorrect: Tuples are immutable; adding or removing a player requires creating an entirely new tuple copy every time.',
      },
      {
        id: 'opt-d',
        text: 'A single comma-separated `string` of player IDs',
        isCorrect: false,
        explanation:
          'Incorrect: Substring matching in a delimited string is slow, error-prone (e.g. false positives matching substrings), and unidiomatic.',
      },
    ],
    hint: 'Consider the operation that happens most frequently: checking membership (is player in zone?). Which collection has O(1) membership check and mutable addition/removal?',
    evidenceNote: 'Assesses architectural selection of sets over lists based on computational complexity constraints.',
    version: '1.0.0',
    answerKeyRevision: 'cm024l01-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm024-l01',
    title: 'Independent Practice: Deduplicating and Mapping Survey Tags',
    scenario:
      'You receive a list of survey responses where respondents submit keywords:\n`raw_submissions = [("alice", ["ai", "python", "ai"]), ("bob", ["web", "python"]), ("carol", ["ai", "cloud"])]`\n\nYou need to produce a data structure that allows instantaneous lookup of all unique tags submitted across the entire survey, and another structure to look up the cleaned unique tags submitted by any specific username.',
    prompt:
      'Which representation accurately satisfies these performance and architectural requirements?',
    options: [
      {
        id: 'p-opt-a',
        text: 'Global unique tags as a `set`: `all_tags = set()`. User tag mapping as a `dict` of `sets`: `user_tags = {user: set(tags) for user, tags in raw_submissions}`.',
        isCorrect: true,
        explanation:
          'Correct! The global `set` provides automatic deduplication and O(1) membership checks. The `dict` mapping username -> `set` provides O(1) user lookup and per-user tag deduplication.',
      },
      {
        id: 'p-opt-b',
        text: 'Global unique tags as a `list`: `all_tags = []`. User tag mapping as a `list` of tuples: `user_tags = raw_submissions`.',
        isCorrect: false,
        explanation: 'Incorrect: Both structures allow duplicate tags and require O(N) linear scans for every lookup.',
      },
      {
        id: 'p-opt-c',
        text: 'Store everything in a single `tuple`: `all_data = tuple(raw_submissions)`.',
        isCorrect: false,
        explanation: 'Incorrect: A tuple does not deduplicate tags or provide direct key-value lookup by username.',
      },
      {
        id: 'p-opt-d',
        text: 'Store global tags in a `dict` mapping integers to lists: `all_tags = {0: ["ai", "python"]}`.',
        isCorrect: false,
        explanation: 'Incorrect: Using integer keys to mimic array indexing misses the purpose of dictionaries and fails to deduplicate tags.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Selects set for automated element deduplication and O(1) collection union.',
        'Selects dict for direct key-based entity retrieval.',
        'Avoids redundant list traversals for membership verification.',
      ],
      evidenceMethod: 'Structural schema analysis and algorithmic complexity evaluation',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies appropriate pairing of sets and dictionaries in real data modeling.',
  },

  recap: {
    summaryPoints: [
      'Lists are ordered and mutable: optimal for homogenous collections where sequence position matters.',
      'Tuples are ordered and immutable: ideal for heterogeneous multi-field records and hashable dictionary keys.',
      'Sets are unordered collections of unique items: provide O(1) membership testing and set algebra.',
      'Dictionaries map unique keys to values: provide O(1) key lookup and preserve insertion order.',
      'Never use a list for repeated "in" membership checks on large datasets; convert to a set.',
    ],
    deliberatePracticePrompt:
      'Open Python. Create a list of 100,000 numbers with duplicates. Time `target in my_list` versus converting to a set and checking `target in my_set` using the `time` module. Observe the difference.',
    nextSuggestedOutcome: {
      id: 'CM-024-L02',
      title: 'Perform lookup, mutation and counting tasks',
      status: 'Planned Outcome',
    },
  },
}
