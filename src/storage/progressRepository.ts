/**
 * PlacementOS 2.0 - Learner Progress Repository Factory & Safe Provider
 *
 * Checks for native browser IndexedDB capability and provides the durable
 * IndexedDbProgressAdapter. If storage is unavailable, disabled, or throws
 * security exceptions, safely falls back to the in-memory adapter.
 */

import { IndexedDbProgressAdapter } from './indexedDbAdapter'
import { MemoryProgressAdapter } from './memoryAdapter'
import type { LearnerProgressRepository, StorageDriverName } from './types'

let defaultRepositoryInstance: LearnerProgressRepository | null = null

export function isIndexedDbAvailable(): boolean {
  try {
    if (typeof window === 'undefined' || typeof window.indexedDB === 'undefined') {
      return false
    }
    // Verify indexedDB is not blocked (e.g. some sandboxes or private browser configurations)
    if (!window.indexedDB.open) {
      return false
    }
    return true
  } catch {
    return false
  }
}

export function createProgressRepository(
  preferredDriver?: StorageDriverName,
): LearnerProgressRepository {
  if (preferredDriver === 'memory') {
    return new MemoryProgressAdapter()
  }

  if (preferredDriver === 'indexeddb') {
    if (isIndexedDbAvailable()) {
      return new IndexedDbProgressAdapter()
    }
    // IndexedDB requested but not available; fallback to memory to prevent crash
    return new MemoryProgressAdapter()
  }

  // Automatic selection
  if (isIndexedDbAvailable()) {
    try {
      return new IndexedDbProgressAdapter()
    } catch {
      return new MemoryProgressAdapter()
    }
  }

  return new MemoryProgressAdapter()
}

/**
 * Returns the application-level singleton repository instance.
 */
export function getProgressRepository(): LearnerProgressRepository {
  if (!defaultRepositoryInstance) {
    defaultRepositoryInstance = createProgressRepository()
  }
  return defaultRepositoryInstance
}

/**
 * Resets the default singleton repository instance (primarily used in tests).
 */
export function resetDefaultProgressRepository(): void {
  defaultRepositoryInstance = null
}

/**
 * Sets an explicit repository instance for testing.
 */
export function setDefaultProgressRepositoryForTesting(
  repo: LearnerProgressRepository | null,
): void {
  defaultRepositoryInstance = repo
}
