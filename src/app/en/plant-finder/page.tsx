import type { Metadata } from "next"
import { getCanonicalSiteUrl } from "@/lib/siteUrl"
import { getAllEnglishWikiPlants } from "@/lib/wikiEnglish"
import { EnglishPlantFinderClient } from "./EnglishPlantFinderClient"

const SITE_URL = getCanonicalSiteUrl()
const PAGE_URL = `${SITE_URL}/en/plant-finder`

export const metadata: Metadata = {
  title: {
    absolute: "Indoor Plant Finder Quiz: Find the Best Houseplant for Your Room | Jaliz",
  },
  description:
    "Find your ideal houseplant by light level, care schedule, and cat/dog pet safety. Compare 25 indoor plant species with exact watering intervals.",
  keywords: [
    "houseplant finder",
    "what houseplant should i get",
    "low light indoor plants",
    "pet safe houseplants",
    "easy plants for beginners",
    "Jaliz",
  ],
  alternates: {
    canonical: PAGE_URL,
    languages: {
      "fa-IR": `${SITE_URL}/plants/finder`,
      en: PAGE_URL,
      "x-default": PAGE_URL,
    },
  },
  openGraph: {
    title: "Indoor Plant Finder Quiz | Jaliz",
    description:
      "Match houseplants to your room light, watering schedule, and pet safety needs in seconds.",
    type: "website",
    locale: "en_US",
    siteName: "Jaliz",
    url: PAGE_URL,
    images: [
      {
        url: `${SITE_URL}/screenshots/desktop.png`,
        width: 1280,
        height: 720,
        alt: "Jaliz Indoor Plant Finder Quiz",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Indoor Plant Finder Quiz | Jaliz",
    description:
      "Match houseplants to your room light, watering frequency, and pet safety needs.",
    images: [`${SITE_URL}/screenshots/desktop.png`],
  },
}

export default function EnglishPlantFinderPage() {
  const plants = getAllEnglishWikiPlants()

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Jaliz Indoor Plant Finder",
        url: PAGE_URL,
        applicationCategory: "LifestyleApplication",
        operatingSystem: "All",
        inLanguage: "en-US",
        description:
          "Interactive quiz helping plant owners pick indoor houseplants based on room sunlight, watering frequency, and pet toxicity.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Jaliz", item: `${SITE_URL}/en` },
          { "@type": "ListItem", position: 2, name: "Plant Finder", item: PAGE_URL },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Which indoor plants survive in low light rooms?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Snake Plant, ZZ Plant, Cast Iron Plant, Green Pothos, and Chinese Evergreen tolerate low light and shaded corners better than most tropicals.",
            },
          },
          {
            "@type": "Question",
            name: "Which houseplants are safe for cats and dogs?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Calathea (Prayer Plant), Peperomia, Spider Plant, Cast Iron Plant, Moth Orchids, and Umbrella Palm are non-toxic to cats and dogs.",
            },
          },
        ],
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <EnglishPlantFinderClient plants={plants} />
    </>
  )
}
