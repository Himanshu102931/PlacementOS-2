/**
 * Pure helper functions for resolving sequential lesson navigation.
 * Authority: docs/research-baseline/02_SPECIFICATIONS/CURRICULUM_AND_TEACHING_CONTRACT.md
 * Authority: docs/research-baseline/02_SPECIFICATIONS/ARCHITECTURE_AND_DATA_CONTRACT.md
 */

import { ALL_CANONICAL_LEAVES } from '../data/curriculum/canonicalCatalog'
import { getPathForLesson } from '../data/curriculum/learningPaths'
import { isLessonPublished, getLessonMetadata } from '../data/lessons'
import type { CurriculumLeafRecord } from '../types/curriculum'

export interface LessonNavDestination {
  id: string
  title: string
  route: string
}

export interface LessonNavigationResult {
  previousLesson: LessonNavDestination | null
  nextLesson: LessonNavDestination | null
  coursePathId: string
  coursePathTitle: string
  coursePathShortTitle?: string
  totalPublishedInPath: number
  currentLessonIndex: number
}

/**
 * Returns the ordered list of genuinely published lessons for a given path context,
 * falling back to the canonical catalog sequence if none match.
 */
export function getOrderedPublishedLessons(preferredPathId?: string, referenceLessonId?: string): LessonNavDestination[] {
  let leavesToSearch: CurriculumLeafRecord[] = []

  if (referenceLessonId) {
    const coursePath = getPathForLesson(referenceLessonId, preferredPathId)
    leavesToSearch = coursePath.sections.flatMap(s => s.leaves)
  }

  // Filter to genuinely published leaves that exist in the lesson manifest
  let published = leavesToSearch.filter(l => l.isPublished && isLessonPublished(l.id))

  // If the path yielded no published lessons or missed the reference, fallback to canonical leaves
  if (published.length === 0 || (referenceLessonId && !published.some(p => p.id.toUpperCase() === referenceLessonId.trim().toUpperCase()))) {
    published = ALL_CANONICAL_LEAVES.filter(l => l.isPublished && isLessonPublished(l.id))
  }

  return published.map(leaf => {
    const meta = getLessonMetadata(leaf.id)
    return {
      id: leaf.id,
      title: meta?.title || leaf.learningObjective,
      route: `#/lesson/${leaf.id}`,
    }
  })
}

/**
 * Resolves the previous and next published lessons relative to a given lesson ID.
 * Strict rules:
 * - Only navigates to genuinely published lessons in the registry.
 * - Skips unpublished / planned outlines automatically.
 * - If at the start, previousLesson is null.
 * - If at the end of published content, nextLesson is null.
 */
export function resolveLessonNavigation(
  lessonId: string,
  preferredPathId?: string,
): LessonNavigationResult {
  const cleanId = (lessonId || '').trim().toUpperCase()
  const coursePath = getPathForLesson(cleanId, preferredPathId)
  const publishedList = getOrderedPublishedLessons(preferredPathId, cleanId)

  const currentIndex = publishedList.findIndex(item => item.id.toUpperCase() === cleanId)

  const previousLesson = currentIndex > 0 ? publishedList[currentIndex - 1] : null
  const nextLesson =
    currentIndex >= 0 && currentIndex < publishedList.length - 1
      ? publishedList[currentIndex + 1]
      : null

  return {
    previousLesson,
    nextLesson,
    coursePathId: coursePath.id,
    coursePathTitle: coursePath.title,
    coursePathShortTitle: coursePath.shortTitle,
    totalPublishedInPath: publishedList.length,
    currentLessonIndex: currentIndex >= 0 ? currentIndex + 1 : 1,
  }
}
