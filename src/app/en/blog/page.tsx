import type { Metadata } from "next"
import { BlogIndexClient } from "@/app/blog/BlogIndexClient"
import { getCanonicalSiteUrl } from "@/lib/siteUrl"

const SITE_URL = getCanonicalSiteUrl()

export const metadata: Metadata = {
  title: {
    absolute: "Houseplant Care Blog & Plant Guides | Jaliz",
  },
  description:
    "Science-backed English guides for indoor plants: pothos, snake plant, ZZ plant, monstera care, watering rules, propagation, pest control, and leaf yellowing fixes.",
  keywords: [
    "houseplant care blog",
    "how to care for pothos",
    "how to care for snake plant",
    "zz plant indoor care",
    "indoor plant guides",
    "Jaliz",
  ],
  alternates: {
    canonical: `${SITE_URL}/en/blog`,
    languages: {
      "fa-IR": `${SITE_URL}/blog`,
      en: `${SITE_URL}/en/blog`,
      "x-default": `${SITE_URL}/en/blog`,
    },
  },
  openGraph: {
    title: "Houseplant Care Blog & Plant Guides | Jaliz",
    description:
      "Science-backed English guides for pothos, snake plant, ZZ plant, monstera, watering, and houseplant troubleshooting.",
    type: "website",
    locale: "en_US",
    siteName: "Jaliz",
    url: `${SITE_URL}/en/blog`,
    images: [`${SITE_URL}/screenshots/desktop.png`],
  },
  twitter: {
    card: "summary_large_image",
    title: "Houseplant Care Blog & Plant Guides | Jaliz",
    description:
      "Science-backed English guides for indoor plants, pests, watering, and propagation.",
    images: [`${SITE_URL}/screenshots/desktop.png`],
  },
}

export default function EnglishBlogIndexPage() {
  return <BlogIndexClient forcedLang="en" />
}
