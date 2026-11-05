/**
 * Pure helper functions for querying, searching, and filtering the curriculum catalog.
 */

import {
  ALL_CANONICAL_LEAVES,
  CANONICAL_GAP_SUPPLEMENTS,
  CANONICAL_MODULES,
  CURRICULUM_DIVISIONS,
} from '../data/curriculum/canonicalCatalog'
import type {
  CatalogFilterState,
  CatalogStats,
  CurriculumDivisionMeta,
  CurriculumLeafRecord,
  CurriculumModuleRecord,
} from '../types/curriculum'

/**
 * Returns all modules, optionally including the 30 gap supplement clusters.
 */
export function getAllModules(includeGapSupplements: boolean = true): CurriculumModuleRecord[] {
  if (includeGapSupplements) {
    return [...CANONICAL_MODULES, ...CANONICAL_GAP_SUPPLEMENTS]
  }
  return CANONICAL_MODULES
}

/**
 * Retrieves a module by its canonical ID (case-insensitive).
 */
export function getModuleById(id: string): CurriculumModuleRecord | undefined {
  if (!id) return undefined
  const cleanId = id.trim().toUpperCase()
  return (
    CANONICAL_MODULES.find(m => m.id.toUpperCase() === cleanId) ||
    CANONICAL_GAP_SUPPLEMENTS.find(m => m.id.toUpperCase() === cleanId)
  )
}

/**
 * Retrieves a leaf outcome by its canonical ID (case-insensitive).
 */
export function getLeafById(id: string): CurriculumLeafRecord | undefined {
  if (!id) return undefined
  const cleanId = id.trim().toUpperCase()
  return ALL_CANONICAL_LEAVES.find(l => l.id.toUpperCase() === cleanId)
}

/**
 * Computes live catalog statistics from the authoritative registers.
 */
export function getCatalogStats(): CatalogStats {
  const publishedLessons = ALL_CANONICAL_LEAVES.filter(l => l.isPublished)
  const publishedModules = CANONICAL_MODULES.filter(m => m.publicationStatus === 'published')
  const partiallyAuthored = CANONICAL_MODULES.filter(m => m.publicationStatus === 'partially_authored')
  const planned = CANONICAL_MODULES.filter(m => m.publicationStatus === 'planned')
  const primaryLeaves = ALL_CANONICAL_LEAVES.filter(l => l.id.startsWith('CM-'))
  const supplementLeaves = ALL_CANONICAL_LEAVES.filter(l => l.id.startsWith('CG-'))

  return {
    totalModules: CANONICAL_MODULES.length,
    totalPrimaryModules: CANONICAL_MODULES.length,
    totalSupplementClusters: CANONICAL_GAP_SUPPLEMENTS.length,
    totalLeaves: ALL_CANONICAL_LEAVES.length,
    totalPrimaryLeaves: primaryLeaves.length,
    totalSupplementLeaves: supplementLeaves.length,
    publishedLessonsCount: publishedLessons.length,
    publishedModulesCount: publishedModules.length,
    fullyAuthoredModulesCount: publishedModules.length,
    partiallyAuthoredModulesCount: partiallyAuthored.length,
    plannedModulesCount: planned.length,
  }
}

/**
 * Returns metadata for all divisions.
 */
export function getCurriculumDivisions(): CurriculumDivisionMeta[] {
  return CURRICULUM_DIVISIONS
}

export interface FilterResult {
  /** Modules matching the search and filter criteria */
  modules: CurriculumModuleRecord[]
  /** Count of matching primary curriculum modules (CM-001 through CM-127) */
  primaryModulesCount: number
  /** Count of matching gap supplement clusters (CG-01 through CG-30) */
  supplementClustersCount: number
  /** Count of matching leaves in primary modules */
  primaryLeavesCount: number
  /** Count of matching leaves in supplement clusters */
  supplementLeavesCount: number
  /** Leaf IDs that specifically matched the search query */
  matchedLeafIds: Set<string>
  /** IDs of modules that should be automatically expanded because child leaves matched */
  autoExpandedModuleIds: Set<string>
  /** Total count of matching modules and clusters combined */
  totalMatchingModules: number
  /** Total count of leaves in matching modules and clusters */
  totalMatchingLeaves: number
}

