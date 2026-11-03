/**
 * PlacementOS 2.0 - Checkpoint & Assessment Architecture Service
 *
 * Implements eligibility rules and availability gates for:
 * - Tier A: Topic Understanding Checks (Lesson-level formative retrieval)
 * - Tier B: Module Checkpoints (Comprehensive multi-topic module synthesis)
 * - Tier C: Periodic Cumulative Reviews (Multi-module track milestones)
 * - Tier D: Major Placement-Readiness Assessments (Proctored independent transfer)
 *
 * INVARIANTS:
 * - Module and cumulative checkpoints strictly require real authored content coverage.
 * - Because only 1 production lesson (CM-001-L01) is currently authored, module and cumulative
 *   checkpoints are honestly flagged as unavailable rather than displaying fabricated tests.
 */

import type { AttemptEventRecord } from '../../storage/types'
import { getLessonById, getLessonDisplayTitle } from '../../data/lessons'
import { CANONICAL_MODULES } from '../../data/curriculum/canonicalCatalog'

export type CheckpointTier =
  | 'topic_check'
  | 'module_checkpoint'
  | 'cumulative_review'
  | 'placement_readiness'

export type CheckpointAvailabilityStatus =
  | 'available' // Ready to attempt now with real authored content
  | 'passed' // Successfully passed with verified evidence
  | 'in_progress' // Formative attempts made, remediation underway
  | 'blocked_prerequisites' // Real content exists, but learner has not satisfied prerequisite checks
  | 'unavailable_pending_content' // Planned in curriculum, waiting for production authoring
  | 'future_milestone' // Major milestone reserved for future capstone phases

export interface CheckpointGateResult {
  id: string
  tier: CheckpointTier
  title: string
  targetEntityId: string // lessonId, moduleId, or sectionId
  status: CheckpointAvailabilityStatus
  summary: string
  requiredCount?: number
  satisfiedCount?: number
  route?: string
}

/**
 * Evaluates the status of a single topic's formative check.
 */
export function evaluateTopicCheck(
  lessonId: string,
  attempts: AttemptEventRecord[],
): CheckpointGateResult {
  const lesson = getLessonById(lessonId)
  if (!lesson) {
    return {
      id: `chk_topic_${lessonId}`,
      tier: 'topic_check',
      title: `Topic Check: ${lessonId}`,
      targetEntityId: lessonId,
      status: 'unavailable_pending_content',
      summary: 'This topic is an approved curriculum outline currently scheduled for authoring.',
    }
  }

  const lessonAttempts = attempts.filter(
    (a) => a.lessonId.toUpperCase() === lessonId.toUpperCase(),
  )

  const hasCorrect = lessonAttempts.some((a) => a.isCorrect)
  const displayTitle = getLessonDisplayTitle(lesson)

  if (hasCorrect) {
    return {
      id: `chk_topic_${lessonId}`,
      tier: 'topic_check',
      title: `Topic Check: ${displayTitle}`,
      targetEntityId: lessonId,
      status: 'passed',
      summary: 'Formative check completed on this device. Eligible for spaced retrieval.',
      route: `#/lesson/${lessonId}`,
    }
  }

  if (lessonAttempts.length > 0) {
    return {
      id: `chk_topic_${lessonId}`,
      tier: 'topic_check',
      title: `Topic Check: ${displayTitle}`,
      targetEntityId: lessonId,
      status: 'in_progress',
      summary: 'Formative check attempted; review the lesson to try again.',
      route: `#/lesson/${lessonId}`,
    }
  }

  return {
    id: `chk_topic_${lessonId}`,
    tier: 'topic_check',
    title: `Topic Check: ${displayTitle}`,
    targetEntityId: lessonId,
    status: 'available',
    summary: 'Published formative check is ready to attempt.',
    route: `#/lesson/${lessonId}`,
  }
}

/**
 * Evaluates the availability of a module synthesis checkpoint.
 * Requires all leaves in the module to be published and passed.
 */
