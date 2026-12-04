import type { Metadata } from "next"
import { getCanonicalSiteUrl } from "@/lib/siteUrl"

const SITE_URL = getCanonicalSiteUrl()

export const metadata: Metadata = {
  title: "سیاست حفظ حریم خصوصی کاربران",
  description:
    "نحوه جمع‌آوری، نگهداری و حفاظت از اطلاعات کاربران، تصاویر گیاهان و داده‌های حساب کاربری در پلتفرم جالیز.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: "سیاست حفظ حریم خصوصی | جالیز",
    description:
      "نحوه جمع‌آوری، نگهداری و حفاظت از اطلاعات کاربران و تصاویر گیاهان در جالیز.",
    type: "website",
    locale: "fa_IR",
    url: `${SITE_URL}/privacy`,
  },
}

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
