import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM025_L02: LessonDefinition = {
  metadata: {
    id: 'CM-025-L02',
    moduleId: 'CM-025',
    moduleTitle: 'Files and JSON data',
    competencyId: 'PROG-PY-07',
    competencyTitle: 'Read, write, and serialize persistent files and structured JSON data defensively',
    title: 'Serializing and Deserializing Data with JSON',
    family: 'Python',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-025-L01',
        title: 'Reading and Writing Text Files Safely with UTF-8 and Context Managers',
        status: 'satisfied',
        detail: 'Context managers and UTF-8 file I/O.',
      },
      {
        id: 'CM-024-L01',
        title: 'Choosing Appropriate Data Structures: Lists, Tuples, Sets, and Dictionaries',
        status: 'satisfied',
        detail: 'Dictionary and list structures.',
      },
    ],
    learningObjectives: [
      'Define JSON as a language-independent text serialization format and contrast it with in-memory Python objects.',
      'Serialize Python objects to JSON strings using json.dumps() and directly to files using json.dump().',
      'Deserialize JSON strings to Python data structures using json.loads() and from files using json.load().',
      'Map Python primitive and compound types to their corresponding JSON specifications.',
      'Explain structural asymmetry during round-trip serialization (tuples becoming lists, int keys becoming string keys).',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm025l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-025-L02',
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
        title: 'RFC 8259: The JavaScript Object Notation (JSON) Data Interchange Format',
        url: 'https://datatracker.ietf.org/doc/html/rfc8259',
        note: 'The official Internet Engineering Task Force (IETF) specification for JSON.',
      },
      {
        title: 'Python Official Documentation: json — JSON encoder and decoder',
        url: 'https://docs.python.org/3/library/json.html',
        note: 'Complete API reference for Python standard library JSON functions and type translations.',
      },
    ],
  },

  epigraph: {
    quote: 'JSON is built on two structures: a collection of name/value pairs and an ordered list of values. These are universal data structures realized in virtually all programming languages.',
    citation: 'RFC 8259, IETF JSON Standard',
  },

  why: {
    context:
      'Computer memory is volatile: when a Python program terminates, all variables, dictionaries, and lists are wiped from RAM. To preserve state or communicate across web services, databases, and microservices, data must be converted into a standardized text format. JSON is the lingua franca of internet communication.',
    importance:
      'Every web developer, data engineer, and systems programmer works with JSON daily. Knowing how Python converts between native objects and JSON text—and understanding type conversion traps like tuples becoming lists—is crucial for data integrity.',
    successCriteria: [
      'Distinguish the "s" methods (dumps/loads for strings) from the non-"s" methods (dump/load for files).',
      'Trace exact type conversions (e.g., Python None becomes JSON null; Python True becomes JSON true).',
      'Demonstrate why sets cannot be serialized to JSON without explicit conversion.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Python dictionaries, lists, and basic primitives (int, float, bool, None).',
      'File operations using `with open(...)`.',
    ],
    reassurance:
      'We clearly separate JSON strings from native Python objects, and provide a lookup table that maps every Python type directly to its JSON counterpart.',
  },

  sections: [
    {
      id: 'sec-what-is-json',
      title: '1. What is JSON? Text vs. Memory Objects',
      lead: 'JSON is plain text formatted according to strict grammar rules; it is not Python code.',
      paragraphs: [
        '**JSON** stands for JavaScript Object Notation, but it is completely programming-language independent. It represents data as structured UTF-8 text.',
        'Beginners often confuse a Python dictionary in memory with a JSON string. A dictionary like `{"id": 101}` is a live, binary hash table resident in Python RAM. A JSON representation of that dictionary is a textual sequence of characters: `\'{"id": 101}\'`.',
        'The process of converting a memory object into a storage/transmission string is called **serialization** (or encoding). The reverse process of parsing text back into a memory object is called **deserialization** (or decoding).',
      ],
      keyTerms: [
        {
          term: 'Serialization',
          definition: 'The process of translating a data structure or object state in memory into a format (like JSON text) that can be stored or transmitted.',
        },
        {
          term: 'Deserialization',
          definition: 'The reverse process of parsing stored or transmitted data back into a native memory data structure.',
        },
      ],
    },
    {
      id: 'sec-four-json-functions',
      title: '2. The Four Core json Functions (dumps, loads, dump, load)',
      lead: 'Python provides four symmetric functions: two for strings and two for file streams.',
      paragraphs: [
        'The naming convention in Python\'s `json` module is straightforward:',
        '1. **`json.dumps(obj)`** (**d**ump to **s**tring): Takes a Python object and returns a formatted JSON `str`. Use optional arguments `indent=2` for pretty-printing and `ensure_ascii=False` to retain readable Unicode.',
        '2. **`json.loads(s)`** (**l**oad from **s**tring): Takes a valid JSON `str` and parses it into a native Python dict or list.',
        '3. **`json.dump(obj, file_stream)`** (**d**ump to file): Serializes `obj` directly into an open file stream.',
        '4. **`json.load(file_stream)`** (**l**oad from file): Reads text from an open file stream and parses it into a native Python object.',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `import json

profile = {
    "username": "alex99",
    "is_active": True,
    "scores": [95, 88, 92],
    "bio": None
}

# 1. Serialize to string (with pretty formatting):
json_text = json.dumps(profile, indent=2)
print(json_text)
# Output:
# {
#   "username": "alex99",
#   "is_active": true,
#   "scores": [
#     95,
#     88,
#     92
#   ],
#   "bio": null
# }

# 2. Deserialize from string:
data = json.loads(json_text)
print(type(data))         # <class 'dict'>
print(data["is_active"])  # True (Python bool)`,
          caption: 'Serialization and deserialization with json.dumps and json.loads.',
        },
      ],
    },
    {
      id: 'sec-type-mapping',
      title: '3. Python-to-JSON Type Conversions and Asymmetries',
      lead: 'JSON has fewer built-in types than Python; certain types undergo irreversible conversion.',
      paragraphs: [
        'Python and JSON map types according to the following strict conversion table:',
        '- `dict` $\\longleftrightarrow$ JSON `object` (`{...}`)',
        '- `list` or `tuple` $\\longrightarrow$ JSON `array` (`[...]`)',
        '- `str` $\\longleftrightarrow$ JSON `string` (`"..."`, strictly double quotes!)',
        '- `int` or `float` $\\longleftrightarrow$ JSON `number`',
        '- `True` / `False` $\\longleftrightarrow$ JSON `true` / `false`',
        '- `None` $\\longleftrightarrow$ JSON `null`',
        '**Critical Asymmetry Traps:**',
        '1. **Tuples become lists**: A Python tuple `(1, 2, 3)` serializes to `[1, 2, 3]`. When deserialized with `json.loads()`, it becomes a Python `list` `[1, 2, 3]`. You do NOT get a tuple back!',
        '2. **Dictionary keys must be strings**: JSON object keys must be strings. If you serialize `{101: "Active"}`, the resulting JSON is `\'{"101": "Active"}\'`. When deserialized, the key is the string `"101"`, not the integer `101`.',
        '3. **Sets cannot be serialized**: Attempting `json.dumps({"tags": {"python", "web"}})` immediately raises `TypeError: Object of type set is not JSON serializable`. You must convert sets to lists first: `list(my_set)`.',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `import json

# Tuple asymmetry demonstration:
original = ("x", "y", "z")
serialized = json.dumps(original)      # '["x", "y", "z"]'
recovered = json.loads(serialized)     # ['x', 'y', 'z']
print(type(recovered))                 # <class 'list'> (not tuple!)

# Unhashable / Unsupported types:
# json.dumps({"active_ids": {1, 2, 3}}) -> raises TypeError!
# Correct approach:
payload = {"active_ids": sorted(list({1, 2, 3}))}
print(json.dumps(payload))  # '{"active_ids": [1, 2, 3]}'`,
          caption: 'Type conversions, tuple loss, and set serialization.',
        },
      ],
    },
    {
      id: 'sec-file-streaming-json',
      title: '4. Reading and Writing JSON Directly to Files',
      lead: 'Use json.dump() and json.load() combined with UTF-8 context managers for persistent storage.',
      paragraphs: [
        'Avoid the inefficient pattern of `f.write(json.dumps(data))`. Instead, use `json.dump(data, f, indent=2)`, which streams serialized chunks directly into the file buffer.',
        'Similarly, use `json.load(f)` to stream and parse directly from disk into Python memory without creating intermediate giant string copies in RAM.',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `import json

settings = {"theme": "dark", "font_size": 14, "auto_save": True}

# Saving to disk:
with open("settings.json", "w", encoding="utf-8") as f:
    json.dump(settings, f, indent=2)

# Reading from disk:
with open("settings.json", "r", encoding="utf-8") as f:
    loaded_settings = json.load(f)

print(loaded_settings["theme"])  # 'dark'`,
          caption: 'Saving and loading JSON files with json.dump and json.load.',
        },
      ],
    },
  ],

  workedExample: {
      id: 'ex-cm025-l02-sanitizer',
      title: 'Building a JSON-Safe Payload Sanitizer',
      context: 'Preparing complex internal data objects for public REST API serialization.',
      scenario: 'Given an internal record containing sets, tuples, and datetime objects, prepare a JSON-safe dictionary.',
      steps: [
        {
          stepNumber: 1,
          title: 'Identify non-serializable fields',
          action: 'Audit data structure types',
          explanation: 'Sets and datetimes cannot be serialized directly by standard json.dumps.',
          codeOrStructure: 'raw_record = {"tags": {"backend", "api"}, "coord": (12.5, 77.2)}',
          expectedOutcome: 'tags is set, coord is tuple',
        },
        {
          stepNumber: 2,
          title: 'Transform into JSON primitives',
          action: 'Convert set to sorted list',
          explanation: 'sorted(list(s)) creates a deterministic, reproducible JSON array.',
          codeOrStructure: 'clean_record = {\n    "tags": sorted(list(raw_record["tags"])),\n    "coord": list(raw_record["coord"])\n}',
          expectedOutcome: 'All values conform to JSON primitives',
        },
        {
          stepNumber: 3,
          title: 'Serialize and verify',
          action: 'Execute json.dumps without error',
          explanation: 'json.dumps produces valid RFC 8259 JSON text.',
          codeOrStructure: 'result = json.dumps(clean_record)\nassert "backend" in result',
          expectedOutcome: 'Flawless serialization confirmed',
        },
      ],
      takeaway: 'Convert rich application types (sets, tuples, custom classes) into lists and dicts prior to serialization.',
    },

  misconceptions: [
    {
      id: 'misc-cm025-l02-single-quotes',
      misconception: "JSON allows single quotes around strings like Python does: {'id': 'user1'}.",
      reality: 'RFC 8259 strictly requires double quotes (") for all strings and object keys. Single quotes cause json.loads to raise json.decoder.JSONDecodeError.',
      whyItMatters: 'Hand-crafting JSON strings using single quotes causes immediate decoding crashes.',
    },
    {
      id: 'misc-cm025-l02-tuple-roundtrip',
      misconception: 'Deserializing a JSON array that came from a tuple restores a Python tuple.',
      reality: 'JSON only has one array type ([]). json.loads() always creates a Python list, not a tuple.',
      whyItMatters: 'Code that attempts to use deserialized arrays as dictionary keys crashes with TypeError: unhashable type: "list".',
    },
  ],

  guidedCheck: {
    id: 'chk-cm025-l02',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Predicting JSON Type Conversions',
    prompt:
      'Consider the following Python code:\n\n```python\nimport json\n\npayload = {\n    "admin": False,\n    "metadata": None,\n    "coordinates": (10, 20),\n    100: "status_code"\n}\n\nencoded = json.dumps(payload)\ndecoded = json.loads(encoded)\n```\n\nWhat are the types of `decoded["coordinates"]` and `decoded["100"]` in Python?',
    options: [
      {
        id: 'opt-a',
        text: '`decoded["coordinates"]` is a `list`, and `decoded["100"]` is a string value accessed via the string key `"100"`.',
        isCorrect: true,
        explanation:
          'Correct! In JSON, tuples are serialized as JSON arrays (`[10, 20]`), which deserialize into Python `lists`. Furthermore, all JSON object keys MUST be strings; the integer key `100` was serialized to `"100"`, so accessing `decoded["100"]` yields `"status_code"`.',
      },
      {
        id: 'opt-b',
        text: '`decoded["coordinates"]` remains a `tuple`, and `decoded` retains the integer key `100`.',
        isCorrect: false,
        explanation: 'Incorrect: JSON has no tuple type, so arrays always deserialize as lists. JSON object keys are always strings.',
      },
      {
        id: 'opt-c',
        text: 'TypeError: integer keys are not serializable in Python dictionaries.',
        isCorrect: false,
        explanation: 'Incorrect: Python\'s json.dumps automatically coerces integer dictionary keys into string keys in the resulting JSON output.',
      },
      {
        id: 'opt-d',
        text: '`decoded["coordinates"]` is a `list`, but `decoded[100]` works with an integer key.',
        isCorrect: false,
        explanation: 'Incorrect: Because JSON keys are strings, the decoded dictionary has key "100", not 100. decoded[100] raises KeyError.',
      },
    ],
    hint: 'Remember: JSON arrays always deserialize as Python lists. JSON object keys are always strings.',
    evidenceNote: 'Verifies understanding of type translation asymmetries between Python and JSON.',
    version: '1.0.0',
    answerKeyRevision: 'cm025l02-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm025-l02',
    title: 'Independent Practice: Safe App Settings Persistence',
    scenario:
      'You are building a desktop tool that saves and loads user preferences from a JSON file `preferences.json`. If the file exists, it loads the dictionary. If it does not exist, it saves a default preferences dictionary and returns it.',
    prompt:
      'Which implementation correctly uses `json.load` and `json.dump` with proper UTF-8 file handling and exception recovery?',
    options: [
      {
        id: 'p-opt-a',
        text: '```python\nimport json\n\ndef get_or_create_prefs(filepath, default_prefs):\n    try:\n        with open(filepath, "r", encoding="utf-8") as f:\n            return json.load(f)\n    except FileNotFoundError:\n        with open(filepath, "w", encoding="utf-8") as f:\n            json.dump(default_prefs, f, indent=2)\n        return default_prefs\n```',
        isCorrect: true,
        explanation:
          'Correct! It attempts to load existing preferences using json.load(f) with UTF-8 encoding. If the file is missing, it catches FileNotFoundError, writes the default configuration using json.dump(default_prefs, f, indent=2), and returns default_prefs cleanly.',
      },
      {
        id: 'p-opt-b',
        text: '```python\nimport json\n\ndef get_or_create_prefs(filepath, default_prefs):\n    with open(filepath, "w+") as f:\n        data = f.read()\n        if not data:\n            f.write(json.dumps(default_prefs))\n            return default_prefs\n        return json.loads(data)\n```',
        isCorrect: false,
        explanation: 'Incorrect: Mode "w+" immediately truncates the file to 0 bytes upon opening, wiping existing preferences! Also omits encoding="utf-8".',
      },
      {
        id: 'p-opt-c',
        text: '```python\nimport json\n\ndef get_or_create_prefs(filepath, default_prefs):\n    f = open(filepath, "r")\n    return json.load(f)\n```',
        isCorrect: false,
        explanation: 'Incorrect: Leaks file descriptors, crashes if the file is absent, and omits encoding="utf-8".',
      },
      {
        id: 'p-opt-d',
        text: '```python\nimport json\n\ndef get_or_create_prefs(filepath, default_prefs):\n    return json.loads(open(filepath).read())\n```',
        isCorrect: false,
        explanation: 'Incorrect: Crashes on missing files, leaks file handles, and omits encoding.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Uses json.load and json.dump directly with file streams rather than redundant string intermediate buffers.',
        'Guarantees UTF-8 encoding across both read and write operations.',
        'Properly manages missing file recovery via FileNotFoundError handling.',
      ],
      evidenceMethod: 'Code selection with persistence lifecycle and error recovery analysis',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies robust JSON file persistence pattern implementation.',
  },

  recap: {
    summaryPoints: [
      'JSON is a language-independent text format; Python objects reside in memory.',
      'Use json.dumps(obj) / json.loads(str) for strings; use json.dump(obj, f) / json.load(f) for files.',
      'JSON strings strictly require double quotes (").',
      'Tuples serialize to JSON arrays and deserialize back as Python lists.',
      'Dictionary keys in JSON are always strings; non-string keys are converted to strings during serialization.',
      'Sets are not JSON-serializable; convert them to sorted lists first.',
    ],
    deliberatePracticePrompt:
      'Create a dictionary with nested lists, booleans, and None. Serialize it with `json.dumps(data, indent=4)`. Inspect the string. Modify a quote to a single quote and observe the JSONDecodeError raised by `json.loads`.',
    nextSuggestedOutcome: {
      id: 'CM-025-L03',
      title: 'Handle absent files, malformed JSON and paths',
      status: 'Planned Outcome',
    },
  },
}
