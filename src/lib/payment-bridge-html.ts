import { zarinpalStartPayUrl } from "@/lib/zarinpal"

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
}

/**
 * Opening HTML chunk for the gateway origin bridge page on jaliz.noxte.ir.
 * Can be flushed immediately so the user sees the redirect screen and starts
 * preconnecting to ZarinPal while the server completes payment initialization.
 */
export function renderPaymentBridgeShellHtml(options?: { preconnectOrigin?: string }): string {
  const preconnect = options?.preconnectOrigin || "https://www.zarinpal.com"
  const safePreconnect = escapeHtmlAttr(preconnect)

  return `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>انتقال به درگاه پرداخت زرین‌پال · جالیز</title>
  <meta name="referrer" content="origin" />
  <link rel="dns-prefetch" href="${safePreconnect}" />
  <link rel="preconnect" href="${safePreconnect}" crossorigin />
  <style>
    * { box-sizing: border-box; }
    body {
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      margin: 0;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #ecfdf5 0%, #f0fdf4 50%, #e0f2fe 100%);
      color: #064e3b;
      padding: 1rem;
    }
    .card {
      background: white;
      border-radius: 1.5rem;
      padding: 2.25rem 2rem;
      max-width: 420px;
      width: 100%;
      text-align: center;
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.03);
      border: 1px solid rgba(16, 185, 129, 0.15);
    }
    .spinner {
      width: 48px;
      height: 48px;
      border: 4px solid #a7f3d0;
      border-top-color: #059669;
      border-radius: 50%;
      animation: spin 0.9s cubic-bezier(0.55, 0.15, 0.45, 0.85) infinite;
      margin: 0 auto 1.5rem;
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    h1 {
      font-size: 1.25rem;
      font-weight: 800;
      margin: 0 0 0.5rem;
      color: #065f46;
    }
    p {
      font-size: 0.9rem;
      color: #047857;
      margin: 0 0 1.5rem;
      line-height: 1.5;
    }
    .btn {
      display: inline-block;
      width: 100%;
      padding: 0.875rem 1.25rem;
      background: #059669;
      color: white;
      text-decoration: none;
      border-radius: 0.875rem;
      font-size: 0.95rem;
      font-weight: 700;
      border: none;
      cursor: pointer;
      transition: background 0.15s;
    }
    .btn:hover {
      background: #047857;
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="spinner"></div>
    <h1>در حال اتصال به درگاه پرداخت...</h1>
    <p>لطفاً چند لحظه شکیبا باشید. در حال انتقال امن به شبکه شاپرک / زرین‌پال هستید.</p>
`
}

/**
 * Closing HTML chunk containing the ZarinPal GET form and auto-submit script.
 * Submitting from a document hosted on jaliz.noxte.ir guarantees the verified
 * terminal origin is sent in the Referer header.
 */
export function renderPaymentBridgeFormClosingHtml(authority: string): string {
  const zarinpalUrl = zarinpalStartPayUrl(authority)
  const safeAttrUrl = escapeHtmlAttr(zarinpalUrl)
  const safeJsUrl = JSON.stringify(zarinpalUrl)

  return `    <form id="payForm" method="GET" action="${safeAttrUrl}">
      <button type="submit" class="btn">
        اگر به صورت خودکار منتقل نشدید، اینجا کلیک کنید
      </button>
    </form>
  </div>
  <script>
    try {
      document.getElementById('payForm').submit();
    } catch (e) {
      window.location.replace(${safeJsUrl});
    }
  </script>
</body>
</html>`
}

export function renderPaymentBridgeErrorClosingHtml(redirectUrl: string): string {
  const safeHref = escapeHtmlAttr(redirectUrl)
  const safeJsUrl = JSON.stringify(redirectUrl)

  return `    <a href="${safeHref}" class="btn">بازگشت به جالیز</a>
  </div>
  <script>
    window.location.replace(${safeJsUrl});
  </script>
</body>
</html>`
}

export function renderPaymentBridgeHtml(authority: string): string {
  return (
    renderPaymentBridgeShellHtml({ preconnectOrigin: "https://www.zarinpal.com" }) +
    renderPaymentBridgeFormClosingHtml(authority)
  )
}
