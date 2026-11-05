/**
 * PlacementOS 2.0 - Published Lesson Synchronous Manifest
 *
 * ARCHITECTURAL BOUNDARY:
 * Contains lightweight, synchronously available metadata for all published lessons.
 * This manifest allows navigation components (e.g. LessonView next/prev cards,
 * syllabus lists, study mark indicators) to inspect lesson titles, estimated minutes,
 * and exercise identifiers WITHOUT loading full lesson manuscripts.
 *
 * Full lesson manuscripts must remain asynchronously loaded via loader.ts.
 */

export interface LessonExerciseMeta {
  readonly id: string
  readonly title: string
  readonly kind: 'guided_check' | 'independent_practice'
}

export interface LessonManifestEntry {
  readonly id: string
  readonly moduleId: string
  readonly moduleTitle: string
  readonly competencyId: string
  readonly competencyTitle: string
  readonly title: string
  readonly family: string
  readonly level: string
  readonly estimatedMinutes: number
  readonly estimatedMinutesLabel: string
  readonly contentRevision: string
  readonly exercises: readonly LessonExerciseMeta[]
}

export type LessonMetadataSummary = LessonManifestEntry

export const PUBLISHED_LESSON_IDS = [
  'CM-001-L01',
  'CM-001-L02',
  'CM-001-L03',
  'CM-002-L01',
  'CM-002-L02',
  'CM-002-L03',
  'CM-002-L04',
  'CM-005-L01',
  'CM-009-L01',
  'CM-009-L02',
  'CM-009-L03',
  'CM-009-L04',
  'CM-010-L01',
  'CM-010-L02',
  'CM-010-L03',
  'CM-010-L04',
  'CM-011-L01',
  'CM-017-L01',
  'CM-017-L02',
  'CM-019-L01',
  'CM-019-L02',
  'CM-019-L03',
  'CM-020-L01',
  'CM-020-L02',
  'CM-020-L03',
  'CM-021-L01',
  'CM-021-L02',
  'CM-021-L03',
  'CM-021-L04',
  'CM-022-L01',
  'CM-030-L01',
  'CM-030-L02',
  'CM-030-L03',
  'CM-031-L01',
  'CM-034-L01',
  'CM-034-L02',
  'CM-034-L03',
  'CM-035-L01',
  'CM-035-L02',
  'CM-039-L01',
  'CM-039-L02',
  'CM-039-L03',
  'CM-040-L01',
  'CM-040-L02',
  'CM-040-L03',
  'CM-041-L01',
  'CM-041-L02',
  'CM-041-L03',
  'CM-042-L01',
  'CM-042-L02',
  'CM-042-L03',
  'CM-043-L01',
  'CM-043-L02',
  'CM-043-L03',
  'CM-044-L01',
  'CM-046-L01',
  'CM-056-L01',
  'CM-056-L02',
  'CM-056-L03',
  'CM-057-L01',
  'CM-057-L02',
  'CM-057-L03',
  'CM-058-L01',
  'CM-058-L02',
  'CM-058-L03',
  'CM-059-L01',
  'CM-059-L02',
  'CM-059-L03',
  'CM-060-L01',
  'CM-060-L02',
  'CM-070-L01',
  'CM-070-L02',
  'CM-070-L03',
  'CM-070-L04',
  'CM-071-L01',
  'CM-071-L02',
  'CM-071-L03',
  'CM-071-L04',
  'CM-072-L01',
  'CM-073-L02',
] as const

export type PublishedLessonId = (typeof PUBLISHED_LESSON_IDS)[number]