/**
 * Pure filter and search function for the curriculum catalog.
 * Supports progressive disclosure: when search matches child leaves, their parent
 * module is surfaced and designated for auto-expansion.
 */
export function filterCatalog(
  allModulesList: CurriculumModuleRecord[],
  filterState: CatalogFilterState,
): FilterResult {
  const query = filterState.searchQuery.trim().toLowerCase()
  const division = filterState.divisionFilter
  const availability = filterState.availabilityFilter

  const matchedLeafIds = new Set<string>()
  const autoExpandedModuleIds = new Set<string>()

  // Helper to calculate partition counts
  const computeCounts = (items: CurriculumModuleRecord[]) => {
    let primaryModulesCount = 0
    let supplementClustersCount = 0
    let primaryLeavesCount = 0
    let supplementLeavesCount = 0

    items.forEach(m => {
      if (m.id.startsWith('CG-') || m.division === 'gap-supplements') {
        supplementClustersCount++
        supplementLeavesCount += m.totalLeafCount
      } else {
        primaryModulesCount++
        primaryLeavesCount += m.totalLeafCount
      }
    })

    return {
      primaryModulesCount,
      supplementClustersCount,
      primaryLeavesCount,
      supplementLeavesCount,
      totalMatchingModules: items.length,
      totalMatchingLeaves: primaryLeavesCount + supplementLeavesCount,
    }
  }

  // Step 1: Filter by division if specified
  let candidateModules = allModulesList
  if (division !== 'all') {
    candidateModules = candidateModules.filter(m => m.division === division)
  }

  // Step 2: Filter by availability if specified
  if (availability !== 'all') {
    if (availability === 'published') {
      candidateModules = candidateModules.filter(m => m.publishedLeafCount > 0)
    } else if (availability === 'partially_authored') {
      candidateModules = candidateModules.filter(m => m.publicationStatus === 'partially_authored')
    } else if (availability === 'planned') {
      candidateModules = candidateModules.filter(m => m.publicationStatus === 'planned')
    }
  }

  // Step 3: If no search query, return candidate modules with no leaf-specific highlights
  if (!query) {
    const counts = computeCounts(candidateModules)
    return {
      modules: candidateModules,
      ...counts,
      matchedLeafIds,
      autoExpandedModuleIds,
    }
  }

  // Step 4: Text search across module metadata, candidate competencies, leaf titles, objectives, and competencies
  const matchingModules: CurriculumModuleRecord[] = []

  candidateModules.forEach(module => {
    const moduleIdMatch = module.id.toLowerCase().includes(query)
    const moduleTitleMatch = module.title.toLowerCase().includes(query)
    const moduleTopicsMatch = module.proposedTopics.toLowerCase().includes(query)
    const moduleFamilyMatch = module.family.toLowerCase().includes(query)
    const moduleCompetencyMatch = module.candidateCompetencyIds.some(c => c.toLowerCase().includes(query))

    const isDirectModuleMatch =
      moduleIdMatch || moduleTitleMatch || moduleTopicsMatch || moduleFamilyMatch || moduleCompetencyMatch

    // Check leaf matches
    let hasMatchingLeaf = false
    module.leaves.forEach(leaf => {
      const leafIdMatch = leaf.id.toLowerCase().includes(query)
      const leafObjectiveMatch = leaf.learningObjective.toLowerCase().includes(query)
      const leafCompetencyMatch = leaf.relatedCompetencies.some(c => c.toLowerCase().includes(query))
      const leafEvidenceMatch = leaf.proposedEvidenceMethod.toLowerCase().includes(query)

      if (leafIdMatch || leafObjectiveMatch || leafCompetencyMatch || leafEvidenceMatch) {
        matchedLeafIds.add(leaf.id)
        hasMatchingLeaf = true
      }
    })

    if (isDirectModuleMatch || hasMatchingLeaf) {
      matchingModules.push(module)
      if (hasMatchingLeaf) {
        autoExpandedModuleIds.add(module.id)
      }
    }
  })

  const counts = computeCounts(matchingModules)

  return {
    modules: matchingModules,
    ...counts,
    matchedLeafIds,
    autoExpandedModuleIds,
  }
}
