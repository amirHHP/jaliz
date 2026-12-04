export function preconnectPaymentGateway(origin = "https://jaliz.noxte.ir"): void {
  if (typeof document === "undefined") return
  try {
    const normalized = new URL(origin).origin
    if (typeof window !== "undefined" && window.location?.origin === normalized) {
      return
    }
    if (!document.head.querySelector(`link[rel="dns-prefetch"][href="${normalized}"]`)) {
      const dns = document.createElement("link")
      dns.rel = "dns-prefetch"
      dns.href = normalized
      document.head.appendChild(dns)
    }
    if (!document.head.querySelector(`link[rel="preconnect"][href="${normalized}"]`)) {
      const link = document.createElement("link")
      link.rel = "preconnect"
      link.href = normalized
      link.crossOrigin = "anonymous"
      document.head.appendChild(link)
    }
  } catch {
    // Ignore invalid origins or DOM errors
  }
}
