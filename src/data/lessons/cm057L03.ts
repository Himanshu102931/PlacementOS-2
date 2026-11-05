import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM057_L03: LessonDefinition = {
  metadata: {
    id: 'CM-057-L03',
    moduleId: 'CM-057',
    moduleTitle: 'Arrays, strings and hashing',
    competencyId: 'DSA-03',
    competencyTitle: 'Explain complexity and collision-related assumptions',
    title: 'Hash Tables: Collision Resolution, Load Factors, and Time Complexity Guarantees',
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-057-L02',
        title: 'Frequency Counters and Hash Lookups: Eliminating Nested Loops',
        status: 'satisfied',
        detail: 'Hash maps and hash set lookup applications.',
      },
      {
        id: 'CM-056-L03',
        title: 'Asymptotic Notation: Formalizing Big-O, Big-Omega, and Big-Theta Bounds',
        status: 'satisfied',
        detail: 'Average-case vs worst-case asymptotic bounds.',
      },
    ],
    learningObjectives: [
      'Explain the Simple Uniform Hashing Assumption (SUHA) and why $O(1)$ lookup is an average-case, not worst-case, guarantee.',
      'Contrast collision resolution strategies: Separate Chaining (linked lists/trees in buckets) versus Open Addressing (linear/quadratic probing).',
      'Analyze the relationship between Load Factor ($\\alpha = n / m$), dynamic table resizing, and amortized $O(1)$ insertion cost.',
      'Identify worst-case $O(n)$ degradation scenarios, including pathological hash functions and algorithmic complexity attacks (HashDoS).',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm057l03-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-057-L03',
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
        title: 'Introduction to Algorithms (CLRS) - Chapter 11: Hash Tables',
        url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/',
        note: 'Rigorous mathematical proof of Simple Uniform Hashing and collision bounds.',
      },
      {
        title: 'Open Data Structures (Pat Morin) - Chapter 5: Hash Tables',
        url: 'https://opendatastructures.org/',
        note: 'Open textbook on ChainedHashTable and LinearHashTable analysis.',
      },
    ],
  },

  epigraph: {
    quote: 'Anyone who believes hash table lookup is always O(1) in the worst case has never met an adversary or a poorly chosen hash function.',
    citation: 'Algorithmic Engineering Principles',
  },

  why: {
    context:
      'Engineers rely on hash maps (Python `dict`, JavaScript `Map`, Java `HashMap`) daily because they promise instant $O(1)$ key lookups. But beneath that clean interface is a complex physical array and mathematical hashing algorithm. When thousands of keys hash to the same bucket—whether due to poor hash functions, bad load factors, or intentional denial-of-service attacks—hash lookups silently degrade from $O(1)$ to $O(n)$, causing severe system slowdowns.',
    importance:
      'Understanding hash collision mechanics and load factor thresholds is essential for systems programming, high-frequency trading, and technical interview architecture discussions.',
    successCriteria: [
      'Calculate the load factor $\\alpha = n / m$ given keys $n$ and table capacity $m$.',
      'Differentiate Separate Chaining from Open Addressing collision resolution.',
      'Explain why dynamic resizing (rehashing) preserves amortized $O(1)$ performance.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Array indexing ($O(1)$ random access by index).',
      'Basic modular arithmetic ($hash \\pmod m$).',
    ],
    reassurance:
      'A hash table is simply a regular array paired with a translation function that converts keys (like strings) into valid array indices.',
  },

  sections: [
    {
      id: 'sec-hash-architecture',
      title: 'How Hash Tables Work: The Bucket Array',
      lead:
        'A hash function maps an arbitrary key to a fixed-size integer index within a bucket array.',
      paragraphs: [
        'A hash table consists of an internal array of size $m$ (buckets) and a hash function $h(k)$. Given a key $k$, the hash function computes an integer hash code, which is mapped into array bounds using modulo: $\\text{index} = h(k) \\pmod m$.',
        'By the Pigeonhole Principle, because the universe of possible keys (e.g. all possible strings) is vastly larger than the table capacity $m$, collisions are mathematically inevitable: two distinct keys $k_1 \\ne k_2$ will eventually produce the exact same index $h(k_1) \\pmod m = h(k_2) \\pmod m$.',
      ],
      keyTerms: [
        {
          term: 'Hash Collision',
          definition: 'An event where two distinct keys evaluate to the identical bucket array index: h(k1) % m == h(k2) % m.',
        },
        {
          term: 'Pigeonhole Principle',
          definition: 'The mathematical theorem stating that if n items are put into m containers and n > m, at least one container must hold more than one item.',
        },
      ],
    },
    {
      id: 'sec-collision-strategies',
      title: 'Collision Resolution: Chaining versus Probing',
      lead:
        'When collisions occur, the hash table must store multiple items without losing data.',
      paragraphs: [
        '1. Separate Chaining: Each bucket holds a pointer to a linked list (or balanced binary search tree). When collisions occur, the new key-value pair is appended to the bucket chain. In Java 8+, if a bucket chain exceeds 8 items, it converts from a linked list to a Red-Black Tree, capping worst-case lookup at $O(\\log k)$.',
        '2. Open Addressing (Linear Probing): All items are stored directly inside the array without external lists. If bucket `index` is occupied, the table checks the next slot (`index + 1`, `index + 2`, etc.) in circular fashion until an empty slot is found. Open addressing suffers from primary clustering, where consecutive occupied slots merge into large clusters that slow down search.',
      ],
      tables: [
        {
          id: 'table-collision-comparison',
          caption: 'Separate Chaining vs Open Addressing',
          headers: ['Strategy', 'Storage Mechanism', 'Memory Overhead', 'Clustering Behavior'],
          rows: [
            ['Separate Chaining', 'Linked list/tree per bucket', 'Pointer overhead for node objects', 'No clustering across buckets'],
            ['Linear Probing', 'All keys stored in primary array', 'Zero pointer overhead; cache-friendly', 'Primary clustering slows search'],
            ['Quadratic Probing', 'Step size increases: +1, +4, +9', 'Cache-friendly array storage', 'Secondary clustering'],
            ['Double Hashing', 'Step size determined by second hash h2(k)', 'Minimal memory overhead', 'Eliminates primary and secondary clustering'],
          ],
        },
      ],
    },
    {
      id: 'sec-load-factor-resizing',
      title: 'Load Factor and Dynamic Resizing',
      lead:
        'The Load Factor $\\alpha = n / m$ measures how full the table is, triggering dynamic resizing.',
      paragraphs: [
        'If $n$ keys are stored across $m$ buckets, the load factor is $\\alpha = n / m$. For separate chaining, $\\alpha$ represents the average chain length per bucket.',
        'When $\\alpha$ crosses a threshold (typically $\\alpha \\ge 0.75$), the table dynamically resizes: it allocates a new array of double capacity ($2m$), and rehashes every existing key into the new array. While resizing takes $O(n)$ time, it happens infrequently enough that the amortized cost per insertion remains $O(1)$.',
      ],
    },
  ],

  technicalNotes: [
    {
        id: 'tn-hashdos-attack',
        number: '1.1',
      title: 'Algorithmic Complexity Attacks (HashDoS)',
      content:
        'If an attacker discovers the hash function seed used by a web server, they can craft thousands of POST parameters that all hash to the exact same bucket. This forces the server to process lookups in worst-case $O(n^2)$ time, locking up the CPU. Modern languages (Python, Rust) use randomized hash seeds (SipHash) on process startup to prevent HashDoS.',    },
  ],

  diagram: {
    id: 'diag-chaining-vs-probing',
    title: 'Separate Chaining vs Linear Probing Architecture',
    caption: 'Separate chaining uses auxiliary bucket lists; linear probing searches consecutive slots.',
    type: 'ascii-flow',
    asciiArt: `
  Separate Chaining:                   Linear Probing:
  Index | Content                      Index | Content
  ------+-------------------------     ------+--------------------
    0   | [ Key A ] -> [ Key B ]         0   | [ Key A ]
    1   | (Empty / null)                 1   | [ Key B ] (collision moved here!)
    2   | [ Key C ]                      2   | [ Key C ]
    3   | (Empty / null)                 3   | (Empty / null)
`,
  },

  workedExample: {
    id: 'wex-cm057-l03',
    title: 'Worked Example: Tracing Linear Probing Insertions and Search',
    context: 'Data structure collision handling trace.',
    scenario:
      'Given an array of capacity m = 5 using linear probing and hash function h(k) = k % 5, trace the insertion of keys [12, 17, 22] and calculate the number of probes required to search for key 22.',
    steps: [
      {
        stepNumber: 1,
        title: 'Insert Key 12',
        action: 'Calculate h(12) = 12 % 5 = 2.',
        explanation: 'Bucket 2 is empty. Store 12 at index 2.',
        codeOrStructure: 'Array state: [_, _, 12, _, _]',
        expectedOutcome: '12 stored at index 2 (1 probe).',
      },
      {
        stepNumber: 2,
        title: 'Insert Key 17',
        action: 'Calculate h(17) = 17 % 5 = 2 (COLLISION!).',
        explanation: 'Bucket 2 is occupied by 12. Probe index (2 + 1) % 5 = 3. Bucket 3 is empty. Store 17 at index 3.',
        codeOrStructure: 'Array state: [_, _, 12, 17, _]',
        expectedOutcome: '17 stored at index 3 (2 probes).',
      },
      {
        stepNumber: 3,
        title: 'Insert Key 22',
        action: 'Calculate h(22) = 22 % 5 = 2 (COLLISION!).',
        explanation: 'Bucket 2 is occupied (12). Bucket 3 is occupied (17). Probe index (3 + 1) % 5 = 4. Bucket 4 is empty. Store 22 at index 4.',
        codeOrStructure: 'Array state: [_, _, 12, 17, 22]',
        expectedOutcome: '22 stored at index 4 (3 probes).',
      },
      {
        stepNumber: 4,
        title: 'Search for Key 22 and count probes',
        action: 'Hash 22 % 5 = 2. Probe index 2 (12 != 22); probe index 3 (17 != 22); probe index 4 (22 == 22, Found!).',
        explanation: 'Three probes were required to locate key 22 due to linear clustering.',
        codeOrStructure: 'Total probes to find 22 = 3 probes',
        expectedOutcome: 'Search requires 3 probes.',
      },
    ],
    takeaway:
      'Under open addressing, collisions cause clusters to form, increasing probe lengths from O(1) toward O(n) as the table fills.',
  },

  misconceptions: [
    {
      id: 'misc-cm057-l03-1',
      misconception: 'Hash tables guarantee O(1) lookup in all possible circumstances.',
      reality:
        'O(1) is an AVERAGE-CASE expectation under the assumption that keys are uniformly distributed across buckets. In the worst case (all keys collide into one bucket), lookup degrades to O(n).',
      whyItMatters:
        'Assuming worst-case O(1) leaves mission-critical systems vulnerable to latency spikes and HashDoS vulnerabilities.',
    },
    {
      id: 'misc-cm057-l03-2',
      misconception: 'A load factor over 1.0 is impossible.',
      reality:
        'In Separate Chaining, the load factor alpha = n / m can easily exceed 1.0 (e.g. 100 keys in 10 buckets means alpha = 10). However, average search time becomes O(1 + alpha), so performance degrades.',
      whyItMatters:
        'Understanding that alpha > 1 is valid for chaining but impossible for open addressing is a common exam checkpoint.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm057-l03',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Load Factor Calculation and Meaning',
    prompt:
      'A hash table using separate chaining has 200 buckets ($m = 200$) and currently stores 150 key-value pairs ($n = 150$). What is its load factor $\\alpha$, and what does it represent?',
    options: [
      {
        id: 'opt-1',
        text: 'α = 0.75; it represents the average number of elements stored per bucket.',
        isCorrect: true,
        explanation: 'Load factor alpha = n / m = 150 / 200 = 0.75. In separate chaining, alpha is the mathematical expectation of chain length per bucket.',
      },
      {
        id: 'opt-2',
        text: 'α = 1.33; it indicates that the table is completely full and cannot accept more keys.',
        isCorrect: false,
        explanation: 'alpha is n / m, which is 150 / 200 = 0.75, not 200 / 150.',
      },
      {
        id: 'opt-3',
        text: 'α = 50; it is the number of remaining empty buckets.',
        isCorrect: false,
        explanation: 'Load factor is a dimensionless ratio n/m, not a count of empty buckets.',
      },
      {
        id: 'opt-4',
        text: 'α = 0.75; lookup time is guaranteed to be O(n).',
        isCorrect: false,
        explanation: 'At alpha = 0.75, average lookup time remains O(1).',
      },
    ],
    hint: 'Divide the number of stored keys n by the total bucket capacity m.',
    evidenceNote: 'Demonstrates calculation and interpretation of hash table load factor.',
  },

  independentPractice: {
    id: 'prac-cm057-l03',
    title: 'Independent Practice: Diagnosing Worst-Case Hash Degradation',
    scenario:
      'A developer creates a custom class `Customer` in Python and implements `__hash__` as:\n```python\nclass Customer:\n    def __init__(self, ssn, name):\n        self.ssn = ssn\n        self.name = name\n    def __hash__(self):\n        return 42  # always returns 42!\n    def __eq__(self, other):\n        return self.ssn == other.ssn\n```\nWhat happens when 50,000 Customer objects are inserted into a standard dictionary (`dict`)?',
    prompt:
      'What is the time complexity of searching for a customer in this dictionary, and why?',
    options: [
      {
        id: 'opt-p1',
        text: 'O(n) linear search time because all 50,000 objects collide into the exact same bucket, degrading the hash map into a linked list/linear scan.',
        isCorrect: true,
        explanation: 'Since every object returns hash 42, all 50,000 keys hash to the same bucket. Finding a key requires scanning through all colliding keys, taking O(n) instead of O(1).',
      },
      {
        id: 'opt-p2',
        text: 'O(1) constant time because Python dicts automatically fix broken hash functions.',
        isCorrect: false,
        explanation: 'Python cannot fix a hash function that returns a constant; the collision is unavoidable.',
      },
      {
        id: 'opt-p3',
        text: 'O(log n) logarithmic time because Python converts the bucket to a binary search tree.',
        isCorrect: false,
        explanation: 'Python dictionaries use open addressing with perturbation probing, not tree chaining.',
      },
      {
        id: 'opt-p4',
        text: 'A HashError exception is raised on the second insertion.',
        isCorrect: false,
        explanation: 'Returning a constant integer from __hash__ is legal Python, but destroys performance.',
      },
    ],
    rubric: {
      targetDepth: 'Hash Invariant and Degradation Analysis',
      observableCriteria: [
        'Recognizes constant hash function (42) forces 100% collision rate',
        'Explains that all keys map to the same bucket index',
        'Identifies collision resolution traversal scales with n',
        'Concludes search complexity degrades from O(1) to O(n)',
      ],
      evidenceMethod: 'hash_collision_degradation_analysis',
    },
    evidenceNote: 'Candidate diagnoses catastrophic hash function defect causing O(1) to O(n) degradation.',
  },

  recap: {
    summaryPoints: [
      'Hash table $O(1)$ operations are average-case guarantees under the Simple Uniform Hashing Assumption.',
      'Collisions are resolved via Separate Chaining (lists/trees per bucket) or Open Addressing (probing inside array).',
      'Load factor $\\alpha = n / m$ controls table fullness; dynamic resizing preserves amortized $O(1)$ performance.',
    ],
    deliberatePracticePrompt:
      'Explain to a peer why returning `len(name)` as a hash function for a dictionary of names is a terrible idea.',
    nextSuggestedOutcome: {
      id: 'CM-058-L01',
      title: 'Compare elementary sort strategies',
      status: 'Published Lesson',
    },
  },
}
