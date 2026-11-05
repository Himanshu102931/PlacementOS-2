const fs = require('fs')
const path = require('path')

function parseCsv(text) {
  const lines = text.split(/\r?\n/).filter(l => l.trim().length > 0)
  const header = parseCsvLine(lines[0])
  const rows = []
  for (let i = 1; i < lines.length; i++) {
    const values = parseCsvLine(lines[i])
    const row = {}
    header.forEach((h, idx) => {
      row[h] = values[idx] || ''
    })
    rows.push(row)
  }
  return rows
}

function parseCsvLine(line) {
  const result = []
  let current = ''
  let inQuotes = false
  for (let i = 0; i < line.length; i++) {
    const char = line[i]
    if (char === '"') {
      inQuotes = !inQuotes
    } else if (char === ',' && !inQuotes) {
      result.push(cleanVal(current))
      current = ''
    } else {
      current += char
    }
  }
  result.push(cleanVal(current))
  return result
}

function cleanVal(v) {
  let s = v.trim()
  if (s.startsWith('"') && s.endsWith('"')) {
    s = s.slice(1, -1).trim()
  }
  return s
}

function cleanId(raw) {
  return raw.replace(/[`"']/g, '').trim()
}

function parseCompetencies(raw) {
  if (!raw) return []
  return raw
    .split(',')
    .map(c => cleanId(c))
    .filter(Boolean)
}

function getDivisionForFamily(family) {
  switch (family) {
    case 'Foundations':
    case 'Math':
    case 'Programming':
    case 'Python':
    case 'JavaScript':
    case 'Engineering':
      return 'foundations-programming'
    case 'CS-Core':
      return 'cs-core'
    case 'DSA':
      return 'dsa'
    case 'Placement':
      return 'placement'
    case 'Exploration':
    case 'Frontend':
    case 'Backend':
    case 'FullStack':
    case 'DataAnalyst':
    case 'AppliedML':
      return 'tracks-exploration'
    case 'GapSupplement':
      return 'gap-supplements'
    default:
      throw new Error(`Unknown family: ${family}`)
  }
}

// 1. Authoritative Source of Published Lesson IDs:
// Read directly from src/data/lessons/manifest.ts
const manifestPath = path.resolve('src/data/lessons/manifest.ts')
if (!fs.existsSync(manifestPath)) {
  throw new Error(`Manifest file not found: ${manifestPath}`)
}
const manifestContent = fs.readFileSync(manifestPath, 'utf8')
const publishedIdsMatch = manifestContent.match(/export const PUBLISHED_LESSON_IDS = \[([\s\S]*?)\] as const/)
if (!publishedIdsMatch) {
  throw new Error('Could not parse PUBLISHED_LESSON_IDS from src/data/lessons/manifest.ts')
}
const publishedIdList = publishedIdsMatch[1]
  .split('\n')
  .map(l => l.replace(/['",\s]/g, '').trim())
  .filter(Boolean)

const PUBLISHED_LESSON_IDS = new Set(publishedIdList)

console.log(`Loaded ${PUBLISHED_LESSON_IDS.size} published lesson IDs from manifest:`, Array.from(PUBLISHED_LESSON_IDS).join(', '))

// Validate that every published ID has a physical authored TS file on disk
publishedIdList.forEach(id => {
  const parts = id.split('-')
  const fileName = `cm${parts[1]}${parts[2]}.ts`
  const lessonFilePath = path.resolve(`src/data/lessons/${fileName}`)
  if (!fs.existsSync(lessonFilePath)) {
    throw new Error(`[INTEGRITY ERROR] Published lesson ${id} declared in manifest but file ${lessonFilePath} does not exist!`)
  }
})

// 2. Authoritative CSV Inputs
const modPath = path.resolve('docs/research-baseline/02_SPECIFICATIONS/data/CURRICULUM_127_MODULE_INDEX.csv')
const leafPath = path.resolve('docs/research-baseline/02_SPECIFICATIONS/data/CURRICULUM_427_LEAF_OUTLINES.csv')

const modRows = parseCsv(fs.readFileSync(modPath, 'utf8'))
const leafRows = parseCsv(fs.readFileSync(leafPath, 'utf8'))

if (modRows.length !== 127) {
  throw new Error(`Expected 127 modules, found ${modRows.length}`)
}
if (leafRows.length !== 427) {
  throw new Error(`Expected 427 leaves, found ${leafRows.length}`)
}

// Check for duplicate IDs in CSVs
const seenModIds = new Set()
modRows.forEach(row => {
  const id = cleanId(row.proposed_module_id)
  if (seenModIds.has(id)) {
    throw new Error(`[INTEGRITY ERROR] Duplicate module ID found in CSV: ${id}`)
  }
  seenModIds.add(id)
})

const seenLeafIds = new Set()
leafRows.forEach(row => {
  const id = cleanId(row.proposed_unit_id)
  if (seenLeafIds.has(id)) {
    throw new Error(`[INTEGRITY ERROR] Duplicate leaf ID found in CSV: ${id}`)
  }
  seenLeafIds.add(id)
})

// Check that every published ID resolves to an authoritative leaf outline
publishedIdList.forEach(id => {
  if (!seenLeafIds.has(id)) {
    throw new Error(`[INTEGRITY ERROR] Published lesson ID ${id} is not present in CURRICULUM_427_LEAF_OUTLINES.csv!`)
  }
})

// Map leaves
const leavesByParent = new Map()
const allLeaves = []

leafRows.forEach(row => {
  const leafId = cleanId(row.proposed_unit_id)
  let parentId = ''
  if (leafId.startsWith('CM-')) {
    const match = leafId.match(/^(CM-\d+)-/)
    if (match) {
      parentId = match[1]
    }
  } else if (leafId.startsWith('CG-')) {
    // Gap supplement, e.g. CG-01-S01 -> CG-01
    const match = leafId.match(/^(CG-\d+)-/)
    if (match) {
      parentId = match[1]
    } else {
      parentId = cleanId(row.family_or_parent.replace('Gap supplement / ', ''))
    }
  }

  const isPublished = PUBLISHED_LESSON_IDS.has(leafId)
  const leafRecord = {
    id: leafId,
    parentModuleId: parentId,
    familyOrParent: cleanId(row.family_or_parent),
    learningObjective: cleanVal(row.proposed_learning_objective),
    relatedCompetencies: parseCompetencies(row.related_competencies),
    proposedEvidenceMethod: cleanId(row.proposed_evidence_method_or_status),
    materialStatus: cleanId(row.material_status),
    isPublished,
    lessonRoute: isPublished ? `#/lesson/${leafId}` : undefined,
  }

  allLeaves.push(leafRecord)

  if (!leavesByParent.has(parentId)) {
    leavesByParent.set(parentId, [])
  }
  leavesByParent.get(parentId).push(leafRecord)
})

