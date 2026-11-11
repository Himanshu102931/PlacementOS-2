import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM045_L01: LessonDefinition = {
  metadata: {
    id: 'CM-045-L01',
    moduleId: 'CM-045',
    moduleTitle: 'Relational structure',
    competencyId: 'CS-07',
    competencyTitle: 'Identify rows, columns, keys and table grain',
    title: 'Relational Foundations: Rows, Columns, Keys, and Table Grain',
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-001-L01',
        title: 'Locate and organize a project folder on a computer',
        status: 'satisfied',
        detail: 'Basic understanding of structured digital records.',
      },
      {
        id: 'CM-046-L01',
        title: 'Writing SELECT and WHERE Queries on Prepared Data',
        status: 'satisfied',
        detail: 'Familiarity with reading table data in SQL.',
      },
    ],
    learningObjectives: [
      'Define a relational table in terms of entity representation, attributes (columns), and records (rows).',
      'Identify and define candidate keys, primary keys (surrogate vs. natural), and foreign keys.',
      'Define table grain as the exact real-world concept represented by a single row in a table.',
      'Diagnose table grain mismatches that cause data redundancy or accidental duplicate counting.',
      'Evaluate schema definitions for primary key uniqueness and non-nullability constraints.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm045l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-045-L01',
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
        title: 'Codd, E.F. (1970). A Relational Model of Data for Large Shared Data Banks',
        url: 'https://dl.acm.org/doi/10.1145/362384.362685',
        note: 'Foundational paper introducing the relational model, relations, tuples, and primary keys.',
      },
      {
        title: 'Silberschatz, Korth, Sudarshan. Database System Concepts (7th Edition)',
        url: 'https://www.db-book.com/',
        note: 'Standard university textbook covering relational schema design, keys, and table grain.',
      },
    ],
  },

  epigraph: {
    quote: 'The grain of a table is the answer to the question: what does a single row represent?',
    citation: 'Ralph Kimball, The Data Warehouse Toolkit',
  },

  why: {
    context:
      'Every persistent software application relies on databases. Before writing SQL queries or building database schemas, developers must understand what a table represents, how each row is uniquely identified, and what each column describes.',
    importance:
      'Failing to identify the grain of a table leads to catastrophic data modeling mistakes, such as storing repeating customer details on every order row, corrupting calculations, or accidentally producing duplicate counts during joins.',
    successCriteria: [
      'State the grain of any given relational table in one concise sentence.',
      'Distinguish between natural keys, surrogate keys, and foreign keys.',
      'Identify why a primary key column must be strictly unique and non-null.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic spreadsheet concepts: tables have named columns across the top and data rows down the side.',
    ],
    reassurance:
      'We do not need advanced mathematics to master relational structures. We focus on concrete mental models: what an entity is, what a row represents, and how keys keep records distinct.',
  },

  sections: [
    {
      id: 'sec-table-anatomy',
      title: '1. Anatomy of a Relation: Tables, Rows, and Columns',
      lead: 'A relational table is an unordered collection of rows conforming to a fixed column contract.',
      paragraphs: [
        'In relational database theory (introduced by Edgar F. Codd in 1970), a **table** is formally called a **relation**. A table models a single real-world entity or relationship (such as `students`, `courses`, or `enrollments`).',
        'A **column** (or attribute) represents a specific named property of the entity, such as `first_name`, `email`, or `enrolled_date`. Every column has a defined data type (e.g. `INTEGER`, `TEXT`, `BOOLEAN`).',
        'A **row** (or record / tuple) represents a single concrete instance of that entity. Crucially, a relational table is a set or multiset of rows: the physical order in which rows are stored on disk is arbitrary and has no relational meaning.',
      ],
      keyTerms: [
        {
          term: 'Table (Relation)',
          definition: 'A named 2D collection of records structured into typed columns representing an entity or relationship.',
        },
        {
          term: 'Row (Record / Tuple)',
          definition: 'A single structured horizontal entry in a table representing one distinct instance of the table grain.',
        },
        {
          term: 'Column (Attribute)',
          definition: 'A vertical field in a table with a fixed name and data type describing a property of the entity.',
        },
      ],
    },
    {
      id: 'sec-primary-foreign-keys',
      title: '2. Keys: Candidate, Primary, and Foreign',
      lead: 'Keys are the mathematical guarantees that keep records uniquely addressable and cross-referenced.',
      paragraphs: [
        'In a relational table, there can be no ambiguity about which record is being updated, read, or deleted. This requires **keys**:',
        '1. **Candidate Key**: A minimal set of one or more columns whose values uniquely identify every row in the table.',
        '2. **Primary Key (PK)**: The candidate key explicitly chosen by the database designer as the authoritative row identifier. A primary key must obey two fundamental invariants: **Uniqueness** (no two rows share the same PK value) and **Non-nullability** (no row can have `NULL` in its PK).',
        '3. **Natural vs. Surrogate Keys**: A **natural key** is an attribute that already exists in the real world (such as a government national ID or ISBN). A **surrogate key** is a synthetic, database-generated sequential integer or UUID (such as an auto-incrementing `id`). Surrogate keys insulate database relationships from changes in business rules.',
        '4. **Foreign Key (FK)**: A column (or set of columns) in one table whose values refer to the primary key of another table, establishing a verifiable relationship between them.',
      ],
      codeBlocks: [
        {
          language: 'sql',
          code: `-- Defining primary and foreign keys in SQL:
CREATE TABLE students (
    student_id INTEGER PRIMARY KEY,      -- Surrogate Primary Key
    email TEXT UNIQUE NOT NULL,          -- Candidate Key (Unique & Non-null)
    full_name TEXT NOT NULL
);

CREATE TABLE course_enrollments (
    enrollment_id INTEGER PRIMARY KEY,   -- Primary Key
    student_id INTEGER NOT NULL,         -- Foreign Key referencing students
    course_code TEXT NOT NULL,
    enrolled_at TEXT NOT NULL,
    FOREIGN KEY (student_id) REFERENCES students(student_id)
);`,
          caption: 'Defining relational tables with primary keys, candidate keys, and foreign keys.',
        },
      ],
    },
    {
      id: 'sec-table-grain',
      title: '3. Table Grain: The Golden Rule of Data Modeling',
      lead: 'The grain of a table specifies exactly what one row represents in the business domain.',
      paragraphs: [
        'Before creating a single column, an engineer must answer: **"What is the grain of this table?"**',
        'Examples of table grain:',
        '- In `students`, the grain is: *one row represents exactly one registered student*.',
        '- In `courses`, the grain is: *one row represents exactly one course offering*.',
        '- In `course_enrollments`, the grain is: *one row represents one student enrolled in one course*.',
        'When engineers confuse table grain, they create tables with mixed levels of detail. For example, if you place `course_name` directly inside `students`, a student taking three courses requires three student rows, duplicating the student\'s name and address three times. Storing multiple entity grains in a single table is the root cause of data anomalies.',
      ],
      callout: {
        type: 'warning',
        title: 'Rule of Thumb for Table Grain',
        content:
          'If a row describes multiple entities at once (e.g. a student AND a course), you are mixing grains. Create a separate junction table (e.g. enrollments) where each row represents one distinct relationship between the entities.',
      },
    },
  ],

  workedExample: {
    id: 'ex-cm045-l01-grain-audit',
    title: 'Auditing and Correcting Table Grain Mismatch',
    context: 'A campus internship tracking database is experiencing duplicated student contact updates.',
    scenario: 'Review a legacy table `student_internship_applications` and separate mixed grains into clean relations.',
    steps: [
      {
        stepNumber: 1,
        title: 'Identify the current mixed grain',
        action: 'Inspect sample rows',
        explanation: 'The legacy table has columns: student_id, student_email, resume_url, company_name, applied_date, status. A student who applies to 5 companies appears 5 times, duplicating their email and resume_url.',
        codeOrStructure: 'student_internship_applications(student_id, student_email, resume_url, company_name, applied_date, status)',
        expectedOutcome: 'Identified mixed grain: student profile + job application event',
      },
      {
        stepNumber: 2,
        title: 'Separate into distinct entity grains',
        action: 'Define two tables with distinct grains',
        explanation: 'Table 1: students (grain: one student). Table 2: applications (grain: one student applying to one company).',
        codeOrStructure: 'students(student_id [PK], student_email, resume_url)\napplications(application_id [PK], student_id [FK], company_name, applied_date, status)',
        expectedOutcome: 'Zero duplication of student email or resume; each table has a single clear grain',
      },
      {
        stepNumber: 3,
        title: 'Verify relationship integrity',
        action: 'Add foreign key constraint',
        explanation: 'The applications table references students(student_id). Every application belongs to an existing student.',
        codeOrStructure: 'FOREIGN KEY (student_id) REFERENCES students(student_id)',
        expectedOutcome: 'Referential integrity guaranteed',
      },
    ],
    takeaway: 'Separating entities by their grain eliminates data redundancy and update anomalies.',
  },

  misconceptions: [
    {
      id: 'misc-cm045-l01-pk-order',
      misconception: 'The rows in a relational database are naturally sorted by primary key when queried without an ORDER BY clause.',
      reality: 'Relational tables are unordered sets. Without an explicit ORDER BY clause, the database engine may return rows in any physical order depending on disk layout, indexing, or query optimization.',
      whyItMatters: 'Writing code that assumes predictable row ordering without ORDER BY leads to non-deterministic tests and intermittent production bugs.',
    },
    {
      id: 'misc-cm045-l01-null-pk',
      misconception: 'A primary key can contain a NULL value if it is the only row with that value.',
      reality: 'Primary keys are strictly NOT NULL. Under relational rules, NULL represents an unknown value, and an unknown value cannot serve as a reliable unique identifier.',
      whyItMatters: 'Attempting to insert NULL into a PRIMARY KEY column causes an immediate constraint violation error.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm045-l01',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Identifying Primary Keys and Table Grain',
    prompt:
      'Consider an e-commerce platform table named `order_items` with the following schema:\n\n```sql\nCREATE TABLE order_items (\n    order_id INTEGER,\n    line_item_id INTEGER,\n    product_id INTEGER,\n    quantity INTEGER,\n    unit_price DECIMAL(10, 2),\n    PRIMARY KEY (order_id, line_item_id)\n);\n```\n\nWhat is the exact grain of this table, and what kind of primary key does it use?',
    options: [
      {
        id: 'opt-a',
        text: 'The grain is "one row represents one product in the catalog", using a single surrogate key.',
        isCorrect: false,
        explanation: 'Incorrect: The table records purchased items inside orders, not the general product catalog.',
      },
      {
        id: 'opt-b',
        text: 'The grain is "one row represents one customer order", using a natural primary key.',
        isCorrect: false,
        explanation: 'Incorrect: A customer order can have multiple items; order_id alone is not unique in order_items.',
      },
      {
        id: 'opt-c',
        text: 'The grain is "one row represents one distinct line item within a specific order", using a composite primary key consisting of (order_id, line_item_id).',
        isCorrect: true,
        explanation:
          'Correct! The primary key is composite (spans two columns: order_id and line_item_id), ensuring each line item inside an order is uniquely identified. The grain is strictly one line item in an order.',
      },
      {
        id: 'opt-d',
        text: 'The grain is "one row represents a daily sales summary", using an auto-incrementing surrogate key.',
        isCorrect: false,
        explanation: 'Incorrect: The table records individual transactional line items, not aggregated daily summaries.',
      },
    ],
    hint: 'Look at the PRIMARY KEY declaration: how many columns does it span, and what real-world transaction does a single row describe?',
    evidenceNote: 'Verifies comprehension of composite primary keys and table grain identification.',
    version: '1.0.0',
    answerKeyRevision: 'cm045l01-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm045-l01',
    title: 'Independent Practice: Relational Schema Design and Key Selection',
    scenario:
      'You are designing a database for a university placement office. You must design a table to record when a company interviews a student on campus. A student can interview with multiple companies, and a company can interview multiple students over multiple rounds (e.g. Round 1, Round 2).',
    prompt:
      'Which schema definition correctly specifies the table grain, assigns a valid primary key, and establishes appropriate foreign keys to students and companies?',
    options: [
      {
        id: 'p-opt-a',
        text: '```sql\nCREATE TABLE interviews (\n    interview_id INTEGER PRIMARY KEY,\n    student_id INTEGER NOT NULL,\n    company_id INTEGER NOT NULL,\n    round_number INTEGER NOT NULL,\n    interview_date TEXT NOT NULL,\n    outcome TEXT NOT NULL,\n    FOREIGN KEY (student_id) REFERENCES students(student_id),\n    FOREIGN KEY (company_id) REFERENCES companies(company_id)\n);\n```',
        isCorrect: true,
        explanation:
          'Correct! The grain is "one row represents one specific interview round between a student and a company". It uses a surrogate primary key (interview_id) and enforces non-null foreign keys linking to students and companies.',
      },
      {
        id: 'p-opt-b',
        text: '```sql\nCREATE TABLE interviews (\n    student_id INTEGER PRIMARY KEY,\n    company_id INTEGER PRIMARY KEY,\n    round_number INTEGER,\n    outcome TEXT\n);\n```',
        isCorrect: false,
        explanation: 'Incorrect: In SQL, you cannot declare two separate PRIMARY KEY clauses; a composite key must be declared as PRIMARY KEY (student_id, company_id). Furthermore, making (student_id, company_id) the primary key prevents recording multiple rounds for the same student-company pair!',
      },
      {
        id: 'p-opt-c',
        text: '```sql\nCREATE TABLE interviews (\n    interview_date TEXT PRIMARY KEY,\n    student_name TEXT,\n    company_name TEXT\n);\n```',
        isCorrect: false,
        explanation: 'Incorrect: interview_date cannot be unique (multiple interviews occur on the same day). It also uses free-text names instead of foreign keys.',
      },
      {
        id: 'p-opt-d',
        text: '```sql\nCREATE TABLE interviews (\n    interview_id INTEGER,\n    student_id INTEGER,\n    company_id INTEGER\n);\n```',
        isCorrect: false,
        explanation: 'Incorrect: Omits PRIMARY KEY and foreign key constraints entirely, allowing duplicate rows and orphaned references.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Defines an explicit unique primary key (surrogate or valid composite).',
        'Accurately matches table grain (individual interview round).',
        'Establishes foreign keys with NOT NULL integrity constraints.',
      ],
      evidenceMethod: 'Schema constraint evaluation and grain consistency analysis',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies correct schema definition, primary key selection, and relational foreign key linking.',
  },

  recap: {
    summaryPoints: [
      'A table (relation) is an unordered collection of rows conforming to typed columns.',
      'A primary key uniquely identifies each row and must never be NULL.',
      'Foreign keys enforce relationships between child and parent tables.',
      'Table grain answers "what does a single row represent?" and prevents mixing distinct levels of detail.',
    ],
    deliberatePracticePrompt:
      'Write down three tables from a music streaming service (e.g. artists, albums, songs). State the grain of each table and list its primary key and foreign keys.',
    nextSuggestedOutcome: {
      id: 'CM-045-L02',
      title: 'Explain NULL and referential integrity',
      status: 'Planned Outcome',
    },
  },
}
