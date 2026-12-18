"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { Header } from "@/components/Header"
import type { EnglishWikiPlant } from "@/lib/wikiEnglish"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Sparkles,
  Sun,
  Droplets,
  ShieldCheck,
  ShieldAlert,
  ArrowRight,
  RotateCcw,
  Leaf,
  BookOpen,
  Calendar,
  Stethoscope,
} from "lucide-react"

type LightFilter = "all" | "low" | "medium" | "bright"
type CareFilter = "all" | "easy" | "moderate"
type PetFilter = "any" | "pet-safe"
type StyleFilter = "all" | "flowering" | "trailing" | "hardy"

function scoreEnglishPlant(
  plant: EnglishWikiPlant,
  light: LightFilter,
  care: CareFilter,
  pet: PetFilter,
  style: StyleFilter
): { match: boolean; score: number; reasons: string[] } {
  if (pet === "pet-safe" && plant.care.petSafety.isToxic) {
    return { match: false, score: 0, reasons: [] }
  }

  let score = 50
  const reasons: string[] = []
  const lightText = plant.en.lightLevel.toLowerCase()
  const tags = plant.en.tags.map((t) => t.toLowerCase())

  const isLowLight = tags.includes("low light") || lightText.includes("low") || lightText.includes("shade")
  const isBright = tags.includes("bright light") || lightText.includes("very bright") || lightText.includes("direct")

  if (light === "low") {
    if (isLowLight) {
      score += 30
      reasons.push("Tolerates low indoor light")
    } else if (isBright && !lightText.includes("medium")) {
      return { match: false, score: 0, reasons: [] }
    }
  } else if (light === "medium") {
    if (lightText.includes("medium") || !lightText.includes("direct")) {
      score += 25
      reasons.push("Loves bright indirect light")
    } else {
      score += 10
    }
  } else if (light === "bright") {
    if (isBright || lightText.includes("bright")) {
      score += 30
      reasons.push("Thrives in bright sunny windows")
    } else {
      score += 10
    }
  }

  if (care === "easy") {
    if (plant.en.difficulty === "Easy" || plant.care.watering.defaultIntervalDays >= 7) {
      score += 25
      reasons.push(`Beginner-friendly (water every ${plant.care.watering.defaultIntervalDays}d)`)
    } else {
      return { match: false, score: 0, reasons: [] }
    }
  } else if (care === "moderate") {
    score += plant.en.difficulty === "Moderate" ? 20 : 15
    reasons.push(`${plant.en.difficulty} care rhythm`)
  }

  if (style === "flowering") {
    if (!tags.some((t) => t.includes("flowering") || t.includes("colorful"))) {
      return { match: false, score: 0, reasons: [] }
    }
    score += 20
    reasons.push("Vibrant blooms or colorful leaves")
  } else if (style === "trailing") {
    if (!tags.includes("trailing")) {
      return { match: false, score: 0, reasons: [] }
    }
    score += 20
    reasons.push("Trailing vine habit")
  } else if (style === "hardy") {
    if (!tags.some((t) => t.includes("drought") || t.includes("air purifying") || t.includes("beginner"))) {
      return { match: false, score: 0, reasons: [] }
    }
    score += 20
    reasons.push("Resilient & air-purifying")
  }

  if (!plant.care.petSafety.isToxic) {
    reasons.push("Safe for cats & dogs")
    if (pet === "pet-safe") score += 15
  }

  return { match: true, score: Math.min(99, score), reasons }
}

