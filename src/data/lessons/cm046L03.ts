import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM046_L03: LessonDefinition = {
  metadata: {
    id: 'CM-046-L03',
    moduleId: 'CM-046',
    moduleTitle: 'SQL foundations',
    competencyId: 'CS-08',
    competencyTitle: 'Predict SQL output for edge-case records',
    title: 'SQL Foundations: Predicting Query Output for Boundary and Edge-Case Records',
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-046-L01',
        title: 'Writing SELECT and WHERE Queries on Prepared Data',
        status: 'satisfied',
        detail: 'SELECT, WHERE, comparison operators.',
      },
      {
        id: 'CM-046-L02',
        title: 'SQL Foundations: NULL Semantics, Result Ordering, and Pagination',
        status: 'satisfied',
        detail: 'Three-valued logic, ORDER BY, and LIMIT/OFFSET.',
      },
    ],
    learningObjectives: [
      'Evaluate SQL boolean expressions combining AND, OR, and NOT under three-valued logic truth tables.',
      'Predict how NOT IN queries behave when the candidate subquery or list contains a NULL value.',
      'Contrast LIKE wildcard matching (% and _) with equality operators on edge-case strings (spaces, case sensitivity).',
      'Trace edge-case numeric boundaries with BETWEEN ... AND (inclusive endpoints).',
      'Diagnose query edge cases involving empty strings, whitespace-only fields, and extreme numeric limits.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm046l03-v2',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-046-L03',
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
        note: 'Authoritative specification for SQL three-valued truth tables, BETWEEN boundaries, and LIKE pattern matching.',
      },
      {
        title: 'SQLite Documentation: Expression Syntax and Pattern Matching',
        url: 'https://www.sqlite.org/lang_expr.html',
        note: 'Detailed reference on SQLite boolean evaluation, IN/NOT IN subquery behavior, and LIKE operator semantics.',
      },
    ],
  },

  epigraph: {
    quote: 'In software engineering, testing standard cases verifies that code works; testing edge cases verifies that code is correct.',
    citation: 'Software Verification Engineering Principle',
  },

  why: {
    context:
      'Real-world database tables are full of irregular data: users with missing middle names, prices of exactly $0.00, empty comment strings, and boundary dates. Writing production-grade queries requires accurately predicting how SQL evaluates these boundary conditions.',
    importance:
      'Classic SQL edge cases—such as using `NOT IN` with a set containing `NULL`—can cause queries to silently return zero rows, leading to severe production failures, missed automated alerts, or broken billing calculations.',
    successCriteria: [
      'Predict query output when `NOT IN` encounters a `NULL` value.',
      'Trace the inclusive boundaries of the `BETWEEN` operator.',
      'Predict pattern matching results with `LIKE "%"` on `NULL` and empty strings.',
      'Construct queries that handle whitespace, case sensitivity, and empty values defensively.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Three-valued logic (TRUE, FALSE, UNKNOWN) from CM-045-L02.',
      'Basic SELECT, WHERE, and comparison operators.',
    ],
    reassurance:
      'Every subtle SQL edge case can be deduced by systematically applying three simple truth table rules. We will walk through each boundary case step by step.',
  },

  sections: [
    {
      id: 'sec-not-in-null-trap',
      title: '1. The "NOT IN with NULL" Catastrophe',
      lead: 'A single NULL in a NOT IN list prevents the condition from ever evaluating to TRUE, returning zero rows for all candidate records.',
      paragraphs: [
        'Consider the query: `SELECT * FROM students WHERE status NOT IN ("graduated", "suspended", NULL);`. Most beginners expect this to return all students who are neither graduated nor suspended.',
        'In reality, this query returns **zero rows** for every student in the table!',
        'Here is the precise three-valued logic expansion: Under SQL rules, `x NOT IN (a, b, c)` expands logically to:',
        '$$x \\neq a \\quad \\text{AND} \\quad x \\neq b \\quad \\text{AND} \\quad x \\neq c$$',
        'Now trace what happens for every possible value of `x` when the set contains a `NULL` (`c = NULL`):',
        '1. **If `x` matches an existing member** (e.g. `status = "graduated"`): the first comparison `x != "graduated"` evaluates to `FALSE`. In three-valued logic, `FALSE AND anything` is always `FALSE`. Thus, `1 NOT IN (1, NULL)` evaluates to `FALSE` (0).',
        '2. **If `x` matches no members** (e.g. `status = "active"`): the known comparisons evaluate to `TRUE`, but the final comparison `status != NULL` evaluates to `UNKNOWN`. In three-valued logic, `TRUE AND TRUE AND UNKNOWN` evaluates to `UNKNOWN` (NULL). Thus, `2 NOT IN (1, NULL)` evaluates to `UNKNOWN`, never `TRUE`.',
        '3. **If `x` is `NULL` itself**: `NULL != anything` evaluates to `UNKNOWN`.',
        'Because a `WHERE` clause requires a condition to evaluate strictly to `TRUE` to keep a row, matching rows (evaluating to `FALSE`) and non-matching rows (evaluating to `UNKNOWN`) are **both excluded**! As a result, no candidate row can ever satisfy the filter.',
        'By contrast, `SELECT 1 NOT IN (2, 3)` evaluates to `TRUE AND TRUE`, which is `TRUE` (1).',
        '**Defensive Rule**: Never use `NOT IN` if the list or subquery can contain a `NULL`. Use **`NOT EXISTS`** instead, which performs correlated existence checks and is completely immune to this 3VL trap.',
      ],
      codeBlocks: [
        {
          language: 'sql',
          code: `-- DANGEROUS: If any inactive department has dept_id = NULL, this returns 0 rows!
SELECT * FROM employees
WHERE dept_id NOT IN (SELECT dept_id FROM inactive_departments);

-- ROBUST & IMMUNE TO NULL TRAP: Always use NOT EXISTS
SELECT * FROM employees e
WHERE NOT EXISTS (
    SELECT 1 FROM inactive_departments d
    WHERE d.dept_id = e.dept_id
);`,
          caption: 'Preventing the NOT IN NULL catastrophe with NOT EXISTS.',
        },
      ],
    },
    {
      id: 'sec-between-boundaries',
      title: '2. The BETWEEN Operator: Inclusive Boundaries',
      lead: 'BETWEEN is strictly inclusive of both endpoints: low AND high.',
      paragraphs: [
        'The SQL predicate `column BETWEEN a AND b` is syntactic shorthand for:',
        '$$column \\ge a \\quad \\text{AND} \\quad column \\le b$$',
        'Crucial edge-case properties of `BETWEEN`:',
        '1. **Both endpoints are included**: A record with `score = 70` is matched by `score BETWEEN 70 AND 90`.',
        '2. **Order matters**: In SQL, `BETWEEN 90 AND 70` evaluates to `score >= 90 AND score <= 70`, which is impossible and returns 0 rows. The lower boundary must always come first.',
        '3. **Date/Timestamp Trap**: `created_at BETWEEN "2026-01-01" AND "2026-01-31"` checks up to `2026-01-31 00:00:00`. Any event occurring at `2026-01-31 14:30:00` is **excluded** because it is greater than the midnight boundary!',
      ],
      codeBlocks: [
        {
          language: 'sql',
          code: `-- Edge-case test for dates with timestamps:
-- Traps: Omits transactions on Jan 31st after 00:00:00!
SELECT * FROM transactions
WHERE transaction_date BETWEEN '2026-01-01' AND '2026-01-31';

-- Best Practice for Date Ranges: Half-open interval [start, end)
SELECT * FROM transactions
WHERE transaction_date >= '2026-01-01'
  AND transaction_date < '2026-02-01';`,
          caption: 'Handling timestamp boundary edge cases with half-open intervals.',
        },
      ],
    },
    {
      id: 'sec-like-wildcards-whitespace',
      title: '3. Pattern Matching Edge Cases: LIKE, Spaces, and NULL',
      lead: 'The LIKE operator matches string patterns, but behaves uniquely on NULL, empty strings, and wildcards.',
      paragraphs: [
        'The `LIKE` operator uses two wildcard characters:',
        '- **`%`**: Matches zero or more arbitrary characters.',
        '- **`_`**: Matches exactly one arbitrary character.',
        '**Edge-Case Behaviors**:',
        '1. **`NULL LIKE "%"` evaluates to `UNKNOWN`**: The `%` wildcard matches zero or more *known* characters, but it never matches a `NULL`. Rows with `NULL` are always excluded by `LIKE "%"`.',
        '2. **`"" LIKE "%"` evaluates to `TRUE`**: An empty string has 0 characters, so `%` (which matches zero or more characters) matches it successfully.',
        '3. **Whitespace Sensitivity**: `"  admin  " LIKE "admin"` is `FALSE`. Trailing or leading spaces are significant in SQL strings. Use `TRIM(column)` when matching user inputs.',
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm046-l03-predict-filter',
    title: 'Tracing Edge-Case Rows Through a Filter Pipeline',
    context: 'A student assessment scoring script is auditing anomalous test entries.',
    scenario: 'Given 5 edge-case student score records, predict the exact rows returned by a query with combined logical conditions.',
    steps: [
      {
        stepNumber: 1,
        title: 'Inspect sample dataset',
        action: 'Review rows',
        explanation: 'Row 1: (id: 1, name: "Alice", score: 85, extra_credit: 5). Row 2: (id: 2, name: "Bob", score: 70, extra_credit: NULL). Row 3: (id: 3, name: "Carol", score: NULL, extra_credit: 10). Row 4: (id: 4, name: "David", score: 95, extra_credit: 0). Row 5: (id: 5, name: "Eve", score: 70, extra_credit: 0).',
        codeOrStructure: 'students(id, name, score, extra_credit)',
        expectedOutcome: '5 distinct test cases identified',
      },
      {
        stepNumber: 2,
        title: 'Evaluate predicate: WHERE score BETWEEN 70 AND 90 AND extra_credit > 0',
        action: 'Test each row against the conditions',
        explanation: 'Row 1 (Alice): 85 is in [70, 90] (TRUE), 5 > 0 (TRUE) -> MATCH. Row 2 (Bob): 70 is in [70, 90] (TRUE), but NULL > 0 is UNKNOWN -> DISCARDED. Row 3 (Carol): NULL between 70 and 90 is UNKNOWN -> DISCARDED. Row 4 (David): 95 is > 90 -> DISCARDED. Row 5 (Eve): 70 is in [70, 90] (TRUE), but 0 > 0 is FALSE -> DISCARDED.',
        codeOrStructure: 'WHERE score BETWEEN 70 AND 90 AND extra_credit > 0',
        expectedOutcome: 'Exactly 1 row matches: Alice (id: 1)',
      },
      {
        stepNumber: 3,
        title: 'Verify with SQL test runner',
        action: 'Execute query in isolated database',
        explanation: 'The query returns exactly Alice; all other boundary and NULL cases are safely handled.',
        codeOrStructure: 'SELECT name FROM students WHERE score BETWEEN 70 AND 90 AND extra_credit > 0;',
        expectedOutcome: 'Result: ["Alice"]',
      },
    ],
    takeaway: 'Systematically evaluate each term in compound predicates under three-valued logic.',
  },

  misconceptions: [
    {
      id: 'misc-cm046-l03-not-in-empty-subquery',
      misconception: 'x NOT IN (SELECT col FROM empty_table) returns FALSE because the subquery is empty.',
      reality: 'If the subquery returns 0 rows (empty set), x NOT IN (empty) evaluates to TRUE for all non-null values of x, returning all rows.',
      whyItMatters: 'Confusing an empty subquery (which returns TRUE for NOT IN) with a subquery containing a NULL (which returns UNKNOWN) leads to inverted query expectations.',
    },
    {
      id: 'misc-cm046-l03-between-inverted',
      misconception: 'x BETWEEN 100 AND 50 works automatically because SQL knows 50 is the lower number.',
      reality: 'SQL evaluates BETWEEN strictly as x >= low AND x <= high. If low > high, the condition is mathematically impossible and always produces 0 rows.',
      whyItMatters: 'Dynamically generating BETWEEN clauses with un-ordered user inputs causes queries to silently return empty results.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm046-l03',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Predicting NOT IN Output with NULLs',
    prompt:
      'Consider the following two tables in a university database:\n\n`courses`:\n| course_code |\n|---|\n| "CS101" |\n| "CS102" |\n| "CS103" |\n\n`cancelled_courses`:\n| code |\n|---|\n| "CS102" |\n| NULL |\n\nWhat is the result of running the following query?\n\n```sql\nSELECT course_code\nFROM courses\nWHERE course_code NOT IN (SELECT code FROM cancelled_courses);\n```',
    options: [
      {
        id: 'opt-a',
        text: 'It returns `"CS101"` and `"CS103"`.',
        isCorrect: false,
        explanation: 'Incorrect: Because cancelled_courses contains a NULL, the NOT IN evaluation becomes UNKNOWN for all rows, returning 0 rows!',
      },
      {
        id: 'opt-b',
        text: 'It returns 0 rows (an empty result set).',
        isCorrect: true,
        explanation:
          'Correct! The subquery returns `("CS102", NULL)`. For "CS102", SQL checks `"CS102" != "CS102" AND "CS102" != NULL`, which is `FALSE AND UNKNOWN -> FALSE`. For non-matching courses like "CS101", SQL checks `"CS101" != "CS102" AND "CS101" != NULL`, which is `TRUE AND UNKNOWN -> UNKNOWN`. Because WHERE requires TRUE to keep a row, both FALSE and UNKNOWN are excluded, returning 0 rows!',
      },
      {
        id: 'opt-c',
        text: 'It returns `"CS101"`, `"CS102"`, and `"CS103"`.',
        isCorrect: false,
        explanation: 'Incorrect: The query does not return all rows.',
      },
      {
        id: 'opt-d',
        text: 'It raises a runtime syntax error because NULL cannot appear in a subquery.',
        isCorrect: false,
        explanation: 'Incorrect: Having a NULL in a subquery is completely valid SQL syntax; it simply causes the logical condition to evaluate to UNKNOWN.',
      },
    ],
    hint: 'Remember the NOT IN NULL catastrophe: what happens when ANY term in a series of AND conditions evaluates to UNKNOWN?',
    evidenceNote: 'Verifies comprehension of the NOT IN NULL trap under three-valued logic.',
    version: '1.0.0',
    answerKeyRevision: 'cm046l03-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm046-l03',
    title: 'Independent Practice: Defensive Date Range and String Querying',
    scenario:
      'You are building a reporting query for an e-commerce platform. You must select all orders that occurred in March 2026 (from March 1st 00:00:00 up to and including the very last millisecond of March 31st). Orders are timestamped in an ISO column `created_at` (e.g. "2026-03-15 14:22:00"). Furthermore, only orders where `promo_code` is NOT equal to "TEST" must be included, BUT orders where `promo_code` is NULL (no code used) MUST be preserved.',
    prompt:
      'Which query correctly handles both the timestamp boundary and the nullable string condition without dropping records?',
    options: [
      {
        id: 'p-opt-a',
        text: '```sql\nSELECT order_id, total_amount, promo_code\nFROM orders\nWHERE created_at >= "2026-03-01"\n  AND created_at < "2026-04-01"\n  AND (promo_code != "TEST" OR promo_code IS NULL);\n```',
        isCorrect: true,
        explanation:
          'Correct! The date filter uses a half-open interval `[2026-03-01, 2026-04-01)` capturing all timestamps in March. The string condition explicitly accounts for three-valued logic by including `OR promo_code IS NULL`, ensuring orders without promo codes are preserved.',
      },
      {
        id: 'p-opt-b',
        text: '```sql\nSELECT order_id, total_amount, promo_code\nFROM orders\nWHERE created_at BETWEEN "2026-03-01" AND "2026-03-31"\n  AND promo_code != "TEST";\n```',
        isCorrect: false,
        explanation: 'Incorrect: `promo_code != "TEST"` evaluates to UNKNOWN for all orders with NULL promo codes, silently discarding them! Also misses orders on March 31st occurring after 00:00:00.',
      },
      {
        id: 'p-opt-c',
        text: '```sql\nSELECT order_id, total_amount, promo_code\nFROM orders\nWHERE created_at LIKE "2026-03%"\n  AND promo_code NOT IN ("TEST");\n```',
        isCorrect: false,
        explanation: 'Incorrect: `promo_code NOT IN ("TEST")` evaluates to UNKNOWN when promo_code is NULL, discarding all customers who used no code.',
      },
      {
        id: 'p-opt-d',
        text: '```sql\nSELECT order_id, total_amount, promo_code\nFROM orders\nWHERE created_at >= "2026-03-01"\n  AND created_at <= "2026-04-01"\n  AND promo_code IS NOT "TEST";\n```',
        isCorrect: false,
        explanation: 'Incorrect: Uses `<= "2026-04-01"` which erroneously includes orders placed at midnight on April 1st.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Implements half-open date interval [2026-03-01, 2026-04-01) for timestamps.',
        'Protects nullable columns in inequality filters with explicit OR ... IS NULL.',
        'Prevents silent exclusion of edge-case boundary records.',
      ],
      evidenceMethod: 'SQL predicate boundary and three-valued logic evaluation',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies defensive handling of datetime boundaries and nullable column comparisons in SQL.',
  },

  recap: {
    summaryPoints: [
      'A single NULL in a NOT IN list prevents the predicate from ever evaluating to TRUE (matching rows evaluate to FALSE and non-matching rows evaluate to UNKNOWN); use NOT EXISTS instead.',
      'BETWEEN is strictly inclusive of both endpoints (a <= x <= b) and requires low <= high.',
      'For timestamps, use half-open intervals [start, end) rather than BETWEEN to avoid missing end-of-day records.',
      'When filtering with != on nullable columns, always include OR column IS NULL to prevent accidental row exclusion.',
    ],
    deliberatePracticePrompt:
      'Create a table with 3 rows: NULL, "admin", and "user". Run SELECT * WHERE col != "admin". Observe why NULL is missing, then rewrite it with OR col IS NULL.',
    nextSuggestedOutcome: {
      id: 'CM-047-L01',
      title: 'Build joins and predict row multiplication',
      status: 'Planned Outcome',
    },
  },
}
