import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM048_L01: LessonDefinition = {
  metadata: {
    id: 'CM-048-L01',
    moduleId: 'CM-048',
    moduleTitle: 'DB design and transactions',
    competencyId: 'CS-10',
    competencyTitle: 'Normalize a simple relational schema',
    title: 'Relational Schema Design: Normalization to 1NF, 2NF, and 3NF',
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-045-L01',
        title: 'Relational Foundations: Rows, Columns, Keys, and Table Grain',
        status: 'satisfied',
        detail: 'Candidate keys, composite primary keys, and table grain.',
      },
      {
        id: 'CM-045-L02',
        title: 'Relational Integrity: NULL Values and Referential Constraints',
        status: 'satisfied',
        detail: 'Foreign key referential constraints.',
      },
    ],
    learningObjectives: [
      'Define database normalization and identify the three relational anomalies: insertion, update, and deletion anomalies.',
      'Apply First Normal Form (1NF): eliminate repeating groups and ensure all column values are atomic.',
      'Apply Second Normal Form (2NF): eliminate partial functional dependencies on composite primary keys.',
      'Apply Third Normal Form (3NF): eliminate transitive functional dependencies between non-key columns.',
      'Refactor an un-normalized flat spreadsheet table into a normalized set of 3NF relational tables linked by foreign keys.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm048l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-048-L01',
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
        title: 'Codd, E.F. (1972). Further Normalization of the Data Base Relational Model',
        url: 'https://dl.acm.org/doi/10.1145/586078.586081',
        note: 'Foundational paper formally defining First, Second, and Third Normal Forms (1NF, 2NF, 3NF).',
      },
      {
        title: 'Silberschatz, Korth, Sudarshan. Database System Concepts (Chapter 7: Relational Database Design)',
        url: 'https://www.db-book.com/',
        note: 'Authoritative chapter on functional dependencies, Boyce-Codd Normal Form, and lossless decomposition.',
      },
    ],
  },

  epigraph: {
    quote: 'Each attribute must represent a fact about the key, the whole key, and nothing but the key, so help me Codd.',
    citation: 'Bill Kent, A Simple Guide to Five Normal Forms in Relational Database Theory',
  },

  why: {
    context:
      'Beginners frequently start designing databases by creating a single massive table resembling an Excel spreadsheet. While a flat table seems easy to understand initially, storing multiple entities together causes severe data corruption as the system scales.',
    importance:
      'Database normalization is the formal engineering process of organizing tables to eliminate data redundancy and prevent modification anomalies (e.g. updating a customer\'s address in one place but leaving it outdated in 50 past order records).',
    successCriteria: [
      'Identify insertion, update, and deletion anomalies in a denormalized table.',
      'Normalize a table to 1NF by enforcing atomic columns.',
      'Normalize to 2NF by removing partial key dependencies.',
      'Normalize to 3NF by removing transitive non-key dependencies.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Primary keys and foreign keys from CM-045-L01.',
      'Composite keys: keys composed of more than one column.',
    ],
    reassurance:
      'Normalization has fancy academic terms like "functional dependency", but it is really just common sense: every column in a table should describe the thing identified by the primary key, and nothing else.',
  },

  sections: [
    {
      id: 'sec-the-three-anomalies',
      title: '1. The Problem: Data Modification Anomalies',
      lead: 'Poor schema design causes three catastrophic anomalies: insertion, update, and deletion anomalies.',
      paragraphs: [
        'Consider a flat table: `student_courses(student_id, student_name, student_address, course_id, course_title, instructor_name, instructor_office)`.',
        'This un-normalized table suffers from three severe anomalies:',
        '1. **Update Anomaly**: If `student_address` changes, we must search and update every single course row where that student appears. If one row is missed, the database becomes contradictory.',
        '2. **Insertion Anomaly**: We cannot add a new course to the catalog unless at least one student is enrolled in it (because `student_id` is part of the primary key and cannot be NULL)!',
        '3. **Deletion Anomaly**: If the only student enrolled in "CS101" drops out and we delete their row, we accidentally delete the entire course, instructor name, and office information from the database!',
      ],
      keyTerms: [
        {
          term: 'Normalization',
          definition: 'The systematic process of decomposing tables with anomalies into smaller, well-structured tables to eliminate redundancy.',
        },
        {
          term: 'Functional Dependency ($X \\rightarrow Y$)',
          definition: 'A relationship where the value of column X uniquely determines the value of column Y.',
        },
      ],
    },
    {
      id: 'sec-the-three-normal-forms',
      title: '2. The Three Progressive Normal Forms (1NF, 2NF, 3NF)',
      lead: 'Each normal form builds on the previous one to eliminate a specific type of dependency redundancy.',
      paragraphs: [
        'We normalize tables through three progressive stages:',
        '**First Normal Form (1NF) — "Atomic Values & No Repeating Groups"**:',
        '- Every cell must hold a single, indivisible value (no comma-separated lists like `phone_numbers = "555-01, 555-02"`).',
        '- There must be no repeating columns (e.g. `skill_1`, `skill_2`, `skill_3`).',
        '- Each row must be uniquely identifiable with a primary key.',
        '**Second Normal Form (2NF) — "The Whole Key"**:',
        '- The table must be in 1NF.',
        '- **No Partial Dependencies**: Every non-key column must depend on the *entire* primary key, not just a part of it. This applies to tables with composite primary keys $(A, B)$. If column $C$ depends only on $A$, it must be moved to its own table.',
        '**Third Normal Form (3NF) — "Nothing But the Key"**:',
        '- The table must be in 2NF.',
        '- **No Transitive Dependencies**: Non-key columns must depend *only* on candidate keys, not on other non-key columns. If column $A$ is the PK, and $A \\rightarrow B$ and $B \\rightarrow C$, then $C$ is transitively dependent on $A$ through $B$. $B$ and $C$ must be split into a separate relation.',
      ],
      callout: {
        type: 'analogy',
        title: 'The Courtroom Oath of Database Design',
        content:
          '"Every attribute must provide a fact about the key (1NF), the whole key (2NF), and nothing but the key (3NF)."',
        limitation:
          'While memorable, this mnemonic summarizes Boyce-Codd and Third Normal Form for single candidate keys, but does not address multi-valued dependencies (4NF) or analytical read optimizations.',
      },
    },
    {
      id: 'sec-normalization-walkthrough',
      title: '3. Normalization Walkthrough: From Flat Table to 3NF',
      lead: 'Decomposing a denormalized student enrollment table step by step.',
      paragraphs: [
        'Let us normalize a legacy table: `enrollments(student_id, course_id, student_name, course_title, dept_id, dept_name, grade)`.',
        'Here, the primary key is composite: `(student_id, course_id)`.',
        '1. **Check 1NF**: All cells contain atomic values. 1NF is satisfied.',
        '2. **Address 2NF Violations (Partial Dependencies)**:',
        '- `student_name` depends *only* on `student_id` (not `course_id`).',
        '- `course_title`, `dept_id`, `dept_name` depend *only* on `course_id` (not `student_id`).',
        '- We split these into `students(student_id, student_name)` and `courses(course_id, course_title, dept_id, dept_name)`. The remaining table is `enrollments(student_id, course_id, grade)` where `grade` genuinely depends on the whole key `(student_id, course_id)`. 2NF is achieved!',
        '3. **Address 3NF Violations (Transitive Dependencies)**:',
        '- In `courses`, `course_id` determines `dept_id`, and `dept_id` determines `dept_name` ($course\\_id \\rightarrow dept\\_id \\rightarrow dept\\_name$).',
        '- `dept_name` depends on non-key column `dept_id`. We extract `departments(dept_id, dept_name)`.',
        '- The final 3NF schema consists of 4 clean tables: `students`, `departments`, `courses`, and `enrollments`!',
      ],
      codeBlocks: [
        {
          language: 'sql',
          code: `-- Final clean 3NF relational schema:
CREATE TABLE departments (
    dept_id INTEGER PRIMARY KEY,
    dept_name TEXT NOT NULL
);

CREATE TABLE courses (
    course_id INTEGER PRIMARY KEY,
    course_title TEXT NOT NULL,
    dept_id INTEGER NOT NULL,
    FOREIGN KEY (dept_id) REFERENCES departments(dept_id)
);

CREATE TABLE students (
    student_id INTEGER PRIMARY KEY,
    student_name TEXT NOT NULL
);

CREATE TABLE enrollments (
    student_id INTEGER NOT NULL,
    course_id INTEGER NOT NULL,
    grade TEXT NOT NULL,
    PRIMARY KEY (student_id, course_id),
    FOREIGN KEY (student_id) REFERENCES students(student_id),
    FOREIGN KEY (course_id) REFERENCES courses(course_id)
);`,
          caption: 'Clean, normalized 3NF relational schema with foreign key relationships.',
        },
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm048-l01-diagnose-nf',
    title: 'Diagnosing Normal Form Violations in an Order Table',
    context: 'Refactoring an e-commerce order line item table.',
    scenario: 'Table: order_items(order_id, item_id, customer_id, customer_email, product_id, product_name, unit_price, quantity). Primary key is (order_id, item_id).',
    steps: [
      {
        stepNumber: 1,
        title: 'Check 1NF',
        action: 'Inspect columns for non-atomic values',
        explanation: 'All values are atomic scalars. 1NF is satisfied.',
        codeOrStructure: '1NF: Satisfied',
        expectedOutcome: 'Proceed to 2NF check',
      },
      {
        stepNumber: 2,
        title: 'Check 2NF for Partial Dependencies',
        action: 'Test non-key attributes against partial keys',
        explanation: 'customer_id and customer_email depend only on order_id, not on item_id! This is a partial key dependency, violating 2NF.',
        codeOrStructure: 'order_id -> customer_id, customer_email (Partial dependency)',
        expectedOutcome: '2NF violated',
      },
      {
        stepNumber: 3,
        title: 'Decompose into 2NF and 3NF tables',
        action: 'Separate orders, customers, and order_items',
        explanation: 'In the extracted orders table, customer_email depends on customer_id (transitive). Split into customers, orders, products, and order_items.',
        codeOrStructure: 'customers(customer_id, customer_email)\norders(order_id, customer_id)\nproducts(product_id, product_name, unit_price)\norder_items(order_id, item_id, product_id, quantity)',
        expectedOutcome: '3NF achieved with zero anomalies',
      },
    ],
    takeaway: 'Decompose partial dependencies for 2NF and transitive dependencies for 3NF.',
  },

  misconceptions: [
    {
      id: 'misc-cm048-l01-single-column-pk-2nf',
      misconception: 'A table with a single-column primary key can violate 2NF.',
      reality: '2NF only addresses partial dependencies on composite keys. If a table has a single-column primary key (e.g. id), it is automatically in 2NF once it satisfies 1NF!',
      whyItMatters: 'Do not waste time looking for 2NF partial key violations when the primary key has only one column; look directly for 3NF transitive dependencies instead.',
    },
    {
      id: 'misc-cm048-l01-normalize-everything',
      misconception: 'Higher normal forms are always better for every situation in computing.',
      reality: 'In high-scale analytical data warehouses (OLAP), intentional denormalization (such as Star Schemas) is frequently used to eliminate expensive multi-table joins for fast read queries.',
      whyItMatters: 'Understand that 3NF is optimal for transactional data integrity (OLTP), while denormalization is a deliberate read-performance trade-off for analytics.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm048-l01',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Identifying 2NF vs 3NF Violations',
    prompt:
      'Consider the following table `employee_projects` with composite primary key `(employee_id, project_id)`:\n\n```sql\nCREATE TABLE employee_projects (\n    employee_id INTEGER,\n    project_id INTEGER,\n    employee_name TEXT,\n    department_code TEXT,\n    department_building TEXT,\n    hours_worked REAL,\n    PRIMARY KEY (employee_id, project_id)\n);\n```\n\nWhich of the following correctly identifies a **2NF violation** and a **3NF violation** in this table?',
    options: [
      {
        id: 'opt-a',
        text: '`hours_worked` is a 2NF violation, and `project_id` is a 3NF violation.',
        isCorrect: false,
        explanation: 'Incorrect: hours_worked depends on both employee and project (the whole key) and is completely valid in 2NF.',
      },
      {
        id: 'opt-b',
        text: '`employee_name` is a 2NF violation (depends only on part of the composite key: `employee_id`), and `department_building` is a 3NF violation (depends transitively on non-key `department_code`).',
        isCorrect: true,
        explanation:
          'Correct! `employee_name` depends only on `employee_id` (a partial key), which violates 2NF. Furthermore, `department_building` depends on `department_code` (a non-key column), which is a transitive dependency that violates 3NF.',
      },
      {
        id: 'opt-c',
        text: 'The table violates 1NF because it has two primary keys.',
        isCorrect: false,
        explanation: 'Incorrect: A composite primary key is one key consisting of two columns, which is completely valid in 1NF.',
      },
      {
        id: 'opt-d',
        text: 'The table is already in 3NF because all columns are atomic.',
        isCorrect: false,
        explanation: 'Incorrect: Atomic columns only satisfy 1NF, not 2NF or 3NF.',
      },
    ],
    hint: 'Look for columns that depend on only ONE half of the composite primary key (2NF), and columns that depend on another non-key column (3NF).',
    evidenceNote: 'Verifies ability to distinguish partial key dependencies (2NF) from transitive dependencies (3NF).',
    version: '1.0.0',
    answerKeyRevision: 'cm048l01-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm048-l01',
    title: 'Independent Practice: Refactoring a Denormalized Patient Billing Table to 3NF',
    scenario:
      'A dental clinic stores billing data in an un-normalized table: `billings(invoice_id, patient_id, patient_name, patient_phone, clinic_id, clinic_address, service_name, fee)`. Here, `invoice_id` is the primary key. Notice that `patient_name` depends on `patient_id`, and `clinic_address` depends on `clinic_id`.',
    prompt:
      'Which set of tables represents the correct, lossless 3NF decomposition of this schema?',
    options: [
      {
        id: 'p-opt-a',
        text: '```sql\n-- 1. patients(patient_id [PK], patient_name, patient_phone)\n-- 2. clinics(clinic_id [PK], clinic_address)\n-- 3. invoices(invoice_id [PK], patient_id [FK], clinic_id [FK], service_name, fee)\n```',
        isCorrect: true,
        explanation:
          'Correct! Decomposes transitive dependencies on patient_id and clinic_id into separate dedicated entities (patients and clinics), leaving invoices with foreign keys and the transaction-specific service and fee attributes.',
      },
      {
        id: 'p-opt-b',
        text: '```sql\n-- 1. patients(patient_id, patient_name, patient_phone, clinic_id)\n-- 2. billings(invoice_id, patient_id, clinic_address, service_name, fee)\n```',
        isCorrect: false,
        explanation: 'Incorrect: Leaves clinic_address in billings, failing to eliminate the transitive dependency on clinic_id.',
      },
      {
        id: 'p-opt-c',
        text: '```sql\n-- 1. billings(invoice_id, patient_name, clinic_address, service_name, fee)\n```',
        isCorrect: false,
        explanation: 'Incorrect: Discards patient_id and clinic_id, creating ambiguity and preventing reliable foreign key linking.',
      },
      {
        id: 'p-opt-d',
        text: '```sql\n-- 1. services(service_name [PK], fee)\n-- 2. billings(invoice_id [PK], patient_name, clinic_address, service_name)\n```',
        isCorrect: false,
        explanation: 'Incorrect: Leaves patient and clinic attributes denormalized inside billings.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Isolates patient entity into a dedicated patients relation with patient_id primary key.',
        'Isolates clinic entity into a dedicated clinics relation with clinic_id primary key.',
        'Preserves relationship links in invoices via foreign keys without losing transactional attributes.',
      ],
      evidenceMethod: 'Relational schema decomposition and functional dependency elimination evaluation',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies mastery of 3NF decomposition to eliminate transitive non-key dependencies.',
  },

  recap: {
    summaryPoints: [
      'Normalization eliminates insertion, update, and deletion anomalies by separating distinct entities.',
      '1NF requires atomic column values and a primary key.',
      '2NF eliminates partial functional dependencies on composite primary keys.',
      '3NF eliminates transitive functional dependencies between non-key columns.',
      '"Every attribute must provide a fact about the key, the whole key, and nothing but the key."',
    ],
    deliberatePracticePrompt:
      'Look at an online receipt (e.g. from an online food delivery or shopping app). Identify 3 distinct entities represented on that receipt and sketch a 3NF schema for them.',
    nextSuggestedOutcome: {
      id: 'CM-048-L02',
      title: 'Explain index trade-offs with a query example',
      status: 'Planned Outcome',
    },
  },
}
