import { MetadataRoute } from "next"
import prisma from "@/lib/prisma"
import { blogPosts } from "@/lib/blogData"
import { getAllWikiPlants } from "@/lib/wikiData"
import { getAllEnglishWikiPlants } from "@/lib/wikiEnglish"
import { getCanonicalSiteUrl } from "@/lib/siteUrl"

export const dynamic = "force-dynamic"

const SITE_URL = getCanonicalSiteUrl()
const STATIC_LAST_MODIFIED = new Date("2026-12-13T00:00:00Z")
const WIKI_LAST_MODIFIED = new Date("2026-12-13T00:00:00Z")

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/en`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/marketplace`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/en/blog`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/wiki`,
      lastModified: WIKI_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/en/wiki`,
      lastModified: WIKI_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/plants/diagnose`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/en/diagnose`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/plants/finder`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/en/plant-finder`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/changelog`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: new Date("2026-06-22T00:00:00Z"),
      changeFrequency: "monthly",
      priority: 0.3,
    },
  ]

  // Plant encyclopedia pages (Persian + English)
  let wikiPages: MetadataRoute.Sitemap = []
  let enWikiPages: MetadataRoute.Sitemap = []
  try {
    const plants = getAllWikiPlants()
    wikiPages = plants.map((plant) => ({
      url: `${SITE_URL}/wiki/${encodeURIComponent(plant.slug)}`,
      lastModified: WIKI_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.8,
    }))
    enWikiPages = getAllEnglishWikiPlants().map((plant) => ({
      url: `${SITE_URL}/en/wiki/${plant.enSlug}`,
      lastModified: WIKI_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.8,
    }))
  } catch (err) {
    console.error("Sitemap: failed to load wiki plants", err)
  }

  // Blog post pages
  const blogPages: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${SITE_URL}/blog/${encodeURIComponent(post.slug)}`,
    lastModified: new Date(post.publishedAtIso),
    changeFrequency: "weekly",
    priority: 0.8,
  }))

  // Dynamic listing pages
  let listingPages: MetadataRoute.Sitemap = []
  try {
    const listings = await prisma.marketplaceListing.findMany({
      where: { status: "active" },
      select: { id: true, createdAt: true },
      orderBy: { createdAt: "desc" },
    })

    listingPages = listings.map((listing) => ({
      url: `${SITE_URL}/marketplace/${listing.id}`,
      lastModified: listing.createdAt,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }))
  } catch (err) {
    console.error("Sitemap: failed to fetch listings", err)
  }

  return [...staticPages, ...wikiPages, ...enWikiPages, ...blogPages, ...listingPages]
}
