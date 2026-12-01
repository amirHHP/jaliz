/**
 * Canonical public site URL used across SEO, Sitemaps, Robots, and Structured Data.
 * Always resolves to the official public production domain (https://www.jalizapp.ir).
 * Strictly guards against accidental leaks of payment gateway proxy domains (e.g. jaliz.noxte.ir),
 * bare apex/non-HTTPS variants that 308-redirect to www, or legacy development/internal domains.
 */
const CANONICAL_PRODUCTION_URL = "https://www.jalizapp.ir"

export function getCanonicalSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim()
  if (
    !fromEnv ||
    fromEnv.includes("noxte.ir") ||
    fromEnv.includes("jaliz.ir") ||
    fromEnv.includes("localhost") ||
    fromEnv.includes("127.0.0.1")
  ) {
    if (
      process.env.NODE_ENV === "development" &&
      fromEnv &&
      (fromEnv.includes("localhost") || fromEnv.includes("127.0.0.1"))
    ) {
      return fromEnv.replace(/\/$/, "")
    }
    return CANONICAL_PRODUCTION_URL
  }
  const normalized = fromEnv.replace(/\/$/, "")
  if (
    /^https?:\/\/jalizapp\.ir$/i.test(normalized) ||
    /^http:\/\/www\.jalizapp\.ir$/i.test(normalized)
  ) {
    return CANONICAL_PRODUCTION_URL
  }
  return normalized
}

export const CANONICAL_SITE_URL = getCanonicalSiteUrl()
