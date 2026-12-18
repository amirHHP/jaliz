import type { Metadata } from "next"
import { getSessionUserId } from "@/app/actions/auth"
import { LandingPage } from "@/components/LandingPage"
import { MyPlantsDashboard } from "@/components/MyPlantsDashboard"
import { getCanonicalSiteUrl } from "@/lib/siteUrl"

const SITE_URL = getCanonicalSiteUrl()

export const metadata: Metadata = {
  title: {
    absolute: "جالیز | مراقبت هوشمند از گیاهان آپارتمانی، تشخیص بیماری و بازارچه",
  },
  description:
    "تشخیص آنلاین بیماری و آفت گیاهان با هوش مصنوعی، یادآور هوشمند آبیاری، دانشنامه نگهداری گیاهان آپارتمانی و بازارچه خرید و فروش گیاه و بذر.",
  alternates: {
    canonical: "/",
    languages: {
      "fa-IR": SITE_URL,
      en: `${SITE_URL}/en`,
      "x-default": SITE_URL,
    },
  },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: SITE_URL,
    title: "جالیز | مراقبت هوشمند از گیاهان آپارتمانی، تشخیص بیماری و بازارچه",
    description:
      "تشخیص آنلاین بیماری گیاهان با هوش مصنوعی، یادآور آبیاری، دانشنامه گیاهان آپارتمانی و بازارچه گل و گیاه.",
    images: ["/screenshots/desktop.png"],
  },
}

export default async function HomePage() {
  const userId = await getSessionUserId()
  if (!userId) {
    return <LandingPage />
  }
  return <MyPlantsDashboard />
}
