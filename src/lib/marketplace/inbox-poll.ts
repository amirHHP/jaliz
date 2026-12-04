/** Chat inbox poll cadence for MarketplaceInboxProvider (ms). */
export const INBOX_POLL_MS = 30_000

/** Minimum delay between visibility-change inbox polls (ms). */
export const INBOX_VISIBILITY_THROTTLE_MS = 15_000

/**
 * Whether a background inbox poll should run.
 * Skip when the tab is hidden or outside marketplace routes to avoid wasted origin hits.
 */
export function shouldPollInbox(opts: {
  authenticated: boolean
  documentHidden: boolean
  pathname?: string | null
}): boolean {
  if (!opts.authenticated || opts.documentHidden) return false
  if (typeof opts.pathname === "string") {
    return opts.pathname.startsWith("/marketplace")
  }
  return true
}
