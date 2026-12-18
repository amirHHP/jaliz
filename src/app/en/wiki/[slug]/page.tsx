import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { Header } from "@/components/Header"
import { getCanonicalSiteUrl } from "@/lib/siteUrl"
import { blogPosts, type BlogPost } from "@/lib/blogData"
import {
  getAllEnglishWikiPlants,
  getEnglishWikiPlantBySlug,
  type EnglishWikiPlant,
} from "@/lib/wikiEnglish"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Sun,
  Droplets,
  Thermometer,
  Sprout,
  ShieldCheck,
  ShieldAlert,
  AlertCircle,
  Sparkles,
  ChevronRight,
  Leaf,
  PlusCircle,
  BookOpen,
} from "lucide-react"

const SITE_URL = getCanonicalSiteUrl()

interface Props {
  params: Promise<{ slug: string }>
}

function getMatchingEnglishPosts(plant: EnglishWikiPlant, limit = 2): BlogPost[] {
  const enPosts = blogPosts.filter((p) => p.lang === "en")
  const needles = [
    plant.en.titleName,
    plant.nameEn,
    plant.scientificName,
    plant.enSlug.replace(/-/g, " "),
  ].map((s) => s.toLowerCase())

  const scored = enPosts.map((post) => {
    let score = 0
    const title = post.title.toLowerCase()
    const desc = post.description.toLowerCase()
    const kws = post.keywords.map((k) => k.toLowerCase())
    for (const needle of needles) {
      if (title.includes(needle)) score += 5
      if (desc.includes(needle)) score += 2
      if (kws.some((k) => k.includes(needle))) score += 3
    }
    if (post.categoryEn === "care" || post.categoryEn === "plants") score += 1
    return { post, score }
  })

  scored.sort((a, b) => b.score - a.score)
  return scored.slice(0, limit).map((s) => s.post)
}

