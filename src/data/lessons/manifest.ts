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
  'CM-003-L01',
  'CM-003-L02',
  'CM-003-L03',
  'CM-004-L01',
  'CM-004-L02',
  'CM-004-L03',
  'CM-005-L02',
  'CM-005-L03',
  'CM-011-L02',
  'CM-011-L03',
  'CM-012-L01',
  'CM-012-L02',
  'CM-012-L03',
  'CM-013-L01',
  'CM-013-L02',
  'CM-013-L03',
  'CM-017-L03',
  'CM-018-L01',
  'CM-022-L02',
  'CM-022-L03',
  'CM-023-L01',
  'CM-023-L02',
  'CM-023-L03',
  'CM-024-L01',
  'CM-024-L02',
  'CM-024-L03',
  'CM-025-L01',
  'CM-025-L02',
  'CM-025-L03',
  'CM-031-L02',
  'CM-031-L03',
  'CM-032-L01',
  'CM-032-L02',
  'CM-035-L03',
  'CM-036-L01',
  'CM-036-L02',
  'CM-036-L03',
  'CM-037-L01',
  'CM-044-L02',
  'CM-044-L03',
  'CM-045-L01',
  'CM-045-L02',
  'CM-045-L03',
  'CM-046-L02',
  'CM-046-L03',
  'CM-047-L01',
  'CM-047-L02',
  'CM-047-L03',
  'CM-048-L01',
  'CM-048-L02',
  'CM-048-L03',
  'CM-049-L01',
  'CM-049-L02',
  'CM-049-L03',
  'CM-050-L01',
  'CM-060-L03',
  'CM-061-L01',
  'CM-061-L02',
  'CM-061-L03',
  'CM-065-L01',
  'CM-062-L01',
  'CM-062-L02',
  'CM-062-L03',
  'CM-063-L01',
  'CM-063-L02',
  'CM-063-L03',
  'CM-064-L01',
  'CM-064-L02',
  'CM-064-L03',
  'CM-064-L04',
  'CM-072-L02',
  'CM-072-L03',
  'CM-072-L04',
  'CM-073-L01',
  'CM-073-L03',
  'CM-073-L04',
  'CM-074-L01',
  'CM-074-L02',
  'CM-074-L03',
  'CM-074-L04',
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
  'CM-003-L01': {
      "id": "CM-003-L01",
      "moduleId": "CM-003",
      "moduleTitle": "Web and online safety",
      "competencyId": "DIG-03",
      "competencyTitle": "Navigate web resources, evaluate domain credibility, and protect site origins",
      "title": "Deconstructing URLs, Protocols, and Web Origins",
      "family": "Foundations",
      "level": "Absolute Beginner",
      "estimatedMinutes": 15,
      "estimatedMinutesLabel": "12–15 minutes (estimated)",
      "contentRevision": "m4-a2-cm003l01-v1",
      "exercises": [
          {
              "id": "chk-cm003-l01",
              "title": "Guided Understanding Check: Web Origins and Deceptive URLs",
              "kind": "guided_check"
          },
          {
              "id": "prac-cm003-l01",
              "title": "Independent Practice: Phishing Subdomain Dissection",
              "kind": "independent_practice"
          }
      ]
  },
  'CM-003-L02': {
      "id": "CM-003-L02",
      "moduleId": "CM-003",
      "moduleTitle": "Web and online safety",
      "competencyId": "DIG-03",
      "competencyTitle": "Navigate web resources, evaluate domain credibility, and protect site origins",
      "title": "Recognizing Risky Downloads, Permissions, and Phishing Prompts",
      "family": "Foundations",
      "level": "Absolute Beginner",
      "estimatedMinutes": 15,
      "estimatedMinutesLabel": "12–15 minutes (estimated)",
      "contentRevision": "m4-a2-cm003l02-v1",
      "exercises": [
          {
              "id": "chk-cm003-l02",
              "title": "Guided Understanding Check: Download Extensions and Phishing Prompts",
              "kind": "guided_check"
          },
          {
              "id": "prac-cm003-l02",
              "title": "Independent Practice: Evaluating a Spear-Phishing Communication",
              "kind": "independent_practice"
          }
      ]
  },
  'CM-003-L03': {
      "id": "CM-003-L03",
      "moduleId": "CM-003",
      "moduleTitle": "Web and online safety",
      "competencyId": "DIG-03",
      "competencyTitle": "Navigate web resources, evaluate domain credibility, and protect site origins",
      "title": "Understanding Web State: Cookies, Storage, and Retention",
      "family": "Foundations",
      "level": "Absolute Beginner",
      "estimatedMinutes": 15,
      "estimatedMinutesLabel": "12–15 minutes (estimated)",
      "contentRevision": "m4-a2-cm003l03-v1",
      "exercises": [
          {
              "id": "chk-cm003-l03",
              "title": "Guided Understanding Check: Web Data Retention and Private Browsing",
              "kind": "guided_check"
          },
          {
              "id": "prac-cm003-l03",
              "title": "Independent Practice: Client Storage Architecture Selection",
              "kind": "independent_practice"
          }
      ]
  },
  'CM-004-L01': {
      "id": "CM-004-L01",
      "moduleId": "CM-004",
      "moduleTitle": "Documentation and reliable search",
      "competencyId": "DIG-04",
      "competencyTitle": "Find and evaluate authoritative technical documentation and specifications",
      "title": "Finding and Navigating Official Technical Documentation",
      "family": "Foundations",
      "level": "Absolute Beginner",
      "estimatedMinutes": 15,
      "estimatedMinutesLabel": "12–15 minutes (estimated)",
      "contentRevision": "m4-a2-cm004l01-v1",
      "exercises": [
          {
              "id": "chk-cm004-l01",
              "title": "Guided Understanding Check: Official Documentation Identification",
              "kind": "guided_check"
          },
          {
              "id": "prac-cm004-l01",
              "title": "Independent Practice: Formulating High-Precision Documentation Queries",
              "kind": "independent_practice"
          }
      ]
  },
  'CM-004-L02': {
      "id": "CM-004-L02",
      "moduleId": "CM-004",
      "moduleTitle": "Documentation and reliable search",
      "competencyId": "DIG-04",
      "competencyTitle": "Find and evaluate authoritative technical documentation and specifications",
      "title": "Comparing Claims with Original Sources and Version Dates",
      "family": "Foundations",
      "level": "Absolute Beginner",
      "estimatedMinutes": 15,
      "estimatedMinutesLabel": "12–15 minutes (estimated)",
      "contentRevision": "m4-a2-cm004l02-v1",
      "exercises": [
          {
              "id": "chk-cm004-l02",
              "title": "Guided Understanding Check: Semantic Versioning and Breaking Changes",
              "kind": "guided_check"
          },
          {
              "id": "prac-cm004-l02",
              "title": "Independent Practice: Diagnosing Deprecated Tutorial Code",
              "kind": "independent_practice"
          }
      ]
  },
  'CM-004-L03': {
      "id": "CM-004-L03",
      "moduleId": "CM-004",
      "moduleTitle": "Documentation and reliable search",
      "competencyId": "DIG-04",
      "competencyTitle": "Find and evaluate authoritative technical documentation and specifications",
      "title": "Verifying AI-Generated Code and Technical Instructions",
      "family": "Foundations",
      "level": "Absolute Beginner",
      "estimatedMinutes": 15,
      "estimatedMinutesLabel": "12–15 minutes (estimated)",
      "contentRevision": "m4-a2-cm004l03-v1",
      "exercises": [
          {
              "id": "chk-cm004-l03",
              "title": "Guided Understanding Check: AI Command Verification",
              "kind": "guided_check"
          },
          {
              "id": "prac-cm004-l03",
              "title": "Independent Practice: Supply Chain Defense Against AI Package Hallucinations",
              "kind": "independent_practice"
          }
      ]
  },
  'CM-005-L02': {
      "id": "CM-005-L02",
      "moduleId": "CM-005",
      "moduleTitle": "Execution tracing and state",
      "competencyId": "LOG-01",
      "competencyTitle": "Trace sequential variable assignments by hand",
      "title": "Predicting Outputs of Arithmetic and String Operations",
      "family": "Foundations",
      "level": "Absolute Beginner",
      "estimatedMinutes": 15,
      "estimatedMinutesLabel": "12–15 minutes (estimated)",
      "contentRevision": "m4-a2-cm005l02-v1",
      "exercises": [
          {
              "id": "chk-cm005-l02",
              "title": "Guided Understanding Check: Operator Precedence and Type Prediction",
              "kind": "guided_check"
          },
          {
              "id": "prac-cm005-l02",
              "title": "Independent Practice: Debugging a Cart Total Calculation",
              "kind": "independent_practice"
          }
      ]
  },
  'CM-005-L03': {
      "id": "CM-005-L03",
      "moduleId": "CM-005",
      "moduleTitle": "Execution tracing and state",
      "competencyId": "LOG-01",
      "competencyTitle": "Trace sequential variable assignments by hand",
      "title": "Explaining State Changes in Loops and Conditionals",
      "family": "Foundations",
      "level": "Absolute Beginner",
      "estimatedMinutes": 15,
      "estimatedMinutesLabel": "12–15 minutes (estimated)",
      "contentRevision": "m4-a2-cm005l03-v1",
      "exercises": [
          {
              "id": "chk-cm005-l03",
              "title": "Guided Understanding Check: Tracing Loop State and Accumulation",
              "kind": "guided_check"
          },
          {
              "id": "prac-cm005-l03",
              "title": "Independent Practice: Debugging an Infinite Loop and Accumulator Scope",
              "kind": "independent_practice"
          }
      ]
  },
  'CM-011-L02': {
      "id": "CM-011-L02",
      "moduleId": "CM-011",
      "moduleTitle": "Discrete reasoning",
      "competencyId": "MATH-03",
      "competencyTitle": "Apply discrete mathematical logic, truth tables, and proof techniques",
      "title": "Translating Plain-Language Claims into Boolean Logic",
      "family": "Math",
      "level": "Beginner",
      "estimatedMinutes": 15,
      "estimatedMinutesLabel": "12–15 minutes (estimated)",
      "contentRevision": "m4-a2-cm011l02-v1",
      "exercises": [
          {
              "id": "chk-cm011-l02",
              "title": "Guided Understanding Check: Truth Value of Implication and De Morgan",
              "kind": "guided_check"
          },
          {
              "id": "prac-cm011-l02",
              "title": "Independent Practice: Negating a Complex Security Filter with De Morgan",
              "kind": "independent_practice"
          }
      ]
  },
  'CM-011-L03': {
      "id": "CM-011-L03",
      "moduleId": "CM-011",
      "moduleTitle": "Discrete reasoning",
      "competencyId": "MATH-03",
      "competencyTitle": "Apply discrete mathematical logic, truth tables, and proof techniques",
      "title": "Distinguishing Examples, Counterexamples, and Informal Proofs",
      "family": "Math",
      "level": "Beginner",
      "estimatedMinutes": 15,
      "estimatedMinutesLabel": "12–15 minutes (estimated)",
      "contentRevision": "m4-a2-cm011l03-v1",
      "exercises": [
          {
              "id": "chk-cm011-l03",
              "title": "Guided Understanding Check: Counterexample Identification",
              "kind": "guided_check"
          },
          {
              "id": "prac-cm011-l03",
              "title": "Independent Practice: Direct Algebraic Proof of Parity",
              "kind": "independent_practice"
          }
      ]
  },
  'CM-012-L01': {
      "id": "CM-012-L01",
      "moduleId": "CM-012",
      "moduleTitle": "Counting and probability",
      "competencyId": "MATH-04",
      "competencyTitle": "Apply combinatorics, permutations, combinations, and elementary probability",
      "title": "Counting Arrangements and Selections Without Double Counting",
      "family": "Math",
      "level": "Beginner",
      "estimatedMinutes": 15,
      "estimatedMinutesLabel": "12–15 minutes (estimated)",
      "contentRevision": "m4-a2-cm012l01-v1",
      "exercises": [
          {
              "id": "chk-cm012-l01",
              "title": "Guided Understanding Check: Permutations vs. Combinations",
              "kind": "guided_check"
          },
          {
              "id": "prac-cm012-l01",
              "title": "Independent Practice: Inclusion-Exclusion in API Request Auditing",
              "kind": "independent_practice"
          }
      ]
  },
  'CM-012-L02': {
      "id": "CM-012-L02",
      "moduleId": "CM-012",
      "moduleTitle": "Counting and probability",
      "competencyId": "MATH-04",
      "competencyTitle": "Apply combinatorics, permutations, combinations, and elementary probability",
      "title": "Modeling Events and Computing Elementary Probabilities",
      "family": "Math",
      "level": "Beginner",
      "estimatedMinutes": 15,
      "estimatedMinutesLabel": "12–15 minutes (estimated)",
      "contentRevision": "m4-a2-cm012l02-v1",
      "exercises": [
          {
              "id": "chk-cm012-l02",
              "title": "Guided Understanding Check: Classical Probability and the Complement Rule",
              "kind": "guided_check"
          },
          {
              "id": "prac-cm012-l02",
              "title": "Independent Practice: Applying the Addition Rule to Microservice Failures",
              "kind": "independent_practice"
          }
      ]
  },
  'CM-012-L03': {
      "id": "CM-012-L03",
      "moduleId": "CM-012",
      "moduleTitle": "Counting and probability",
      "competencyId": "MATH-04",
      "competencyTitle": "Apply combinatorics, permutations, combinations, and elementary probability",
      "title": "Calculating Conditional Probability and Explaining Assumptions",
      "family": "Math",
      "level": "Beginner",
      "estimatedMinutes": 15,
      "estimatedMinutesLabel": "12–15 minutes (estimated)",
      "contentRevision": "m4-a2-cm012l03-v1",
      "exercises": [
          {
              "id": "chk-cm012-l03",
              "title": "Guided Understanding Check: Reduced Sample Space and Independence",
              "kind": "guided_check"
          },
          {
              "id": "prac-cm012-l03",
              "title": "Independent Practice: Intrusion Detection and the Base Rate Fallacy",
              "kind": "independent_practice"
          }
      ]
  },
  'CM-013-L01': {
      "id": "CM-013-L01",
      "moduleId": "CM-013",
      "moduleTitle": "Data descriptions",
      "competencyId": "MATH-05",
      "competencyTitle": "Compute descriptive statistics, interpret data distributions, and evaluate spread",
      "title": "Calculating Mean, Median, Mode, and Measures of Spread",
      "family": "Math",
      "level": "Beginner",
      "estimatedMinutes": 15,
      "estimatedMinutesLabel": "12–15 minutes (estimated)",
      "contentRevision": "m4-a2-cm013l01-v2",
      "exercises": [
          {
              "id": "chk-cm013-l01",
              "title": "Guided Understanding Check: Even-Sample Median Calculation",
              "kind": "guided_check"
          },
          {
              "id": "prac-cm013-l01",
              "title": "Independent Practice: Telemetry Outlier Impact on Central Tendency and Spread",
              "kind": "independent_practice"
          }
      ]
  },
  'CM-013-L02': {
      "id": "CM-013-L02",
      "moduleId": "CM-013",
      "moduleTitle": "Data descriptions",
      "competencyId": "MATH-05",
      "competencyTitle": "Compute descriptive statistics, interpret data distributions, and evaluate spread",
      "title": "Recognizing Outliers and Distribution Shape in Charts",
      "family": "Math",
      "level": "Beginner",
      "estimatedMinutes": 15,
      "estimatedMinutesLabel": "12–15 minutes (estimated)",
      "contentRevision": "m4-a2-cm013l02-v2",
      "exercises": [
          {
              "id": "chk-cm013-l02",
              "title": "Guided Understanding Check: Skewness and Central Tendency Ordering",
              "kind": "guided_check"
          },
          {
              "id": "prac-cm013-l02",
              "title": "Independent Practice: Calculating Outlier Fences for Memory Usage",
              "kind": "independent_practice"
          }
      ]
  },
  'CM-013-L03': {
      "id": "CM-013-L03",
      "moduleId": "CM-013",
      "moduleTitle": "Data descriptions",
      "competencyId": "MATH-05",
      "competencyTitle": "Compute descriptive statistics, interpret data distributions, and evaluate spread",
      "title": "Comparing Distributions Without Misleading Summary Statistics",
      "family": "Math",
      "level": "Beginner",
      "estimatedMinutes": 15,
      "estimatedMinutesLabel": "12–15 minutes (estimated)",
      "contentRevision": "m4-a2-cm013l03-v1",
      "exercises": [
          {
              "id": "chk-cm013-l03",
              "title": "Guided Understanding Check: Bimodal Telemetry Interpretation",
              "kind": "guided_check"
          },
          {
              "id": "prac-cm013-l03",
              "title": "Independent Practice: Selecting Truthful Metric Pairs for Performance Reports",
              "kind": "independent_practice"
          }
      ]
  },
  'CM-017-L03': {
      "id": "CM-017-L03",
      "moduleId": "CM-017",
      "moduleTitle": "Program semantics in any chosen language",
      "competencyId": "PROG-01",
      "competencyTitle": "Trace execution, evaluate data types, and manage program state and mutability",
      "title": "Understanding Mutability, Aliasing, and Object References",
      "family": "Programming",
      "level": "Beginner",
      "estimatedMinutes": 15,
      "estimatedMinutesLabel": "12–15 minutes (estimated)",
      "contentRevision": "m4-a2-cm017l03-v1",
      "exercises": [
          {
              "id": "chk-cm017-l03",
              "title": "Guided Understanding Check: Tracing Aliased List Mutations",
              "kind": "guided_check"
          },
          {
              "id": "prac-cm017-l03",
              "title": "Independent Practice: Debugging a Shared Function Argument Side-Effect",
              "kind": "independent_practice"
          }
      ]
  },
  'CM-018-L01': {
      "id": "CM-018-L01",
      "moduleId": "CM-018",
      "moduleTitle": "Algorithms as code",
      "competencyId": "PROG-02",
      "competencyTitle": "Translate algorithmic designs and pseudocode into verified procedural code",
      "title": "Converting Pseudocode into Callable Functions",
      "family": "Programming",
      "level": "Beginner",
      "estimatedMinutes": 15,
      "estimatedMinutesLabel": "12–15 minutes (estimated)",
      "contentRevision": "m4-a2-cm018l01-v1",
      "exercises": [
          {
              "id": "chk-cm018-l01",
              "title": "Guided Understanding Check: Pseudocode Translation and Return Semantics",
              "kind": "guided_check"
          },
          {
              "id": "prac-cm018-l01",
              "title": "Independent Practice: Implementing and Testing an Accumulator Filter Algorithm",
              "kind": "independent_practice"
          }
      ]
  },
  'CM-022-L02': {
      "id": "CM-022-L02",
      "moduleId": "CM-022",
      "moduleTitle": "Functions and modular tasks",
      "competencyId": "PROG-PY-04",
      "competencyTitle": "Write modular Python programs using functions, scope, and clean abstraction",
      "title": "Understanding Local Variables, Call Stack Frames, and Scope",
      "family": "Python",
      "level": "Beginner",
      "estimatedMinutes": 15,
      "estimatedMinutesLabel": "12–15 minutes (estimated)",
      "contentRevision": "m4-a2-cm022l02-v1",
      "exercises": [
          {
              "id": "chk-cm022-l02",
              "title": "Guided Understanding Check: Predicting Outputs of Local Variable Scopes",
              "kind": "guided_check"
          },
          {
              "id": "prac-cm022-l02",
              "title": "Independent Practice: Diagnosing UnboundLocalError and Scope Refactoring",
              "kind": "independent_practice"
          }
      ]
  },
  'CM-022-L03': {
      "id": "CM-022-L03",
      "moduleId": "CM-022",
      "moduleTitle": "Functions and modular tasks",
      "competencyId": "PROG-PY-04",
      "competencyTitle": "Write modular Python programs using functions, scope, and clean abstraction",
      "title": "Refactoring Repeated Program Logic into Reusable Functions",
      "family": "Python",
      "level": "Beginner",
      "estimatedMinutes": 15,
      "estimatedMinutesLabel": "12–15 minutes (estimated)",
      "contentRevision": "m4-a2-cm022l03-v1",
      "exercises": [
          {
              "id": "chk-cm022-l03",
              "title": "Guided Understanding Check: Identifying Refactoring Opportunities",
              "kind": "guided_check"
          },
          {
              "id": "prac-cm022-l03",
              "title": "Independent Practice: Refactoring Redundant Grade Evaluation Logic",
              "kind": "independent_practice"
          }
      ]
  },
  'CM-023-L01': {
    id: 'CM-023-L01',
    moduleId: 'CM-023',
    moduleTitle: 'Sequences and text',
    competencyId: 'PROG-PY-05',
    competencyTitle: 'Manipulate strings, lists, and sequential data with indexing, slicing, and methods',
    title: 'Indexing and Slicing Sequences Safely',
    family: 'Python',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm023l01-v1',
    exercises: [
      {
        id: 'chk-cm023-l01',
        title: 'Guided Understanding Check: Slicing Boundaries and Negative Indices',
        kind: 'guided_check',
      },
      {
        id: 'prac-cm023-l01',
        title: 'Independent Practice: Safe Sequence Truncation and Sanitization',
        kind: 'independent_practice',
      },
    ],
  },
  'CM-023-L02': {
    id: 'CM-023-L02',
    moduleId: 'CM-023',
    moduleTitle: 'Sequences and text',
    competencyId: 'PROG-PY-05',
    competencyTitle: 'Manipulate strings, lists, and sequential data with indexing, slicing, and methods',
    title: 'Traversing and Transforming Lists and Strings',
    family: 'Python',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm023l02-v1',
    exercises: [
      {
        id: 'chk-cm023-l02',
        title: 'Guided Understanding Check: Predicting Transformation Outputs',
        kind: 'guided_check',
      },
      {
        id: 'prac-cm023-l02',
        title: 'Independent Practice: Formatting User Directory Records',
        kind: 'independent_practice',
      },
    ],
  },
  'CM-023-L03': {
    id: 'CM-023-L03',
    moduleId: 'CM-023',
    moduleTitle: 'Sequences and text',
    competencyId: 'PROG-PY-05',
    competencyTitle: 'Manipulate strings, lists, and sequential data with indexing, slicing, and methods',
    title: 'Identifying and Repairing Off-by-One Boundary Errors',
    family: 'Python',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm023l03-v1',
    exercises: [
      {
        id: 'chk-cm023-l03',
        title: 'Guided Understanding Check: Diagnosing Loop Boundary Off-by-One',
        kind: 'guided_check',
      },
      {
        id: 'prac-cm023-l03',
        title: 'Independent Practice: Fixing Trailing Character Invariants',
        kind: 'independent_practice',
      },
    ],
  },
  'CM-024-L01': {
    id: 'CM-024-L01',
    moduleId: 'CM-024',
    moduleTitle: 'Collections and lookup',
    competencyId: 'PROG-PY-06',
    competencyTitle: 'Apply lists, tuples, sets, and dictionaries with appropriate time complexity trade-offs',
    title: 'Choosing Appropriate Data Structures: Lists, Tuples, Sets, and Dictionaries',
    family: 'Python',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm024l01-v1',
    exercises: [
      {
        id: 'chk-cm024-l01',
        title: 'Guided Understanding Check: Selecting the Optimal Collection Type',
        kind: 'guided_check',
      },
      {
        id: 'prac-cm024-l01',
        title: 'Independent Practice: Deduplicating and Mapping Survey Tags',
        kind: 'independent_practice',
      },
    ],
  },
  'CM-024-L02': {
    id: 'CM-024-L02',
    moduleId: 'CM-024',
    moduleTitle: 'Collections and lookup',
    competencyId: 'PROG-PY-06',
    competencyTitle: 'Apply lists, tuples, sets, and dictionaries with appropriate time complexity trade-offs',
    title: 'Lookup, Mutation, and Frequency Counting with Dictionaries and Sets',
    family: 'Python',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm024l02-v1',
    exercises: [
      {
        id: 'chk-cm024-l02',
        title: 'Guided Understanding Check: Predicting Dictionary Mutation Behavior',
        kind: 'guided_check',
      },
      {
        id: 'prac-cm024-l02',
        title: 'Independent Practice: Finding Common Interests Across Teams',
        kind: 'independent_practice',
      },
    ],
  },
  'CM-024-L03': {
    id: 'CM-024-L03',
    moduleId: 'CM-024',
    moduleTitle: 'Collections and lookup',
    competencyId: 'PROG-PY-06',
    competencyTitle: 'Apply lists, tuples, sets, and dictionaries with appropriate time complexity trade-offs',
    title: 'Handling Missing Keys and Understanding Hash Table Collisions and Deduplication',
    family: 'Python',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm024l03-v1',
    exercises: [
      {
        id: 'chk-cm024-l03',
        title: 'Guided Understanding Check: Identifying Dict Inversion Pitfalls',
        kind: 'guided_check',
      },
      {
        id: 'prac-cm024-l03',
        title: 'Independent Practice: Safe Multi-Attribute Indexing',
        kind: 'independent_practice',
      },
    ],
  },
  'CM-025-L01': {
    id: 'CM-025-L01',
    moduleId: 'CM-025',
    moduleTitle: 'Files and JSON data',
    competencyId: 'PROG-PY-07',
    competencyTitle: 'Read, write, and serialize persistent files and structured JSON data defensively',
    title: 'Reading and Writing Text Files Safely with UTF-8 and Context Managers',
    family: 'Python',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm025l01-v1',
    exercises: [
      {
        id: 'chk-cm025-l01',
        title: 'Guided Understanding Check: File Mode Selection and Data Safety',
        kind: 'guided_check',
      },
      {
        id: 'prac-cm025-l01',
        title: 'Independent Practice: Safe Configuration File Initialization',
        kind: 'independent_practice',
      },
    ],
  },
  'CM-025-L02': {
    id: 'CM-025-L02',
    moduleId: 'CM-025',
    moduleTitle: 'Files and JSON data',
    competencyId: 'PROG-PY-07',
    competencyTitle: 'Read, write, and serialize persistent files and structured JSON data defensively',
    title: 'Serializing and Deserializing Data with JSON',
    family: 'Python',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm025l02-v1',
    exercises: [
      {
        id: 'chk-cm025-l02',
        title: 'Guided Understanding Check: Predicting JSON Type Conversions',
        kind: 'guided_check',
      },
      {
        id: 'prac-cm025-l02',
        title: 'Independent Practice: Safe App Settings Persistence',
        kind: 'independent_practice',
      },
    ],
  },
  'CM-025-L03': {
    id: 'CM-025-L03',
    moduleId: 'CM-025',
    moduleTitle: 'Files and JSON data',
    competencyId: 'PROG-PY-07',
    competencyTitle: 'Read, write, and serialize persistent files and structured JSON data defensively',
    title: 'Defensive File Handling: Absent Files, Malformed JSON, and Path Traversal',
    family: 'Python',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm025l03-v2',
    exercises: [
      {
        id: 'chk-cm025-l03',
        title: 'Guided Understanding Check: Identifying Path Traversal Vulnerabilities',
        kind: 'guided_check',
      },
      {
        id: 'prac-cm025-l03',
        title: 'Independent Practice: Defensive JSON Cache Loader',
        kind: 'independent_practice',
      },
    ],
  },
  'CM-031-L02': {
    id: 'CM-031-L02',
    moduleId: 'CM-031',
    moduleTitle: 'JavaScript program control',
    competencyId: 'PROG-JS-02',
    competencyTitle: 'Implement conditions and loops in JavaScript',
    title: 'Designing JavaScript Functions with Parameters, Default Values, and Pure Returns',
    family: 'JavaScript',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm031l02-v1',
    exercises: [
      {
        id: 'chk-cm031-l02',
        title: 'Guided Understanding Check: Arrow Function Returns and Default Parameters',
        kind: 'guided_check',
      },
      {
        id: 'prac-cm031-l02',
        title: 'Independent Practice: Refactoring to Pure Functions',
        kind: 'independent_practice',
      },
    ],
  },
  'CM-031-L03': {
    id: 'CM-031-L03',
    moduleId: 'CM-031',
    moduleTitle: 'JavaScript program control',
    competencyId: 'PROG-JS-02',
    competencyTitle: 'Implement conditions and loops in JavaScript',
    title: 'Debugging Type Coercion, Equality Traps, and Runtime Exceptions in JavaScript',
    family: 'JavaScript',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm031l03-v1',
    exercises: [
      {
        id: 'chk-cm031-l03',
        title: 'Guided Understanding Check: Distinguishing || from ?? in Fallbacks',
        kind: 'guided_check',
      },
      {
        id: 'prac-cm031-l03',
        title: 'Independent Practice: Debugging a Fragile User Profile Parser',
        kind: 'independent_practice',
      },
    ],
  },
  'CM-032-L01': {
    id: 'CM-032-L01',
    moduleId: 'CM-032',
    moduleTitle: 'Arrays, objects and modules',
    competencyId: 'PROG-JS-03',
    competencyTitle: 'Structure complex data using JavaScript arrays, objects, and immutable patterns',
    title: 'Transforming Arrays Immutably with Map, Filter, and Non-Mutating Methods',
    family: 'JavaScript',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm032l01-v1',
    exercises: [
      {
        id: 'chk-cm032-l01',
        title: 'Guided Understanding Check: Predicting Sort and Mutation Effects',
        kind: 'guided_check',
      },
      {
        id: 'prac-cm032-l01',
        title: 'Independent Practice: Safe Ranking Leaderboard Pipeline',
        kind: 'independent_practice',
      },
    ],
  },
  'CM-032-L02': {
    id: 'CM-032-L02',
    moduleId: 'CM-032',
    moduleTitle: 'Arrays, objects and modules',
    competencyId: 'PROG-JS-03',
    competencyTitle: 'Structure complex data using JavaScript arrays, objects, and immutable patterns',
    title: 'Modeling Structured Data with JavaScript Objects and Nested Properties',
    family: 'JavaScript',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm032l02-v1',
    exercises: [
      {
        id: 'chk-cm032-l02',
        title: 'Guided Understanding Check: Tracing Object Destructuring and Aliasing',
        kind: 'guided_check',
      },
      {
        id: 'prac-cm032-l02',
        title: 'Independent Practice: Safe Nested Entity Configuration',
        kind: 'independent_practice',
      },
    ],
  },
  'CM-035-L03': {
    id: 'CM-035-L03',
    moduleId: 'CM-035',
    moduleTitle: 'Branches and reviewed changes',
    competencyId: 'TOOL-02',
    competencyTitle: 'Create and switch branches for isolated changes',
    title: 'Non-Destructive Git Recovery: Stashing, Reverting, and Commit Restoration',
    family: 'Engineering',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm035l03-v2',
    exercises: [
      {
        id: 'chk-cm035-l03',
        title: 'Guided Understanding Check: Selecting Safe Git Recovery Strategies',
        kind: 'guided_check',
      },
      {
        id: 'prac-cm035-l03',
        title: 'Independent Practice: Rescuing an Accidentally Deleted Branch',
        kind: 'independent_practice',
      },
    ],
  },
  'CM-036-L01': {
    id: 'CM-036-L01',
    moduleId: 'CM-036',
    moduleTitle: 'Executable testing and diagnosis',
    competencyId: 'TOOL-03',
    competencyTitle: 'Write unit tests, reproduce defects, and author actionable bug reports',
    title: 'Writing Small Deterministic Automated Unit Tests',
    family: 'Engineering',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm036l01-v1',
    exercises: [
      {
        id: 'chk-cm036-l01',
        title: 'Guided Understanding Check: Identifying Flaky Test Antipatterns',
        kind: 'guided_check',
      },
      {
        id: 'prac-cm036-l01',
        title: 'Independent Practice: Structuring a Clean Unit Test with AAA',
        kind: 'independent_practice',
      },
    ],
  },
  'CM-036-L02': {
    id: 'CM-036-L02',
    moduleId: 'CM-036',
    moduleTitle: 'Executable testing and diagnosis',
    competencyId: 'TOOL-03',
    competencyTitle: 'Write unit tests, reproduce defects, and author actionable bug reports',
    title: 'Reproducing, Isolating, and Minimizing Failing Test Cases',
    family: 'Engineering',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm036l02-v1',
    exercises: [
      {
        id: 'chk-cm036-l02',
        title: 'Guided Understanding Check: Verifying the Red Phase of TDD',
        kind: 'guided_check',
      },
      {
        id: 'prac-cm036-l02',
        title: 'Independent Practice: Isolating a Shopping Cart Crash',
        kind: 'independent_practice',
      },
    ],
  },
  'CM-036-L03': {
    id: 'CM-036-L03',
    moduleId: 'CM-036',
    moduleTitle: 'Executable testing and diagnosis',
    competencyId: 'TOOL-03',
    competencyTitle: 'Write unit tests, reproduce defects, and author actionable bug reports',
    title: 'Authoring Actionable Defect Reports with Clear Reproduction Steps',
    family: 'Engineering',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm036l03-v1',
    exercises: [
      {
        id: 'chk-cm036-l03',
        title: 'Guided Understanding Check: Evaluating Defect Report Quality',
        kind: 'guided_check',
      },
      {
        id: 'prac-cm036-l03',
        title: 'Independent Practice: Structuring a Regression Defect Ticket',
        kind: 'independent_practice',
      },
    ],
  },
  'CM-037-L01': {
    id: 'CM-037-L01',
    moduleId: 'CM-037',
    moduleTitle: 'Documentation and responsible projects',
    competencyId: 'TOOL-05',
    competencyTitle: 'Write project READMEs, reproduction steps, and transparent architecture documentation',
    title: 'Crafting Comprehensive Project READMEs with Setup and Verification Guides',
    family: 'Engineering',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm037l01-v1',
    exercises: [
      {
        id: 'chk-cm037-l01',
        title: 'Guided Understanding Check: Identifying Flaws in Project Setup Guides',
        kind: 'guided_check',
      },
      {
        id: 'prac-cm037-l01',
        title: 'Independent Practice: Structuring an Open-Source Project README',
        kind: 'independent_practice',
      },
    ],
  },
  'CM-044-L02': {
    id: 'CM-044-L02',
    moduleId: 'CM-044',
    moduleTitle: 'HTTP communication',
    competencyId: 'CS-06',
    competencyTitle: 'Trace HTTP request-response cycles, methods, headers and status codes',
    title: 'Selecting HTTP Methods and Status Codes: Safe, Idempotent, and REST Semantics',
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm044l02-v1',
    exercises: [
      {
        id: 'chk-cm044-l02',
        title: 'Guided Understanding Check: Distinguishing 401 Unauthorized from 403 Forbidden',
        kind: 'guided_check',
      },
      {
        id: 'prac-cm044-l02',
        title: 'Independent Practice: Mapping RESTful API Operations',
        kind: 'independent_practice',
      },
    ],
  },
  'CM-044-L03': {
    id: 'CM-044-L03',
    moduleId: 'CM-044',
    moduleTitle: 'HTTP communication',
    competencyId: 'CS-06',
    competencyTitle: 'Trace HTTP request-response cycles, methods, headers and status codes',
    title: 'Debugging HTTP Failures: Missing Resources, Malformed Payloads, and Network Errors',
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm044l03-v1',
    exercises: [
      {
        id: 'chk-cm044-l03',
        title: 'Guided Understanding Check: fetch() Promise Rejection Semantics',
        kind: 'guided_check',
      },
      {
        id: 'prac-cm044-l03',
        title: 'Independent Practice: Robust Fetch Client Wrapper',
        kind: 'independent_practice',
      },
    ],
  },

  'CM-045-L01': {
    id: 'CM-045-L01',
    moduleId: 'CM-045',
    moduleTitle: "Relational structure",
    competencyId: 'CS-07',
    competencyTitle: "Identify rows, columns, keys and table grain",
    title: "Relational Foundations: Rows, Columns, Keys, and Table Grain",
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm045l01-v1',
    exercises: [
      {
        id: 'chk-cm045-l01',
        title: "Guided Understanding Check: Identifying Primary Keys and Table Grain",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm045-l01',
        title: "Independent Practice: Relational Schema Design and Key Selection",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-045-L02': {
    id: 'CM-045-L02',
    moduleId: 'CM-045',
    moduleTitle: "Relational structure",
    competencyId: 'CS-07',
    competencyTitle: "Explain NULL and referential integrity",
    title: "Relational Integrity: NULL Values and Referential Constraints",
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm045l02-v1',
    exercises: [
      {
        id: 'chk-cm045-l02',
        title: "Guided Understanding Check: Three-Valued Logic and Referential Constraints",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm045-l02',
        title: "Independent Practice: Preventing Orphaned Records and Enforcing Referential Integrity",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-045-L03': {
    id: 'CM-045-L03',
    moduleId: 'CM-045',
    moduleTitle: "Relational structure",
    competencyId: 'CS-07',
    competencyTitle: "Find duplicate keys and inconsistent relationships",
    title: "Auditing Relational Data: Duplicate Keys and Inconsistent Relationships",
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm045l03-v1',
    exercises: [
      {
        id: 'chk-cm045-l03',
        title: "Guided Understanding Check: Detecting Orphaned Records",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm045-l03',
        title: "Independent Practice: Finding Duplicate Candidate Keys in a Legacy Table",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-046-L02': {
    id: 'CM-046-L02',
    moduleId: 'CM-046',
    moduleTitle: "SQL foundations",
    competencyId: 'CS-08',
    competencyTitle: "Handle NULL, ordering and limiting results",
    title: "SQL Foundations: NULL Semantics, Result Ordering, and Pagination",
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm046l02-v1',
    exercises: [
      {
        id: 'chk-cm046-l02',
        title: "Guided Understanding Check: Predicting Sort and Pagination Output",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm046-l02',
        title: "Independent Practice: Implementing Safe Backend Pagination",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-046-L03': {
    id: 'CM-046-L03',
    moduleId: 'CM-046',
    moduleTitle: "SQL foundations",
    competencyId: 'CS-08',
    competencyTitle: "Predict SQL output for edge-case records",
    title: "SQL Foundations: Predicting Query Output for Boundary and Edge-Case Records",
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm046l03-v2',
    exercises: [
      {
        id: 'chk-cm046-l03',
        title: "Guided Understanding Check: Predicting NOT IN Output with NULLs",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm046-l03',
        title: "Independent Practice: Defensive Date Range and String Querying",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-047-L01': {
    id: 'CM-047-L01',
    moduleId: 'CM-047',
    moduleTitle: "Joins and aggregation",
    competencyId: 'CS-09',
    competencyTitle: "Build joins and predict row multiplication",
    title: "Relational Joins: Inner Joins, Outer Joins, and Predicting Row Multiplication",
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm047l01-v1',
    exercises: [
      {
        id: 'chk-cm047-l01',
        title: "Guided Understanding Check: Predicting Join Row Counts and Output",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm047-l01',
        title: "Independent Practice: Writing Joins for Un-Enrolled Records",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-047-L02': {
    id: 'CM-047-L02',
    moduleId: 'CM-047',
    moduleTitle: "Joins and aggregation",
    competencyId: 'CS-09',
    competencyTitle: "Aggregate at the correct grain with GROUP BY",
    title: "SQL Aggregations: GROUP BY, Aggregate Functions, and Grain Alignment",
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm047l02-v1',
    exercises: [
      {
        id: 'chk-cm047-l02',
        title: "Guided Understanding Check: Counting Child Records Across a LEFT JOIN",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm047-l02',
        title: "Independent Practice: Writing a Multi-Metric Summary at Author Grain",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-047-L03': {
    id: 'CM-047-L03',
    moduleId: 'CM-047',
    moduleTitle: "Joins and aggregation",
    competencyId: 'CS-09',
    competencyTitle: "Distinguish WHERE and HAVING in grouped queries",
    title: "Filtering Aggregations: Distinguishing WHERE and HAVING Clauses",
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm047l03-v1',
    exercises: [
      {
        id: 'chk-cm047-l03',
        title: "Guided Understanding Check: Selecting Between WHERE and HAVING",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm047-l03',
        title: "Independent Practice: Writing a High-Performance Filtered Aggregation Query",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-048-L01': {
    id: 'CM-048-L01',
    moduleId: 'CM-048',
    moduleTitle: "DB design and transactions",
    competencyId: 'CS-10',
    competencyTitle: "Normalize a simple relational schema",
    title: "Relational Schema Design: Normalization to 1NF, 2NF, and 3NF",
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm048l01-v1',
    exercises: [
      {
        id: 'chk-cm048-l01',
        title: "Guided Understanding Check: Identifying 2NF vs 3NF Violations",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm048-l01',
        title: "Independent Practice: Refactoring a Denormalized Patient Billing Table to 3NF",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-048-L02': {
    id: 'CM-048-L02',
    moduleId: 'CM-048',
    moduleTitle: "DB design and transactions",
    competencyId: 'CS-10',
    competencyTitle: "Explain index trade-offs with a query example",
    title: "Database Indexing: B-Tree Mechanics, Query Acceleration, and Write Trade-Offs",
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm048l02-v1',
    exercises: [
      {
        id: 'chk-cm048-l02',
        title: "Guided Understanding Check: The Leftmost Prefix Rule in Composite Indexes",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm048-l02',
        title: "Independent Practice: Evaluating Index Trade-Offs for High-Throughput Ingestion",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-048-L03': {
    id: 'CM-048-L03',
    moduleId: 'CM-048',
    moduleTitle: "DB design and transactions",
    competencyId: 'CS-10',
    competencyTitle: "Trace ACID properties and transaction anomalies",
    title: "Database Transactions: ACID Guarantees and Concurrency Anomalies",
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm048l03-v1',
    exercises: [
      {
        id: 'chk-cm048-l03',
        title: "Guided Understanding Check: Identifying Concurrency Anomalies",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm048-l03',
        title: "Independent Practice: Implementing Atomic Ticket Reservation with Rollback",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-049-L01': {
    id: 'CM-049-L01',
    moduleId: 'CM-049',
    moduleTitle: "OOP principles",
    competencyId: 'CS-11',
    competencyTitle: "Explain abstraction and encapsulation with code",
    title: "Object-Oriented Programming: Abstraction and Encapsulation in Practice",
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm049l01-v1',
    exercises: [
      {
        id: 'chk-cm049-l01',
        title: "Guided Understanding Check: Identifying Genuine Encapsulation",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm049-l01',
        title: "Independent Practice: Designing an Encapsulated Password Manager Entry",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-049-L02': {
    id: 'CM-049-L02',
    moduleId: 'CM-049',
    moduleTitle: "OOP principles",
    competencyId: 'CS-11',
    competencyTitle: "Compare composition and inheritance",
    title: "Object-Oriented Design: Composition over Inheritance",
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm049l02-v1',
    exercises: [
      {
        id: 'chk-cm049-l02',
        title: "Guided Understanding Check: Selecting Between Composition and Inheritance",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm049-l02',
        title: "Independent Practice: Refactoring Inheritance to Composition with Dependency Injection",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-049-L03': {
    id: 'CM-049-L03',
    moduleId: 'CM-049',
    moduleTitle: "OOP principles",
    competencyId: 'CS-11',
    competencyTitle: "Reason about polymorphism and interface contracts",
    title: "Object-Oriented Design: Polymorphism, Dynamic Dispatch, and Interface Contracts",
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm049l03-v1',
    exercises: [
      {
        id: 'chk-cm049-l03',
        title: "Guided Understanding Check: Detecting Liskov Substitution Principle Violations",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm049-l03',
        title: "Independent Practice: Refactoring Type Inspection into Polymorphic Dynamic Dispatch",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-050-L01': {
    id: 'CM-050-L01',
    moduleId: 'CM-050',
    moduleTitle: "Requirements and SDLC",
    competencyId: 'CS-12',
    competencyTitle: "Elicit requirements and identify acceptance criteria",
    title: "Software Requirements: User Stories, Acceptance Criteria, and Observable Specifications",
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm050l01-v1',
    exercises: [
      {
        id: 'chk-cm050-l01',
        title: "Guided Understanding Check: Identifying Observable Acceptance Criteria",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm050-l01',
        title: "Independent Practice: Writing Acceptance Criteria for an Account Deletion Feature",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-060-L03': {
    id: 'CM-060-L03',
    moduleId: 'CM-060',
    moduleTitle: "Recursion",
    competencyId: 'DSA-06',
    competencyTitle: "Convert a simple recursion to iteration",
    title: "Algorithmic Transformations: Converting Recursion to Iteration",
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm060l03-v2',
    exercises: [
      {
        id: 'chk-cm060-l03',
        title: "Guided Understanding Check: Identifying Space Complexity of Recursive vs Iterative Algorithms",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm060-l03',
        title: "Independent Practice: Converting a Recursive String Reversal to Iteration",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-061-L01': {
    id: 'CM-061-L01',
    moduleId: 'CM-061',
    moduleTitle: "Lists, stacks and queues",
    competencyId: 'DSA-07',
    competencyTitle: "Implement stack and queue operations",
    title: "Linear Data Structures: Implementing Stack (LIFO) and Queue (FIFO) Operations",
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm061l01-v1',
    exercises: [
      {
        id: 'chk-cm061-l01',
        title: "Guided Understanding Check: Tracing Stack and Queue Operations",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm061-l01',
        title: "Independent Practice: Implementing an Undo/Redo Action Manager with Stacks",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-061-L02': {
    id: 'CM-061-L02',
    moduleId: 'CM-061',
    moduleTitle: "Lists, stacks and queues",
    competencyId: 'DSA-07',
    competencyTitle: "Use linked structures and explain pointer updates",
    title: "Linked Structures: Node Pointers, Memory Discontinuity, and Pointer Updates",
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm061l02-v1',
    exercises: [
      {
        id: 'chk-cm061-l02',
        title: "Guided Understanding Check: Identifying Pointer Update Sequences",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm061-l02',
        title: "Independent Practice: Deleting a Node with a Specific Target Value",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-061-L03': {
    id: 'CM-061-L03',
    moduleId: 'CM-061',
    moduleTitle: "Lists, stacks and queues",
    competencyId: 'DSA-07',
    competencyTitle: "Solve a task using FIFO or LIFO behavior",
    title: "Applied Problem Solving: LIFO Stack and FIFO Queue Real-World Challenges",
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm061l03-v1',
    exercises: [
      {
        id: 'chk-cm061-l03',
        title: "Guided Understanding Check: Identifying Failures in Bracket Validation",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm061-l03',
        title: "Independent Practice: Implementing a Call Center Waitlist with FIFO Queue",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-065-L01': {
    id: 'CM-065-L01',
    moduleId: 'CM-065',
    moduleTitle: "Greedy design",
    competencyId: 'DSA-11',
    competencyTitle: "Choose a plausible greedy ordering",
    title: "Greedy Algorithms: Candidate Orderings, Heuristics, and Counterexample Proving",
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm065l01-v1',
    exercises: [
      {
        id: 'chk-cm065-l01',
        title: "Guided Understanding Check: Identifying Counterexamples to Greedy Orderings",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm065-l01',
        title: "Independent Practice: Selecting the Provably Optimal Greedy Ordering for Interval Scheduling",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-062-L01': {
    id: 'CM-062-L01',
    moduleId: 'CM-062',
    moduleTitle: "Trees",
    competencyId: 'DSA-08',
    competencyTitle: "Traverse binary trees in multiple orders",
    title: "Binary Tree Traversals: Preorder, Inorder, Postorder, and Level-Order Exploration",
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm062l01-v1',
    exercises: [
      {
        id: 'chk-cm062-l01',
        title: "Guided Understanding Check: Identifying Traversal Orders",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm062-l01',
        title: "Independent Practice: Postorder Traversal and Edge-Case Handling",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-062-L02': {
    id: 'CM-062-L02',
    moduleId: 'CM-062',
    moduleTitle: "Trees",
    competencyId: 'DSA-08',
    competencyTitle: "Maintain BST ordering through searches",
    title: "Binary Search Trees: Maintaining Ordering Invariants Through Searches and Lookups",
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm062l02-v1',
    exercises: [
      {
        id: 'chk-cm062-l02',
        title: "Guided Understanding Check: Identifying BST Violations",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm062-l02',
        title: "Independent Practice: BST Search Path and Worst-Case Degeneration",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-062-L03': {
    id: 'CM-062-L03',
    moduleId: 'CM-062',
    moduleTitle: "Trees",
    competencyId: 'DSA-08',
    competencyTitle: "Reason about depth, balance and empty-tree cases",
    title: "Tree Metrics & Structural Invariants: Depth, Height, Balance, and Edge Cases",
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm062l03-v1',
    exercises: [
      {
        id: 'chk-cm062-l03',
        title: "Guided Understanding Check: Calculating Node Height and Depth",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm062-l03',
        title: "Independent Practice: Theoretical Minimum and Maximum Tree Heights",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-063-L01': {
    id: 'CM-063-L01',
    moduleId: 'CM-063',
    moduleTitle: "Heaps and priority",
    competencyId: 'DSA-09',
    competencyTitle: "Implement heap insertion and extraction conceptually",
    title: "Binary Heaps: Invariants, Array Indexing, Sift-Up, and Sift-Down",
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm063l01-v1',
    exercises: [
      {
        id: 'chk-cm063-l01',
        title: "Guided Understanding Check: Calculating Heap Array Relationships",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm063-l01',
        title: "Independent Practice: Tracing Sift-Up on Insertion",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-063-L02': {
    id: 'CM-063-L02',
    moduleId: 'CM-063',
    moduleTitle: "Heaps and priority",
    competencyId: 'DSA-09',
    competencyTitle: "Use a priority queue for ordered processing",
    title: "Priority Queues: Dynamic Scheduling, Priority Invariants, and Tie-Breaking",
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm063l02-v1',
    exercises: [
      {
        id: 'chk-cm063-l02',
        title: "Guided Understanding Check: Predicting Priority Queue Extraction Sequence",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm063-l02',
        title: "Independent Practice: Priority Queue vs Sorted Array Trade-offs",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-063-L03': {
    id: 'CM-063-L03',
    moduleId: 'CM-063',
    moduleTitle: "Heaps and priority",
    competencyId: 'DSA-09',
    competencyTitle: "Compare heap selection with sorting alternatives",
    title: "Selection Algorithms: Top-K Extraction, Bounded Heaps, and Sorting Trade-Offs",
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm063l03-v1',
    exercises: [
      {
        id: 'chk-cm063-l03',
        title: "Guided Understanding Check: Selecting Algorithm for Streaming Top-K",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm063-l03',
        title: "Independent Practice: Finding the Kth Smallest Element",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-064-L01': {
    id: 'CM-064-L01',
    moduleId: 'CM-064',
    moduleTitle: "Graphs and traversal",
    competencyId: 'DSA-10',
    competencyTitle: "Represent graphs as adjacency lists",
    title: "Graph Representation: Vertices, Edges, Adjacency Lists, and Memory Complexity",
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm064l01-v1',
    exercises: [
      {
        id: 'chk-cm064-l01',
        title: "Guided Understanding Check: Calculating Space Complexity of a Sparse Graph",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm064-l01',
        title: "Independent Practice: Representing Directed Graphs with Sinks and Isolated Nodes",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-064-L02': {
    id: 'CM-064-L02',
    moduleId: 'CM-064',
    moduleTitle: "Graphs and traversal",
    competencyId: 'DSA-10',
    competencyTitle: "Implement BFS with a queue and visited structure",
    title: "Breadth-First Search: Queue Mechanics, Visited Placement, and Shortest Paths",
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm064l02-v1',
    exercises: [
      {
        id: 'chk-cm064-l02',
        title: "Guided Understanding Check: Consequence of Delayed Visited Marking",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm064-l02',
        title: "Independent Practice: Tracing BFS Output on an Unweighted Graph",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-064-L03': {
    id: 'CM-064-L03',
    moduleId: 'CM-064',
    moduleTitle: "Graphs and traversal",
    competencyId: 'DSA-10',
    competencyTitle: "Implement DFS with explicit stack or recursion",
    title: "Depth-First Search: Recursive Exploration, Explicit Stack, and Order Conventions",
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm064l03-v1',
    exercises: [
      {
        id: 'chk-cm064-l03',
        title: "Guided Understanding Check: Comparing Stack Push Order and Traversal Sequence",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm064-l03',
        title: "Independent Practice: Tracing Recursive DFS Output and Backtracking",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-064-L04': {
    id: 'CM-064-L04',
    moduleId: 'CM-064',
    moduleTitle: "Graphs and traversal",
    competencyId: 'DSA-10',
    competencyTitle: "Diagnose traversal cycles and disconnected components",
    title: "Graph Diagnostics: Cycle Detection, 3-Coloring, and Disconnected Components",
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm064l04-v1',
    exercises: [
      {
        id: 'chk-cm064-l04',
        title: "Guided Understanding Check: Identifying Cycles in Directed Graphs",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm064-l04',
        title: "Independent Practice: Counting Connected Components in an Undirected Network",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-072-L02': {
    id: 'CM-072-L02',
    moduleId: 'CM-072',
    moduleTitle: "Logical reasoning",
    competencyId: 'APT-03',
    competencyTitle: "Solve syllogisms and logical deductions",
    title: "Categorical Syllogisms: Quantifiers, Euler Diagrams, and the Countermodel Method",
    family: 'Placement',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm072l02-v1',
    exercises: [
      {
        id: 'chk-cm072-l02',
        title: "Guided Understanding Check: Validating Syllogistic Deductions",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm072-l02',
        title: "Independent Practice: Disproving Syllogisms with Countermodels",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-072-L03': {
    id: 'CM-072-L03',
    moduleId: 'CM-072',
    moduleTitle: "Logical reasoning",
    competencyId: 'APT-03',
    competencyTitle: "Distinguish valid inference from plausible guessing",
    title: "Conditional Reasoning: Modus Ponens, Modus Tollens, and Fallacies of Plausibility",
    family: 'Placement',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm072l03-v1',
    exercises: [
      {
        id: 'chk-cm072-l03',
        title: "Guided Understanding Check: Identifying Valid Conditional Forms",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm072-l03',
        title: "Independent Practice: Distinguishing Fallacy from Valid Deduction",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-072-L04': {
    id: 'CM-072-L04',
    moduleId: 'CM-072',
    moduleTitle: "Logical reasoning",
    competencyId: 'APT-03',
    competencyTitle: "Practice multi-step reasoning puzzles",
    title: "Constraint Satisfaction: Linear Arrangements, Logic Grids, and Deductive Elimination",
    family: 'Placement',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm072l04-v1',
    exercises: [
      {
        id: 'chk-cm072-l04',
        title: "Guided Understanding Check: Solving a Circular Seating Deduction",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm072-l04',
        title: "Independent Practice: Deductive Attribute Matching",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-073-L01': {
    id: 'CM-073-L01',
    moduleId: 'CM-073',
    moduleTitle: "Verbal ability",
    competencyId: 'APT-04',
    competencyTitle: "Find claims and evidence in reading passages",
    title: "Reading Comprehension: Distinguishing Primary Claims from Empirical Evidence",
    family: 'Placement',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm073l01-v1',
    exercises: [
      {
        id: 'chk-cm073-l01',
        title: "Guided Understanding Check: Identifying Text-Grounded Evidence",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm073-l01',
        title: "Independent Practice: Distinguishing Author Opinion from Factual Evidence",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-073-L03': {
    id: 'CM-073-L03',
    moduleId: 'CM-073',
    moduleTitle: "Verbal ability",
    competencyId: 'APT-04',
    competencyTitle: "Infer context-sensitive word meanings",
    title: "Contextual Vocabulary: Polysemy, Structural Clues, and Precision Interpretation",
    family: 'Placement',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm073l03-v1',
    exercises: [
      {
        id: 'chk-cm073-l03',
        title: "Guided Understanding Check: Inferring Polysemous Word Meanings",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm073-l03',
        title: "Independent Practice: Context Clues via Contrast and Restatement",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-073-L04': {
    id: 'CM-073-L04',
    moduleId: 'CM-073',
    moduleTitle: "Verbal ability",
    competencyId: 'APT-04',
    competencyTitle: "Summarize an argument without adding unsupported facts",
    title: "Faithful Synthesis: Summarizing Arguments Without Distortions or Extrapolations",
    family: 'Placement',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm073l04-v1',
    exercises: [
      {
        id: 'chk-cm073-l04',
        title: "Guided Understanding Check: Identifying the Faithful Summary",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm073-l04',
        title: "Independent Practice: Detecting the Unsupported Addition Trap",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-074-L01': {
    id: 'CM-074-L01',
    moduleId: 'CM-074',
    moduleTitle: "Mock screening strategy",
    competencyId: 'APT-05',
    competencyTitle: "Distinguish untimed learning from timed simulation",
    title: "Assessment Mastery: Untimed Learning, Deliberate Practice, and Realistic Simulation",
    family: 'Placement',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm074l01-v1',
    exercises: [
      {
        id: 'chk-cm074-l01',
        title: "Guided Understanding Check: Choosing the Appropriate Preparation Environment",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm074-l01',
        title: "Independent Practice: Distinguishing Recognition from Independent Retrieval",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-074-L02': {
    id: 'CM-074-L02',
    moduleId: 'CM-074',
    moduleTitle: "Mock screening strategy",
    competencyId: 'APT-05',
    competencyTitle: "Review section-specific errors without inflated scores",
    title: "Post-Assessment Error Taxonomy: Honest Scoring, Error Logging, and Targeted Remediation",
    family: 'Placement',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm074l02-v1',
    exercises: [
      {
        id: 'chk-cm074-l02',
        title: "Guided Understanding Check: Categorizing Error Types",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm074-l02',
        title: "Independent Practice: Calculating Honest Diagnostic Scores",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-074-L03': {
    id: 'CM-074-L03',
    moduleId: 'CM-074',
    moduleTitle: "Mock screening strategy",
    competencyId: 'APT-05',
    competencyTitle: "Plan aptitude and coding time allocation",
    title: "Strategic Assessment Pacing: Section Budgeting, The 3-Pass Triage, and Negative Marking",
    family: 'Placement',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm074l03-v2',
    exercises: [
      {
        id: 'chk-cm074-l03',
        title: "Guided Understanding Check: Mathematical Expected Value of Educated Guessing",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm074-l03',
        title: "Independent Practice: Combating the Sunk Cost Fallacy in Real-Time",
        kind: 'independent_practice',
      },
    ],
  },
  'CM-074-L04': {
    id: 'CM-074-L04',
    moduleId: 'CM-074',
    moduleTitle: "Mock screening strategy",
    competencyId: 'APT-05',
    competencyTitle: "Identify accommodations and test-condition limits",
    title: "Testing Rights & Logistics: Navigating Accommodations, Proctoring, and Technical Constraints",
    family: 'Placement',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    contentRevision: 'm4-a2-cm074l04-v2',
    exercises: [
      {
        id: 'chk-cm074-l04',
        title: "Guided Understanding Check: Official Accommodation Request Timelines",
        kind: 'guided_check',
      },
      {
        id: 'prac-cm074-l04',
        title: "Independent Practice: Proctoring Environment Troubleshooting",
        kind: 'independent_practice',
      },
    ],
  },
};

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
