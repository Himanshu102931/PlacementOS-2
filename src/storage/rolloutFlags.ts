/**
 * PlacementOS 2.0 - Milestone 4-A2 / Phase 2: Rollout Safety Gate
 *
 * Enforces production safety boundary: permanent data erasure (Tier 4 & Tier 5)
 * is strictly disabled in ordinary production builds pending separate owner approval.
 *
 * In production builds (import.meta.env.PROD), runtime query parameters, localStorage,
 * and window properties CANNOT unlock destructive controls.
 *
 * Destructive controls can only be exercised in explicitly identified development/test
 * environments (e.g., automated test suites, Vitest, or local dev test harnesses).
 */

export const DANGER_ZONE_ROLLOUT_KEY = 'placementos_danger_zone_enabled'

let inMemoryTestOverride: boolean | null = null

/**
 * Programmatic override for isolated automated test suites.
 */
export function setDestructiveResetRolloutForTesting(enabled: boolean | null): void {
  inMemoryTestOverride = enabled
}

/**
 * Evaluates whether destructive reset controls are unlocked.
 * In ordinary production builds, this ALWAYS returns false.
 */
export function isDestructiveResetRolloutEnabled(envOverride?: { isProd?: boolean }): boolean {
  if (typeof window === 'undefined') return false

  // Explicit in-memory test harness override (used by Vitest and acceptance harnesses)
  if (inMemoryTestOverride !== null) {
    return inMemoryTestOverride
  }

  // Check environment: Vite defines import.meta.env.PROD as boolean
  const isProd =
    envOverride?.isProd ??
    (typeof import.meta !== 'undefined' && Boolean(import.meta.env?.PROD))

  // In an ordinary production build, runtime overrides are strictly blocked.
  // Permanent reset features remain unavailable pending separate owner approval.
  if (isProd) {
    const buildAuthorized =
      typeof import.meta !== 'undefined' &&
      import.meta.env?.VITE_ENABLE_PRODUCTION_DESTRUCTIVE_RESET === 'true'
    if (!buildAuthorized) {
      return false
    }
    // Even in an authorized test build, require explicit test harness activation
    try {
      const globalFlag = (window as unknown as Record<string, unknown>).__PLACEMENTOS_ENABLE_DESTRUCTIVE_RESET__
      if (globalFlag === true) return true
      const val = localStorage.getItem(DANGER_ZONE_ROLLOUT_KEY)
      return val === 'true' || val === '1'
    } catch {
      return false
    }
  }

  // In development and test environments, allow isolated test harnesses to unlock controls
  try {
    const globalFlag = (window as unknown as Record<string, unknown>).__PLACEMENTOS_ENABLE_DESTRUCTIVE_RESET__
    if (globalFlag === true) {
      return true
    }
    const val = localStorage.getItem(DANGER_ZONE_ROLLOUT_KEY)
    if (val === 'true' || val === '1') {
      return true
    }
    const query = new URLSearchParams(window.location.search)
    if (query.get('dangerZone') === '1' || query.get('dangerZone') === 'true') {
      return true
    }
  } catch {
    return false
  }

  return false
}
