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

export function getLessonDisplayTitle(lesson: LessonDefinition | undefined): string {
  if (!lesson) return ''
  if (lesson.metadata.id.toUpperCase() === 'CM-001-L01') {
    return 'Files, Folders, and Project Organization'
  }
  return lesson.metadata.competencyTitle || lesson.metadata.moduleTitle || lesson.metadata.id
}

export function getExerciseDisplayTitle(lessonId: string, exerciseId: string): string {
  const lesson = getLessonById(lessonId)
  if (lesson) {
    if (lesson.guidedCheck?.id === exerciseId) {
      return lesson.guidedCheck.title
    }
    if (lesson.independentPractice?.id === exerciseId) {
      return lesson.independentPractice.title
    }
  }

  // Fallbacks for known exercise IDs
  if (exerciseId === 'chk-relative-path' || exerciseId === 'CM-001-L01-CHK01') {
    return 'Guided Understanding Check: Navigating Between Folders'
  }
  if (exerciseId === 'prac-multi-level-transfer' || exerciseId === 'CM-001-L01-PRAC01') {
    return 'Independent Practice: Multi-Level Directory Traversal'
  }

  return `Practice Check (${exerciseId})`
}
