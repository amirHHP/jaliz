import { describe, expect, it } from "vitest"
import {
  buildPaymentCheckoutUrl,
  createCheckoutToken,
  isAllowedCheckoutCorsOrigin,
  sanitizeReturnOrigin,
  verifyCheckoutToken,
} from "@/lib/checkout-token"

describe("checkout-token security and serialization", () => {
  const TEST_SECRET = "test-secret-for-checkout-tokens-only"

  it("creates and verifies a valid subscription checkout token", () => {
    const { token, expiresAt } = createCheckoutToken(
      {
        kind: "subscription",
        userId: "user-42",
        returnOrigin: "https://www.jalizapp.ir",
      },
      TEST_SECRET,
    )

    expect(expiresAt).toBeGreaterThan(Date.now())
    const verified = verifyCheckoutToken(token, TEST_SECRET)
    expect(verified).toEqual({
      kind: "subscription",
      userId: "user-42",
      returnOrigin: "https://www.jalizapp.ir",
      exp: expiresAt,
    })
  })

  it("rejects tampered tokens or tokens signed with a different secret", () => {
    const { token } = createCheckoutToken(
      {
        kind: "subscription",
        userId: "user-42",
        returnOrigin: "https://www.jalizapp.ir",
      },
      TEST_SECRET,
    )

    expect(verifyCheckoutToken(token, "wrong-secret")).toBeNull()
    expect(verifyCheckoutToken(`${token.slice(0, -2)}ff`, TEST_SECRET)).toBeNull()
    expect(verifyCheckoutToken("malformed", TEST_SECRET)).toBeNull()
    expect(verifyCheckoutToken("", TEST_SECRET)).toBeNull()
  })

  it("rejects expired checkout tokens", () => {
    const { token } = createCheckoutToken(
      {
        kind: "subscription",
        userId: "user-42",
        returnOrigin: "https://www.jalizapp.ir",
        ttlMs: -1000,
      },
      TEST_SECRET,
    )

    expect(verifyCheckoutToken(token, TEST_SECRET)).toBeNull()
  })

  it("sanitizes returnOrigin against open redirects", () => {
    expect(sanitizeReturnOrigin("https://www.jalizapp.ir")).toBe("https://www.jalizapp.ir")
    expect(sanitizeReturnOrigin("https://jalizapp.ir")).toBe("https://jalizapp.ir")
    expect(sanitizeReturnOrigin("https://jaliz.noxte.ir")).toBe("https://jaliz.noxte.ir")
    expect(sanitizeReturnOrigin("http://localhost:3000")).toBe("http://localhost:3000")
    expect(sanitizeReturnOrigin("https://evil.example.com")).toBe("https://www.jalizapp.ir")
    expect(sanitizeReturnOrigin("javascript:alert(1)")).toBe("https://www.jalizapp.ir")
    expect(sanitizeReturnOrigin("http://www.jalizapp.ir")).toBe("https://www.jalizapp.ir")
  })

  it("validates CORS origins strictly", () => {
    expect(isAllowedCheckoutCorsOrigin("https://www.jalizapp.ir")).toBe("https://www.jalizapp.ir")
    expect(isAllowedCheckoutCorsOrigin("https://evil.example.com")).toBeNull()
  })

  it("builds gateway checkout URL properly", () => {
    expect(buildPaymentCheckoutUrl("https://jaliz.noxte.ir/", "abc.def")).toBe(
      "https://jaliz.noxte.ir/payments/checkout?token=abc.def",
    )
  })
})
