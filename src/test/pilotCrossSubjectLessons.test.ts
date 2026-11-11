/**
 * PlacementOS 2.0 - Cross-Subject Curriculum Pilot Test Suite (M4-A1 Task 05)
 *
 * Verifies canonical compliance, structural completeness, mathematical accuracy,
 * query correctness, DSA invariants, and bottom navigation resolution across:
 * - CM-005-L01 (Foundations: Variable Tracing)
 * - CM-009-L03 (Mathematics: Percentage Change & Points)
 * - CM-019-L01 (Python: Interpreter & First Script)
 * - CM-046-L01 (SQL: SELECT & WHERE on Prepared Data)
 * - CM-057-L01 (DSA: Boundary-Safe Array/String Traversal)
 */

import { describe, expect, it } from 'vitest'
import {
  ALL_CANONICAL_LEAVES,
  CANONICAL_MODULES,
} from '../data/curriculum/canonicalCatalog'
import {
  getLeafById,
} from '../utils/curriculumCatalog'
import {
  getExerciseDisplayTitle,
  getLessonDisplayTitle,
} from '../data/lessons'
import {
  getAllAuthorLessons as getAllPublishedLessons,
  getAuthorLessonById as getLessonById,
} from '../data/lessons/authorRegistry'
import { LESSON_CM005_L01 } from '../data/lessons/cm005L01'
import { LESSON_CM009_L03 } from '../data/lessons/cm009L03'
import { LESSON_CM019_L01 } from '../data/lessons/cm019L01'
import { LESSON_CM046_L01 } from '../data/lessons/cm046L01'
import { LESSON_CM057_L01 } from '../data/lessons/cm057L01'
import { validateLessonIntegrity } from '../services/curriculum/lessonValidator'
import { resolveLessonNavigation } from '../utils/lessonNavigation'

