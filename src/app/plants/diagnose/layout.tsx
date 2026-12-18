import type { Metadata } from "next"
import { getCanonicalSiteUrl } from "@/lib/siteUrl"

const SITE_URL = getCanonicalSiteUrl()

export const metadata: Metadata = {
  title: "تشخیص آنلاین بیماری و آفت گیاهان آپارتمانی با هوش مصنوعی (رایگان)",
  description:
    "با بارگذاری یک عکس از برگ گیاه، هوش مصنوعی جالیز در چند ثانیه نوع بیماری، علت زرد شدن یا لکه‌ها و روش درمان قطعی را به شما اعلام می‌کند.",
  alternates: {
    canonical: "/plants/diagnose",
    languages: {
      "fa-IR": `${SITE_URL}/plants/diagnose`,
      en: `${SITE_URL}/en/diagnose`,
      "x-default": `${SITE_URL}/plants/diagnose`,
    },
  },
  keywords: [
    "تشخیص بیماری گیاه با عکس",
    "تشخیص آفت گیاهان با هوش مصنوعی",
    "علت زرد شدن برگ گل",
    "درمان بیماری گیاهان آپارتمانی",
    "اسکن آنلاین گیاه",
    "مشاوره گیاه‌پزشکی آنلاین",
    "جالیز",
  ],
  openGraph: {
    title: "تشخیص آنلاین آفت و بیماری گیاهان با هوش مصنوعی | جالیز",
    description:
      "با یک عکس، نوع بیماری و آفت گیاه آپارتمانی‌تان را در چند ثانیه رایگان تشخیص دهید و روش درمان را دریافت کنید.",
    type: "website",
    locale: "fa_IR",
    url: `${SITE_URL}/plants/diagnose`,
    images: ["/screenshots/desktop.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "تشخیص آنلاین آفت و بیماری گیاهان با هوش مصنوعی (رایگان)",
    description: "آپلود عکس برگ بیمار و دریافت فوری علت و روش درمان با هوش مصنوعی جالیز.",
    images: ["/screenshots/desktop.png"],
  },
}

export default function DiagnoseLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "تشخیص آنلاین بیماری و آفت گیاهان با هوش مصنوعی جالیز",
        url: `${SITE_URL}/plants/diagnose`,
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "All",
        inLanguage: "fa-IR",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "IRR",
        },
        description:
          "ابزار رایگان تشخیص بیماری، زردی برگ، لکه‌های قارچی و آفات گیاهان آپارتمانی از روی عکس با هوش مصنوعی.",
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "تشخیص بیماری گیاه با عکس در جالیز چگونه کار می‌کند؟",
            acceptedAnswer: {
              "@type": "Answer",
              text: "کافی است یک عکس واضح از برگ یا بخش آسیب‌دیده گیاه آپلود کنید تا هوش مصنوعی جالیز نوع گیاه، علت مشکل (آبیاری، نور، قارچ یا آفت) و روش درمان را فوری نمایش دهد.",
            },
          },
          {
            "@type": "Question",
            name: "آیا استفاده از تشخیص آنلاین بیماری گیاهان رایگان است؟",
            acceptedAnswer: {
              "@type": "Answer",
              text: "بله، آپلود عکس و دریافت گزارش اولیه تشخیص بیماری در جالیز بدون نیاز به ثبت‌نام و رایگان در دسترس است.",
            },
          },
          {
            "@type": "Question",
            name: "چه عکس‌هایی بهترین نتیجه تشخیص را می‌دهند؟",
            acceptedAnswer: {
              "@type": "Answer",
              text: "عکس نزدیک، بدون تاری، در نور غیرمستقیم روز از سطح رویی و زیرین برگ‌های دارای لکه، زردی یا حشره بهترین دقت تشخیص را دارد.",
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
      {children}
    </>
  )
}
