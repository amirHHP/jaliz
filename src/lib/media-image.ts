import { NextRequest, NextResponse } from "next/server"

const ALLOWED_IMAGE_MIMES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
])

export function computeDataImageVersion(dataUrl: string): string {
  const tail = dataUrl.slice(-12).replace(/[^a-zA-Z0-9_-]/g, "")
  return `${dataUrl.length}_${tail}`
}

/**
 * Converts a stored DB image string (often a large `data:image/...;base64,...` blob)
 * into a lightweight, HTTP-cacheable `/media/{kind}/{id}?v=...` URL.
 * Non-data URLs (e.g. external URLs or `/images/...` paths) are returned as-is.
 */
export function buildMediaImageRef(
  kind: "plants" | "listings",
  id: string,
  rawImage: string | null | undefined,
  shareToken?: string,
): string | undefined {
  if (!rawImage) return undefined
  const trimmed = rawImage.trim()
  if (!trimmed) return undefined
  if (!trimmed.startsWith("data:")) return trimmed

  const params = new URLSearchParams({ v: computeDataImageVersion(trimmed) })
  if (shareToken) {
    params.set("share", shareToken)
  }
  return `/media/${kind}/${encodeURIComponent(id)}?${params.toString()}`
}

export function isMediaImageRef(kind: "plants" | "listings", value: unknown): boolean {
  return typeof value === "string" && value.startsWith(`/media/${kind}/`)
}

export function parseDataImageUrl(
  dataUrl: string,
): { mimeType: string; buffer: Buffer } | null {
  const match = /^data:(image\/[a-z0-9.+-]+);base64,([a-z0-9+/=\s]+)$/i.exec(dataUrl.trim())
  if (!match) return null

  let mimeType = match[1].toLowerCase()
  if (mimeType === "image/jpg") {
    mimeType = "image/jpeg"
  }
  if (!ALLOWED_IMAGE_MIMES.has(mimeType)) {
    return null
  }

  const buffer = Buffer.from(match[2].replace(/\s+/g, ""), "base64")
  if (buffer.length === 0) return null

  return { mimeType, buffer }
}

export function createMediaImageResponse(
  req: NextRequest,
  rawImage: string | null | undefined,
  options: {
    cacheVisibility: "public" | "private"
    version?: string | null
  },
): NextResponse {
  if (!rawImage || !rawImage.trim()) {
    return new NextResponse("Not found", { status: 404 })
  }

  const trimmed = rawImage.trim()
  if (!trimmed.startsWith("data:")) {
    if (/^https?:\/\//i.test(trimmed) || trimmed.startsWith("/")) {
      return NextResponse.redirect(new URL(trimmed, req.url))
    }
    return new NextResponse("Not found", { status: 404 })
  }

  const parsed = parseDataImageUrl(trimmed)
  if (!parsed) {
    return new NextResponse("Invalid image data", { status: 404 })
  }

  const etag = `"${options.version || computeDataImageVersion(trimmed)}"`
  const ifNoneMatch = req.headers.get("if-none-match")
  if (ifNoneMatch && ifNoneMatch === etag) {
    return new NextResponse(null, {
      status: 304,
      headers: {
        ETag: etag,
        "Cache-Control": options.version
          ? `${options.cacheVisibility}, max-age=31536000, immutable`
          : `${options.cacheVisibility}, max-age=3600`,
      },
    })
  }

  const cacheControl = options.version
    ? `${options.cacheVisibility}, max-age=31536000, immutable`
    : options.cacheVisibility === "public"
      ? "public, max-age=3600, stale-while-revalidate=86400"
      : "private, max-age=3600"

  return new NextResponse(new Uint8Array(parsed.buffer), {
    status: 200,
    headers: {
      "Content-Type": parsed.mimeType,
      "Content-Length": String(parsed.buffer.length),
      ETag: etag,
      "Cache-Control": cacheControl,
      "X-Content-Type-Options": "nosniff",
    },
  })
}
