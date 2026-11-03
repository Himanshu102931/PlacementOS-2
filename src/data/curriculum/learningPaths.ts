/**
 * PlacementOS 2.0 - Authoritative Learning Paths Definition
 *
 * PROVENANCE AND DESIGN NOTICE:
 * Learning paths in PlacementOS 2.0 curate and sequence existing canonical modules
 * from CURRICULUM_127_MODULE_INDEX without creating new authoritative module records
 * or duplicating educational content.
 *
 * Invariants:
 * - Every referenced moduleId exists in CANONICAL_MODULES (CM-001 to CM-127).
 * - No fake or duplicate lessons are invented.
 * - Publication status is dynamically derived from the authoritative lesson registry.
 * - Selecting or exploring a path is 100% voluntary with zero lock-in or diagnostics.
 * - Free-access policy: Any published lesson can be opened from any path.
 */

import {
  ALL_CANONICAL_LEAVES,
  CANONICAL_MODULES,
} from './canonicalCatalog'
import type {
  CurriculumLeafRecord,
  CurriculumModuleRecord,
} from '../../types/curriculum'

export interface LearningPathSection {
  id: string
  title: string
  description: string
  moduleIds: string[]
}

export interface LearningPath {
  id: string
  title: string
  shortTitle: string
  isRecommended: boolean
  badge: string
  shortDescription: string
  detailedDescription: string
  recommendedPriorKnowledge: string
  prerequisitePolicy: string
  sections: LearningPathSection[]
}

export interface ResolvedSection {
  id: string
  title: string
  description: string
  modules: CurriculumModuleRecord[]
  leaves: CurriculumLeafRecord[]
  publishedLeavesCount: number
}

export interface ResolvedLearningPath {
  id: string
  title: string
  shortTitle: string
  isRecommended: boolean
  badge: string
  shortDescription: string
  detailedDescription: string
  recommendedPriorKnowledge: string
  prerequisitePolicy: string
  moduleCount: number
  leafCount: number
  publishedLeavesCount: number
  sections: ResolvedSection[]
}

