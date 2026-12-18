import type { Metadata } from "next"
import { BlogIndexClient } from "./BlogIndexClient"
import { getCanonicalSiteUrl } from "@/lib/siteUrl"

const SITE_URL = getCanonicalSiteUrl()

export const metadata: Metadata = {
  title: "مقالات نگهداری گیاهان آپارتمانی",
  description:
    "راهنمای جامع نگهداری گیاهان آپارتمانی: آبیاری، نور، خاک، درمان آفات و تکثیر گونه‌های محبوب در وبلاگ جالیز.",
  keywords: [
    "نگهداری گیاهان آپارتمانی",
    "وبلاگ باغبانی",
    "آبیاری گیاه",
    "درمان آفات گیاهان",
    "جالیز",
  ],
  alternates: {
    canonical: "/blog",
    languages: {
      "fa-IR": `${SITE_URL}/blog`,
      en: `${SITE_URL}/en/blog`,
      "x-default": `${SITE_URL}/blog`,
    },
  },
  openGraph: {
    title: "مقالات نگهداری گیاهان آپارتمانی | جالیز",
    description:
      "راهنمای جامع نگهداری گیاهان آپارتمانی: آبیاری، نور، خاک، درمان آفات و تکثیر گونه‌های محبوب.",
    type: "website",
    locale: "fa_IR",
    url: `${SITE_URL}/blog`,
    images: ["/screenshots/desktop.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "مقالات نگهداری گیاهان آپارتمانی | جالیز",
    description:
      "راهنمای جامع نگهداری گیاهان آپارتمانی: آبیاری، نور، خاک، درمان آفات و تکثیر گونه‌های محبوب.",
    images: ["/screenshots/desktop.png"],
  },
}

export default function BlogIndexPage() {
  return <BlogIndexClient />
}
