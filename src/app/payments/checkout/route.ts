import { NextRequest, NextResponse } from "next/server"
import {
  isAllowedCheckoutCorsOrigin,
  verifyCheckoutToken,
} from "@/lib/checkout-token"
import {
  renderPaymentBridgeErrorClosingHtml,
  renderPaymentBridgeFormClosingHtml,
  renderPaymentBridgeShellHtml,
} from "@/lib/payment-bridge-html"
import { initiateSubscriptionPayment } from "@/lib/subscription-checkout"
import { getPaymentGatewayBaseUrl, getSiteUrl } from "@/lib/zarinpal"

function buildCorsHeaders(req: NextRequest): Record<string, string> {
  const allowedOrigin = isAllowedCheckoutCorsOrigin(req.headers.get("origin"))
  if (!allowedOrigin) return {}
  return {
    "Access-Control-Allow-Origin": allowedOrigin,
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    Vary: "Origin",
  }
}

export async function OPTIONS(req: NextRequest) {
  return new NextResponse(null, {
    status: 204,
    headers: {
      ...buildCorsHeaders(req),
      "Cache-Control": "no-store",
    },
  })
}

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token") || ""
  const isProbe = req.nextUrl.searchParams.get("probe") === "1"
  const corsHeaders = buildCorsHeaders(req)

  const gatewayBase = getPaymentGatewayBaseUrl()
  let targetHost = ""
  try {
    targetHost = new URL(gatewayBase).hostname
  } catch {
    targetHost = "jaliz.noxte.ir"
  }

  const currentHost = req.nextUrl.hostname
  if (
    !isProbe &&
    currentHost !== targetHost &&
    currentHost !== "localhost" &&
    currentHost !== "127.0.0.1" &&
    !currentHost.includes("localhost")
  ) {
    return NextResponse.redirect(
      `${gatewayBase}/payments/checkout?token=${encodeURIComponent(token)}`,
    )
  }

  const verified = verifyCheckoutToken(token)
  if (!verified) {
    if (isProbe) {
      return NextResponse.json(
        { ok: false },
        {
          status: 401,
          headers: {
            ...corsHeaders,
            "Cache-Control": "no-store",
          },
        },
      )
    }

    return NextResponse.redirect(`${getSiteUrl()}/schedule?checkout_fallback=1`)
  }

  if (isProbe) {
    return NextResponse.json(
      { ok: true },
      {
        status: 200,
        headers: {
          ...corsHeaders,
          "Cache-Control": "no-store",
        },
      },
    )
  }

  const encoder = new TextEncoder()
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        controller.enqueue(
          encoder.encode(
            renderPaymentBridgeShellHtml({
              preconnectOrigin: "https://www.zarinpal.com",
            }),
          ),
        )

        const initiated = await initiateSubscriptionPayment({
          userId: verified.userId,
          returnOrigin: verified.returnOrigin,
        })

        if (initiated.ok) {
          controller.enqueue(
            encoder.encode(renderPaymentBridgeFormClosingHtml(initiated.authority)),
          )
        } else {
          const failUrl = `${verified.returnOrigin}/schedule?payment=failed&reason=${encodeURIComponent(initiated.error)}`
          controller.enqueue(
            encoder.encode(renderPaymentBridgeErrorClosingHtml(failUrl)),
          )
        }
      } catch (err) {
        console.error("Gateway checkout stream error:", err)
        const failUrl = `${verified.returnOrigin}/schedule?payment=failed&reason=${encodeURIComponent("ارتباط با درگاه پرداخت برقرار نشد. دوباره تلاش کنید.")}`
        controller.enqueue(
          encoder.encode(renderPaymentBridgeErrorClosingHtml(failUrl)),
        )
      } finally {
        controller.close()
      }
    },
  })

  return new NextResponse(stream, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Referrer-Policy": "origin",
      "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
      "X-Accel-Buffering": "no",
    },
  })
}
