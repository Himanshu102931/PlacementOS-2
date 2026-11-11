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
import { PUBLISHED_LESSON_IDS } from '../data/lessons/manifest'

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
    // Exactly 160 published lessons in the entire system across 53 modules
    expect(stats.publishedLessonsCount).toBe(160)
    // 48 modules are fully authored, 5 modules are partially authored
    expect(stats.partiallyAuthoredModulesCount).toBe(5)
    expect(stats.fullyAuthoredModulesCount).toBe(48)
    // 74 primary modules remain planned outlines (127 - 48 - 5 = 74)
    expect(stats.plannedModulesCount).toBe(74)

    // Accurate entity counts separating 127 primary modules from 30 supplement clusters
    expect(stats.totalPrimaryModules).toBe(127)
    expect(stats.totalSupplementClusters).toBe(30)
    expect(stats.totalPrimaryLeaves).toBe(392)
    expect(stats.totalSupplementLeaves).toBe(35)
    expect(stats.totalLeaves).toBe(427)

    const cm001 = getModuleById('CM-001')
    expect(cm001).toBeDefined()
    expect(cm001?.publicationStatus).toBe('published')
    expect(cm001?.publishedLeafCount).toBe(3)
    expect(cm001?.totalLeafCount).toBe(3)

    const cm002 = getModuleById('CM-002')
    expect(cm002).toBeDefined()
    expect(cm002?.publicationStatus).toBe('published')
    expect(cm002?.publishedLeafCount).toBe(4)
    expect(cm002?.totalLeafCount).toBe(4)

    const l01 = getLeafById('CM-001-L01')
    expect(l01).toBeDefined()
    expect(l01?.isPublished).toBe(true)
    expect(l01?.lessonRoute).toBe('#/lesson/CM-001-L01')

    const l02 = getLeafById('CM-001-L02')
    expect(l02).toBeDefined()
    expect(l02?.isPublished).toBe(true)
    expect(l02?.lessonRoute).toBe('#/lesson/CM-001-L02')

    const l03 = getLeafById('CM-001-L03')
    expect(l03).toBeDefined()
    expect(l03?.isPublished).toBe(true)
    expect(l03?.lessonRoute).toBe('#/lesson/CM-001-L03')

    // Canonical publication verification across all 127 modules
    const fullModules = new Set([
      'CM-001', 'CM-002', 'CM-003', 'CM-004', 'CM-005', 'CM-009', 'CM-010',
      'CM-011', 'CM-012', 'CM-013', 'CM-017', 'CM-019', 'CM-020', 'CM-021',
      'CM-022', 'CM-023', 'CM-024', 'CM-025',
      'CM-030', 'CM-031', 'CM-034', 'CM-035', 'CM-036', 'CM-039', 'CM-040', 'CM-041', 'CM-042',
      'CM-043', 'CM-044', 'CM-045', 'CM-046', 'CM-047', 'CM-048', 'CM-049',
      'CM-056', 'CM-057', 'CM-058', 'CM-059', 'CM-060', 'CM-061', 'CM-062', 'CM-063', 'CM-064',
      'CM-070', 'CM-071', 'CM-072', 'CM-073', 'CM-074',
    ])
    const partialModules = new Map<string, number>([
      ['CM-018', 1],
      ['CM-032', 2],
      ['CM-037', 1],
      ['CM-050', 1],
      ['CM-065', 1],
    ])
    const expectedPublishedLeaves = new Set<string>(PUBLISHED_LESSON_IDS)

    for (let i = 1; i <= 127; i++) {
      const id = `CM-${String(i).padStart(3, '0')}`
      const m = getModuleById(id)
      if (fullModules.has(id)) {
        expect(m?.publicationStatus).toBe('published')
        expect(m?.publishedLeafCount).toBe(m?.totalLeafCount)
        m?.leaves.forEach(l => {
          expect(l.isPublished).toBe(true)
          expect(expectedPublishedLeaves.has(l.id)).toBe(true)
        })
      } else if (partialModules.has(id)) {
        const expectedCount = partialModules.get(id)!
        expect(m?.publicationStatus).toBe('partially_authored')
        expect(m?.publishedLeafCount).toBe(expectedCount)
        const published = m?.leaves.filter(l => l.isPublished)
        expect(published?.length).toBe(expectedCount)
        published?.forEach(l => {
          expect(expectedPublishedLeaves.has(l.id)).toBe(true)
        })
      } else {
        expect(m?.publicationStatus).toBe('planned')
        expect(m?.publishedLeafCount).toBe(0)
        m?.leaves.forEach(l => {
          expect(l.isPublished).toBe(false)
        })
      }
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

    // 4. Availability filter: published (modules with publishedLeafCount > 0)
    const r4 = filterCatalog(all, {
      searchQuery: '',
      divisionFilter: 'all',
      availabilityFilter: 'published',
    })
    expect(r4.modules).toHaveLength(53)
    expect(r4.modules.map(m => m.id)).toEqual([
      'CM-001', 'CM-002', 'CM-003', 'CM-004', 'CM-005', 'CM-009', 'CM-010', 'CM-011', 'CM-012', 'CM-013', 'CM-017', 'CM-018', 'CM-019', 'CM-020', 'CM-021', 'CM-022',
      'CM-023', 'CM-024', 'CM-025',
      'CM-030', 'CM-031', 'CM-032', 'CM-034', 'CM-035', 'CM-036', 'CM-037', 'CM-039', 'CM-040', 'CM-041', 'CM-042', 'CM-043', 'CM-044', 'CM-045', 'CM-046', 'CM-047', 'CM-048', 'CM-049', 'CM-050',
      'CM-056', 'CM-057', 'CM-058', 'CM-059', 'CM-060', 'CM-061', 'CM-062', 'CM-063', 'CM-064', 'CM-065', 'CM-070', 'CM-071', 'CM-072', 'CM-073', 'CM-074',
    ])

    // 4b. Availability filter: partially_authored
    const rPart = filterCatalog(all, {
      searchQuery: '',
      divisionFilter: 'all',
      availabilityFilter: 'partially_authored',
    })
    expect(rPart.modules).toHaveLength(5)
    expect(rPart.modules.map(m => m.id)).toEqual([
      'CM-018', 'CM-032', 'CM-037', 'CM-050', 'CM-065',
    ])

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
