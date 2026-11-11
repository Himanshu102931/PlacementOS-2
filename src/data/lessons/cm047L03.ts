import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM047_L03: LessonDefinition = {
  metadata: {
    id: 'CM-047-L03',
    moduleId: 'CM-047',
    moduleTitle: 'Joins and aggregation',
    competencyId: 'CS-09',
    competencyTitle: 'Distinguish WHERE and HAVING in grouped queries',
    title: 'Filtering Aggregations: Distinguishing WHERE and HAVING Clauses',
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-046-L01',
        title: 'Writing SELECT and WHERE Queries on Prepared Data',
        status: 'satisfied',
        detail: 'WHERE row filtering.',
      },
      {
        id: 'CM-047-L02',
        title: 'SQL Aggregations: GROUP BY, Aggregate Functions, and Grain Alignment',
        status: 'satisfied',
        detail: 'GROUP BY and aggregate functions.',
      },
    ],
    learningObjectives: [
      'Trace the exact conceptual execution order of SQL queries: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT.',
      'Distinguish row-level filtering (WHERE) from group-level filtering (HAVING).',
      'Explain why aggregate functions (COUNT, SUM, AVG) are prohibited in WHERE clauses.',
      'Optimize query performance by filtering individual rows with WHERE before grouping rather than using HAVING.',
      'Construct queries combining both WHERE and HAVING to filter both input rows and aggregate results.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm047l03-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-047-L03',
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
        note: 'Specification for SQL query clause processing order and the distinction between WHERE and HAVING predicates.',
      },
      {
        title: 'Beaulieu, Alan. Learning SQL (3rd Edition, Chapter 8: Grouping and Aggregates)',
        url: 'https://www.oreilly.com/library/view/learning-sql-3rd/9781492057604/',
        note: 'Clear educational guide contrasting row-level WHERE filtering with group-level HAVING filtering.',
      },
    ],
  },

  epigraph: {
    quote: 'WHERE filters rows before they are grouped; HAVING filters groups after they are formed.',
    citation: 'Classic SQL Teaching Maxim',
  },

  why: {
    context:
      'Beginners frequently confuse the WHERE clause with the HAVING clause because both filter data. Understanding when each clause executes in the SQL processing lifecycle is essential for writing valid, efficient queries.',
    importance:
      'Attempting to filter an aggregate in a WHERE clause (`WHERE COUNT(*) > 5`) causes immediate syntax errors. Conversely, filtering row-level attributes in HAVING forces the database to group thousands of irrelevant rows, creating serious performance degradation.',
    successCriteria: [
      'Explain the difference between WHERE and HAVING in terms of execution order.',
      'Place conditions on individual rows in WHERE and conditions on aggregate metrics in HAVING.',
      'Trace the 7-stage SQL logical query processing pipeline from FROM to LIMIT.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic WHERE filtering from CM-046-L01.',
      'GROUP BY and aggregate functions from CM-047-L02.',
    ],
    reassurance:
      'Once you learn the secret "behind-the-scenes" order in which SQL executes queries, the choice between WHERE and HAVING becomes completely obvious and effortless.',
  },

  sections: [
    {
      id: 'sec-sql-execution-order',
      title: '1. The True Execution Order of a SQL Query',
      lead: 'SQL is written in one order, but executed by database engines in a completely different logical order.',
      paragraphs: [
        'When you write a SQL query, it begins with `SELECT`. But the database engine cannot choose which columns to select until it has retrieved the tables, filtered the rows, and grouped them!',
        'The **Logical Query Processing Order** is:',
        '1. **`FROM` & `JOIN`**: Identify and join the source tables.',
        '2. **`WHERE`**: Filter individual rows **before** grouping.',
        '3. **`GROUP BY`**: Collapse remaining rows into summary buckets.',
        '4. **`HAVING`**: Filter the collapsed groups based on aggregate results.',
        '5. **`SELECT`**: Project columns and compute expressions.',
        '6. **`ORDER BY`**: Sort the resulting summary rows.',
        '7. **`LIMIT` / `OFFSET`**: Truncate and paginate the final output.',
      ],
      keyTerms: [
        {
          term: 'WHERE Clause',
          definition: 'Filters individual candidate rows before any grouping or aggregation takes place.',
        },
        {
          term: 'HAVING Clause',
          definition: 'Filters grouped summary records after aggregation functions have been computed.',
        },
      ],
    },
    {
      id: 'sec-why-where-rejects-aggregates',
      title: '2. Why WHERE Rejects Aggregate Functions',
      lead: 'Because WHERE executes at Step 2 before groups exist at Step 3, it cannot evaluate group aggregates.',
      paragraphs: [
        'Why does `SELECT dept_id FROM employees WHERE COUNT(*) > 5;` fail with `misuse of aggregate function COUNT()`?',
        'Look at the execution order: the `WHERE` clause runs at **Step 2**. At Step 2, the rows have **not been grouped yet** (that happens at Step 3)! The database is looking at individual employee rows one by one. Asking "What is the count of this group?" while inspecting a single employee row makes no sense.',
        'If you want to filter based on an aggregate result (like `COUNT(*) > 5`, `SUM(sales) > 10000`, or `AVG(score) >= 75`), you must use the **`HAVING`** clause, which runs at **Step 4** after groups and aggregates have been computed.',
      ],
      codeBlocks: [
        {
          language: 'sql',
          code: `-- WRONG: Syntax Error! Cannot use aggregates in WHERE
SELECT department_id, COUNT(*)
FROM employees
WHERE COUNT(*) > 5
GROUP BY department_id;

-- CORRECT: Use HAVING for aggregate conditions
SELECT department_id, COUNT(*) AS team_size
FROM employees
GROUP BY department_id
HAVING COUNT(*) > 5;`,
          caption: 'Contrasting aggregate placement between WHERE and HAVING.',
        },
      ],
    },
    {
      id: 'sec-combining-where-and-having',
      title: '3. Combining WHERE and HAVING in the Same Query',
      lead: 'Use WHERE to eliminate irrelevant raw data early; use HAVING to filter the resulting summary metrics.',
      paragraphs: [
        'A well-designed query often uses both clauses together:',
        '- Use **`WHERE`** to filter out raw rows that should not participate in the calculations at all (e.g. only consider `active` employees, or only transactions from `year = 2026`). Filtering early reduces the number of rows the database has to sort and group, improving performance.',
        '- Use **`HAVING`** to filter the summarized groups (e.g. only keep departments whose average active salary is greater than $80,000).',
      ],
      codeBlocks: [
        {
          language: 'sql',
          code: `-- High-performance query combining WHERE and HAVING:
SELECT
    d.dept_name,
    COUNT(e.emp_id) AS active_engineers,
    ROUND(AVG(e.salary), 2) AS avg_engineer_salary
FROM departments d
INNER JOIN employees e ON d.dept_id = e.dept_id
-- 1. Filter raw rows FIRST (only active engineers):
WHERE e.status = 'ACTIVE'
  AND e.job_title LIKE '%Engineer%'
-- 2. Group the remaining filtered rows:
GROUP BY d.dept_name
-- 3. Filter the summary groups (only departments with >= 3 engineers):
HAVING COUNT(e.emp_id) >= 3
-- 4. Sort the final output:
ORDER BY avg_engineer_salary DESC;`,
          caption: 'Clean separation of row-level filtering (WHERE) and group-level filtering (HAVING).',
        },
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm047-l03-trace-pipeline',
    title: 'Tracing Row Counts Through the WHERE -> GROUP BY -> HAVING Pipeline',
    context: 'Auditing sales representatives to find high-performing regions in 2026.',
    scenario: 'Start with 10 sales records across 3 regions (North, South, East). Predict the row counts at each stage of the pipeline.',
    steps: [
      {
        stepNumber: 1,
        title: 'Step 1 & 2: FROM and WHERE Filtering',
        action: 'Filter raw transactions for year = 2026 and amount > 0',
        explanation: 'Of the 10 raw rows, 2 are from 2025 and 1 has amount = 0 (refund). The WHERE clause filters out those 3 rows, leaving exactly 7 rows.',
        codeOrStructure: 'WHERE sale_year = 2026 AND amount > 0',
        expectedOutcome: '7 rows proceed to grouping',
      },
      {
        stepNumber: 2,
        title: 'Step 3: GROUP BY Region',
        action: 'Group the 7 rows by region',
        explanation: 'North has 3 sales (total: $300). South has 3 sales (total: $150). East has 1 sale (total: $50). GROUP BY collapses the 7 rows into 3 summary rows.',
        codeOrStructure: 'GROUP BY region',
        expectedOutcome: '3 summary rows created (North, South, East)',
      },
      {
        stepNumber: 3,
        title: 'Step 4: HAVING SUM(amount) >= 200',
        action: 'Filter the 3 groups',
        explanation: 'North ($300 >= 200) passes. South ($150) is discarded. East ($50) is discarded.',
        codeOrStructure: 'HAVING SUM(amount) >= 200',
        expectedOutcome: 'Exactly 1 summary row returned (North)',
      },
    ],
    takeaway: 'WHERE reduces input rows before grouping; HAVING reduces output groups after aggregation.',
  },

  misconceptions: [
    {
      id: 'misc-cm047-l03-filtering-raw-in-having',
      misconception: 'You can put any condition in HAVING, so you should just put all filters in HAVING.',
      reality: 'While some SQL engines permit putting row filters like HAVING status = "ACTIVE", doing so forces the database to group every inactive row first before discarding them, wasting CPU and memory.',
      whyItMatters: 'Always put row filters in WHERE to minimize the volume of data that enters the expensive GROUP BY phase.',
    },
    {
      id: 'misc-cm047-l03-select-alias-in-where',
      misconception: 'You can use column aliases defined in SELECT inside the WHERE clause: SELECT price * 0.9 AS discounted WHERE discounted > 50.',
      reality: 'Because WHERE executes at Step 2 and SELECT executes at Step 5, the alias discounted does not exist yet when WHERE is evaluated!',
      whyItMatters: 'Using SELECT aliases in WHERE causes an immediate "no such column" error. You must repeat the expression in WHERE or use a subquery/CTE.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm047-l03',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Selecting Between WHERE and HAVING',
    prompt:
      'You are querying an `orders(order_id, customer_id, order_date, total_amount)` table. You need to find all `customer_id`s who placed at least 3 orders during the year 2026.\n\nWhere should the filter `order_date >= "2026-01-01" AND order_date < "2027-01-01"` be placed, and where should `COUNT(*) >= 3` be placed?',
    options: [
      {
        id: 'opt-a',
        text: 'Both conditions must be placed in the `WHERE` clause.',
        isCorrect: false,
        explanation: 'Incorrect: Aggregate function `COUNT(*)` cannot be evaluated in a `WHERE` clause.',
      },
      {
        id: 'opt-b',
        text: 'The date filter belongs in `WHERE` (to filter individual orders before grouping), and `COUNT(*) >= 3` belongs in `HAVING` (to filter the aggregated customer groups).',
        isCorrect: true,
        explanation:
          'Correct! The date filter operates on individual rows and belongs in `WHERE` so only 2026 orders are counted. The threshold on total orders is an aggregate condition and must be placed in `HAVING`.',
      },
      {
        id: 'opt-c',
        text: 'Both conditions must be placed in the `HAVING` clause.',
        isCorrect: false,
        explanation: 'Incorrect: Placing raw date filters in HAVING is inefficient and requires grouping non-2026 orders unnecessarily.',
      },
      {
        id: 'opt-d',
        text: 'The date filter belongs in `HAVING`, and `COUNT(*) >= 3` belongs in `WHERE`.',
        isCorrect: false,
        explanation: 'Incorrect: Inverted! Aggregates can never go in WHERE.',
      },
    ],
    hint: 'Ask yourself: does the date filter evaluate an individual row, or a group summary? Does COUNT(*) evaluate an individual row, or a group summary?',
    evidenceNote: 'Verifies understanding of the operational boundary between row-level WHERE and group-level HAVING filters.',
    version: '1.0.0',
    answerKeyRevision: 'cm047l03-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm047-l03',
    title: 'Independent Practice: Writing a High-Performance Filtered Aggregation Query',
    scenario:
      'You are analyzing a customer support ticket system with table `tickets(ticket_id, support_agent_id, status, resolution_time_minutes, created_date)`. You must write a query that lists the `support_agent_id` and average resolution time for agents who have resolved at least 10 tickets. Only tickets with `status = "RESOLVED"` and `created_date >= "2026-01-01"` must be included in the calculation.',
    prompt:
      'Which query correctly organizes the WHERE, GROUP BY, and HAVING clauses according to SQL standards and performance best practices?',
    options: [
      {
        id: 'p-opt-a',
        text: '```sql\nSELECT \n    support_agent_id,\n    COUNT(*) AS resolved_count,\n    ROUND(AVG(resolution_time_minutes), 1) AS avg_resolution_time\nFROM tickets\nWHERE status = "RESOLVED"\n  AND created_date >= "2026-01-01"\nGROUP BY support_agent_id\nHAVING COUNT(*) >= 10;\n```',
        isCorrect: true,
        explanation:
          'Correct! Filters individual tickets by status and date in the WHERE clause first, groups by support_agent_id, and filters the resulting groups with HAVING COUNT(*) >= 10.',
      },
      {
        id: 'p-opt-b',
        text: '```sql\nSELECT \n    support_agent_id,\n    AVG(resolution_time_minutes)\nFROM tickets\nWHERE status = "RESOLVED"\n  AND COUNT(*) >= 10\nGROUP BY support_agent_id;```',
        isCorrect: false,
        explanation: 'Incorrect: Syntax error! `COUNT(*) >= 10` is an aggregate and cannot be placed in `WHERE`.',
      },
      {
        id: 'p-opt-c',
        text: '```sql\nSELECT \n    support_agent_id,\n    AVG(resolution_time_minutes)\nFROM tickets\nGROUP BY support_agent_id\nHAVING status = "RESOLVED"\n   AND COUNT(*) >= 10;```',
        isCorrect: false,
        explanation: 'Incorrect: Omits WHERE and places status = "RESOLVED" in HAVING. In standard SQL, status cannot appear in HAVING unless it is also in GROUP BY.',
      },
      {
        id: 'p-opt-d',
        text: '```sql\nSELECT \n    support_agent_id,\n    COUNT(*)\nFROM tickets\nHAVING COUNT(*) >= 10\nWHERE status = "RESOLVED";```',
        isCorrect: false,
        explanation: 'Incorrect: Invalid SQL syntax; HAVING cannot appear before WHERE.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Places raw row criteria (status and date) in the WHERE clause.',
        'Groups by the agent identifier (support_agent_id).',
        'Places the aggregate threshold condition (COUNT(*) >= 10) in the HAVING clause.',
      ],
      evidenceMethod: 'SQL query construction and clause execution ordering evaluation',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies proper separation of row-level and group-level filtering in SQL.',
  },

  recap: {
    summaryPoints: [
      'SQL logical execution order: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT.',
      'WHERE filters individual rows before grouping; HAVING filters groups after aggregation.',
      'Aggregate functions (COUNT, SUM, AVG, MIN, MAX) cannot be used in a WHERE clause.',
      'Filtering early in WHERE improves database query performance by discarding irrelevant rows before grouping.',
    ],
    deliberatePracticePrompt:
      'Write a query with WHERE and HAVING on your sample student database. Intentionally move an aggregate into the WHERE clause, note the syntax error, then move it back to HAVING.',
    nextSuggestedOutcome: {
      id: 'CM-048-L01',
      title: 'Normalize a simple relational schema',
      status: 'Planned Outcome',
    },
  },
}