// Build 127 primary modules
const canonicalModules = modRows.map(row => {
  const id = cleanId(row.proposed_module_id)
  const family = cleanId(row.family)
  const division = getDivisionForFamily(family)
  const leaves = leavesByParent.get(id) || []
  const publishedLeafCount = leaves.filter(l => l.isPublished).length
  const totalLeafCount = leaves.length

  let publicationStatus = 'planned'
  if (publishedLeafCount === totalLeafCount && totalLeafCount > 0) {
    publicationStatus = 'published'
  } else if (publishedLeafCount > 0) {
    publicationStatus = 'partially_authored'
  }

  return {
    id,
    family,
    division,
    title: cleanVal(row.module_title),
    candidateCompetencyIds: parseCompetencies(row.candidate_competency_ids),
    proposedTopics: cleanVal(row.proposed_topics),
    originalMaterialStatus: cleanId(row.original_material_status),
    leaves,
    publishedLeafCount,
    totalLeafCount,
    publicationStatus,
  }
})

// Build 30 Gap Supplement clusters (CG-01 through CG-30)
const gapModuleIds = Array.from(leavesByParent.keys())
  .filter(k => k.startsWith('CG-'))
  .sort()

const canonicalGapSupplements = gapModuleIds.map(id => {
  const leaves = leavesByParent.get(id) || []
  const publishedLeafCount = leaves.filter(l => l.isPublished).length
  const totalLeafCount = leaves.length

  const title = `Gap Supplement: ${id}`

  return {
    id,
    family: 'GapSupplement',
    division: 'gap-supplements',
    title,
    candidateCompetencyIds: Array.from(new Set(leaves.flatMap(l => l.relatedCompetencies))),
    proposedTopics: leaves.map(l => l.learningObjective).join('; '),
    originalMaterialStatus: 'GAP_OUTLINE_ONLY',
    leaves,
    publishedLeafCount,
    totalLeafCount,
    publicationStatus: publishedLeafCount > 0 ? (publishedLeafCount === totalLeafCount ? 'published' : 'partially_authored') : 'planned',
  }
})

