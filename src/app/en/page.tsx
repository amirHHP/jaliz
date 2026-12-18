import type { Metadata } from "next"
import Link from "next/link"
import { getCanonicalSiteUrl } from "@/lib/siteUrl"
import { blogPosts } from "@/lib/blogData"
import { getAllEnglishWikiPlants } from "@/lib/wikiEnglish"
import { Header } from "@/components/Header"
import { Button } from "@/components/ui/button"
import {
  Camera,
  BookOpen,
  Sparkles,
  Droplets,
  ShieldCheck,
  ArrowRight,
  Calendar,
} from "lucide-react"

const SITE_URL = getCanonicalSiteUrl()
const EN_HOME_URL = `${SITE_URL}/en`

export const metadata: Metadata = {
  title: {
    absolute: "Jaliz | AI Plant Disease Diagnosis, Smart Watering & Plant Encyclopedia",
  },
  description:
    "Identify houseplant diseases from a leaf photo for free, discover indoor plants for your room light, track smart watering reminders, and explore 25+ plant care sheets.",
  keywords: [
    "AI plant disease identifier",
    "houseplant care app",
    "plant watering reminder",
    "indoor plant encyclopedia",
    "how to care for pothos",
    "how to care for snake plant",
    "Jaliz",
  ],
  alternates: {
    canonical: EN_HOME_URL,
    languages: {
      "fa-IR": SITE_URL,
      en: EN_HOME_URL,
      "x-default": SITE_URL,
    },
  },
  openGraph: {
    title: "Jaliz | AI Plant Disease Diagnosis & Smart Houseplant Care",
    description:
      "Upload a leaf photo for instant AI pest & disease diagnosis, explore 25 houseplant care sheets, and keep every indoor plant thriving.",
    type: "website",
    locale: "en_US",
    siteName: "Jaliz",
    url: EN_HOME_URL,
    images: [`${SITE_URL}/screenshots/desktop.png`],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jaliz | AI Plant Disease Diagnosis & Smart Houseplant Care",
    description:
      "Instant AI leaf diagnosis, indoor plant finder quiz, and 25 houseplant care guides.",
    images: [`${SITE_URL}/screenshots/desktop.png`],
  },
}

