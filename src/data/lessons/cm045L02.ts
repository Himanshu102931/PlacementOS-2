import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM045_L02: LessonDefinition = {
  metadata: {
    id: 'CM-045-L02',
    moduleId: 'CM-045',
    moduleTitle: 'Relational structure',
    competencyId: 'CS-07',
    competencyTitle: 'Explain NULL and referential integrity',
    title: 'Relational Integrity: NULL Values and Referential Constraints',
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-045-L01',
        title: 'Relational Foundations: Rows, Columns, Keys, and Table Grain',
        status: 'satisfied',
        detail: 'Primary keys, foreign keys, and table grain concepts.',
      },
    ],
    learningObjectives: [
      'Define NULL in relational databases as a marker of missing or unknown information, not zero or an empty string.',
      'Explain three-valued logic (TRUE, FALSE, UNKNOWN) and why direct equality comparisons like `val = NULL` evaluate to UNKNOWN.',
      'Define referential integrity and contrast parent tables with dependent child tables.',
      'Configure and predict foreign key action policies (RESTRICT, CASCADE, SET NULL).',
      'Explain how orphaned records occur when foreign key constraints are omitted or disabled.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm045l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-045-L02',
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
        title: 'ISO/IEC 9075: Information Technology — Database Languages — SQL (Part 2: SQL/Foundation)',
        url: 'https://www.iso.org/standard/63555.html',
        note: 'Specification of SQL three-valued logic, NULL handling, and referential integrity constraints.',
      },
      {
        title: 'Date, C.J. Database Design and Relational Theory: Normal Forms and All That Jazz',
        url: 'https://www.oreilly.com/library/view/database-design-and/9781449328016/',
        note: 'In-depth analysis of missing information, NULL traps, and relational integrity constraints.',
      },
    ],
  },

  epigraph: {
    quote: 'NULL is not a value; it is a marker indicating the absence of a value.',
    citation: 'C.J. Date, Database Design and Relational Theory',
  },

  why: {
    context:
      'In real-world data systems, records frequently have missing information (e.g. an optional middle name, a pending exam score, or an unassigned advisor). Relational databases use NULL to represent missing data, and foreign key constraints to ensure relationships between records remain valid.',
    importance:
      'Treating NULL as zero or using `= NULL` in queries causes silent calculation errors and missing rows. Similarly, failing to enforce referential integrity allows child records to point to deleted or non-existent parent rows, corrupting application state.',
    successCriteria: [
      'Contrast NULL with numeric zero and the empty string `""`.',
      'Use `IS NULL` and `IS NOT NULL` correctly under three-valued logic.',
      'Trace the impact of `ON DELETE CASCADE` versus `ON DELETE RESTRICT` on related tables.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Relational table concepts: primary keys and foreign keys from CM-045-L01.',
      'Basic boolean logic (AND, OR, NOT).',
    ],
    reassurance:
      'Three-valued logic sounds intimidating, but it follows intuitive common sense: if you do not know Alice\'s age, asking "Is Alice\'s age equal to 25?" cannot be answered with True or False—the answer is genuinely "Unknown".',
  },

  sections: [
    {
      id: 'sec-what-is-null',
      title: '1. What is NULL? Absence vs. Zero vs. Empty String',
      lead: 'NULL represents missing or inapplicable data; it is never equal to zero or an empty string.',
      paragraphs: [
        'A critical beginner mistake is assuming `NULL` is equivalent to numeric `0` or an empty text string `""`. They represent fundamentally different states of information:',
        '- **Numeric 0**: An actual, known numeric value (e.g. a bank account balance of exactly $0.00).',
        '- **Empty string `""`**: An actual, known string of length 0 (e.g. a middle name field where the person explicitly has no middle name).',
        '- **`NULL`**: A special marker indicating that the value is **unknown, unrecorded, or inapplicable** (e.g. an exam score that has not yet been graded).',
        'Because `NULL` means unknown, any arithmetic operation involving `NULL` yields `NULL`: `100 + NULL = NULL`. Similarly, string concatenation with `NULL` yields `NULL` in standard SQL.',
      ],
      keyTerms: [
        {
          term: 'NULL',
          definition: 'A special marker in SQL indicating that a data value does not exist or is unknown in the database.',
        },
        {
          term: 'Three-Valued Logic (3VL)',
          definition: 'A logical system used by SQL where boolean expressions evaluate to TRUE, FALSE, or UNKNOWN.',
        },
      ],
    },
    {
      id: 'sec-three-valued-logic',
      title: '2. SQL Three-Valued Logic and the `= NULL` Trap',
      lead: 'Comparison operators with NULL always produce UNKNOWN, which WHERE clauses treat as non-matching.',
      paragraphs: [
        'In classical logic, a condition is either `TRUE` or `FALSE`. In SQL, comparisons involving `NULL` evaluate to a third truth value: `UNKNOWN`.',
        'Consider the query: `SELECT * FROM students WHERE phone = NULL;`. A beginner expects this to return students without a phone number. In reality, it returns **zero rows**!',
        'Why? If a student\'s phone number is unknown (`NULL`), is it equal to unknown (`NULL`)? We cannot say yes (they might be different unknown numbers). Therefore, `phone = NULL` evaluates to `UNKNOWN`. In SQL, a `WHERE` clause only keeps rows where the filter evaluates strictly to `TRUE`. Rows evaluating to `UNKNOWN` are filtered out.',
        'To test for missing values, SQL provides dedicated predicates: **`IS NULL`** and **`IS NOT NULL`**.',
      ],
      codeBlocks: [
        {
          language: 'sql',
          code: `-- WRONG: Evaluates to UNKNOWN for all rows, returning nothing!
SELECT * FROM applicants WHERE test_score = NULL;

-- CORRECT: Evaluates to TRUE for rows where test_score is missing
SELECT * FROM applicants WHERE test_score IS NULL;

-- CORRECT: Evaluates to TRUE for rows where test_score has been recorded
SELECT * FROM applicants WHERE test_score IS NOT NULL;`,
          caption: 'Proper NULL testing using IS NULL and IS NOT NULL predicates.',
        },
      ],
    },
    {
      id: 'sec-referential-integrity',
      title: '3. Referential Integrity and Foreign Key Constraints',
      lead: 'Referential integrity guarantees that foreign key references always point to existing parent records.',
      paragraphs: [
        'A database maintains **referential integrity** when every foreign key in a child table matches a valid, existing primary key in the referenced parent table (or is `NULL`, if optional).',
        'If a student record with `student_id = 42` is deleted, but their course enrollments remain in `course_enrollments`, those enrollment rows become **orphaned records**. Orphaned records lead to corrupted reporting and application crashes.',
        'Database engines enforce referential integrity using **foreign key action policies** triggered when a parent row is deleted or updated:',
        '1. **`ON DELETE RESTRICT` (or `NO ACTION`)**: The database refuses to delete the parent row if child rows reference it, raising an error.',
        '2. **`ON DELETE CASCADE`**: When the parent row is deleted, the database automatically and atomically deletes all referencing child rows.',
        '3. **`ON DELETE SET NULL`**: When the parent row is deleted, the database sets the foreign key column in referencing child rows to `NULL` (requiring the column to be nullable).',
      ],
      codeBlocks: [
        {
          language: 'sql',
          code: `CREATE TABLE departments (
    dept_id INTEGER PRIMARY KEY,
    dept_name TEXT NOT NULL
);

CREATE TABLE employees (
    emp_id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    dept_id INTEGER,
    -- If a department is deleted, protect employees by setting dept_id to NULL:
    FOREIGN KEY (dept_id) REFERENCES departments(dept_id)
        ON DELETE SET NULL
        ON UPDATE CASCADE
);`,
          caption: 'Configuring referential integrity with ON DELETE SET NULL and ON UPDATE CASCADE.',
        },
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm045-l02-fk-policy',
    title: 'Evaluating Foreign Key Deletion Policies',
    context: 'Designing an online course platform with users, courses, and certificates.',
    scenario: 'Determine the correct ON DELETE policy for certificates when a user account is deleted, versus when a course is retired.',
    steps: [
      {
        stepNumber: 1,
        title: 'Analyze User Deletion vs Certificates',
        action: 'Evaluate business requirements for student deletion',
        explanation: 'When a user requests account deletion under data privacy regulations, all personally identifiable certificates issued to that user should be deleted together.',
        codeOrStructure: 'FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE',
        expectedOutcome: 'Child certificates automatically purged when parent user is removed',
      },
      {
        stepNumber: 2,
        title: 'Analyze Course Retirement vs Certificates',
        action: 'Evaluate historical audit requirements',
        explanation: 'If an instructor tries to delete a course that students have already earned certificates for, deletion must be blocked to prevent invalidating alumni credentials.',
        codeOrStructure: 'FOREIGN KEY (course_id) REFERENCES courses(course_id) ON DELETE RESTRICT',
        expectedOutcome: 'Attempted deletion of an active parent course raises a foreign key constraint violation error',
      },
      {
        stepNumber: 3,
        title: 'Verify constraint enforcement in SQL',
        action: 'Execute test delete on parent with RESTRICT',
        explanation: 'Database engine rejects the DELETE statement, preserving referential consistency.',
        codeOrStructure: 'DELETE FROM courses WHERE course_id = 101;\n-- Error: FOREIGN KEY constraint failed',
        expectedOutcome: 'Zero orphaned certificates; historical evidence preserved',
      },
    ],
    takeaway: 'Choose CASCADE for owned child records and RESTRICT for shared reference entities.',
  },

  misconceptions: [
    {
      id: 'misc-cm045-l02-null-equals-null',
      misconception: 'In SQL, NULL equals NULL is TRUE.',
      reality: 'NULL = NULL evaluates to UNKNOWN. Two unknown quantities cannot be asserted as equal to each other.',
      whyItMatters: 'Using = or != to compare nullable columns produces unexpected results where records with NULL values are silently ignored.',
    },
    {
      id: 'misc-cm045-l02-sqlite-fk-default',
      misconception: 'Foreign key constraints are always enforced automatically in all SQL database engines.',
      reality: 'In SQLite, foreign key enforcement is disabled by default for backwards compatibility and must be explicitly enabled per connection using PRAGMA foreign_keys = ON;',
      whyItMatters: 'Failing to enable foreign keys in SQLite allows insertion of invalid references and leaves orphaned child rows undetected.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm045-l02',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Three-Valued Logic and Referential Constraints',
    prompt:
      'Consider the following table `candidates`:\n\n| id | name | phone | score |\n|---|---|---|---|\n| 1 | Alice | "555-0100" | 85 |\n| 2 | Bob | NULL | 90 |\n| 3 | Carol | "" | NULL |\n\nWhich query correctly returns ONLY Bob (the candidate whose phone number is missing)?',
    options: [
      {
        id: 'opt-a',
        text: '`SELECT * FROM candidates WHERE phone = NULL;`',
        isCorrect: false,
        explanation: 'Incorrect: `phone = NULL` evaluates to UNKNOWN for all rows, including Bob, returning an empty result set.',
      },
      {
        id: 'opt-b',
        text: '`SELECT * FROM candidates WHERE phone = "";`',
        isCorrect: false,
        explanation: 'Incorrect: This returns Carol, who has an empty string `""`, not Bob whose phone is NULL.',
      },
      {
        id: 'opt-c',
        text: '`SELECT * FROM candidates WHERE phone IS NULL;`',
        isCorrect: true,
        explanation:
          'Correct! The `IS NULL` predicate tests specifically for missing values (NULL). Bob has `phone = NULL`, so he is returned. Carol has `phone = ""` (empty string, not NULL), so she is not returned.',
      },
      {
        id: 'opt-d',
        text: '`SELECT * FROM candidates WHERE phone != "555-0100";`',
        isCorrect: false,
        explanation: 'Incorrect: For Bob, `NULL != "555-0100"` evaluates to UNKNOWN, so Bob is omitted! It only returns Carol.',
      },
    ],
    hint: 'Remember that testing for missing values requires the special IS NULL predicate, and empty string "" is NOT the same as NULL.',
    evidenceNote: 'Verifies understanding of SQL three-valued logic and the distinction between NULL and empty strings.',
    version: '1.0.0',
    answerKeyRevision: 'cm045l02-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm045-l02',
    title: 'Independent Practice: Preventing Orphaned Records and Enforcing Referential Integrity',
    scenario:
      'You are building a hospital clinic database with two tables: `doctors` (parent) and `appointments` (child). If a doctor leaves the clinic and their record is deleted, all historical appointments must NOT be deleted (for medical audit reasons), but the doctor assignment on those appointments must be cleared to NULL.',
    prompt:
      'Which SQL table definition for `appointments` correctly enforces this referential integrity policy?',
    options: [
      {
        id: 'p-opt-a',
        text: '```sql\nCREATE TABLE appointments (\n    appointment_id INTEGER PRIMARY KEY,\n    patient_id INTEGER NOT NULL,\n    doctor_id INTEGER,\n    appointment_time TEXT NOT NULL,\n    FOREIGN KEY (doctor_id) REFERENCES doctors(doctor_id)\n        ON DELETE SET NULL\n);\n```',
        isCorrect: true,
        explanation:
          'Correct! `doctor_id` is nullable (does NOT specify NOT NULL), and the foreign key specifies `ON DELETE SET NULL`. When a doctor is deleted, historical appointments are preserved and their `doctor_id` is safely updated to `NULL`.',
      },
      {
        id: 'p-opt-b',
        text: '```sql\nCREATE TABLE appointments (\n    appointment_id INTEGER PRIMARY KEY,\n    patient_id INTEGER NOT NULL,\n    doctor_id INTEGER NOT NULL,\n    FOREIGN KEY (doctor_id) REFERENCES doctors(doctor_id)\n        ON DELETE CASCADE\n);\n```',
        isCorrect: false,
        explanation: 'Incorrect: `ON DELETE CASCADE` would destroy medical appointment history by deleting all appointments whenever a doctor is deleted!',
      },
      {
        id: 'p-opt-c',
        text: '```sql\nCREATE TABLE appointments (\n    appointment_id INTEGER PRIMARY KEY,\n    patient_id INTEGER NOT NULL,\n    doctor_id INTEGER NOT NULL,\n    FOREIGN KEY (doctor_id) REFERENCES doctors(doctor_id)\n        ON DELETE SET NULL\n);\n```',
        isCorrect: false,
        explanation: 'Incorrect: `doctor_id` is defined as `NOT NULL`. Attempting to execute `ON DELETE SET NULL` causes a NOT NULL constraint violation error!',
      },
      {
        id: 'p-opt-d',
        text: '```sql\nCREATE TABLE appointments (\n    appointment_id INTEGER PRIMARY KEY,\n    patient_id INTEGER NOT NULL,\n    doctor_id INTEGER\n);\n```',
        isCorrect: false,
        explanation: 'Incorrect: Omits the FOREIGN KEY constraint entirely, allowing invalid doctor IDs and leaving orphaned records.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Configures ON DELETE SET NULL on the foreign key relationship.',
        'Ensures the referencing column is nullable (omits NOT NULL constraint to allow SET NULL).',
        'Preserves historical records while updating relationship references cleanly.',
      ],
      evidenceMethod: 'Constraint specification and deletion action compatibility evaluation',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies correct configuration of foreign key deletion policies and column nullability.',
  },

  recap: {
    summaryPoints: [
      'NULL is an indicator of missing or unknown data, not numeric 0 or an empty string.',
      'Comparisons involving NULL evaluate to UNKNOWN under three-valued logic; use IS NULL and IS NOT NULL.',
      'Referential integrity ensures child foreign keys always refer to valid parent records.',
      'Foreign key action policies (RESTRICT, CASCADE, SET NULL) prevent orphaned records during updates and deletes.',
    ],
    deliberatePracticePrompt:
      'Write a small SQL script with parent and child tables. Insert records, then delete a parent row under ON DELETE RESTRICT and observe the exact error. Change it to ON DELETE CASCADE and observe the child row deletion.',
    nextSuggestedOutcome: {
      id: 'CM-045-L03',
      title: 'Find duplicate keys and inconsistent relationships',
      status: 'Planned Outcome',
    },
  },
}