// Division definitions
const divisions = [
  {
    id: 'foundations-programming',
    label: 'Foundations & Programming',
    range: 'CM-001 – CM-038',
    moduleCount: canonicalModules.filter(m => m.division === 'foundations-programming').length,
    leafCount: canonicalModules.filter(m => m.division === 'foundations-programming').reduce((acc, m) => acc + m.totalLeafCount, 0),
    description: 'Digital fluency, computational thinking, mathematical foundations for CS, and initial programming fundamentals (Python & JavaScript).',
  },
  {
    id: 'cs-core',
    label: 'Core Computer Science',
    range: 'CM-039 – CM-055',
    moduleCount: canonicalModules.filter(m => m.division === 'cs-core').length,
    leafCount: canonicalModules.filter(m => m.division === 'cs-core').reduce((acc, m) => acc + m.totalLeafCount, 0),
    description: 'Essential systems fundamentals required for software engineering competence: Operating Systems, Computer Networks, Database Systems, and Architecture.',
  },
  {
    id: 'dsa',
    label: 'Data Structures & Algorithms',
    range: 'CM-056 – CM-069',
    moduleCount: canonicalModules.filter(m => m.division === 'dsa').length,
    leafCount: canonicalModules.filter(m => m.division === 'dsa').reduce((acc, m) => acc + m.totalLeafCount, 0),
    description: 'Algorithmic problem-solving with time and space complexity proofs, practical data structures, and systematic pattern recognition.',
  },
  {
    id: 'placement',
    label: 'Campus Placement Core',
    range: 'CM-070 – CM-077',
    moduleCount: canonicalModules.filter(m => m.division === 'placement').length,
    leafCount: canonicalModules.filter(m => m.division === 'placement').reduce((acc, m) => acc + m.totalLeafCount, 0),
    description: 'Parallel placement preparation track running alongside technical study: Quantitative Aptitude, Logical Reasoning, Verbal Ability, and Technical Interview Readiness.',
  },
  {
    id: 'tracks-exploration',
    label: 'Role-Specific Tracks & Exploration',
    range: 'CM-078 – CM-127',
    moduleCount: canonicalModules.filter(m => m.division === 'tracks-exploration').length,
    leafCount: canonicalModules.filter(m => m.division === 'tracks-exploration').reduce((acc, m) => acc + m.totalLeafCount, 0),
    description: 'Applied career tracks leading to verified capstone projects: Frontend, Backend, Full-Stack, Data Analytics, and Applied ML.',
  },
  {
    id: 'gap-supplements',
    label: 'Curriculum Gap Supplements',
    range: 'CG-01 – CG-30',
    moduleCount: canonicalGapSupplements.length,
    leafCount: canonicalGapSupplements.reduce((acc, m) => acc + m.totalLeafCount, 0),
    description: 'Audited curriculum bridge outcomes and edge-case mastery units addressing real learner transitions across systems.',
  },
]

