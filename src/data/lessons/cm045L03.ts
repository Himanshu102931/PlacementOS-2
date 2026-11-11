import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM045_L03: LessonDefinition = {
  metadata: {
    id: 'CM-045-L03',
    moduleId: 'CM-045',
    moduleTitle: 'Relational structure',
    competencyId: 'CS-07',
    competencyTitle: 'Find duplicate keys and inconsistent relationships',
    title: 'Auditing Relational Data: Duplicate Keys and Inconsistent Relationships',
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-045-L01',
        title: 'Relational Foundations: Rows, Columns, Keys, and Table Grain',
        status: 'satisfied',
        detail: 'Primary key uniqueness and foreign key definitions.',
      },
      {
        id: 'CM-045-L02',
        title: 'Relational Integrity: NULL Values and Referential Constraints',
        status: 'satisfied',
        detail: 'Referential integrity and orphaned records.',
      },
    ],
    learningObjectives: [
      'Write SQL queries using GROUP BY and HAVING COUNT(*) > 1 to detect duplicate keys in unconstrained datasets.',
      'Identify orphaned child records using LEFT JOIN ... WHERE parent.id IS NULL or NOT EXISTS subqueries.',
      'Detect contradictory relationship states (such as circular dependencies or conflicting one-to-one assignments).',
      'Diagnose data corruption resulting from omitted UNIQUE constraints and missing foreign key checks.',
      'Formulate remediation plans to clean corrupt records before applying primary key or foreign key constraints.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm045l03-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-045-L03',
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
        title: 'Kimball & Caserta. The Data Warehouse ETL Toolkit',
        url: 'https://www.wiley.com/en-us/The+Data+Warehouse+ETL+Toolkit-p-9780764567575',
        note: 'Classic reference on data profiling, detecting duplicate keys, and cleansing orphaned foreign keys.',
      },
      {
        title: 'SQLite Documentation: Integrity Check and Pragma Commands',
        url: 'https://www.sqlite.org/pragma.html#pragma_foreign_key_check',
        note: 'Specification for PRAGMA foreign_key_check and database consistency auditing tools.',
      },
    ],
  },

  epigraph: {
    quote: 'Before you can add constraints to an existing database, you must first find and repair all the data that already violates them.',
    citation: 'Database Administration Field Maxim',
  },

  why: {
    context:
      'In production engineering, developers frequently inherit legacy databases, CSV exports, or third-party data feeds that lack strict database constraints. Before you can add a PRIMARY KEY or FOREIGN KEY constraint to a populated table, you must audit the data for duplicate keys and broken references.',
    importance:
      'Attempting to run `ALTER TABLE ... ADD CONSTRAINT PRIMARY KEY` on a table with duplicate records fails immediately. Even worse, if constraints were never added, orphaned orders, ghost users, and duplicate account numbers silently corrupt financial metrics and user experiences.',
    successCriteria: [
      'Write an audit query using `GROUP BY` and `HAVING COUNT(*) > 1` to find duplicate candidate keys.',
      'Write an anti-join query (`LEFT JOIN ... WHERE parent.id IS NULL`) to detect orphaned records.',
      'Explain the sequence of steps required to deduplicate data safely before creating a unique constraint.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic relational structure: primary keys and foreign keys.',
      'Basic SQL SELECT statements.',
    ],
    reassurance:
      'Finding anomalies in raw data is like being a digital detective. SQL gives us two powerful magnifying glasses: GROUP BY with HAVING for duplicates, and LEFT JOIN with IS NULL for broken links.',
  },

  sections: [
    {
      id: 'sec-detecting-duplicate-keys',
      title: '1. Finding Duplicate Candidate Keys with GROUP BY and HAVING',
      lead: 'When a column lacks a UNIQUE constraint, duplicate entries can silently accumulate.',
      paragraphs: [
        'Suppose a table `employees` was created without a `UNIQUE` constraint on `email`. Over time, typos and double submissions create duplicate records where two different employees share the same email or an employee is registered twice with different IDs.',
        'To find which keys are duplicated and how many times they appear, we group rows by the key column and filter for groups with a count greater than 1 using the **`HAVING`** clause:',
      ],
      codeBlocks: [
        {
          language: 'sql',
          code: `-- 1. Identify all emails that appear more than once:
SELECT email, COUNT(*) AS occurrence_count
FROM employees
GROUP BY email
HAVING COUNT(*) > 1;

-- 2. Inspect the full rows for those duplicate keys:
SELECT e.employee_id, e.full_name, e.email, e.created_at
FROM employees e
WHERE e.email IN (
    SELECT email
    FROM employees
    GROUP BY email
    HAVING COUNT(*) > 1
)
ORDER BY e.email, e.created_at;`,
          caption: 'Two-step duplicate key detection query pattern.',
        },
      ],
    },
    {
      id: 'sec-detecting-orphans',
      title: '2. Finding Inconsistent Relationships and Orphaned Records',
      lead: 'An orphaned record is a child row whose foreign key references a non-existent parent row.',
      paragraphs: [
        'If a foreign key constraint was omitted or disabled, deleting a parent row leaves child rows behind. For example, if a department with `dept_id = 10` is deleted, but employee rows still have `dept_id = 10`, those employees are now orphaned.',
        'There are two standard SQL patterns to detect orphaned records:',
        '1. **The Anti-Join Pattern (`LEFT JOIN ... WHERE parent.id IS NULL`)**: Join the child table to the parent table. If a child row finds no matching parent, the parent columns in the joined result are populated with `NULL`. We filter for `parent.id IS NULL` to isolate the orphans.',
        '2. **The `NOT EXISTS` Subquery Pattern**: Query the child table where no matching record exists in the parent table.',
      ],
      codeBlocks: [
        {
          language: 'sql',
          code: `-- Pattern 1: Anti-Join using LEFT JOIN and IS NULL
SELECT c.enrollment_id, c.student_id, c.course_code
FROM course_enrollments c
LEFT JOIN students s ON c.student_id = s.student_id
WHERE s.student_id IS NULL;

-- Pattern 2: Using NOT EXISTS (functionally equivalent)
SELECT c.enrollment_id, c.student_id, c.course_code
FROM course_enrollments c
WHERE NOT EXISTS (
    SELECT 1 FROM students s WHERE s.student_id = c.student_id
);`,
          caption: 'Detecting orphaned child records using anti-join and NOT EXISTS patterns.',
        },
      ],
    },
    {
      id: 'sec-remediation-workflow',
      title: '3. Data Cleansing and Remediation Workflow',
      lead: 'Before adding database constraints to legacy data, follow a disciplined audit-clean-enforce lifecycle.',
      paragraphs: [
        'When repairing data in production, never delete records blindly. Follow the four-stage remediation cycle:',
        '1. **Audit & Backup**: Run duplicate and orphan detection queries and write the problematic rows to an audit archive table (e.g. `employees_duplicates_backup`).',
        '2. **Consolidate & Re-point**: If child records reference duplicate parent keys, re-point the foreign keys to the authoritative survivor ID before deleting the duplicates.',
        '3. **Purge**: Delete or nullify true orphaned child records that cannot be reconciled.',
        '4. **Enforce**: Once all audit queries return 0 rows, alter the table to add `PRIMARY KEY`, `UNIQUE`, and `FOREIGN KEY` constraints to prevent regressions permanently.',
      ],
      callout: {
        type: 'warning',
        title: 'Transaction Protection During Remediation',
        content:
          'Always wrap data cleansing operations inside an explicit transaction (`BEGIN TRANSACTION ... COMMIT`). If a cleanup query accidentally updates or deletes the wrong rows, you can run `ROLLBACK` immediately without permanently corrupting the database.',
      },
    },
  ],

  workedExample: {
    id: 'ex-cm045-l03-clean-legacy-users',
    title: 'Cleansing Duplicate User Accounts Before Adding UNIQUE Constraint',
    context: 'Preparing to migrate legacy user records to a modern identity management database.',
    scenario: 'Table `legacy_users(id, username, email, registered_date)` contains duplicate emails. Keep the oldest record (earliest registered_date) and archive duplicates.',
    steps: [
      {
        stepNumber: 1,
        title: 'Audit duplicate emails and identify survivors',
        action: 'Find minimum ID per email',
        explanation: 'For each duplicated email, the row with MIN(registered_date) is considered the legitimate original account.',
        codeOrStructure: 'SELECT email, MIN(id) AS survivor_id, COUNT(*) AS total\nFROM legacy_users\nGROUP BY email\nHAVING COUNT(*) > 1;',
        expectedOutcome: 'List of duplicated emails and their designated survivor IDs',
      },
      {
        stepNumber: 2,
        title: 'Archive non-surviving rows',
        action: 'Copy duplicate rows into an archive table',
        explanation: 'Always preserve deleted data for 90 days in an archive table in case an active user is impacted.',
        codeOrStructure: 'CREATE TABLE legacy_users_archive AS\nSELECT u.*\nFROM legacy_users u\nWHERE u.id NOT IN (\n    SELECT MIN(id) FROM legacy_users GROUP BY email\n);',
        expectedOutcome: 'Non-survivor records safely copied to backup storage',
      },
      {
        stepNumber: 3,
        title: 'Delete duplicates and apply UNIQUE index',
        action: 'Delete non-survivors and add constraint',
        explanation: 'Once duplicates are removed, the database accepts the unique constraint without errors.',
        codeOrStructure: 'DELETE FROM legacy_users WHERE id IN (SELECT id FROM legacy_users_archive);\nCREATE UNIQUE INDEX idx_users_email ON legacy_users(email);',
        expectedOutcome: 'Unique constraint successfully active; future duplicates blocked',
      },
    ],
    takeaway: 'Audit, identify the survivor, archive before deleting, and enforce constraints permanently.',
  },

  misconceptions: [
    {
      id: 'misc-cm045-l03-delete-first',
      misconception: 'When duplicate parent rows exist, you can immediately delete the duplicate row from the parent table.',
      reality: 'If child records already reference the duplicate parent ID, deleting the parent row leaves those child records orphaned or raises foreign key violations.',
      whyItMatters: 'You must re-point child foreign keys to the surviving parent ID before removing the duplicate parent row.',
    },
    {
      id: 'misc-cm045-l03-having-vs-where',
      misconception: 'You can filter duplicate counts using WHERE COUNT(*) > 1.',
      reality: 'Aggregate functions like COUNT(*) cannot appear in a WHERE clause because WHERE filters individual rows before grouping. Aggregates must be filtered using HAVING.',
      whyItMatters: 'Placing COUNT(*) in a WHERE clause causes a syntax error: "misuse of aggregate function COUNT()".',
    },
  ],

  guidedCheck: {
    id: 'chk-cm045-l03',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Detecting Orphaned Records',
    prompt:
      'You are auditing an e-commerce database with tables `orders` and `customers`. You need to find all orders whose `customer_id` does NOT exist in the `customers` table.\n\nWhich query correctly isolates these orphaned orders?',
    options: [
      {
        id: 'opt-a',
        text: '```sql\nSELECT o.order_id, o.customer_id\nFROM orders o\nINNER JOIN customers c ON o.customer_id = c.customer_id\nWHERE c.customer_id IS NULL;\n```',
        isCorrect: false,
        explanation: 'Incorrect: An INNER JOIN requires rows to match in both tables; it will never produce rows where `c.customer_id IS NULL`. The query returns 0 rows.',
      },
      {
        id: 'opt-b',
        text: '```sql\nSELECT o.order_id, o.customer_id\nFROM orders o\nLEFT JOIN customers c ON o.customer_id = c.customer_id\nWHERE c.customer_id IS NULL;\n```',
        isCorrect: true,
        explanation:
          'Correct! The `LEFT JOIN` preserves all rows from `orders`. For orders whose `customer_id` is not present in `customers`, the joined customer columns are filled with `NULL`. Filtering by `WHERE c.customer_id IS NULL` captures exactly the orphaned orders.',
      },
      {
        id: 'opt-c',
        text: '```sql\nSELECT order_id, customer_id\nFROM orders\nWHERE customer_id IS NULL;\n```',
        isCorrect: false,
        explanation: 'Incorrect: This only finds orders where customer_id was never set; it misses orders with an invalid customer_id (e.g. 9999) that does not exist in customers.',
      },
      {
        id: 'opt-d',
        text: '```sql\nSELECT order_id, customer_id\nFROM orders\nGROUP BY customer_id\nHAVING COUNT(*) = 0;\n```',
        isCorrect: false,
        explanation: 'Incorrect: HAVING COUNT(*) = 0 is a contradiction and returns an empty result set.',
      },
    ],
    hint: 'Which join type keeps all rows from the left table even when there is no match in the right table?',
    evidenceNote: 'Verifies ability to construct anti-join queries to detect orphaned child foreign keys.',
    version: '1.0.0',
    answerKeyRevision: 'cm045l03-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm045-l03',
    title: 'Independent Practice: Finding Duplicate Candidate Keys in a Legacy Table',
    scenario:
      'A library database has a `books` table with columns `(book_id, isbn, title, publisher, published_year)`. The `isbn` column was meant to be unique, but due to an import script bug, duplicate ISBNs were inserted.',
    prompt:
      'Which query correctly lists all duplicated ISBNs along with how many times each ISBN appears in the table, ordered from highest frequency to lowest?',
    options: [
      {
        id: 'p-opt-a',
        text: '```sql\nSELECT isbn, COUNT(*) AS duplicate_count\nFROM books\nGROUP BY isbn\nHAVING COUNT(*) > 1\nORDER BY duplicate_count DESC;\n```',
        isCorrect: true,
        explanation:
          'Correct! Groups rows by `isbn`, calculates the frequency of each ISBN using `COUNT(*)`, uses `HAVING COUNT(*) > 1` to filter for duplicates only, and sorts by frequency descending.',
      },
      {
        id: 'p-opt-b',
        text: '```sql\nSELECT isbn, COUNT(*)\nFROM books\nWHERE COUNT(*) > 1\nGROUP BY isbn;\n```',
        isCorrect: false,
        explanation: 'Incorrect: Syntax error! Aggregate function `COUNT(*)` cannot be evaluated inside a `WHERE` clause.',
      },
      {
        id: 'p-opt-c',
        text: '```sql\nSELECT DISTINCT isbn, COUNT(isbn)\nFROM books\nWHERE isbn IS NOT NULL;\n```',
        isCorrect: false,
        explanation: 'Incorrect: Omits GROUP BY, collapsing the entire table into a single aggregate row.',
      },
      {
        id: 'p-opt-d',
        text: '```sql\nSELECT isbn, COUNT(*)\nFROM books\nORDER BY COUNT(*) DESC\nHAVING COUNT(*) > 1;```',
        isCorrect: false,
        explanation: 'Incorrect: Invalid SQL clause order (ORDER BY must come after HAVING) and omits the GROUP BY clause.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Uses GROUP BY on the target candidate key column.',
        'Filters aggregate counts using HAVING COUNT(*) > 1.',
        'Orders results by aggregate count descending.',
      ],
      evidenceMethod: 'SQL query construction and aggregate filtering validation',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies mastery of duplicate candidate key detection using GROUP BY and HAVING.',
  },

  recap: {
    summaryPoints: [
      'Find duplicate candidate keys using `GROUP BY <column> HAVING COUNT(*) > 1`.',
      'Detect orphaned child records using the anti-join pattern: `LEFT JOIN <parent> ON ... WHERE <parent.pk> IS NULL`.',
      'Always re-point child records to surviving parent IDs before deleting duplicate parent rows.',
      'Wrap all data cleansing and remediation workflows inside explicit transactions.',
    ],
    deliberatePracticePrompt:
      'Create a table with 5 rows where two rows share the same email. Write and execute the GROUP BY ... HAVING query to verify that exactly the duplicate email is returned with count = 2.',
    nextSuggestedOutcome: {
      id: 'CM-046-L02',
      title: 'Handle NULL, ordering and limiting results',
      status: 'Planned Outcome',
    },
  },
}