export function EnglishPlantFinderClient({ plants }: { plants: EnglishWikiPlant[] }) {
  const [light, setLight] = useState<LightFilter>("all")
  const [care, setCare] = useState<CareFilter>("all")
  const [pet, setPet] = useState<PetFilter>("any")
  const [style, setStyle] = useState<StyleFilter>("all")

  const matchedPlants = useMemo(() => {
    return plants
      .map((plant) => ({
        plant,
        evalResult: scoreEnglishPlant(plant, light, care, pet, style),
      }))
      .filter((item) => item.evalResult.match)
      .sort((a, b) => b.evalResult.score - a.evalResult.score)
  }, [plants, light, care, pet, style])

  const resetFilters = () => {
    setLight("all")
    setCare("all")
    setPet("any")
    setStyle("all")
  }

  const hasActiveFilters =
    light !== "all" || care !== "all" || pet !== "any" || style !== "all"

  return (
    <div
      className="min-h-screen bg-[#fcfaf8] text-slate-900 selection:bg-emerald-200 selection:text-emerald-900"
      dir="ltr"
      lang="en"
    >
      <Header />

      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-teal-50 border-b border-emerald-100/60 py-10 md:py-14">
        <div className="container mx-auto px-4 max-w-5xl text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-emerald-100/80 text-emerald-800 text-xs font-bold px-3.5 py-1.5 rounded-full border border-emerald-200/60">
            <Sparkles className="h-3.5 w-3.5 text-emerald-700" />
            <span>Interactive Indoor Plant Matchmaker</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-black text-slate-900 leading-tight">
            Find the Best Houseplant for Your Room
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            Pick your natural light level, watering routine, and pet safety needs to match with the
            right species from all {plants.length} plants in the Jaliz Encyclopedia.
          </p>
        </div>
      </section>

      <main className="container mx-auto px-4 py-8 max-w-6xl space-y-8">
        <section
          aria-label="Houseplant finder filters"
          className="rounded-3xl bg-white border border-emerald-100 shadow-sm p-5 md:p-7 space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2">
              <Leaf className="h-5 w-5 text-emerald-600" />
              <h2 className="text-base md:text-lg font-bold text-slate-800">
                Tell us about your space
              </h2>
            </div>
            {hasActiveFilters && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={resetFilters}
                className="rounded-xl text-xs gap-1.5 border-slate-200 text-slate-600"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Filters
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Sun className="h-4 w-4 text-amber-500" />
                1. Room Light Level
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { key: "all", label: "Any Light" },
                  { key: "low", label: "Low / North" },
                  { key: "medium", label: "Indirect" },
                  { key: "bright", label: "Bright / Sunny" },
                ].map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setLight(opt.key as LightFilter)}
                    className={`px-2.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                      light === opt.key
                        ? "bg-emerald-600 border-emerald-600 text-white"
                        : "bg-slate-50 border-slate-200 text-slate-600 hover:border-emerald-300"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Droplets className="h-4 w-4 text-sky-500" />
                2. Care Experience
              </label>
              <div className="grid grid-cols-1 gap-1.5">
                {[
                  { key: "all", label: "Any difficulty level" },
                  { key: "easy", label: "Beginner / low-maintenance" },
                  { key: "moderate", label: "Ready for steady care" },
                ].map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setCare(opt.key as CareFilter)}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold border text-start transition-all ${
                      care === opt.key
                        ? "bg-emerald-600 border-emerald-600 text-white"
                        : "bg-slate-50 border-slate-200 text-slate-600 hover:border-emerald-300"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                3. Cats or Dogs at Home?
              </label>
              <div className="grid grid-cols-1 gap-1.5">
                {[
                  { key: "any", label: "No restriction" },
                  { key: "pet-safe", label: "Must be non-toxic (pet-safe)" },
                ].map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setPet(opt.key as PetFilter)}
                    className={`px-3 py-2.5 rounded-xl text-xs font-semibold border text-start transition-all ${
                      pet === opt.key
                        ? "bg-emerald-600 border-emerald-600 text-white"
                        : "bg-slate-50 border-slate-200 text-slate-600 hover:border-emerald-300"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-purple-500" />
                4. Preferred Style
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { key: "all", label: "All Styles" },
                  { key: "hardy", label: "Tough & Hardy" },
                  { key: "flowering", label: "Blooms & Color" },
                  { key: "trailing", label: "Trailing Vines" },
                ].map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setStyle(opt.key as StyleFilter)}
                    className={`px-2.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                      style === opt.key
                        ? "bg-emerald-600 border-emerald-600 text-white"
                        : "bg-slate-50 border-slate-200 text-slate-600 hover:border-emerald-300"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs text-slate-500">
            <span>
              <strong className="text-emerald-700">{matchedPlants.length}</strong> matching
              houseplants found
            </span>
            <div className="flex items-center gap-4">
              <Link href="/en/wiki" className="text-emerald-700 hover:underline font-semibold inline-flex items-center gap-1">
                Browse All {plants.length} Plants <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/plants/finder" className="text-slate-500 hover:underline">
                نسخه فارسی
              </Link>
            </div>
          </div>
        </section>

        {matchedPlants.length === 0 ? (
          <div className="rounded-3xl bg-white border border-slate-200 p-8 text-center space-y-3">
            <p className="text-base font-bold text-slate-800">
              No exact species match this strict filter mix
            </p>
            <Button onClick={resetFilters} size="sm" className="rounded-xl bg-emerald-600">
              Show All Species
            </Button>
          </div>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {matchedPlants.map(({ plant, evalResult }) => {
              const plantHref = `/en/wiki/${plant.enSlug}`
              const addHref = `/plants/new?name=${encodeURIComponent(plant.en.titleName)}&interval=${plant.care.watering.defaultIntervalDays}&light=${encodeURIComponent(plant.en.lightLevel)}`

              return (
                <Card
                  key={plant.enSlug}
                  className="overflow-hidden border-slate-200/70 bg-white rounded-3xl flex flex-col hover:border-emerald-300 hover:shadow-md transition-all"
                >
                  <Link href={plantHref} className="block relative h-44 bg-emerald-50 overflow-hidden">
                    <img
                      src={plant.coverImage}
                      alt={plant.en.titleName}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <span className="absolute top-3 start-3 bg-emerald-700/90 text-white text-[11px] font-bold px-2.5 py-1 rounded-full">
                      {evalResult.score}% match
                    </span>
                  </Link>

                  <CardContent className="p-5 flex flex-col grow justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <Link href={plantHref} className="hover:text-emerald-700 transition-colors">
                          <h3 className="text-base font-black text-slate-900">{plant.en.titleName}</h3>
                        </Link>
                        {plant.care.petSafety.isToxic ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full shrink-0">
                            <ShieldAlert className="h-3 w-3" />
                            Toxic to Pets
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full shrink-0">
                            <ShieldCheck className="h-3 w-3" />
                            Pet-Safe
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                        {plant.en.description}
                      </p>
                      {evalResult.reasons.length > 0 && (
                        <div className="flex flex-wrap gap-1 pt-1">
                          {evalResult.reasons.slice(0, 3).map((r) => (
                            <span
                              key={r}
                              className="text-[10px] font-semibold bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded-lg border border-emerald-100"
                            >
                              {r}
                            </span>
                          ))}
                        </div>
                      )}
                      <div className="flex items-center gap-4 text-[11px] text-slate-600 pt-1">
                        <span className="inline-flex items-center gap-1">
                          <Droplets className="h-3.5 w-3.5 text-sky-500" />
                          Every {plant.care.watering.defaultIntervalDays}d
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Sun className="h-3.5 w-3.5 text-amber-500" />
                          {plant.en.difficulty}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                      <Link
                        href={plantHref}
                        className="inline-flex items-center justify-center gap-1 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white py-2 px-2 text-[11px] font-bold transition-colors"
                      >
                        <BookOpen className="h-3 w-3" />
                        Care Sheet
                      </Link>
                      <Link
                        href={addHref}
                        rel="nofollow"
                        className="inline-flex items-center justify-center gap-1 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 py-2 px-2 text-[11px] font-bold transition-colors"
                      >
                        <Calendar className="h-3 w-3" />
                        Add Reminder
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </section>
        )}

        <section className="rounded-3xl bg-white border border-slate-200/70 p-6 md:p-8 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-base font-black text-slate-900">
              Already have a sick houseplant at home?
            </h2>
            <p className="text-xs text-slate-500">
              Scan a yellow or spotted leaf with our free AI Plant Doctor for instant recovery steps.
            </p>
          </div>
          <Link
            href="/en/diagnose"
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 text-xs font-bold transition-colors"
          >
            <Stethoscope className="h-4 w-4" />
            Try AI Leaf Diagnosis
          </Link>
        </section>
      </main>
    </div>
  )
}
