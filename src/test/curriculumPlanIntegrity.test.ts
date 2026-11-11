import * as fs from 'node:fs'
import * as path from 'node:path'
import { describe, expect, it } from 'vitest'

function parseCsv(text: string): string[][] {
  const lines = text.trim().split(/\r?\n/)
  const rows: string[][] = []
  for (const line of lines) {
    const row: string[] = []
    let cur = ''
    let inQuotes = false
    for (let i = 0; i < line.length; i++) {
      const c = line[i]
      if (c === '"') {
        if (inQuotes && line[i + 1] === '"') {
          cur += '"'
          i++
        } else {
          inQuotes = !inQuotes
        }
      } else if (c === ',' && !inQuotes) {
        row.push(cur.trim())
        cur = ''
      } else {
        cur += c
      }
    }
    row.push(cur.trim())
    rows.push(row)
  }
  return rows
}

describe('M4 Curriculum Plan & Mapping Integrity Gate', () => {
  const planPath = path.resolve('docs/planning/M4_242_CORE_THREE_COMMIT_PLAN.csv')
  const planCsvText = fs.readFileSync(planPath, 'utf8')
  const planRows = parseCsv(planCsvText)
  const header = planRows[0].map(h => h.replace(/^\uFEFF/, '').trim())

  const idIdx = header.indexOf('canonical_outcome_id')
  const modIdx = header.indexOf('canonical_module_id')
  const famIdx = header.indexOf('family')
  const objIdx = header.indexOf('source_objective')
  const trancheIdx = header.indexOf('m4_tranche')

  it('1. verifies plan CSV headers and exact 242-outcome frozen allocation size', () => {
    expect(idIdx).toBeGreaterThanOrEqual(0)
    expect(modIdx).toBeGreaterThanOrEqual(0)
    expect(famIdx).toBeGreaterThanOrEqual(0)
    expect(objIdx).toBeGreaterThanOrEqual(0)
    expect(trancheIdx).toBeGreaterThanOrEqual(0)

    const dataRows = planRows.slice(1)
    expect(dataRows).toHaveLength(242)

    const a1Rows = dataRows.filter(r => r[trancheIdx] === 'M4-A1')
    const a2Rows = dataRows.filter(r => r[trancheIdx] === 'M4-A2')
    const a3Rows = dataRows.filter(r => r[trancheIdx] === 'M4-A3')

    expect(a1Rows).toHaveLength(80)
    expect(a2Rows).toHaveLength(80)
    expect(a3Rows).toHaveLength(82)
  })

  it('2. guarantees zero duplicate outcome IDs across all 242 plan rows', () => {
    const dataRows = planRows.slice(1)
    const ids = dataRows.map(r => r[idIdx])
    const uniqueIds = new Set(ids)
    expect(uniqueIds.size).toBe(242)
  })

  it('3. validates structural integrity of all 80 M4-A2 outcomes in the plan', () => {
    const dataRows = planRows.slice(1)
    const a2Rows = dataRows.filter(r => r[trancheIdx] === 'M4-A2')
    expect(a2Rows).toHaveLength(80)

    for (const r of a2Rows) {
      const outcomeId = r[idIdx]
      const moduleId = r[modIdx]
      const family = r[famIdx]
      const objective = r[objIdx]

      // Format validation
      expect(outcomeId).toMatch(/^CM-\d{3}-L\d{2}$/)
      expect(moduleId).toMatch(/^CM-\d{3}$/)
      expect(outcomeId.startsWith(`${moduleId}-`)).toBe(true)

      // Non-empty, non-trivial fields
      expect(family.length).toBeGreaterThan(0)
      expect(objective.length).toBeGreaterThan(10)
    }
  })

  it('4. guarantees published M4-A1 QA matrix objectives match plan source_objective byte-for-byte', () => {
    const a1MatrixPath = path.resolve('docs/planning/M4_A1_80_OUTCOMES_QA_MATRIX.csv')
    const a1Rows = parseCsv(fs.readFileSync(a1MatrixPath, 'utf8'))
    const a1Header = a1Rows[0].map(h => h.replace(/^\uFEFF/, '').trim())
    const qaIdIdx = a1Header.indexOf('canonical_outcome_id')
    const qaObjIdx = a1Header.indexOf('original_learning_objective')

    const dataRows = planRows.slice(1)
    expect(a1Rows.length - 1).toBe(80)

    for (let i = 1; i < a1Rows.length; i++) {
      const row = a1Rows[i]
      const id = row[qaIdIdx]
      const qaObj = row[qaObjIdx]

      const planMatch = dataRows.find(r => r[idIdx] === id)
      expect(planMatch).toBeDefined()
      expect(planMatch![trancheIdx]).toBe('M4-A1')
      expect(qaObj).toBe(planMatch![objIdx])
    }
  })

  it('5. guarantees published M4-A2 cumulative QA matrix objectives match plan source_objective byte-for-byte', () => {
    const a2MatrixPath = path.resolve('docs/planning/M4_A2_QA_MATRIX.csv')
    const a2Rows = parseCsv(fs.readFileSync(a2MatrixPath, 'utf8'))
    const a2Header = a2Rows[0].map(h => h.replace(/^\uFEFF/, '').trim())
    const qaIdIdx = a2Header.indexOf('canonical_outcome_id')
    const qaObjIdx = a2Header.indexOf('original_learning_objective')

    const dataRows = planRows.slice(1)
    expect(a2Rows.length - 1).toBe(80)

    for (let i = 1; i < a2Rows.length; i++) {
      const row = a2Rows[i]
      const id = row[qaIdIdx]
      const qaObj = row[qaObjIdx]

      const planMatch = dataRows.find(r => r[idIdx] === id)
      expect(planMatch).toBeDefined()
      expect(planMatch![trancheIdx]).toBe('M4-A2')
      expect(qaObj).toBe(planMatch![objIdx])
    }
  })

  it('6. validates exact canonical mapping for approved Task 03 (Batch 2) 20 outcomes', () => {
    const targetTask03List = [
      { id: 'CM-023-L01', mod: 'CM-023', fam: 'Python', obj: 'Index and slice sequences safely' },
      { id: 'CM-023-L02', mod: 'CM-023', fam: 'Python', obj: 'Traverse and transform a list or string' },
      { id: 'CM-023-L03', mod: 'CM-023', fam: 'Python', obj: 'Identify and repair off-by-one errors' },
      { id: 'CM-024-L01', mod: 'CM-024', fam: 'Python', obj: 'Choose lists, tuples, sets and dictionaries appropriately' },
      { id: 'CM-024-L02', mod: 'CM-024', fam: 'Python', obj: 'Perform lookup, mutation and counting tasks' },
      { id: 'CM-024-L03', mod: 'CM-024', fam: 'Python', obj: 'Explain missing-key and duplicate-value behavior' },
      { id: 'CM-025-L01', mod: 'CM-025', fam: 'Python', obj: 'Read and write UTF-8 text safely' },
      { id: 'CM-025-L02', mod: 'CM-025', fam: 'Python', obj: 'Serialize and deserialize simple JSON data' },
      { id: 'CM-025-L03', mod: 'CM-025', fam: 'Python', obj: 'Handle absent files, malformed JSON and paths' },
      { id: 'CM-031-L02', mod: 'CM-031', fam: 'JavaScript', obj: 'Design a function with parameters and return values' },
      { id: 'CM-031-L03', mod: 'CM-031', fam: 'JavaScript', obj: 'Debug typical JavaScript errors and unintended coercion' },
      { id: 'CM-032-L01', mod: 'CM-032', fam: 'JavaScript', obj: 'Transform arrays without accidental mutation' },
      { id: 'CM-032-L02', mod: 'CM-032', fam: 'JavaScript', obj: 'Represent related fields in objects' },
      { id: 'CM-035-L03', mod: 'CM-035', fam: 'Engineering', obj: 'Practice non-destructive branch recovery' },
      { id: 'CM-036-L01', mod: 'CM-036', fam: 'Engineering', obj: 'Write small deterministic automated tests' },
      { id: 'CM-036-L02', mod: 'CM-036', fam: 'Engineering', obj: 'Reproduce and isolate a failing test' },
      { id: 'CM-036-L03', mod: 'CM-036', fam: 'Engineering', obj: 'Create an actionable bug report with expected versus actual behavior' },
      { id: 'CM-037-L01', mod: 'CM-037', fam: 'Engineering', obj: 'Write a README with setup and reproduction steps' },
      { id: 'CM-044-L02', mod: 'CM-044', fam: 'CS-Core', obj: 'Select methods and status codes for typical actions' },
      { id: 'CM-044-L03', mod: 'CM-044', fam: 'CS-Core', obj: 'Debug missing resources, malformed JSON and network errors' },
    ]

    const dataRows = planRows.slice(1)
    expect(targetTask03List).toHaveLength(20)

    for (const expected of targetTask03List) {
      const match = dataRows.find(r => r[idIdx] === expected.id)
      expect(match).toBeDefined()
      expect(match![trancheIdx]).toBe('M4-A2')
      expect(match![modIdx]).toBe(expected.mod)
      expect(match![famIdx]).toBe(expected.fam)
      expect(match![objIdx]).toBe(expected.obj)
    }
  })

  it('7. verifies strict four-batch partition of all 80 M4-A2 outcomes and CM-073 allocation', () => {
    const dataRows = planRows.slice(1)
    const a2Rows = dataRows.filter(r => r[trancheIdx] === 'M4-A2')
    const a1Rows = dataRows.filter(r => r[trancheIdx] === 'M4-A1')
    const a3Rows = dataRows.filter(r => r[trancheIdx] === 'M4-A3')

    expect(a2Rows).toHaveLength(80)

    const batch1 = a2Rows.slice(0, 20).map(r => r[idIdx])
    const batch2 = a2Rows.slice(20, 40).map(r => r[idIdx])
    const batch3 = a2Rows.slice(40, 60).map(r => r[idIdx])
    const batch4 = a2Rows.slice(60, 80).map(r => r[idIdx])

    // Exactly 20 outcomes per batch
    expect(batch1).toHaveLength(20)
    expect(batch2).toHaveLength(20)
    expect(batch3).toHaveLength(20)
    expect(batch4).toHaveLength(20)

    // Uniqueness within batches
    expect(new Set(batch1).size).toBe(20)
    expect(new Set(batch2).size).toBe(20)
    expect(new Set(batch3).size).toBe(20)
    expect(new Set(batch4).size).toBe(20)

    // Disjointness across all four batches
    const allBatches = [...batch1, ...batch2, ...batch3, ...batch4]
    expect(new Set(allBatches).size).toBe(80)

    // Complete coverage of M4-A2
    const a2IdSet = new Set(a2Rows.map(r => r[idIdx]))
    for (const id of allBatches) {
      expect(a2IdSet.has(id)).toBe(true)
    }

    // Zero overlap with M4-A1 or M4-A3
    const a1IdSet = new Set(a1Rows.map(r => r[idIdx]))
    const a3IdSet = new Set(a3Rows.map(r => r[idIdx]))
    for (const id of allBatches) {
      expect(a1IdSet.has(id)).toBe(false)
      expect(a3IdSet.has(id)).toBe(false)
    }

    // Explicit verification of CM-073 allocation:
    // CM-073-L02 was already published in M4-A1 and MUST NOT be in any A2 batch
    expect(a1IdSet.has('CM-073-L02')).toBe(true)
    expect(allBatches.includes('CM-073-L02')).toBe(false)

    // CM-073-L01, L03, and L04 are in A2 Batch 4
    expect(batch4).toContain('CM-073-L01')
    expect(batch4).toContain('CM-073-L03')
    expect(batch4).toContain('CM-073-L04')
  })

  it('8. validates exact canonical mapping for approved Task 04 (Batch 3) 20 outcomes', () => {
    const targetTask04List = [
      { id: 'CM-045-L01', mod: 'CM-045', fam: 'CS-Core', obj: 'Identify rows, columns, keys and table grain' },
      { id: 'CM-045-L02', mod: 'CM-045', fam: 'CS-Core', obj: 'Explain NULL and referential integrity' },
      { id: 'CM-045-L03', mod: 'CM-045', fam: 'CS-Core', obj: 'Find duplicate keys and inconsistent relationships' },
      { id: 'CM-046-L02', mod: 'CM-046', fam: 'CS-Core', obj: 'Handle NULL, ordering and limiting results' },
      { id: 'CM-046-L03', mod: 'CM-046', fam: 'CS-Core', obj: 'Predict SQL output for edge-case records' },
      { id: 'CM-047-L01', mod: 'CM-047', fam: 'CS-Core', obj: 'Build joins and predict row multiplication' },
      { id: 'CM-047-L02', mod: 'CM-047', fam: 'CS-Core', obj: 'Aggregate at the correct grain with GROUP BY' },
      { id: 'CM-047-L03', mod: 'CM-047', fam: 'CS-Core', obj: 'Distinguish WHERE and HAVING in grouped queries' },
      { id: 'CM-048-L01', mod: 'CM-048', fam: 'CS-Core', obj: 'Normalize a simple relational schema' },
      { id: 'CM-048-L02', mod: 'CM-048', fam: 'CS-Core', obj: 'Explain index trade-offs with a query example' },
      { id: 'CM-048-L03', mod: 'CM-048', fam: 'CS-Core', obj: 'Trace ACID properties and transaction anomalies' },
      { id: 'CM-049-L01', mod: 'CM-049', fam: 'CS-Core', obj: 'Explain abstraction and encapsulation with code' },
      { id: 'CM-049-L02', mod: 'CM-049', fam: 'CS-Core', obj: 'Compare composition and inheritance' },
      { id: 'CM-049-L03', mod: 'CM-049', fam: 'CS-Core', obj: 'Reason about polymorphism and interface contracts' },
      { id: 'CM-050-L01', mod: 'CM-050', fam: 'CS-Core', obj: 'Elicit requirements and identify acceptance criteria' },
      { id: 'CM-060-L03', mod: 'CM-060', fam: 'DSA', obj: 'Convert a simple recursion to iteration' },
      { id: 'CM-061-L01', mod: 'CM-061', fam: 'DSA', obj: 'Implement stack and queue operations' },
      { id: 'CM-061-L02', mod: 'CM-061', fam: 'DSA', obj: 'Use linked structures and explain pointer updates' },
      { id: 'CM-061-L03', mod: 'CM-061', fam: 'DSA', obj: 'Solve a task using FIFO or LIFO behavior' },
      { id: 'CM-065-L01', mod: 'CM-065', fam: 'DSA', obj: 'Choose a plausible greedy ordering' },
    ]

    const dataRows = planRows.slice(1)
    expect(targetTask04List).toHaveLength(20)

    for (const expected of targetTask04List) {
      const match = dataRows.find(r => r[idIdx] === expected.id)
      expect(match).toBeDefined()
      expect(match![trancheIdx]).toBe('M4-A2')
      expect(match![modIdx]).toBe(expected.mod)
      expect(match![famIdx]).toBe(expected.fam)
      expect(match![objIdx]).toBe(expected.obj)
    }
  })

  it('9. validates exact canonical mapping for approved Task 05 (Batch 4) 20 outcomes', () => {
    const targetTask05List = [
      { id: 'CM-062-L01', mod: 'CM-062', fam: 'DSA', obj: 'Traverse binary trees in multiple orders' },
      { id: 'CM-062-L02', mod: 'CM-062', fam: 'DSA', obj: 'Maintain BST ordering through searches' },
      { id: 'CM-062-L03', mod: 'CM-062', fam: 'DSA', obj: 'Reason about depth, balance and empty-tree cases' },
      { id: 'CM-063-L01', mod: 'CM-063', fam: 'DSA', obj: 'Implement heap insertion and extraction conceptually' },
      { id: 'CM-063-L02', mod: 'CM-063', fam: 'DSA', obj: 'Use a priority queue for ordered processing' },
      { id: 'CM-063-L03', mod: 'CM-063', fam: 'DSA', obj: 'Compare heap selection with sorting alternatives' },
      { id: 'CM-064-L01', mod: 'CM-064', fam: 'DSA', obj: 'Represent graphs as adjacency lists' },
      { id: 'CM-064-L02', mod: 'CM-064', fam: 'DSA', obj: 'Implement BFS with a queue and visited structure' },
      { id: 'CM-064-L03', mod: 'CM-064', fam: 'DSA', obj: 'Implement DFS with explicit stack or recursion' },
      { id: 'CM-064-L04', mod: 'CM-064', fam: 'DSA', obj: 'Diagnose traversal cycles and disconnected components' },
      { id: 'CM-072-L02', mod: 'CM-072', fam: 'Placement', obj: 'Solve syllogisms and logical deductions' },
      { id: 'CM-072-L03', mod: 'CM-072', fam: 'Placement', obj: 'Distinguish valid inference from plausible guessing' },
      { id: 'CM-072-L04', mod: 'CM-072', fam: 'Placement', obj: 'Practice multi-step reasoning puzzles' },
      { id: 'CM-073-L01', mod: 'CM-073', fam: 'Placement', obj: 'Find claims and evidence in reading passages' },
      { id: 'CM-073-L03', mod: 'CM-073', fam: 'Placement', obj: 'Infer context-sensitive word meanings' },
      { id: 'CM-073-L04', mod: 'CM-073', fam: 'Placement', obj: 'Summarize an argument without adding unsupported facts' },
      { id: 'CM-074-L01', mod: 'CM-074', fam: 'Placement', obj: 'Distinguish untimed learning from timed simulation' },
      { id: 'CM-074-L02', mod: 'CM-074', fam: 'Placement', obj: 'Review section-specific errors without inflated scores' },
      { id: 'CM-074-L03', mod: 'CM-074', fam: 'Placement', obj: 'Plan aptitude and coding time allocation' },
      { id: 'CM-074-L04', mod: 'CM-074', fam: 'Placement', obj: 'Identify accommodations and test-condition limits' },
    ]

    const dataRows = planRows.slice(1)
    expect(targetTask05List).toHaveLength(20)

    for (const expected of targetTask05List) {
      const match = dataRows.find(r => r[idIdx] === expected.id)
      expect(match).toBeDefined()
      expect(match![trancheIdx]).toBe('M4-A2')
      expect(match![modIdx]).toBe(expected.mod)
      expect(match![famIdx]).toBe(expected.fam)
      expect(match![objIdx]).toBe(expected.obj)
    }
  })
})
