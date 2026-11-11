import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM046_L02: LessonDefinition = {
  metadata: {
    id: 'CM-046-L02',
    moduleId: 'CM-046',
    moduleTitle: 'SQL foundations',
    competencyId: 'CS-08',
    competencyTitle: 'Handle NULL, ordering and limiting results',
    title: 'SQL Foundations: NULL Semantics, Result Ordering, and Pagination',
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-046-L01',
        title: 'Writing SELECT and WHERE Queries on Prepared Data',
        status: 'satisfied',
        detail: 'Basic SELECT and WHERE query construction.',
      },
      {
        id: 'CM-045-L02',
        title: 'Relational Integrity: NULL Values and Referential Constraints',
        status: 'satisfied',
        detail: 'Three-valued logic and NULL concept.',
      },
    ],
    learningObjectives: [
      'Apply ORDER BY with ASC and DESC to establish deterministic result ordering.',
      'Explain how NULL values are sorted across different database engines and control placement with NULLS FIRST / NULLS LAST.',
      'Implement stable multi-column ordering to prevent non-deterministic row ordering when tie values exist.',
      'Use LIMIT and OFFSET to paginate large query result sets safely.',
      'Explain why paginating without an explicit, unique ORDER BY clause leads to skipping or repeating rows.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm046l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-046-L02',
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
        note: 'Specification for SQL ORDER BY clause, collation ordering, and cursor-based pagination.',
      },
      {
        title: 'SQLite Documentation: Query Syntax — ORDER BY, LIMIT, and OFFSET',
        url: 'https://www.sqlite.org/lang_select.html#orderby',
        note: 'Comprehensive reference for sorting rules, NULL ordering, and LIMIT clause semantics in SQLite.',
      },
    ],
  },

  epigraph: {
    quote: 'Without an ORDER BY clause, the order of rows returned by a SQL query is completely undefined.',
    citation: 'SQL Standard Specification Maxim',
  },

  why: {
    context:
      'Applications rarely display entire tables at once. User interfaces display ordered leaderboards, top-selling products, or paginated lists (e.g. 20 items per page). SQL provides the ORDER BY, LIMIT, and OFFSET clauses to control exactly which rows appear and in what sequence.',
    importance:
      'Failing to specify an ORDER BY clause or sorting on columns with ties when using LIMIT/OFFSET results in flickering data where users see the same record twice on different pages or miss records completely.',
    successCriteria: [
      'Write queries that sort records in ascending (`ASC`) and descending (`DESC`) order.',
      'Ensure deterministic ordering by adding a tie-breaker column (e.g. primary key) to ORDER BY.',
      'Construct paginated queries using LIMIT and OFFSET.',
      'Correctly predict the position of NULL values in sorted result sets.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic SELECT, FROM, and WHERE clauses in SQL.',
      'Concept of relational tables as unordered collections of rows.',
    ],
    reassurance:
      'Ordering and pagination in SQL work very similarly to sorting a table in a spreadsheet. We will explore how to sort numbers, text, and missing values predictably.',
  },

  sections: [
    {
      id: 'sec-ordering-results',
      title: '1. Sorting Query Results with ORDER BY',
      lead: 'Relational databases store rows without intrinsic order; you must explicitly request sorting.',
      paragraphs: [
        'A table in a relational database is an unordered mathematical set. When you execute `SELECT * FROM students;`, the database engine returns rows in whatever sequence happens to be most efficient at that moment.',
        'To guarantee that results appear in a specific sequence, append an **`ORDER BY`** clause:',
        '- **`ASC` (Ascending)**: The default. Numbers sort from lowest to highest (`1, 2, 3`); text sorts alphabetically (`A` to `Z`).',
        '- **`DESC` (Descending)**: Reverses the sequence. Numbers sort highest to lowest (`100, 90, 80`); text sorts reverse-alphabetically (`Z` to `A`).',
        'You can sort by multiple columns by separating them with commas. The database sorts by the first column; if two rows have identical values (a tie), it uses the second column to break the tie.',
      ],
      codeBlocks: [
        {
          language: 'sql',
          code: `-- Sort applicants by GPA descending; break ties by graduation year ascending:
SELECT applicant_id, full_name, gpa, grad_year
FROM applicants
ORDER BY gpa DESC, grad_year ASC;`,
          caption: 'Multi-column ordering with explicit sort directions.',
        },
      ],
    },
    {
      id: 'sec-sorting-nulls',
      title: '2. How NULLs Behave in ORDER BY',
      lead: 'Different SQL dialects have different defaults for sorting NULLs, but modern SQL provides explicit control.',
      paragraphs: [
        'Because `NULL` represents an unknown value, where should it appear when sorting numbers from 0 to 100?',
        '- In **SQLite** and **PostgreSQL**, `NULL` values are considered "smaller" than any known value by default. When sorting `ASC`, `NULL`s appear first. When sorting `DESC`, `NULL`s appear last.',
        '- In **MySQL** and **SQL Server**, `NULL`s are also treated as lowest by default.',
        '- In **Oracle**, `NULL`s are considered "larger" than all known values by default.',
        'To prevent dialect-dependent surprises and write portable SQL, modern SQL standard engines support explicit modifiers: **`NULLS FIRST`** and **`NULLS LAST`**:',
      ],
      codeBlocks: [
        {
          language: 'sql',
          code: `-- Explicitly ensure applicants without test scores appear at the very end:
SELECT applicant_id, full_name, test_score
FROM applicants
ORDER BY test_score DESC NULLS LAST;

-- In engines without NULLS FIRST/LAST support, use a CASE expression:
SELECT applicant_id, full_name, test_score
FROM applicants
ORDER BY CASE WHEN test_score IS NULL THEN 1 ELSE 0 END, test_score DESC;`,
          caption: 'Controlling NULL positioning with NULLS LAST and CASE expressions.',
        },
      ],
    },
    {
      id: 'sec-limit-offset-pagination',
      title: '3. Limiting Results and Pagination (LIMIT & OFFSET)',
      lead: 'LIMIT restricts the total row count; OFFSET skips a specified number of initial rows.',
      paragraphs: [
        'Web and mobile applications rarely display 10,000 records at once. Instead, they fetch data in pages (e.g. 10 rows per page):',
        '- **`LIMIT n`**: Tells the database to return at most `n` rows.',
        '- **`OFFSET m`**: Tells the database to skip the first `m` rows before beginning to return results.',
        '**Formula for Page Pagination**:',
        'For page number $P$ (1-indexed) and page size $S$:',
        '$$\\text{LIMIT } S \\quad \\text{OFFSET } (P - 1) \\times S$$',
        'For example, Page 1 of 10 items: `LIMIT 10 OFFSET 0`. Page 2: `LIMIT 10 OFFSET 10`. Page 3: `LIMIT 10 OFFSET 20`.',
      ],
      callout: {
        type: 'warning',
        title: 'The Deterministic Pagination Invariant',
        content:
          'NEVER use LIMIT and OFFSET without an ORDER BY clause containing a unique column (such as the primary key). If rows can tie in the ORDER BY clause, the database may order tied rows differently on subsequent page requests, causing items to appear twice or disappear between page loads.',
      },
      codeBlocks: [
        {
          language: 'sql',
          code: `-- Fetch Page 2 of top-scoring students (10 students per page):
-- Note the inclusion of student_id to guarantee a 100% deterministic tie-breaker!
SELECT student_id, full_name, score
FROM student_rankings
ORDER BY score DESC, student_id ASC
LIMIT 10 OFFSET 10;`,
          caption: 'Deterministic pagination using LIMIT, OFFSET, and a primary key tie-breaker.',
        },
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm046-l02-pagination-bug',
    title: 'Diagnosing and Fixing the "Skipping Row" Pagination Bug',
    context: 'Users on a hiring portal complain that candidate #45 is sometimes missed when clicking from Page 1 to Page 2.',
    scenario: 'Investigate the backend query and fix non-deterministic pagination caused by ties in the sort column.',
    steps: [
      {
        stepNumber: 1,
        title: 'Inspect the existing query',
        action: 'Review backend SQL',
        explanation: 'The query was: SELECT id, name, score FROM candidates ORDER BY score DESC LIMIT 10 OFFSET 0 (Page 1) and LIMIT 10 OFFSET 10 (Page 2).',
        codeOrStructure: 'SELECT id, name, score FROM candidates ORDER BY score DESC LIMIT 10 OFFSET 0;',
        expectedOutcome: 'Multiple candidates share the exact score of 88 at rows 9, 10, 11, and 12',
      },
      {
        stepNumber: 2,
        title: 'Identify non-deterministic tie ordering',
        action: 'Analyze query execution plan',
        explanation: 'Because 4 candidates tie at score 88, the database does not guarantee their relative order between the Page 1 query and Page 2 query. Candidate #45 was at row 10 in query 1, but moved to row 9 in query 2, being skipped entirely!',
        codeOrStructure: 'Tie on score = 88 without secondary sort column',
        expectedOutcome: 'Identified missing tie-breaker column',
      },
      {
        stepNumber: 3,
        title: 'Add primary key tie-breaker',
        action: 'Update ORDER BY clause',
        explanation: 'Appending id ASC guarantees every row has a strictly unique sort key. Order is now 100% reproducible across queries.',
        codeOrStructure: 'ORDER BY score DESC, id ASC',
        expectedOutcome: 'Candidate #45 is reliably returned; zero duplicate or skipped rows',
      },
    ],
    takeaway: 'Always include the primary key as the final column in your ORDER BY clause when paginating.',
  },

  misconceptions: [
    {
      id: 'misc-cm046-l02-offset-performance',
      misconception: 'OFFSET 1000000 is just as fast as OFFSET 10 because the database jumps straight to that row.',
      reality: 'With OFFSET m, the database must still scan and discard m rows before returning the first row. For very large datasets, keyset pagination (WHERE id > last_seen_id ORDER BY id LIMIT n) is preferred over large offsets.',
      whyItMatters: 'Using high OFFSET values on millions of rows causes severe database CPU and I/O bottlenecks.',
    },
    {
      id: 'misc-cm046-l02-limit-without-orderby',
      misconception: 'SELECT * FROM table LIMIT 1 returns the first row that was inserted into the table.',
      reality: 'Relational tables are unordered. Without ORDER BY, LIMIT 1 returns an arbitrary row.',
      whyItMatters: 'Relying on LIMIT 1 to find the "first" or "latest" record produces incorrect results when rows are reorganized on disk.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm046-l02',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Predicting Sort and Pagination Output',
    prompt:
      'Consider the following table `products`:\n\n| id | name | price |\n|---|---|---|\n| 1 | Keyboard | 50.00 |\n| 2 | Mouse | 25.00 |\n| 3 | Monitor | 250.00 |\n| 4 | Cable | 10.00 |\n| 5 | Desk | 250.00 |\n\nWhat are the `id` values of the rows returned by the following query, in exact order?\n\n```sql\nSELECT id, name, price\nFROM products\nORDER BY price DESC, id ASC\nLIMIT 2 OFFSET 1;\n```',
    options: [
      {
        id: 'opt-a',
        text: '`id = 3`, then `id = 5`',
        isCorrect: false,
        explanation: 'Incorrect: Those are rows at offset 0 (rows 1 and 2 of the sorted list), not offset 1.',
      },
      {
        id: 'opt-b',
        text: '`id = 5`, then `id = 1`',
        isCorrect: true,
        explanation:
          'Correct! The full sorted order by price DESC, id ASC is: Row 1 (id=3, price=250), Row 2 (id=5, price=250, tie broken by id ASC), Row 3 (id=1, price=50), Row 4 (id=2, price=25), Row 5 (id=4, price=10). OFFSET 1 skips Row 1, and LIMIT 2 returns Row 2 (id=5) and Row 3 (id=1).',
      },
      {
        id: 'opt-c',
        text: '`id = 1`, then `id = 2`',
        isCorrect: false,
        explanation: 'Incorrect: This skips both items priced at 250.00.',
      },
      {
        id: 'opt-d',
        text: '`id = 4`, then `id = 2`',
        isCorrect: false,
        explanation: 'Incorrect: That would be the order if sorting by price ASC, not DESC.',
      },
    ],
    hint: 'First sort all 5 rows by price DESC (highest first), breaking ties with id ASC. Then skip the first 1 row (OFFSET 1) and take the next 2 rows (LIMIT 2).',
    evidenceNote: 'Verifies mastery of multi-column ordering, tie-breaking, and LIMIT/OFFSET calculation.',
    version: '1.0.0',
    answerKeyRevision: 'cm046l02-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm046-l02',
    title: 'Independent Practice: Implementing Safe Backend Pagination',
    scenario:
      'You are developing an API endpoint `/api/jobs` for a job board. The user requests Page 3 with a page size of 20 jobs per page. Jobs must be ordered from newest to oldest (`posted_at` descending). If two jobs were posted at the exact same timestamp, order them by `job_id` descending.',
    prompt:
      'Which query correctly implements this pagination request with deterministic tie-breaking?',
    options: [
      {
        id: 'p-opt-a',
        text: '```sql\nSELECT job_id, title, company, posted_at\nFROM jobs\nORDER BY posted_at DESC, job_id DESC\nLIMIT 20 OFFSET 40;\n```',
        isCorrect: true,
        explanation:
          'Correct! For Page 3 with page size 20, OFFSET is (3 - 1) * 20 = 40, and LIMIT is 20. The ORDER BY clause orders by posted_at DESC and uses the unique primary key job_id DESC as a deterministic tie-breaker.',
      },
      {
        id: 'p-opt-b',
        text: '```sql\nSELECT job_id, title, company, posted_at\nFROM jobs\nORDER BY posted_at DESC\nLIMIT 20 OFFSET 60;\n```',
        isCorrect: false,
        explanation: 'Incorrect: OFFSET 60 is for Page 4, not Page 3! Also omits the primary key tie-breaker.',
      },
      {
        id: 'p-opt-c',
        text: '```sql\nSELECT job_id, title, company, posted_at\nFROM jobs\nLIMIT 20 OFFSET 40;\n```',
        isCorrect: false,
        explanation: 'Incorrect: Omits the ORDER BY clause entirely, resulting in completely random pagination order.',
      },
      {
        id: 'p-opt-d',
        text: '```sql\nSELECT job_id, title, company, posted_at\nFROM jobs\nORDER BY posted_at DESC, job_id DESC\nLIMIT 40 OFFSET 20;\n```',
        isCorrect: false,
        explanation: 'Incorrect: Swaps LIMIT and OFFSET, returning 40 rows instead of 20.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Calculates OFFSET correctly as (page - 1) * page_size = 40.',
        'Sets LIMIT to the requested page size (20).',
        'Includes explicit primary key tie-breaker in ORDER BY for deterministic pagination.',
      ],
      evidenceMethod: 'SQL pagination query calculation and determinism evaluation',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies correct calculation of pagination offsets and deterministic tie-breaker ordering.',
  },

  recap: {
    summaryPoints: [
      'Relational query results have no guaranteed order without an explicit ORDER BY clause.',
      'Use ASC for ascending and DESC for descending sort directions.',
      'Control NULL placement using NULLS FIRST or NULLS LAST (or CASE statements).',
      'For page P with size S, calculate OFFSET as (P - 1) * S.',
      'Always append the primary key to ORDER BY to prevent non-deterministic row hopping across paginated requests.',
    ],
    deliberatePracticePrompt:
      'Write a query on your local test database that selects the top 3 highest scores. Intentionally insert two identical scores and observe how adding a primary key tie-breaker stabilizes the sort order.',
    nextSuggestedOutcome: {
      id: 'CM-046-L03',
      title: 'Predict SQL output for edge-case records',
      status: 'Planned Outcome',
    },
  },
}
