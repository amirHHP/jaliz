import fs from "node:fs"
import path from "node:path"
import { describe, expect, it, vi } from "vitest"
import { blogPosts } from "@/lib/blogData"
import { getAlternatePost } from "@/lib/blogTopics"
import { getAllWikiPlants } from "@/lib/wikiData"
import { getBlogCoverImage, getMatchingWikiPlantForPost } from "@/lib/seo-links"
import { metadata as privacyMetadata } from "@/app/privacy/layout"
import { metadata as changelogMetadata } from "@/app/changelog/layout"

vi.mock("@/lib/prisma", () => ({
  prisma: {
    listing: {
      findMany: vi.fn().mockResolvedValue([]),
    },
  },
}))

vi.mock("next/navigation", () => ({
  notFound: vi.fn(),
}))

vi.mock("@/app/blog/[slug]/BlogPostClient", () => ({
  default: () => null,
}))

vi.mock("next/font/local", () => ({
  default: () => ({ variable: "--font-vazirmatn" }),
}))

vi.mock("@/app/globals.css", () => ({}))
vi.mock("@/components/LanguageProvider", () => ({ LanguageProvider: () => null }))
vi.mock("@/components/AuthProvider", () => ({ AuthProvider: () => null }))
vi.mock("@/components/PlantsProvider", () => ({ PlantsProvider: () => null }))
vi.mock("@/components/ThemeProvider", () => ({ ThemeProvider: () => null }))
vi.mock("@/components/WateringNotificationProvider", () => ({
  WateringNotificationProvider: () => null,
}))
vi.mock("@/components/MarketplaceProvider", () => ({
  MarketplaceProvider: () => null,
}))
vi.mock("@/components/marketplace/CartProvider", () => ({
  CartProvider: () => null,
}))
vi.mock("@/components/marketplace/CartConflictModal", () => ({
  CartConflictModal: () => null,
}))
vi.mock("@/components/marketplace/CartDrawer", () => ({
  CartDrawer: () => null,
}))
vi.mock("@/components/BottomNav", () => ({ BottomNav: () => null }))
vi.mock("@/components/InstallPrompt", () => ({ InstallPrompt: () => null }))
vi.mock("@vercel/speed-insights/next", () => ({ SpeedInsights: () => null }))
vi.mock("@vercel/analytics/react", () => ({ Analytics: () => null }))
vi.mock("@next/third-parties/google", () => ({ GoogleAnalytics: () => null }))

