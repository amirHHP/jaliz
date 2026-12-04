import { beforeEach, describe, expect, it, vi } from "vitest"
import { NextRequest } from "next/server"

const mockGetSessionUserId = vi.fn()
const mockRequestZarinpalPayment = vi.fn()
const mockVerifyZarinpalPayment = vi.fn()

const mockPrisma = {
  user: {
    findUnique: vi.fn(),
  },
  payment: {
    findUnique: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    aggregate: vi.fn(),
  },
  ensureDatabaseSchema: vi.fn().mockResolvedValue(undefined),
}

vi.mock("@/app/actions/auth", () => ({
  getSessionUserId: () => mockGetSessionUserId(),
  SESSION_KEY: "jaliz_session",
}))

vi.mock("@/lib/prisma", () => ({
  default: mockPrisma,
  ensureDatabaseSchema: () => mockPrisma.ensureDatabaseSchema(),
}))

vi.mock("@/lib/zarinpal", () => ({
  getSiteUrl: () => "https://jalizapp.ir",
  getPaymentGatewayBaseUrl: () => "https://jaliz.noxte.ir",
  getPaymentCallbackUrl: () => "https://jaliz.noxte.ir/payments/callback",
  getPaymentGatewayForwardUrl: (auth: string) => `https://www.zarinpal.com/pg/StartPay/${auth}`,
  zarinpalStartPayUrl: (auth: string) => `https://www.zarinpal.com/pg/StartPay/${auth}`,
  zarinpalErrorMessageFa: (_code: number, fallback: string) => fallback,
  requestZarinpalPayment: (args: any) => mockRequestZarinpalPayment(args),
  verifyZarinpalPayment: (args: any) => mockVerifyZarinpalPayment(args),
}))

vi.mock("next/headers", () => ({
  headers: vi.fn(async () => ({
    get: (name: string) => {
      if (name.toLowerCase() === "origin") return "https://jalizapp.ir"
      return null
    },
  })),
}))

