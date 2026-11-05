/**
 * PlacementOS 2.0 - Lesson System Entry Point
 *
 * ARCHITECTURAL PRINCIPLE:
 * Synchronous queries operate on lightweight metadata (manifest.ts).
 * Full lesson manuscripts are loaded asynchronously on demand (loader.ts).
 * Author-side QA tests access complete manuscripts via authorRegistry.ts.
 */

export * from './manifest'
export * from './loader'

import {
  LESSON_MANIFEST,
  PUBLISHED_LESSON_IDS,
  type LessonMetadataSummary,
} from './manifest'
import type { LessonDefinition } from '../../types/lesson'

export const CANONICAL_FIRST_LESSON_ID = 'CM-001-L01'

/**
 * Checks synchronously whether a lesson outcome is authored and published.
 */
export function isLessonPublished(id: string | undefined): boolean {
  if (!id) return false
  const upper = id.trim().toUpperCase()
  return (PUBLISHED_LESSON_IDS as readonly string[]).includes(upper)
}

/**
 * Retrieves lightweight metadata for a published lesson synchronously.
 */
export function getLessonMetadata(id: string | undefined): LessonMetadataSummary | undefined {
  if (!id) return undefined
  const upper = id.trim().toUpperCase()
  return LESSON_MANIFEST[upper]
}

/**
 * Retrieves all published lesson metadata summaries in canonical curriculum sequence.
 */
export function getAllPublishedLessonMetadata(): LessonMetadataSummary[] {
  return PUBLISHED_LESSON_IDS.map((id) => LESSON_MANIFEST[id]).filter(Boolean)
}

/**
 * Resolves an accessible display title for a lesson.
 * Accepts a lesson ID string, a metadata summary, a full lesson definition, or undefined.
 */
export function getLessonDisplayTitle(
  target: string | LessonMetadataSummary | LessonDefinition | undefined,
): string {
  if (!target) return ''
  if (typeof target === 'string') {
    const meta = getLessonMetadata(target)
    return meta?.title || meta?.competencyTitle || meta?.moduleTitle || target
  }
  if ('metadata' in target && target.metadata) {
    return (
      target.metadata.title ||
      target.metadata.competencyTitle ||
      target.metadata.moduleTitle ||
      target.metadata.id
    )
  }
  if ('title' in target && typeof target.title === 'string') {
    return target.title || target.competencyTitle || target.moduleTitle || target.id
  }
  return ''
}

/**
 * Resolves an accessible title for an exercise or checkpoint synchronously.
 */
export function getExerciseDisplayTitle(lessonId: string, exerciseId: string): string {
  const meta = getLessonMetadata(lessonId)
  if (meta?.exercises) {
    const ex = meta.exercises.find((e) => e.id === exerciseId)
    if (ex) return ex.title
  }

  // Fallbacks for known canonical exercise IDs
  if (exerciseId === 'chk-relative-path' || exerciseId === 'CM-001-L01-CHK01') {
    return 'Guided Understanding Check: Navigating Between Folders'
  }
  if (exerciseId === 'prac-multi-level-transfer' || exerciseId === 'CM-001-L01-PRAC01') {
    return 'Independent Practice: Multi-Level Directory Traversal'
  }
  if (exerciseId === 'chk-cm001-l02') {
    return 'Guided Understanding Check: Identifying Misleading File Types'
  }
  if (exerciseId === 'prac-cm001-l02') {
    return 'Independent Practice: Diagnosing Broken File Conversions'
  }
  if (exerciseId === 'chk-cm001-l03') {
    return 'Guided Understanding Check: Safe Project Backup Practices'
  }
  if (exerciseId === 'prac-cm001-l03') {
    return 'Independent Practice: Diagnosing a Failed Backup and Incomplete Restore'
  }
  if (exerciseId === 'chk-cm005-l01') {
    return 'Guided Understanding Check: Sequential Variable Tracing'
  }
  if (exerciseId === 'prac-cm005-l01') {
    return 'Independent Practice: Multi-Variable State Evolution and Swapping'
  }
  if (exerciseId === 'chk-cm009-l03') {
    return 'Guided Understanding Check: Pass Rates and Rate Shifts'
  }
  if (exerciseId === 'prac-cm009-l03') {
    return 'Independent Practice: Critical Audit of a Metric Report'
  }
  if (exerciseId === 'chk-cm019-l01') {
    return 'Guided Understanding Check: Diagnosing Script Execution Failures'
  }
  if (exerciseId === 'prac-cm019-l01') {
    return 'Independent Practice: Multi-Line Execution and Trace Analysis'
  }
  if (exerciseId === 'chk-cm046-l01') {
    return 'Guided Understanding Check: Identifying Eligible Candidates'
  }
  if (exerciseId === 'prac-cm046-l01') {
    return 'Independent Practice: Multi-Condition Filtering and Precedence Challenge'
  }
  if (exerciseId === 'chk-cm057-l01') {
    return 'Guided Understanding Check: String Traversal Bounds'
  }
  if (exerciseId === 'prac-cm057-l01') {
    return 'Independent Practice: Boundary Audit of an Array Algorithm'
  }

  return `Practice Check (${exerciseId})`
}
