import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM024_L02: LessonDefinition = {
  metadata: {
    id: 'CM-024-L02',
    moduleId: 'CM-024',
    moduleTitle: 'Collections and lookup',
    competencyId: 'PROG-PY-06',
    competencyTitle: 'Apply lists, tuples, sets, and dictionaries with appropriate time complexity trade-offs',
    title: 'Lookup, Mutation, and Frequency Counting with Dictionaries and Sets',
    family: 'Python',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-024-L01',
        title: 'Choosing Appropriate Data Structures: Lists, Tuples, Sets, and Dictionaries',
        status: 'satisfied',
        detail: 'Understanding of the four primary built-in collection types.',
      },
    ],
    learningObjectives: [
      'Perform safe lookups in dictionaries using direct indexing and the .get() method with fallback defaults.',
      'Mutate and remove entries in dictionaries and sets using .pop(), .discard(), and .remove().',
      'Iterate through key-value pairs cleanly using the .items() method.',
      'Implement frequency counting algorithms using standard dictionaries, collections.defaultdict, and Counter.',
      'Apply set algebra (union, intersection, difference) to solve practical collection comparison problems.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm024l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-024-L02',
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
        title: 'Python Official Documentation: Mapping Types — dict',
        url: 'https://docs.python.org/3/library/stdtypes.html#mapping-types-dict',
        note: 'Complete specification of dictionary methods, views, and mutation operations.',
      },
      {
        title: 'Python Documentation: collections.Counter and defaultdict',
        url: 'https://docs.python.org/3/library/collections.html',
        note: 'High-performance specialized container datatypes for frequency counts and default values.',
      },
    ],
  },

  epigraph: {
    quote: 'Dictionaries are the lightweight workhorse of Python. When in doubt, count with a dictionary or inspect with a set.',
    citation: 'David Beazley, Python Essential Reference',
  },

  why: {
    context:
      'Counting occurrences of items—such as word frequencies in text, vote totals in elections, or status codes in server logs—is one of the most fundamental programming tasks. Without understanding dictionary idioms like `.get()` or `Counter`, code becomes bloated with verbose nested `if/else` checks and crashes frequently on missing keys.',
    importance:
      'Mastering dictionary lookups, mutations, and set operations equips you with the exact tools needed for data transformation, analytics, caching, and algorithmic problem-solving.',
    successCriteria: [
      'Retrieve dictionary values safely without risking unhandled KeyError exceptions.',
      'Write a clean frequency-counting accumulator in under 5 lines of Python.',
      'Compute common and unique items across two datasets using set intersection and difference operators.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic key-value concept of dictionaries (`d = {"key": "value"}`).',
      'The concept of sets and uniqueness.',
    ],
    reassurance:
      'We step through each dictionary and set method with clear before-and-after state transitions so you know exactly what is happening in memory.',
  },

  sections: [
    {
      id: 'sec-dict-lookup-mutation',
      title: '1. Dictionary Lookup and Mutation Idioms',
      lead: 'Accessing keys directly raises KeyError if the key is absent; .get() provides safe fallback defaults.',
      paragraphs: [
        'Direct subscript access `user[key]` is designed for situations where the key is strictly required to exist. If `key` is missing, Python raises a `KeyError`.',
        'When a key might not be present, use `user.get(key, default)`. If `key` is in the dictionary, `.get()` returns its value; otherwise, it returns the provided fallback `default` (or `None` if omitted) without raising an exception.',
        'To mutate a dictionary, assign to keys (`d[key] = val`) or use `.update(other_dict)`. To remove a key, prefer `.pop(key, default)` over `del d[key]`, as `.pop()` returns the removed value and avoids raising `KeyError` when given a default.',
      ],
      keyTerms: [
        {
          term: 'KeyError',
          definition: 'A built-in exception raised when a mapping (dictionary) key is not found in the set of existing keys.',
        },
        {
          term: 'dict.get(key, default)',
          definition: 'A dictionary method that returns the value for key if key is in the dictionary, else default.',
        },
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `config = {"host": "localhost", "port": 8080}

# Direct access (crashes if absent):
print(config["host"])  # 'localhost'
# print(config["timeout"]) -> raises KeyError: 'timeout'

# Safe lookup with fallback default:
timeout = config.get("timeout", 30)  # Returns 30 without crashing
print(timeout)  # 30

# Safe mutation and removal:
config["use_ssl"] = True  # Insert new key
removed_port = config.pop("port", None)  # Removes 'port' and returns 8080
print(config)  # {'host': 'localhost', 'use_ssl': True}`,
          caption: 'Direct lookup vs. .get(), and safe key removal with .pop().',
        },
      ],
    },
    {
      id: 'sec-frequency-counting',
      title: '2. Frequency Counting: Three Progressive Approaches',
      lead: 'Frequency counting is the process of tallying how many times each distinct value appears in an iterable.',
      paragraphs: [
        'Approach 1: **The .get() Accumulator**. Loop over the items and update the count with `counts[item] = counts.get(item, 0) + 1`. This is concise, universal, and uses only standard dictionary methods.',
        'Approach 2: **collections.defaultdict**. A `defaultdict(int)` automatically supplies `0` as the default value whenever an uninitialized key is accessed, allowing direct increments: `counts[item] += 1`.',
        'Approach 3: **collections.Counter**. The most idiomatic Pythonic tool: `Counter(iterable)` tallies everything in C-speed in a single line and provides handy methods like `.most_common(k)`.',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `from collections import defaultdict, Counter

words = ["apple", "banana", "apple", "cherry", "banana", "apple"]

# Approach 1: Standard dict with .get()
counts_dict = {}
for w in words:
    counts_dict[w] = counts_dict.get(w, 0) + 1
# {'apple': 3, 'banana': 2, 'cherry': 1}

# Approach 2: defaultdict
counts_dd = defaultdict(int)
for w in words:
    counts_dd[w] += 1

# Approach 3: Counter
counts_counter = Counter(words)
print(counts_counter.most_common(2))  # [('apple', 3), ('banana', 2)]`,
          caption: 'Three patterns for frequency counting in Python.',
        },
      ],
    },
    {
      id: 'sec-set-algebra',
      title: '3. Set Mutations and Practical Set Algebra',
      lead: 'Sets support mathematical operations that cleanly solve collection comparison problems.',
      paragraphs: [
        'To add elements to a set, call `s.add(val)`. To remove elements, call `s.discard(val)`, which removes the item if present and does nothing if absent (unlike `s.remove(val)`, which raises `KeyError`).',
        'Set algebra operators provide instant solutions for comparing groups of data:',
        '- **Union (`a | b`)**: Elements present in either `a` or `b` (or both).',
        '- **Intersection (`a & b`)**: Elements present in BOTH `a` and `b`.',
        '- **Difference (`a - b`)**: Elements in `a` that are NOT in `b`.',
        '- **Symmetric Difference (`a ^ b`)**: Elements in either `a` or `b`, but not in both.',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `active_yesterday = {"alice", "bob", "carol"}
active_today = {"bob", "carol", "dan"}

# Who logged in both days? (Intersection)
both_days = active_yesterday & active_today  # {'bob', 'carol'}

# Who logged in yesterday but churned today? (Difference)
churned = active_yesterday - active_today    # {'alice'}

# All unique users seen across both days? (Union)
all_users = active_yesterday | active_today  # {'alice', 'bob', 'carol', 'dan'}`,
          caption: 'Set algebra for cohort analysis and user tracking.',
        },
      ],
    },
  ],

  workedExample: {
      id: 'ex-cm024-l02-log-aggregator',
      title: 'Aggregating Web Server Status Codes',
      context: 'Parsing a list of HTTP status code integers from access logs.',
      scenario: 'Given responses [200, 200, 404, 200, 500, 404, 200], group codes into status classes (2xx, 4xx, 5xx) with counts.',
      steps: [
        {
          stepNumber: 1,
          title: 'Initialize group accumulator',
          action: 'Use defaultdict(int) to collect category counts',
          explanation: 'Categorize each integer status code by integer division // 100.',
          codeOrStructure: 'from collections import defaultdict\nsummary = defaultdict(int)',
          expectedOutcome: 'summary ready to accumulate',
        },
        {
          stepNumber: 2,
          title: 'Iterate and classify',
          action: 'Compute category label and increment',
          explanation: 'code // 100 maps 200 -> 2, 404 -> 4, 500 -> 5.',
          codeOrStructure: 'for code in [200, 200, 404, 200, 500, 404, 200]:\n    category = f"{code // 100}xx"\n    summary[category] += 1',
          expectedOutcome: 'Tally accrued for each category',
        },
        {
          stepNumber: 3,
          title: 'Verify summary results',
          action: 'Convert to regular dictionary and inspect',
          explanation: 'Result has 4 for 2xx, 2 for 4xx, 1 for 5xx.',
          codeOrStructure: 'assert dict(summary) == {"2xx": 4, "4xx": 2, "5xx": 1}',
          expectedOutcome: 'Accurate aggregation verified',
        },
      ],
      takeaway: 'Combining integer arithmetic with dictionary accumulation produces clean, extensible aggregators.',
    },

  misconceptions: [
    {
      id: 'misc-cm024-l02-discard-vs-remove',
      misconception: 'set.discard() and set.remove() are identical synonyms.',
      reality: 'set.remove(x) raises KeyError if x is not in the set. set.discard(x) silently succeeds without error if x is missing.',
      whyItMatters: 'Using .remove() when items may already be absent causes unexpected runtime crashes in cleanup loops.',
    },
    {
      id: 'misc-cm024-l02-get-modifies-dict',
      misconception: 'Calling d.get(key, default) stores default into the dictionary if key is missing.',
      reality: 'd.get() is strictly read-only. It returns the default but does not modify d. If you want to insert the default, use d.setdefault(key, default).',
      whyItMatters: 'Assuming .get() inserted the default leads to confusing bugs when later inspecting the dictionary.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm024-l02',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Predicting Dictionary Mutation Behavior',
    prompt: 'Consider the following Python code:\n\n```python\nscores = {"math": 85, "physics": 90}\ngrade = scores.get("chemistry", 75)\nscores["chemistry"] = scores.get("chemistry", 70) + 5\nprint(scores["chemistry"])\n```\n\nWhat is printed to the console?',
    options: [
      {
        id: 'opt-a',
        text: '75',
        isCorrect: true,
        explanation:
          'Correct! The first line with `grade = scores.get("chemistry", 75)` returns 75 but does NOT insert "chemistry" into `scores`. On the next line, `scores.get("chemistry", 70)` returns the fallback default 70, which is added to 5, resulting in 75. Then `scores["chemistry"] = 75` sets the key to 75.',
      },
      {
        id: 'opt-b',
        text: '80',
        isCorrect: false,
        explanation:
          'Incorrect: scores.get("chemistry", 75) on line 2 did not insert 75 into scores. So on line 3, scores.get("chemistry", 70) returned 70, not 75.',
      },
      {
        id: 'opt-c',
        text: 'KeyError: chemistry',
        isCorrect: false,
        explanation: 'Incorrect: .get() provides safe fallback defaults and never raises KeyError.',
      },
      {
        id: 'opt-d',
        text: '70',
        isCorrect: false,
        explanation: 'Incorrect: The expression adds 5 to the fallback 70, yielding 75.',
      },
    ],
    hint: 'Remember that dict.get() is a pure read operation that does not insert keys into the dictionary.',
    evidenceNote: 'Checks understanding that dict.get() does not mutate dictionary state.',
    version: '1.0.0',
    answerKeyRevision: 'cm024l02-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm024-l02',
    title: 'Independent Practice: Finding Common Interests Across Teams',
    scenario:
      'You are writing an onboarding tool for a tech company. You are given a dictionary mapping team names to sets of technology skills:\n```python\nteams = {\n    "backend": {"python", "sql", "docker", "redis"},\n    "frontend": {"javascript", "typescript", "react", "docker"},\n    "devops": {"docker", "kubernetes", "python", "terraform"},\n}\n```\nYou must write a function `find_common_skill(teams)` that returns the set of skills shared by ALL teams, and another function `backend_exclusive(teams)` that returns skills possessed ONLY by the backend team.',
    prompt:
      'Which implementation correctly uses set operations to compute both outputs?',
    options: [
      {
        id: 'p-opt-a',
        text: '```python\ndef find_common_skill(teams):\n    return set.intersection(*teams.values())\n\ndef backend_exclusive(teams):\n    other_skills = set.union(*(s for t, s in teams.items() if t != "backend"))\n    return teams["backend"] - other_skills\n```',
        isCorrect: true,
        explanation:
          'Correct! set.intersection(*teams.values()) computes the intersection across all sets, returning {"docker"}. For backend_exclusive, computing the union of all non-backend skills and subtracting it from backend skills returns {"sql", "redis"}.',
      },
      {
        id: 'p-opt-b',
        text: '```python\ndef find_common_skill(teams):\n    return teams["backend"] + teams["frontend"] + teams["devops"]\n```',
        isCorrect: false,
        explanation: 'Incorrect: The + operator is not supported between sets; set union uses |.',
      },
      {
        id: 'p-opt-c',
        text: '```python\ndef find_common_skill(teams):\n    return teams["backend"] & teams["frontend"]\n```',
        isCorrect: false,
        explanation: 'Incorrect: This ignores the devops team, failing to check across all teams.',
      },
      {
        id: 'p-opt-d',
        text: '```python\ndef backend_exclusive(teams):\n    return teams["backend"].remove(teams["frontend"])\n```',
        isCorrect: false,
        explanation: 'Incorrect: set.remove() takes a single element, not a set, and mutates in place while returning None.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Applies set.intersection across arbitrary collection values using argument unpacking (*).',
        'Computes set difference (A - B) to identify exclusive elements.',
        'Distinguishes between non-mutating set operators and mutating set methods.',
      ],
      evidenceMethod: 'Set algebra logic selection with multi-set intersection validation',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Validates practical set algebra application to real-world domain records.',
  },

  recap: {
    summaryPoints: [
      'Use dict[key] when the key is guaranteed to exist; use dict.get(key, default) for safe lookups.',
      'dict.get() does not mutate the dictionary or insert the default key.',
      'For frequency counts, use dict.get(x, 0) + 1, defaultdict(int), or collections.Counter.',
      'set.discard() is safer than set.remove() because it does not raise KeyError on missing items.',
      'Use set algebra (&, |, -, ^) for clean, high-performance comparisons between groups.',
    ],
    deliberatePracticePrompt:
      'Given the sentence "the quick brown fox jumps over the lazy dog", write a 3-line script using collections.Counter to find the 3 most frequent letters (ignoring spaces).',
    nextSuggestedOutcome: {
      id: 'CM-024-L03',
      title: 'Explain missing-key and duplicate-value behavior',
      status: 'Planned Outcome',
    },
  },
}
