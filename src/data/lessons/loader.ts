/**
 * PlacementOS 2.0 - Asynchronous Lesson Manuscript Loader
 *
 * ARCHITECTURAL BOUNDARY:
 * Provides explicit on-demand asynchronous loading of full lesson manuscripts
 * via dynamic code-split chunks. Ensures lesson content is only downloaded
 * when a learner actively opens or reads a lesson.
 */

import type { LessonDefinition } from '../../types/lesson'
import { PUBLISHED_LESSON_IDS, type PublishedLessonId } from './manifest'

export { PUBLISHED_LESSON_IDS, type PublishedLessonId }

type LessonModule = {
  [key: string]: unknown
  default?: LessonDefinition
}

const LESSON_IMPORT_MAP: Record<PublishedLessonId, () => Promise<LessonModule>> = {
  'CM-001-L01': () => import('./cm001L01'),
  'CM-001-L02': () => import('./cm001L02'),
  'CM-001-L03': () => import('./cm001L03'),
  'CM-002-L01': () => import('./cm002L01'),
  'CM-002-L02': () => import('./cm002L02'),
  'CM-002-L03': () => import('./cm002L03'),
  'CM-002-L04': () => import('./cm002L04'),
  'CM-005-L01': () => import('./cm005L01'),
  'CM-009-L01': () => import('./cm009L01'),
  'CM-009-L02': () => import('./cm009L02'),
  'CM-009-L03': () => import('./cm009L03'),
  'CM-009-L04': () => import('./cm009L04'),
  'CM-010-L01': () => import('./cm010L01'),
  'CM-010-L02': () => import('./cm010L02'),
  'CM-010-L03': () => import('./cm010L03'),
  'CM-010-L04': () => import('./cm010L04'),
  'CM-011-L01': () => import('./cm011L01'),
  'CM-017-L01': () => import('./cm017L01'),
  'CM-017-L02': () => import('./cm017L02'),
  'CM-019-L01': () => import('./cm019L01'),
  'CM-019-L02': () => import('./cm019L02'),
  'CM-019-L03': () => import('./cm019L03'),
  'CM-020-L01': () => import('./cm020L01'),
  'CM-020-L02': () => import('./cm020L02'),
  'CM-020-L03': () => import('./cm020L03'),
  'CM-021-L01': () => import('./cm021L01'),
  'CM-021-L02': () => import('./cm021L02'),
  'CM-021-L03': () => import('./cm021L03'),
  'CM-021-L04': () => import('./cm021L04'),
  'CM-022-L01': () => import('./cm022L01'),
  'CM-030-L01': () => import('./cm030L01'),
  'CM-030-L02': () => import('./cm030L02'),
  'CM-030-L03': () => import('./cm030L03'),
  'CM-031-L01': () => import('./cm031L01'),
  'CM-034-L01': () => import('./cm034L01'),
  'CM-034-L02': () => import('./cm034L02'),
  'CM-034-L03': () => import('./cm034L03'),
  'CM-035-L01': () => import('./cm035L01'),
  'CM-035-L02': () => import('./cm035L02'),
  'CM-039-L01': () => import('./cm039L01'),
  'CM-039-L02': () => import('./cm039L02'),
  'CM-039-L03': () => import('./cm039L03'),
  'CM-040-L01': () => import('./cm040L01'),
  'CM-040-L02': () => import('./cm040L02'),
  'CM-040-L03': () => import('./cm040L03'),
  'CM-041-L01': () => import('./cm041L01'),
  'CM-041-L02': () => import('./cm041L02'),
  'CM-041-L03': () => import('./cm041L03'),
  'CM-042-L01': () => import('./cm042L01'),
  'CM-042-L02': () => import('./cm042L02'),
  'CM-042-L03': () => import('./cm042L03'),
  'CM-043-L01': () => import('./cm043L01'),
  'CM-043-L02': () => import('./cm043L02'),
  'CM-043-L03': () => import('./cm043L03'),
  'CM-044-L01': () => import('./cm044L01'),
  'CM-046-L01': () => import('./cm046L01'),
  'CM-056-L01': () => import('./cm056L01'),
  'CM-056-L02': () => import('./cm056L02'),
  'CM-056-L03': () => import('./cm056L03'),
  'CM-057-L01': () => import('./cm057L01'),
  'CM-057-L02': () => import('./cm057L02'),
  'CM-057-L03': () => import('./cm057L03'),
  'CM-058-L01': () => import('./cm058L01'),
  'CM-058-L02': () => import('./cm058L02'),
  'CM-058-L03': () => import('./cm058L03'),
  'CM-059-L01': () => import('./cm059L01'),
  'CM-059-L02': () => import('./cm059L02'),
  'CM-059-L03': () => import('./cm059L03'),
  'CM-060-L01': () => import('./cm060L01'),
  'CM-060-L02': () => import('./cm060L02'),
  'CM-070-L01': () => import('./cm070L01'),
  'CM-070-L02': () => import('./cm070L02'),
  'CM-070-L03': () => import('./cm070L03'),
  'CM-070-L04': () => import('./cm070L04'),
  'CM-071-L01': () => import('./cm071L01'),
  'CM-071-L02': () => import('./cm071L02'),
  'CM-071-L03': () => import('./cm071L03'),
  'CM-071-L04': () => import('./cm071L04'),
  'CM-072-L01': () => import('./cm072L01'),
  'CM-073-L02': () => import('./cm073L02'),
}

