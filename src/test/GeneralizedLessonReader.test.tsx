import { describe, expect, it } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { LessonReader } from '../components/lesson/LessonReader'
import { ThemeProvider } from '../context/ThemeContext'
import { getProgressRepository } from '../storage'
import type { LessonDefinition } from '../types/lesson'

const SAMPLE_PYTHON_LESSON: LessonDefinition = {
  metadata: {
    id: 'CM-019-L01',
    moduleId: 'CM-019',
    moduleTitle: 'Python variables and types',
    competencyId: 'PRG-01',
    competencyTitle: 'Assign variables and inspect data types in Python',
    title: 'Python Variables and Memory Binding',
    family: 'Programming',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '20 minutes',
    prerequisites: [
      {
        id: 'CM-001-L01',
        title: 'Files and folders literacy',
        status: 'satisfied',
      },
    ],
    learningObjectives: [
      'Understand how Python variables bind names to objects in memory.',
      'Differentiate primitive integers, floats, strings, and booleans.',
      'Trace variable reassignment step by step without mutating original integers.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.2.0',
    contentRevision: 'rev-py-019-a',
    qaStatus: 'technically_checked',
    lastReviewed: '2026-11-03',
    author: 'PlacementOS Team',
    license: 'CC-BY-4.0',
    references: [
      {
        title: 'Official Python Documentation: Data model',
        url: 'https://docs.python.org/3/reference/datamodel.html',
        note: 'Objects, values and types in Python.',
      },
    ],
  },
  why: {
    context: 'Every program needs to store and transform values in memory.',
    importance: 'Understanding how variables bind to memory values prevents subtle aliasing bugs.',
    successCriteria: [
      'Assign variables of different types.',
      'Predict output of variable reassignments.',
    ],
  },
  beforeYouBegin: {
    assumedKnowledge: ['Basic terminal and editor navigation.'],
    reassurance: 'We build directly from first principles with clear visual traces.',
  },
  sections: [
    {
      id: 'sec-python-variables',
      title: '1. Variables as Named References',
      lead: 'In Python, variables are labels attached to objects, not fixed memory boxes.',
      paragraphs: [
        'When you write x = 42, Python creates an integer object 42 in memory and binds the label x to it.',
      ],
      codeBlocks: [
        {
          language: 'python',
          caption: 'Variable assignment and reassignment',
          code: 'x = 10\ny = x\nx = 20\nprint("y =", y)',
          expectedOutput: 'y = 10',
          traceTable: [
            {
              step: 1,
              line: 1,
              variables: { x: '10' },
              explanation: 'Create integer 10; bind name x to 10.',
            },
            {
              step: 2,
              line: 2,
              variables: { x: '10', y: '10' },
              explanation: 'Bind name y to the object currently referenced by x (10).',
            },
            {
              step: 3,
              line: 3,
              variables: { x: '20', y: '10' },
              explanation: 'Create integer 20; rebind x to 20. y still points to 10.',
            },
          ],
        },
      ],
      tables: [
        {
          id: 'tbl-types',
          caption: 'Fundamental Python Primitive Types',
          headers: ['Type Name', 'Example Literal', 'Mutability', 'Typical Use'],
          rows: [
            ['int', '42', 'Immutable', 'Counting, discrete quantities'],
            ['float', '3.14159', 'Immutable', 'Measurements, continuous values'],
            ['str', '"hello"', 'Immutable', 'Textual data, identifiers'],
            ['bool', 'True', 'Immutable', 'Logic conditions, flags'],
          ],
        },
      ],
      sqlExamples: [
        {
          id: 'sql-variable-storage',
          title: 'Database Representation of User Variables',
          seedTable: {
            tableName: 'learner_state',
            columns: ['var_id', 'var_name', 'var_type', 'val_str'],
            rows: [
              [1, 'x', 'int', '20'],
              [2, 'y', 'int', '10'],
            ],
          },
          query: 'SELECT var_name, val_str FROM learner_state WHERE var_type = "int";',
          expectedResult: {
            columns: ['var_name', 'val_str'],
            rows: [
              ['x', '20'],
              ['y', '10'],
            ],
          },
          explanation: 'Queries integer variables currently bound in the session ledger.',
        },
      ],
      mathExpressions: [
        {
          id: 'math-complexity',
          title: 'Pointer Lookup Time Complexity',
          expression: 'T(lookup) = O(1)',
          ariaLabel: 'Time complexity of variable pointer lookup is Big-O of 1 (constant time)',
          explanation: 'Hash table name lookup operates in constant amortized time.',
        },
      ],
    },
  ],
  // Note: diagram is intentionally omitted to verify optional diagram handling!
  misconceptions: [
    {
      id: 'misc-py-boxes',
      misconception: 'Variables are physical boxes where numbers get stored inside.',
      reality: 'Variables are reference tags pointing to objects elsewhere in memory.',
      whyItMatters: 'Thinking of variables as boxes causes confusion when multiple names refer to the same list or dictionary.',
    },
  ],
  guidedCheck: {
    id: 'chk-py-reassignment',
    type: 'multiple-choice',
    version: '1.2.0',
    answerKeyRevision: '2026-11-03',
    title: 'Guided Understanding Check: Variable Binding Trace',
    prompt: 'After running x = [1, 2]; y = x; y.append(3), what does x evaluate to?',
    options: [
      {
        id: 'opt-a',
        text: '[1, 2]',
        isCorrect: false,
        explanation: 'Incorrect: Because lists are mutable and both x and y reference the same list object in memory, mutating through y alters the object x points to.',
      },
      {
        id: 'opt-b',
        text: '[1, 2, 3]',
        isCorrect: true,
        explanation: 'Correct! Both x and y point to the identical list object in heap memory.',
      },
    ],
    hint: 'Do x and y refer to two distinct list copies, or the same shared object?',
    evidenceNote: 'Formative Python reference check.',
  },
  independentPractice: {
    id: 'prac-py-reassignment',
    title: 'Independent Practice: Primitive vs Object Binding',
    version: '1.2.0',
    rubricRevision: '2026-11-03',
    scenario: 'Consider a snippet with integer reassignments vs list modifications.',
    prompt: 'Which data type creates a new object on arithmetic reassignment?',
    options: [
      {
        id: 'p-opt-a',
        text: 'Integer (int)',
        isCorrect: true,
        explanation: 'Correct! Integers are immutable in Python; a += 1 binds a to a new integer object.',
      },
      {
        id: 'p-opt-b',
        text: 'List (list)',
        isCorrect: false,
        explanation: 'Lists are mutable in Python.',
      },
    ],
    rubric: {
      observableCriteria: ['Distinguishes immutability of primitives from mutability of collections.'],
      evidenceMethod: 'Multiple-choice transfer check',
      targetDepth: 'Conceptual foundation',
    },
    evidenceNote: 'Practice check for Python immutability.',
  },
  recap: {
    summaryPoints: [
      'Variables bind names to objects.',
      'Immutable types (int, float, str) do not change in-place.',
    ],
    deliberatePracticePrompt: 'Open Python in your terminal and test id(x) before and after reassignment.',
    nextSuggestedOutcome: {
      id: 'CM-019-L02',
      title: 'Python control flow: conditionals and loops',
      status: 'Upcoming',
    },
  },
}

describe('Generalized Lesson Reader (M4 Task 01)', () => {
  it('1. dynamically renders custom lesson title and breadcrumbs without hardcoded file-literacy text', () => {
    render(
      <ThemeProvider>
        <LessonReader lesson={SAMPLE_PYTHON_LESSON} />
      </ThemeProvider>
    )

    // Heading 1 renders the dynamic lesson title
    expect(
      screen.getByRole('heading', { level: 1, name: 'Python Variables and Memory Binding' })
    ).toBeInTheDocument()

    // Breadcrumb displays dynamic lesson title
    const breadcrumb = screen.getByRole('navigation', { name: /breadcrumb/i })
    expect(breadcrumb).toHaveTextContent('Python Variables and Memory Binding')
    expect(breadcrumb).toHaveTextContent('Python variables and types')

    // Overview list renders the 3 learning objectives dynamically
    expect(
      screen.getByText(/Understand how Python variables bind names to objects in memory/i)
    ).toBeInTheDocument()
    expect(
      screen.getByText(/Trace variable reassignment step by step without mutating original integers/i)
    ).toBeInTheDocument()
  })

  it('2. dynamically generates table of contents and safely omits missing diagram section', () => {
    render(
      <ThemeProvider>
        <LessonReader lesson={SAMPLE_PYTHON_LESSON} />
      </ThemeProvider>
    )

    // No Diagram link in TOC since SAMPLE_PYTHON_LESSON has no diagram
    const toc = screen.getByRole('complementary', { name: /Lesson outline navigation/i })
    expect(toc).not.toHaveTextContent('Directory Diagram')
    expect(toc).not.toHaveTextContent('Diagram Schematic')

    // Present sections are rendered in TOC
    expect(toc).toHaveTextContent('Lesson Overview')
    expect(toc).toHaveTextContent('Core Concepts')
    expect(toc).toHaveTextContent('Knowledge Check')
    expect(toc).toHaveTextContent('Assignment')
  })

  it('3. renders code blocks, expected output, and variable execution trace tables', () => {
    render(
      <ThemeProvider>
        <LessonReader lesson={SAMPLE_PYTHON_LESSON} />
      </ThemeProvider>
    )

    // Code example header & snippet
    expect(screen.getByText('PYTHON')).toBeInTheDocument()
    expect(screen.getByText('Variable assignment and reassignment')).toBeInTheDocument()
    expect(screen.getAllByText(/y = x/i).length).toBeGreaterThanOrEqual(1)

    // Expected output box
    expect(screen.getByText('Expected Output:')).toBeInTheDocument()
    expect(screen.getByText('y = 10')).toBeInTheDocument()

    // Execution trace table
    const traceTable = screen.getByRole('table', { name: /Execution Trace & Variable States/i })
    expect(traceTable).toBeInTheDocument()
    expect(screen.getByText('Create integer 10; bind name x to 10.')).toBeInTheDocument()
    expect(screen.getByText('Bind name y to the object currently referenced by x (10).')).toBeInTheDocument()
  })

  it('4. renders accessible data tables with semantic caption, headers, and rows', () => {
    render(
      <ThemeProvider>
        <LessonReader lesson={SAMPLE_PYTHON_LESSON} />
      </ThemeProvider>
    )

    const table = screen.getByRole('table', { name: /Fundamental Python Primitive Types/i })
    expect(table).toBeInTheDocument()
    expect(screen.getByText('Example Literal')).toBeInTheDocument()
    expect(screen.getByText('3.14159')).toBeInTheDocument()
  })

  it('5. renders SQL query example blocks with seed tables and expected result grids', () => {
    render(
      <ThemeProvider>
        <LessonReader lesson={SAMPLE_PYTHON_LESSON} />
      </ThemeProvider>
    )

    expect(screen.getByText('Database Representation of User Variables')).toBeInTheDocument()
    expect(screen.getByText(/SELECT var_name, val_str FROM learner_state/i)).toBeInTheDocument()
    expect(screen.getByText('Result Set (2 rows):')).toBeInTheDocument()
  })

  it('6. renders mathematical expressions with accessible aria-label', () => {
    render(
      <ThemeProvider>
        <LessonReader lesson={SAMPLE_PYTHON_LESSON} />
      </ThemeProvider>
    )

    const mathBlock = screen.getByRole('math', {
      name: /Time complexity of variable pointer lookup is Big-O of 1/i,
    })
    expect(mathBlock).toBeInTheDocument()
    expect(mathBlock).toHaveTextContent('T(lookup) = O(1)')
  })

  it('7. passes contentVersion and exerciseVersion to progress storage when submitting practice', async () => {
    render(
      <ThemeProvider>
        <LessonReader lesson={SAMPLE_PYTHON_LESSON} />
      </ThemeProvider>
    )

    const repo = getProgressRepository()
    const checkBtn = screen.getByRole('button', { name: /Check Answer/i })

    // Select correct option
    const correctLabel = screen.getByText(/\[1, 2, 3\]/i)
    fireEvent.click(correctLabel)
    expect(checkBtn).toBeEnabled()
    fireEvent.click(checkBtn)

    await waitFor(async () => {
      const attempts = await repo.getAttemptsForLesson('CM-019-L01')
      expect(attempts.length).toBeGreaterThan(0)
      const lastAttempt = attempts[attempts.length - 1]
      expect(lastAttempt.contentVersion).toBe('1.2.0')
      expect(lastAttempt.exerciseVersion).toBe('1.2.0')
      expect(lastAttempt.answerKeyRevision).toBe('2026-11-03')
      expect(lastAttempt.isCorrect).toBe(true)
    })
  })
})
