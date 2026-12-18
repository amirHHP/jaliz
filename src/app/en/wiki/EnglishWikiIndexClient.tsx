"use client"

import { Suspense, useEffect, useState, useMemo } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Header } from "@/components/Header"
import type { EnglishWikiPlant } from "@/lib/wikiEnglish"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  BookOpen,
  Search,
  Droplets,
  Sun,
  ShieldCheck,
  ShieldAlert,
  ArrowRight,
  Leaf,
  Sprout,
  Filter,
} from "lucide-react"

interface EnglishWikiIndexClientProps {
  plants: EnglishWikiPlant[]
}

type EnCategoryKey = "all" | "beginner" | "air-purifying" | "low-light" | "pet-safe"

const CATEGORIES: Array<{ key: EnCategoryKey; label: string }> = [
  { key: "all", label: "All Species" },
  { key: "beginner", label: "Beginner-Friendly" },
  { key: "air-purifying", label: "Air Purifying" },
  { key: "low-light", label: "Low Light" },
  { key: "pet-safe", label: "Pet-Safe" },
]

function WikiSearchSync({ setSearchQuery }: { setSearchQuery: (q: string) => void }) {
  const searchParams = useSearchParams()
  useEffect(() => {
    const q = searchParams.get("q") || searchParams.get("query")
    if (q) setSearchQuery(q.trim())
  }, [searchParams, setSearchQuery])
  return null
}