// In-memory cache to guarantee each manuscript chunk is evaluated and retained once
const lessonMemoryCache = new Map<PublishedLessonId, LessonDefinition>()

function normalizeId(id: string): PublishedLessonId | undefined {
  if (!id) return undefined
  if (id in LESSON_IMPORT_MAP) {
    return id as PublishedLessonId
  }
  const upper = id.toUpperCase()
  if (upper in LESSON_IMPORT_MAP) {
    return upper as PublishedLessonId
  }
  return undefined
}

export async function loadLessonById(id: string): Promise<LessonDefinition | null> {
  const canonicalId = normalizeId(id)
  if (!canonicalId) {
    return null
  }

  if (lessonMemoryCache.has(canonicalId)) {
    return lessonMemoryCache.get(canonicalId)!
  }

  const loaderFn = LESSON_IMPORT_MAP[canonicalId]
  if (!loaderFn) {
    return null
  }

  try {
    const module = await loaderFn()
    const def =
      module.default ||
      (Object.values(module).find(
        (val): val is LessonDefinition =>
          typeof val === 'object' && val !== null && 'metadata' in val && 'sections' in val
      ) as LessonDefinition | undefined)

    if (!def) {
      console.error(`[LessonLoader] Module for ${canonicalId} loaded but contained no valid LessonDefinition export`)
      return null
    }

    lessonMemoryCache.set(canonicalId, def)
    return def
  } catch (err) {
    console.error(`[LessonLoader] Failed to dynamically load lesson manuscript ${canonicalId}:`, err)
    return null
  }
}

export function seedLessonCache(
  lessonOrId: LessonDefinition | string,
  maybeLesson?: LessonDefinition
): void {
  const lesson = typeof lessonOrId === 'object' ? lessonOrId : maybeLesson
  const id = typeof lessonOrId === 'string' ? lessonOrId : lesson?.metadata?.id
  if (id && lesson) {
    const canonicalId = normalizeId(id)
    if (canonicalId) {
      lessonMemoryCache.set(canonicalId, lesson)
    }
  }
}

export const loadLessonManuscript = loadLessonById

export function getLessonFromCache(id: string): LessonDefinition | undefined {
  const canonicalId = normalizeId(id)
  return canonicalId ? lessonMemoryCache.get(canonicalId) : undefined
}

export function clearLessonCache(): void {
  lessonMemoryCache.clear()
}

/**
 * Preload a lesson manuscript in the background without blocking execution.
 */
export function preloadLessonManuscript(id: string): void {
  const canonicalId = normalizeId(id)
  if (!canonicalId || lessonMemoryCache.has(canonicalId)) return
  loadLessonById(canonicalId).catch(() => {})
}

export function isLessonAvailableInLoader(id: string): boolean {
  const canonicalId = normalizeId(id)
  return canonicalId ? canonicalId in LESSON_IMPORT_MAP : false
}