export function evaluateModuleCheckpoint(
  moduleId: string,
  attempts: AttemptEventRecord[],
): CheckpointGateResult {
  const canonicalModule = CANONICAL_MODULES.find(
    (m) => m.id.toUpperCase() === moduleId.toUpperCase(),
  )
  const moduleTitle = canonicalModule?.title ?? moduleId

  // Check how many leaves are in this module
  const totalLeafCount = canonicalModule?.leaves.length ?? 4
  const publishedLeafCount = moduleId.toUpperCase() === 'CM-001' ? 1 : 0

  // If the module has unpublished topics, the checkpoint cannot be taken
  if (publishedLeafCount < totalLeafCount) {
    return {
      id: `chk_mod_${moduleId}`,
      tier: 'module_checkpoint',
      title: `Module Checkpoint: ${moduleTitle}`,
      targetEntityId: moduleId,
      status: 'unavailable_pending_content',
      requiredCount: totalLeafCount,
      satisfiedCount: publishedLeafCount,
      summary: `Requires all ${totalLeafCount} module topics to be authored and published (currently ${publishedLeafCount} published; ${totalLeafCount - publishedLeafCount} in planning).`,
    }
  }

  // If all leaves are published, verify all topic checks are passed
  const leavesPassed = attempts.filter((a) => a.moduleId === moduleId && a.isCorrect).length
  if (leavesPassed >= totalLeafCount) {
    return {
      id: `chk_mod_${moduleId}`,
      tier: 'module_checkpoint',
      title: `Module Checkpoint: ${moduleTitle}`,
      targetEntityId: moduleId,
      status: 'available',
      requiredCount: totalLeafCount,
      satisfiedCount: leavesPassed,
      summary: `All ${totalLeafCount} topic checks completed. Module synthesis assessment ready.`,
    }
  }

  return {
    id: `chk_mod_${moduleId}`,
    tier: 'module_checkpoint',
    title: `Module Checkpoint: ${moduleTitle}`,
    targetEntityId: moduleId,
    status: 'blocked_prerequisites',
    requiredCount: totalLeafCount,
    satisfiedCount: leavesPassed,
    summary: `Complete all ${totalLeafCount} topic checks before unlocking the module checkpoint.`,
  }
}

/**
 * Evaluates the availability of a cumulative section review.
 */
export function evaluateCumulativeReview(
  sectionId: string,
  sectionTitle: string,
): CheckpointGateResult {
  return {
    id: `chk_cumul_${sectionId}`,
    tier: 'cumulative_review',
    title: `Cumulative Milestone: ${sectionTitle}`,
    targetEntityId: sectionId,
    status: 'unavailable_pending_content',
    summary: 'Requires foundational modules in this section to be published and passed.',
  }
}

/**
 * Returns summary of all currently active assessment gates across the published curriculum.
 */
export function getActiveCurriculumCheckpoints(
  attempts: AttemptEventRecord[],
): CheckpointGateResult[] {
  const gates: CheckpointGateResult[] = []

  // 1. Topic check for canonical published first lesson
  gates.push(evaluateTopicCheck('CM-001-L01', attempts))

  // 2. Module checkpoint for first module CM-001
  gates.push(evaluateModuleCheckpoint('CM-001', attempts))

  // 3. Cumulative section review for Part 1 Digital Literacy
  gates.push(
    evaluateCumulativeReview(
      'sec-digital-literacy',
      'Computer Science Foundations — Part 1',
    ),
  )

  // 4. Major Placement-Readiness Assessment
  gates.push({
    id: 'chk_major_cs_capstone',
    tier: 'placement_readiness',
    title: 'CS Foundations Capstone Evaluation',
    targetEntityId: 'cs-foundations',
    status: 'future_milestone',
    summary: 'Proctored independent evaluation scheduled in Milestone 4/5.',
  })

  return gates
}