describe("Subscription Payment Actions & Gateway Callback", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe("createSubscriptionPaymentAction", () => {
    it("fails when user is not logged in", async () => {
      mockGetSessionUserId.mockResolvedValue(null)
      const { createSubscriptionPaymentAction } = await import("../payments")
      const result = await createSubscriptionPaymentAction()
      expect(result).toEqual({
        ok: false,
        error: "برای خرید اشتراک ابتدا وارد شوید.",
      })
    })

    it("initiates payment with canonical jaliz.noxte.ir callback and tracks origin jalizapp.ir", async () => {
      mockGetSessionUserId.mockResolvedValue("user-123")
      mockPrisma.user.findUnique.mockResolvedValue({
        id: "user-123",
        email: "test@jalizapp.ir",
        phone: "09121234567",
        isActive: true,
      })
      mockRequestZarinpalPayment.mockResolvedValue({
        ok: true,
        authority: "A0001",
        fee: 0,
      })
      mockPrisma.payment.create.mockResolvedValue({ id: "pay-1" })

      const { createSubscriptionPaymentAction } = await import("../payments")
      const result = await createSubscriptionPaymentAction()

      expect(result).toEqual({
        ok: true,
        paymentUrl: "https://www.zarinpal.com/pg/StartPay/A0001",
      })

      expect(mockRequestZarinpalPayment).toHaveBeenCalledWith(
        expect.objectContaining({
          callbackUrl: "https://jaliz.noxte.ir/payments/callback",
          amountRial: 990000,
        }),
      )

      expect(mockPrisma.payment.create).toHaveBeenCalledWith({
        data: expect.objectContaining({
          userId: "user-123",
          authority: "A0001",
          status: "pending",
          buyerNotes: expect.stringContaining("jalizapp.ir"),
        }),
      })
    })

    it("auto-heals database schema and retries when Payment table is missing", async () => {
      mockGetSessionUserId.mockResolvedValue("user-123")
      mockPrisma.user.findUnique.mockResolvedValue({
        id: "user-123",
        email: "test@jalizapp.ir",
        isActive: true,
      })
      mockRequestZarinpalPayment.mockResolvedValue({
        ok: true,
        authority: "A0002",
        fee: 0,
      })

      // First create attempt fails (e.g. no such table: Payment)
      mockPrisma.payment.create
        .mockRejectedValueOnce(new Error("no such table: Payment"))
        .mockResolvedValueOnce({ id: "pay-2" })

      const { createSubscriptionPaymentAction } = await import("../payments")
      const result = await createSubscriptionPaymentAction()

      expect(result).toEqual({
        ok: true,
        paymentUrl: "https://www.zarinpal.com/pg/StartPay/A0002",
      })

      expect(mockPrisma.ensureDatabaseSchema).toHaveBeenCalled()
      expect(mockPrisma.payment.create).toHaveBeenCalledTimes(2)
    })
  })

  describe("payments/callback route GET", () => {
    it("redirects back to jalizapp.ir when user came from jalizapp.ir", async () => {
      mockPrisma.payment.findUnique.mockResolvedValue({
        id: "pay-123",
        userId: "user-123",
        type: "subscription",
        amount: 990000,
        status: "pending",
        buyerNotes: JSON.stringify({ returnOrigin: "https://jalizapp.ir" }),
      })
      mockVerifyZarinpalPayment.mockResolvedValue({
        ok: true,
        code: 100,
        refId: 987654,
      })
      mockPrisma.payment.aggregate.mockResolvedValue({ _max: { expiresAt: null } })
      mockPrisma.payment.update.mockResolvedValue({})

      const { GET } = await import("../../payments/callback/route")
      const req = new NextRequest("https://jaliz.noxte.ir/payments/callback?Authority=A0001&Status=OK")
      const res = await GET(req)

      expect(res.status).toBe(307)
      const location = res.headers.get("location")
      expect(location).toBe("https://jalizapp.ir/schedule?subscribed=1")

      // Checks that session cookie is attached
      const setCookie = res.headers.get("set-cookie")
      expect(setCookie).toContain("jaliz_session=")
    })

    it("redirects to jalizapp.ir cancelled page when status is NOK", async () => {
      mockPrisma.payment.findUnique.mockResolvedValue({
        id: "pay-123",
        userId: "user-123",
        type: "subscription",
        amount: 990000,
        status: "pending",
        buyerNotes: JSON.stringify({ returnOrigin: "https://jalizapp.ir" }),
      })
      mockPrisma.payment.update.mockResolvedValue({})

      const { GET } = await import("../../payments/callback/route")
      const req = new NextRequest("https://jaliz.noxte.ir/payments/callback?Authority=A0001&Status=NOK")
      const res = await GET(req)

      expect(res.status).toBe(307)
      const location = res.headers.get("location")
      expect(location).toBe("https://jalizapp.ir/schedule?payment=cancelled")
    })
  })

  describe("payments/pay/[authority] bridge route GET", () => {
    it("renders origin bridge page with meta referrer origin and form targeting ZarinPal", async () => {
      const { GET } = await import("../../payments/pay/[authority]/route")
      const req = new NextRequest("https://jaliz.noxte.ir/payments/pay/A000999")
      const res = await GET(req, { params: Promise.resolve({ authority: "A000999" }) })

      expect(res.status).toBe(200)
      const text = await res.text()
      expect(text).toContain('content="origin"')
      expect(text).toContain("https://www.zarinpal.com/pg/StartPay/A000999")
      expect(res.headers.get("referrer-policy")).toBe("origin")
    })

    it("redirects to canonical jaliz.noxte.ir if accessed on jalizapp.ir", async () => {
      const { GET } = await import("../../payments/pay/[authority]/route")
      const req = new NextRequest("https://jalizapp.ir/payments/pay/A000999")
      const res = await GET(req, { params: Promise.resolve({ authority: "A000999" }) })

      expect(res.status).toBe(307)
      expect(res.headers.get("location")).toBe("https://jaliz.noxte.ir/payments/pay/A000999")
    })
  })

  describe("prepareSubscriptionCheckoutAction & payments/checkout streaming route", () => {
    it("prepares signed checkout URL without hitting DB or ZarinPal", async () => {
      mockGetSessionUserId.mockResolvedValue("user-fast")
      const { prepareSubscriptionCheckoutAction } = await import("../payments")
      const prep = await prepareSubscriptionCheckoutAction()

      expect(prep.ok).toBe(true)
      if (prep.ok) {
        expect(prep.checkoutUrl).toMatch(/^https:\/\/jaliz\.noxte\.ir\/payments\/checkout\?token=/)
        expect(prep.probeUrl).toBe(`${prep.checkoutUrl}&probe=1`)
        expect(prep.gatewayOrigin).toBe("https://jaliz.noxte.ir")
      }
      expect(mockPrisma.user.findUnique).not.toHaveBeenCalled()
      expect(mockRequestZarinpalPayment).not.toHaveBeenCalled()
      expect(mockPrisma.payment.create).not.toHaveBeenCalled()
    })

    it("responds to CORS probe with 200 for valid token and 401 for invalid token", async () => {
      mockGetSessionUserId.mockResolvedValue("user-fast")
      const { prepareSubscriptionCheckoutAction } = await import("../payments")
      const prep = await prepareSubscriptionCheckoutAction()
      expect(prep.ok).toBe(true)
      if (!prep.ok) return

      const { GET } = await import("../../payments/checkout/route")

      const validProbeReq = new NextRequest(prep.probeUrl, {
        headers: { origin: "https://www.jalizapp.ir" },
      })
      const validProbeRes = await GET(validProbeReq)
      expect(validProbeRes.status).toBe(200)
      expect(validProbeRes.headers.get("access-control-allow-origin")).toBe("https://www.jalizapp.ir")
      expect(await validProbeRes.json()).toEqual({ ok: true })

      const invalidProbeReq = new NextRequest(
        "https://jaliz.noxte.ir/payments/checkout?token=tampered&probe=1",
        { headers: { origin: "https://www.jalizapp.ir" } },
      )
      const invalidProbeRes = await GET(invalidProbeReq)
      expect(invalidProbeRes.status).toBe(401)
      expect(invalidProbeRes.headers.get("access-control-allow-origin")).toBe("https://www.jalizapp.ir")
      expect(await invalidProbeRes.json()).toEqual({ ok: false })
    })

    it("streams gateway shell and ZarinPal auto-submit form on valid checkout navigation", async () => {
      mockGetSessionUserId.mockResolvedValue("user-fast")
      mockPrisma.user.findUnique.mockResolvedValue({
        isActive: true,
        email: "fast@jalizapp.ir",
        phone: "09120000000",
      })
      mockRequestZarinpalPayment.mockResolvedValue({
        ok: true,
        authority: "A_STREAM_123",
        fee: 0,
      })
      mockPrisma.payment.create.mockResolvedValue({ id: "pay-stream-1" })

      const { prepareSubscriptionCheckoutAction } = await import("../payments")
      const prep = await prepareSubscriptionCheckoutAction()
      expect(prep.ok).toBe(true)
      if (!prep.ok) return

      const { GET } = await import("../../payments/checkout/route")
      const req = new NextRequest(prep.checkoutUrl)
      const res = await GET(req)

      expect(res.status).toBe(200)
      expect(res.headers.get("referrer-policy")).toBe("origin")
      expect(res.headers.get("x-accel-buffering")).toBe("no")

      const html = await res.text()
      expect(html).toContain('content="origin"')
      expect(html).toContain('rel="preconnect" href="https://www.zarinpal.com"')
      expect(html).toContain("https://www.zarinpal.com/pg/StartPay/A_STREAM_123")
      expect(mockPrisma.user.findUnique).toHaveBeenCalledWith({
        where: { id: "user-fast" },
        select: { isActive: true, email: true, phone: true },
      })
      expect(mockPrisma.payment.create).toHaveBeenCalledWith({
        data: expect.objectContaining({
          userId: "user-fast",
          authority: "A_STREAM_123",
          status: "pending",
        }),
      })
    })

    it("redirects to fallback schedule URL when checkout token is invalid", async () => {
      const { GET } = await import("../../payments/checkout/route")
      const req = new NextRequest("https://jaliz.noxte.ir/payments/checkout?token=bad.sig")
      const res = await GET(req)

      expect(res.status).toBe(307)
      expect(res.headers.get("location")).toBe("https://jalizapp.ir/schedule?checkout_fallback=1")
    })
  })
})
