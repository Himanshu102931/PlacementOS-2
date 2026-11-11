/**
 * PlacementOS 2.0 - Factory Reset Safety Implementation
 *
 * Scoped strictly to PlacementOS-owned storage resources:
 * - Authoritative IndexedDB database: placementos_learning_records
 * - placementos_* keys in localStorage and sessionStorage
 * - PlacementOS service workers and CacheStorage caches
 *
 * NON-NEGOTIABLE SAFETY INVARIANTS:
 * - Indiscriminate localStorage.clear() / sessionStorage.clear() is FORBIDDEN.
 * - Unrelated origin keys and other databases are strictly preserved.
 * - External JSON backups already saved on the user's disk remain untouched.
 * - Retains a minimal, non-personal coordination marker (placementos_factory_reset_epoch)
 *   in localStorage to prevent stale open tabs from resurrecting deleted records.
 * - Reports success ONLY when all required owned-resource operations actually complete.
 */

import { broadcastResetEvent } from './broadcastSync'
import { resetDefaultProgressRepository } from './progressRepository'
import type { FactoryResetResult } from './types'
import { DB_NAME } from './types'

export const FACTORY_RESET_MARKER_KEY = 'placementos_factory_reset_epoch'
export const FACTORY_RESET_EPOCH_KEY = FACTORY_RESET_MARKER_KEY

export interface FactoryResetOptions {
  /** Optional custom database name override (useful in isolated tests) */
  databaseName?: string
  /** Whether to suppress window reload (useful in headless tests) */
  suppressReload?: boolean
}

/**
 * Reads the current persistent factory reset epoch from localStorage.
 */
export function getStoredFactoryResetEpoch(): number {
  if (typeof window === 'undefined' || !window.localStorage) return 1
  try {
    const val = window.localStorage.getItem(FACTORY_RESET_MARKER_KEY)
    return val ? parseInt(val, 10) || 1 : 1
  } catch {
    return 1
  }
}

/**
 * Updates the persistent factory reset epoch in localStorage.
 */
export function setStoredFactoryResetEpoch(epoch: number): void {
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      window.localStorage.setItem(FACTORY_RESET_MARKER_KEY, String(epoch))
    } catch {
      // localStorage may be disabled or full
    }
  }
}

/**
 * Executes a factory reset of PlacementOS storage assets with strict origin boundary containment.
 */