export default function EnglishHomePage() {
  const topPlants = getAllEnglishWikiPlants().slice(0, 6)
  const featuredGuides = blogPosts
    .filter((p) =>
      ["pothos-care", "snake-plant-care", "zz-plant-care", "why-plant-leaves-turn-yellow"].includes(
        p.slug
      )
    )

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        url: EN_HOME_URL,
        name: "Jaliz",
        inLanguage: "en-US",
        description:
          "AI plant disease identifier, smart watering schedule, and indoor plant encyclopedia.",
        potentialAction: {
          "@type": "SearchAction",
          target: `${SITE_URL}/en/wiki?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "WebApplication",
        name: "Jaliz Smart Plant Care",
        url: EN_HOME_URL,
        applicationCategory: "LifestyleApplication",
        operatingSystem: "Web",
        inLanguage: "en-US",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
    ],
  }

  return (
    <div
      className="min-h-screen bg-[#fcfaf8] text-slate-900 selection:bg-emerald-200 selection:text-emerald-900"
      dir="ltr"
      lang="en"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-teal-50 border-b border-emerald-100/70 py-14 md:py-20 px-4">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100/80 text-emerald-800 px-4 py-1.5 text-xs font-bold border border-emerald-200/70">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Free AI Houseplant Doctor & Smart Care Assistant</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Keep Every Houseplant Thriving with AI Diagnosis & Smart Reminders
          </h1>

          <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Snap a photo of yellow spots, pests, or drooping leaves for instant AI troubleshooting,
            match the best species to your room’s light, and never overwater again.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button
              asChild
              size="lg"
              className="rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-md shadow-emerald-600/20"
            >
              <Link href="/en/diagnose" className="inline-flex items-center gap-2">
                <Camera className="h-4 w-4" />
                <span>Free AI Leaf Diagnosis</span>
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-2xl border-emerald-300 bg-white hover:bg-emerald-50 text-emerald-900 font-bold"
            >
              <Link href="/en/plant-finder" className="inline-flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-emerald-600" />
                <span>Take Plant Finder Quiz</span>
              </Link>
            </Button>

            <Link
              href="/"
              className="text-xs font-semibold text-slate-500 hover:text-emerald-700 px-3 py-2"
            >
              نسخه فارسی جالیز
            </Link>
          </div>
        </div>
      </section>

      <main className="max-w-5xl mx-auto px-4 py-12 space-y-14">
        {/* Core Capabilities */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <Link
            href="/en/diagnose"
            className="rounded-3xl bg-white border border-slate-200/80 p-6 hover:border-emerald-300 hover:shadow-md transition-all space-y-2.5"
          >
            <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <Camera className="h-5 w-5" />
            </div>
            <h2 className="text-base font-bold text-slate-900">AI Plant Disease Identifier</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Spot fungal rot, spider mites, mealybugs, and watering stress from one quick leaf photo.
            </p>
          </Link>

          <Link
            href="/en/wiki"
            className="rounded-3xl bg-white border border-slate-200/80 p-6 hover:border-emerald-300 hover:shadow-md transition-all space-y-2.5"
          >
            <div className="w-11 h-11 rounded-2xl bg-sky-50 text-sky-700 flex items-center justify-center">
              <BookOpen className="h-5 w-5" />
            </div>
            <h2 className="text-base font-bold text-slate-900">25 Houseplant Care Sheets</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Watering gaps, light exposure, porous soil mixes, and cat/dog safety for popular plants.
            </p>
          </Link>

          <Link
            href="/register"
            rel="nofollow"
            className="rounded-3xl bg-white border border-slate-200/80 p-6 hover:border-emerald-300 hover:shadow-md transition-all space-y-2.5"
          >
            <div className="w-11 h-11 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center">
              <Calendar className="h-5 w-5" />
            </div>
            <h2 className="text-base font-bold text-slate-900">Smart Watering Reminders</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Adaptive watering intervals based on species, pot material, drainage, and room light.
            </p>
          </Link>
        </section>

        {/* Popular English Species */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <Droplets className="h-5 w-5 text-emerald-600" />
              <span>Popular Indoor Plant Profiles</span>
            </h2>
            <Link
              href="/en/wiki"
              className="text-xs font-bold text-emerald-700 hover:underline inline-flex items-center gap-1"
            >
              Browse All 25 Species <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {topPlants.map((plant) => (
              <Link
                key={plant.enSlug}
                href={`/en/wiki/${plant.enSlug}`}
                className="group rounded-2xl bg-white border border-slate-200/80 overflow-hidden hover:border-emerald-300 hover:shadow-md transition-all flex flex-col"
              >
                <div className="h-36 bg-emerald-50 overflow-hidden">
                  <img
                    src={plant.coverImage}
                    alt={plant.en.titleName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    loading="lazy"
                  />
                </div>
                <div className="p-4 space-y-1">
                  <div className="text-sm font-bold text-slate-900 group-hover:text-emerald-700">
                    {plant.en.titleName}
                  </div>
                  <div className="text-xs text-slate-500 flex items-center justify-between">
                    <span>Every {plant.care.watering.defaultIntervalDays}d</span>
                    <span className="inline-flex items-center gap-1">
                      <ShieldCheck className="h-3 w-3 text-emerald-600" />
                      {plant.care.petSafety.isToxic ? "Keep from pets" : "Pet-safe"}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Top English Care Guides */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-slate-900">Essential Houseplant Guides</h2>
            <Link
              href="/en/blog"
              className="text-xs font-bold text-emerald-700 hover:underline inline-flex items-center gap-1"
            >
              All 27 English Articles <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {featuredGuides.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${encodeURIComponent(post.slug)}`}
                className="rounded-2xl bg-white border border-slate-200 p-4 hover:border-emerald-300 hover:bg-emerald-50/30 transition-colors space-y-1"
              >
                <strong className="block text-sm text-slate-900">{post.title}</strong>
                <span className="text-xs text-slate-500 line-clamp-2">{post.description}</span>
              </Link>
            ))}
          </div>
        </section>

        <footer className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <span>© 2026 Jaliz — Smart Houseplant Care & AI Diagnostics</span>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/en/wiki" className="hover:text-emerald-700">Encyclopedia</Link>
            <Link href="/en/plant-finder" className="hover:text-emerald-700">Plant Finder</Link>
            <Link href="/en/diagnose" className="hover:text-emerald-700">AI Doctor</Link>
            <Link href="/en/blog" className="hover:text-emerald-700">Blog</Link>
            <Link href="/" className="hover:text-emerald-700">فارسی</Link>
          </div>
        </footer>
      </main>
    </div>
  )
}
