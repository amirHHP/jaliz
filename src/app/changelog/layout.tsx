import type { Metadata } from "next"
import { getCanonicalSiteUrl } from "@/lib/siteUrl"

const SITE_URL = getCanonicalSiteUrl()

export const metadata: Metadata = {
  title: "تاریخچه تغییرات و به‌روزرسانی‌ها",
  description:
    "جدیدترین ویژگی‌ها، بهبودهای فنی و به‌روزرسانی‌های اپلیکیشن مراقبت از گیاهان جالیز.",
  alternates: {
    canonical: "/changelog",
  },
  openGraph: {
    title: "تاریخچه تغییرات و به‌روزرسانی‌ها | جالیز",
    description:
      "جدیدترین ویژگی‌ها، بهبودهای فنی و به‌روزرسانی‌های اپلیکیشن جالیز.",
    type: "website",
    locale: "fa_IR",
    url: `${SITE_URL}/changelog`,
  },
}

export default function ChangelogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
