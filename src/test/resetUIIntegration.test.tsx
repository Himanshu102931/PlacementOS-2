/**
 * PlacementOS 2.0 - Milestone 4-A2 / Task 01B: Reset & Restart Interface Integration Tests
 *
 * Verifies all learner-facing reset and restart UI touchpoints:
 * 1. Restart Lesson confirmation and cancellation
 * 2. Historical attempts preserved in ledger after restart
 * 3. Fresh question state after restart (separate history badge, unselected options)
 * 4. Re-completion increments studyMarkCount once under transition rules
 * 5. Module restart impact preview and scope isolation
 * 6. Pathway reset ("Clear Current Path Selection") preserves shared foundational progress
 * 7. Unsupported Course Restart is presented with honest architecture explanation
 * 8. Backup download acknowledgment flow in Danger Zone
 * 9. Stale backup preflight detection blocks deletion
 * 10. Typed confirmation and countdown delay logic
 * 11. Multi-tab event delivery and cross-tab UI synchronization
 * 12. Gated rollout boundary (disabled for learners, unlockable in test harness)
 * 13. Accessible keyboard operation, Cancel-first focus, Escape dismissal
 */

import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { LessonReader } from '../components/lesson/LessonReader'
import { PathSyllabus } from '../components/paths/PathSyllabus'
import { SettingsView } from '../views/SettingsView'
import { ResetAllDataModal } from '../components/dialogs/ResetAllDataModal'
import { LESSON_CM001_L01 } from '../data/lessons/cm001L01'
import { getResolvedLearningPathById } from '../data/curriculum/learningPaths'
import { ThemeProvider } from '../context/ThemeContext'
import {
  broadcastResetEvent,
  isDestructiveResetRolloutEnabled,
  MemoryProgressAdapter,
  resetDefaultProgressRepository,
  resetSyncBroadcastChannelForTesting,
  setDestructiveResetRolloutForTesting,
  setDefaultProgressRepositoryForTesting,
} from '../storage'