describe("SEO audit fixes", () => {
  it("omits en-US hreflang for Persian-only posts and preserves bilingual pairs", async () => {
    const faOnlyPost = blogPosts.find((p) => p.slug === "درمان-سفیدک-پودری")
    const bilingualPost = blogPosts.find(
      (p) => p.slug === "راهنمای-آبیاری-گیاهان-آپارتمانی"
    )
    expect(faOnlyPost).toBeDefined()
    expect(bilingualPost).toBeDefined()

    expect(getAlternatePost(faOnlyPost!, blogPosts)).toBeUndefined()
    const enAlternate = getAlternatePost(bilingualPost!, blogPosts)
    expect(enAlternate?.lang).toBe("en")

    const { generateMetadata } = await import("@/app/blog/[slug]/page")

    const faOnlyMeta = await generateMetadata({
      params: Promise.resolve({ slug: encodeURIComponent("درمان-سفیدک-پودری") }),
    })
    const faOnlyLanguages = faOnlyMeta.alternates?.languages as
      | Record<string, string>
      | undefined
    expect(faOnlyLanguages?.["fa-IR"]).toBeTruthy()
    expect(faOnlyLanguages?.["en-US"]).toBeUndefined()

    const bilingualMeta = await generateMetadata({
      params: Promise.resolve({
        slug: encodeURIComponent("راهنمای-آبیاری-گیاهان-آپارتمانی"),
      }),
    })
    const bilingualLanguages = bilingualMeta.alternates?.languages as
      | Record<string, string>
      | undefined
    expect(bilingualLanguages?.["fa-IR"]).toBeTruthy()
    expect(bilingualLanguages?.["en-US"]).toBeTruthy()
    expect(bilingualLanguages?.["en-US"]).not.toBe(bilingualLanguages?.["fa-IR"])
  })

  it("configures sitemap as force-dynamic and includes /changelog and /privacy", async () => {
    const sitemapMod = await import("@/app/sitemap")
    expect(sitemapMod.dynamic).toBe("force-dynamic")

    const entries = await sitemapMod.default()
    const urls = entries.map((e) => e.url)
    expect(urls.some((u) => u.endsWith("/changelog"))).toBe(true)
    expect(urls.some((u) => u.endsWith("/privacy"))).toBe(true)
    expect(urls.some((u) => u.endsWith("/plants/finder"))).toBe(true)
  })

  it("expands wiki to 25 houseplants including benjamin and covers all new blog species mappings", () => {
    const plants = getAllWikiPlants()
    expect(plants.length).toBeGreaterThanOrEqual(25)

    const benjamin = plants.find((p) => p.slug === "بنجامین")
    const monstera = plants.find((p) => p.slug === "برگ-انجیری")
    expect(benjamin).toBeDefined()
    expect(monstera?.alternateSlugs).toContain("مانسترا")

    const benjaminPost = blogPosts.find((p) => p.slug === "نگهداری-بنجامین")
    const orchidPost = blogPosts.find((p) => p.slug === "نگهداری-ارکیده")
    expect(benjaminPost).toBeDefined()
    expect(orchidPost).toBeDefined()
    expect(getMatchingWikiPlantForPost(benjaminPost!)?.slug).toBe("بنجامین")
    expect(getMatchingWikiPlantForPost(orchidPost!)?.slug).toBe("ارکیده")
  })

  it("resolves every wiki plant coverImage and blog cover image to an existing file in public/", () => {
    const publicDir = path.resolve(process.cwd(), "public")

    for (const plant of getAllWikiPlants()) {
      expect(plant.coverImage).toMatch(/^\/images\/wiki\/.+\.jpg$/)
      const diskPath = path.join(publicDir, plant.coverImage.replace(/^\//, ""))
      expect(fs.existsSync(diskPath), `Missing wiki image: ${diskPath}`).toBe(true)
    }

    for (const post of blogPosts) {
      const cover = getBlogCoverImage(post)
      expect(cover).toMatch(/^\/images\/(wiki|blog)\/.+\.jpg$/)
      const diskPath = path.join(publicDir, cover.replace(/^\//, ""))
      expect(fs.existsSync(diskPath), `Missing blog cover image: ${diskPath}`).toBe(true)
    }
  })

  it("maps species and propagation blog posts to their matching wiki plants", () => {
    const sansevieriaPost = blogPosts.find((p) => p.slug === "نگهداری-سانسوریا")
    const peperomiaPost = blogPosts.find((p) => p.slug === "نگهداری-پپرومیا")
    const zzPropPost = blogPosts.find((p) => p.slug === "تکثیر-زامیفولیا-از-برگ")

    expect(sansevieriaPost).toBeDefined()
    expect(peperomiaPost).toBeDefined()
    expect(zzPropPost).toBeDefined()

    expect(getMatchingWikiPlantForPost(sansevieriaPost!)?.slug).toBe("سانسوریا")
    expect(getMatchingWikiPlantForPost(peperomiaPost!)?.slug).toBe("قاشقی")
    expect(getMatchingWikiPlantForPost(zzPropPost!)?.slug).toBe("زامیفولیا")
  })

  it("defines dedicated canonicals for privacy and changelog and removes forced root canonical", async () => {
    expect(privacyMetadata.alternates?.canonical).toBe("/privacy")
    expect(changelogMetadata.alternates?.canonical).toBe("/changelog")

    const rootLayout = await import("@/app/layout")
    expect(rootLayout.metadata.alternates?.canonical).toBeUndefined()
  })

  it("blocks parameterized marketplace crawl traps in robots.txt and avoids ?open= cross-links", async () => {
    const robotsMod = await import("@/app/robots")
    const config = robotsMod.default()
    const rules = Array.isArray(config.rules) ? config.rules : [config.rules]
    const disallowed = rules.flatMap((r) =>
      Array.isArray(r.disallow) ? r.disallow : r.disallow ? [r.disallow] : []
    )

    expect(disallowed).toContain("/*?query=")
    expect(disallowed).toContain("/*?open=")
    expect(disallowed).toContain("/*?action=")
    expect(disallowed).not.toContain("/marketplace")

    const crossLinkSrc = fs.readFileSync(
      path.resolve(process.cwd(), "src/components/marketplace/MarketplaceCrossLink.tsx"),
      "utf8"
    )
    expect(crossLinkSrc).not.toContain("/marketplace?open=")
    expect(crossLinkSrc).toContain("/marketplace/${listing.id}")
  })

  it("removes Persian brand suffix from English blog titles and registers bilingual /en routes", async () => {
    const { generateMetadata } = await import("@/app/blog/[slug]/page")
    const enMeta = await generateMetadata({
      params: Promise.resolve({ slug: "pothos-care" }),
    })

    const titleObj = enMeta.title as { absolute?: string } | string
    const resolvedTitle =
      typeof titleObj === "string" ? titleObj : titleObj?.absolute || ""
    expect(resolvedTitle).toContain("| Jaliz")
    expect(resolvedTitle).not.toContain("جالیز")
    expect(enMeta.openGraph?.locale).toBe("en_US")

    const { getAllEnglishWikiPlants } = await import("@/lib/wikiEnglish")
    const enPlants = getAllEnglishWikiPlants()
    expect(enPlants.length).toBeGreaterThanOrEqual(25)
    expect(new Set(enPlants.map((p) => p.enSlug)).size).toBe(enPlants.length)

    const sitemapMod = await import("@/app/sitemap")
    const entries = await sitemapMod.default()
    const urls = entries.map((e) => e.url)
    expect(urls.some((u) => u.endsWith("/en"))).toBe(true)
    expect(urls.some((u) => u.endsWith("/en/diagnose"))).toBe(true)
    expect(urls.some((u) => u.endsWith("/en/plant-finder"))).toBe(true)
    expect(urls.some((u) => u.endsWith("/en/wiki"))).toBe(true)
    expect(urls.some((u) => u.endsWith("/en/blog"))).toBe(true)
    expect(urls.some((u) => u.endsWith("/en/wiki/pothos"))).toBe(true)
  })
})