export async function generateStaticParams() {
  return getAllEnglishWikiPlants().map((plant) => ({
    slug: plant.enSlug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const plant = getEnglishWikiPlantBySlug(slug)

  if (!plant) {
    return {
      title: { absolute: "Plant Not Found | Jaliz Encyclopedia" },
    }
  }

  const fullTitle = `${plant.en.titleName} Care Guide: Light, Water & Toxicity | Jaliz`
  const description = plant.en.description.slice(0, 160)
  const canonical = `${SITE_URL}/en/wiki/${plant.enSlug}`
  const faUrl = `${SITE_URL}/wiki/${encodeURIComponent(plant.slug)}`
  const imageUrl = `${SITE_URL}${plant.coverImage}`

  return {
    title: {
      absolute: fullTitle,
    },
    description,
    keywords: [
      plant.en.titleName,
      plant.nameEn,
      plant.scientificName,
      `how to care for ${plant.enSlug.replace(/-/g, " ")}`,
      `${plant.enSlug.replace(/-/g, " ")} watering`,
      `${plant.enSlug.replace(/-/g, " ")} toxicity`,
      "houseplant care guide",
      "Jaliz",
      ...plant.en.tags,
    ],
    alternates: {
      canonical,
      languages: {
        "fa-IR": faUrl,
        en: canonical,
        "x-default": canonical,
      },
    },
    openGraph: {
      title: fullTitle,
      description,
      type: "article",
      locale: "en_US",
      siteName: "Jaliz",
      url: canonical,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 675,
          alt: `${plant.en.titleName} (${plant.scientificName})`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [imageUrl],
    },
  }
}

export default async function EnglishWikiDetailPage({ params }: Props) {
  const { slug } = await params
  const plant = getEnglishWikiPlantBySlug(slug)

  if (!plant) {
    notFound()
  }

  const canonical = `${SITE_URL}/en/wiki/${plant.enSlug}`
  const allEnglish = getAllEnglishWikiPlants()
  const relatedPlants = allEnglish
    .filter((p) => p.enSlug !== plant.enSlug)
    .sort((a, b) => {
      const score = (p: EnglishWikiPlant) =>
        (p.family === plant.family ? 3 : 0) +
        p.en.tags.filter((t) => plant.en.tags.includes(t)).length * 2
      return score(b) - score(a)
    })
    .slice(0, 3)
  const relatedPosts = getMatchingEnglishPosts(plant, 2)

  const addGardenHref = `/plants/new?name=${encodeURIComponent(plant.en.titleName)}&interval=${plant.care.watering.defaultIntervalDays}&light=${encodeURIComponent(plant.en.lightLevel)}`

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: `${plant.en.titleName} Care Guide: Light, Water & Toxicity`,
        description: plant.en.description,
        image: [`${SITE_URL}${plant.coverImage}`],
        inLanguage: "en-US",
        mainEntityOfPage: canonical,
        datePublished: "2026-12-13T00:00:00Z",
        dateModified: "2026-12-13T00:00:00Z",
        author: { "@type": "Organization", name: "Jaliz Botanical Team" },
        publisher: {
          "@type": "Organization",
          name: "Jaliz",
          logo: { "@type": "ImageObject", url: `${SITE_URL}/icons/icon-192x192.png` },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Jaliz", item: `${SITE_URL}/en` },
          { "@type": "ListItem", position: 2, name: "Plant Encyclopedia", item: `${SITE_URL}/en/wiki` },
          { "@type": "ListItem", position: 3, name: plant.en.titleName, item: canonical },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: `How often should I water ${plant.en.titleName}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `${plant.en.wateringSchedule}. ${plant.en.wateringDescription}`,
            },
          },
          {
            "@type": "Question",
            name: `Is ${plant.en.titleName} toxic to cats and dogs?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: plant.en.petSafety,
            },
          },
          {
            "@type": "Question",
            name: `How much light does ${plant.en.titleName} need indoors?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `${plant.en.lightLevel}. ${plant.en.lightDescription}`,
            },
          },
        ],
      },
    ],
  }

  return (
    <div
      className="min-h-screen bg-[#fcfaf8] selection:bg-emerald-200 selection:text-emerald-900"
      dir="ltr"
      lang="en"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />

      <main className="container mx-auto px-4 py-8 max-w-5xl space-y-8">
        {/* Breadcrumbs */}
        <nav className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 font-medium">
          <div className="flex items-center gap-2">
            <Link href="/en" className="hover:text-emerald-700 transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/en/wiki" className="hover:text-emerald-700 transition-colors">
              Plant Encyclopedia
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-slate-700 font-semibold">{plant.en.titleName}</span>
          </div>
          <Link
            href={`/wiki/${encodeURIComponent(plant.slug)}`}
            className="text-emerald-700 hover:underline font-semibold"
          >
            نسخه فارسی
          </Link>
        </nav>

        {/* Hero Card */}
        <section className="rounded-3xl bg-white border border-slate-200/70 shadow-sm p-6 sm:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-emerald-100 text-emerald-800 text-[11px] font-bold px-3 py-1 rounded-full">
                  {plant.en.category}
                </span>
                <span className="bg-slate-100 text-slate-600 text-[11px] font-semibold px-3 py-1 rounded-full">
                  Difficulty: {plant.en.difficulty}
                </span>
                <span className="bg-slate-100 text-slate-600 text-[11px] font-semibold px-3 py-1 rounded-full">
                  Origin: {plant.en.origin}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 leading-tight">
                How to Care for {plant.en.titleName}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500">
                Botanical Name: <span className="italic font-semibold text-slate-700">{plant.scientificName}</span> ({plant.family})
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200/70 bg-emerald-50 aspect-[16/9] max-h-[380px]">
            <img
              src={plant.coverImage}
              alt={`${plant.en.titleName} (${plant.scientificName})`}
              width={1200}
              height={675}
              className="w-full h-full object-cover"
            />
          </div>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {plant.en.description}
          </p>

          <div className="pt-2 flex flex-wrap gap-3 border-t border-slate-100">
            <Button
              asChild
              className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-sm text-xs font-bold h-10 px-4 flex items-center gap-2"
            >
              <Link href={addGardenHref} rel="nofollow">
                <PlusCircle className="h-4 w-4" />
                <span>Track Watering Reminders</span>
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              className="border-slate-200 text-slate-700 hover:text-purple-700 hover:bg-purple-50 rounded-xl text-xs font-semibold h-10 px-4 flex items-center gap-2"
            >
              <Link href="/en/diagnose">
                <Sparkles className="h-4 w-4 text-purple-600" />
                <span>AI Leaf Disease Check</span>
              </Link>
            </Button>
          </div>
        </section>

        {/* Quick Metrics */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-white rounded-2xl border border-slate-200/70 p-4 text-center space-y-1">
            <Droplets className="h-5 w-5 text-sky-600 mx-auto" />
            <div className="text-[11px] text-slate-400 font-medium">Watering</div>
            <div className="text-xs font-bold text-slate-800">
              Every {plant.care.watering.defaultIntervalDays} days
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200/70 p-4 text-center space-y-1">
            <Sun className="h-5 w-5 text-amber-600 mx-auto" />
            <div className="text-[11px] text-slate-400 font-medium">Light</div>
            <div className="text-xs font-bold text-slate-800 truncate" title={plant.en.lightLevel}>
              {plant.en.lightLevel}
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200/70 p-4 text-center space-y-1">
            <Thermometer className="h-5 w-5 text-rose-600 mx-auto" />
            <div className="text-[11px] text-slate-400 font-medium">Temperature</div>
            <div className="text-xs font-bold text-slate-800">{plant.en.temperatureRange}</div>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200/70 p-4 text-center space-y-1">
            {plant.care.petSafety.isToxic ? (
              <ShieldAlert className="h-5 w-5 text-rose-600 mx-auto" />
            ) : (
              <ShieldCheck className="h-5 w-5 text-emerald-600 mx-auto" />
            )}
            <div className="text-[11px] text-slate-400 font-medium">Pet Safety</div>
            <div
              className={`text-xs font-bold ${
                plant.care.petSafety.isToxic ? "text-rose-700" : "text-emerald-700"
              }`}
            >
              {plant.care.petSafety.isToxic ? "Toxic if Chewed" : "Pet-Safe"}
            </div>
          </div>
        </section>

        {/* Detailed Care Specifications */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Card className="bg-white border-slate-200/70 rounded-2xl">
            <CardContent className="p-5 space-y-2">
              <h2 className="text-sm font-black text-slate-900 flex items-center gap-2">
                <Sun className="h-4 w-4 text-amber-500" /> Light & Window Placement
              </h2>
              <p className="text-xs font-semibold text-emerald-700">{plant.en.lightLevel}</p>
              <p className="text-xs text-slate-600 leading-relaxed">{plant.en.lightDescription}</p>
              <p className="text-xs text-slate-500 bg-slate-50 rounded-xl p-2.5">
                <strong>Best spot:</strong> {plant.en.windowPlacement}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white border-slate-200/70 rounded-2xl">
            <CardContent className="p-5 space-y-2">
              <h2 className="text-sm font-black text-slate-900 flex items-center gap-2">
                <Droplets className="h-4 w-4 text-sky-500" /> Watering Schedule
              </h2>
              <p className="text-xs font-semibold text-emerald-700">{plant.en.wateringSchedule}</p>
              <p className="text-xs text-slate-600 leading-relaxed">{plant.en.wateringDescription}</p>
            </CardContent>
          </Card>

          <Card className="bg-white border-slate-200/70 rounded-2xl">
            <CardContent className="p-5 space-y-2">
              <h2 className="text-sm font-black text-slate-900 flex items-center gap-2">
                <Sprout className="h-4 w-4 text-emerald-600" /> Soil Mix & Repotting
              </h2>
              <p className="text-xs font-semibold text-emerald-700">{plant.en.soilType}</p>
              <p className="text-xs text-slate-600 leading-relaxed">{plant.en.soilDescription}</p>
              <p className="text-xs text-slate-500 bg-slate-50 rounded-xl p-2.5">
                <strong>Tip:</strong> {plant.en.drainageTips}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white border-slate-200/70 rounded-2xl">
            <CardContent className="p-5 space-y-2">
              <h2 className="text-sm font-black text-slate-900 flex items-center gap-2">
                {plant.care.petSafety.isToxic ? (
                  <ShieldAlert className="h-4 w-4 text-rose-500" />
                ) : (
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                )}
                Toxicity to Cats & Dogs
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed">{plant.en.petSafety}</p>
              {plant.en.toxicPrinciples && (
                <p className="text-[11px] text-amber-800 bg-amber-50 rounded-xl px-3 py-1.5 font-medium">
                  Active compounds: {plant.en.toxicPrinciples}
                </p>
              )}
            </CardContent>
          </Card>
        </section>

        {/* Common Problems & Fixes */}
        <section className="space-y-4">
          <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-amber-600" />
            Common {plant.en.titleName} Problems & How to Fix Them
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {plant.en.commonProblems.map((prob) => (
              <div
                key={prob.problem}
                className="rounded-2xl bg-white border border-slate-200/70 p-5 space-y-2"
              >
                <h3 className="text-sm font-bold text-slate-900">{prob.problem}</h3>
                <p className="text-xs text-slate-500">
                  <strong>Cause:</strong> {prob.cause}
                </p>
                <p className="text-xs text-emerald-800 bg-emerald-50/70 rounded-xl p-3">
                  <strong>Fix:</strong> {prob.solution}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Species & Guides */}
        <section className="space-y-4 pt-4 border-t border-slate-200/70">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-black text-slate-900 flex items-center gap-2">
              <Leaf className="h-4 w-4 text-emerald-600" /> Similar Houseplants
            </h2>
            <Link href="/en/wiki" className="text-xs font-bold text-emerald-700 hover:underline">
              All 25 Species →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedPlants.map((rel) => (
              <Link
                key={rel.enSlug}
                href={`/en/wiki/${rel.enSlug}`}
                className="rounded-2xl bg-white border border-slate-200/70 p-4 hover:border-emerald-300 transition-colors space-y-1"
              >
                <div className="text-sm font-bold text-slate-900">{rel.en.titleName}</div>
                <div className="text-[11px] text-slate-400 italic">{rel.scientificName}</div>
                <div className="text-xs text-emerald-700 font-semibold pt-1">
                  Water every {rel.care.watering.defaultIntervalDays} days →
                </div>
              </Link>
            ))}
          </div>
        </section>

        {relatedPosts.length > 0 && (
          <section className="space-y-3 pt-4 border-t border-slate-200/70">
            <h2 className="text-base font-black text-slate-900 flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-emerald-600" /> In-Depth Guides
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${encodeURIComponent(post.slug)}`}
                  className="rounded-2xl bg-white border border-slate-200/70 p-4 hover:border-emerald-300 transition-colors space-y-1.5"
                >
                  <div className="text-sm font-bold text-slate-900">{post.title}</div>
                  <p className="text-xs text-slate-500 line-clamp-2">{post.description}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  )
}
