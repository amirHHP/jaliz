import type { Metadata } from "next"
import { getAllWikiPlants } from "@/lib/wikiData"
import { getCanonicalSiteUrl } from "@/lib/siteUrl"
import { PlantFinderClient } from "./PlantFinderClient"

const SITE_URL = getCanonicalSiteUrl()
const PAGE_URL = `${SITE_URL}/plants/finder`

export const metadata: Metadata = {
  title: "تست انتخاب گیاه مناسب خانه شما | گیاه‌شناس جالیز",
  description:
    "با تست هوشمند انتخاب گیاه جالیز، بر اساس نور اتاق، زمان آبیاری، حیوان خانگی و تجربه خود، مقاوم‌ترین و سازگارترین گیاهان آپارتمانی را پیدا کنید.",
  keywords: [
    "انتخاب گیاه آپارتمانی مناسب",
    "کدام گیاه مناسب خانه من است",
    "تست انتخاب گیاه",
    "گیاه آپارتمانی کم نور",
    "گیاه امن برای گربه و سگ",
    "گیاه مقاوم برای تازه کارها",
    "جالیز",
  ],
  alternates: {
    canonical: "/plants/finder",
    languages: {
      "fa-IR": PAGE_URL,
      en: `${SITE_URL}/en/plant-finder`,
      "x-default": PAGE_URL,
    },
  },
  openGraph: {
    title: "انتخاب هوشمند گیاه مناسب خانه شما | جالیز",
    description:
      "پیشنهاد دقیق گیاهان آپارتمانی سازگار با نور منزل، زمان رسیدگی و امنیت حیوانات خانگی.",
    type: "website",
    locale: "fa_IR",
    url: PAGE_URL,
    images: [
      {
        url: `${SITE_URL}/screenshots/desktop.png`,
        width: 1280,
        height: 720,
        alt: "تست انتخاب گیاه مناسب خانه جالیز",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "انتخاب هوشمند گیاه مناسب خانه شما | جالیز",
    description:
      "پیشنهاد دقیق گیاهان آپارتمانی بر اساس نور منزل، زمان رسیدگی و امنیت حیوانات خانگی.",
    images: [`${SITE_URL}/screenshots/desktop.png`],
  },
}

export default function PlantFinderPage() {
  const plants = getAllWikiPlants()

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "انتخاب هوشمند گیاه مناسب خانه جالیز",
        url: PAGE_URL,
        applicationCategory: "LifestyleApplication",
        operatingSystem: "All",
        inLanguage: "fa-IR",
        description:
          "ابزار تعاملی انتخاب بهترین گیاه آپارتمانی بر اساس نور محیط، تجربه نگهداری و ایمنی برای حیوانات خانگی.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "IRR",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "جالیز", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "انتخاب گیاه مناسب",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "کم‌نورترین و مقاوم‌ترین گیاهان آپارتمانی کدام‌اند؟",
            acceptedAnswer: {
              "@type": "Answer",
              text: "سانسوریا، زامیفولیا، برگ عبایی، پتوس سبز و آگلونما سبز حتی در فضاهای کم‌نور و دور از پنجره با آبیاری منظم کم‌فاصله شاداب می‌مانند.",
            },
          },
          {
            "@type": "Question",
            name: "کدام گیاهان آپارتمانی برای گربه و سگ بی‌خطر هستند؟",
            acceptedAnswer: {
              "@type": "Answer",
              text: "پپرومیا قاشقی، گندمی، برگ عبایی، گل کالاتیا، نخل مرداب و ارکیده فالانوپسیس غیرسمی و مناسب خانه‌های دارای حیوانات خانگی هستند.",
            },
          },
          {
            "@type": "Question",
            name: "برای خانه پرنور پشت پنجره جنوبی چه گیاهی بهتر است؟",
            acceptedAnswer: {
              "@type": "Answer",
              text: "گل برگ انجیری (مانسترا)، گل کالانکوئه، یوکا، آلوئه ورا، گل بنجامین و حسن یوسف در نور زیاد یا آفتاب فیلترشده بهترین رشد و رنگ را دارند.",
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
      <PlantFinderClient plants={plants} />
    </>
  )
}
