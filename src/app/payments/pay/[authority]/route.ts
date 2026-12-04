import { NextRequest, NextResponse } from "next/server"
import { renderPaymentBridgeHtml } from "@/lib/payment-bridge-html"
import { getPaymentGatewayBaseUrl } from "@/lib/zarinpal"

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ authority: string }> },
) {
  const { authority } = await context.params

  if (!authority || typeof authority !== "string" || !/^[A-Za-z0-9_-]+$/.test(authority)) {
    return new NextResponse("کد پیگیری پرداخت نامعتبر است.", {
      status: 400,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    })
  }

  const gatewayBase = getPaymentGatewayBaseUrl()
  let targetHost = ""
  try {
    targetHost = new URL(gatewayBase).hostname
  } catch {
    targetHost = "jaliz.noxte.ir"
  }

  const currentHost = req.nextUrl.hostname

  // If the request landed on jalizapp.ir or another non-gateway domain,
  // redirect over to the canonical gateway domain so the subsequent
  // navigation to ZarinPal carries the approved Referer.
  if (
    currentHost !== targetHost &&
    currentHost !== "localhost" &&
    currentHost !== "127.0.0.1" &&
    !currentHost.includes("localhost")
  ) {
    return NextResponse.redirect(`${gatewayBase}/payments/pay/${authority}`)
  }

  const html = renderPaymentBridgeHtml(authority)

  return new NextResponse(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Referrer-Policy": "origin",
      "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
    },
  })
}
