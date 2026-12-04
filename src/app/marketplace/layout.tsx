import type { Metadata } from "next"
import { getCanonicalSiteUrl } from "@/lib/siteUrl"

const SITE_URL = getCanonicalSiteUrl()

export const metadata: Metadata = {
  title: "بازارچه خرید و فروش بذر، قلمه و ابزار باغبانی",
  description:
    "خرید، فروش و تبادل انواع بذر، قلمه گل، گیاهان آپارتمانی و ابزار باغبانی بدون واسطه در بازارچه جالیز.",
  alternates: {
    canonical: "/marketplace",
  },
  openGraph: {
    title: "بازارچه خرید و فروش بذر، قلمه و ابزار باغبانی | جالیز",
    description:
      "خرید، فروش و تبادل انواع بذر، قلمه گل، گیاهان آپارتمانی و ابزار باغبانی بدون واسطه در بازارچه جالیز.",
    type: "website",
    locale: "fa_IR",
    url: `${SITE_URL}/marketplace`,
    images: ["/screenshots/desktop.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "بازارچه خرید و فروش بذر، قلمه و ابزار باغبانی | جالیز",
    description:
      "خرید، فروش و تبادل انواع بذر، قلمه گل، گیاهان آپارتمانی و ابزار باغبانی بدون واسطه در بازارچه جالیز.",
    images: ["/screenshots/desktop.png"],
  },
}

export default function MarketplaceLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
