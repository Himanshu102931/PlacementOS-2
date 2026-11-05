import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM046_L01: LessonDefinition = {
  metadata: {
    id: 'CM-046-L01',
    moduleId: 'CM-046',
    moduleTitle: 'SQL foundations',
    competencyId: 'CS-08',
    competencyTitle: 'Write SELECT and WHERE queries on prepared data',
    title: 'Writing SELECT and WHERE Queries on Prepared Data',
    family: 'CS-Core',
    level: 'Absolute Beginner',
    estimatedMinutes: 15,
    estimatedMinutesLabel: '12–15 minutes (estimated)',
    prerequisites: [
      {
        id: 'NONE',
        title: 'Zero database experience required',
        status: 'satisfied',
        detail: 'Assumes basic ability to read structured tables of data.',
      },
    ],
    learningObjectives: [
      'Understand relational concepts: tables, records (rows), and attributes (columns).',
      'Construct `SELECT` queries to project specific column subsets.',
      'Apply `WHERE` clauses to filter rows using comparison operators (`=`, `!=`, `<`, `>`, `<=`, `>=`).',
      'Distinguish text string literals (`\'quoted\'`) from numeric constants in filter predicates.',
      'Handle missing values correctly using `IS NULL` and `IS NOT NULL` under three-valued SQL logic.',
      'Combine multiple logical conditions using `AND` and `OR` with explicit parenthesization to prevent precedence traps.',
      'Inspect query results against prepared datasets using explicit observable verification rubrics.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm046l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-046-L01',
      sourceDocumentRef: 'docs/research-baseline/02_SPECIFICATIONS/data/CURRICULUM_427_LEAF_OUTLINES.csv',
      authoringMethod: 'structured_manual',
      license: 'CC-BY-4.0 (Original Educational Material)',
      rightsAttribution: 'PlacementOS Curriculum Working Group',
    },
    lastReviewed: '2026-11-03',
    author: 'PlacementOS Curriculum Working Group',
    license: 'CC-BY-4.0 (Original Educational Material)',
    references: [
      {
        title: 'ISO/IEC 9075: Information Technology — Database Languages — SQL',
        url: 'https://www.iso.org/standard/63555.html',
        note: 'International standard defining SQL query syntax, projection, and three-valued predicate logic.',
      },
      {
        title: 'SQLite Documentation: Simple SELECT and WHERE Filtering',
        url: 'https://www.sqlite.org/lang_select.html',
        note: 'Authoritative specification for SQLite expression evaluation, NULL handling, and relational filtering.',
      },
    ],
  },

  epigraph: {
    quote: 'In SQL, you do not tell the computer how to search for your data; you describe the exact shape of the data you require.',
    citation: 'Declarative Query Architecture Maxim',
  },

  why: {
    context:
      'Virtually every software application—from mobile banking apps to social networks and placement tracking portals—stores its persistent records in relational database systems. Learning to retrieve exact subsets of data using SQL is a core technical competency across all engineering domains.',
    importance:
      'Writing an imprecise `WHERE` clause or misplacing a parenthesis between `AND` and `OR` can leak confidential student records, omit eligible job applicants, or corrupt critical business reporting. Precision in query construction is mandatory.',
    successCriteria: [
      'Write a `SELECT` statement naming only the required columns (projection).',
      'Filter records using a `WHERE` clause with string and numeric conditions.',
      'Correctly query missing records using `IS NULL` without making the `= NULL` mistake.',
      'Group complex `AND`/`OR` conditions with parentheses to enforce intended evaluation order.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Understanding of two-dimensional data tables with labeled columns and rows.',
      'Basic relational comparisons: equals, greater than, less than.',
    ],
    reassurance:
      'SQL (Structured Query Language) reads almost like plain English sentences. We will build each query piece by piece on a small, predictable sample dataset of six student records.',
  },

  sections: [
    {
      id: 'sec-relational-model',
      title: '1. The Relational Model: Tables, Rows, and Columns',
      lead: 'Relational databases organize information into strongly typed two-dimensional grids called tables.',
      paragraphs: [
        'A relational database stores data in tables. A table represents an entity type (such as `students`, `courses`, or `applications`).',
        'Each column (or attribute) has a specific name and a fixed data type (such as `TEXT` for names, `REAL` for floating-point grade averages, or `INTEGER` for counts). Each row (or record) represents a single instance of that entity. Unlike unstructured files, every row in a table shares the exact same column structure.',
      ],
      keyTerms: [
        {
          term: 'Table (Relation)',
          definition: 'A named two-dimensional structure consisting of rows and typed columns.',
        },
        {
          term: 'Row (Record / Tuple)',
          definition: 'A single horizontal entry in a table representing one distinct entity instance.',
        },
        {
          term: 'Column (Attribute / Field)',
          definition: 'A vertical category defining a specific property and data type common to all rows.',
        },
      ],
      callout: {
        type: 'analogy',
        title: 'Analogy: The Spreadsheet vs. The Relational Table',
        content:
          'Think of a table as a disciplined spreadsheet worksheet where every column has a locked header label and strict data validation rules that prevent entering text into a numeric column.',
        limitation:
          'Crucial limitation: Spreadsheets allow placing notes, empty gap rows, or rogue formulas anywhere in the sheet. Relational tables enforce strict uniformity: every cell must conform to its column schema, and there is no inherent physical "order" to rows unless explicitly requested with an ORDER BY clause.',
      },
    },
    {
      id: 'sec-select-and-where',
      title: '2. Projection with `SELECT` and Filtering with `WHERE`',
      lead: 'SQL queries use `SELECT` to choose columns and `WHERE` to filter rows.',
      paragraphs: [
        'A basic SQL retrieval query consists of two primary clauses:\n\n`SELECT column1, column2 FROM table_name WHERE condition;`',
        '**Projection (`SELECT`)**: Specifies which columns appear in the output. Instead of pulling every column with `SELECT *`, professional developers project only the exact attributes needed.',
        '**Filtering (`WHERE`)**: Evaluates a boolean condition for each candidate row. Only rows where the condition evaluates to `TRUE` are included in the final result set. Note on Ordering: Relational queries without an explicit `ORDER BY` clause possess fundamentally non-deterministic row ordering; a database engine is free to return matching records in any physical sequence.',
        'Text literals must always be enclosed in single quotation marks (e.g., `department = \'Computer Science\'`). Numbers, by contrast, are written bare without quotes (e.g., `gpa >= 3.50`). Enclosing a number in quotes treats it as text, which can cause subtle sorting and comparison bugs.',
      ],
      keyTerms: [
        {
          term: 'Projection',
          definition: 'The relational operation of selecting specific vertical columns from a table.',
        },
        {
          term: 'Predicate / Filter',
          definition: 'A logical expression in a WHERE clause that tests candidate rows for inclusion.',
        },
      ],
    },
    {
      id: 'sec-null-and-three-valued-logic',
      title: '3. The `NULL` Trap and Three-Valued Logic',
      lead: 'In SQL, `NULL` represents unknown or absent information, not zero or blank text.',
      paragraphs: [
        'A common beginner trap is attempting to check for missing values using equality:\n`SELECT * FROM students WHERE placement_status = NULL;` (WRONG! Returns 0 rows).',
        'Why does this fail? In standard SQL, `NULL` indicates that a value is *unknown*. Comparing anything to unknown—even comparing `NULL = NULL`—yields `UNKNOWN`, not `TRUE`. Because the `WHERE` clause requires `TRUE` to include a row, an equality check against `NULL` never matches anything.',
        'To test for missing or populated values, SQL provides two dedicated operators:\n1. `IS NULL`: Evaluates to `TRUE` if the field has no value.\n2. `IS NOT NULL`: Evaluates to `TRUE` if the field contains actual data.',
      ],
      keyTerms: [
        {
          term: 'NULL',
          definition: 'A special marker indicating that a data value does not exist or is unknown.',
        },
        {
          term: 'Three-Valued Logic',
          definition: 'A logical system where boolean expressions evaluate to TRUE, FALSE, or UNKNOWN.',
        },
      ],
    },
    {
      id: 'sec-logical-precedence',
      title: '4. Combining Conditions: `AND`, `OR`, and Operator Precedence',
      lead: 'Always use explicit parentheses when combining `AND` with `OR` in a query.',
      paragraphs: [
        'When combining multiple filter conditions, SQL follows strict operator precedence rules: `AND` has higher precedence than `OR` (just like multiplication has higher precedence than addition in algebra).',
        'Consider this query intended to find Computer Science students who either have a high GPA or have completed senior credits:\n`SELECT name FROM students WHERE department = \'Computer Science\' AND gpa >= 3.50 OR credits_completed >= 80;`',
        'Because `AND` binds tighter, the database groups this as:\n`(department = \'Computer Science\' AND gpa >= 3.50) OR (credits_completed >= 80)`.',
        'Notice the catastrophic bug: any student from ANY department (Mechanical, Arts, Electronics) with at least 80 credits will be selected! To express the true requirement, you must use parentheses:\n`WHERE department = \'Computer Science\' AND (gpa >= 3.50 OR credits_completed >= 80)`',
      ],
    },
    {
      id: 'sec-transparency-disclosure',
      title: '5. Technical Disclosure: Offline Fixtures & Evaluation Limits',
      lead: 'PlacementOS uses verified offline SQLite test fixtures and formative self-review rubrics.',
      paragraphs: [
        'Educational Transparency Notice: All queries and dataset outputs presented in this lesson have been verified using a genuine SQLite 3 database engine during lesson authoring.',
        'Within the current PlacementOS learner interface, SQL exercises are structured as formative conceptual checks and rubric-guided self-reviews. PlacementOS does not currently evaluate learner SQL inside an in-browser database engine sandbox. Completing this lesson certifies foundational conceptual understanding, not independently verified production SQL database administration.',
      ],
    },
  ],

  diagram: {
    id: 'dia-cm046-relational-pipeline',
    type: 'ascii-flow',
    title: 'Figure 46.1 — Relational Table Architecture and Query Filtering Pipeline',
    caption:
      'The relational pipeline: The raw table undergoes row filtering via WHERE predicates, followed by vertical projection of requested columns via SELECT.',
    ariaLabel:
      'Diagram illustrating a synthetic table of student records filtered horizontally by a WHERE clause, then filtered vertically by a SELECT clause into a smaller result set.',
    plateLabelEditorial: 'Plate 46.1 — Relational Algebra: Selection (σ) and Projection (π)',
  },

  workedExample: {
    id: 'ex-sql-students-queries',
    title: 'Worked Example: Querying the Prepared `students` Dataset',
    context:
      'We will examine our synthetic dataset of six students and run three distinct queries.',
    scenario:
      'The `students` table contains the following records:\n\nid | name   | department        | gpa  | credits_completed | placement_status\n---+--------+-------------------+------+-------------------+-----------------\n1  | Amina  | Computer Science  | 3.85 | 90                | Placed\n2  | Dev    | Electronics       | 3.40 | 75                | NULL\n3  | Carlos | Computer Science  | 3.10 | 60                | NULL\n4  | Priya  | Information Tech  | 3.90 | 105               | Placed\n5  | Ethan  | Mechanical        | 2.95 | 45                | NULL\n6  | Zoya   | Computer Science  | 3.65 | 80                | Placed',
    steps: [
      {
        stepNumber: 1,
        title: 'Query 1: Projecting Name and GPA for Computer Science Students',
        action: 'Execute: `SELECT name, gpa FROM students WHERE department = \'Computer Science\';`',
        explanation:
          'The WHERE clause checks each row for department = \'Computer Science\'. Rows 1 (Amina), 3 (Carlos), and 6 (Zoya) match. The SELECT clause projects only the `name` and `gpa` columns.',
        codeOrStructure: 'SELECT name, gpa FROM students WHERE department = \'Computer Science\';',
        expectedOutcome: 'Result Rows:\nAmina | 3.85\nCarlos | 3.10\nZoya | 3.65',
      },
      {
        stepNumber: 2,
        title: 'Query 2: Finding Honor Students (GPA >= 3.50)',
        action: 'Execute: `SELECT name, gpa FROM students WHERE gpa >= 3.50;`',
        explanation:
          'Evaluates numeric comparison across all departments. Rows matching are Amina (3.85), Priya (3.90), and Zoya (3.65).',
        codeOrStructure: 'SELECT name, gpa FROM students WHERE gpa >= 3.50;',
        expectedOutcome: 'Result Rows:\nAmina | 3.85\nPriya | 3.90\nZoya | 3.65',
      },
      {
        stepNumber: 3,
        title: 'Query 3: Finding Students Seeking Placement (NULL check)',
        action: 'Execute: `SELECT name, department FROM students WHERE placement_status IS NULL;`',
        explanation:
          'Uses `IS NULL` to locate rows where placement status has not yet been recorded. Rows 2 (Dev), 3 (Carlos), and 5 (Ethan) match.',
        codeOrStructure: 'SELECT name, department FROM students WHERE placement_status IS NULL;',
        expectedOutcome: 'Result Rows:\nDev | Electronics\nCarlos | Computer Science\nEthan | Mechanical',
      },
    ],
    takeaway:
      'Notice how SQL query clauses work together: FROM identifies the source table, WHERE filters rows, and SELECT extracts the requested columns.',
  },

  misconceptions: [
    {
      id: 'misc-cm046-1',
      misconception: 'Writing `WHERE status = NULL` will find rows where the status is missing.',
      reality:
        'In SQL three-valued logic, `anything = NULL` always evaluates to UNKNOWN. The WHERE clause only accepts TRUE, so zero rows are ever returned. You must always use `IS NULL`.',
      whyItMatters:
        'Using `= NULL` in production code causes silent query failures where no records are returned without generating any explicit syntax error.',
    },
    {
      id: 'misc-cm046-2',
      misconception: 'The order in which conditions are written in WHERE has no impact on meaning.',
      reality:
        'Because `AND` has higher precedence than `OR`, writing `A AND B OR C` is not the same as `A AND (B OR C)`. Parentheses are mandatory to control logical grouping.',
      whyItMatters:
        'Unparenthesized mixed conditions are a leading cause of severe security data leaks and corrupted reporting.',
    },
    {
      id: 'misc-cm046-3',
      misconception: 'Always use `SELECT *` because it is faster to type.',
      reality:
        '`SELECT *` forces the database to read and transfer every column across the network, wasting memory and network bandwidth. It also breaks application code when database schemas are modified.',
      whyItMatters:
        'Production database engineering requires explicit column naming to ensure performance and forward compatibility.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm046-l01',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-03',
    title: 'Guided Understanding Check: Identifying Eligible Candidates',
    prompt:
      'Using our prepared `students` table, an advisor needs a list of students who belong to the \'Computer Science\' department AND currently have no recorded placement (`placement_status` is missing).\n\nWhich SQL query correctly retrieves only their names?',
    codeSnippet: 'id | name   | department        | placement_status\n---+--------+-------------------+-----------------\n1  | Amina  | Computer Science  | Placed\n2  | Dev    | Electronics       | NULL\n3  | Carlos | Computer Science  | NULL\n6  | Zoya   | Computer Science  | Placed',
    options: [
      {
        id: 'opt-a',
        text: 'SELECT name FROM students WHERE department = \'Computer Science\' AND placement_status = NULL;',
        isCorrect: false,
        explanation:
          'Incorrect: `placement_status = NULL` uses equality comparison against NULL. Under SQL three-valued logic, this evaluates to UNKNOWN, returning zero rows.',
      },
      {
        id: 'opt-b',
        text: 'SELECT name FROM students WHERE department = \'Computer Science\' AND placement_status IS NULL;',
        isCorrect: true,
        explanation:
          'Correct! The query specifies `SELECT name` (projecting only the name column), filters for `department = \'Computer Science\'`, and correctly uses `placement_status IS NULL`. Looking at the data, this returns exactly one student: Carlos.',
      },
      {
        id: 'opt-c',
        text: 'SELECT * FROM students WHERE department = Computer Science OR placement_status IS NULL;',
        isCorrect: false,
        explanation:
          'Incorrect: `Computer Science` lacks quotes, `OR` is used instead of `AND`, and `SELECT *` returns all columns instead of just names.',
      },
      {
        id: 'opt-d',
        text: 'SELECT name FROM students WHERE placement_status IS NOT NULL;',
        isCorrect: false,
        explanation:
          'Incorrect: `IS NOT NULL` finds placed students, which is the exact opposite of the advisor’s request.',
      },
    ],
    hint: 'Two critical elements: 1) How must text literals like Computer Science be wrapped? 2) What is the only valid operator to check for absent/missing values?',
    evidenceNote:
      'Educational Check: Formative self-check evaluated in memory for immediate feedback. Does not award persistent mastery credit or modify stored evidence.',
  },

  independentPractice: {
    id: 'prac-cm046-l01',
    version: '1.0.0',
    rubricRevision: '2026-11-03',
    title: 'Independent Practice: Multi-Condition Filtering and Precedence Challenge',
    scenario:
      'The placement office issues a query to invite students to an advanced software workshop. The rule is:\n"Eligible students must be in the \'Computer Science\' department AND have either a GPA of at least 3.50 OR have completed at least 80 credits."\n\nA junior developer writes:\nSELECT name FROM students WHERE department = \'Computer Science\' AND gpa >= 3.50 OR credits_completed >= 80;',
    codeSnippet: 'SELECT name FROM students \nWHERE department = \'Computer Science\' AND gpa >= 3.50 OR credits_completed >= 80;',
    prompt:
      'Look back at our synthetic dataset. Which non-Computer Science student was incorrectly included by this query, and what is the exact corrected WHERE clause?',
    options: [
      {
        id: 'p-opt-a',
        text: 'Priya (Information Tech, credits: 105) was accidentally included because AND took precedence over OR. The corrected clause is: `WHERE department = \'Computer Science\' AND (gpa >= 3.50 OR credits_completed >= 80)`.',
        isCorrect: true,
        explanation:
          'Correct! Because `AND` binds tighter, the query evaluated as `(CS AND GPA >= 3.50) OR (credits >= 80)`. Priya has 105 credits, satisfying the second half of the OR condition despite being in Information Technology! Adding parentheses forces SQL to evaluate the department requirement across both conditions.',
      },
      {
        id: 'p-opt-b',
        text: 'Dev was included because Dev has NULL placement status.',
        isCorrect: false,
        explanation:
          'Incorrect: Dev has 75 credits (less than 80) and a GPA of 3.40, so Dev was not selected.',
      },
      {
        id: 'p-opt-c',
        text: 'The query is completely correct because SQL processes WHERE clauses from right to left.',
        isCorrect: false,
        explanation:
          'Incorrect: SQL evaluates expressions by operator precedence, where AND always precedes OR regardless of physical left/right position.',
      },
      {
        id: 'p-opt-d',
        text: 'No student was included because quotes are missing around 80 and 3.50.',
        isCorrect: false,
        explanation:
          'Incorrect: Numbers in SQL should not be enclosed in quotes; numeric comparisons evaluate normally.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Identifies that AND binds tighter than OR in standard SQL query evaluation.',
        'Locates the specific record (Priya) that unintentionally leaked into the result set due to missing parentheses.',
        'Provides the syntactically valid parenthesized WHERE clause: department = \'Computer Science\' AND (gpa >= 3.50 OR credits_completed >= 80).',
      ],
      evidenceMethod: 'Unfamiliar worked response with conceptual justification rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Educational Practice: Evaluated in memory for learner self-reflection. Verified independent evidence is recorded through persistent local events in later milestones.',
  },

  recap: {
    summaryPoints: [
      'Relational databases store structured records in tables with fixed, typed columns.',
      '`SELECT` handles projection (choosing which columns to view).',
      '`WHERE` handles filtering (evaluating boolean conditions to select specific rows).',
      'Text literals require single quotes (\'like this\'); numeric values do not.',
      '`NULL` means missing data; always query it using `IS NULL` or `IS NOT NULL`, never with `=`.',
      '`AND` takes precedence over `OR`; always use parentheses to make complex grouping explicit.',
      'PlacementOS verifies example queries with offline SQLite fixtures, using formative rubrics for self-evaluation.',
    ],
    deliberatePracticePrompt:
      'Write down a query on paper that retrieves the names and credits of all students who have a GPA under 3.50 AND have no placement recorded. Test your query logic against each of the six rows in the table.',
    nextSuggestedOutcome: {
      id: 'CM-046-L02',
      title: 'Sort and limit SQL query results with ORDER BY and LIMIT',
      status: 'Planned Outcome',
    },
  },
}