export function EnglishWikiIndexClient({ plants }: EnglishWikiIndexClientProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState<EnCategoryKey>("all")

  const filteredPlants = useMemo(() => {
    return plants.filter((plant) => {
      if (activeCategory === "beginner") {
        if (plant.en.difficulty !== "Easy" && !plant.en.tags.includes("Beginner-Friendly")) {
          return false
        }
      } else if (activeCategory === "air-purifying") {
        if (!plant.en.tags.some((t) => t.toLowerCase().includes("air purifying"))) {
          return false
        }
      } else if (activeCategory === "low-light") {
        if (
          !plant.en.tags.includes("Low Light") &&
          !plant.en.lightLevel.toLowerCase().includes("low")
        ) {
          return false
        }
      } else if (activeCategory === "pet-safe") {
        if (plant.care.petSafety.isToxic) return false
      }

      if (searchQuery.trim() !== "") {
        const q = searchQuery.trim().toLowerCase()
        return (
          plant.en.titleName.toLowerCase().includes(q) ||
          plant.nameEn.toLowerCase().includes(q) ||
          plant.scientificName.toLowerCase().includes(q) ||
          plant.en.description.toLowerCase().includes(q) ||
          plant.en.tags.some((t) => t.toLowerCase().includes(q))
        )
      }

      return true
    })
  }, [plants, activeCategory, searchQuery])

  return (
    <div
      className="min-h-screen bg-[#fcfaf8] selection:bg-emerald-200 selection:text-emerald-900"
      dir="ltr"
      lang="en"
    >
      <Suspense fallback={null}>
        <WikiSearchSync setSearchQuery={setSearchQuery} />
      </Suspense>
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-teal-50 border-b border-emerald-100/50 py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-emerald-100/80 text-emerald-800 text-xs font-bold px-3 py-1.5 rounded-full border border-emerald-200/60">
            <BookOpen className="h-3.5 w-3.5 text-emerald-700" />
            <span>Jaliz Houseplant Encyclopedia</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Houseplant Care Encyclopedia & Toxicity Guide
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            Science-backed care sheets for {plants.length} popular indoor plants: watering
            frequencies, ideal window placement, soil mixes, pet safety for cats & dogs, and instant
            troubleshooting.
          </p>

          <div className="pt-2 max-w-xl mx-auto">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search plant name (e.g., Pothos, Monstera, Pet-Safe)..."
                className="w-full bg-white border border-slate-200 rounded-2xl py-3.5 ps-4 pe-11 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 shadow-sm"
              />
              <Search className="absolute end-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
              <Link
                href="/en/plant-finder"
                className="inline-flex items-center gap-1.5 rounded-full bg-white border border-emerald-200 px-3.5 py-1.5 text-xs font-bold text-emerald-700 hover:bg-emerald-50 shadow-xs transition-colors"
              >
                <span>Not sure which plant fits your room? Take the Plant Finder Quiz</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/wiki"
                className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 hover:bg-slate-200 px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors"
              >
                نسخه فارسی دانشنامه
              </Link>
            </div>
          </div>
        </div>
      </section>

      <main className="container mx-auto px-4 py-8 max-w-6xl space-y-8">
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between border-b border-slate-200/60 pb-6">
          <div className="flex flex-wrap gap-2 w-full sm:w-auto items-center">
            <span className="text-xs font-bold text-slate-500 flex items-center gap-1 pe-1">
              <Filter className="h-3.5 w-3.5" />
              Filter:
            </span>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => setActiveCategory(cat.key)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                  activeCategory === cat.key
                    ? "bg-emerald-600 border-emerald-600 text-white shadow-sm"
                    : "bg-white border-slate-200 text-slate-600 hover:border-emerald-300 hover:text-emerald-700"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
          <div className="text-xs text-slate-400 font-medium">
            Showing {filteredPlants.length} of {plants.length} species
          </div>
        </div>

        {filteredPlants.length === 0 ? (
          <div className="text-center py-14 bg-white rounded-3xl border border-slate-200 p-8 space-y-3">
            <Leaf className="h-8 w-8 text-emerald-600 mx-auto" />
            <h3 className="text-lg font-bold text-slate-800">No matching houseplants found</h3>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSearchQuery("")
                setActiveCategory("all")
              }}
              className="rounded-xl"
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPlants.map((plant) => {
              const href = `/en/wiki/${plant.enSlug}`
              return (
                <Card
                  key={plant.enSlug}
                  className="group overflow-hidden rounded-3xl border-slate-200/70 bg-white hover:border-emerald-300 hover:shadow-xl transition-all flex flex-col"
                >
                  <Link href={href} className="block relative h-48 bg-emerald-50 overflow-hidden">
                    <img
                      src={plant.coverImage}
                      alt={`${plant.en.titleName} houseplant guide`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <span className="absolute top-3 start-3 bg-white/95 text-slate-800 text-[10px] font-bold px-2.5 py-1 rounded-full shadow-xs">
                      {plant.en.difficulty}
                    </span>
                  </Link>

                  <CardContent className="p-5 flex flex-col grow justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h2 className="text-base font-black text-slate-900 group-hover:text-emerald-700 transition-colors">
                            <Link href={href}>{plant.en.titleName}</Link>
                          </h2>
                          <p className="text-[11px] text-slate-400 italic">
                            {plant.scientificName}
                          </p>
                        </div>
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
                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {plant.en.description}
                      </p>
                    </div>

                    <div className="space-y-3 pt-2 border-t border-slate-100">
                      <div className="flex items-center justify-between text-[11px] text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <Droplets className="h-3.5 w-3.5 text-sky-500" />
                          Every {plant.care.watering.defaultIntervalDays}d
                        </span>
                        <span className="inline-flex items-center gap-1 truncate max-w-[160px]">
                          <Sun className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                          {plant.en.lightLevel}
                        </span>
                      </div>
                      <Button
                        asChild
                        variant="ghost"
                        size="sm"
                        className="w-full justify-between text-emerald-700 hover:bg-emerald-50 rounded-xl font-bold text-xs"
                      >
                        <Link href={href}>
                          <span>Read Full Care Sheet</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}

        <section className="rounded-3xl border border-emerald-200/70 bg-white p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
          <div className="space-y-1">
            <h2 className="text-base font-black text-slate-900 flex items-center gap-2">
              <Sprout className="h-4 w-4 text-emerald-600" />
              Leaves turning yellow or spotted?
            </h2>
            <p className="text-xs text-slate-500">
              Upload a quick photo of any sick leaf to get an instant free AI diagnosis and recovery plan.
            </p>
          </div>
          <Button asChild size="sm" className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shrink-0">
            <Link href="/en/diagnose">Free AI Leaf Diagnosis →</Link>
          </Button>
        </section>
      </main>
    </div>
  )
}
