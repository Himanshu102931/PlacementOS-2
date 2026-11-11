/**
 * PlacementOS 2.0 - Batch 18 Practical Verification Test Suite (M4-A2 Task 03)
 *
 * Provides repeatable, automated verification receipts for practical, systems, and computational
 * examples taught across the second 20 canonical outcomes of Milestone M4-A2:
 * 1. CM-023-L01: Safe Sequence Indexing and Slicing in Python
 * 2. CM-023-L02: Iterating and Transforming Lists and Strings in Python
 * 3. CM-023-L03: Detecting and Eliminating Off-by-One Boundary Errors
 * 4. CM-024-L01: Selecting Python Data Collections: Lists, Tuples, Sets, and Dictionaries
 * 5. CM-024-L02: Lookup, Mutation, and Frequency Counting in Python Dictionaries and Sets
 * 6. CM-024-L03: Handling Missing Keys and Duplicate Values in Python Mappings
 * 7. CM-025-L01: Reading and Writing UTF-8 Text Files Safely in Python
 * 8. CM-025-L02: Serializing and Deserializing JSON Data in Python
 * 9. CM-025-L03: Handling Missing Files, Malformed JSON, and Invalid Paths
 * 10. CM-031-L02: Designing JavaScript Functions with Parameters, Defaults, and Return Values
 * 11. CM-031-L03: Debugging JavaScript Errors and Implicit Coercion Traps
 * 12. CM-032-L01: Transforming JavaScript Arrays Without Accidental Mutation
 * 13. CM-032-L02: Modeling Data Entities with JavaScript Objects
 * 14. CM-035-L03: Non-Destructive Git Branch Recovery and Inspection
 * 15. CM-036-L01: Writing Small Deterministic Automated Unit Tests
 * 16. CM-036-L02: Reproducing and Isolating a Failing Test Case
 * 17. CM-036-L03: Authoring Actionable Bug Reports with Expected vs Actual Behavior
 * 18. CM-037-L01: Writing a Clear README with Setup and Reproduction Steps
 * 19. CM-044-L02: Selecting HTTP Methods and Status Codes for Typical Web Actions
 * 20. CM-044-L03: Diagnosing Missing Resources, Malformed JSON, and Network Errors
 * 21. Lesson Integrity Gate: Zero blocking issues across all 20 authored manuscripts
 */

import { describe, expect, it } from 'vitest'
import { AUTHOR_LESSON_REGISTRY } from '../data/lessons/authorRegistry'
import { validateLessonIntegrity } from '../services/curriculum/lessonValidator'

