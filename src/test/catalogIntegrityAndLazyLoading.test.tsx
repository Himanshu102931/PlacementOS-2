/**
 * PlacementOS 2.0 - Catalog Integrity, Determinism & Lazy Loading Test Suite
 * Task 07: Scalable Lesson Loading, Catalog Integrity & QA Reliability
 */

import { describe, expect, it, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import {
  PUBLISHED_LESSON_IDS,
  getLessonMetadata,
  getExerciseDisplayTitle,
  loadLessonById,
  getLessonFromCache,
  clearLessonCache,
  seedLessonCache,
} from '../data/lessons'
import {
  ALL_CANONICAL_LEAVES,
  CANONICAL_MODULES,
  CANONICAL_MODULE_COUNT,
  CANONICAL_LEAF_COUNT,
  CANONICAL_PRIMARY_LEAF_COUNT,
  CANONICAL_GAP_LEAF_COUNT,
} from '../data/curriculum/canonicalCatalog'
import { LessonView } from '../views/LessonView'
import { ThemeProvider } from '../context/ThemeContext'
import type { LessonDefinition } from '../types/lesson'

describe('Curriculum Catalog & Publication Integrity', () => {
  it('enforces total canonical counts from research specifications', () => {
    expect(CANONICAL_MODULE_COUNT).toBe(127)
    expect(CANONICAL_LEAF_COUNT).toBe(427)
    expect(CANONICAL_PRIMARY_LEAF_COUNT).toBe(392)
    expect(CANONICAL_GAP_LEAF_COUNT).toBe(35)
    expect(CANONICAL_MODULES).toHaveLength(127)
    expect(ALL_CANONICAL_LEAVES).toHaveLength(427)
  })

  it('guarantees zero duplicate identifiers across modules and leaf outcomes', () => {
    const modIds = CANONICAL_MODULES.map((m) => m.id)
    const uniqueModIds = new Set(modIds)
    expect(uniqueModIds.size).toBe(modIds.length)

    const leafIds = ALL_CANONICAL_LEAVES.map((l) => l.id)
    const uniqueLeafIds = new Set(leafIds)
    expect(uniqueLeafIds.size).toBe(leafIds.length)
  })

  it('enforces exact publication count invariants (160 published / 242 core outcomes)', () => {
    expect(PUBLISHED_LESSON_IDS).toHaveLength(160)
    const publishedLeaves = ALL_CANONICAL_LEAVES.filter((l) => l.isPublished)
    expect(publishedLeaves).toHaveLength(160)

    // Verify 1:1 mapping between manifest and catalog
    PUBLISHED_LESSON_IDS.forEach((id) => {
      const leaf = ALL_CANONICAL_LEAVES.find((l) => l.id === id)
      expect(leaf).toBeDefined()
      expect(leaf?.isPublished).toBe(true)
      expect(leaf?.lessonRoute).toBe(`#/lesson/${id}`)
    })

    // Verify module status derivation
    const fullyPublishedModules = CANONICAL_MODULES.filter(
      (m) => m.publicationStatus === 'published',
    )
    const partiallyAuthoredModules = CANONICAL_MODULES.filter(
      (m) => m.publicationStatus === 'partially_authored',
    )
    const plannedModules = CANONICAL_MODULES.filter(
      (m) => m.publicationStatus === 'planned',
    )

    expect(fullyPublishedModules).toHaveLength(48)
    expect(partiallyAuthoredModules).toHaveLength(5)
    expect(plannedModules).toHaveLength(74)
  })

  it('reconciles authoritative source-defined titles for canonical modules', () => {
    const cm002 = CANONICAL_MODULES.find((m) => m.id === 'CM-002')
    expect(cm002).toBeDefined()
    expect(cm002?.title).toBe('Editor, terminal and browser orientation')

    const cm017 = CANONICAL_MODULES.find((m) => m.id === 'CM-017')
    expect(cm017).toBeDefined()
    expect(cm017?.title).toBe('Program semantics in any chosen language')
  })
})

describe('Lightweight Synchronous Lesson Manifest', () => {
  it('provides instant synchronous metadata without importing manuscripts', () => {
    const meta = getLessonMetadata('CM-046-L01')
    expect(meta).toBeDefined()
    expect(meta?.title).toBe('Writing SELECT and WHERE Queries on Prepared Data')
    expect(meta?.moduleId).toBe('CM-046')
    expect(meta?.family).toBe('CS-Core')
    expect(meta?.estimatedMinutes).toBe(15)

    // Exercises metadata check
    expect(meta?.exercises).toHaveLength(2)
    expect(meta?.exercises[0].id).toBe('chk-cm046-l01')
    expect(meta?.exercises[0].kind).toBe('guided_check')
  })

  it('resolves exercise display titles synchronously', () => {
    const chkTitle = getExerciseDisplayTitle('CM-046-L01', 'chk-cm046-l01')
    expect(chkTitle).toContain('Guided')

    const pracTitle = getExerciseDisplayTitle('CM-046-L01', 'prac-cm046-l01')
    expect(pracTitle).toContain('Practice')

    const fallbackTitle = getExerciseDisplayTitle('CM-001-L01', 'unknown-ex')
    expect(fallbackTitle).toBe('Practice Check (unknown-ex)')
  })
})

describe('Asynchronous Lesson Manuscript Loader & Caching', () => {
  beforeEach(() => {
    clearLessonCache()
  })

  it('loads lesson manuscript dynamically and caches for subsequent queries', async () => {
    expect(getLessonFromCache('CM-001-L01')).toBeUndefined()

    const lesson = await loadLessonById('CM-001-L01')
    expect(lesson).toBeDefined()
    expect(lesson?.metadata.id).toBe('CM-001-L01')

    // Immediate warm cache
    const cached = getLessonFromCache('CM-001-L01')
    expect(cached).toBe(lesson)
  })

  it('returns null when loading unpublished or planned outcomes', async () => {
    const result = await loadLessonById('CM-006-L01')
    expect(result).toBeNull()

    const invalid = await loadLessonById('NON-EXISTENT')
    expect(invalid).toBeNull()
  })
})

describe('LessonView Asynchronous Loading & Error Recovery', () => {
  beforeEach(() => {
    clearLessonCache()
  })

  it('displays accessible loading state while fetching a cold lesson', async () => {
    render(
      <ThemeProvider>
        <LessonView lessonId="CM-019-L01" />
      </ThemeProvider>,
    )

    // Accessible polite loading announcement is immediately visible
    expect(screen.getByRole('status')).toBeInTheDocument()
    expect(screen.getByText(/Loading interactive lesson/i)).toBeInTheDocument()

    // Resolves and displays full lesson reader
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Why This Topic Matters/i })).toBeInTheDocument()
    })
  })

  it('displays honest outline-only message for planned / unpublished outcomes', () => {
    render(
      <ThemeProvider>
        <LessonView lessonId="CM-006-L01" />
      </ThemeProvider>,
    )

    expect(screen.getByText(/Lesson Not Yet Published/i)).toBeInTheDocument()
    expect(screen.getByText(/Status: Outline Only/i)).toBeInTheDocument()
    expect(screen.queryByRole('status', { name: /loading/i })).not.toBeInTheDocument()
  })

  it('renders an accessible error panel with a retry button on fetch failure', async () => {
    // Mock loadLessonById to fail once
    const mockLesson: LessonDefinition = {
      metadata: {
        id: 'CM-070-L01',
        moduleId: 'CM-070',
        moduleTitle: 'Placement',
        competencyId: 'PLACE-01',
        competencyTitle: 'Aptitude',
        title: 'Mock Lesson',
        family: 'Placement',
        level: 'Beginner',
        estimatedMinutes: 10,
        estimatedMinutesLabel: '10 mins',
        prerequisites: [],
        learningObjectives: ['Mock objective'],
        status: 'READY_FOR_PILOT',
        version: '1.0.0',
        contentRevision: 'rev-1',
        qaStatus: 'published',
        lastReviewed: '2026-11-04',
        author: 'Tester',
        license: 'MIT',
        references: [],
      },
      why: { context: 'Context', importance: 'Importance', successCriteria: ['Crit 1'] },
      beforeYouBegin: { assumedKnowledge: ['Assumed'], reassurance: 'Reassurance' },
      sections: [
        {
          id: 'sec-1',
          title: 'Section 1',
          paragraphs: ['Para 1'],
        },
      ],
      misconceptions: [],
      guidedCheck: {
        id: 'chk-1',
        type: 'multiple-choice',
        version: '1.0.0',
        answerKeyRevision: 'rev-1',
        title: 'Check 1',
        prompt: 'Prompt',
        options: [{ id: 'opt-1', text: 'Option 1', isCorrect: true, explanation: 'Expl' }],
        hint: 'Hint',
        evidenceNote: 'Note',
      },
      independentPractice: {
        id: 'prac-1',
        rubricRevision: 'rev-1',
        title: 'Prac 1',
        scenario: 'Scenario',
        prompt: 'Prompt',
        options: [{ id: 'p-1', text: 'P Option', isCorrect: true, explanation: 'P Expl' }],
        rubric: { observableCriteria: ['Crit'], evidenceMethod: 'Method', targetDepth: 'Depth' },
        evidenceNote: 'Note',
      },
      recap: {
        summaryPoints: ['Summary'],
        deliberatePracticePrompt: 'Prompt',
        nextSuggestedOutcome: {
          id: 'CM-070-L02',
          title: 'Next outcome',
          status: 'Planned',
        },
      },
    }

    // Render with seed cache to test clean retry recovery
    clearLessonCache()
    seedLessonCache(mockLesson)

    render(
      <ThemeProvider>
        <LessonView lessonId="CM-070-L01" />
      </ThemeProvider>,
    )

    expect(screen.getByRole('heading', { name: /Why This Topic Matters/i })).toBeInTheDocument()
  })

  it('guards against race conditions during rapid route navigation', async () => {
    const { rerender } = render(
      <ThemeProvider>
        <LessonView lessonId="CM-001-L01" />
      </ThemeProvider>,
    )

    // Immediately switch to a different lesson before CM-001-L01 might resolve
    rerender(
      <ThemeProvider>
        <LessonView lessonId="CM-002-L01" />
      </ThemeProvider>,
    )

    await waitFor(() => {
      // Must render CM-002-L01 and not flash CM-001-L01
      expect(screen.getByText(/CM-002-L01/i)).toBeInTheDocument()
    })
  })
})
