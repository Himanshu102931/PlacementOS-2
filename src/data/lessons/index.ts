import type { LessonDefinition } from '../../types/lesson'
import { LESSON_CM001_L01 } from './cm001L01'

export const LESSON_REGISTRY: Record<string, LessonDefinition> = {
  'CM-001-L01': LESSON_CM001_L01,
  // Normalized lowercase alias for friendly URLs
  'cm-001-l01': LESSON_CM001_L01,
}

export const CANONICAL_FIRST_LESSON_ID = 'CM-001-L01'

export function getLessonById(id: string): LessonDefinition | undefined {
  if (!id) return undefined
  return LESSON_REGISTRY[id] || LESSON_REGISTRY[id.toLowerCase()] || LESSON_REGISTRY[id.toUpperCase()]
}

export function getAllPublishedLessons(): LessonDefinition[] {
  // Return unique lessons
  return [LESSON_CM001_L01]
}
