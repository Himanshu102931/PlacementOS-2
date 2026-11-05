import { describe, expect, it } from 'vitest'
import * as fs from 'node:fs'
import * as path from 'node:path'

function parseCsvLine(text: string): string[] {
  const result: string[] = []
  let cur = ''
  let inQuotes = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (c === '"') {
      if (inQuotes && text[i + 1] === '"') {
        cur += '"'
        i++
      } else {
        inQuotes = !inQuotes
      }
    } else if (c === ',' && !inQuotes) {
      result.push(cur.trim())
      cur = ''
    } else {
      cur += c
    }
  }
  result.push(cur.trim())
  return result
}

describe('M4-A1 Task 11.1: QA Matrix Integrity, Non-Duplication & Reproducibility Gate', () => {
  const matrixPath = 'docs/planning/M4_A1_80_OUTCOMES_QA_MATRIX.csv'
  const planPath = 'docs/planning/M4_242_CORE_THREE_COMMIT_PLAN.csv'

  it('1. validates that the QA matrix file exists and has exactly 81 lines (1 header + 80 data rows)', () => {
    expect(fs.existsSync(matrixPath)).toBe(true)
    const content = fs.readFileSync(matrixPath, 'utf8')
    const lines = content.trim().split(/\r?\n/)
    expect(lines.length).toBe(81)
  })

  it('2. guarantees exactly 80 unique canonical outcome IDs with ZERO duplicates', () => {
    const content = fs.readFileSync(matrixPath, 'utf8')
    const lines = content.trim().split(/\r?\n/)
    const ids: string[] = []

    for (let i = 1; i < lines.length; i++) {
      const row = parseCsvLine(lines[i])
      const id = row[0]
      ids.push(id)
    }

    expect(ids).toHaveLength(80)
    const uniqueIds = new Set(ids)
    expect(uniqueIds.size).toBe(80)

    // Explicitly verify CM-044-L01 appears exactly once
    const cm044Matches = ids.filter(id => id === 'CM-044-L01')
    expect(cm044Matches).toHaveLength(1)
  })

  it('3. validates that all 80 IDs match the frozen M4-A1 plan and zero A2/A3 IDs are included', () => {
    const planCsv = fs.readFileSync(planPath, 'utf8')
    const planLines = planCsv.trim().split(/\r?\n/)
    const planHeader = parseCsvLine(planLines[0]).map(h => h.replace(/^\uFEFF/, '').trim())
    const idIdx = planHeader.indexOf('canonical_outcome_id')
    const trancheIdx = planHeader.indexOf('m4_tranche')

    const a1PlanIds = new Set<string>()
    const a2a3PlanIds = new Set<string>()

    for (let i = 1; i < planLines.length; i++) {
      const row = parseCsvLine(planLines[i])
      if (row[trancheIdx] === 'M4-A1') {
        a1PlanIds.add(row[idIdx])
      } else {
        a2a3PlanIds.add(row[idIdx])
      }
    }

    expect(a1PlanIds.size).toBe(80)

    const content = fs.readFileSync(matrixPath, 'utf8')
    const lines = content.trim().split(/\r?\n/)
    for (let i = 1; i < lines.length; i++) {
      const row = parseCsvLine(lines[i])
      const id = row[0]
      expect(a1PlanIds.has(id)).toBe(true)
      expect(a2a3PlanIds.has(id)).toBe(false)
    }
  })

  it('4. confirms content_revision matches manuscript and CM-044-L01 reflects m4-a1-cm044l01-v2', () => {
    const content = fs.readFileSync(matrixPath, 'utf8')
    const lines = content.trim().split(/\r?\n/)

    for (let i = 1; i < lines.length; i++) {
      const row = parseCsvLine(lines[i])
      const id = row[0]
      const matrixRev = row[3]

      const parts = id.split('-')
      const fName = `cm${parts[1]}${parts[2]}.ts`
      const fPath = path.join('src/data/lessons', fName)
      expect(fs.existsSync(fPath)).toBe(true)
      const code = fs.readFileSync(fPath, 'utf8')

      const crMatch = code.match(/contentRevision:\s*['"]([^'"]+)['"]/)
      expect(crMatch).not.toBeNull()
      const actualRev = crMatch![1]

      expect(matrixRev).toBe(actualRev)
      if (id === 'CM-044-L01') {
        expect(matrixRev).toBe('m4-a1-cm044l01-v2')
      }
    }
  })

  it('5. validates source reference provenance and rejects any truncated or backslash-corrupted titles', () => {
    const content = fs.readFileSync(matrixPath, 'utf8')
    const lines = content.trim().split(/\r?\n/)

    for (let i = 1; i < lines.length; i++) {
      const row = parseCsvLine(lines[i])
      const id = row[0]
      const refTitle = row[11]

      expect(refTitle).toBeTruthy()
      expect(refTitle.length).toBeGreaterThan(5)
      // Must not end with backslash or quote
      expect(refTitle.endsWith('\\')).toBe(false)
      expect(refTitle.endsWith('"')).toBe(false)

      if (id === 'CM-039-L01') {
        expect(refTitle).toContain("Computer Systems: A Programmer's Perspective")
      }
      if (id === 'CM-059-L03') {
        expect(refTitle).toContain("Competitive Programmer's Handbook")
      }
    }
  })

  it('6. verifies that all practical test files referenced in the matrix genuinely exist on disk', () => {
    const content = fs.readFileSync(matrixPath, 'utf8')
    const lines = content.trim().split(/\r?\n/)

    for (let i = 1; i < lines.length; i++) {
      const row = parseCsvLine(lines[i])
      const testRef = row[9]
      const testFile = testRef.split(' # ')[0]
      expect(fs.existsSync(testFile)).toBe(true)
    }
  })

  it('7. verifies evidence-based verification_depth distribution without mismatched claims', () => {
    const content = fs.readFileSync(matrixPath, 'utf8')
    const lines = content.trim().split(/\r?\n/)

    const validDepths = new Set([
      'EXECUTABLE_ALGORITHM',
      'MATHEMATICALLY_CHECKED',
      'LOGICAL_DEDUCTION_VERIFIED',
      'VERIFIED_ANSWER_KEY',
      'REASONED_TECHNICAL_EXPLANATION',
      'STRUCTURAL_SCHEMA_VERIFIED',
    ])

    const depthCounts: Record<string, number> = {}

    for (let i = 1; i < lines.length; i++) {
      const row = parseCsvLine(lines[i])
      const id = row[0]
      const depth = row[10]

      expect(validDepths.has(depth)).toBe(true)
      depthCounts[depth] = (depthCounts[depth] || 0) + 1

      // Grammar lesson CM-073-L02 must NOT be labeled MATHEMATICAL_PROOF
      if (id === 'CM-073-L02') {
        expect(depth).toBe('VERIFIED_ANSWER_KEY')
      }
      // Seating arrangement CM-072-L01 must be LOGICAL_DEDUCTION_VERIFIED
      if (id === 'CM-072-L01') {
        expect(depth).toBe('LOGICAL_DEDUCTION_VERIFIED')
      }
      // Foundations file literacy must be STRUCTURAL_SCHEMA_VERIFIED
      if (id === 'CM-001-L01') {
        expect(depth).toBe('STRUCTURAL_SCHEMA_VERIFIED')
      }
    }

    // Must have a healthy, realistic distribution across all categories
    expect(depthCounts['EXECUTABLE_ALGORITHM']).toBeGreaterThan(20)
    expect(depthCounts['MATHEMATICALLY_CHECKED']).toBeGreaterThan(10)
    expect(depthCounts['REASONED_TECHNICAL_EXPLANATION']).toBeGreaterThan(10)
  })

  it('8. confirms honest accessibility claims: explicitly records wcag_contrast_not_measured', () => {
    const content = fs.readFileSync(matrixPath, 'utf8')
    const lines = content.trim().split(/\r?\n/)

    for (let i = 1; i < lines.length; i++) {
      const row = parseCsvLine(lines[i])
      const a11y = row[13]
      // Must NOT make uninstrumented WCAG AA contrast claims
      expect(a11y).not.toContain('WCAG_AA_contrast')
      expect(a11y).toContain('wcag_contrast_not_measured')
      expect(a11y).toContain('keyboard_navigable')
    }
  })
})
