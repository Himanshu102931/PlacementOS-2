import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM047_L01: LessonDefinition = {
  metadata: {
    id: 'CM-047-L01',
    moduleId: 'CM-047',
    moduleTitle: 'Joins and aggregation',
    competencyId: 'CS-09',
    competencyTitle: 'Build joins and predict row multiplication',
    title: 'Relational Joins: Inner Joins, Outer Joins, and Predicting Row Multiplication',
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
      {
        id: 'CM-046-L01',
        title: 'Writing SELECT and WHERE Queries on Prepared Data',
        status: 'satisfied',
        detail: 'Basic SELECT projection and WHERE clauses.',
      },
    ],
    learningObjectives: [
      'Construct INNER JOIN queries combining records across related tables using foreign key equality.',
      'Contrast INNER JOIN, LEFT OUTER JOIN, and FULL OUTER JOIN in terms of unmatched row retention.',
      'Predict output row counts and explain row multiplication in one-to-many and many-to-many relationships.',
      'Identify accidental Cartesian products (cross joins) caused by missing or incomplete ON conditions.',
      'Evaluate join conditions on composite keys and handle ambiguous column names using table aliases.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm047l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-047-L01',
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
        title: 'ISO/IEC 9075: Information Technology — Database Languages — SQL',
        url: 'https://www.iso.org/standard/63555.html',
        note: 'Specification for SQL join operations: CROSS JOIN, INNER JOIN, and OUTER JOIN semantics.',
      },
      {
        title: 'Silberschatz, Korth, Sudarshan. Database System Concepts (Chapter 3: SQL Joins)',
        url: 'https://www.db-book.com/',
        note: 'Authoritative relational algebra mapping of Cartesian products, theta joins, and outer joins.',
      },
    ],
  },

  epigraph: {
    quote: 'A join does not simply merge two tables; it produces a new mathematical relation whose grain depends on both inputs.',
    citation: 'Relational Algebra Principles',
  },

  why: {
    context:
      'In a properly normalized database, data is divided across multiple tables to eliminate redundancy (e.g. customers in one table, orders in another). When generating reports or loading application views, we must bring these related rows back together using SQL JOINs.',
    importance:
      'Understanding how row multiplication works during joins is essential. If a customer has 5 orders, joining customers to orders produces 5 rows, not 1! Beginners who do not realize this often accidentally multiply sums, counts, and financial totals.',
    successCriteria: [
      'Write an `INNER JOIN` query connecting parent and child tables with `ON`.',
      'Choose between `INNER JOIN` and `LEFT JOIN` depending on whether unmatched parent rows must be preserved.',
      'Calculate the exact expected row count of a join given the cardinalities of the input tables.',
      'Prevent unintentional Cartesian products by verifying join predicates.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Primary key and foreign key concepts from CM-045-L01.',
      'Table grain: understanding that a table has a specific level of detail per row.',
    ],
    reassurance:
      'We visualize joins using Venn-like matching diagrams and concrete tables with just 3 or 4 rows so you can count every row by hand.',
  },

  sections: [
    {
      id: 'sec-inner-join-mechanics',
      title: '1. The Inner Join: Combining Matching Records',
      lead: 'An INNER JOIN returns only those rows that have matching values in both joined tables.',
      paragraphs: [
        'An **`INNER JOIN`** pairs each row in the left table with matching rows in the right table based on a predicate defined in the **`ON`** clause.',
        'If a row in Table A does not match any row in Table B, it is **discarded**. Likewise, if a row in Table B does not match any row in Table A, it is discarded.',
        'To prevent ambiguity when two tables share column names (e.g. both have an `id` or `name` column), assign **table aliases** (e.g. `FROM students s INNER JOIN enrollments e ON s.student_id = e.student_id`).',
      ],
      codeBlocks: [
        {
          language: 'sql',
          code: `-- Inner Join: Only students who have at least one enrollment are returned:
SELECT
    s.student_id,
    s.full_name,
    e.course_code,
    e.enrolled_at
FROM students s
INNER JOIN enrollments e ON s.student_id = e.student_id;`,
          caption: 'Basic INNER JOIN between students and enrollments with table aliases.',
        },
      ],
    },
    {
      id: 'sec-outer-joins',
      title: '2. Outer Joins: Preserving Unmatched Rows',
      lead: 'A LEFT OUTER JOIN preserves all rows from the left table, padding missing right-table columns with NULL.',
      paragraphs: [
        'What if you want a list of ALL students, including those who have not enrolled in any courses yet?',
        'An `INNER JOIN` would drop students with zero enrollments. To retain them, use a **`LEFT OUTER JOIN`** (or simply `LEFT JOIN`):',
        '- For students with enrollments, it pairs the student with their enrollment rows.',
        '- For students with **zero** enrollments, the student row is still returned, and all columns from `enrollments` are filled with **`NULL`**.',
        'Summary of Join Types:',
        '1. **`INNER JOIN`**: Returns rows only when the join condition matches in BOTH tables.',
        '2. **`LEFT JOIN`**: Returns ALL rows from the left table, plus matching rows from the right table (unmatched right columns become `NULL`).',
        '3. **`RIGHT JOIN`**: Returns ALL rows from the right table (supported in PostgreSQL/MySQL, rarely used since `LEFT JOIN` can express the same logic by swapping tables).',
        '4. **`FULL OUTER JOIN`**: Returns all rows from BOTH tables, padding with `NULL` on whichever side lacks a match.',
      ],
      codeBlocks: [
        {
          language: 'sql',
          code: `-- Left Join: All students are included; un-enrolled students have NULL course_code
SELECT
    s.student_id,
    s.full_name,
    e.course_code
FROM students s
LEFT JOIN enrollments e ON s.student_id = e.student_id;`,
          caption: 'LEFT JOIN preserving students who have zero course enrollments.',
        },
      ],
    },
    {
      id: 'sec-row-multiplication',
      title: '3. Row Multiplication and Cartesian Products',
      lead: 'In a one-to-many relationship, the output row count expands to match the "many" side.',
      paragraphs: [
        'A critical concept in relational theory is **row multiplication**:',
        '- If student Alice has **3** enrollments, joining `students` to `enrollments` produces **3 rows for Alice**.',
        '- The grain of the joined result is no longer "one student"; it is now "one student-course enrollment"!',
        '**The Cartesian Product (Cross Join) Trap**:',
        'If you forget the `ON` clause or write a condition that always evaluates to TRUE, the database engine pairs every single row of Table A with every single row of Table B. This is called a **Cartesian product** (or `CROSS JOIN`).',
        'If Table A has 1,000 rows and Table B has 1,000 rows, an accidental cross join produces $1{,}000 \\times 1{,}000 = 1{,}000{,}000$ rows, consuming massive memory and crashing query execution.',
      ],
      callout: {
        type: 'warning',
        title: 'Check Your ON Condition',
        content:
          'Always verify that your ON clause connects foreign keys to primary keys (e.g. ON child.parent_id = parent.id). Never write comma-separated tables in the FROM clause without an explicit WHERE join condition.',
      },
    },
  ],

  workedExample: {
    id: 'ex-cm047-l01-predict-rows',
    title: 'Predicting Join Row Counts Across One-to-Many Relationships',
    context: 'Calculating expected report size for an e-commerce customer order audit.',
    scenario: 'Table `customers` has 3 rows: Alice (id: 1), Bob (id: 2), and Carol (id: 3). Table `orders` has 4 rows: 2 for Alice (orders 101, 102), 1 for Bob (order 103), and 0 for Carol. Predict the row count for both an INNER JOIN and a LEFT JOIN.',
    steps: [
      {
        stepNumber: 1,
        title: 'Analyze matching row pairs',
        action: 'Map primary keys to foreign keys',
        explanation: 'Alice (id: 1) matches 2 orders (101, 102). Bob (id: 2) matches 1 order (103). Carol (id: 3) matches 0 orders.',
        codeOrStructure: 'customers(1, 2, 3) vs orders(cust_id: 1, 1, 2)',
        expectedOutcome: '3 total matched pairs identified',
      },
      {
        stepNumber: 2,
        title: 'Calculate INNER JOIN output count',
        action: 'Sum matching pairs; omit unmatched',
        explanation: 'Alice produces 2 rows. Bob produces 1 row. Carol has no orders, so she is omitted entirely.',
        codeOrStructure: '2 (Alice) + 1 (Bob) = 3 rows',
        expectedOutcome: 'INNER JOIN returns exactly 3 rows',
      },
      {
        stepNumber: 3,
        title: 'Calculate LEFT JOIN output count',
        action: 'Include unmatched parent rows padded with NULL',
        explanation: 'Alice produces 2 rows. Bob produces 1 row. Carol produces 1 row with order columns as NULL.',
        codeOrStructure: '2 (Alice) + 1 (Bob) + 1 (Carol) = 4 rows',
        expectedOutcome: 'LEFT JOIN returns exactly 4 rows',
      },
    ],
    takeaway: 'INNER JOIN drops parent rows with 0 children; LEFT JOIN retains them with NULL values.',
  },

  misconceptions: [
    {
      id: 'misc-cm047-l01-left-join-same-count',
      misconception: 'A LEFT JOIN always returns the exact same number of rows as the left table.',
      reality: 'A LEFT JOIN returns AT LEAST as many rows as the left table. If a row in the left table matches 3 rows in the right table, that row is duplicated 3 times in the output!',
      whyItMatters: 'Assuming LEFT JOIN preserves row counts leads to calculation errors when calculating sums across joined child tables.',
    },
    {
      id: 'misc-cm047-l01-where-after-left-join',
      misconception: 'Putting a filter on the right table in the WHERE clause preserves LEFT JOIN behavior.',
      reality: 'Writing WHERE right_table.status = "active" immediately filters out all rows where right_table columns are NULL, silently converting the LEFT JOIN into an INNER JOIN!',
      whyItMatters: 'To filter right-table rows while preserving unmatched left-table rows, place the condition directly inside the ON clause, or include OR right_table.col IS NULL.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm047-l01',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Predicting Join Row Counts and Output',
    prompt:
      'Consider the following two tables:\n\n`departments`:\n| dept_id | dept_name |\n|---|---|\n| 10 | Engineering |\n| 20 | Design |\n| 30 | Marketing |\n\n`employees`:\n| emp_id | name | dept_id |\n|---|---|---|\n| 1 | Alice | 10 |\n| 2 | Bob | 10 |\n| 3 | Carol | 10 |\n| 4 | David | 20 |\n\nNotice that Marketing (dept_id: 30) currently has NO employees. How many rows will be returned by an `INNER JOIN` versus a `LEFT JOIN` on `departments.dept_id = employees.dept_id`?',
    options: [
      {
        id: 'opt-a',
        text: '`INNER JOIN`: 3 rows; `LEFT JOIN`: 3 rows',
        isCorrect: false,
        explanation: 'Incorrect: Engineering has 3 employees, so Engineering alone produces 3 rows.',
      },
      {
        id: 'opt-b',
        text: '`INNER JOIN`: 4 rows; `LEFT JOIN`: 5 rows',
        isCorrect: true,
        explanation:
          'Correct! For INNER JOIN: Dept 10 matches 3 employees (3 rows), Dept 20 matches 1 employee (1 row), Dept 30 matches 0 employees (0 rows). Total = 3 + 1 + 0 = 4 rows. For LEFT JOIN: Dept 10 (3 rows) + Dept 20 (1 row) + Dept 30 with NULLs (1 row). Total = 3 + 1 + 1 = 5 rows.',
      },
      {
        id: 'opt-c',
        text: '`INNER JOIN`: 4 rows; `LEFT JOIN`: 4 rows',
        isCorrect: false,
        explanation: 'Incorrect: LEFT JOIN preserves Dept 30 (Marketing), adding a 5th row where employee columns are NULL.',
      },
      {
        id: 'opt-d',
        text: '`INNER JOIN`: 12 rows (Cartesian product); `LEFT JOIN`: 12 rows',
        isCorrect: false,
        explanation: 'Incorrect: The query has a valid ON join condition, so it does not produce a Cartesian product.',
      },
    ],
    hint: 'Count how many employees each department has: Dept 10 has 3, Dept 20 has 1, Dept 30 has 0. How does INNER vs LEFT join handle Dept 30?',
    evidenceNote: 'Verifies ability to calculate row multiplication and contrast INNER vs LEFT join row counts.',
    version: '1.0.0',
    answerKeyRevision: 'cm047l01-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm047-l01',
    title: 'Independent Practice: Writing Joins for Un-Enrolled Records',
    scenario:
      'You are building a reporting view for a university advisor. The advisor needs a list of all students registered in the system, along with the title of each course they are enrolled in. Crucially, students who have NOT enrolled in any courses must still appear on the report (with course title shown as NULL).',
    prompt:
      'Which query correctly meets this requirement using proper join syntax and table aliases?',
    options: [
      {
        id: 'p-opt-a',
        text: '```sql\nSELECT s.student_id, s.full_name, c.course_title\nFROM students s\nLEFT JOIN enrollments e ON s.student_id = e.student_id\nLEFT JOIN courses c ON e.course_id = c.course_id;\n```',
        isCorrect: true,
        explanation:
          'Correct! Uses chained `LEFT JOIN`s starting from `students`. If a student has no enrollments, the first left join keeps the student with NULL enrollment columns, and the second left join keeps the row with a NULL course title.',
      },
      {
        id: 'p-opt-b',
        text: '```sql\nSELECT s.student_id, s.full_name, c.course_title\nFROM students s\nINNER JOIN enrollments e ON s.student_id = e.student_id\nINNER JOIN courses c ON e.course_id = c.course_id;\n```',
        isCorrect: false,
        explanation: 'Incorrect: `INNER JOIN` silently excludes all students who have zero enrollments.',
      },
      {
        id: 'p-opt-c',
        text: '```sql\nSELECT s.student_id, s.full_name, c.course_title\nFROM students s, enrollments e, courses c;\n```',
        isCorrect: false,
        explanation: 'Incorrect: This is an accidental Cartesian product (CROSS JOIN) producing thousands of fake combinations without join conditions.',
      },
      {
        id: 'p-opt-d',
        text: '```sql\nSELECT s.student_id, s.full_name, c.course_title\nFROM courses c\nLEFT JOIN enrollments e ON c.course_id = e.course_id\nLEFT JOIN students s ON e.student_id = s.student_id;\n```',
        isCorrect: false,
        explanation: 'Incorrect: Starting from `courses` means un-enrolled students are omitted, while empty courses are preserved—the opposite of what was requested!',
      },
    ],
    rubric: {
      observableCriteria: [
        'Selects LEFT JOIN starting from the primary entity (students).',
        'Chains subsequent joins preserving nullability across relationships.',
        'Prevents accidental exclusion of un-enrolled learners.',
      ],
      evidenceMethod: 'SQL join construction and unmatched entity retention analysis',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies correct application of multi-table LEFT JOINs to retain unmatched parent entities.',
  },

  recap: {
    summaryPoints: [
      'INNER JOIN returns rows only when the join condition matches in both tables.',
      'LEFT JOIN preserves all rows from the left table, padding missing right-table columns with NULL.',
      'In a one-to-many join, rows from the parent table are multiplied by the number of matching child rows.',
      'Omitting the ON join condition results in an expensive Cartesian product (CROSS JOIN).',
    ],
    deliberatePracticePrompt:
      'Set up two tables in SQLite: authors and books. Insert 1 author with 2 books, and 1 author with 0 books. Execute INNER JOIN and LEFT JOIN and verify row counts (2 vs 3).',
    nextSuggestedOutcome: {
      id: 'CM-047-L02',
      title: 'Aggregate at the correct grain with GROUP BY',
      status: 'Planned Outcome',
    },
  },
}