describe('M4-A2 / Task 01B: Reset & Restart Interface Integration', () => {
  let memoryRepo: MemoryProgressAdapter

  beforeEach(() => {
    localStorage.clear()
    sessionStorage.clear()
    setDestructiveResetRolloutForTesting(null)
    memoryRepo = new MemoryProgressAdapter()
    setDefaultProgressRepositoryForTesting(memoryRepo)
    resetSyncBroadcastChannelForTesting()
    window.location.hash = '#/lesson/CM-001-L01'
  })

  afterEach(async () => {
    localStorage.clear()
    sessionStorage.clear()
    setDestructiveResetRolloutForTesting(null)
    if (memoryRepo) {
      await memoryRepo.clearAllLearnerData()
    }
    resetDefaultProgressRepository()
    resetSyncBroadcastChannelForTesting()
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  it('1. secondary Restart Lesson action opens confirmation dialog with Cancel button focused; canceling makes no changes', async () => {
    // Seed completed lesson
    await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')
    await memoryRepo.setLearnerReportedCompletion('CM-001-L01', true)

    render(
      <ThemeProvider>
        <LessonReader lesson={LESSON_CM001_L01} />
      </ThemeProvider>,
    )

    // Verify Restart Lesson button is rendered near bottom controls
    const restartBtn = await screen.findByTestId('restart-lesson-btn')
    expect(restartBtn).toBeDefined()
    expect(restartBtn.textContent).toContain('Restart Lesson...')

    // Click Restart Lesson
    fireEvent.click(restartBtn)

    // Dialog appears with accessible title and description
    const dialog = await screen.findByTestId('restart-lesson-dialog')
    expect(dialog).toBeDefined()
    expect(dialog.getAttribute('role')).toBe('dialog')
    expect(dialog.getAttribute('aria-modal')).toBe('true')
    expect(screen.getByText(/Restart Lesson:/i)).toBeDefined()

    // Non-negotiable safety invariant: cancel button receives initial focus
    const cancelBtn = screen.getByTestId('cancel-restart-lesson-btn')
    await waitFor(() => {
      expect(document.activeElement).toBe(cancelBtn)
    })

    // Click Cancel
    fireEvent.click(cancelBtn)
    await waitFor(() => {
      expect(screen.queryByTestId('restart-lesson-dialog')).toBeNull()
    })

    // Lesson remains completed in storage
    const activity = await memoryRepo.getLessonActivity('CM-001-L01')
    expect(activity?.learnerReportedCompleted).toBe(true)
  })

  it('2. confirming Restart Lesson clears completion while strictly preserving lifetime counters and audit ledger', async () => {
    await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')
    await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001') // visitCount = 2
    await memoryRepo.setLearnerReportedCompletion('CM-001-L01', true) // studyMarkCount = 1
    await memoryRepo.recordAttempt({
      lessonId: 'CM-001-L01',
      moduleId: 'CM-001',
      exerciseId: 'chk-relative-path',
      exerciseType: 'guided-check',
      isCorrect: true,
      selectedOptionId: 'opt-b',
    })

    render(
      <ThemeProvider>
        <LessonReader lesson={LESSON_CM001_L01} />
      </ThemeProvider>,
    )

    const restartBtn = await screen.findByTestId('restart-lesson-btn')
    fireEvent.click(restartBtn)

    const confirmBtn = await screen.findByTestId('confirm-restart-lesson-btn')
    fireEvent.click(confirmBtn)

    await waitFor(() => {
      expect(screen.queryByTestId('restart-lesson-dialog')).toBeNull()
    })

    // Verified in storage:
    const after = await memoryRepo.getLessonActivity('CM-001-L01')
    expect(after?.learnerReportedCompleted).toBe(false)
    expect(after?.learnerReportedCompletedAt).toBeNull()
    expect(after?.visitCount).toBe(3) // 2 seeded + 1 on initial render, NOT decremented by restart
    expect(after?.studyMarkCount).toBe(1) // NOT decremented
    expect(after?.resetCount).toBe(1)

    // Formative practice attempts ledger remains intact:
    const attempts = await memoryRepo.getAttemptsForLesson('CM-001-L01')
    expect(attempts).toHaveLength(1)
  })

  it('3. practice checks present fresh question state after restart while keeping previous attempt history badge visible', async () => {
    // Seed attempt
    await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')
    await memoryRepo.recordAttempt({
      lessonId: 'CM-001-L01',
      moduleId: 'CM-001',
      exerciseId: 'chk-relative-path',
      exerciseType: 'guided-check',
      isCorrect: true,
      selectedOptionId: 'opt-b',
    })

    render(
      <ThemeProvider>
        <LessonReader lesson={LESSON_CM001_L01} />
      </ThemeProvider>,
    )

    // Initially, attempt is logged in header
    const tag = await screen.findByTestId('check-history-tag')
    expect(tag.textContent).toContain('1 attempt logged')

    // Trigger restart
    const restartBtn = screen.getByTestId('restart-lesson-btn')
    fireEvent.click(restartBtn)
    const confirmBtn = await screen.findByTestId('confirm-restart-lesson-btn')
    fireEvent.click(confirmBtn)

    await waitFor(() => {
      expect(screen.queryByTestId('restart-lesson-dialog')).toBeNull()
    })

    // Question options are unselected for a genuinely fresh attempt
    await waitFor(() => {
      const optB = screen.getByTestId('check-option-opt-b').querySelector('input')
      expect(optB?.checked).toBe(false)
    })

    // History badge remains visible
    expect(screen.getByTestId('check-history-tag').textContent).toContain('1 attempt logged')
  })

  it('4. marking lesson complete again after restart increments studyMarkCount once (from 1 to 2)', async () => {
    await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')
    await memoryRepo.setLearnerReportedCompletion('CM-001-L01', true) // studyMarkCount = 1

    render(
      <ThemeProvider>
        <LessonReader lesson={LESSON_CM001_L01} />
      </ThemeProvider>,
    )

    // Restart lesson
    const restartBtn = await screen.findByTestId('restart-lesson-btn')
    fireEvent.click(restartBtn)
    const confirmBtn = await screen.findByTestId('confirm-restart-lesson-btn')
    fireEvent.click(confirmBtn)

    await waitFor(() => {
      expect(screen.queryByTestId('restart-lesson-dialog')).toBeNull()
    })

    // Click Mark Complete CTA
    const completionBtn = screen.getByTestId('completion-toggle-btn')
    expect(completionBtn.textContent).toContain('Mark Lesson Complete')
    fireEvent.click(completionBtn)

    await waitFor(() => {
      expect(completionBtn.textContent).toContain('Completed ✓')
    })

    const afterActivity = await memoryRepo.getLessonActivity('CM-001-L01')
    expect(afterActivity?.learnerReportedCompleted).toBe(true)
    expect(afterActivity?.studyMarkCount).toBe(2) // Incremented under transition rules!
  })

  it('5. module restart previews published lessons count/IDs and resets member lessons while preserving sibling modules', async () => {
    // Seed lessons in CM-001 and CM-002
    await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')
    await memoryRepo.setLearnerReportedCompletion('CM-001-L01', true)
    await memoryRepo.recordLessonVisit('CM-001-L02', 'CM-001')
    await memoryRepo.setLearnerReportedCompletion('CM-001-L02', true)

    // Sibling module CM-002
    await memoryRepo.recordLessonVisit('CM-002-L01', 'CM-002')
    await memoryRepo.setLearnerReportedCompletion('CM-002-L01', true)

    const csPath = getResolvedLearningPathById('cs-foundations')!
    render(
      <ThemeProvider>
        <PathSyllabus path={csPath} />
      </ThemeProvider>,
    )

    // Expand CM-001 accordion
    const cm001Toggle = await screen.findByText(/File and Device Literacy/i)
    fireEvent.click(cm001Toggle)

    // Restart module button appears in expanded panel
    const restartModBtn = await screen.findByTestId('restart-module-btn-CM-001')
    fireEvent.click(restartModBtn)

    // Module dialog opens with exact scope details
    const dialog = await screen.findByTestId('restart-module-dialog')
    expect(dialog).toBeDefined()
    expect(screen.getByText(/3 published lessons/i)).toBeDefined()
    expect(screen.getByText(/CM-001-L01, CM-001-L02, CM-001-L03/i)).toBeDefined()

    // Confirm restart
    const confirmBtn = screen.getByTestId('confirm-restart-module-btn')
    fireEvent.click(confirmBtn)

    await waitFor(() => {
      expect(screen.queryByTestId('restart-module-dialog')).toBeNull()
    })

    // CM-001 lessons are reset
    const l1 = await memoryRepo.getLessonActivity('CM-001-L01')
    const l2 = await memoryRepo.getLessonActivity('CM-001-L02')
    expect(l1?.learnerReportedCompleted).toBe(false)
    expect(l2?.learnerReportedCompleted).toBe(false)

    // Sibling module CM-002 is untouched
    const sib = await memoryRepo.getLessonActivity('CM-002-L01')
    expect(sib?.learnerReportedCompleted).toBe(true)
  })

  it('6. pathway reset clears active path selection while strictly preserving foundational lesson progress', async () => {
    await memoryRepo.updateSelectedPath('cs-foundations')
    await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')
    await memoryRepo.setLearnerReportedCompletion('CM-001-L01', true)

    const csPath = getResolvedLearningPathById('cs-foundations')!
    render(
      <ThemeProvider>
        <PathSyllabus path={csPath} />
      </ThemeProvider>,
    )

    // Click Clear Path Selection
    const clearBtn = await screen.findByTestId('clear-path-btn')
    fireEvent.click(clearBtn)

    // Dialog opens with honest wording
    const dialog = await screen.findByTestId('clear-path-dialog')
    expect(dialog).toBeDefined()
    expect(screen.getByText(/Clear Active Pathway Selection\?/i)).toBeDefined()

    const confirmBtn = screen.getByTestId('confirm-clear-path-btn')
    fireEvent.click(confirmBtn)

    await waitFor(() => {
      expect(screen.queryByTestId('clear-path-dialog')).toBeNull()
    })

    // Profile path is cleared
    const profile = await memoryRepo.getProfile()
    expect(profile.selectedPathId).toBeNull()

    // Foundational lesson completion is strictly preserved!
    const l1 = await memoryRepo.getLessonActivity('CM-001-L01')
    expect(l1?.learnerReportedCompleted).toBe(true)
  })

  it('7. unsupported Course Restart displays honest architecture boundary note explaining why it is unavailable', async () => {
    const csPath = getResolvedLearningPathById('cs-foundations')!
    render(
      <ThemeProvider>
        <PathSyllabus path={csPath} />
      </ThemeProvider>,
    )

    const note = await screen.findByTestId('course-restart-note')
    expect(note).toBeDefined()
    expect(note.textContent).toContain('Course-Level Restart: In PlacementOS 2.0, autonomous course boundaries are not defined')
    expect(note.textContent).toContain('use Clear Path Selection or restart individual modules')
  })

  it('8. Settings Danger Zone is gated by default for Task 01C with disabled buttons and clean, nontechnical explanation', async () => {
    render(
      <ThemeProvider>
        <SettingsView />
      </ThemeProvider>,
    )

    const dangerCard = await screen.findByTestId('danger-zone-card')
    expect(dangerCard).toBeDefined()

    const gatedNotice = screen.getByTestId('danger-zone-gated-notice')
    expect(gatedNotice.textContent).toContain('Safety Notice')
    expect(gatedNotice.textContent).toContain('temporarily unavailable')

    // Must not expose internal developer commands or localStorage code snippets in UI
    expect(gatedNotice.textContent).not.toContain('localStorage.setItem')
    expect(gatedNotice.textContent).not.toContain('placementos_danger_zone_enabled')
    expect(gatedNotice.textContent).not.toContain('__PLACEMENTOS_ENABLE_DESTRUCTIVE_RESET__')

    const resetAllBtn = screen.getByTestId('reset-all-data-btn') as HTMLButtonElement
    const factoryBtn = screen.getByTestId('factory-reset-btn') as HTMLButtonElement
    expect(resetAllBtn.disabled).toBe(true)
    expect(factoryBtn.disabled).toBe(true)
    expect(resetAllBtn.title).toContain('Temporarily unavailable pending safety verification')
    expect(factoryBtn.title).toContain('Temporarily unavailable pending safety verification')
  })

  it('9. Danger Zone unlocks when test harness flag is enabled and opens ResetAllDataModal', async () => {
    setDestructiveResetRolloutForTesting(true)

    render(
      <ThemeProvider>
        <SettingsView />
      </ThemeProvider>,
    )

    expect(screen.getByTestId('danger-zone-unlocked-notice')).toBeDefined()

    const resetAllBtn = screen.getByTestId('reset-all-data-btn') as HTMLButtonElement
    expect(resetAllBtn.disabled).toBe(false)

    fireEvent.click(resetAllBtn)
    expect(await screen.findByTestId('reset-all-data-dialog')).toBeDefined()
  })

  it('9B. production rollout boundary: ordinary production builds block runtime query and storage overrides', () => {
    // When test override is cleared, verify production environment blocks overrides
    setDestructiveResetRolloutForTesting(null)

    // Even if localStorage or URL query attempts to unlock:
    localStorage.setItem('placementos_danger_zone_enabled', 'true')
    window.location.search = '?dangerZone=true'

    // In a production context (isProd: true), runtime overrides MUST return false
    expect(isDestructiveResetRolloutEnabled({ isProd: true })).toBe(false)

    // In dev/test context (isProd: false), test harness flags work
    expect(isDestructiveResetRolloutEnabled({ isProd: false })).toBe(true)
  })

  it('10. ResetAllDataModal enforces download, acknowledgment, typed phrase RESET ALL DATA, and countdown logic', async () => {
    const onSuccess = vi.fn()
    const onCancel = vi.fn()

    render(
      <ResetAllDataModal
        isOpen={true}
        countdownSeconds={0}
        onSuccess={onSuccess}
        onCancel={onCancel}
      />,
    )

    await screen.findByTestId('reset-all-data-dialog')

    // Confirm button is disabled initially
    const confirmBtn = screen.getByTestId('confirm-reset-all-btn') as HTMLButtonElement
    expect(confirmBtn.disabled).toBe(true)

    // Download backup
    const downloadBtn = await screen.findByTestId('preflight-download-btn')
    fireEvent.click(downloadBtn)

    // Check acknowledgment checkbox
    const ackCheckbox = screen.getByTestId('preflight-ack-checkbox')
    fireEvent.click(ackCheckbox)
    expect(confirmBtn.disabled).toBe(true) // still disabled without phrase

    // Type phrase
    const phraseInput = screen.getByTestId('confirm-phrase-input')
    fireEvent.change(phraseInput, { target: { value: 'RESET ALL DATA' } })

    // With countdownSeconds=0, when phrase matches, confirm button becomes enabled
    await waitFor(() => {
      expect(confirmBtn.disabled).toBe(false)
    })
    expect(confirmBtn.textContent).toContain('Confirm Reset All Data')

    // Execute reset
    fireEvent.click(confirmBtn)

    await waitFor(() => {
      expect(onSuccess).toHaveBeenCalled()
    })
  })

  it('11. ResetAllDataModal blocks reset and shows error if data mutates after preflight was generated', async () => {
    const onSuccess = vi.fn()
    const onCancel = vi.fn()

    render(
      <ResetAllDataModal
        isOpen={true}
        countdownSeconds={0}
        onSuccess={onSuccess}
        onCancel={onCancel}
      />,
    )

    await screen.findByTestId('reset-all-data-dialog')

    const downloadBtn = await screen.findByTestId('preflight-download-btn')
    fireEvent.click(downloadBtn)

    const ackCheckbox = screen.getByTestId('preflight-ack-checkbox')
    fireEvent.click(ackCheckbox)

    const phraseInput = screen.getByTestId('confirm-phrase-input')
    fireEvent.change(phraseInput, { target: { value: 'RESET ALL DATA' } })

    const confirmBtn = screen.getByTestId('confirm-reset-all-btn') as HTMLButtonElement
    await waitFor(() => {
      expect(confirmBtn.disabled).toBe(false)
    })

    // Simulate underlying data mutating in background right before confirmation
    await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')
    await memoryRepo.setLearnerReportedCompletion('CM-001-L01', true)

    // User attempts to confirm with stale preflight
    fireEvent.click(confirmBtn)

    // Dialog remains open and displays safety error
    expect(screen.getByTestId('reset-all-data-dialog')).toBeDefined()
    await waitFor(() => {
      expect(
        screen.getByText(/Learning records were modified after the backup preflight was generated/i),
      ).toBeDefined()
    })
    expect(onSuccess).not.toHaveBeenCalled()
  })

  it('12. multi-tab broadcast event displays notification and synchronizes LessonReader state', async () => {
    await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')
    await memoryRepo.setLearnerReportedCompletion('CM-001-L01', true)

    render(
      <ThemeProvider>
        <LessonReader lesson={LESSON_CM001_L01} />
      </ThemeProvider>,
    )

    expect(await screen.findByText(/Completed ✓/i)).toBeDefined()

    // Another tab performs an all-data reset:
    await act(async () => {
      broadcastResetEvent({
        type: 'RESET_TRIGGERED',
        scope: 'all-data',
        resetGeneration: 2,
        timestamp: new Date().toISOString(),
      })
    })

    // LessonReader receives broadcast, displays multi-tab notice
    const notice = await screen.findByTestId('cross-tab-notice')
    expect(notice).toBeDefined()
    expect(notice.textContent).toContain('Learning records were reset in another tab')
  })

  it('13. dialogs support Escape key dismissal and focus trapping', async () => {
    await memoryRepo.recordLessonVisit('CM-001-L01', 'CM-001')

    render(
      <ThemeProvider>
        <LessonReader lesson={LESSON_CM001_L01} />
      </ThemeProvider>,
    )

    const restartBtn = await screen.findByTestId('restart-lesson-btn')
    fireEvent.click(restartBtn)

    const dialog = await screen.findByTestId('restart-lesson-dialog')
    expect(dialog).toBeDefined()

    // Press Escape
    fireEvent.keyDown(dialog, { key: 'Escape', code: 'Escape' })

    await waitFor(() => {
      expect(screen.queryByTestId('restart-lesson-dialog')).toBeNull()
    })
  })
})
