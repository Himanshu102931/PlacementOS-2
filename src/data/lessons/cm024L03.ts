import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM024_L03: LessonDefinition = {
  metadata: {
    id: 'CM-024-L03',
    moduleId: 'CM-024',
    moduleTitle: 'Collections and lookup',
    competencyId: 'PROG-PY-06',
    competencyTitle: 'Apply lists, tuples, sets, and dictionaries with appropriate time complexity trade-offs',
    title: 'Handling Missing Keys and Understanding Hash Table Collisions and Deduplication',
    family: 'Python',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-024-L01',
        title: 'Choosing Appropriate Data Structures: Lists, Tuples, Sets, and Dictionaries',
        status: 'satisfied',
        detail: 'Core collection types and hash table principles.',
      },
      {
        id: 'CM-024-L02',
        title: 'Lookup, Mutation, and Frequency Counting with Dictionaries and Sets',
        status: 'satisfied',
        detail: 'Dictionary lookups, mutations, and counting patterns.',
      },
    ],
    learningObjectives: [
      'Explain what happens under the hood when a missing dictionary key is accessed via direct indexing vs .get().',
      'Distinguish key uniqueness invariants from arbitrary value duplication.',
      'Demonstrate the data loss vulnerability when attempting to invert a dictionary with non-unique values.',
      'Explain the hashability requirement for dictionary keys and set elements.',
      'Use dict.setdefault() and collections.defaultdict to handle nested aggregation safely.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm024l03-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-024-L03',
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
        title: 'Raymond Hettinger: Modern Dictionaries by the Numbers (PyCon)',
        url: 'https://www.youtube.com/watch?v=npw4s1QTmPg',
        note: 'Deep dive into Python compact dictionary hash table architecture.',
      },
      {
        title: 'Python Glossary: Hashable and Mapping',
        url: 'https://docs.python.org/3/glossary.html#term-hashable',
        note: 'Formal definition of hashability, __hash__, and __eq__ contracts in Python.',
      },
    ],
  },

  epigraph: {
    quote: 'An object is hashable if it has a hash value which never changes during its lifetime, and can be compared to other objects. Equality implies equal hash values.',
    citation: 'Python Official Language Reference',
  },

  why: {
    context:
      'Two major sources of confusing runtime bugs in Python arise from dictionary mechanics: (1) crashes from missing keys when parsing variable JSON data, and (2) silent data loss when programmers attempt to invert a dictionary or assume that dictionary values must be unique like keys.',
    importance:
      'Understanding hash table mechanics, key overwriting rules, and default handling prevents application crashes and guarantees data integrity in full-stack applications.',
    successCriteria: [
      'Explain why assigning to an existing dictionary key overwrites the old value without warning.',
      'Safely invert a dictionary by grouping keys into lists when values are not unique.',
      'Explain why a list or set cannot be used as a dictionary key while a tuple or string can.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic dictionary indexing (`d[k]`) and key mutation.',
      'The difference between mutable (lists, dicts) and immutable (strings, integers, tuples) objects.',
    ],
    reassurance:
      'We visualize the internal table structure of keys and values so you can see why keys must be unique and why missing keys cause errors.',
  },

  sections: [
    {
      id: 'sec-missing-keys',
      title: '1. What Really Happens on a Missing Key?',
      lead: 'Accessing an unmapped key forces Python to search the hash table and raise KeyError when no matching entry exists.',
      paragraphs: [
        'When you evaluate `d["age"]`, Python hashes the string `"age"` using `hash("age")` and checks the dictionary’s sparse hash table for an entry matching that hash value and equality.',
        'If the key has never been inserted, Python has no valid object pointer to return. It cannot silently guess what you wanted (returning `None` or `0` by default would create disastrous silent bugs if a key genuinely had `None` or `0` as its stored value). Therefore, Python halts execution by raising a `KeyError`.',
        'To prevent this crash, Python provides four standard patterns:',
        '1. **Pre-check**: `if "age" in d: print(d["age"])`',
        '2. **Fallback read**: `val = d.get("age", 25)`',
        '3. **Insert-if-absent**: `val = d.setdefault("age", 25)` (reads and inserts if missing)',
        '4. **Structured default container**: `collections.defaultdict(list)`',
      ],
      keyTerms: [
        {
          term: 'Hashable',
          definition: 'An object possessing an immutable hash value computed by __hash__() and capable of equality comparison via __eq__().',
        },
        {
          term: 'setdefault()',
          definition: 'A dictionary method that returns the value of key if key is in dict; if not, inserts key with a specified default value and returns that value.',
        },
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `user = {"name": "Elena"}

# ❌ Crashes:
# print(user["role"]) -> KeyError: 'role'

# 1. in pre-check:
if "role" in user:
    print(user["role"])

# 2. .get(): returns 'guest', leaves user unchanged
role = user.get("role", "guest")
print(user)  # Still {"name": "Elena"}

# 3. .setdefault(): returns 'guest' AND inserts "role": "guest"
assigned_role = user.setdefault("role", "guest")
print(user)  # Now {"name": "Elena", "role": "guest"}`,
          caption: 'Handling missing keys: read-only fallback vs. setdefault mutation.',
        },
      ],
    },
    {
      id: 'sec-key-uniqueness-vs-values',
      title: '2. Key Uniqueness vs. Value Duplication',
      lead: 'In any dictionary, keys must be strictly unique, while values can be freely duplicated.',
      paragraphs: [
        'A dictionary is a mathematical function mapping a domain (keys) to a codomain (values). By definition, each key can map to at most ONE value.',
        'If you assign a value to a key that already exists (`d["x"] = 10; d["x"] = 20`), Python does not create a second `"x"` entry. Instead, it locates the existing `"x"` bucket and replaces the old reference with the new one. The previous value is overwritten without warning.',
        'Conversely, values have NO uniqueness restriction. Ten different user IDs can all map to the same role string `"editor"`.',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `# Duplicate keys: later assignments overwrite earlier ones
capitals = {"USA": "New York", "France": "Paris"}
capitals["USA"] = "Washington, D.C."  # Overwrites "New York"
print(capitals)  # {'USA': 'Washington, D.C.', 'France': 'Paris'}

# Duplicate values: completely allowed
roles = {
    "usr_01": "editor",
    "usr_02": "viewer",
    "usr_03": "editor",  # Same value as usr_01
}`,
          caption: 'Key overwriting versus value duplication.',
        },
      ],
    },
    {
      id: 'sec-inverting-dicts',
      title: '3. The Dictionary Inversion Trap',
      lead: 'Inverting a dictionary {v: k for k, v in d.items()} silently drops data if values contain duplicates.',
      paragraphs: [
        'A frequent requirement in software is inverting a lookup table (e.g. given user -> role, find which users have which role).',
        'If you naively write a dictionary comprehension `{role: user for user, role in roles.items()}`, any duplicate roles will overwrite previously processed users, causing catastrophic silent data loss.',
        'To invert a dictionary safely, you must group keys into a collection (such as a list or set) for each distinct value using `defaultdict(list)`.',
      ],
      callout: {
        type: 'warning',
        title: 'Silent Data Loss in Naive Dict Inversion',
        content:
          'If roles = {"alice": "admin", "bob": "admin"}, then {v: k for k, v in roles.items()} produces {"admin": "bob"}. Alice is silently erased from existence!',
      },
      codeBlocks: [
        {
          language: 'python',
          code: `from collections import defaultdict

user_roles = {
    "alice": "admin",
    "bob": "admin",
    "carol": "viewer",
}

# ❌ Buggy naive inversion (erases alice):
buggy = {role: user for user, role in user_roles.items()}
print(buggy)  # {'admin': 'bob', 'viewer': 'carol'} <- alice was deleted!

# ✅ Safe inversion: group into lists
safe_inverted = defaultdict(list)
for user, role in user_roles.items():
    safe_inverted[role].append(user)

print(dict(safe_inverted))
# {'admin': ['alice', 'bob'], 'viewer': ['carol']} (all data preserved!)`,
          caption: 'Safe versus naive dictionary inversion.',
        },
      ],
    },
    {
      id: 'sec-hashability-rule',
      title: '4. Why Keys Must Be Hashable',
      lead: 'Mutable containers cannot be dictionary keys because their contents can change, breaking the hash contract.',
      paragraphs: [
        'For a hash table to find an item in $O(1)$ time, an object’s hash code must remain permanently constant throughout its lifetime.',
        'If a list `[1, 2]` were allowed as a key, Python would place it in bucket 42 based on its hash. If you later called `my_list.append(3)`, the list’s contents would change. If Python computed its hash again, it might point to bucket 99, rendering the key permanently unfindable in the dictionary!',
        'Therefore, Python strictly enforces: only immutable types (strings, integers, floats, booleans, and tuples of immutables) are hashable and allowed as keys.',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `# Allowed: strings, ints, tuples
valid_dict = {
    "id": 1,
    42: "meaning",
    (10, 20): "coordinate"
}

# ❌ TypeError: unhashable type: 'list'
# invalid_dict = {[10, 20]: "coordinate"}

# ❌ TypeError: unhashable type: 'set'
# invalid_dict = {{1, 2}: "group"}`,
          caption: 'Hashable vs. unhashable types as dictionary keys.',
        },
      ],
    },
  ],

  workedExample: {
      id: 'ex-cm024-l03-nested-grouping',
      title: 'Grouping Transactions by Customer ID',
      context: 'Processing a transaction log with multiple purchases per customer.',
      scenario: 'Given transactions: [("c1", 50), ("c2", 20), ("c1", 75), ("c3", 10), ("c2", 30)], calculate total spending and purchase counts per customer.',
      steps: [
        {
          stepNumber: 1,
          title: 'Initialize accumulator with defaultdict',
          action: 'Use defaultdict with lambda or helper structure',
          explanation: 'Each customer needs a sub-record {"total": 0, "count": 0}.',
          codeOrStructure: 'from collections import defaultdict\nsummary = defaultdict(lambda: {"total": 0, "count": 0})',
          expectedOutcome: 'summary auto-initializes sub-dict on first touch',
        },
        {
          stepNumber: 2,
          title: 'Accumulate transaction amounts and counts',
          action: 'Loop over transactions and update sub-dict',
          explanation: 'Accessing summary[cust] creates the sub-dict if missing, then updates total and count.',
          codeOrStructure: 'txs = [("c1", 50), ("c2", 20), ("c1", 75), ("c3", 10), ("c2", 30)]\nfor cust, amt in txs:\n    summary[cust]["total"] += amt\n    summary[cust]["count"] += 1',
          expectedOutcome: 'All transactions grouped without any KeyError',
        },
        {
          stepNumber: 3,
          title: 'Verify grouped values',
          action: 'Inspect customer c1 record',
          explanation: 'c1 spent 50 + 75 = 125 across 2 purchases.',
          codeOrStructure: 'assert summary["c1"] == {"total": 125, "count": 2}',
          expectedOutcome: 'Perfect aggregation confirmed',
        },
      ],
      takeaway: 'defaultdict with structured factories eliminates missing-key boilerplate in multi-field aggregations.',
    },

  misconceptions: [
    {
      id: 'misc-cm024-l03-keys-can-be-lists',
      misconception: 'Any Python variable can be used as a dictionary key.',
      reality: 'Only hashable (immutable) objects can be dictionary keys. Lists, sets, and other dictionaries raise TypeError: unhashable type.',
      whyItMatters: 'Attempting to use lists as keys when caching results causes immediate crashes.',
    },
    {
      id: 'misc-cm024-l03-duplicate-keys-warn',
      misconception: 'Python gives a warning when you overwrite an existing dictionary key.',
      reality: 'Python overwrites existing keys silently without any warning or error.',
      whyItMatters: 'Accidentally using the same key name in multi-step processing silently deletes prior results.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm024-l03',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Identifying Dict Inversion Pitfalls',
    prompt: 'Look at the following dictionary and code snippet:\n\n```python\nphone_book = {\n    "Alice": "555-0100",\n    "Bob": "555-0100",\n    "Charlie": "555-0200",\n}\n\nreversed_book = {number: name for name, number in phone_book.items()}\nprint(len(reversed_book))\n```\n\nWhat is the length of `reversed_book` after execution?',
    options: [
      {
        id: 'opt-a',
        text: '2, because Alice and Bob share the identical phone number, so the second one overwrites the first in reversed_book.',
        isCorrect: true,
        explanation:
          'Correct! The phone number "555-0100" is a value in phone_book, but in reversed_book it becomes a key. Because keys must be unique, "Bob" overwrites "Alice" for the key "555-0100", leaving only 2 keys ("555-0100" and "555-0200").',
      },
      {
        id: 'opt-b',
        text: '3, because all three names are distinct in the original dictionary.',
        isCorrect: false,
        explanation: 'Incorrect: Keys in a dictionary must be unique. Having duplicate values in the source causes key collisions when inverted.',
      },
      {
        id: 'opt-c',
        text: 'ValueError: duplicate dictionary key detected during comprehension',
        isCorrect: false,
        explanation: 'Incorrect: Python does not raise an error when a comprehension produces duplicate keys; it silently overwrites prior values.',
      },
      {
        id: 'opt-d',
        text: '1, because all numbers start with 555',
        isCorrect: false,
        explanation: 'Incorrect: "555-0100" and "555-0200" are distinct strings, so they form two distinct keys.',
      },
    ],
    hint: 'How many unique values exist in phone_book? In reversed_book, those values become the keys.',
    evidenceNote: 'Checks learner recognition of key collision and overwrite behavior during dictionary inversion.',
    version: '1.0.0',
    answerKeyRevision: 'cm024l03-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm024-l03',
    title: 'Independent Practice: Safe Multi-Attribute Indexing',
    scenario:
      'You are building a search index for an e-commerce catalog. Each product is a dictionary: `{"id": "p1", "category": "electronics", "brand": "Sony"}`. You want to create an inverted index that maps `(category, brand)` pairs to lists of product IDs so users can quickly filter products by both attributes.',
    prompt:
      'Which code pattern constructs this composite index safely without throwing KeyError and without overwriting products?',
    options: [
      {
        id: 'p-opt-a',
        text: '```python\nfrom collections import defaultdict\nindex = defaultdict(list)\nfor p in products:\n    key = (p["category"], p["brand"])\n    index[key].append(p["id"])\n```',
        isCorrect: true,
        explanation:
          'Correct! The tuple `(p["category"], p["brand"])` is immutable and hashable, making it a valid dictionary key. `defaultdict(list)` automatically creates an empty list for new keys and appends product IDs without overwriting existing entries.',
      },
      {
        id: 'p-opt-b',
        text: '```python\nindex = {}\nfor p in products:\n    key = [p["category"], p["brand"]]\n    index[key] = p["id"]\n```',
        isCorrect: false,
        explanation: 'Incorrect: Lists cannot be dictionary keys (raises TypeError: unhashable type: "list"), and direct assignment overwrites previous products.',
      },
      {
        id: 'p-opt-c',
        text: '```python\nindex = {p["category"] + p["brand"]: p["id"] for p in products}\n```',
        isCorrect: false,
        explanation: 'Incorrect: Simple concatenation risks collisions (e.g. "a" + "bc" == "ab" + "c") and direct assignment overwrites duplicate brand/category matches.',
      },
      {
        id: 'p-opt-d',
        text: '```python\nindex = {}\nfor p in products:\n    index.setdefault(p["category"], set()).add(p["brand"])\n```',
        isCorrect: false,
        explanation: 'Incorrect: This maps category to brand names, completely omitting the product IDs.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Employs immutable tuples as composite dictionary keys rather than unhashable lists.',
        'Uses list grouping to prevent destructive overwriting of duplicate key combinations.',
        'Applies defaultdict(list) to eliminate manual missing-key initialization code.',
      ],
      evidenceMethod: 'Composite key schema design and collection mutation validation',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies defensive handling of composite dictionary keys and non-destructive grouping.',
  },

  recap: {
    summaryPoints: [
      'Direct access d[k] raises KeyError on missing keys; use d.get(k, default) for safe fallbacks.',
      'd.setdefault(k, default) returns the value AND inserts the default if key was absent.',
      'Dictionary keys must be strictly unique; re-assigning an existing key silently overwrites the old value.',
      'Dictionary values can have duplicates; inverting a dictionary naively will drop duplicate entries.',
      'Only immutable, hashable objects (strings, numbers, tuples of immutables) can be dictionary keys.',
    ],
    deliberatePracticePrompt:
      'Given a list of words, write a function that inverts it into a dictionary mapping word lengths (integers) to lists of words of that length. Ensure all words are preserved.',
    nextSuggestedOutcome: {
      id: 'CM-025-L01',
      title: 'Read and write UTF-8 text safely',
      status: 'Planned Outcome',
    },
  },
}
