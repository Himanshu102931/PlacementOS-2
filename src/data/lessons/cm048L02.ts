import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM048_L02: LessonDefinition = {
  metadata: {
    id: 'CM-048-L02',
    moduleId: 'CM-048',
    moduleTitle: 'DB design and transactions',
    competencyId: 'CS-10',
    competencyTitle: 'Explain index trade-offs with a query example',
    title: 'Database Indexing: B-Tree Mechanics, Query Acceleration, and Write Trade-Offs',
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-046-L01',
        title: 'Writing SELECT and WHERE Queries on Prepared Data',
        status: 'satisfied',
        detail: 'WHERE query filtering.',
      },
      {
        id: 'CM-048-L01',
        title: 'Relational Schema Design: Normalization to 1NF, 2NF, and 3NF',
        status: 'satisfied',
        detail: 'Relational tables, primary keys, and foreign keys.',
      },
    ],
    learningObjectives: [
      'Define a database index and explain how B-Tree indexes enable $O(\\log N)$ searches versus $O(N)$ full table scans.',
      'Analyze query execution plans using EXPLAIN QUERY PLAN to verify index usage.',
      'Explain the "Index Trade-Off": how indexes dramatically accelerate reads but slow down INSERT, UPDATE, and DELETE operations.',
      'Explain composite index column ordering and the "Leftmost Prefix" matching rule.',
      'Calculate storage overhead and identify anti-patterns (such as over-indexing low-cardinality boolean columns).',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm048l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-048-L02',
      sourceDocumentRef: 'docs/research-baseline/02_SPECIFICATIONS/data/CURRICULUM_427_LEAF_OUTLINES.csv',
      authoringMethod: 'structured_manual',
      license: 'CC-BY-4.0 (Original Educational Material)',
      rightsAttribution: 'PlacementOS Curriculum Working Group',
    },
    lastReviewed: '2026-11-10',
    author: 'PlacementOS Curriculum Working Group',
    license: 'CC-BY-4.0 (Original Educational Material)',
    references: [
      {
        title: 'Bayer, R. & McCreight, E. (1972). Organization and Maintenance of Large Ordered Indices (B-Trees)',
        url: 'https://dl.acm.org/doi/10.1007/BF00288683',
        note: 'Foundational paper introducing the B-Tree data structure for disk-based database indexing.',
      },
      {
        title: 'SQLite Documentation: Query Planning and Indexes',
        url: 'https://www.sqlite.org/queryplanner.html',
        note: 'Authoritative guide on SQLite query optimizer behavior, B-Tree lookups, and EXPLAIN QUERY PLAN.',
      },
    ],
  },

  epigraph: {
    quote: 'An index is like the index at the back of a textbook: it lets you find exact topics instantly without reading every single page from front to back.',
    citation: 'Database Indexing Mental Model',
  },

  why: {
    context:
      'When a table contains 100 rows, queries run in less than a millisecond regardless of indexing. But when a table grows to 10,000,000 rows, a query without an index forces the database to read every single row from disk (a full table scan), causing queries to take seconds or minutes and freezing the application.',
    importance:
      'Indexes are the single most powerful performance optimization tool in backend engineering. However, indexes are not free: every index consumes disk storage and adds write overhead to every INSERT, UPDATE, and DELETE statement. Senior engineers balance read performance against write latency.',
    successCriteria: [
      'Contrast a Full Table Scan ($O(N)$) with an Index Scan ($O(\\log N)$).',
      'Create single-column and composite indexes in SQL.',
      'Explain the Leftmost Prefix rule for composite indexes.',
      'Articulate the write-performance cost of maintaining database indexes.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic binary search concept: searching a sorted list is much faster than searching an unsorted list.',
      'Basic SELECT ... WHERE query structure.',
    ],
    reassurance:
      'You do not need to build a B-Tree by hand. Database engines handle the internal pointer balancing automatically; your job is knowing which columns to index and understanding the write trade-offs.',
  },

  sections: [
    {
      id: 'sec-how-indexes-work',
      title: '1. How Database Indexes Work: The B-Tree',
      lead: 'An index is an auxiliary sorted data structure that maps column values to physical row locations.',
      paragraphs: [
        'Imagine looking for a student named "Zoe" in a table of 1,000,000 unsorted rows. The database has no choice but to read row 1, row 2, row 3, all the way to row 1,000,000. This is called a **Full Table Scan (SCAN TABLE)** and takes $O(N)$ time.',
        'When you create an index: `CREATE INDEX idx_students_name ON students(full_name);`, the database constructs a separate, self-balancing tree structure called a **B-Tree** on disk.',
        'The B-Tree stores `full_name` values in sorted order, paired with a pointer (RowID) to the actual table row. Because the tree is sorted and balanced, searching for "Zoe" takes $O(\\log N)$ time. On a table of 1,000,000 rows, a B-Tree finds the record in approximately **20 disk block reads** instead of 1,000,000!',
      ],
      keyTerms: [
        {
          term: 'Full Table Scan (Seq Scan)',
          definition: 'Reading every single page and row in a table from disk to find matching records.',
        },
        {
          term: 'B-Tree Index',
          definition: 'A self-balancing, disk-optimized multi-way search tree that maintains sorted keys for logarithmic search.',
        },
      ],
    },
    {
      id: 'sec-explain-query-plan',
      title: '2. Verifying Index Usage with EXPLAIN QUERY PLAN',
      lead: 'Use EXPLAIN QUERY PLAN to verify whether the query optimizer uses your index or scans the table.',
      paragraphs: [
        'Never guess whether an index is working. SQL database engines provide an `EXPLAIN QUERY PLAN` command that reveals how the query optimizer intends to execute your query.',
      ],
      codeBlocks: [
        {
          language: 'sql',
          code: `-- 1. Querying without an index:
EXPLAIN QUERY PLAN
SELECT * FROM applicants WHERE email = 'alex@example.com';
-- Output: SCAN applicants  <-- Full table scan (O(N) - slow!)

-- 2. Create the index:
CREATE INDEX idx_applicants_email ON applicants(email);

-- 3. Querying with the index:
EXPLAIN QUERY PLAN
SELECT * FROM applicants WHERE email = 'alex@example.com';
-- Output: SEARCH applicants USING INDEX idx_applicants_email (email=?)  <-- O(log N) fast!`,
          caption: 'Using EXPLAIN QUERY PLAN to verify index utilization in SQLite.',
        },
      ],
    },
    {
      id: 'sec-the-index-tradeoff',
      title: '3. The Index Trade-Off: Read Speed vs. Write Overhead',
      lead: 'Indexes accelerate reads, but every single index slows down INSERT, UPDATE, and DELETE.',
      paragraphs: [
        'If indexes make queries fast, why not index every single column in the table?',
        'Every index is a separate copy of data that must be kept in perfect synchronization with the main table:',
        '1. **Write Overhead (INSERT / DELETE)**: When you insert a new row into a table with 5 indexes, the database must write the row to the table AND update 5 separate B-Trees on disk! If a B-Tree node is full, it must perform a node split, causing additional disk I/O.',
        '2. **Update Overhead (UPDATE)**: Updating an indexed column requires deleting the old key from the B-Tree and inserting the new key into its new sorted position.',
        '3. **Storage Overhead**: On wide tables, having 6 or 7 indexes can easily consume **more disk space than the actual table itself**!',
        '**Rules for Index Selection**:',
        '- DO index primary keys and foreign keys (foreign keys are frequently joined).',
        '- DO index columns frequently used in `WHERE`, `ORDER BY`, and `GROUP BY`.',
        '- DO NOT index small tables (a table with 50 rows is faster to scan in memory).',
        '- DO NOT index low-cardinality columns (e.g. `gender` or `is_active` where 50% of the table has the same value; the index saves almost no work).',
      ],
    },
    {
      id: 'sec-composite-indexes',
      title: '4. Composite Indexes and the Leftmost Prefix Rule',
      lead: 'A multi-column index can only be used if the query filters on the leading (leftmost) columns.',
      paragraphs: [
        'If you create a composite index on two columns: `CREATE INDEX idx_users_last_first ON users(last_name, first_name);`, the B-Tree is sorted primarily by `last_name`, and ties are sorted by `first_name` (like a physical phonebook).',
        '**The Leftmost Prefix Rule**:',
        '- `WHERE last_name = "Smith" AND first_name = "John"` -> **Uses Index** (full match).',
        '- `WHERE last_name = "Smith"` -> **Uses Index** (matches leftmost prefix).',
        '- `WHERE first_name = "John"` -> **CANNOT Use Index**! Because the phonebook is sorted by last name, searching for all "John"s without a last name requires scanning every single page from beginning to end!',
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm048-l02-composite-ordering',
    title: 'Designing a Composite Index for E-Commerce Orders',
    context: 'An e-commerce order dashboard runs frequent queries to list a customer\'s recent orders.',
    scenario: 'Query: SELECT * FROM orders WHERE customer_id = 42 ORDER BY ordered_at DESC LIMIT 10. Design the optimal index.',
    steps: [
      {
        stepNumber: 1,
        title: 'Analyze query filter and sort columns',
        action: 'Identify WHERE and ORDER BY columns',
        explanation: 'The query filters on customer_id equality and sorts on ordered_at descending.',
        codeOrStructure: 'Filter: customer_id = ?, Sort: ordered_at DESC',
        expectedOutcome: 'Two candidate columns identified',
      },
      {
        stepNumber: 2,
        title: 'Determine column ordering for composite index',
        action: 'Apply equality-first rule',
        explanation: 'Place the equality filter column first (customer_id), followed by the sort column (ordered_at).',
        codeOrStructure: 'CREATE INDEX idx_orders_cust_date ON orders(customer_id, ordered_at DESC);',
        expectedOutcome: 'Optimal composite index defined',
      },
      {
        stepNumber: 3,
        title: 'Verify execution with EXPLAIN QUERY PLAN',
        action: 'Check query plan in database engine',
        explanation: 'The database uses the index to jump directly to customer_id = 42, and because the B-Tree is already sorted by ordered_at DESC, it returns the first 10 rows with ZERO in-memory sorting!',
        codeOrStructure: 'SEARCH orders USING INDEX idx_orders_cust_date (customer_id=?)',
        expectedOutcome: 'Instantaneous execution with no sorting overhead',
      },
    ],
    takeaway: 'Put equality filter columns first in a composite index, followed by range or sort columns.',
  },

  misconceptions: [
    {
      id: 'misc-cm048-l02-index-speedup-everything',
      misconception: 'Adding an index speeds up all queries in the database.',
      reality: 'An index only speeds up queries that specifically filter, join, or sort on the indexed columns. It slows down all INSERT, UPDATE, and DELETE operations.',
      whyItMatters: 'Adding random indexes to fix one slow query degrades overall write throughput for the entire application.',
    },
    {
      id: 'misc-cm048-l02-function-on-indexed-col',
      misconception: 'An index on created_at will be used by WHERE strftime("%Y", created_at) = "2026".',
      reality: 'Wrapping an indexed column inside a function prevents standard B-Tree index lookups because the database cannot predict the function output without evaluating every row.',
      whyItMatters: 'Always compare raw column values against range literals: WHERE created_at >= "2026-01-01" AND created_at < "2027-01-01".',
    },
  ],

  guidedCheck: {
    id: 'chk-cm048-l02',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: The Leftmost Prefix Rule in Composite Indexes',
    prompt:
      'You have a large table `customers` with 5,000,000 rows. You created the following composite index:\n\n```sql\nCREATE INDEX idx_cust_country_state_city ON customers(country, state, city);\n```\n\nWhich of the following queries **CANNOT** use this index and will be forced to perform a full table scan?',
    options: [
      {
        id: 'opt-a',
        text: '`SELECT * FROM customers WHERE country = "USA" AND state = "CA";`',
        isCorrect: false,
        explanation: 'Incorrect: This uses the leftmost prefix `(country, state)` and uses the index efficiently.',
      },
      {
        id: 'opt-b',
        text: '`SELECT * FROM customers WHERE country = "USA";`',
        isCorrect: false,
        explanation: 'Incorrect: This matches the very first column `country` and uses the index efficiently.',
      },
      {
        id: 'opt-c',
        text: '`SELECT * FROM customers WHERE state = "CA" AND city = "San Francisco";`',
        isCorrect: true,
        explanation:
          'Correct! The query omits `country`, which is the leading (leftmost) column of the index. Because the index is sorted by country first, the database cannot use the index to locate states without scanning the entire table.',
      },
      {
        id: 'opt-d',
        text: '`SELECT * FROM customers WHERE country = "USA" AND state = "CA" AND city = "San Francisco";`',
        isCorrect: false,
        explanation: 'Incorrect: This matches all three columns of the composite index perfectly.',
      },
    ],
    hint: 'Think of a physical phonebook sorted by (LastName, FirstName). Can you use the phonebook efficiently if you only know the person\'s first name is "John"?',
    evidenceNote: 'Verifies understanding of composite index structure and the leftmost prefix matching rule.',
    version: '1.0.0',
    answerKeyRevision: 'cm048l02-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm048-l02',
    title: 'Independent Practice: Evaluating Index Trade-Offs for High-Throughput Ingestion',
    scenario:
      'You are designing a high-throughput IoT logging service that receives 10,000 sensor readings per second. Each reading is inserted into `sensor_logs(log_id, sensor_id, temperature, humidity, recorded_at)`. Write latency must stay under 5 milliseconds. The only query run regularly is by automated alerting: `SELECT * FROM sensor_logs WHERE sensor_id = ? AND recorded_at > ? ORDER BY recorded_at DESC LIMIT 50`.',
    prompt:
      'Which indexing strategy provides the necessary query speed while minimizing write latency overhead?',
    options: [
      {
        id: 'p-opt-a',
        text: 'Create a single composite index: `CREATE INDEX idx_sensor_time ON sensor_logs(sensor_id, recorded_at DESC);` and avoid indexing temperature, humidity, or other columns.',
        isCorrect: true,
        explanation:
          'Correct! A single targeted composite index matches the exact alert query (sensor_id equality + recorded_at range/sort). Creating only one index adds minimal overhead (1 B-Tree update per write), protecting the 10,000 inserts/second throughput requirement.',
      },
      {
        id: 'p-opt-b',
        text: 'Create separate indexes on every column: `sensor_id`, `temperature`, `humidity`, and `recorded_at`.',
        isCorrect: false,
        explanation: 'Incorrect: Creating 4 separate indexes multiplies write I/O by 4 on every insert, destroying write throughput.',
      },
      {
        id: 'p-opt-c',
        text: 'Do not create any indexes at all; modern SSDs are fast enough to scan 10 million rows in 5 milliseconds.',
        isCorrect: false,
        explanation: 'Incorrect: A full table scan on millions of rows takes seconds, causing the alerting query to time out.',
      },
      {
        id: 'p-opt-d',
        text: 'Create an index on `(temperature, humidity)` since sensor metrics are numeric.',
        isCorrect: false,
        explanation: 'Incorrect: The alerting query filters on `sensor_id` and `recorded_at`; indexing temperature and humidity is completely useless for this query.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Identifies the exact composite index matching the query predicate: (sensor_id, recorded_at DESC).',
        'Recognizes the write latency penalty of over-indexing high-throughput tables.',
        'Selects a minimal, targeted indexing strategy balancing read speed and write overhead.',
      ],
      evidenceMethod: 'Database index design and write trade-off evaluation',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies understanding of database indexing trade-offs and composite index selection.',
  },

  recap: {
    summaryPoints: [
      'B-Tree indexes provide $O(\\log N)$ lookup performance versus $O(N)$ full table scans.',
      'Always verify index usage with `EXPLAIN QUERY PLAN`.',
      'The Index Trade-Off: indexes speed up reads, but slow down INSERT, UPDATE, and DELETE.',
      'Composite indexes require queries to match the leftmost prefix of columns.',
      'Avoid over-indexing small tables or low-cardinality boolean columns.',
    ],
    deliberatePracticePrompt:
      'In an SQLite database, create a table with 10,000 generated numbers. Run EXPLAIN QUERY PLAN on an un-indexed WHERE query. Then create an index and run EXPLAIN QUERY PLAN again to compare SCAN versus SEARCH.',
    nextSuggestedOutcome: {
      id: 'CM-048-L03',
      title: 'Trace ACID properties and transaction anomalies',
      status: 'Planned Outcome',
    },
  },
}