// Invariant counts
const totalPublishedLeaves = allLeaves.filter(l => l.isPublished).length
const totalPublishedModules = canonicalModules.filter(m => m.publicationStatus === 'published').length
const totalPartiallyAuthoredModules = canonicalModules.filter(m => m.publicationStatus === 'partially_authored').length
const totalPlannedModules = canonicalModules.filter(m => m.publicationStatus === 'planned').length

console.log('--- CURRICULUM VERIFICATION AUDIT ---')
console.log(`Total Published Lessons: ${totalPublishedLeaves}`)
console.log(`Fully Published Modules: ${totalPublishedModules}`)
console.log(`Partially Authored Modules: ${totalPartiallyAuthoredModules}`)
console.log(`Completely Planned Modules: ${totalPlannedModules}`)

// Generate TypeScript code
const tsOutput = `/**
 * PlacementOS 2.0 - Authoritative Canonical Curriculum Catalog
 *
 * PROVENANCE AND VERIFICATION NOTICE:
 * This catalog is derived directly from the canonical curriculum specification files:
 * - docs/research-baseline/02_SPECIFICATIONS/data/CURRICULUM_127_MODULE_INDEX.csv
 * - docs/research-baseline/02_SPECIFICATIONS/data/CURRICULUM_427_LEAF_OUTLINES.csv
 *
 * INVARIANTS:
 * - 127 canonical modules (CM-001 through CM-127)
 * - 427 total leaf outlines (392 module leaves + 35 gap supplement leaves)
 * - 30 gap supplement clusters (CG-01 through CG-30)
 * - ${totalPublishedLeaves} authored & published lessons across ${totalPublishedModules + totalPartiallyAuthoredModules} modules (${totalPublishedModules} fully published, ${totalPartiallyAuthoredModules} partially authored)
 * - Zero fabricated lessons or false claims of mastery
 */

import type {
  CurriculumDivisionMeta,
  CurriculumLeafRecord,
  CurriculumModuleRecord,
} from '../../types/curriculum'

export const CANONICAL_MODULE_COUNT = ${canonicalModules.length}
export const CANONICAL_LEAF_COUNT = ${allLeaves.length}
export const CANONICAL_PRIMARY_LEAF_COUNT = ${canonicalModules.reduce((acc, m) => acc + m.totalLeafCount, 0)}
export const CANONICAL_GAP_LEAF_COUNT = ${canonicalGapSupplements.reduce((acc, m) => acc + m.totalLeafCount, 0)}
export const CANONICAL_GAP_CLUSTER_COUNT = ${canonicalGapSupplements.length}

export const CURRICULUM_DIVISIONS: CurriculumDivisionMeta[] = ${JSON.stringify(divisions, null, 2)}

export const CANONICAL_MODULES: CurriculumModuleRecord[] = ${JSON.stringify(canonicalModules, null, 2)}

export const CANONICAL_GAP_SUPPLEMENTS: CurriculumModuleRecord[] = ${JSON.stringify(canonicalGapSupplements, null, 2)}

export const ALL_CANONICAL_LEAVES: CurriculumLeafRecord[] = ${JSON.stringify(allLeaves, null, 2)}
`

const outPath = path.resolve('src/data/curriculum/canonicalCatalog.ts')
fs.writeFileSync(outPath, tsOutput, 'utf8')

console.log('Successfully generated canonicalCatalog.ts:')
console.log(`- Canonical modules: ${canonicalModules.length}`)
console.log(`- Primary module leaves: ${canonicalModules.reduce((acc, m) => acc + m.totalLeafCount, 0)}`)
console.log(`- Gap supplement clusters: ${canonicalGapSupplements.length}`)
console.log(`- Gap supplement leaves: ${canonicalGapSupplements.reduce((acc, m) => acc + m.totalLeafCount, 0)}`)
console.log(`- Total leaves: ${allLeaves.length}`)
console.log(`- Divisions: ${divisions.length}`)
console.log(`Target: ${outPath}`)
