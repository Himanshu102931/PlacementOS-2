import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM047_L02: LessonDefinition = {
  metadata: {
    id: 'CM-047-L02',
    moduleId: 'CM-047',
    moduleTitle: 'Joins and aggregation',
    competencyId: 'CS-09',
    competencyTitle: 'Aggregate at the correct grain with GROUP BY',
    title: 'SQL Aggregations: GROUP BY, Aggregate Functions, and Grain Alignment',
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-045-L01',
        title: 'Relational Foundations: Rows, Columns, Keys, and Table Grain',
        status: 'satisfied',
        detail: 'Understanding table grain and entity levels.',
      },
      {
        id: 'CM-047-L01',
        title: 'Relational Joins: Inner Joins, Outer Joins, and Predicting Row Multiplication',
        status: 'satisfied',
        detail: 'Joining tables and row multiplication.',
      },
    ],
    learningObjectives: [
      'Apply standard aggregate functions: COUNT, SUM, AVG, MIN, and MAX.',
      'Construct GROUP BY queries to collapse detailed rows into summary rows at a specific target grain.',
      'Explain the "Single-Value Rule": every column in the SELECT list must either be in the GROUP BY clause or enclosed in an aggregate function.',
      'Distinguish COUNT(*) from COUNT(column) when handling NULL values.',
      'Diagnose and correct grain mismatch bugs that occur when joining before aggregating.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm047l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-047-L02',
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
        note: 'Specification for SQL grouping operations, set functions (COUNT, SUM, AVG), and aggregation constraints.',
      },
      {
        title: 'Kimball & Ross. The Data Warehouse Toolkit: The Definitive Guide to Dimensional Modeling',
        url: 'https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/books/data-warehouse-toolkit/',
        note: 'Authoritative guide to data granularity, aggregation grain, and avoiding double-counting in dimensional schemas.',
      },
    ],
  },

  epigraph: {
    quote: 'The GROUP BY clause collapses multiple rows into a single summary row, defining a new, coarser grain for your query result.',
    citation: 'Database Query Design Principles',
  },

  why: {
    context:
      'Raw transactional databases record individual events: every click, every order line item, every grade. Decision makers and reporting dashboards do not want to see 50,000 raw rows—they want summarized metrics: total revenue per month, average grade per course, or number of active students per department.',
    importance:
      'Aggregation is where subtle mathematical errors frequently happen. A common disaster is joining a parent table to two child tables and then summing amounts, which inflates the true totals by multiplying rows! Mastering the grain of GROUP BY is mandatory for accurate engineering.',
    successCriteria: [
      'Use `COUNT(*)`, `SUM()`, `AVG()`, `MIN()`, and `MAX()` accurately in queries.',
      'Explain the difference between `COUNT(*)` (counts all rows) and `COUNT(col)` (ignores NULLs).',
      'Follow the SQL Single-Value Rule to prevent ambiguous column references in SELECT.',
      'Aggregate at the correct grain without double-counting caused by prior joins.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Table grain: understanding what one row represents.',
      'Basic SELECT, FROM, and WHERE query structure.',
    ],
    reassurance:
      'Think of GROUP BY as sorting items into physical buckets (e.g. one bucket per department). Then, an aggregate function like COUNT or SUM calculates a single number for each bucket.',
  },

  sections: [
    {
      id: 'sec-aggregate-functions',
      title: '1. The Five Core Aggregate Functions',
      lead: 'Aggregate functions compute a single summary value from a set of rows.',
      paragraphs: [
        'SQL provides five standard aggregate functions that operate across rows:',
        '- **`COUNT()`**: Counts the number of rows or non-null values.',
        '- **`SUM()`**: Adds up numeric values across rows.',
        '- **`AVG()`**: Computes the arithmetic mean of numeric values.',
        '- **`MIN()`**: Finds the smallest value (works on numbers, text, dates).',
        '- **`MAX()`**: Finds the largest value.',
        '**The NULL Invariant in Aggregates**:',
        'Except for `COUNT(*)`, **all aggregate functions completely ignore NULL values**! If an employee has `bonus = NULL`, `AVG(bonus)` calculates the average using only employees who have a non-null bonus. It does NOT treat NULL as zero!',
      ],
      codeBlocks: [
        {
          language: 'sql',
          code: `-- Highlighting COUNT(*) vs COUNT(column):
-- Table scores has 3 rows: 100, 80, NULL
SELECT
    COUNT(*) AS total_rows,        -- Returns 3 (counts every row)
    COUNT(score) AS scored_count,  -- Returns 2 (ignores NULL)
    AVG(score) AS average_score,   -- Returns 90.0: (100 + 80) / 2
    SUM(score) AS total_points     -- Returns 180 (ignores NULL)
FROM scores;`,
          caption: 'Behavior of aggregate functions on rows containing NULL values.',
        },
      ],
    },
    {
      id: 'sec-group-by-single-value',
      title: '2. GROUP BY and the Single-Value Rule',
      lead: 'GROUP BY divides rows into groups; SELECT can only reference grouped columns or aggregate calculations.',
      paragraphs: [
        'When you use **`GROUP BY department_id`**, SQL sorts all rows into groups sharing the same `department_id`. For each group, it outputs exactly **one summary row**.',
        '**The SQL Single-Value Rule (Strict Grouping Rule)**:',
        'If you group by `department_id`, what happens if you write `SELECT department_id, employee_name, AVG(salary)`? A single department might contain 50 different employees! Which employee name should appear on the single summary row? The question is meaningless.',
        'Therefore, the SQL standard enforces a strict rule: **Every column appearing in the SELECT list must either appear in the GROUP BY clause OR be wrapped inside an aggregate function** (like `MIN(employee_name)` or `COUNT(employee_name)`).',
      ],
      codeBlocks: [
        {
          language: 'sql',
          code: `-- WRONG (in standard SQL): employee_name is neither grouped nor aggregated!
SELECT department_id, employee_name, AVG(salary)
FROM employees
GROUP BY department_id;

-- CORRECT: department_id is the grain; all other metrics are aggregated
SELECT
    department_id,
    COUNT(*) AS employee_count,
    ROUND(AVG(salary), 2) AS average_salary
FROM employees
GROUP BY department_id;`,
          caption: 'Adhering to the SQL Single-Value Rule during aggregation.',
        },
      ],
    },
    {
      id: 'sec-join-fanout-grain',
      title: '3. Grain Mismatch and the "Join Fanout" Double-Counting Bug',
      lead: 'Joining before aggregating can multiply rows, causing sums and counts to explode.',
      paragraphs: [
        'Suppose you want to report total budget and total employees per department. A student writes:',
        '```sql\nSELECT d.dept_name, d.annual_budget, COUNT(e.emp_id)\nFROM departments d\nLEFT JOIN employees e ON d.dept_id = e.dept_id\nGROUP BY d.dept_name, d.annual_budget;\n```',
        'This works because `annual_budget` is constant per department. But what if you join `departments` to `employees` AND to `department_projects`? If a department has 4 employees and 3 projects, the join produces $4 \\times 3 = 12$ rows! If you run `SUM(d.annual_budget)`, the department budget is multiplied by 12!',
        '**Solution**: Always aggregate at the correct grain. If you need metrics from multiple child tables, aggregate each child table separately in a subquery or Common Table Expression (CTE) *before* joining to the parent!',
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm047-l02-department-metrics',
    title: 'Aggregating Course Enrollment Metrics at the Course Grain',
    context: 'The academic registrar needs a report of all courses with total enrolled students and average GPA.',
    scenario: 'Write an aggregation query joining courses and enrollments, ensuring un-enrolled courses appear with 0 students.',
    steps: [
      {
        stepNumber: 1,
        title: 'Define target grain and join type',
        action: 'Choose table grain and join',
        explanation: 'Target grain: one row per course. Use LEFT JOIN so courses with zero enrollments are not dropped.',
        codeOrStructure: 'FROM courses c LEFT JOIN enrollments e ON c.course_id = e.course_id',
        expectedOutcome: 'All courses preserved',
      },
      {
        stepNumber: 2,
        title: 'Select appropriate count aggregate',
        action: 'Choose between COUNT(*) and COUNT(e.enrollment_id)',
        explanation: 'For a course with 0 enrollments, LEFT JOIN produces 1 row where e.enrollment_id IS NULL. COUNT(*) would report 1! COUNT(e.enrollment_id) correctly reports 0.',
        codeOrStructure: 'COUNT(e.enrollment_id) AS student_count',
        expectedOutcome: 'Un-enrolled courses report 0 students',
      },
      {
        stepNumber: 3,
        title: 'Group by course identity and compute average',
        action: 'Apply GROUP BY c.course_id, c.course_name',
        explanation: 'All non-aggregated columns in SELECT must be in GROUP BY.',
        codeOrStructure: 'SELECT c.course_id, c.course_name, COUNT(e.enrollment_id) AS students, ROUND(AVG(e.grade_point), 2) AS avg_gpa\nFROM courses c\nLEFT JOIN enrollments e ON c.course_id = e.course_id\nGROUP BY c.course_id, c.course_name;',
        expectedOutcome: 'Accurate summary report at course grain',
      },
    ],
    takeaway: 'Use COUNT(child.id) instead of COUNT(*) when counting children across a LEFT JOIN.',
  },

  misconceptions: [
    {
      id: 'misc-cm047-l02-count-star-left-join',
      misconception: 'COUNT(*) on a LEFT JOIN accurately counts child records.',
      reality: 'If a parent has 0 children, LEFT JOIN still outputs 1 row (with NULLs). COUNT(*) counts that row and reports 1 instead of 0! Always use COUNT(child_table.primary_key).',
      whyItMatters: 'Using COUNT(*) after a LEFT JOIN causes empty categories to falsely report having 1 item.',
    },
    {
      id: 'misc-cm047-l02-avg-null-zero',
      misconception: 'AVG(score) treats NULL as 0.',
      reality: 'AVG() completely ignores NULL values. The sum of non-null values is divided by the count of non-null values.',
      whyItMatters: 'If you intend missing scores to count as 0, you must explicitly use COALESCE(score, 0).',
    },
  ],

  guidedCheck: {
    id: 'chk-cm047-l02',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Counting Child Records Across a LEFT JOIN',
    prompt:
      'Consider the following query:\n\n```sql\nSELECT d.dept_name, COUNT(e.emp_id) AS emp_count\nFROM departments d\nLEFT JOIN employees e ON d.dept_id = e.dept_id\nGROUP BY d.dept_name;\n```\n\nIf the "Research" department has zero employees in the `employees` table, what value will `emp_count` display for "Research"?',
    options: [
      {
        id: 'opt-a',
        text: '`1`, because LEFT JOIN produces 1 row for Research.',
        isCorrect: false,
        explanation: 'Incorrect: `COUNT(*)` would return 1, but `COUNT(e.emp_id)` ignores NULL values and returns 0.',
      },
      {
        id: 'opt-b',
        text: '`0`, because `e.emp_id` is NULL for Research, and `COUNT(column)` ignores NULL values.',
        isCorrect: true,
        explanation:
          'Correct! When a department has no matching employees, LEFT JOIN outputs a row where `e.emp_id` is `NULL`. Because `COUNT(e.emp_id)` only counts non-null values, it correctly evaluates to `0`.',
      },
      {
        id: 'opt-c',
        text: '`NULL`, because there are no employees.',
        isCorrect: false,
        explanation: 'Incorrect: The COUNT() function never returns NULL; it returns 0 when no non-null values exist.',
      },
      {
        id: 'opt-d',
        text: 'Research is omitted from the result set.',
        isCorrect: false,
        explanation: 'Incorrect: A LEFT JOIN preserves all departments, so Research is definitely included.',
      },
    ],
    hint: 'Does COUNT(column) count NULL values? Contrast COUNT(*) with COUNT(e.emp_id).',
    evidenceNote: 'Verifies understanding of COUNT(column) vs COUNT(*) behavior across outer joins.',
    version: '1.0.0',
    answerKeyRevision: 'cm047l02-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm047-l02',
    title: 'Independent Practice: Writing a Multi-Metric Summary at Author Grain',
    scenario:
      'You are creating an author dashboard for an online publishing company. You have tables `authors(author_id, name)` and `articles(article_id, author_id, views, word_count)`. You must write a query that displays each author\'s `author_id`, `name`, their total number of published articles, their total view count across all articles, and their average word count rounded to an integer.',
    prompt:
      'Which query correctly computes these metrics while preserving authors who have written 0 articles?',
    options: [
      {
        id: 'p-opt-a',
        text: '```sql\nSELECT \n    a.author_id,\n    a.name,\n    COUNT(art.article_id) AS total_articles,\n    COALESCE(SUM(art.views), 0) AS total_views,\n    ROUND(AVG(art.word_count)) AS avg_words\nFROM authors a\nLEFT JOIN articles art ON a.author_id = art.author_id\nGROUP BY a.author_id, a.name;\n```',
        isCorrect: true,
        explanation:
          'Correct! Uses LEFT JOIN from authors to include authors with 0 articles. Uses COUNT(art.article_id) so authors with 0 articles report 0 (not 1). Groups by all non-aggregated SELECT columns (author_id and name). Uses COALESCE to handle NULL view totals.',
      },
      {
        id: 'p-opt-b',
        text: '```sql\nSELECT \n    a.author_id,\n    a.name,\n    COUNT(*) AS total_articles,\n    SUM(art.views) AS total_views,\n    AVG(art.word_count) AS avg_words\nFROM authors a\nINNER JOIN articles art ON a.author_id = art.author_id\nGROUP BY a.author_id;\n```',
        isCorrect: false,
        explanation: 'Incorrect: INNER JOIN excludes authors with 0 articles, and omitting a.name from GROUP BY violates the single-value rule in standard SQL.',
      },
      {
        id: 'p-opt-c',
        text: '```sql\nSELECT \n    a.author_id,\n    a.name,\n    COUNT(art.article_id),\n    SUM(art.views)\nFROM authors a, articles art\nWHERE a.author_id = art.author_id;```',
        isCorrect: false,
        explanation: 'Incorrect: Omits GROUP BY entirely, reducing the entire database to a single row.',
      },
      {
        id: 'p-opt-d',
        text: '```sql\nSELECT \n    art.author_id,\n    COUNT(art.article_id) AS total_articles\nFROM articles art\nGROUP BY art.author_id;\n```',
        isCorrect: false,
        explanation: 'Incorrect: Queries only the articles table, omitting the author name and completely missing authors who have published 0 articles.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Uses LEFT JOIN starting from authors to preserve zero-article authors.',
        'Uses COUNT(child.id) instead of COUNT(*) to avoid reporting 1 for zero-article authors.',
        'Complies with the SQL Single-Value Rule by grouping by all non-aggregated projection columns.',
      ],
      evidenceMethod: 'SQL aggregate query construction and grain alignment analysis',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies ability to write multi-metric aggregation queries at the correct entity grain.',
  },

  recap: {
    summaryPoints: [
      'The 5 core aggregate functions are COUNT, SUM, AVG, MIN, and MAX.',
      'Except for COUNT(*), all aggregate functions ignore NULL values.',
      'Under the Single-Value Rule, every non-aggregated column in SELECT must be listed in GROUP BY.',
      'Use COUNT(child.id) instead of COUNT(*) after a LEFT JOIN to ensure empty parent records report count = 0.',
    ],
    deliberatePracticePrompt:
      'Insert 4 student rows and 3 score rows (one student has 0 scores, one score is NULL). Write a query with GROUP BY and observe the output of COUNT(*), COUNT(score), and AVG(score).',
    nextSuggestedOutcome: {
      id: 'CM-047-L03',
      title: 'Distinguish WHERE and HAVING in grouped queries',
      status: 'Planned Outcome',
    },
  },
}