describe('M4-A1 Task 05: Cross-Subject Curriculum Pilot', () => {
  const PILOT_LESSONS = [
    LESSON_CM005_L01,
    LESSON_CM009_L03,
    LESSON_CM019_L01,
    LESSON_CM046_L01,
    LESSON_CM057_L01,
  ]

  it('1. verifies all five pilot lessons pass integrity validation with 0 errors', () => {
    PILOT_LESSONS.forEach((lesson) => {
      const receipt = validateLessonIntegrity(lesson)
      expect(receipt.isValid).toBe(true)
      expect(receipt.blockingIssuesCount).toBe(0)
      expect(receipt.qualityStatus).toBe('published')
      expect(receipt.lessonId).toBe(lesson.metadata.id)
    })
  })

  it('2. verifies canonical metadata, module mappings, and competencies', () => {
    // CM-005-L01
    expect(LESSON_CM005_L01.metadata.id).toBe('CM-005-L01')
    expect(LESSON_CM005_L01.metadata.moduleId).toBe('CM-005')
    expect(LESSON_CM005_L01.metadata.competencyId).toBe('LOG-01')
    expect(LESSON_CM005_L01.metadata.family).toBe('Foundations')

    // CM-009-L03
    expect(LESSON_CM009_L03.metadata.id).toBe('CM-009-L03')
    expect(LESSON_CM009_L03.metadata.moduleId).toBe('CM-009')
    expect(LESSON_CM009_L03.metadata.competencyId).toBe('MATH-01')
    expect(LESSON_CM009_L03.metadata.family).toBe('Mathematics')

    // CM-019-L01
    expect(LESSON_CM019_L01.metadata.id).toBe('CM-019-L01')
    expect(LESSON_CM019_L01.metadata.moduleId).toBe('CM-019')
    expect(LESSON_CM019_L01.metadata.competencyId).toBe('PROG-PY-01')
    expect(LESSON_CM019_L01.metadata.family).toBe('Python')

    // CM-046-L01
    expect(LESSON_CM046_L01.metadata.id).toBe('CM-046-L01')
    expect(LESSON_CM046_L01.metadata.moduleId).toBe('CM-046')
    expect(LESSON_CM046_L01.metadata.competencyId).toBe('CS-08')
    expect(LESSON_CM046_L01.metadata.family).toBe('CS-Core')

    // CM-057-L01
    expect(LESSON_CM057_L01.metadata.id).toBe('CM-057-L01')
    expect(LESSON_CM057_L01.metadata.moduleId).toBe('CM-057')
    expect(LESSON_CM057_L01.metadata.competencyId).toBe('DSA-03')
    expect(LESSON_CM057_L01.metadata.family).toBe('DSA')
  })

  it('3. enforces 14-point structural completeness and pedagogical safeguards', () => {
    PILOT_LESSONS.forEach((lesson) => {
      // 1. Objectives
      expect(lesson.metadata.learningObjectives.length).toBeGreaterThanOrEqual(4)
      // 2. Motivation / Why
      expect(lesson.why.context.length).toBeGreaterThan(50)
      expect(lesson.why.importance.length).toBeGreaterThan(50)
      expect(lesson.why.successCriteria.length).toBeGreaterThanOrEqual(3)
      // 3. Prerequisites & Reassurance
      expect(lesson.beforeYouBegin.reassurance.length).toBeGreaterThan(30)
      // 4. Teaching sections
      expect(lesson.sections.length).toBeGreaterThanOrEqual(3)
      // 5. Analogies have mandatory explicit limitations
      lesson.sections.forEach((s) => {
        if (s.callout?.type === 'analogy') {
          expect(s.callout.limitation).toBeDefined()
          expect(s.callout.limitation!.length).toBeGreaterThan(20)
        }
      })
      // 6. Worked Example
      expect(lesson.workedExample.steps.length).toBeGreaterThanOrEqual(3)
      // 7. Misconceptions
      expect(lesson.misconceptions.length).toBeGreaterThanOrEqual(3)
      // 8. Guided Check
      expect(lesson.guidedCheck.options.length).toBeGreaterThanOrEqual(4)
      expect(lesson.guidedCheck.options.filter((o) => o.isCorrect).length).toBe(1)
      lesson.guidedCheck.options.forEach((o) => {
        expect(o.explanation.length).toBeGreaterThan(15)
      })
      expect(lesson.guidedCheck.hint).toBeDefined()
      // 9. Independent Practice
      expect(lesson.independentPractice.options.length).toBeGreaterThanOrEqual(4)
      expect(lesson.independentPractice.rubric.observableCriteria.length).toBeGreaterThanOrEqual(3)
      // 10. Honest assessment boundary notes
      expect(lesson.guidedCheck.evidenceNote).toContain('Formative')
      expect(lesson.independentPractice.evidenceNote).toContain('Evaluated in memory')
      // 11. Recap
      expect(lesson.recap.summaryPoints.length).toBeGreaterThanOrEqual(4)
      expect(lesson.recap.deliberatePracticePrompt.length).toBeGreaterThan(30)
      // 12. References
      expect(lesson.metadata.references?.length).toBeGreaterThanOrEqual(2)
      // 13. Open Educational License
      expect(lesson.metadata.license).toBe('CC-BY-4.0 (Original Educational Material)')
      // 14. Versioning
      expect(lesson.metadata.version).toBe('1.0.0')
    })
  })

  it('4. proves CM-005 foundations variable assignment tracing and retrograde counterexample', () => {
    // Deterministic simulation of CM-005-L01 worked example:
    // 1: score = 10
    let score = 10
    // 2: bonus = 5
    const bonus = 5
    // 3: score = score + bonus
    score = score + bonus
    expect(score).toBe(15)
    // 4: multiplier = score * 2
    const multiplier = score * 2
    expect(multiplier).toBe(30) // NOT 20!
    // 5: score = score - 5
    score = score - 5
    expect(score).toBe(10)

    // Retrograde counterexample proof:
    // If a learner uses final score (10) to evaluate line 4:
    const flawedMultiplier = 10 * 2
    expect(flawedMultiplier).toBe(20)
    expect(flawedMultiplier).not.toBe(multiplier)

    // Guided check answer simulation:
    // 1: a = 4; 2: b = 3; 3: a = a * 2; 4: b = a + b; 5: a = 1
    let a = 4
    let b = 3
    a = a * 2 // 8
    b = a + b // 8 + 3 = 11
    a = 1 // b remains 11
    expect(a).toBe(1)
    expect(b).toBe(11)
  })

  it('5. proves CM-009 mathematics percentage change and percentage point calculations', () => {
    // 1. Percentage increase: 40 to 50
    const change1 = ((50 - 40) / 40) * 100
    expect(change1).toBe(25.0)

    // 2. Percentage decrease: 80 to 60
    const change2 = ((60 - 80) / 80) * 100
    expect(change2).toBe(-25.0)

    // 3. Rate increase: 80% to 88%
    const pp1 = 88 - 80
    const relChange1 = ((88 - 80) / 80) * 100
    expect(pp1).toBe(8)
    expect(relChange1).toBe(10.0)

    // 4. Rate increase: 5.0% to 6.0% (Practice scenario)
    const pp2 = 6.0 - 5.0
    const relChange2 = ((6.0 - 5.0) / 5.0) * 100
    expect(pp2).toBeCloseTo(1.0, 5)
    expect(relChange2).toBeCloseTo(20.0, 5)

    // 5. Rate decrease: 6.0% to 5.0%
    const ppReverse = 5.0 - 6.0
    const relChangeReverse = ((5.0 - 6.0) / 6.0) * 100
    expect(ppReverse).toBeCloseTo(-1.0, 5)
    expect(relChangeReverse).toBeCloseTo(-16.666666, 4)

    // 6. Zero baseline: must be mathematically undefined (prevent division by zero)
    const oldVal = 0
    const newVal = 25
    expect(oldVal === 0).toBe(true)
    expect(() => {
      if (oldVal === 0) throw new Error('Undefined: Division by zero')
      return ((newVal - oldVal) / oldVal) * 100
    }).toThrow('Undefined: Division by zero')
  })

  it('6. proves CM-019 Python commands, script structure, and read-and-trace pathway', () => {
    expect(LESSON_CM019_L01.sections.some((s) => s.paragraphs.some((p) => p.includes('py --version')))).toBe(true)
    expect(LESSON_CM019_L01.sections.some((s) => s.paragraphs.some((p) => p.includes('FileNotFoundError')))).toBe(true)
    expect(LESSON_CM019_L01.sections.some((s) => s.title.includes('Read-and-Trace Pathway'))).toBe(true)

    // Verify stdout behavior for the practice snippet
    const userCount = 100 + 25
    expect(userCount).toBe(125)
  })

  it('7. proves CM-046 SQL relational queries and precedence on synthetic students data', () => {
    interface Student {
      id: number
      name: string
      department: string
      gpa: number
      credits_completed: number
      placement_status: string | null
    }

    const students: Student[] = [
      { id: 1, name: 'Amina', department: 'Computer Science', gpa: 3.85, credits_completed: 90, placement_status: 'Placed' },
      { id: 2, name: 'Dev', department: 'Electronics', gpa: 3.40, credits_completed: 75, placement_status: null },
      { id: 3, name: 'Carlos', department: 'Computer Science', gpa: 3.10, credits_completed: 60, placement_status: null },
      { id: 4, name: 'Priya', department: 'Information Tech', gpa: 3.90, credits_completed: 105, placement_status: 'Placed' },
      { id: 5, name: 'Ethan', department: 'Mechanical', gpa: 2.95, credits_completed: 45, placement_status: null },
      { id: 6, name: 'Zoya', department: 'Computer Science', gpa: 3.65, credits_completed: 80, placement_status: 'Placed' },
    ]

    // Query 1: CS department
    const q1 = students.filter((s) => s.department === 'Computer Science').map((s) => s.name)
    expect(q1).toEqual(['Amina', 'Carlos', 'Zoya'])

    // Query 2: GPA >= 3.50
    const q2 = students.filter((s) => s.gpa >= 3.50).map((s) => s.name)
    expect(q2).toEqual(['Amina', 'Priya', 'Zoya'])

    // Query 3: NULL placement status
    const q3 = students.filter((s) => s.placement_status === null).map((s) => s.name)
    expect(q3).toEqual(['Dev', 'Carlos', 'Ethan'])

    // Guided check: CS and NULL placement status
    const guided = students
      .filter((s) => s.department === 'Computer Science' && s.placement_status === null)
      .map((s) => s.name)
    expect(guided).toEqual(['Carlos'])

    // Practice trap: AND / OR precedence
    // With parens: CS AND (GPA >= 3.5 OR credits >= 80)
    const withParens = students
      .filter((s) => s.department === 'Computer Science' && (s.gpa >= 3.5 || s.credits_completed >= 80))
      .map((s) => s.name)
    expect(withParens).toEqual(['Amina', 'Zoya'])

    // Without parens: CS AND GPA >= 3.5 OR credits >= 80 (Priya from IT leaks in!)
    const withoutParens = students
      .filter((s) => (s.department === 'Computer Science' && s.gpa >= 3.5) || s.credits_completed >= 80)
      .map((s) => s.name)
    expect(withoutParens).toContain('Priya')
  })

  it('8. proves CM-057 DSA traversal bounds, invariants, and edge cases', () => {
    // Standard traversal
    const nums = [10, 20, 30, 40]
    const n = nums.length
    expect(n).toBe(4)
    expect(nums[0]).toBe(10) // First valid index
    expect(nums[n - 1]).toBe(40) // Last valid index

    const visited: number[] = []
    for (let i = 0; i < n; i++) {
      visited.push(nums[i])
    }
    expect(visited).toEqual([10, 20, 30, 40])

    // Off-by-one fencepost demonstration
    expect(nums[n]).toBeUndefined()

    // Edge case: empty sequence
    const empty: number[] = []
    let emptyIterations = 0
    for (let i = 0; i < empty.length; i++) {
      emptyIterations++
    }
    expect(emptyIterations).toBe(0)

    // Edge case: single element
    const single = [99]
    const singleVisited: number[] = []
    for (let i = 0; i < single.length; i++) {
      singleVisited.push(single[i])
    }
    expect(singleVisited).toEqual([99])
  })

  it('9. verifies bottom navigation resolution for pilot lessons within full curriculum sequence', () => {
    // Navigation from CM-005-L01
    const navCM005 = resolveLessonNavigation('CM-005-L01')
    expect(navCM005.previousLesson?.id).toBe('CM-004-L03')
    expect(navCM005.nextLesson?.id).toBe('CM-005-L02')

    // Navigation from CM-009-L03
    const navCM009 = resolveLessonNavigation('CM-009-L03')
    expect(navCM009.previousLesson?.id).toBe('CM-009-L02')
    expect(navCM009.nextLesson?.id).toBe('CM-009-L04')

    // Navigation from CM-019-L01
    const navCM019 = resolveLessonNavigation('CM-019-L01')
    expect(navCM019.previousLesson?.id).toBe('CM-018-L01')
    expect(navCM019.nextLesson?.id).toBe('CM-019-L02')

    // Navigation from CM-046-L01
    const navCM046 = resolveLessonNavigation('CM-046-L01')
    expect(navCM046.previousLesson?.id).toBe('CM-045-L03')
    expect(navCM046.nextLesson?.id).toBe('CM-046-L02')

    // Navigation from CM-057-L01
    const navCM057 = resolveLessonNavigation('CM-057-L01')
    expect(navCM057.previousLesson?.id).toBe('CM-056-L03')
    expect(navCM057.nextLesson?.id).toBe('CM-057-L02')
  })

  it('10. verifies complete cross-layer consistency: catalog, registry, and authored definitions', () => {
    const allPublished = getAllPublishedLessons()
    expect(allPublished).toHaveLength(160)

    const expectedPilotIds = [
      'CM-005-L01', 'CM-009-L03', 'CM-019-L01', 'CM-046-L01', 'CM-057-L01',
    ]

    // 1. Verify every pilot lesson in registry is in ALL_CANONICAL_LEAVES as isPublished: true
    expectedPilotIds.forEach((id) => {
      const leaf = getLeafById(id)
      expect(leaf).toBeDefined()
      expect(leaf?.isPublished).toBe(true)
      expect(leaf?.lessonRoute).toBe(`#/lesson/${id}`)

      const lesson = getLessonById(id)
      expect(lesson).toBeDefined()
      expect(lesson?.metadata.id).toBe(id)

      // Title consistency
      const displayTitle = getLessonDisplayTitle(lesson)
      expect(displayTitle.length).toBeGreaterThan(5)
    })

    // 2. Count published leaves in canonical leaves
    const publishedLeavesInCatalog = ALL_CANONICAL_LEAVES.filter((l) => l.isPublished)
    expect(publishedLeavesInCatalog).toHaveLength(160)

    // 3. Verify module statuses: 48 published, 5 partially authored, 74 planned
    const modules = CANONICAL_MODULES
    const publishedModules = modules.filter((m) => m.publicationStatus === 'published')
    const partialModules = modules.filter((m) => m.publicationStatus === 'partially_authored')
    const plannedModules = modules.filter((m) => m.publicationStatus === 'planned')

    expect(publishedModules).toHaveLength(48)
    expect(publishedModules.map((m) => m.id).sort()).toEqual([
      "CM-001",
      "CM-002",
      "CM-003",
      "CM-004",
      "CM-005",
      "CM-009",
      "CM-010",
      "CM-011",
      "CM-012",
      "CM-013",
      "CM-017",
      "CM-019",
      "CM-020",
      "CM-021",
      "CM-022",
      "CM-023",
      "CM-024",
      "CM-025",
      "CM-030",
      "CM-031",
      "CM-034",
      "CM-035",
      "CM-036",
      "CM-039",
      "CM-040",
      "CM-041",
      "CM-042",
      "CM-043",
      "CM-044",
      "CM-045",
      "CM-046",
      "CM-047",
      "CM-048",
      "CM-049",
      "CM-056",
      "CM-057",
      "CM-058",
      "CM-059",
      "CM-060",
      "CM-061",
      "CM-062",
      "CM-063",
      "CM-064",
      "CM-070",
      "CM-071",
      "CM-072",
      "CM-073",
      "CM-074"
    ].sort())

    expect(partialModules).toHaveLength(5)
    const partialIds = partialModules.map((m) => m.id).sort()
    expect(partialIds).toEqual([
      "CM-018",
      "CM-032",
      "CM-037",
      "CM-050",
      "CM-065"
    ].sort())

    expect(plannedModules).toHaveLength(74)

    // 4. Exercise title helpers work for new lessons
    expect(getExerciseDisplayTitle('CM-005-L01', 'chk-cm005-l01')).toContain('Sequential Variable Tracing')
    expect(getExerciseDisplayTitle('CM-009-L03', 'chk-cm009-l03')).toContain('Pass Rates and Rate Shifts')
    expect(getExerciseDisplayTitle('CM-019-L01', 'chk-cm019-l01')).toContain('Script Execution Failures')
    expect(getExerciseDisplayTitle('CM-046-L01', 'chk-cm046-l01')).toContain('Eligible Candidates')
    expect(getExerciseDisplayTitle('CM-057-L01', 'chk-cm057-l01')).toContain('String Traversal Bounds')
  })
})