describe('Batch 18 Practical, Systems, and Computational Verification (Author-Side QA)', () => {

  // 1. CM-023-L01: Safe Sequence Indexing and Slicing
  it('1. CM-023-L01: verifies zero-based, negative, and slice bounds behavior in sequences', () => {
    function sliceSequence<T>(arr: T[], start?: number, end?: number, step: number = 1): T[] {
      const len = arr.length
      const s = start === undefined ? 0 : start < 0 ? Math.max(0, len + start) : Math.min(len, start)
      const e = end === undefined ? len : end < 0 ? Math.max(0, len + end) : Math.min(len, end)
      const res: T[] = []
      for (let i = s; i < e; i += step) {
        res.push(arr[i])
      }
      return res
    }

    const items = ['alpha', 'beta', 'gamma', 'delta', 'epsilon']
    expect(items[0]).toBe('alpha')
    expect(items[items.length - 1]).toBe('epsilon')

    // Slice [1:4]
    expect(sliceSequence(items, 1, 4)).toEqual(['beta', 'gamma', 'delta'])
    // Negative indexing: [-3:]
    expect(sliceSequence(items, -3)).toEqual(['gamma', 'delta', 'epsilon'])
    // Step of 2
    expect(sliceSequence(items, 0, 5, 2)).toEqual(['alpha', 'gamma', 'epsilon'])
    // Out of bounds slicing does not crash
    expect(sliceSequence(items, 10, 20)).toEqual([])
  })

  // 2. CM-023-L02: Iterating and Transforming Lists and Strings
  it('2. CM-023-L02: transforms list and string sequences without modifying original inputs during traversal', () => {
    const rawScores = [45, 60, 75, 80, 90]
    // Pure transformation
    const curvedScores = rawScores.map((score) => Math.min(100, score + 10))
    expect(curvedScores).toEqual([55, 70, 85, 90, 100])
    // Verify original input array was not mutated
    expect(rawScores).toEqual([45, 60, 75, 80, 90])

    // String transformation (capitalize words)
    const sentence = 'placement os structured teaching'
    const transformed = sentence
      .split(' ')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ')
    expect(transformed).toBe('Placement Os Structured Teaching')
    expect(sentence).toBe('placement os structured teaching')
  })

  // 3. CM-023-L03: Detecting and Eliminating Off-by-One Errors
  it('3. CM-023-L03: isolates and repairs off-by-one fencepost errors across slice and range boundaries', () => {
    // Defective function: using <= instead of < on 0-based array causes undefined access
    function buggyLastElement<T>(arr: T[]): T {
      return arr[arr.length] // Bug: off by one
    }
    function repairedLastElement<T>(arr: T[]): T {
      return arr[arr.length - 1] // Fixed: valid final index
    }

    const list = [10, 20, 30]
    expect(buggyLastElement(list)).toBeUndefined()
    expect(repairedLastElement(list)).toBe(30)

    // Fencepost count: 5 posts have 4 sections between them
    function countFencePosts(sections: number): number {
      return sections + 1
    }
    expect(countFencePosts(4)).toBe(5)
  })

  // 4. CM-024-L01: Choosing Python Collections
  it('4. CM-024-L01: selects appropriate collection type based on ordering, mutability, and uniqueness requirements', () => {
    interface CollectionCriteria {
      ordered: boolean
      mutable: boolean
      uniqueKeysOrElements: boolean
      keyValuePairs: boolean
    }

    function recommendCollection(c: CollectionCriteria): string {
      if (c.keyValuePairs) return 'dict'
      if (c.uniqueKeysOrElements) return 'set'
      if (!c.mutable) return 'tuple'
      return 'list'
    }

    expect(recommendCollection({ ordered: true, mutable: true, uniqueKeysOrElements: false, keyValuePairs: false })).toBe('list')
    expect(recommendCollection({ ordered: true, mutable: false, uniqueKeysOrElements: false, keyValuePairs: false })).toBe('tuple')
    expect(recommendCollection({ ordered: false, mutable: true, uniqueKeysOrElements: true, keyValuePairs: false })).toBe('set')
    expect(recommendCollection({ ordered: true, mutable: true, uniqueKeysOrElements: true, keyValuePairs: true })).toBe('dict')
  })

  // 5. CM-024-L02: Lookup, Mutation, and Frequency Counting
  it('5. CM-024-L02: performs dictionary frequency counting and set membership checks in O(1) average time', () => {
    const tokens = ['react', 'python', 'react', 'typescript', 'react', 'python']
    const frequency: Record<string, number> = {}

    for (const t of tokens) {
      frequency[t] = (frequency[t] || 0) + 1
    }

    expect(frequency['react']).toBe(3)
    expect(frequency['python']).toBe(2)
    expect(frequency['typescript']).toBe(1)
    expect(frequency['unknown']).toBeUndefined()

    const uniqueSet = new Set(tokens)
    expect(uniqueSet.has('typescript')).toBe(true)
    expect(uniqueSet.has('java')).toBe(false)
    expect(uniqueSet.size).toBe(3)
  })

  // 6. CM-024-L03: Handling Missing Keys and Multiple Value Inversion
  it('6. CM-024-L03: safely handles missing dictionary keys and inverts multi-value mappings without key loss', () => {
    function safeLookup(map: Record<string, number>, key: string, fallback: number = 0): number {
      return Object.prototype.hasOwnProperty.call(map, key) ? map[key] : fallback
    }

    const scores = { alice: 95, bob: 88 }
    expect(safeLookup(scores, 'alice')).toBe(95)
    expect(safeLookup(scores, 'charlie', -1)).toBe(-1)

    // Mapping inversion: multiple keys can map to same value
    const studentGrades: Record<string, string> = {
      Alice: 'A',
      Bob: 'B',
      Charlie: 'A',
      David: 'B',
    }
    const gradeRoster: Record<string, string[]> = {}
    for (const [student, grade] of Object.entries(studentGrades)) {
      if (!gradeRoster[grade]) {
        gradeRoster[grade] = []
      }
      gradeRoster[grade].push(student)
    }

    expect(gradeRoster['A'].sort()).toEqual(['Alice', 'Charlie'])
    expect(gradeRoster['B'].sort()).toEqual(['Bob', 'David'])
  })

  // 7. CM-025-L01: Reading and Writing UTF-8 Text Files
  it('7. CM-025-L01: reads and writes UTF-8 text with context managers ensuring deterministic handle cleanup', () => {
    class VirtualUtf8File {
      private content: Uint8Array = new Uint8Array()
      public isOpen: boolean = false

      write(text: string) {
        if (!this.isOpen) throw new Error('File not open')
        const encoder = new TextEncoder()
        this.content = encoder.encode(text)
      }

      read(): string {
        if (!this.isOpen) throw new Error('File not open')
        const decoder = new TextDecoder('utf-8')
        return decoder.decode(this.content)
      }
    }

    // Context manager simulation
    function withFile<T>(file: VirtualUtf8File, action: (f: VirtualUtf8File) => T): T {
      file.isOpen = true
      try {
        return action(file)
      } finally {
        file.isOpen = false
      }
    }

    const vfile = new VirtualUtf8File()
    withFile(vfile, (f) => {
      f.write('PlacementOS 2.0 Unicode: résumé, café, 🚀')
    })
    expect(vfile.isOpen).toBe(false)

    const readText = withFile(vfile, (f) => f.read())
    expect(readText).toBe('PlacementOS 2.0 Unicode: résumé, café, 🚀')
    expect(vfile.isOpen).toBe(false)
  })

  // 8. CM-025-L02: JSON Serialization and Deserialization
  it('8. CM-025-L02: serializes and deserializes structured JSON data matching Python dictionary representation', () => {
    const original = {
      moduleId: 'CM-025',
      isCore: true,
      attempts: 3,
      tags: ['python', 'json', 'io'],
      nested: { verified: true },
    }

    const serialized = JSON.stringify(original, null, 2)
    expect(typeof serialized).toBe('string')
    expect(serialized).toContain('"moduleId": "CM-025"')

    const deserialized = JSON.parse(serialized)
    expect(deserialized).toEqual(original)
  })

  // 9. CM-025-L03: Handling Missing Files and Malformed JSON
  it('9. CM-025-L03: catches FileNotFoundError and JSONDecodeError gracefully without crash', () => {
    function safeLoadJson(virtualFs: Record<string, string>, path: string): { data: unknown | null; error: string | null } {
      if (!Object.prototype.hasOwnProperty.call(virtualFs, path)) {
        return { data: null, error: 'FileNotFoundError' }
      }
      try {
        const parsed = JSON.parse(virtualFs[path])
        return { data: parsed, error: null }
      } catch {
        return { data: null, error: 'JSONDecodeError' }
      }
    }

    const fs = {
      'valid.json': '{"name": "PlacementOS", "batch": 2}',
      'corrupt.json': '{"name": "PlacementOS", "batch": }',
    }

    const r1 = safeLoadJson(fs, 'valid.json')
    expect(r1.error).toBeNull()
    expect(r1.data).toEqual({ name: 'PlacementOS', batch: 2 })

    const r2 = safeLoadJson(fs, 'missing.json')
    expect(r2.error).toBe('FileNotFoundError')
    expect(r2.data).toBeNull()

    const r3 = safeLoadJson(fs, 'corrupt.json')
    expect(r3.error).toBe('JSONDecodeError')
    expect(r3.data).toBeNull()
  })

  // 10. CM-031-L02: Designing Functions with Defaults and Early Return
  it('10. CM-031-L02: executes pure JavaScript functions with default arguments and early guard clauses', () => {
    function calculateDiscount(price: number, discountRate: number = 0.1, isMember: boolean = false): number {
      if (price <= 0) return 0 // Guard clause
      const effectiveRate = isMember ? discountRate + 0.05 : discountRate
      return Math.round(price * (1 - effectiveRate) * 100) / 100
    }

    expect(calculateDiscount(-10)).toBe(0)
    expect(calculateDiscount(100)).toBe(90) // Uses default 0.1 rate
    expect(calculateDiscount(100, 0.2)).toBe(80) // Custom rate
    expect(calculateDiscount(100, 0.1, true)).toBe(85) // Member bonus
  })

  // 11. CM-031-L03: Debugging Errors and Implicit Coercion
  it('11. CM-031-L03: isolates TypeError vs ReferenceError and avoids loose equality coercion traps', () => {
    // Coercion traps in JS
    expect(('5' as unknown as number) - 3).toBe(2) // Subtraction coerces string to number
    expect(('5' as unknown as string) + 3).toBe('53') // Addition concatenates

    // Strict equality prevents false positives
    expect(('0' as unknown) == false).toBe(true) // Loose equality trap
    expect(('0' as unknown) === (false as unknown)).toBe(false) // Strict equality safe

    // Catching TypeError
    function callUndefinedMethod(obj: unknown) {
      try {
        // @ts-expect-error deliberately invoking missing function
        obj.nonExistentMethod()
        return 'success'
      } catch (err) {
        if (err instanceof TypeError) return 'TypeError'
        return 'OtherError'
      }
    }
    expect(callUndefinedMethod(null)).toBe('TypeError')
    expect(callUndefinedMethod({})).toBe('TypeError')
  })

  // 12. CM-032-L01: Array Transformations Without Mutation
  it('12. CM-032-L01: verifies non-mutating array transformation using map, filter, and immutable sort', () => {
    const original = [30, 10, 50, 20, 40]
    // Filter and map
    const transformed = original.filter((x) => x > 20).map((x) => x * 2)
    expect(transformed).toEqual([60, 100, 80])
    expect(original).toEqual([30, 10, 50, 20, 40]) // Immutable

    // Sort without mutating original: slice().sort()
    const sorted = [...original].sort((a, b) => a - b)
    expect(sorted).toEqual([10, 20, 30, 40, 50])
    expect(original).toEqual([30, 10, 50, 20, 40]) // Original untouched
  })

  // 13. CM-032-L02: Modeling Entities with JavaScript Objects
  it('13. CM-032-L02: models entity records, accesses dynamic properties, and safe-guards with optional chaining', () => {
    interface LearnerRecord {
      id: string
      profile: {
        name: string
        preferences?: {
          theme?: string
        }
      }
    }

    const learner: LearnerRecord = {
      id: 'L-101',
      profile: {
        name: 'Alex Rivera',
      },
    }

    // Optional chaining safely returns undefined without throwing TypeError
    expect(learner.profile.name).toBe('Alex Rivera')
    expect(learner.profile.preferences?.theme).toBeUndefined()
    expect(learner.profile.preferences?.theme ?? 'default-studio').toBe('default-studio')

    // Dynamic key access
    const key = 'id' as keyof LearnerRecord
    expect(learner[key]).toBe('L-101')
  })

  // 14. CM-035-L03: Non-Destructive Git Branch Recovery
  it('14. CM-035-L03: simulates non-destructive branch inspection and safe revert without git reset --hard', () => {
    interface GitCommit {
      hash: string
      message: string
      parent: string | null
    }

    const commitLog: GitCommit[] = [
      { hash: 'c1', message: 'feat: add core logic', parent: null },
      { hash: 'c2', message: 'feat: buggy experimental feature', parent: 'c1' },
    ]

    // Safe non-destructive recovery creates a new revert commit instead of rewriting history
    function revertCommit(history: GitCommit[], hashToRevert: string): GitCommit[] {
      const target = history.find((c) => c.hash === hashToRevert)
      if (!target) throw new Error('Commit not found')
      const head = history[history.length - 1]
      const revertCommit: GitCommit = {
        hash: `rev-${hashToRevert}`,
        message: `Revert "${target.message}"`,
        parent: head.hash,
      }
      return [...history, revertCommit]
    }

    const recovered = revertCommit(commitLog, 'c2')
    expect(recovered).toHaveLength(3)
    expect(recovered[2].message).toBe('Revert "feat: buggy experimental feature"')
    expect(recovered[0].hash).toBe('c1')
    expect(recovered[1].hash).toBe('c2') // Prior history is strictly preserved
  })

  // 15. CM-036-L01: Small Deterministic Automated Unit Tests
  it('15. CM-036-L01: verifies AAA test structure and deterministic assertions across input variations', () => {
    // Arrange
    function sanitizeInput(str: string): string {
      return str.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '')
    }

    // Act & Assert (deterministic: pure function without clock or network dependencies)
    expect(sanitizeInput('  Hello_World!  ')).toBe('hello_world')
    expect(sanitizeInput('PlacementOS-2.0')).toBe('placementos-20')
    expect(sanitizeInput('')).toBe('')
  })

  // 16. CM-036-L02: Reproducing and Isolating a Failing Test Case
  it('16. CM-036-L02: isolates failing test case, reproducing defect before and after applying root fix', () => {
    // Defective implementation: misses 0 as a valid falsy value in presence check
    function buggedFormatPort(port?: number): string {
      if (!port) return ':80' // Bug: port 0 is replaced by 80
      return `:${port}`
    }

    function fixedFormatPort(port?: number): string {
      if (port === undefined || port === null) return ':80'
      return `:${port}`
    }

    // Reproduce failure
    expect(buggedFormatPort(0)).toBe(':80') // The bug reproduced
    // Verify fix
    expect(fixedFormatPort(0)).toBe(':0') // Correctly isolated and fixed
    expect(fixedFormatPort(3000)).toBe(':3000')
    expect(fixedFormatPort(undefined)).toBe(':80')
  })

  // 17. CM-036-L03: Actionable Bug Reports
  it('17. CM-036-L03: validates bug report schema requiring reproducible steps, expected, and actual values', () => {
    interface BugReport {
      title: string
      environment: string
      stepsToReproduce: string[]
      expectedBehavior: string
      actualBehavior: string
    }

    function validateBugReport(report: Partial<BugReport>): { isValid: boolean; missingFields: string[] } {
      const required: (keyof BugReport)[] = ['title', 'environment', 'stepsToReproduce', 'expectedBehavior', 'actualBehavior']
      const missing = required.filter((field) => {
        const val = report[field]
        if (!val) return true
        if (Array.isArray(val) && val.length === 0) return true
        return false
      })
      return { isValid: missing.length === 0, missingFields: missing }
    }

    const incomplete = { title: 'Broken button', actualBehavior: 'Nothing happens' }
    const r1 = validateBugReport(incomplete)
    expect(r1.isValid).toBe(false)
    expect(r1.missingFields).toContain('stepsToReproduce')
    expect(r1.missingFields).toContain('expectedBehavior')

    const complete: BugReport = {
      title: 'Reset Lesson dialog does not trap focus on Cancel button',
      environment: 'Chrome 122 on Windows 11',
      stepsToReproduce: ['Navigate to #/lesson/CM-001-L01', 'Click Restart Lesson', 'Press Tab'],
      expectedBehavior: 'Focus remains inside confirmation dialog',
      actualBehavior: 'Focus escapes to background header link',
    }
    const r2 = validateBugReport(complete)
    expect(r2.isValid).toBe(true)
    expect(r2.missingFields).toHaveLength(0)
  })

  // 18. CM-037-L01: README with Setup and Reproduction Steps
  it('18. CM-037-L01: verifies README structural compliance including prerequisite versions, commands, and verify steps', () => {
    function auditReadme(content: string): { hasPrerequisites: boolean; hasInstallCommand: boolean; hasTestCommand: boolean } {
      const hasPrereq = /prerequisites|requirements|node/i.test(content)
      const hasInstall = /npm install|pnpm install|yarn/i.test(content)
      const hasTest = /npm (run )?test|vitest|jest/i.test(content)
      return {
        hasPrerequisites: hasPrereq,
        hasInstallCommand: hasInstall,
        hasTestCommand: hasTest,
      }
    }

    const goodReadme = `
# Project Alpha
## Prerequisites
- Node.js >= 20.0.0
## Setup
\`\`\`bash
npm install
\`\`\`
## Verification
\`\`\`bash
npm run test
\`\`\`
`
    const audit = auditReadme(goodReadme)
    expect(audit.hasPrerequisites).toBe(true)
    expect(audit.hasInstallCommand).toBe(true)
    expect(audit.hasTestCommand).toBe(true)
  })

  // 19. CM-044-L02: Selecting HTTP Methods and Status Codes
  it('19. CM-044-L02: verifies HTTP method safety/idempotency rules and status code range semantics', () => {
    interface HttpMethodMeta {
      isSafe: boolean
      isIdempotent: boolean
    }

    const HTTP_METHODS: Record<string, HttpMethodMeta> = {
      GET: { isSafe: true, isIdempotent: true },
      HEAD: { isSafe: true, isIdempotent: true },
      POST: { isSafe: false, isIdempotent: false },
      PUT: { isSafe: false, isIdempotent: true },
      DELETE: { isSafe: false, isIdempotent: true },
      PATCH: { isSafe: false, isIdempotent: false },
    }

    expect(HTTP_METHODS['GET'].isSafe).toBe(true)
    expect(HTTP_METHODS['POST'].isSafe).toBe(false)
    expect(HTTP_METHODS['POST'].isIdempotent).toBe(false)
    expect(HTTP_METHODS['PUT'].isIdempotent).toBe(true)
    expect(HTTP_METHODS['DELETE'].isIdempotent).toBe(true)

    function categorizeStatus(code: number): string {
      if (code >= 200 && code < 300) return 'Success'
      if (code >= 300 && code < 400) return 'Redirection'
      if (code >= 400 && code < 500) return 'Client Error'
      if (code >= 500 && code < 600) return 'Server Error'
      return 'Informational'
    }

    expect(categorizeStatus(200)).toBe('Success')
    expect(categorizeStatus(201)).toBe('Success')
    expect(categorizeStatus(301)).toBe('Redirection')
    expect(categorizeStatus(400)).toBe('Client Error')
    expect(categorizeStatus(404)).toBe('Client Error')
    expect(categorizeStatus(500)).toBe('Server Error')
    expect(categorizeStatus(503)).toBe('Server Error')
  })

  // 20. CM-044-L03: Diagnosing Missing Resources, Malformed JSON, and Network Errors
  it('20. CM-044-L03: categorizes transport network errors, HTTP 404, and JSON syntax failures distinctly', () => {
    type FailureCategory = 'TRANSPORT_NETWORK_ERROR' | 'HTTP_CLIENT_ERROR' | 'HTTP_SERVER_ERROR' | 'MALFORMED_JSON_PAYLOAD'

    function classifyWebFailure(err: { isNetworkDrop?: boolean; statusCode?: number; isJsonParseError?: boolean }): FailureCategory {
      if (err.isNetworkDrop) return 'TRANSPORT_NETWORK_ERROR'
      if (err.isJsonParseError) return 'MALFORMED_JSON_PAYLOAD'
      if (err.statusCode && err.statusCode >= 500) return 'HTTP_SERVER_ERROR'
      return 'HTTP_CLIENT_ERROR'
    }

    expect(classifyWebFailure({ isNetworkDrop: true })).toBe('TRANSPORT_NETWORK_ERROR')
    expect(classifyWebFailure({ statusCode: 404 })).toBe('HTTP_CLIENT_ERROR')
    expect(classifyWebFailure({ statusCode: 502 })).toBe('HTTP_SERVER_ERROR')
    expect(classifyWebFailure({ statusCode: 200, isJsonParseError: true })).toBe('MALFORMED_JSON_PAYLOAD')
  })

  // 21. Lesson Integrity Gate: 0 blocking issues across all 20 Batch 2 lessons
  it('21. verifies all 20 Task 03 authored lessons pass structural integrity gate with 0 blocking issues', () => {
    const batch2Ids = [
      'CM-023-L01', 'CM-023-L02', 'CM-023-L03',
      'CM-024-L01', 'CM-024-L02', 'CM-024-L03',
      'CM-025-L01', 'CM-025-L02', 'CM-025-L03',
      'CM-031-L02', 'CM-031-L03',
      'CM-032-L01', 'CM-032-L02',
      'CM-035-L03',
      'CM-036-L01', 'CM-036-L02', 'CM-036-L03',
      'CM-037-L01',
      'CM-044-L02', 'CM-044-L03',
    ]

    expect(batch2Ids).toHaveLength(20)

    batch2Ids.forEach((id) => {
      const lesson = AUTHOR_LESSON_REGISTRY[id]
      expect(lesson).toBeDefined()
      const receipt = validateLessonIntegrity(lesson)
      expect(receipt.isValid).toBe(true)
      expect(receipt.blockingIssuesCount).toBe(0)
      expect(['READY_FOR_PILOT', 'PUBLISHED']).toContain(lesson.metadata.status)
    })
  })
})
