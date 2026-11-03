import fs from 'fs'
import path from 'path'
import { describe, expect, it } from 'vitest'
import {
  ALL_CANONICAL_LEAVES,
  CANONICAL_GAP_CLUSTER_COUNT,
  CANONICAL_GAP_LEAF_COUNT,
  CANONICAL_GAP_SUPPLEMENTS,
  CANONICAL_LEAF_COUNT,
  CANONICAL_MODULE_COUNT,
  CANONICAL_MODULES,
  CANONICAL_PRIMARY_LEAF_COUNT,
  CURRICULUM_DIVISIONS,
} from '../data/curriculum/canonicalCatalog'
import {
  filterCatalog,
  getAllModules,
  getCatalogStats,
  getLeafById,
  getModuleById,
} from '../utils/curriculumCatalog'

describe('Curriculum Catalog Canonical Data & Invariants', () => {
  it('1 & 2 & 3: matches exact row counts of canonical source CSV registers', () => {
    const modCsvPath = path.resolve(process.cwd(), 'docs/research-baseline/02_SPECIFICATIONS/data/CURRICULUM_127_MODULE_INDEX.csv')
    const leafCsvPath = path.resolve(process.cwd(), 'docs/research-baseline/02_SPECIFICATIONS/data/CURRICULUM_427_LEAF_OUTLINES.csv')

    const modLines = fs.readFileSync(modCsvPath, 'utf8').trim().split(/\r?\n/).filter(l => l.trim().length > 0)
    const leafLines = fs.readFileSync(leafCsvPath, 'utf8').trim().split(/\r?\n/).filter(l => l.trim().length > 0)

    // minus 1 for header line
    const rawModuleDataRows = modLines.length - 1
    const rawLeafDataRows = leafLines.length - 1

    expect(rawModuleDataRows).toBe(127)
    expect(rawLeafDataRows).toBe(427)

    expect(CANONICAL_MODULE_COUNT).toBe(127)
    expect(CANONICAL_LEAF_COUNT).toBe(427)
    expect(CANONICAL_PRIMARY_LEAF_COUNT).toBe(392)
    expect(CANONICAL_GAP_LEAF_COUNT).toBe(35)
    expect(CANONICAL_GAP_CLUSTER_COUNT).toBe(30)

    expect(CANONICAL_MODULES).toHaveLength(127)
    expect(CANONICAL_GAP_SUPPLEMENTS).toHaveLength(30)
    expect(ALL_CANONICAL_LEAVES).toHaveLength(427)
  })

  it('4: guarantees unique stable module IDs and valid parent-leaf relationships', () => {
    // Unique module IDs
    const moduleIds = CANONICAL_MODULES.map(m => m.id)
    const uniqueModuleIds = new Set(moduleIds)
    expect(uniqueModuleIds.size).toBe(127)

    // Check consecutive CM-001 through CM-127
    for (let i = 1; i <= 127; i++) {
      const paddedId = `CM-${String(i).padStart(3, '0')}`
      expect(uniqueModuleIds.has(paddedId)).toBe(true)
    }

    // Unique leaf IDs
    const leafIds = ALL_CANONICAL_LEAVES.map(l => l.id)
    const uniqueLeafIds = new Set(leafIds)
    expect(uniqueLeafIds.size).toBe(427)

    // Every primary leaf has a valid parent module in CANONICAL_MODULES
    const primaryLeaves = ALL_CANONICAL_LEAVES.filter(l => l.id.startsWith('CM-'))
    expect(primaryLeaves).toHaveLength(392)
    primaryLeaves.forEach(leaf => {
      expect(uniqueModuleIds.has(leaf.parentModuleId)).toBe(true)
      const parent = getModuleById(leaf.parentModuleId)
      expect(parent).toBeDefined()
      expect(parent?.leaves.some(l => l.id === leaf.id)).toBe(true)
    })

    // Every gap leaf has a valid parent cluster in CANONICAL_GAP_SUPPLEMENTS
    const gapLeaves = ALL_CANONICAL_LEAVES.filter(l => l.id.startsWith('CG-'))
    expect(gapLeaves).toHaveLength(35)
    const gapClusterIds = new Set(CANONICAL_GAP_SUPPLEMENTS.map(g => g.id))
    gapLeaves.forEach(leaf => {
      expect(gapClusterIds.has(leaf.parentModuleId)).toBe(true)
    })
  })

  it('5: verifies curriculum divisions grouping and count integrity', () => {
    expect(CURRICULUM_DIVISIONS).toHaveLength(6)

    const foundationsDiv = CURRICULUM_DIVISIONS.find(d => d.id === 'foundations-programming')
    expect(foundationsDiv).toBeDefined()
    expect(foundationsDiv?.moduleCount).toBe(38)
    expect(foundationsDiv?.leafCount).toBe(118)

    const csCoreDiv = CURRICULUM_DIVISIONS.find(d => d.id === 'cs-core')
    expect(csCoreDiv).toBeDefined()
    expect(csCoreDiv?.moduleCount).toBe(17)
    expect(csCoreDiv?.leafCount).toBe(51)

    const dsaDiv = CURRICULUM_DIVISIONS.find(d => d.id === 'dsa')
    expect(dsaDiv).toBeDefined()
    expect(dsaDiv?.moduleCount).toBe(14)
    expect(dsaDiv?.leafCount).toBe(43)

    const placementDiv = CURRICULUM_DIVISIONS.find(d => d.id === 'placement')
    expect(placementDiv).toBeDefined()
    expect(placementDiv?.moduleCount).toBe(8)
    expect(placementDiv?.leafCount).toBe(30)

    const tracksDiv = CURRICULUM_DIVISIONS.find(d => d.id === 'tracks-exploration')
    expect(tracksDiv).toBeDefined()
    expect(tracksDiv?.moduleCount).toBe(50)
    expect(tracksDiv?.leafCount).toBe(150)

    const gapDiv = CURRICULUM_DIVISIONS.find(d => d.id === 'gap-supplements')
    expect(gapDiv).toBeDefined()
    expect(gapDiv?.moduleCount).toBe(30)
    expect(gapDiv?.leafCount).toBe(35)

    // Sum of primary modules = 127
    const primarySum = (foundationsDiv?.moduleCount || 0) +
      (csCoreDiv?.moduleCount || 0) +
      (dsaDiv?.moduleCount || 0) +
      (placementDiv?.moduleCount || 0) +
      (tracksDiv?.moduleCount || 0)
    expect(primarySum).toBe(127)

    // Sum of leaves = 427
    const leafSum = (foundationsDiv?.leafCount || 0) +
      (csCoreDiv?.leafCount || 0) +
      (dsaDiv?.leafCount || 0) +
      (placementDiv?.leafCount || 0) +
      (tracksDiv?.leafCount || 0) +
      (gapDiv?.leafCount || 0)
    expect(leafSum).toBe(427)
  })

  it('10 & 12: accurately distinguishes published lessons from planned outlines and separates core from supplement counts', () => {
    const stats = getCatalogStats()
    // Exactly 1 published lesson in the entire system: CM-001-L01
    expect(stats.publishedLessonsCount).toBe(1)
    // Module CM-001 is partially authored (1 of 3 leaves live)
    expect(stats.partiallyAuthoredModulesCount).toBe(1)
    // 126 modules remain planned outlines
    expect(stats.plannedModulesCount).toBe(126)

    // Accurate entity counts separating 127 primary modules from 30 supplement clusters
    expect(stats.totalPrimaryModules).toBe(127)
    expect(stats.totalSupplementClusters).toBe(30)
    expect(stats.totalPrimaryLeaves).toBe(392)
    expect(stats.totalSupplementLeaves).toBe(35)
    expect(stats.totalLeaves).toBe(427)

    const cm001 = getModuleById('CM-001')
    expect(cm001).toBeDefined()
    expect(cm001?.publicationStatus).toBe('partially_authored')
    expect(cm001?.publishedLeafCount).toBe(1)
    expect(cm001?.totalLeafCount).toBe(3)

    const l01 = getLeafById('CM-001-L01')
    expect(l01).toBeDefined()
    expect(l01?.isPublished).toBe(true)
    expect(l01?.lessonRoute).toBe('#/lesson/CM-001-L01')

    const l02 = getLeafById('CM-001-L02')
    expect(l02).toBeDefined()
    expect(l02?.isPublished).toBe(false)
    expect(l02?.lessonRoute).toBeUndefined()

    // No false publication of any other module
    for (let i = 2; i <= 127; i++) {
      const id = `CM-${String(i).padStart(3, '0')}`
      const m = getModuleById(id)
      expect(m?.publicationStatus).toBe('planned')
      expect(m?.publishedLeafCount).toBe(0)
      m?.leaves.forEach(l => {
        expect(l.isPublished).toBe(false)
      })
    }
  })

  it('6 & 7 & 8: filters catalog by search query, division, and availability', () => {
    const all = getAllModules(true)

    // 1. Search by module ID
    const r1 = filterCatalog(all, {
      searchQuery: 'CM-001',
      divisionFilter: 'all',
      availabilityFilter: 'all',
    })
    expect(r1.modules.some(m => m.id === 'CM-001')).toBe(true)

    // 2. Search by leaf outcome text: e.g. "monotonic stack" in CG-07-S09
    const r2 = filterCatalog(all, {
      searchQuery: 'monotonic stack',
      divisionFilter: 'all',
      availabilityFilter: 'all',
    })
    expect(r2.modules.length).toBeGreaterThan(0)
    expect(r2.matchedLeafIds.has('CG-07-S09')).toBe(true)
    expect(r2.autoExpandedModuleIds.has('CG-07')).toBe(true)

    // 3. Search by term in topics: "relational"
    const r3 = filterCatalog(all, {
      searchQuery: 'relational',
      divisionFilter: 'all',
      availabilityFilter: 'all',
    })
    expect(r3.modules.length).toBeGreaterThan(0)

    // 4. Availability filter: published only
    const r4 = filterCatalog(all, {
      searchQuery: '',
      divisionFilter: 'all',
      availabilityFilter: 'published',
    })
    expect(r4.modules).toHaveLength(1)
    expect(r4.modules[0].id).toBe('CM-001')

    // 5. Division filter: DSA
    const r5 = filterCatalog(all, {
      searchQuery: '',
      divisionFilter: 'dsa',
      availabilityFilter: 'all',
    })
    expect(r5.modules).toHaveLength(14)

    // 6. Nonexistent search term produces empty result
    const r6 = filterCatalog(all, {
      searchQuery: 'xyznonexistentterm12345',
      divisionFilter: 'all',
      availabilityFilter: 'all',
    })
    expect(r6.modules).toHaveLength(0)
    expect(r6.matchedLeafIds.size).toBe(0)
  })
})
