import type { Metadata } from "next"
import { getCanonicalSiteUrl } from "@/lib/siteUrl"
import { getAllEnglishWikiPlants } from "@/lib/wikiEnglish"
import { EnglishWikiIndexClient } from "./EnglishWikiIndexClient"

const SITE_URL = getCanonicalSiteUrl()

export const metadata: Metadata = {
  title: {
    absolute: "Houseplant Care Encyclopedia & Pet Safety Guide | Jaliz",
  },
  description:
    "Explore 25 structured indoor plant care guides covering watering schedules, light requirements, gritty soil mixes, pet toxicity, and troubleshooting.",
  keywords: [
    "houseplant encyclopedia",
    "indoor plant care guide",
    "pet safe houseplants",
    "low light houseplants",
    "watering schedule",
    "Jaliz",
  ],
  alternates: {
    canonical: `${SITE_URL}/en/wiki`,
    languages: {
      "fa-IR": `${SITE_URL}/wiki`,
      en: `${SITE_URL}/en/wiki`,
      "x-default": `${SITE_URL}/en/wiki`,
    },
  },
  openGraph: {
    title: "Houseplant Care Encyclopedia & Pet Safety Guide | Jaliz",
    description:
      "Watering frequency, light placement, soil recipes, and cat/dog toxicity for 25 indoor plants.",
    type: "website",
    locale: "en_US",
    siteName: "Jaliz",
    url: `${SITE_URL}/en/wiki`,
    images: [`${SITE_URL}/screenshots/desktop.png`],
  },
  twitter: {
    card: "summary_large_image",
    title: "Houseplant Care Encyclopedia & Pet Safety Guide | Jaliz",
    description:
      "Watering frequency, light placement, soil recipes, and cat/dog toxicity for 25 indoor plants.",
    images: [`${SITE_URL}/screenshots/desktop.png`],
  },
}

export default function EnglishWikiIndexPage() {
  const plants = getAllEnglishWikiPlants()
  return <EnglishWikiIndexClient plants={plants} />
}
