import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM048_L03: LessonDefinition = {
  metadata: {
    id: 'CM-048-L03',
    moduleId: 'CM-048',
    moduleTitle: 'DB design and transactions',
    competencyId: 'CS-10',
    competencyTitle: 'Trace ACID properties and transaction anomalies',
    title: 'Database Transactions: ACID Guarantees and Concurrency Anomalies',
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-045-L02',
        title: 'Relational Integrity: NULL Values and Referential Constraints',
        status: 'satisfied',
        detail: 'Relational integrity constraints.',
      },
      {
        id: 'CM-048-L01',
        title: 'Relational Schema Design: Normalization to 1NF, 2NF, and 3NF',
        status: 'satisfied',
        detail: 'Database schema design.',
      },
    ],
    learningObjectives: [
      'Define a database transaction as a logical unit of work bounded by BEGIN TRANSACTION and COMMIT / ROLLBACK.',
      'Trace each letter of ACID: Atomicity, Consistency, Isolation, and Durability.',
      'Identify classic concurrency anomalies: Dirty Reads, Non-Repeatable Reads, and Phantom Reads.',
      'Explain standard ANSI SQL isolation levels: Read Uncommitted, Read Committed, Repeatable Read, and Serializable.',
      'Demonstrate how Write-Ahead Logging (WAL) and crash recovery guarantee Durability after power loss.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm048l03-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-048-L03',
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
        title: 'Gray, J. (1981). The Transaction Concept: Virtues and Limitations',
        url: 'https://dl.acm.org/doi/10.5555/1286831.1286846',
        note: 'Seminal paper introducing the transaction concept, commit protocols, and recovery management.',
      },
      {
        title: 'Berenson, et al. (1995). A Critique of ANSI SQL Isolation Levels',
        url: 'https://dl.acm.org/doi/10.1145/223784.223785',
        note: 'Classic paper analyzing concurrency anomalies: Dirty Reads, Non-Repeatable Reads, and Phantom Reads.',
      },
    ],
  },

  epigraph: {
    quote: 'A transaction is an all-or-nothing execution of multiple operations that moves the database from one valid state to another.',
    citation: 'Jim Gray, Turing Award Winner in Computer Science',
  },

  why: {
    context:
      'In any multi-user application, multiple operations must happen together as an indivisible unit: transferring money between two bank accounts requires subtracting from account A AND adding to account B. If the server loses power between those two steps, money disappears into thin air unless protected by a database transaction.',
    importance:
      'Understanding ACID properties and isolation levels allows backend developers to prevent financial corruption, race conditions, ticket overselling, and inventory drift in concurrent multi-threaded systems.',
    successCriteria: [
      'Define each component of ACID with concrete real-world examples.',
      'Distinguish between Dirty Reads, Non-Repeatable Reads, and Phantom Reads.',
      'Select appropriate transaction isolation levels for application performance and safety trade-offs.',
      'Write safe transactional SQL using `BEGIN`, `COMMIT`, and `ROLLBACK`.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic database modification statements: INSERT, UPDATE, DELETE.',
      'Concept of multiple users accessing a database concurrently.',
    ],
    reassurance:
      'ACID is a widely recognized acronym in technical interviews and systems engineering. We break down each letter with simple bank transfer and ticketing examples.',
  },

  sections: [
    {
      id: 'sec-acid-properties',
      title: '1. What is ACID? The Four Pillars of Reliability',
      lead: 'ACID guarantees that database transactions are processed reliably even during crashes or concurrency.',
      paragraphs: [
        'A **transaction** is a logical sequence of database operations executed as a single unit of work. To be considered reliable, a database engine must uphold the **ACID** properties:',
        '1. **Atomicity ("All or Nothing")**: All statements in the transaction complete successfully, or the entire transaction is rolled back and discarded. There is no such thing as a "half-completed" transaction.',
        '2. **Consistency ("Preserve Rules")**: The transaction moves the database from one valid state to another valid state, obeying all schema constraints (primary keys, foreign keys, check constraints). If a transaction would violate a constraint, it is aborted.',
        '3. **Isolation ("Independent Execution")**: Concurrent transactions execute without interfering with one another. The intermediate, uncommitted states of transaction A are invisible to transaction B.',
        '4. **Durability ("Permanent Survives Crashes")**: Once a transaction is committed (`COMMIT`), its changes are written to non-volatile storage (via Write-Ahead Logging) and will NOT be lost even if the power cable is pulled immediately after.',
      ],
      codeBlocks: [
        {
          language: 'sql',
          code: `-- Atomic bank transfer: Both updates succeed or both fail together
BEGIN TRANSACTION;

UPDATE accounts SET balance = balance - 100.00 WHERE account_id = 'A';
UPDATE accounts SET balance = balance + 100.00 WHERE account_id = 'B';

-- If balance constraints pass and no crash occurred:
COMMIT;

-- If an error or invalid account was encountered:
-- ROLLBACK;`,
          caption: 'Bank transfer protected by an atomic transaction block.',
        },
      ],
    },
    {
      id: 'sec-concurrency-anomalies',
      title: '2. Concurrency Anomalies: What Can Go Wrong?',
      lead: 'When multiple transactions read and write the same data simultaneously, three classic anomalies can occur.',
      paragraphs: [
        'If transactions were executed strictly one at a time (serial execution), databases would be extremely safe but painfully slow. To maximize throughput, database engines execute transactions concurrently. However, without sufficient isolation, three classic anomalies emerge:',
        '1. **Dirty Read**: Transaction B reads uncommitted data written by Transaction A. Transaction A then aborts and rolls back! Transaction B made business decisions based on "dirty" data that never officially existed!',
        '2. **Non-Repeatable Read (Fuzzy Read)**: Transaction A reads a row (e.g. `balance = 100`). Transaction B updates that row to `balance = 50` and commits. Transaction A reads the exact same row again in the same transaction and sees `balance = 50`. The row changed value under Transaction A\'s feet!',
        '3. **Phantom Read**: Transaction A queries all students with `gpa > 3.5` and finds 5 students. Transaction B inserts a brand-new student with `gpa = 3.9` and commits. Transaction A re-runs the exact same query and suddenly gets 6 students! A new "phantom" row appeared.',
      ],
      keyTerms: [
        {
          term: 'Dirty Read',
          definition: 'Reading data modified by another transaction that has not yet been committed.',
        },
        {
          term: 'Non-Repeatable Read',
          definition: 'Re-reading the same row within a transaction and finding its values have been modified by another committed transaction.',
        },
        {
          term: 'Phantom Read',
          definition: 'Re-running a range query within a transaction and finding that new rows satisfying the condition have been inserted by another committed transaction.',
        },
      ],
    },
    {
      id: 'sec-isolation-levels',
      title: '3. ANSI SQL Isolation Levels and Trade-Offs',
      lead: 'Higher isolation levels eliminate anomalies, but decrease concurrency and throughput.',
      paragraphs: [
        'The ANSI SQL standard defines four isolation levels offering a configurable trade-off between safety and performance:',
        '| Isolation Level | Dirty Read | Non-Repeatable Read | Phantom Read |\n|---|---|---|---|\n| **Read Uncommitted** | Possible | Possible | Possible |\n| **Read Committed** (Default in PG/Oracle) | **Prevented** | Possible | Possible |\n| **Repeatable Read** (Default in MySQL) | **Prevented** | **Prevented** | Possible |\n| **Serializable** (Highest Safety) | **Prevented** | **Prevented** | **Prevented** |',
        '- **Read Committed**: Guarantees you only read committed data (prevents dirty reads). Most web apps run happily at this level.',
        '- **Serializable**: The database engine ensures results are identical to running transactions completely sequentially (using range locks or Multiversion Concurrency Control / SSI). Highly critical for financial settlement, but incurs lock contention.',
      ],
      callout: {
        type: 'warning',
        title: 'SQLite Concurrency Model',
        content:
          'In SQLite, transactions operate in SERIALIZABLE isolation by default. In standard rollback journal mode, only one writer can write to the database at a time. In WAL (Write-Ahead Logging) mode, multiple readers can read concurrently while one writer writes without blocking readers!',
      },
    },
  ],

  workedExample: {
    id: 'ex-cm048-l03-trace-dirty-read',
    title: 'Tracing a Dirty Read Anomaly and Its Prevention',
    context: 'A financial platform is processing an unconfirmed deposit.',
    scenario: 'Account balance is $100. Transaction A begins to deposit $500. Transaction B checks the balance to approve a $400 withdrawal.',
    steps: [
      {
        stepNumber: 1,
        title: 'Transaction A writes uncommitted update',
        action: 'UPDATE accounts SET balance = 600 WHERE id = 1;',
        explanation: 'Transaction A updates the balance from $100 to $600 in memory, but has NOT called COMMIT yet.',
        codeOrStructure: 'Tx A: UPDATE ... (Uncommitted)',
        expectedOutcome: 'Pending balance is $600',
      },
      {
        stepNumber: 2,
        title: 'Transaction B performs Dirty Read (Read Uncommitted)',
        action: 'Tx B reads balance = $600 and approves $400 withdrawal',
        explanation: 'Under Read Uncommitted, Tx B sees the uncommitted $600. It approves the withdrawal and commits.',
        codeOrStructure: 'Tx B: SELECT balance -> sees 600 -> Approves withdrawal',
        expectedOutcome: 'Tx B commits based on unconfirmed data',
      },
      {
        stepNumber: 3,
        title: 'Transaction A fails and rolls back',
        action: 'Tx A encounters network error -> ROLLBACK',
        explanation: 'Transaction A\'s deposit was fraudulent and is rolled back. The true balance was always $100, but Tx B already withdrew $400! The bank lost $300 due to a dirty read!',
        codeOrStructure: 'Tx A: ROLLBACK',
        expectedOutcome: 'Catastrophic financial loss demonstrated',
      },
    ],
    takeaway: 'Read Committed isolation prevents dirty reads by ensuring readers never see uncommitted changes.',
  },

  misconceptions: [
    {
      id: 'misc-cm048-l03-autocommit',
      misconception: 'Running an UPDATE statement without BEGIN TRANSACTION is not a transaction.',
      reality: 'In standard relational databases, individual statements run in autocommit mode, meaning each single statement is wrapped in its own automatic transaction.',
      whyItMatters: 'If you need multiple statements to be atomic together, you must explicitly declare BEGIN TRANSACTION.',
    },
    {
      id: 'misc-cm048-l03-durability-memory',
      misconception: 'Durability means data is safely cached in server RAM.',
      reality: 'RAM is volatile; if power fails, RAM contents are wiped instantly. Durability requires writing transaction logs to non-volatile disk media (via fsync).',
      whyItMatters: 'Disabling synchronous disk writes for speed sacrifices Durability.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm048-l03',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Identifying Concurrency Anomalies',
    prompt:
      'A report generation query runs: `SELECT COUNT(*) FROM applicants WHERE status = "SUBMITTED";` and finds 40 applicants. Moments later, inside the exact same transaction, it runs the query again and gets 42 applicants because another user committed two new applications.\n\nWhich concurrency anomaly does this scenario describe?',
    options: [
      {
        id: 'opt-a',
        text: 'Dirty Read',
        isCorrect: false,
        explanation: 'Incorrect: The other user committed their changes before the second read, so the data is not dirty.',
      },
      {
        id: 'opt-b',
        text: 'Non-Repeatable Read (Fuzzy Read)',
        isCorrect: false,
        explanation: 'Incorrect: A non-repeatable read occurs when an existing row has its columns modified. Here, new rows were inserted matching the range.',
      },
      {
        id: 'opt-c',
        text: 'Phantom Read',
        isCorrect: true,
        explanation:
          'Correct! A phantom read occurs when re-executing a range or aggregate query within a transaction yields a different set of rows because another committed transaction inserted or deleted rows matching the search condition.',
      },
      {
        id: 'opt-d',
        text: 'Durability Failure',
        isCorrect: false,
        explanation: 'Incorrect: Durability refers to persistence across crashes, not concurrency anomalies.',
      },
    ],
    hint: 'Did an existing row change its value, or did brand-new rows suddenly appear in the result set?',
    evidenceNote: 'Verifies ability to distinguish phantom reads from non-repeatable reads and dirty reads.',
    version: '1.0.0',
    answerKeyRevision: 'cm048l03-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm048-l03',
    title: 'Independent Practice: Implementing Atomic Ticket Reservation with Rollback',
    scenario:
      'You are creating a ticket booking transaction for a concert hall. You have two tables: `events(event_id, available_tickets)` and `tickets(ticket_id, event_id, user_id)`. When a user purchases a ticket, you must: (1) decrement `available_tickets` by 1 only if `available_tickets >= 1`, and (2) insert the new ticket record. If the event is sold out (`available_tickets < 1`), the transaction must abort and leave both tables unchanged.',
    prompt:
      'Which SQL pattern correctly enforces Atomicity and Consistency using transaction controls?',
    options: [
      {
        id: 'p-opt-a',
        text: '```sql\nBEGIN TRANSACTION;\n\nUPDATE events \nSET available_tickets = available_tickets - 1 \nWHERE event_id = 50 AND available_tickets >= 1;\n\n-- If rows_affected == 1, insert ticket and commit:\nINSERT INTO tickets(event_id, user_id) VALUES (50, 101);\nCOMMIT;\n-- Otherwise, if no rows updated (sold out), execute ROLLBACK;\n```',
        isCorrect: true,
        explanation:
          'Correct! Bounds both statements inside BEGIN TRANSACTION and COMMIT. Verifies inventory in the UPDATE condition, inserting the ticket only if inventory was available, and executing ROLLBACK if sold out.',
      },
      {
        id: 'p-opt-b',
        text: '```sql\nINSERT INTO tickets(event_id, user_id) VALUES (50, 101);\nUPDATE events SET available_tickets = available_tickets - 1 WHERE event_id = 50;\n```',
        isCorrect: false,
        explanation: 'Incorrect: Omits transaction blocks; if the server crashes between statements, the ticket exists but inventory was not decremented. Also permits negative tickets.',
      },
      {
        id: 'p-opt-c',
        text: '```sql\nBEGIN TRANSACTION;\nUPDATE events SET available_tickets = available_tickets - 1;\nROLLBACK;\n```',
        isCorrect: false,
        explanation: 'Incorrect: Always rolls back and decrements all events.',
      },
      {
        id: 'p-opt-d',
        text: '```sql\nSET TRANSACTION ISOLATION LEVEL READ UNCOMMITTED;\nINSERT INTO tickets(event_id, user_id) VALUES (50, 101);\n```',
        isCorrect: false,
        explanation: 'Incorrect: Read Uncommitted is the least safe isolation level and does not decrement ticket inventory.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Uses explicit transaction boundary: BEGIN TRANSACTION and COMMIT.',
        'Prevents negative inventory with conditional check in the UPDATE clause.',
        'Guarantees all-or-nothing execution with conditional ROLLBACK recovery.',
      ],
      evidenceMethod: 'Transactional integrity and concurrency safety pattern validation',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies proper application of ACID transactions to prevent overselling and data corruption.',
  },

  recap: {
    summaryPoints: [
      'A transaction is an all-or-nothing unit of work bounded by BEGIN and COMMIT / ROLLBACK.',
      'ACID stands for Atomicity, Consistency, Isolation, and Durability.',
      'The three classic concurrency anomalies are Dirty Reads, Non-Repeatable Reads, and Phantom Reads.',
      'Standard isolation levels range from Read Uncommitted (fastest, least safe) to Serializable (safest, most restrictive).',
      'Durability is guaranteed by writing commit records to non-volatile disk logs before returning success.',
    ],
    deliberatePracticePrompt:
      'In SQLite, open a transaction, insert a row, then execute ROLLBACK. Query the table and verify that the row was never persisted.',
    nextSuggestedOutcome: {
      id: 'CM-049-L01',
      title: 'Explain abstraction and encapsulation with code',
      status: 'Planned Outcome',
    },
  },
}