export const LESSON_MANIFEST: Record<PublishedLessonId, LessonManifestEntry> = {
  'CM-001-L01': {
    "id": "CM-001-L01",
    "moduleId": "CM-001",
    "moduleTitle": "File and device literacy",
    "competencyId": "DIG-01",
    "competencyTitle": "Navigate files folders extensions downloads and safe backups",
    "title": "Files, Folders, and Project Organization",
    "family": "Foundations",
    "level": "Absolute Beginner",
    "estimatedMinutes": 15,
    "estimatedMinutesLabel": "12–15 minutes (estimated)",
    "contentRevision": "m4-a1-cm001l01-v1",
    "exercises": [
      {
        "id": "chk-relative-path",
        "title": "Guided Understanding Check: Navigating Between Folders",
        "kind": "guided_check"
      },
      {
        "id": "prac-multi-level-transfer",
        "title": "Independent Practice: Multi-Level Directory Traversal",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-001-L02': {
    "id": "CM-001-L02",
    "moduleId": "CM-001",
    "moduleTitle": "File and device literacy",
    "competencyId": "DIG-01",
    "competencyTitle": "Navigate files folders extensions downloads and safe backups",
    "title": "Filenames, Extensions, and File Types",
    "family": "Foundations",
    "level": "Absolute Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm001l02-v1",
    "exercises": [
      {
        "id": "chk-cm001-l02",
        "title": "Guided Understanding Check: Identifying Misleading File Types",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm001-l02",
        "title": "Independent Practice: Diagnosing Broken File Conversions",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-001-L03': {
    "id": "CM-001-L03",
    "moduleId": "CM-001",
    "moduleTitle": "File and device literacy",
    "competencyId": "DIG-01",
    "competencyTitle": "Navigate files folders extensions downloads and safe backups",
    "title": "Copy, Rename, and Safe Project Backups",
    "family": "Foundations",
    "level": "Absolute Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm001l03-v1",
    "exercises": [
      {
        "id": "chk-cm001-l03",
        "title": "Guided Understanding Check: Safe Project Backup Practices",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm001-l03",
        "title": "Independent Practice: Diagnosing a Failed Backup and Incomplete Restore",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-002-L01': {
    "id": "CM-002-L01",
    "moduleId": "CM-002",
    "moduleTitle": "Editor, terminal and browser orientation",
    "competencyId": "DIG-02",
    "competencyTitle": "Distinguish editor, shell, runtime and browser",
    "title": "Distinguishing Editor, Shell, Runtime, and Browser",
    "family": "Foundations",
    "level": "Absolute Beginner",
    "estimatedMinutes": 15,
    "estimatedMinutesLabel": "12–15 minutes (estimated)",
    "contentRevision": "m4-a1-cm002l01-v1",
    "exercises": [
      {
        "id": "chk-cm002-l01",
        "title": "Guided Understanding Check: Identifying Error Origins",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm002-l01",
        "title": "Independent Practice: Architecture Classification Challenge",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-002-L02': {
    "id": "CM-002-L02",
    "moduleId": "CM-002",
    "moduleTitle": "Editor, terminal and browser orientation",
    "competencyId": "DIG-02",
    "competencyTitle": "Navigate a folder using an authorized terminal",
    "title": "Navigating Folders in an Authorized Terminal",
    "family": "Foundations",
    "level": "Absolute Beginner",
    "estimatedMinutes": 15,
    "estimatedMinutesLabel": "12–15 minutes (estimated)",
    "contentRevision": "m4-a1-cm002l02-v1",
    "exercises": [
      {
        "id": "chk-cm002-l02",
        "title": "Guided Understanding Check: Ascending Directory Hierarchies",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm002-l02",
        "title": "Independent Practice: Multi-Step Terminal Navigation Audit",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-002-L03': {
    "id": "CM-002-L03",
    "moduleId": "CM-002",
    "moduleTitle": "Editor, terminal and browser orientation",
    "competencyId": "DIG-02",
    "competencyTitle": "Find a file and interpret its absolute and relative paths",
    "title": "Finding Files and Interpreting Absolute vs. Relative Paths",
    "family": "Foundations",
    "level": "Absolute Beginner",
    "estimatedMinutes": 15,
    "estimatedMinutesLabel": "12–15 minutes (estimated)",
    "contentRevision": "m4-a1-cm002l03-v1",
    "exercises": [
      {
        "id": "chk-cm002-l03",
        "title": "Guided Understanding Check: Identifying Absolute vs. Relative Paths",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm002l03-1",
        "title": "Independent Practice: Multi-Level Relative Path Traversal",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-002-L04': {
    "id": "CM-002-L04",
    "moduleId": "CM-002",
    "moduleTitle": "Editor, terminal and browser orientation",
    "competencyId": "DIG-02",
    "competencyTitle": "Inspect a webpage with browser developer tools",
    "title": "Inspecting Webpages with Browser Developer Tools",
    "family": "Foundations",
    "level": "Absolute Beginner",
    "estimatedMinutes": 15,
    "estimatedMinutesLabel": "12–15 minutes (estimated)",
    "contentRevision": "m4-a1-cm002l04-v1",
    "exercises": [
      {
        "id": "chk-cm002-l04",
        "title": "Guided Understanding Check: DevTools Persistence and Refresh Rule",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm002l04-1",
        "title": "Independent Practice: Diagnostic Tab Selection in DevTools",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-005-L01': {
    "id": "CM-005-L01",
    "moduleId": "CM-005",
    "moduleTitle": "Execution tracing and state",
    "competencyId": "LOG-01",
    "competencyTitle": "Trace sequential variable assignments by hand",
    "title": "Tracing Sequential Variable Assignments",
    "family": "Foundations",
    "level": "Absolute Beginner",
    "estimatedMinutes": 15,
    "estimatedMinutesLabel": "12–15 minutes (estimated)",
    "contentRevision": "m4-a1-cm005l01-v1",
    "exercises": [
      {
        "id": "chk-cm005-l01",
        "title": "Guided Understanding Check: Sequential Variable Tracing",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm005-l01",
        "title": "Independent Practice: Multi-Variable State Evolution and Swapping",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-009-L01': {
    "id": "CM-009-L01",
    "moduleId": "CM-009",
    "moduleTitle": "Numeracy and percentages",
    "competencyId": "MATH-01",
    "competencyTitle": "Operate with fractions, signed numbers and decimals",
    "title": "Operations with Fractions, Signed Numbers, and Decimals",
    "family": "Math",
    "level": "Absolute Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm009l01-v1",
    "exercises": [
      {
        "id": "chk-cm009-l01",
        "title": "Guided Understanding Check: Signed Fraction Multiplication",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm009l01-1",
        "title": "Independent Practice: Combined Signed and Fractional Operations",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-009-L02': {
    "id": "CM-009-L02",
    "moduleId": "CM-009",
    "moduleTitle": "Numeracy and percentages",
    "competencyId": "MATH-01",
    "competencyTitle": "Compute and interpret ratios and proportions",
    "title": "Computing and Interpreting Ratios and Proportions",
    "family": "Math",
    "level": "Absolute Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm009l02-v1",
    "exercises": [
      {
        "id": "chk-cm009-l02",
        "title": "Guided Understanding Check: Direct Proportion Scaling",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm009l02-1",
        "title": "Independent Practice: Worker Pool and Inverse Proportions",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-009-L03': {
    "id": "CM-009-L03",
    "moduleId": "CM-009",
    "moduleTitle": "Numeracy and percentages",
    "competencyId": "MATH-01",
    "competencyTitle": "Explain percentage change and percentage points",
    "title": "Percentage Change and Percentage Points",
    "family": "Mathematics",
    "level": "Absolute Beginner",
    "estimatedMinutes": 15,
    "estimatedMinutesLabel": "12–15 minutes (estimated)",
    "contentRevision": "m4-a1-cm009l03-v1",
    "exercises": [
      {
        "id": "chk-cm009-l03",
        "title": "Guided Understanding Check: Pass Rates and Rate Shifts",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm009-l03",
        "title": "Independent Practice: Critical Audit of a Metric Report",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-009-L04': {
    "id": "CM-009-L04",
    "moduleId": "CM-009",
    "moduleTitle": "Numeracy and percentages",
    "competencyId": "MATH-01",
    "competencyTitle": "Convert units and check magnitude",
    "title": "Unit Conversions and Order-of-Magnitude Estimation",
    "family": "Mathematics",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm009l04-v1",
    "exercises": [
      {
        "id": "chk-cm009-l04",
        "title": "Guided Understanding Check: Network Throughput & Unit Cancellation",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm009-l04",
        "title": "Independent Practice: Video Stream Storage Sizing & Order-of-Magnitude Audit",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-010-L01': {
    "id": "CM-010-L01",
    "moduleId": "CM-010",
    "moduleTitle": "Algebra and functions",
    "competencyId": "MATH-02",
    "competencyTitle": "Solve single-variable and simultaneous equations",
    "title": "Solving Linear and Simultaneous Equations in Computational Contexts",
    "family": "Mathematics",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm010l01-v1",
    "exercises": [
      {
        "id": "chk-cm010-l01",
        "title": "Guided Understanding Check: Solving Simultaneous Systems",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm010-l01",
        "title": "Independent Practice: Compute Cluster Job Execution Balancing",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-010-L02': {
    "id": "CM-010-L02",
    "moduleId": "CM-010",
    "moduleTitle": "Algebra and functions",
    "competencyId": "MATH-02",
    "competencyTitle": "Interpret inequalities and their solution ranges",
    "title": "Linear Inequalities and Solution Ranges in Computational Contexts",
    "family": "Mathematics",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm010l02-v1",
    "exercises": [
      {
        "id": "chk-cm010-l02",
        "title": "Guided Understanding Check: Solving with Negative Division",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm010-l02",
        "title": "Independent Practice: API Rate Limit Threshold Analysis",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-010-L03': {
    "id": "CM-010-L03",
    "moduleId": "CM-010",
    "moduleTitle": "Algebra and functions",
    "competencyId": "MATH-02",
    "competencyTitle": "Relate a function table to a graph",
    "title": "Relating Function Tables, Coordinate Geometry, and Graphs",
    "family": "Mathematics",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm010l03-v1",
    "exercises": [
      {
        "id": "chk-cm010-l03",
        "title": "Guided Understanding Check: Identifying Slope from Table Differences",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm010-l03",
        "title": "Independent Practice: Diagnosing Quadratic vs Linear Runtime Tables",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-010-L04': {
    "id": "CM-010-L04",
    "moduleId": "CM-010",
    "moduleTitle": "Algebra and functions",
    "competencyId": "MATH-02",
    "competencyTitle": "Apply algebra to a quantitative word problem",
    "title": "Modeling Quantitative Word Problems with Algebraic Systems",
    "family": "Mathematics",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm010l04-v1",
    "exercises": [
      {
        "id": "chk-cm010-l04",
        "title": "Guided Understanding Check: Ticket Pricing Algebraic Setup",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm010-l04",
        "title": "Independent Practice: Database Connection Allocation",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-011-L01': {
    "id": "CM-011-L01",
    "moduleId": "CM-011",
    "moduleTitle": "Discrete reasoning",
    "competencyId": "MATH-03",
    "competencyTitle": "Represent simple problems using sets and relations",
    "title": "Sets, Subsets, Operations, and Binary Relations in Discrete Reasoning",
    "family": "Math",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm011l01-v1",
    "exercises": [
      {
        "id": "gc-cm011-01",
        "title": "Principle of Inclusion-Exclusion Calculation",
        "kind": "guided_check"
      },
      {
        "id": "ip-cm011-01",
        "title": "Independent Practice: Classifying Relation Properties",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-017-L01': {
    "id": "CM-017-L01",
    "moduleId": "CM-017",
    "moduleTitle": "Program semantics in any chosen language",
    "competencyId": "PROG-01",
    "competencyTitle": "Distinguish values, variables, expressions and state",
    "title": "Distinguishing Values, Variables, Expressions, and State",
    "family": "Programming",
    "level": "Absolute Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm017l01-v1",
    "exercises": [
      {
        "id": "chk-cm017-l01",
        "title": "Guided Understanding Check: Identifying Expressions vs Variables",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm017l01-1",
        "title": "Independent Practice: Program State Trace Analysis",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-017-L02': {
    "id": "CM-017-L02",
    "moduleId": "CM-017",
    "moduleTitle": "Program semantics in any chosen language",
    "competencyId": "PROG-01",
    "competencyTitle": "Trace selection, iteration and function calls in a chosen language",
    "title": "Tracing Control Flow: Selection, Iteration, and the Call Stack",
    "family": "Programming",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm017l02-v1",
    "exercises": [
      {
        "id": "chk-cm017-l02",
        "title": "Guided Understanding Check: Tracing Call Stack and Returns",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm017-l02",
        "title": "Independent Practice: Tracing Loop Execution with Early Exit",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-019-L01': {
    "id": "CM-019-L01",
    "moduleId": "CM-019",
    "moduleTitle": "Python first run and expressions",
    "competencyId": "PROG-PY-01",
    "competencyTitle": "Verify a trusted Python interpreter and run a first script",
    "title": "Verifying a Python Interpreter and Running Your First Script",
    "family": "Python",
    "level": "Absolute Beginner",
    "estimatedMinutes": 15,
    "estimatedMinutesLabel": "12–15 minutes (estimated)",
    "contentRevision": "m4-a1-cm019l01-v1",
    "exercises": [
      {
        "id": "chk-cm019-l01",
        "title": "Guided Understanding Check: Diagnosing Script Execution Failures",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm019-l01",
        "title": "Independent Practice: Multi-Line Execution and Trace Analysis",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-019-L02': {
    "id": "CM-019-L02",
    "moduleId": "CM-019",
    "moduleTitle": "Python first run and expressions",
    "competencyId": "PROG-PY-01",
    "competencyTitle": "Evaluate Python literals, variables and expressions",
    "title": "Evaluating Python Literals, Variables, and Expressions",
    "family": "Python",
    "level": "Absolute Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm019l02-v1",
    "exercises": [
      {
        "id": "chk-cm019-l02",
        "title": "Guided Understanding Check: Python Floor Division Semantics",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm019l02-1",
        "title": "Independent Practice: Multi-Operator Expression Evaluation",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-019-L03': {
    "id": "CM-019-L03",
    "moduleId": "CM-019",
    "moduleTitle": "Python first run and expressions",
    "competencyId": "PROG-PY-01",
    "competencyTitle": "Read console output and distinguish save from run",
    "title": "Reading Console Output and the Edit-Save-Run Lifecycle",
    "family": "Python",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm019l03-v1",
    "exercises": [
      {
        "id": "chk-cm019-l03",
        "title": "Guided Understanding Check: Reading Python Tracebacks",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm019-l03",
        "title": "Independent Practice: Diagnosing Terminal Execution Failure Scenarios",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-020-L01': {
    "id": "CM-020-L01",
    "moduleId": "CM-020",
    "moduleTitle": "Python strings and input",
    "competencyId": "PROG-PY-02",
    "competencyTitle": "Create and transform strings using indexing and methods",
    "title": "Python String Operations: Indexing, Slicing, Immutability, and Methods",
    "family": "Python",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm020l01-v1",
    "exercises": [
      {
        "id": "chk-cm020-l01",
        "title": "Guided Understanding Check: Slicing Indices and Immutability",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm020-l01",
        "title": "Independent Practice: Parsing Log Data and Sanitizing Fields",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-020-L02': {
    "id": "CM-020-L02",
    "moduleId": "CM-020",
    "moduleTitle": "Python strings and input",
    "competencyId": "PROG-PY-02",
    "competencyTitle": "Convert textual input to numbers safely",
    "title": "Safe Numeric Conversion and Input Validation in Python",
    "family": "Python",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm020l02-v1",
    "exercises": [
      {
        "id": "chk-cm020-l02",
        "title": "Guided Understanding Check: Evaluating Type Conversions and isdigit()",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm020-l02",
        "title": "Independent Practice: Implementing a Resilient CSV Number Parser",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-020-L03': {
    "id": "CM-020-L03",
    "moduleId": "CM-020",
    "moduleTitle": "Python strings and input",
    "competencyId": "PROG-PY-02",
    "competencyTitle": "Handle missing and invalid user input",
    "title": "Handling Missing, Empty, and Malformed User Input in Python",
    "family": "Programming",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm020l03-v1",
    "exercises": [
      {
        "id": "chk-cm020-l03",
        "title": "Guided Understanding Check: Whitespace Truthiness and Sanitization",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm020-l03",
        "title": "Independent Practice: Implementing Safe Port Configuration Parser",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-021-L01': {
    "id": "CM-021-L01",
    "moduleId": "CM-021",
    "moduleTitle": "Branches and loops",
    "competencyId": "PROG-PY-03",
    "competencyTitle": "Trace if, elif and else decisions",
    "title": "Tracing Conditional Execution: if, elif, and else Branches in Python",
    "family": "Programming",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm021l01-v1",
    "exercises": [
      {
        "id": "chk-cm021-l01",
        "title": "Guided Understanding Check: Tracing Sequential Branch Execution",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm021-l01",
        "title": "Independent Practice: Diagnosing Masked Condition Bug",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-021-L02': {
    "id": "CM-021-L02",
    "moduleId": "CM-021",
    "moduleTitle": "Branches and loops",
    "competencyId": "PROG-PY-03",
    "competencyTitle": "Implement for loops over bounded collections",
    "title": "Bounded Iteration: Implementing for Loops in Python",
    "family": "Programming",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm021l02-v1",
    "exercises": [
      {
        "id": "chk-cm021-l02",
        "title": "Guided Understanding Check: range() Output Sequence",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm021-l02",
        "title": "Independent Practice: Implementing an Even Number Sum Accumulator",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-021-L03': {
    "id": "CM-021-L03",
    "moduleId": "CM-021",
    "moduleTitle": "Branches and loops",
    "competencyId": "PROG-PY-03",
    "competencyTitle": "Implement while loops and avoid infinite termination errors",
    "title": "Indefinite Iteration: while Loops and Loop Invariants in Python",
    "family": "Programming",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm021l03-v1",
    "exercises": [
      {
        "id": "chk-cm021-l03",
        "title": "Guided Understanding Check: Diagnosing an Infinite Loop",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm021-l03",
        "title": "Independent Practice: Implementing a Sentinel Input Loop",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-021-L04': {
    "id": "CM-021-L04",
    "moduleId": "CM-021",
    "moduleTitle": "Branches and loops",
    "competencyId": "PROG-PY-03",
    "competencyTitle": "Compare nested loop state on small inputs",
    "title": "Tracing Nested Loops: State Matrices, Complexity, and Invariants",
    "family": "Programming",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm021l04-v1",
    "exercises": [
      {
        "id": "chk-cm021-l04",
        "title": "Guided Understanding Check: Total Iteration Count in Nested Loops",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm021-l04",
        "title": "Independent Practice: Tracing Triangular Pair Execution",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-022-L01': {
    "id": "CM-022-L01",
    "moduleId": "CM-022",
    "moduleTitle": "Functions and modular tasks",
    "competencyId": "PROG-PY-04",
    "competencyTitle": "Define functions with parameters and return results",
    "title": "Modular Python Functions: Parameters, Arguments, and Return Values",
    "family": "Programming",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm022l01-v1",
    "exercises": [
      {
        "id": "chk-cm022-l01",
        "title": "Guided Understanding Check: Return vs Print Value",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm022-l01",
        "title": "Independent Practice: Implementing a Clamp Utility Function",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-030-L01': {
    "id": "CM-030-L01",
    "moduleId": "CM-030",
    "moduleTitle": "JavaScript first principles",
    "competencyId": "PROG-JS-01",
    "competencyTitle": "Run JavaScript in a browser developer console",
    "title": "Running JavaScript in the Browser Developer Console",
    "family": "JavaScript",
    "level": "Absolute Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm030l01-v1",
    "exercises": [
      {
        "id": "chk-cm030-l01",
        "title": "Guided Understanding Check: Console Logging and Return Values",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm030l01-1",
        "title": "Independent Practice: Console Variable Declaration and Mutation Trace",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-030-L02': {
    "id": "CM-030-L02",
    "moduleId": "CM-030",
    "moduleTitle": "JavaScript first principles",
    "competencyId": "PROG-JS-01",
    "competencyTitle": "Compare declarations, values and type conversions",
    "title": "JavaScript Declarations, Primitive Types, and Explicit Conversions",
    "family": "JavaScript",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm030l02-v1",
    "exercises": [
      {
        "id": "chk-cm030-l02",
        "title": "Guided Understanding Check: JavaScript Scoping and Conversions",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm030-l02",
        "title": "Independent Practice: Implementing Safe Number Extraction from Form Inputs",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-030-L03': {
    "id": "CM-030-L03",
    "moduleId": "CM-030",
    "moduleTitle": "JavaScript first principles",
    "competencyId": "PROG-JS-01",
    "competencyTitle": "Explain equality behavior with representative cases",
    "title": "Strict versus Loose Equality and Coercion Algorithms in JavaScript",
    "family": "JavaScript",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm030l03-v1",
    "exercises": [
      {
        "id": "chk-cm030-l03",
        "title": "Guided Understanding Check: Evaluating Equality Edge Cases",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm030-l03",
        "title": "Independent Practice: Auditing Pull Request Equality Assertions",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-031-L01': {
    "id": "CM-031-L01",
    "moduleId": "CM-031",
    "moduleTitle": "JavaScript program control",
    "competencyId": "PROG-JS-02",
    "competencyTitle": "Implement conditions and loops in JavaScript",
    "title": "Control Flow in JavaScript: Conditionals, Loops, and Iteration Patterns",
    "family": "JavaScript",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm031l01-v1",
    "exercises": [
      {
        "id": "chk-cm031-l01",
        "title": "Guided Understanding Check: JavaScript Truthiness Evaluation",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm031-l01",
        "title": "Independent Practice: Implementing Safe Array Element Accumulator",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-034-L01': {
    "id": "CM-034-L01",
    "moduleId": "CM-034",
    "moduleTitle": "Version-control basics",
    "competencyId": "TOOL-01",
    "competencyTitle": "Inspect Git status and changes before committing",
    "title": "Inspecting Git Status and Differences Before Committing",
    "family": "Engineering",
    "level": "Absolute Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm034l01-v1",
    "exercises": [
      {
        "id": "chk-cm034-l01",
        "title": "Guided Understanding Check: Staged Diff Inspection",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm034l01-1",
        "title": "Independent Practice: Reading a Unified Diff Patch",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-034-L02': {
    "id": "CM-034-L02",
    "moduleId": "CM-034",
    "moduleTitle": "Version-control basics",
    "competencyId": "ENG-01",
    "competencyTitle": "Create a local commit and inspect history",
    "title": "Creating Atomic Git Commits and Inspecting Project History",
    "family": "Engineering",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm034l02-v1",
    "exercises": [
      {
        "id": "chk-cm034-l02",
        "title": "Guided Understanding Check: git diff vs git diff --staged",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm034-l02",
        "title": "Independent Practice: Structuring Conventional Atomic Commits",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-034-L03': {
    "id": "CM-034-L03",
    "moduleId": "CM-034",
    "moduleTitle": "Version-control basics",
    "competencyId": "ENG-01",
    "competencyTitle": "Undo a safe local change without erasing unrelated work",
    "title": "Undoing Changes in Git Safely: Restoring, Unstaging, and Reverting",
    "family": "Engineering",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm034l03-v1",
    "exercises": [
      {
        "id": "chk-cm034-l03",
        "title": "Guided Understanding Check: Choosing the Right Undo Command",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm034-l03",
        "title": "Independent Practice: Triage and Resolution of Erroneous Local Git States",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-035-L01': {
    "id": "CM-035-L01",
    "moduleId": "CM-035",
    "moduleTitle": "Branches and reviewed changes",
    "competencyId": "TOOL-02",
    "competencyTitle": "Create and switch branches for isolated changes",
    "title": "Git Branching: Creating, Switching, and Isolating Feature Development",
    "family": "Engineering",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm035l01-v1",
    "exercises": [
      {
        "id": "chk-cm035-l01",
        "title": "Guided Understanding Check: Modern Branch Creation Syntax",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm035-l01",
        "title": "Independent Practice: Diagnosing Branch Pointer Advancement",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-035-L02': {
    "id": "CM-035-L02",
    "moduleId": "CM-035",
    "moduleTitle": "Branches and reviewed changes",
    "competencyId": "TOOL-02",
    "competencyTitle": "Explain a pull request review and merge conflict",
    "title": "Collaborative Git: Pull Requests, Code Review, and Resolving Merge Conflicts",
    "family": "Engineering",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm035l02-v1",
    "exercises": [
      {
        "id": "chk-cm035-l02",
        "title": "Guided Understanding Check: Reading Git Conflict Markers",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm035-l02",
        "title": "Independent Practice: Ordering Conflict Resolution Steps",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-039-L01': {
    "id": "CM-039-L01",
    "moduleId": "CM-039",
    "moduleTitle": "Computer representation",
    "competencyId": "CS-01",
    "competencyTitle": "Represent numbers and text as bits and bytes",
    "title": "Representing Numbers and Text as Bits and Bytes",
    "family": "CS-Core",
    "level": "Absolute Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm039l01-v1",
    "exercises": [
      {
        "id": "chk-cm039-l01",
        "title": "Guided Understanding Check: Positional Binary Conversion",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm039l01-1",
        "title": "Independent Practice: Binary Conversion and Hex Encoding",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-039-L02': {
    "id": "CM-039-L02",
    "moduleId": "CM-039",
    "moduleTitle": "Computer representation",
    "competencyId": "CS-01",
    "competencyTitle": "Compare CPU, RAM, storage and basic instruction execution",
    "title": "Hardware Architecture: CPU, Memory Hierarchy, Storage, and the Instruction Cycle",
    "family": "CS-Core",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm039l02-v1",
    "exercises": [
      {
        "id": "chk-cm039-l02",
        "title": "Guided Understanding Check: Ranking the Memory Hierarchy",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm039-l02",
        "title": "Independent Practice: Analyzing Matrix Traversal Cache Locality",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-039-L03': {
    "id": "CM-039-L03",
    "moduleId": "CM-039",
    "moduleTitle": "Computer representation",
    "competencyId": "CS-01",
    "competencyTitle": "Convert storage units and reason about encoding",
    "title": "Binary Data Representation, Character Encodings, and Storage Conversion",
    "family": "CS-Core",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm039l03-v1",
    "exercises": [
      {
        "id": "chk-cm039-l03",
        "title": "Guided Understanding Check: Binary, Hex, and UTF-8 Byte Sizing",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm039-l03",
        "title": "Independent Practice: SMS Message Segmentation and Byte Length Audit",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-040-L01': {
    "id": "CM-040-L01",
    "moduleId": "CM-040",
    "moduleTitle": "Processes and scheduling",
    "competencyId": "CS-02",
    "competencyTitle": "Distinguish processes, threads and programs",
    "title": "Programs, Processes, and Threads: Concurrency Foundations",
    "family": "CS-Core",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm040l01-v1",
    "exercises": [
      {
        "id": "chk-cm040-l01",
        "title": "Guided Understanding Check: Memory Sharing Across Execution Units",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm040-l01",
        "title": "Independent Practice: Diagnosing a Multi-Threaded Counter Race Condition",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-040-L02': {
    "id": "CM-040-L02",
    "moduleId": "CM-040",
    "moduleTitle": "Processes and scheduling",
    "competencyId": "CS-02",
    "competencyTitle": "Trace a simple scheduling timeline",
    "title": "CPU Scheduling: Tracing Execution Timelines, Gantt Charts, and Waiting Times",
    "family": "CS-Core",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm040l02-v1",
    "exercises": [
      {
        "id": "chk-cm040-l02",
        "title": "Guided Understanding Check: Turnaround vs Waiting Time Formula",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm040-l02",
        "title": "Independent Practice: SJF vs FCFS Average Waiting Time Comparison",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-040-L03': {
    "id": "CM-040-L03",
    "moduleId": "CM-040",
    "moduleTitle": "Processes and scheduling",
    "competencyId": "CS-02",
    "competencyTitle": "Explain context switching and scheduling trade-offs",
    "title": "Context Switching Overhead, Time Slicing, and Scheduler Trade-offs",
    "family": "CS-Core",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm040l03-v1",
    "exercises": [
      {
        "id": "chk-cm040-l03",
        "title": "Guided Understanding Check: Consequence of Extremely Large Quantum",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm040-l03",
        "title": "Independent Practice: Thread Pool Sizing and Context Thrashing Diagnosis",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-041-L01': {
    "id": "CM-041-L01",
    "moduleId": "CM-041",
    "moduleTitle": "Concurrency and deadlock",
    "competencyId": "CS-03",
    "competencyTitle": "Illustrate race conditions with interleaved steps",
    "title": "Concurrency and Race Conditions: Interleaved Execution and Critical Sections",
    "family": "CS-Core",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm041l01-v1",
    "exercises": [
      {
        "id": "chk-cm041-l01",
        "title": "Guided Understanding Check: Three Steps of Non-Atomic Operation",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm041-l01",
        "title": "Independent Practice: Diagnosing Interleaved Reservation Race Condition",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-041-L02': {
    "id": "CM-041-L02",
    "moduleId": "CM-041",
    "moduleTitle": "Concurrency and deadlock",
    "competencyId": "CS-03",
    "competencyTitle": "Analyze race conditions and deadlocks in concurrent execution",
    "title": "Locking Mechanisms and Critical Sections in Concurrent Systems",
    "family": "CS-Core",
    "level": "Intermediate",
    "estimatedMinutes": 25,
    "estimatedMinutesLabel": "20–25 minutes (estimated)",
    "contentRevision": "m4-a1-cm041l02-v1",
    "exercises": [
      {
        "id": "chk-cm041-l02",
        "title": "Guided Check: Choosing Between a Spinlock and a Mutex",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm041-l02",
        "title": "Critical Section Boundary Audit",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-041-L03': {
    "id": "CM-041-L03",
    "moduleId": "CM-041",
    "moduleTitle": "Concurrency and deadlock",
    "competencyId": "CS-03",
    "competencyTitle": "Analyze race conditions and deadlocks in concurrent execution",
    "title": "Deadlock Diagnosis: The Four Coffman Conditions and Resource Wait-For Graphs",
    "family": "CS-Core",
    "level": "Intermediate",
    "estimatedMinutes": 25,
    "estimatedMinutesLabel": "20–25 minutes (estimated)",
    "contentRevision": "m4-a1-cm041l03-v1",
    "exercises": [
      {
        "id": "chk-cm041-l03",
        "title": "Guided Check: Identifying Coffman Conditions",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm041-l03",
        "title": "Cycle Detection on Resource Graphs",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-042-L01': {
    "id": "CM-042-L01",
    "moduleId": "CM-042",
    "moduleTitle": "Memory, files and I/O",
    "competencyId": "CS-04",
    "competencyTitle": "Explain memory management, process I/O and file access",
    "title": "Virtual Memory: Address Spaces, Page Tables, and Translation Lookaside Buffers",
    "family": "CS-Core",
    "level": "Intermediate",
    "estimatedMinutes": 25,
    "estimatedMinutesLabel": "20–25 minutes (estimated)",
    "contentRevision": "m4-a1-cm042l01-v1",
    "exercises": [
      {
        "id": "chk-cm042-l01",
        "title": "Guided Check: Offset Preservation in Paging",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm042-l01",
        "title": "Diagnosing Major vs. Minor Page Faults",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-042-L02': {
    "id": "CM-042-L02",
    "moduleId": "CM-042",
    "moduleTitle": "Memory, files and I/O",
    "competencyId": "CS-04",
    "competencyTitle": "Explain memory management, process I/O and file access",
    "title": "POSIX File Permissions, File Descriptors, and Process Input/Output Streams",
    "family": "CS-Core",
    "level": "Intermediate",
    "estimatedMinutes": 25,
    "estimatedMinutesLabel": "20–25 minutes (estimated)",
    "contentRevision": "m4-a1-cm042l02-v1",
    "exercises": [
      {
        "id": "chk-cm042-l02",
        "title": "Guided Check: Converting Symbolic Permissions to Octal",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm042-l02",
        "title": "Interpreting Advanced Stream Redirection",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-042-L03': {
    "id": "CM-042-L03",
    "moduleId": "CM-042",
    "moduleTitle": "Memory, files and I/O",
    "competencyId": "CS-04",
    "competencyTitle": "Explain memory management, process I/O and file access",
    "title": "Storage Access Latency: Buffered I/O, Kernel Page Cache, and Direct Storage Operations",
    "family": "CS-Core",
    "level": "Intermediate",
    "estimatedMinutes": 25,
    "estimatedMinutesLabel": "20–25 minutes (estimated)",
    "contentRevision": "m4-a1-cm042l03-v1",
    "exercises": [
      {
        "id": "chk-cm042-l03",
        "title": "Guided Check: Identifying Storage Latency Tiers",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm042-l03",
        "title": "Durable Database Commit Strategy",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-043-L01': {
    "id": "CM-043-L01",
    "moduleId": "CM-043",
    "moduleTitle": "Networking foundations",
    "competencyId": "CS-05",
    "competencyTitle": "Describe network models, IP routing, TCP/UDP and basic web security",
    "title": "DNS Resolution and IP Network Connections: From Hostname to Socket",
    "family": "CS-Core",
    "level": "Intermediate",
    "estimatedMinutes": 25,
    "estimatedMinutesLabel": "20–25 minutes (estimated)",
    "contentRevision": "m4-a1-cm043l01-v1",
    "exercises": [
      {
        "id": "chk-cm043-l01",
        "title": "Guided Check: Role of Authoritative Nameservers",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm043-l01",
        "title": "Diagnosing Domain Migration Caching Issues",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-043-L02': {
    "id": "CM-043-L02",
    "moduleId": "CM-043",
    "moduleTitle": "Networking foundations",
    "competencyId": "CS-05",
    "competencyTitle": "Describe network models, IP routing, TCP/UDP and basic web security",
    "title": "Transport Layer Protocols: TCP vs. UDP Trade-offs and Connection Mechanics",
    "family": "CS-Core",
    "level": "Intermediate",
    "estimatedMinutes": 25,
    "estimatedMinutesLabel": "20–25 minutes (estimated)",
    "contentRevision": "m4-a1-cm043l02-v1",
    "exercises": [
      {
        "id": "chk-cm043-l02",
        "title": "Guided Check: Transport Protocol Characteristics",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm043-l02",
        "title": "Protocol Selection Trade-off Matrix",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-043-L03': {
    "id": "CM-043-L03",
    "moduleId": "CM-043",
    "moduleTitle": "Networking foundations",
    "competencyId": "CS-05",
    "competencyTitle": "Describe network models, IP routing, TCP/UDP and basic web security",
    "title": "Network Ports, Packet Routing, and HTTPS Security Foundations",
    "family": "CS-Core",
    "level": "Intermediate",
    "estimatedMinutes": 25,
    "estimatedMinutesLabel": "20–25 minutes (estimated)",
    "contentRevision": "m4-a1-cm043l03-v1",
    "exercises": [
      {
        "id": "chk-cm043-l03",
        "title": "Guided Check: The Purpose of the IP TTL Field",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm043-l03",
        "title": "Evaluating HTTPS Protection Boundaries",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-044-L01': {
    "id": "CM-044-L01",
    "moduleId": "CM-044",
    "moduleTitle": "HTTP communication",
    "competencyId": "CS-06",
    "competencyTitle": "Trace HTTP request-response cycles, methods, headers and status codes",
    "title": "HTTP Request-Response Lifecycle: Methods, Status Codes, and Headers",
    "family": "CS-Core",
    "level": "Intermediate",
    "estimatedMinutes": 25,
    "estimatedMinutesLabel": "20–25 minutes (estimated)",
    "contentRevision": "m4-a1-cm044l01-v1",
    "exercises": [
      {
        "id": "chk-cm044-l01",
        "title": "Guided Check: Understanding HTTP Status Codes",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm044-l01",
        "title": "Evaluating HTTP Method Idempotence",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-046-L01': {
    "id": "CM-046-L01",
    "moduleId": "CM-046",
    "moduleTitle": "SQL foundations",
    "competencyId": "CS-08",
    "competencyTitle": "Write SELECT and WHERE queries on prepared data",
    "title": "Writing SELECT and WHERE Queries on Prepared Data",
    "family": "CS-Core",
    "level": "Absolute Beginner",
    "estimatedMinutes": 15,
    "estimatedMinutesLabel": "12–15 minutes (estimated)",
    "contentRevision": "m4-a1-cm046l01-v1",
    "exercises": [
      {
        "id": "chk-cm046-l01",
        "title": "Guided Understanding Check: Identifying Eligible Candidates",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm046-l01",
        "title": "Independent Practice: Multi-Condition Filtering and Precedence Challenge",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-056-L01': {
    "id": "CM-056-L01",
    "moduleId": "CM-056",
    "moduleTitle": "Collections and complexity",
    "competencyId": "DSA-01",
    "competencyTitle": "Compare core data structure operations and costs",
    "title": "Comparing Core Data Structure Operations and Complexity Costs",
    "family": "DSA",
    "level": "Absolute Beginner",
    "estimatedMinutes": 25,
    "estimatedMinutesLabel": "20–25 minutes (estimated)",
    "contentRevision": "m4-a1-cm056l01-v1",
    "exercises": [
      {
        "id": "chk-cm056-l01",
        "title": "Guided Understanding Check: Contiguous Index Access Complexity",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm056l01-1",
        "title": "Independent Practice: Architecture and Data Structure Selection",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-056-L02': {
    "id": "CM-056-L02",
    "moduleId": "CM-056",
    "moduleTitle": "Collections and complexity",
    "competencyId": "DSA-01",
    "competencyTitle": "Estimate time and space for simple loops",
    "title": "Estimating Time and Space Complexity for Iterative Loops",
    "family": "DSA",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm056l02-v1",
    "exercises": [
      {
        "id": "chk-cm056-l02",
        "title": "Guided Understanding Check: Multiplicative Loop Counting",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm056-l02",
        "title": "Independent Practice: Analyzing Nested Matrix Processing",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-056-L03': {
    "id": "CM-056-L03",
    "moduleId": "CM-056",
    "moduleTitle": "Collections and complexity",
    "competencyId": "DSA-02",
    "competencyTitle": "Relate input growth to asymptotic notation",
    "title": "Asymptotic Notation: Formalizing Big-O, Big-Omega, and Big-Theta Bounds",
    "family": "DSA",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm056l03-v1",
    "exercises": [
      {
        "id": "chk-cm056-l03",
        "title": "Guided Understanding Check: Asymptotic Envelope Verification",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm056-l03",
        "title": "Independent Practice: Predicting Scaling Ratios",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-057-L01': {
    "id": "CM-057-L01",
    "moduleId": "CM-057",
    "moduleTitle": "Arrays, strings and hashing",
    "competencyId": "DSA-03",
    "competencyTitle": "Traverse arrays and strings with boundaries",
    "title": "Traversing Arrays and Strings with Boundaries",
    "family": "DSA",
    "level": "Absolute Beginner",
    "estimatedMinutes": 15,
    "estimatedMinutesLabel": "12–15 minutes (estimated)",
    "contentRevision": "m4-a1-cm057l01-v1",
    "exercises": [
      {
        "id": "chk-cm057-l01",
        "title": "Guided Understanding Check: String Traversal Bounds",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm057-l01",
        "title": "Independent Practice: Boundary Audit of an Array Algorithm",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-057-L02': {
    "id": "CM-057-L02",
    "moduleId": "CM-057",
    "moduleTitle": "Arrays, strings and hashing",
    "competencyId": "DSA-03",
    "competencyTitle": "Solve frequency and hash lookup problems",
    "title": "Frequency Counters and Hash Lookups: Eliminating Nested Loops",
    "family": "DSA",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm057l02-v1",
    "exercises": [
      {
        "id": "chk-cm057-l02",
        "title": "Guided Understanding Check: Two-Sum Time and Space Complexity",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm057-l02",
        "title": "Independent Practice: Diagnosing Self-Pairing in Two-Sum",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-057-L03': {
    "id": "CM-057-L03",
    "moduleId": "CM-057",
    "moduleTitle": "Arrays, strings and hashing",
    "competencyId": "DSA-03",
    "competencyTitle": "Explain complexity and collision-related assumptions",
    "title": "Hash Tables: Collision Resolution, Load Factors, and Time Complexity Guarantees",
    "family": "DSA",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm057l03-v1",
    "exercises": [
      {
        "id": "chk-cm057-l03",
        "title": "Guided Understanding Check: Load Factor Calculation and Meaning",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm057-l03",
        "title": "Independent Practice: Diagnosing Worst-Case Hash Degradation",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-058-L01': {
    "id": "CM-058-L01",
    "moduleId": "CM-058",
    "moduleTitle": "Sorting and binary search",
    "competencyId": "DSA-04",
    "competencyTitle": "Compare elementary sort strategies",
    "title": "Elementary Sorting Algorithms: Bubble Sort, Selection Sort, and Insertion Sort",
    "family": "DSA",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm058l01-v1",
    "exercises": [
      {
        "id": "chk-cm058-l01",
        "title": "Guided Understanding Check: Best Sort for Nearly-Sorted Data",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm058-l01",
        "title": "Independent Practice: Algorithm Selection Under Hardware Constraints",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-058-L02': {
    "id": "CM-058-L02",
    "moduleId": "CM-058",
    "moduleTitle": "Sorting and binary search",
    "competencyId": "DSA-04",
    "competencyTitle": "Trace binary search and its sorted-data invariant",
    "title": "Binary Search: Invariants, Boundary Calculations, and Logarithmic Scaling",
    "family": "DSA",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm058l02-v1",
    "exercises": [
      {
        "id": "chk-cm058-l02",
        "title": "Guided Understanding Check: Maximum Steps for 1,000,000 Elements",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm058-l02",
        "title": "Independent Practice: Boundary Condition and Infinite Loop Diagnosis",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-058-L03': {
    "id": "CM-058-L03",
    "moduleId": "CM-058",
    "moduleTitle": "Sorting and binary search",
    "competencyId": "DSA-04",
    "competencyTitle": "Apply comparison sorts, binary search and logarithmic divide-and-conquer",
    "title": "Binary Search Variants: Lower Bound, Upper Bound, and Eliminating Off-by-One Errors",
    "family": "DSA",
    "level": "Intermediate",
    "estimatedMinutes": 25,
    "estimatedMinutesLabel": "20–25 minutes (estimated)",
    "contentRevision": "m4-a1-cm058l03-v1",
    "exercises": [
      {
        "id": "chk-cm058-l03",
        "title": "Guided Check: Upper Bound Return on Missing Element",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm058-l03",
        "title": "Range Query using Binary Search Bounds",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-059-L01': {
    "id": "CM-059-L01",
    "moduleId": "CM-059",
    "moduleTitle": "Two pointers and windows",
    "competencyId": "DSA-05",
    "competencyTitle": "Apply two-pointer, sliding-window and prefix-sum sequence algorithms",
    "title": "Two-Pointer Search: Converging Pointers, Invariants, and Search Space Reduction",
    "family": "DSA",
    "level": "Intermediate",
    "estimatedMinutes": 25,
    "estimatedMinutesLabel": "20–25 minutes (estimated)",
    "contentRevision": "m4-a1-cm059l01-v1",
    "exercises": [
      {
        "id": "chk-cm059-l01",
        "title": "Guided Check: Two-Pointer Pruning Logic",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm059-l01",
        "title": "Container With Most Water Pointer Movement",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-059-L02': {
    "id": "CM-059-L02",
    "moduleId": "CM-059",
    "moduleTitle": "Two pointers and windows",
    "competencyId": "DSA-05",
    "competencyTitle": "Apply two-pointer, sliding-window and prefix-sum sequence algorithms",
    "title": "The Sliding Window Technique: Fixed-Length and Variable-Length Dynamic Windows",
    "family": "DSA",
    "level": "Intermediate",
    "estimatedMinutes": 25,
    "estimatedMinutesLabel": "20–25 minutes (estimated)",
    "contentRevision": "m4-a1-cm059l02-v1",
    "exercises": [
      {
        "id": "chk-cm059-l02",
        "title": "Guided Check: Sliding Window Preconditions",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm059-l02",
        "title": "Fixed Window Complexity Calculation",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-059-L03': {
    "id": "CM-059-L03",
    "moduleId": "CM-059",
    "moduleTitle": "Two pointers and windows",
    "competencyId": "DSA-05",
    "competencyTitle": "Apply two-pointer, sliding-window and prefix-sum sequence algorithms",
    "title": "Prefix Sums: Range Sum Queries, Difference Arrays, and Mathematical Correctness",
    "family": "DSA",
    "level": "Intermediate",
    "estimatedMinutes": 25,
    "estimatedMinutesLabel": "20–25 minutes (estimated)",
    "contentRevision": "m4-a1-cm059l03-v1",
    "exercises": [
      {
        "id": "chk-cm059-l03",
        "title": "Guided Check: Range Query Formula",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm059-l03",
        "title": "Subarray Sum with Negative Values",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-060-L01': {
    "id": "CM-060-L01",
    "moduleId": "CM-060",
    "moduleTitle": "Recursion",
    "competencyId": "DSA-06",
    "competencyTitle": "Trace recursive calls and base cases",
    "title": "Tracing Recursive Calls: Base Cases, State Transitions, and Call Tree Visualization",
    "family": "DSA",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm060l01-v1",
    "exercises": [
      {
        "id": "gc-cm060-01",
        "title": "Checking Recursive Termination",
        "kind": "guided_check"
      },
      {
        "id": "ip-cm060-01",
        "title": "Independent Practice: Tree Call Count and Max Depth Audit",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-060-L02': {
    "id": "CM-060-L02",
    "moduleId": "CM-060",
    "moduleTitle": "Recursion",
    "competencyId": "DSA-06",
    "competencyTitle": "Explain recursion stack frames and termination",
    "title": "Recursion Stack Frames: Activation Records, Memory Limits, and Termination Proofs",
    "family": "DSA",
    "level": "Intermediate",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm060l02-v1",
    "exercises": [
      {
        "id": "gc-cm060-02",
        "title": "Auditing Tail Position",
        "kind": "guided_check"
      },
      {
        "id": "ip-cm060-02",
        "title": "Independent Practice: Termination Invariant Analysis",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-070-L01': {
    "id": "CM-070-L01",
    "moduleId": "CM-070",
    "moduleTitle": "Arithmetic aptitude",
    "competencyId": "APT-01",
    "competencyTitle": "Compute ratios, averages and percent changes",
    "title": "Quantitative Aptitude: Ratios, Weighted Averages, and Multi-Stage Percent Changes",
    "family": "Placement",
    "level": "Absolute Beginner",
    "estimatedMinutes": 25,
    "estimatedMinutesLabel": "20–25 minutes (estimated)",
    "contentRevision": "m4-a1-cm070l01-v1",
    "exercises": [
      {
        "id": "chk-cm070-l01",
        "title": "Guided Understanding Check: Multi-Stage Stock Price Adjustment",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm070l01-1",
        "title": "Independent Practice: Multi-Group Weighted Latency Evaluation",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-070-L02': {
    "id": "CM-070-L02",
    "moduleId": "CM-070",
    "moduleTitle": "Arithmetic aptitude",
    "competencyId": "APT-01",
    "competencyTitle": "Solve profit, loss, discounts and interest problems",
    "title": "Commercial Arithmetic: Profit, Loss, Successive Discounts, and Interest",
    "family": "Placement",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm070l02-v1",
    "exercises": [
      {
        "id": "chk-cm070-l02",
        "title": "Guided Understanding Check: Equivalent Successive Discount",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm070-l02",
        "title": "Independent Practice: Two-Year CI vs SI Difference",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-070-L03': {
    "id": "CM-070-L03",
    "moduleId": "CM-070",
    "moduleTitle": "Arithmetic aptitude",
    "competencyId": "APT-01",
    "competencyTitle": "Compare shortcut methods with mathematically justified methods",
    "title": "Aptitude Shortcuts vs. Mathematical Proofs: Traps, Derivations, and Boundary Tests",
    "family": "Placement",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm070l03-v1",
    "exercises": [
      {
        "id": "chk-cm070-l03",
        "title": "Guided Understanding Check: SP vs CP Distraction Trap",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm070-l03",
        "title": "Independent Practice: Calculating Round Trip Average Speed",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-070-L04': {
    "id": "CM-070-L04",
    "moduleId": "CM-070",
    "moduleTitle": "Arithmetic aptitude",
    "competencyId": "APT-01",
    "competencyTitle": "Solve mixtures and weighted-average cases",
    "title": "Mixtures, Alligation, and Weighted Averages in Quantitative Aptitude",
    "family": "Mathematics",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm070l04-v1",
    "exercises": [
      {
        "id": "chk-cm070-l04",
        "title": "Guided Understanding Check: Alligation Ratio Determination",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm070-l04",
        "title": "Independent Practice: Acid Solution Replacement Calculation",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-071-L01': {
    "id": "CM-071-L01",
    "moduleId": "CM-071",
    "moduleTitle": "Applied aptitude and interpretation",
    "competencyId": "APT-02",
    "competencyTitle": "Solve work-rate and combined-work questions",
    "title": "Time and Work: Work Rates, Combined Labor, and Efficiency in Placement Aptitude",
    "family": "Mathematics",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm071l01-v1",
    "exercises": [
      {
        "id": "chk-cm071-l01",
        "title": "Guided Understanding Check: Two-Worker Combined Completion Time",
        "kind": "guided_check"
      },
      {
        "id": "prac-cm071-l01",
        "title": "Independent Practice: Tank with Inlet and Leak Calculation",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-071-L02': {
    "id": "CM-071-L02",
    "moduleId": "CM-071",
    "moduleTitle": "Applied aptitude and interpretation",
    "competencyId": "APT-02",
    "competencyTitle": "Solve speed, distance and time questions",
    "title": "Speed, Distance, Time, and Relative Velocity in Aptitude Assessments",
    "family": "Placement",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm071l02-v1",
    "exercises": [
      {
        "id": "gc-cm071-02",
        "title": "Harmonic Average Speed Calculation",
        "kind": "guided_check"
      },
      {
        "id": "ip-cm071-02",
        "title": "Independent Practice: Two Trains Passing on Parallel Tracks",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-071-L03': {
    "id": "CM-071-L03",
    "moduleId": "CM-071",
    "moduleTitle": "Applied aptitude and interpretation",
    "competencyId": "APT-02",
    "competencyTitle": "Interpret multi-table charts and data sets",
    "title": "Data Interpretation: Multi-Table Cross-Referencing and Percentage Metrics",
    "family": "Placement",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm071l03-v1",
    "exercises": [
      {
        "id": "gc-cm071-03",
        "title": "Multi-Table Data Interpretation Calculation",
        "kind": "guided_check"
      },
      {
        "id": "ip-cm071-03",
        "title": "Independent Practice: Cross-Table Operating Ratio Audit",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-071-L04': {
    "id": "CM-071-L04",
    "moduleId": "CM-071",
    "moduleTitle": "Applied aptitude and interpretation",
    "competencyId": "APT-02",
    "competencyTitle": "Analyze numeric series and patterns",
    "title": "Numeric Series Analysis: Multi-Tier Differences, Geometric Progressions, and Interleaved Sequences",
    "family": "Placement",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm071l04-v1",
    "exercises": [
      {
        "id": "gc-cm071-04",
        "title": "Cube Offset Series Identification",
        "kind": "guided_check"
      },
      {
        "id": "ip-cm071-04",
        "title": "Independent Practice: Alternating Interleaved Series",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-072-L01': {
    "id": "CM-072-L01",
    "moduleId": "CM-072",
    "moduleTitle": "Logical reasoning",
    "competencyId": "APT-03",
    "competencyTitle": "Represent arrangements as explicit constraints",
    "title": "Linear and Circular Seating Arrangements: Constraint Satisfaction and Board Deduction",
    "family": "Placement",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm072l01-v1",
    "exercises": [
      {
        "id": "gc-cm072-01",
        "title": "Linear Row Seating Deduction",
        "kind": "guided_check"
      },
      {
        "id": "ip-cm072-01",
        "title": "Independent Practice: Circular Table Adjacency Deductions",
        "kind": "independent_practice"
      }
    ]
  },
  'CM-073-L02': {
    "id": "CM-073-L02",
    "moduleId": "CM-073",
    "moduleTitle": "Verbal ability",
    "competencyId": "APT-04",
    "competencyTitle": "Choose grammar and sentence-correction alternatives",
    "title": "Sentence Correction: Subject-Verb Agreement, Dangling Modifiers, and Parallelism",
    "family": "Placement",
    "level": "Beginner",
    "estimatedMinutes": 20,
    "estimatedMinutesLabel": "15–20 minutes (estimated)",
    "contentRevision": "m4-a1-cm073l02-v1",
    "exercises": [
      {
        "id": "gc-cm073-02",
        "title": "Subject-Verb Agreement with Intervening Phrase",
        "kind": "guided_check"
      },
      {
        "id": "ip-cm073-02",
        "title": "Independent Practice: Identifying the Flawless Sentence Revision",
        "kind": "independent_practice"
      }
    ]
  },
}

/**
 * Type-safe helper to retrieve synchronous metadata for any published lesson.
 */
export function getLessonManifestEntry(id: string): LessonManifestEntry | undefined {
  if (id in LESSON_MANIFEST) {
    return LESSON_MANIFEST[id as PublishedLessonId]
  }
  const upper = id.toUpperCase()
  if (upper in LESSON_MANIFEST) {
    return LESSON_MANIFEST[upper as PublishedLessonId]
  }
  return undefined
}
