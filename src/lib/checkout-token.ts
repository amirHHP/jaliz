import crypto from "crypto"
import { getSessionSecret } from "@/lib/auth/session-cookie"
import { getCanonicalSiteUrl } from "@/lib/siteUrl"

const CHECKOUT_TOKEN_TTL_MS = 15 * 60 * 1000 // 15 minutes

export interface SubscriptionCheckoutTokenPayload {
  kind: "subscription"
  userId: string
  returnOrigin: string
  exp: number
}

const ALLOWED_LOCAL_HOSTS = new Set(["localhost", "127.0.0.1"])
const ALLOWED_PROD_HOSTS = new Set([
  "jalizapp.ir",
  "www.jalizapp.ir",
  "jaliz.noxte.ir",
  "jaliz.ir",
  "www.jaliz.ir",
])

/**
 * Validates and normalizes returnOrigin to prevent open redirects.
 * Only permits known Jaliz origins, Vercel preview deployments, configured site URL, or localhost.
 */
export function sanitizeReturnOrigin(rawOrigin: string | null | undefined): string {
  const fallback = getCanonicalSiteUrl()
  if (!rawOrigin || typeof rawOrigin !== "string") return fallback

  try {
    const parsed = new URL(rawOrigin.trim())
    const hostname = parsed.hostname.toLowerCase()

    if (ALLOWED_LOCAL_HOSTS.has(hostname) && (parsed.protocol === "http:" || parsed.protocol === "https:")) {
      return parsed.origin
    }

    if (parsed.protocol !== "https:") {
      return fallback
    }

    let canonicalHost = ""
    try {
      canonicalHost = new URL(fallback).hostname.toLowerCase()
    } catch {
      canonicalHost = ""
    }

    if (
      ALLOWED_PROD_HOSTS.has(hostname) ||
      (canonicalHost && hostname === canonicalHost) ||
      hostname.endsWith(".vercel.app")
    ) {
      return parsed.origin
    }
  } catch {
    // invalid URL
  }

  return fallback
}

export function isAllowedCheckoutCorsOrigin(rawOrigin: string | null | undefined): string | null {
  if (!rawOrigin || typeof rawOrigin !== "string") return null
  try {
    const parsed = new URL(rawOrigin.trim())
    const sanitized = sanitizeReturnOrigin(parsed.origin)
    return sanitized === parsed.origin ? parsed.origin : null
  } catch {
    return null
  }
}

export function createCheckoutToken(
  input: {
    kind: "subscription"
    userId: string
    returnOrigin: string
    ttlMs?: number
  },
  secret?: string,
): { token: string; expiresAt: number } {
  if (!input.userId || typeof input.userId !== "string") {
    throw new Error("Invalid userId for checkout token")
  }

  const expiresAt = Date.now() + (input.ttlMs ?? CHECKOUT_TOKEN_TTL_MS)
  const payload: SubscriptionCheckoutTokenPayload = {
    kind: input.kind,
    userId: input.userId,
    returnOrigin: sanitizeReturnOrigin(input.returnOrigin),
    exp: expiresAt,
  }

  const encoded = Buffer.from(JSON.stringify(payload), "utf-8").toString("base64url")
  const key = secret || getSessionSecret()
  const sig = crypto.createHmac("sha256", key).update(encoded).digest("hex")

  return { token: `${encoded}.${sig}`, expiresAt }
}

export function verifyCheckoutToken(
  token: string | null | undefined,
  secret?: string,
): SubscriptionCheckoutTokenPayload | null {
  if (!token || typeof token !== "string") return null
  const dotIdx = token.lastIndexOf(".")
  if (dotIdx <= 0) return null

  const encoded = token.slice(0, dotIdx)
  const sig = token.slice(dotIdx + 1)

  if (!encoded || !sig || sig.length !== 64 || !/^[0-9a-fA-F]{64}$/.test(sig)) {
    return null
  }

  const key = secret || getSessionSecret()
  const expectedSig = crypto.createHmac("sha256", key).update(encoded).digest("hex")

  try {
    const sigBuf = Buffer.from(sig, "hex")
    const expBuf = Buffer.from(expectedSig, "hex")
    if (sigBuf.length !== expBuf.length || sigBuf.length !== 32) {
      return null
    }
    if (!crypto.timingSafeEqual(sigBuf, expBuf)) {
      return null
    }

    const decoded = JSON.parse(Buffer.from(encoded, "base64url").toString("utf-8"))
    if (
      !decoded ||
      decoded.kind !== "subscription" ||
      typeof decoded.userId !== "string" ||
      !decoded.userId ||
      typeof decoded.exp !== "number" ||
      Date.now() >= decoded.exp
    ) {
      return null
    }

    return {
      kind: "subscription",
      userId: decoded.userId,
      returnOrigin: sanitizeReturnOrigin(decoded.returnOrigin),
      exp: decoded.exp,
    }
  } catch {
    return null
  }
}

export function buildPaymentCheckoutUrl(gatewayBaseUrl: string, token: string): string {
  const base = gatewayBaseUrl.replace(/\/$/, "")
  return `${base}/payments/checkout?token=${encodeURIComponent(token)}`
}