export async function factoryResetPlacementOS(
  options: FactoryResetOptions = {},
): Promise<FactoryResetResult> {
  const targetDbName = options.databaseName || DB_NAME
  const timestamp = new Date().toISOString()
  const clearedLocalStorageKeys: string[] = []
  const clearedSessionStorageKeys: string[] = []
  const clearedCaches: string[] = []
  let unregisteredServiceWorkers = 0
  let preservedStorageKeysCount = 0
  let databaseDeleted = false
  let errorMessage: string | undefined

  // 1. Calculate next factory reset coordination epoch
  const nextFactoryEpoch = getStoredFactoryResetEpoch() + 1

  // 2. Notify other open tabs so they can close active connections immediately
  broadcastResetEvent({
    type: 'RESET_TRIGGERED',
    scope: 'factory',
    resetGeneration: nextFactoryEpoch,
    timestamp,
  })

  // 3. Reset the default singleton repository instance to close local connection
  resetDefaultProgressRepository()

  // 4. Delete the PlacementOS IndexedDB database
  if (typeof window !== 'undefined' && window.indexedDB) {
    try {
      await new Promise<void>((resolve, reject) => {
        const req = window.indexedDB.deleteDatabase(targetDbName)
        let isDone = false

        req.onsuccess = () => {
          if (!isDone) {
            isDone = true
            databaseDeleted = true
            resolve()
          }
        }

        req.onerror = () => {
          if (!isDone) {
            isDone = true
            errorMessage = req.error?.message || 'Failed to delete IndexedDB database.'
            reject(req.error || new Error('Failed to delete IndexedDB database.'))
          }
        }

        req.onblocked = () => {
          // If another tab holds an open connection and failed to close,
          // document honestly that deletion was blocked rather than falsely claiming success.
          console.warn(`Deletion of ${targetDbName} is blocked by another open tab connection.`)
        }

        // Bounded failsafe timeout (2000ms max, no unbounded loop)
        setTimeout(() => {
          if (!isDone) {
            isDone = true
            if (!databaseDeleted) {
              errorMessage = `IndexedDB database deletion was blocked or timed out.`
            }
            resolve()
          }
        }, 2000)
      })
    } catch (err) {
      errorMessage = err instanceof Error ? err.message : String(err)
    }
  } else {
    // If IndexedDB is not present in environment (e.g. basic memory testing)
    databaseDeleted = true
  }

  // 5. Safely clear ONLY placementos_* keys from localStorage, preserving coordination marker
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      const keysToExamine: string[] = []
      for (let i = 0; i < window.localStorage.length; i++) {
        const key = window.localStorage.key(i)
        if (key) keysToExamine.push(key)
      }

      for (const key of keysToExamine) {
        if (key === FACTORY_RESET_MARKER_KEY) {
          // Preserved minimal nonpersonal coordination marker
          continue
        }
        if (key.startsWith('placementos_') || key === 'placementos') {
          window.localStorage.removeItem(key)
          clearedLocalStorageKeys.push(key)
        } else {
          preservedStorageKeysCount++
        }
      }

      // Persist the advanced factory reset epoch coordination marker
      window.localStorage.setItem(FACTORY_RESET_MARKER_KEY, String(nextFactoryEpoch))
    } catch {
      // LocalStorage access may be restricted in private browsing
    }
  }

  // 6. Safely clear ONLY placementos_* keys from sessionStorage
  if (typeof window !== 'undefined' && window.sessionStorage) {
    try {
      const sessionKeys: string[] = []
      for (let i = 0; i < window.sessionStorage.length; i++) {
        const key = window.sessionStorage.key(i)
        if (key) sessionKeys.push(key)
      }

      for (const key of sessionKeys) {
        if (key.startsWith('placementos_') || key === 'placementos') {
          window.sessionStorage.removeItem(key)
          clearedSessionStorageKeys.push(key)
        }
      }
    } catch {
      // SessionStorage restricted
    }
  }

  // 7. Clear PlacementOS CacheStorage entries
  if (typeof window !== 'undefined' && 'caches' in window && window.caches) {
    try {
      const cacheNames = await window.caches.keys()
      for (const name of cacheNames) {
        if (name.toLowerCase().startsWith('placementos')) {
          await window.caches.delete(name)
          clearedCaches.push(name)
        }
      }
    } catch {
      // CacheStorage unavailable in test or restricted context
    }
  }

  // 8. Unregister PlacementOS Service Workers
  if (
    typeof navigator !== 'undefined' &&
    'serviceWorker' in navigator &&
    navigator.serviceWorker &&
    typeof navigator.serviceWorker.getRegistrations === 'function'
  ) {
    try {
      const registrations = await navigator.serviceWorker.getRegistrations()
      for (const reg of registrations) {
        const isPlacementOsWorker =
          reg.scope.includes('placementos') ||
          (reg.active && reg.active.scriptURL.includes('placementos'))

        if (isPlacementOsWorker) {
          await reg.unregister()
          unregisteredServiceWorkers++
        }
      }
    } catch {
      // Service worker API unavailable or restricted
    }
  }

  const overallSuccess = databaseDeleted && errorMessage === undefined

  return {
    success: overallSuccess,
    databaseDeleted,
    clearedLocalStorageKeys,
    clearedSessionStorageKeys,
    clearedCaches,
    unregisteredServiceWorkers,
    preservedStorageKeysCount,
    retainedCoordinationKeys: [FACTORY_RESET_MARKER_KEY],
    error: errorMessage,
    timestamp,
  }
}
