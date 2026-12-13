"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { Header } from "@/components/Header"
import type { WikiPlant } from "@/lib/wikiData"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Sparkles,
  Sun,
  Droplets,
  ShieldCheck,
  ShieldAlert,
  ArrowLeft,
  RotateCcw,
  Leaf,
  BookOpen,
  Calendar,
  Store,
  Stethoscope,
} from "lucide-react"

type LightFilter = "all" | "low" | "medium" | "bright"
type CareFilter = "all" | "easy" | "moderate"
type PetFilter = "any" | "pet-safe"
type StyleFilter = "all" | "flowering" | "trailing" | "hardy"

interface PlantFinderClientProps {
  plants: WikiPlant[]
}

function scorePlant(
  plant: WikiPlant,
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
  const lightLevel = plant.care.light.level
  const tagsJoined = `${plant.tags.join(" ")} ${plant.category || ""}`

  // Light evaluation
  const isLowLightPlant =
    plant.tags.includes("کم نور") ||
    lightLevel.includes("کم") ||
    lightLevel.includes("سایه")
  const isBrightPlant =
    lightLevel.includes("زیاد") ||
    lightLevel.includes("آفتاب") ||
    plant.tags.includes("نور زیاد") ||
    plant.tags.includes("آفتاب دوست") ||
    plant.tags.includes("پرنور")

  if (light === "low") {
    if (isLowLightPlant) {
      score += 30
      reasons.push("سازگار با نور کم آپارتمان")
    } else if (isBrightPlant && !lightLevel.includes("متوسط")) {
      return { match: false, score: 0, reasons: [] }
    }
  } else if (light === "medium") {
    if (lightLevel.includes("متوسط") || !lightLevel.includes("مستقیم")) {
      score += 25
      reasons.push("ایده‌آل برای نور غیرمستقیم")
    } else {
      score += 10
    }
  } else if (light === "bright") {
    if (isBrightPlant || lightLevel.includes("روشن")) {
      score += 30
      reasons.push("عاشق فضاهای پرنور")
    } else {
      score += 10
    }
  }

  // Care / difficulty evaluation
  if (care === "easy") {
    if (plant.difficulty === "آسان" || plant.care.watering.defaultIntervalDays >= 7) {
      score += 25
      reasons.push(`مناسب تازه‌کارها (آبیاری هر ${plant.care.watering.defaultIntervalDays} روز)`)
    } else {
      return { match: false, score: 0, reasons: [] }
    }
  } else if (care === "moderate") {
    score += plant.difficulty === "متوسط" ? 20 : 15
    reasons.push(`سطح نگهداری ${plant.difficulty}`)
  }

  // Style evaluation
  if (style === "flowering") {
    const isFlowering =
      tagsJoined.includes("گلدار") || tagsJoined.includes("برگ رنگی")
    if (!isFlowering) return { match: false, score: 0, reasons: [] }
    score += 20
    reasons.push("تنوع گل یا برگ رنگی")
  } else if (style === "trailing") {
    const isTrailing =
      tagsJoined.includes("رونده") || tagsJoined.includes("آویز")
    if (!isTrailing) return { match: false, score: 0, reasons: [] }
    score += 20
    reasons.push("فرم رونده و آویز")
  } else if (style === "hardy") {
    const isHardy =
      tagsJoined.includes("مقاوم") ||
      tagsJoined.includes("تصفیه") ||
      plant.difficulty === "آسان"
    if (!isHardy) return { match: false, score: 0, reasons: [] }
    score += 20
    reasons.push("مقاوم و کم‌توقع")
  }

  if (!plant.care.petSafety.isToxic) {
    reasons.push("بی‌خطر برای حیوانات خانگی")
    if (pet === "pet-safe") score += 15
  }

  return { match: true, score: Math.min(99, score), reasons }
}

