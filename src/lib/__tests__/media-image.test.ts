import { describe, expect, it } from "vitest"
import { NextRequest } from "next/server"
import {
  buildMediaImageRef,
  computeDataImageVersion,
  createMediaImageResponse,
  isMediaImageRef,
  parseDataImageUrl,
} from "@/lib/media-image"

const SAMPLE_PNG_BASE64 =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
const SAMPLE_DATA_URL = `data:image/png;base64,${SAMPLE_PNG_BASE64}`

describe("media-image helpers", () => {
  it("builds stable versioned /media URLs for data URLs and preserves normal URLs", () => {
    expect(buildMediaImageRef("plants", "p-1", null)).toBeUndefined()
    expect(buildMediaImageRef("plants", "p-1", "")).toBeUndefined()
    expect(buildMediaImageRef("plants", "p-1", "/images/wiki/pothos.jpg")).toBe(
      "/images/wiki/pothos.jpg",
    )

    const ref = buildMediaImageRef("plants", "p-1", SAMPLE_DATA_URL)
    expect(ref).toBe(`/media/plants/p-1?v=${computeDataImageVersion(SAMPLE_DATA_URL)}`)
    expect(isMediaImageRef("plants", ref)).toBe(true)
    expect(isMediaImageRef("listings", ref)).toBe(false)

    const sharedRef = buildMediaImageRef("plants", "p-1", SAMPLE_DATA_URL, "tok123456789")
    expect(sharedRef).toContain("share=tok123456789")
  })

  it("parses valid raster image data URLs and rejects unsafe MIME types", () => {
    const parsed = parseDataImageUrl(SAMPLE_DATA_URL)
    expect(parsed).not.toBeNull()
    expect(parsed?.mimeType).toBe("image/png")
    expect(parsed?.buffer.length).toBeGreaterThan(0)

    const jpg = parseDataImageUrl(`data:image/jpg;base64,${SAMPLE_PNG_BASE64}`)
    expect(jpg?.mimeType).toBe("image/jpeg")

    expect(parseDataImageUrl("data:image/svg+xml;base64,PHN2Zz48L3N2Zz4=")).toBeNull()
    expect(parseDataImageUrl("not-a-data-url")).toBeNull()
  })

  it("serves binary image responses with ETag / 304 and cache headers", async () => {
    const version = computeDataImageVersion(SAMPLE_DATA_URL)
    const req = new NextRequest(`http://localhost/media/plants/p-1?v=${version}`)
    const res = createMediaImageResponse(req, SAMPLE_DATA_URL, {
      cacheVisibility: "private",
      version,
    })

    expect(res.status).toBe(200)
    expect(res.headers.get("content-type")).toBe("image/png")
    expect(res.headers.get("cache-control")).toBe("private, max-age=31536000, immutable")
    const etag = res.headers.get("etag")
    expect(etag).toBe(`"${version}"`)
    expect(Buffer.from(await res.arrayBuffer()).length).toBeGreaterThan(0)

    const cachedReq = new NextRequest(`http://localhost/media/plants/p-1?v=${version}`, {
      headers: { "if-none-match": etag! },
    })
    const cachedRes = createMediaImageResponse(cachedReq, SAMPLE_DATA_URL, {
      cacheVisibility: "private",
      version,
    })
    expect(cachedRes.status).toBe(304)
  })
})
