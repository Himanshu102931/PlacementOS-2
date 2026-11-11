/**
 * PlacementOS 2.0 - Cross-Tab Broadcast Synchronization
 *
 * Coordinates state across multiple browser tabs on the same origin
 * without network round-trips. Broadcasts reset notifications and
 * triggers in-memory state refreshes to prevent stale overwrites.
 */

import type { ResetBroadcastMessage } from './types'

export const SYNC_CHANNEL_NAME = 'placementos_sync_channel'

let activeChannel: BroadcastChannel | null = null
const inProcessListeners = new Set<(message: ResetBroadcastMessage) => void>()

export function getSyncBroadcastChannel(): BroadcastChannel | null {
  if (typeof window === 'undefined' || typeof window.BroadcastChannel === 'undefined') {
    return null
  }
  if (!activeChannel) {
    try {
      activeChannel = new window.BroadcastChannel(SYNC_CHANNEL_NAME)
    } catch {
      return null
    }
  }
  return activeChannel
}

export function broadcastResetEvent(message: ResetBroadcastMessage): void {
  // 1. Notify in-process subscribers immediately
  inProcessListeners.forEach((cb) => {
    try {
      cb(message)
    } catch {
      // Ignore subscriber errors
    }
  })

  // 2. Broadcast across separate browser tabs via BroadcastChannel
  const channel = getSyncBroadcastChannel()
  if (!channel) return
  try {
    channel.postMessage(message)
  } catch {
    // Non-fatal: if channel posting fails, persistent storage generation will still guard stale writes
  }
}

export function subscribeToResetEvents(
  callback: (message: ResetBroadcastMessage) => void,
): () => void {
  inProcessListeners.add(callback)

  const channel = getSyncBroadcastChannel()
  let handler: ((event: MessageEvent<ResetBroadcastMessage>) => void) | null = null

  if (channel) {
    handler = (event: MessageEvent<ResetBroadcastMessage>) => {
      if (event && event.data && event.data.type === 'RESET_TRIGGERED') {
        callback(event.data)
      }
    }
    channel.addEventListener('message', handler)
  }

  return () => {
    inProcessListeners.delete(callback)
    if (channel && handler) {
      channel.removeEventListener('message', handler)
    }
  }
}

/**
 * Resets channel instance (primarily for isolated test environments).
 */
export function resetSyncBroadcastChannelForTesting(): void {
  inProcessListeners.clear()
  if (activeChannel) {
    try {
      activeChannel.close()
    } catch {
      // ignore
    }
    activeChannel = null
  }
}