export const LEARNING_PATHS: LearningPath[] = [
  {
    id: 'cs-foundations',
    title: 'Computer Science Foundations',
    shortTitle: 'CS Foundations',
    isRecommended: true,
    badge: 'Recommended Starting Point',
    shortDescription:
      'The comprehensive, goal-free pathway building core computational literacy, programming fundamentals, computer systems, and problem-solving without premature career lock-in.',
    detailedDescription:
      'Computer Science Foundations is the central curriculum spine of PlacementOS 2.0. It starts from zero assumed knowledge and progressively covers digital device literacy, computational state transitions, mathematical reasoning, Python, web fundamentals, core computer systems, algorithms, and placement interview readiness.',
    recommendedPriorKnowledge:
      'None. Built from scratch for beginners with zero prior programming experience.',
    prerequisitePolicy:
      'Prerequisites are educational recommendations, not access restrictions. Any published lesson can be opened freely at any time.',
    sections: [
      {
        id: 'sec-digital-literacy',
        title: 'Section 1: Digital Beginner & Device Literacy',
        description:
          'Files, folders, terminal navigation, text editors, safe installations, and browser developer tools.',
        moduleIds: ['CM-001', 'CM-002', 'CM-003', 'CM-004'],
      },
      {
        id: 'sec-computational-thinking',
        title: 'Section 2: Computational Thinking & State',
        description:
          'Step-by-step tracing, variables as state, boolean logic, conditionals, decomposition, and debugging.',
        moduleIds: ['CM-005', 'CM-006', 'CM-007', 'CM-008'],
      },
      {
        id: 'sec-quantitative-foundations',
        title: 'Section 3: Mathematical Foundations for CS',
        description:
          'Discrete mathematics, propositional logic, sets, relations, probability, and algorithmic numeracy.',
        moduleIds: [
          'CM-009',
          'CM-010',
          'CM-011',
          'CM-012',
          'CM-013',
          'CM-014',
          'CM-015',
          'CM-016',
        ],
      },
      {
        id: 'sec-first-programming',
        title: 'Section 4: First Programming Principles',
        description:
          'Universal programming mechanics: variables, types, loops, functions, and transferable execution models.',
        moduleIds: ['CM-017', 'CM-018'],
      },
      {
        id: 'sec-python-programming',
        title: 'Section 5: Programming with Python',
        description:
          'Idiomatic Python syntax, data structures, modules, exceptions, file I/O, and test-driven habits.',
        moduleIds: [
          'CM-019',
          'CM-020',
          'CM-021',
          'CM-022',
          'CM-023',
          'CM-024',
          'CM-025',
          'CM-026',
          'CM-027',
          'CM-028',
          'CM-029',
        ],
      },
      {
        id: 'sec-web-javascript',
        title: 'Section 6: Modern Web & JavaScript Fundamentals',
        description:
          'Web architecture, DOM manipulation, event loops, asynchronous programming, and web APIs.',
        moduleIds: ['CM-030', 'CM-031', 'CM-032', 'CM-033'],
      },
      {
        id: 'sec-engineering-habits',
        title: 'Section 7: Software Engineering Habits & Tools',
        description:
          'Git version control, testing strategies, documentation, reproducible environments, and code quality.',
        moduleIds: ['CM-034', 'CM-035', 'CM-036', 'CM-037', 'CM-038'],
      },
      {
        id: 'sec-systems-core',
        title: 'Section 8: Computer Systems & Architecture',
        description:
          'Operating systems, CPU execution, processes, memory models, networking protocols, and relational databases.',
        moduleIds: [
          'CM-039',
          'CM-040',
          'CM-041',
          'CM-042',
          'CM-043',
          'CM-044',
          'CM-045',
          'CM-046',
          'CM-047',
          'CM-048',
          'CM-049',
          'CM-050',
          'CM-051',
          'CM-052',
          'CM-053',
          'CM-054',
          'CM-055',
        ],
      },
      {
        id: 'sec-algorithms-dsa',
        title: 'Section 9: Data Structures & Algorithms',
        description:
          'Algorithmic complexity (Big-O), linear structures, trees, graphs, sorting, searching, and dynamic programming.',
        moduleIds: [
          'CM-056',
          'CM-057',
          'CM-058',
          'CM-059',
          'CM-060',
          'CM-061',
          'CM-062',
          'CM-063',
          'CM-064',
          'CM-065',
          'CM-066',
          'CM-067',
          'CM-068',
          'CM-069',
        ],
      },
      {
        id: 'sec-placement-readiness',
        title: 'Section 10: Campus Placement & Interview Readiness',
        description:
          'Quantitative aptitude, logical reasoning, verbal ability, technical communication, and mock interviews.',
        moduleIds: [
          'CM-070',
          'CM-071',
          'CM-072',
          'CM-073',
          'CM-074',
          'CM-075',
          'CM-076',
          'CM-077',
        ],
      },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Engineering Track',
    shortTitle: 'Frontend',
    isRecommended: false,
    badge: 'Specialized Role Track',
    shortDescription:
      'Build accessible, responsive user interfaces using semantic HTML, modern CSS, JavaScript, component architecture, and UI testing.',
    detailedDescription:
      'A practical track focused on frontend web engineering. Prepares learners to design, test, and ship responsive, accessible client-side applications that communicate effectively with remote backend APIs.',
    recommendedPriorKnowledge:
      'Basic file navigation and digital literacy. Prior programming helps but is not mandatory.',
    prerequisitePolicy:
      'Prerequisites are educational recommendations, not access restrictions. Any published lesson can be opened freely at any time.',
    sections: [
      {
        id: 'sec-fe-foundations',
        title: 'Section 1: Web Foundations & Digital Fluency',
        description:
          'File management, browser devtools, web architecture, and initial JavaScript scripting.',
        moduleIds: ['CM-001', 'CM-002', 'CM-030', 'CM-031', 'CM-032', 'CM-033'],
      },
      {
        id: 'sec-fe-engineering',
        title: 'Section 2: Engineering Workflow & Source Control',
        description:
          'Git repositories, branches, automated testing, and developer productivity tools.',
        moduleIds: ['CM-034', 'CM-035', 'CM-036'],
      },
      {
        id: 'sec-fe-core',
        title: 'Section 3: Professional Frontend Engineering',
        description:
          'Semantic HTML5, WCAG accessibility, CSS layout engines, responsive design, components, and client state.',
        moduleIds: [
          'CM-083',
          'CM-084',
          'CM-085',
          'CM-086',
          'CM-087',
          'CM-088',
          'CM-089',
          'CM-090',
          'CM-091',
          'CM-092',
        ],
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Engineering Track',
    shortTitle: 'Backend',
    isRecommended: false,
    badge: 'Specialized Role Track',
    shortDescription:
      'Design and build robust server-side APIs, relational database schemas, secure authentication, and scalable backend infrastructure.',
    detailedDescription:
      'Focused server-side specialization covering HTTP APIs, relational databases, query optimization, security, authentication, and background services.',
    recommendedPriorKnowledge:
      'Basic programming syntax in Python or another language.',
    prerequisitePolicy:
      'Prerequisites are educational recommendations, not access restrictions. Any published lesson can be opened freely at any time.',
    sections: [
      {
        id: 'sec-be-programming',
        title: 'Section 1: Server Programming Foundations',
        description:
          'File systems, terminal commands, Python collections, modular code, and error handling.',
        moduleIds: ['CM-001', 'CM-002', 'CM-019', 'CM-020', 'CM-021', 'CM-022', 'CM-023'],
      },
      {
        id: 'sec-be-systems',
        title: 'Section 2: Computer Systems & Networking',
        description:
          'Operating system processes, memory, TCP/IP networking, HTTP protocols, and relational data modeling.',
        moduleIds: ['CM-039', 'CM-040', 'CM-041', 'CM-042', 'CM-043', 'CM-044'],
      },
      {
        id: 'sec-be-core',
        title: 'Section 3: Applied Backend & API Engineering',
        description:
          'RESTful APIs, SQL injection prevention, authentication, authorization, migrations, and automated integration tests.',
        moduleIds: [
          'CM-093',
          'CM-094',
          'CM-095',
          'CM-096',
          'CM-097',
          'CM-098',
          'CM-099',
          'CM-100',
          'CM-101',
          'CM-102',
        ],
      },
    ],
  },
  {
    id: 'fullstack',
    title: 'Full-Stack Engineering Track',
    shortTitle: 'Full-Stack',
    isRecommended: false,
    badge: 'Specialized Role Track',
    shortDescription:
      'Bridge frontend client interfaces and backend services with end-to-end testing, secure data handling, and deployment pipelines.',
    detailedDescription:
      'Brings together client-side UI and server-side services into cohesive, production-grade applications with full-stack type safety, shared validation, and automated testing.',
    recommendedPriorKnowledge:
      'Foundational frontend or backend development experience.',
    prerequisitePolicy:
      'Prerequisites are educational recommendations, not access restrictions. Any published lesson can be opened freely at any time.',
    sections: [
      {
        id: 'sec-fs-fe-core',
        title: 'Section 1: Modern Client Interfaces',
        description:
          'Responsive layouts, accessible controls, and component-based state handling.',
        moduleIds: ['CM-083', 'CM-084', 'CM-085', 'CM-086', 'CM-087'],
      },
      {
        id: 'sec-fs-be-core',
        title: 'Section 2: API & Database Services',
        description:
          'Relational database design, secure endpoint routing, and authentication.',
        moduleIds: ['CM-093', 'CM-094', 'CM-095', 'CM-096', 'CM-097'],
      },
      {
        id: 'sec-fs-integration',
        title: 'Section 3: Full-Stack Integration & Deployment',
        description:
          'End-to-end contracts, cross-layer security, deployment automation, and real-world capstone projects.',
        moduleIds: ['CM-103', 'CM-104', 'CM-105', 'CM-106'],
      },
    ],
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst Track',
    shortTitle: 'Data Analyst',
    isRecommended: false,
    badge: 'Specialized Role Track',
    shortDescription:
      'Derive business insights from structured datasets using spreadsheets, SQL aggregations, grain analysis, and visual storytelling.',
    detailedDescription:
      'Prepares learners to clean, audit, transform, and analyze datasets to answer meaningful business questions without requiring machine learning models.',
    recommendedPriorKnowledge:
      'Basic numeracy and familiarity with tabular data.',
    prerequisitePolicy:
      'Prerequisites are educational recommendations, not access restrictions. Any published lesson can be opened freely at any time.',
    sections: [
      {
        id: 'sec-da-foundations',
        title: 'Section 1: Quantitative & Data Fundamentals',
        description:
          'File management, descriptive statistics, probability concepts, and spreadsheet operations.',
        moduleIds: ['CM-001', 'CM-009', 'CM-010', 'CM-011', 'CM-012'],
      },
      {
        id: 'sec-da-core',
        title: 'Section 2: Relational SQL & Business Analysis',
        description:
          'Data cleaning, SQL aggregations, window functions, KPI tracking, and defensible visual presentation.',
        moduleIds: [
          'CM-107',
          'CM-108',
          'CM-109',
          'CM-110',
          'CM-111',
          'CM-112',
          'CM-113',
          'CM-114',
          'CM-115',
          'CM-116',
        ],
      },
    ],
  },
  {
    id: 'applied-ml',
    title: 'Applied Machine Learning Track',
    shortTitle: 'Applied ML',
    isRecommended: false,
    badge: 'Specialized Role Track',
    shortDescription:
      'Build reproducible machine learning workflows, baseline comparisons, leakage-safe validation, and model error analysis.',
    detailedDescription:
      'Covers practical machine learning from first principles: data preparation, exploratory analysis, baseline models, leakage-free cross-validation, and error auditing.',
    recommendedPriorKnowledge:
      'Python programming fundamentals and introductory linear algebra/calculus.',
    prerequisitePolicy:
      'Prerequisites are educational recommendations, not access restrictions. Any published lesson can be opened freely at any time.',
    sections: [
      {
        id: 'sec-ml-math-python',
        title: 'Section 1: Mathematics & Python for Machine Learning',
        description:
          'Linear algebra intuition, calculus concepts, NumPy, Pandas, and structured data manipulation.',
        moduleIds: ['CM-009', 'CM-013', 'CM-014', 'CM-019', 'CM-020', 'CM-026'],
      },
      {
        id: 'sec-ml-core',
        title: 'Section 2: Applied Machine Learning & Evaluation',
        description:
          'Problem framing, baseline benchmarks, supervised models, leakage defense, fairness audits, and error analysis.',
        moduleIds: [
          'CM-117',
          'CM-118',
          'CM-119',
          'CM-120',
          'CM-121',
          'CM-122',
          'CM-123',
          'CM-124',
          'CM-125',
          'CM-126',
          'CM-127',
        ],
      },
    ],
  },
]

const moduleMap = new Map<string, CurriculumModuleRecord>()
CANONICAL_MODULES.forEach(m => moduleMap.set(m.id.toUpperCase(), m))

const leavesByModuleMap = new Map<string, CurriculumLeafRecord[]>()
ALL_CANONICAL_LEAVES.forEach(leaf => {
  const modId = leaf.parentModuleId ? leaf.parentModuleId.toUpperCase() : ''
  if (!leavesByModuleMap.has(modId)) {
    leavesByModuleMap.set(modId, [])
  }
  leavesByModuleMap.get(modId)!.push(leaf)
})

/**
 * Resolves a learning path by linking its canonical modules and leaf outcomes.
 */
export function resolveLearningPath(path: LearningPath): ResolvedLearningPath {
  const resolvedSections: ResolvedSection[] = path.sections.map(sec => {
    const sectionModules: CurriculumModuleRecord[] = []
    const sectionLeaves: CurriculumLeafRecord[] = []

    sec.moduleIds.forEach(modId => {
      const canonicalMod = moduleMap.get(modId.toUpperCase())
      if (canonicalMod) {
        sectionModules.push(canonicalMod)
        const leaves = leavesByModuleMap.get(modId.toUpperCase()) || []
        leaves.forEach(l => sectionLeaves.push(l))
      }
    })

    const publishedCount = sectionLeaves.filter(l => l.isPublished).length

    return {
      id: sec.id,
      title: sec.title,
      description: sec.description,
      modules: sectionModules,
      leaves: sectionLeaves,
      publishedLeavesCount: publishedCount,
    }
  })

  // Calculate distinct module and leaf counts
  const allSectionModuleIds = new Set<string>()
  const allSectionLeafIds = new Set<string>()
  let totalPublishedLeaves = 0

  resolvedSections.forEach(sec => {
    sec.modules.forEach(m => allSectionModuleIds.add(m.id))
    sec.leaves.forEach(l => {
      if (!allSectionLeafIds.has(l.id)) {
        allSectionLeafIds.add(l.id)
        if (l.isPublished) {
          totalPublishedLeaves++
        }
      }
    })
  })

  return {
    id: path.id,
    title: path.title,
    shortTitle: path.shortTitle,
    isRecommended: path.isRecommended,
    badge: path.badge,
    shortDescription: path.shortDescription,
    detailedDescription: path.detailedDescription,
    recommendedPriorKnowledge: path.recommendedPriorKnowledge,
    prerequisitePolicy: path.prerequisitePolicy,
    moduleCount: allSectionModuleIds.size,
    leafCount: allSectionLeafIds.size,
    publishedLeavesCount: totalPublishedLeaves,
    sections: resolvedSections,
  }
}

/**
 * Returns all learning paths in resolved format.
 */
export function getAllResolvedLearningPaths(): ResolvedLearningPath[] {
  return LEARNING_PATHS.map(resolveLearningPath)
}

/**
 * Retrieves a single learning path by ID, resolved with canonical data.
 */
export function getResolvedLearningPathById(id: string): ResolvedLearningPath | undefined {
  if (!id) return undefined
  const cleanId = id.trim().toLowerCase()
  const path = LEARNING_PATHS.find(p => p.id.toLowerCase() === cleanId)
  if (!path) return undefined
  return resolveLearningPath(path)
}

/**
 * Finds the learning path that contains the given lesson ID,
 * preferring preferredPathId if provided and matching.
 * Defaults to Computer Science Foundations if none match.
 */
export function getPathForLesson(lessonId: string, preferredPathId?: string): ResolvedLearningPath {
  const allPaths = getAllResolvedLearningPaths()
  const cleanLessonId = (lessonId || '').trim().toUpperCase()

  if (preferredPathId) {
    const preferred = allPaths.find(p => p.id.toLowerCase() === preferredPathId.trim().toLowerCase())
    if (preferred && preferred.sections.some(s => s.leaves.some(l => l.id.toUpperCase() === cleanLessonId))) {
      return preferred
    }
  }

  const matchingPath = allPaths.find(p =>
    p.sections.some(s => s.leaves.some(l => l.id.toUpperCase() === cleanLessonId))
  )

  return matchingPath || allPaths[0]
}