export function PlantFinderClient({ plants }: PlantFinderClientProps) {
  const [light, setLight] = useState<LightFilter>("all")
  const [care, setCare] = useState<CareFilter>("all")
  const [pet, setPet] = useState<PetFilter>("any")
  const [style, setStyle] = useState<StyleFilter>("all")

  const matchedPlants = useMemo(() => {
    return plants
      .map((plant) => ({
        plant,
        evalResult: scorePlant(plant, light, care, pet, style),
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
      dir="rtl"
    >
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-teal-50 border-b border-emerald-100/60 py-10 md:py-14">
        <div className="container mx-auto px-4 max-w-5xl text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-emerald-100/80 text-emerald-800 text-xs font-bold px-3.5 py-1.5 rounded-full border border-emerald-200/60">
            <Sparkles className="h-3.5 w-3.5 text-emerald-700" />
            <span>راهنمای تعاملی انتخاب گیاه آپارتمانی</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-black text-slate-900 leading-tight">
            انتخاب هوشمند گیاه مناسب خانه شما
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            شرایط نور، زمان رسیدگی و حضور حیوان خانگی در منزل را انتخاب کنید تا از بین{" "}
            {plants.length} گونه محبوب دانشنامه جالیز، سازگارترین گیاهان با برنامه آبیاری
            دقیق به شما پیشنهاد شوند.
          </p>
        </div>
      </section>

      <main className="container mx-auto px-4 py-8 max-w-6xl space-y-8">
        {/* Quiz Filters Panel */}
        <section
          aria-label="فیلترهای انتخاب گیاه مناسب"
          className="rounded-3xl bg-white border border-emerald-100 shadow-sm p-5 md:p-7 space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2">
              <Leaf className="h-5 w-5 text-emerald-600" />
              <h2 className="text-base md:text-lg font-bold text-slate-800">
                شرایط محیط زندگی خود را مشخص کنید
              </h2>
            </div>
            {hasActiveFilters && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={resetFilters}
                className="rounded-xl text-xs gap-1.5 border-slate-200 text-slate-600 hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                پاک کردن فیلترها
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Light Filter */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Sun className="h-4 w-4 text-amber-500" />
                ۱. میزان نور محیط شما
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { key: "all", label: "همه حالت‌ها" },
                  { key: "low", label: "کم‌نور / شمالی" },
                  { key: "medium", label: "متوسط غیرمستقیم" },
                  { key: "bright", label: "پرنور / آفتابی" },
                ].map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setLight(opt.key as LightFilter)}
                    className={`px-2.5 py-2 rounded-xl text-xs font-semibold border transition-all text-center ${
                      light === opt.key
                        ? "bg-emerald-600 border-emerald-600 text-white shadow-xs"
                        : "bg-slate-50 border-slate-200 text-slate-600 hover:border-emerald-300"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Difficulty / Time */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Droplets className="h-4 w-4 text-sky-500" />
                ۲. زمان رسیدگی و تجربه
              </label>
              <div className="grid grid-cols-1 gap-1.5">
                {[
                  { key: "all", label: "فرقی ندارد (همه سطوح)" },
                  { key: "easy", label: "تازه‌کار / پرمشغله (مقاوم و کم‌آب)" },
                  { key: "moderate", label: "آماده مراقبت منظم" },
                ].map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setCare(opt.key as CareFilter)}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-all text-start ${
                      care === opt.key
                        ? "bg-emerald-600 border-emerald-600 text-white shadow-xs"
                        : "bg-slate-50 border-slate-200 text-slate-600 hover:border-emerald-300"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Pet Safety */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                ۳. حیوان خانگی یا کودک؟
              </label>
              <div className="grid grid-cols-1 gap-1.5">
                {[
                  { key: "any", label: "محدودیتی نیست (همه گیاهان)" },
                  { key: "pet-safe", label: "حتماً غیرسمی و امن برای گربه/سگ" },
                ].map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setPet(opt.key as PetFilter)}
                    className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all text-start ${
                      pet === opt.key
                        ? "bg-emerald-600 border-emerald-600 text-white shadow-xs"
                        : "bg-slate-50 border-slate-200 text-slate-600 hover:border-emerald-300"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Style */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-purple-500" />
                ۴. سبک ظاهری دلخواه
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { key: "all", label: "همه سبک‌ها" },
                  { key: "hardy", label: "مقاوم و تصفیه هوا" },
                  { key: "flowering", label: "گلدار و برگ‌رنگی" },
                  { key: "trailing", label: "رونده و آویز" },
                ].map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setStyle(opt.key as StyleFilter)}
                    className={`px-2.5 py-2 rounded-xl text-xs font-semibold border transition-all text-center ${
                      style === opt.key
                        ? "bg-emerald-600 border-emerald-600 text-white shadow-xs"
                        : "bg-slate-50 border-slate-200 text-slate-600 hover:border-emerald-300"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 text-xs text-slate-500">
            <span>
              <strong className="text-emerald-700">{matchedPlants.length}</strong> گیاه متناسب با
              شرایط شما پیدا شد
            </span>
            <Link
              href="/wiki"
              className="text-emerald-700 hover:underline font-semibold inline-flex items-center gap-1"
            >
              مشاهده کل دانشنامه ({plants.length} گیاه)
              <ArrowLeft className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>

        {/* Results Grid */}
        {matchedPlants.length === 0 ? (
          <div className="rounded-3xl bg-white border border-slate-200 p-8 text-center space-y-3">
            <p className="text-base font-bold text-slate-800">
              ترکیب فیلترهای انتخابی بسیار محدود است
            </p>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              بسیاری از گونه‌های گلدار یا رونده به نور متوسط تا زیاد نیاز دارند. فیلتر سبک یا
              نور را تغییر دهید تا بهترین گزینه‌ها نمایش داده شوند.
            </p>
            <Button onClick={resetFilters} size="sm" className="rounded-xl bg-emerald-600">
              نمایش همه گیاهان
            </Button>
          </div>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {matchedPlants.map(({ plant, evalResult }) => {
              const plantHref = `/wiki/${encodeURIComponent(plant.slug)}`
              const addHref = `/plants/new?name=${encodeURIComponent(plant.nameFa)}&interval=${plant.care.watering.defaultIntervalDays}&light=${encodeURIComponent(plant.care.light.level)}`
              const buyHref = `/marketplace?query=${encodeURIComponent(plant.nameFa)}`

              return (
                <Card
                  key={plant.slug}
                  className="overflow-hidden border-slate-200/70 bg-white rounded-3xl flex flex-col hover:border-emerald-300 hover:shadow-md transition-all"
                >
                  <Link href={plantHref} className="block relative h-44 bg-emerald-50 overflow-hidden">
                    <img
                      src={plant.coverImage}
                      alt={`${plant.nameFa} - ${plant.nameEn}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <span className="absolute top-3 start-3 bg-emerald-700/90 text-white text-[11px] font-bold px-2.5 py-1 rounded-full">
                      {evalResult.score}٪ تطابق
                    </span>
                  </Link>

                  <CardContent className="p-5 flex flex-col grow justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <Link href={plantHref} className="hover:text-emerald-700 transition-colors">
                          <h3 className="text-base font-black text-slate-900">{plant.nameFa}</h3>
                        </Link>
                        {plant.care.petSafety.isToxic ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full shrink-0">
                            <ShieldAlert className="h-3 w-3" />
                            دور از حیوان
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full shrink-0">
                            <ShieldCheck className="h-3 w-3" />
                            امن خانگی
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                        {plant.description}
                      </p>

                      {evalResult.reasons.length > 0 && (
                        <div className="flex flex-wrap gap-1 pt-1">
                          {evalResult.reasons.slice(0, 3).map((r) => (
                            <span
                              key={r}
                              className="text-[10px] font-semibold bg-emerald-50/80 text-emerald-800 px-2 py-0.5 rounded-lg border border-emerald-100"
                            >
                              {r}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="flex items-center gap-4 text-[11px] text-slate-600 pt-1">
                        <span className="inline-flex items-center gap-1">
                          <Droplets className="h-3.5 w-3.5 text-sky-500" />
                          هر {plant.care.watering.defaultIntervalDays} روز
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Sun className="h-3.5 w-3.5 text-amber-500" />
                          {plant.difficulty}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-1.5 pt-2 border-t border-slate-100">
                      <Link
                        href={plantHref}
                        className="inline-flex items-center justify-center gap-1 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white py-2 px-2 text-[11px] font-bold transition-colors"
                      >
                        <BookOpen className="h-3 w-3" />
                        شناسنامه
                      </Link>
                      <Link
                        href={addHref}
                        rel="nofollow"
                        className="inline-flex items-center justify-center gap-1 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 py-2 px-2 text-[11px] font-bold transition-colors"
                      >
                        <Calendar className="h-3 w-3" />
                        یادآور
                      </Link>
                      <Link
                        href={buyHref}
                        rel="nofollow"
                        className="inline-flex items-center justify-center gap-1 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 py-2 px-2 text-[11px] font-bold transition-colors"
                      >
                        <Store className="h-3 w-3" />
                        بازارچه
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </section>
        )}

        {/* SEO Guide & FAQ Section */}
        <section className="rounded-3xl bg-white border border-slate-200/70 p-6 md:p-8 space-y-6">
          <div className="space-y-2">
            <h2 className="text-lg md:text-xl font-black text-slate-900">
              راهنمای انتخاب بهترین گیاه آپارتمانی بر اساس شرایط خانه
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              موفقیت در نگهداری گل و گیاه بیش از آنکه به کود یا تجربه وابسته باشد، به تطبیق گیاه با
              میزان نور واقعی منزل بستگی دارد. برای اتاق‌های کم‌نور و راهروها گونه‌هایی مثل{" "}
              <Link href="/wiki/%D8%B3%D8%A7%D9%86%D8%B3%D9%88%D8%B1%DB%8C%D8%A7" className="text-emerald-700 underline font-semibold">
                سانسوریا
              </Link>
              ،{" "}
              <Link href="/wiki/%D8%B2%D8%A7%D9%85%DB%8C%D9%81%D9%88%D9%84%DB%8C%D8%A7" className="text-emerald-700 underline font-semibold">
                زامیفولیا
              </Link>{" "}
              و{" "}
              <Link href="/wiki/%D8%A8%D8%B1%DA%AF-%D8%B9%D8%A8%D8%A7%DB%8C%DB%8C" className="text-emerald-700 underline font-semibold">
                برگ عبایی
              </Link>{" "}
              بهترین دوام را دارند. اگر کنار پنجره پرنور دارید، گونه‌هایی مثل{" "}
              <Link href="/wiki/%D8%A8%D8%B1%DA%AF-%D8%A7%D9%86%D8%AC%DB%8C%D8%B1%DB%8C" className="text-emerald-700 underline font-semibold">
                گل برگ انجیری (مانسترا)
              </Link>{" "}
              یا{" "}
              <Link href="/wiki/%DA%A9%D8%A7%D9%84%D8%A7%D9%86%DA%A9%D9%88%D8%A6%D9%87" className="text-emerald-700 underline font-semibold">
                گل کالانکوئه
              </Link>{" "}
              رشدی چشم‌گیر خواهند داشت.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="rounded-2xl bg-slate-50 p-4 space-y-1.5 border border-slate-100">
              <h3 className="text-sm font-bold text-slate-900">
                کم‌نورترین و مقاوم‌ترین گیاهان آپارتمانی کدام‌اند؟
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                سانسوریا، زامیفولیا، برگ عبایی، پتوس سبز و آگلونما سبز حتی در فاصله چند متری از
                پنجره و با آبیاری هر ۱۰ تا ۱۴ روز کاملاً شاداب می‌مانند.
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 space-y-1.5 border border-slate-100">
              <h3 className="text-sm font-bold text-slate-900">
                چه گیاهانی برای سگ، گربه و کودک کاملاً بی‌خطرند؟
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                پپرومیا قاشقی، گندمی، برگ عبایی، گل کالاتیا، نخل مرداب و ارکیده فالانوپسیس غیرسمی
                و مناسب خانه‌های دارای حیوان خانگی هستند.
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 space-y-1.5 border border-slate-100">
              <h3 className="text-sm font-bold text-slate-900">
                گیاه فعلی من دچار مشکل شده، از کجا تشخیص بدهم؟
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                می‌توانید از ابزار{" "}
                <Link href="/plants/diagnose" className="text-emerald-700 font-bold underline">
                  تشخیص بیماری گیاه با هوش مصنوعی
                </Link>{" "}
                عکس بگیرید یا راهنماهای{" "}
                <Link href="/blog" className="text-emerald-700 font-bold underline">
                  وبلاگ تخصصی جالیز
                </Link>{" "}
                را ببینید.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <span className="text-xs text-slate-500">
              ابزارهای تکمیلی مراقبت از گیاهان جالیز:
            </span>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/plants/diagnose"
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 px-3 py-2 text-xs font-bold transition-colors"
              >
                <Stethoscope className="h-3.5 w-3.5" />
                تشخیص بیماری با عکس
              </Link>
              <Link
                href="/wiki"
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 px-3 py-2 text-xs font-bold transition-colors"
              >
                <BookOpen className="h-3.5 w-3.5" />
                دانشنامه کامل گیاهان
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
