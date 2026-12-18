import type { Metadata } from "next"
import { DiagnoseView } from "@/components/plants/DiagnoseView"
import { getCanonicalSiteUrl } from "@/lib/siteUrl"

const SITE_URL = getCanonicalSiteUrl()
const PAGE_URL = `${SITE_URL}/en/diagnose`

export const metadata: Metadata = {
  title: {
    absolute: "Free AI Plant Disease & Pest Identifier by Photo | Jaliz",
  },
  description:
    "Upload a leaf or stem photo for free instant AI diagnosis: detect root rot, spider mites, mealybugs, yellow leaves, and get actionable care recovery steps.",
  keywords: [
    "AI plant disease identifier",
    "identify plant disease from photo",
    "why are my plant leaves turning yellow",
    "plant pest checker",
    "free plant doctor online",
    "Jaliz",
  ],
  alternates: {
    canonical: PAGE_URL,
    languages: {
      "fa-IR": `${SITE_URL}/plants/diagnose`,
      en: PAGE_URL,
      "x-default": PAGE_URL,
    },
  },
  openGraph: {
    title: "Free AI Plant Disease & Pest Identifier | Jaliz",
    description:
      "Snap or upload a sick leaf photo to spot fungal spots, pests, or watering errors in seconds.",
    type: "website",
    locale: "en_US",
    siteName: "Jaliz",
    url: PAGE_URL,
    images: [`${SITE_URL}/screenshots/desktop.png`],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free AI Plant Disease & Pest Identifier | Jaliz",
    description:
      "Upload a leaf photo and get instant plant diagnosis and treatment steps.",
    images: [`${SITE_URL}/screenshots/desktop.png`],
  },
}

export default function EnglishDiagnosePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Jaliz AI Plant Disease Identifier",
        url: PAGE_URL,
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "All",
        inLanguage: "en-US",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        description:
          "Free AI-powered tool to diagnose houseplant leaf yellowing, brown tips, fungal spots, and indoor pests from a photo.",
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How do I take the best photo for AI plant diagnosis?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Take a clear close-up photo of the affected leaf surface (and underside if pests are suspected) in bright indirect daylight without harsh camera flash.",
            },
          },
          {
            "@type": "Question",
            name: "Is the Jaliz AI Plant Doctor free to use?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, scanning a photo and reading your initial plant diagnosis and care recovery steps is completely free and requires no signup.",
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
      <DiagnoseView forcedLocale="en" />
    </>
  )
}
