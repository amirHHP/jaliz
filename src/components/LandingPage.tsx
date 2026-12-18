"use client"

import { useCallback, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  Camera,
  CloudSun,
  Sprout,
  Sparkles,
  UserPlus,
  ChevronRight,
  ChevronLeft,
  Globe,
  BookOpen,
  Store,
  Droplets,
} from "lucide-react"
import { useLanguage } from "@/components/LanguageProvider"

const SWIPE_THRESHOLD = 48

export function LandingPage() {
  const { t, language, setLanguage } = useLanguage()
  const [currentSlide, setCurrentSlide] = useState(0)
  const touchStartX = useRef<number | null>(null)
  const touchDeltaX = useRef(0)

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "fa" : "en")
  }

  const slides = [
    {
      id: "welcome",
      content: (
        <div className="flex flex-col items-center text-center px-6 w-full max-w-md mx-auto">
          <Image
            src="/logo-vertical.jpg"
            alt="جالیز - دستیار هوشمند گیاهان آپارتمانی شما"
            width={288}
            height={288}
            priority
            sizes="(max-width: 640px) 256px, 288px"
            className="w-64 h-64 sm:w-72 sm:h-72 object-contain mb-6 drop-shadow-xl animate-in fade-in zoom-in-95 duration-500"
          />
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-2">
            {t("app_title")}
          </p>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 mb-3 leading-snug">
            {language === "fa"
              ? "دستیار هوشمند مراقبت از گیاهان آپارتمانی"
              : t("landing_hero_title")}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {language === "fa"
              ? "دیگه نگران خشک شدن گیاهت نباش؛ جالیز با تشخیص بیماری با عکس، یادآور آبیاری و دانشنامه تخصصی کنارته."
              : t("landing_hero_subtitle")}
          </p>
        </div>
      ),
    },
    {
      id: "reminders",
      content: (
        <div className="flex flex-col items-center text-center px-6 w-full max-w-md mx-auto">
          <div className="w-36 h-36 rounded-3xl bg-gradient-to-br from-sky-100 to-emerald-100 flex items-center justify-center mb-8 shadow-inner">
            <CloudSun className="w-16 h-16 text-sky-600" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 mb-3">
            {t("landing_feature_1_title")}
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            {t("landing_feature_1_desc")}
          </p>
        </div>
      ),
    },
    {
      id: "diagnose",
      content: (
        <div className="flex flex-col items-center text-center px-6 w-full max-w-md mx-auto">
          <div className="w-36 h-36 rounded-3xl bg-gradient-to-br from-amber-100 to-emerald-100 flex items-center justify-center mb-8 shadow-inner relative">
            <Camera className="w-14 h-14 text-emerald-700" />
            <span className="absolute -top-1 -end-1 h-9 w-9 rounded-full bg-amber-400 text-white flex items-center justify-center shadow-md">
              <Sparkles className="w-4 h-4" />
            </span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 mb-3">
            {t("landing_slide_diag_title")}
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            {t("landing_slide_diag_desc")}
          </p>
        </div>
      ),
    },
    {
      id: "cta",
      content: (
        <div className="flex flex-col items-center text-center px-6 w-full max-w-md mx-auto">
          <div className="w-full rounded-[2rem] border border-emerald-100 bg-white/90 backdrop-blur-sm shadow-[0_20px_50px_-12px_rgba(16,185,129,0.18)] p-7 sm:p-8">
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 mx-auto flex items-center justify-center mb-5 border border-emerald-100">
              <Sparkles className="w-7 h-7 text-emerald-600" />
            </div>
            <h2 className="text-2xl font-black tracking-tight text-slate-900 mb-2">
              {t("landing_final_cta_title")}
            </h2>
            <p className="text-sm text-slate-600 mb-7 leading-relaxed">
              {t("landing_final_cta_subtitle")}
            </p>
            <div className="flex flex-col gap-3">
              <Link
                href="/plants/diagnose"
                prefetch={false}
                className="inline-flex justify-center items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-5 py-4 text-sm font-bold shadow-lg shadow-emerald-600/25 transition-transform w-full hover:scale-[1.02] active:scale-[0.99]"
              >
                <Camera className="h-5 w-5" />
                {t("landing_cta_diagnose")}
              </Link>
              <Link
                href="/register"
                rel="nofollow"
                className="inline-flex justify-center items-center gap-2 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 px-5 py-3.5 text-sm font-semibold transition-all w-full"
              >
                <UserPlus className="h-4 w-4 text-emerald-600" />
                {t("landing_cta_register_plant")}
              </Link>
              <Link
                href="/login"
                rel="nofollow"
                className="text-xs text-slate-400 hover:text-slate-600 transition-colors py-1"
              >
                {t("landing_cta_login_hint")}
              </Link>

              <div className="pt-3 border-t border-slate-100 w-full text-center">
                <div className="flex items-center justify-center gap-3 sm:gap-4 text-xs font-semibold text-emerald-700 mb-2">
                  <Link href="/wiki" className="hover:underline">
                    {language === "fa" ? "دانشنامه گیاهان" : "Encyclopedia"}
                  </Link>
                  <span className="text-slate-300">•</span>
                  <Link href="/blog" className="hover:underline">
                    {language === "fa" ? "وبلاگ نگهداری" : "Care Blog"}
                  </Link>
                  <span className="text-slate-300">•</span>
                  <Link href="/marketplace" className="hover:underline">
                    {language === "fa" ? "بازارچه بذر و گیاه" : "Marketplace"}
                  </Link>
                </div>
                <div className="flex flex-wrap justify-center gap-x-2 gap-y-1 text-[11px] text-slate-500">
                  <Link href="/blog/راهنمای-آبیاری-گیاهان-آپارتمانی" className="hover:text-emerald-700 hover:underline">
                    {language === "fa" ? "راهنمای آبیاری" : "Watering"}
                  </Link>
                  <span>·</span>
                  <Link href="/blog/نگهداری-سانسوریا" className="hover:text-emerald-700 hover:underline">
                    {language === "fa" ? "نگهداری سانسوریا" : "Snake Plant"}
                  </Link>
                  <span>·</span>
                  <Link href="/blog/نگهداری-پتوس" className="hover:text-emerald-700 hover:underline">
                    {language === "fa" ? "نگهداری پتوس" : "Pothos"}
                  </Link>
                  <span>·</span>
                  <Link href="/blog/علت-زرد-شدن-برگ-گیاهان" className="hover:text-emerald-700 hover:underline">
                    {language === "fa" ? "زرد شدن برگ" : "Yellow Leaves"}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
    },
  ]

  const totalSlides = slides.length
  const isLastSlide = currentSlide === totalSlides - 1
  const isRtl = language === "fa"

  const goTo = useCallback(
    (index: number) => {
      setCurrentSlide(Math.max(0, Math.min(totalSlides - 1, index)))
    },
    [totalSlides],
  )

  const handleNext = () => {
    if (!isLastSlide) goTo(currentSlide + 1)
  }

  const handlePrev = () => {
    if (currentSlide > 0) goTo(currentSlide - 1)
  }

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null
    touchDeltaX.current = 0
  }

  const onTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current == null) return
    touchDeltaX.current = (e.touches[0]?.clientX ?? touchStartX.current) - touchStartX.current
  }

  const onTouchEnd = () => {
    const dx = touchDeltaX.current
    touchStartX.current = null
    touchDeltaX.current = 0
    if (Math.abs(dx) < SWIPE_THRESHOLD) return
    // In RTL, swipe direction feels mirrored for "next"
    const goingNext = isRtl ? dx > 0 : dx < 0
    if (goingNext) handleNext()
    else handlePrev()
  }

  const arrowRightIcon = isRtl ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />
  const arrowLeftIcon = isRtl ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />

  return (
    <div
      className="min-h-screen w-full -mb-16 md:mb-0 bg-gradient-to-b from-emerald-50 via-white to-teal-50/40 flex flex-col relative selection:bg-emerald-200 selection:text-emerald-900 overflow-x-hidden"
    >
      <section
        className="min-h-[86dvh] w-full flex flex-col relative overflow-hidden"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div className="pointer-events-none absolute -top-32 -end-32 h-96 w-96 rounded-full bg-lime-200/30 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 -start-32 h-96 w-96 rounded-full bg-teal-200/25 blur-3xl" />

        <div className="flex-none p-4 sm:p-6 flex justify-between items-center relative z-10">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-emerald-700 flex items-center justify-center text-white shadow-sm">
                <Sprout className="w-4 h-4" />
              </div>
              <span className="font-bold text-slate-800 tracking-tight">{t("app_title")}</span>
            </div>
            <nav aria-label="Primary navigation" className="flex items-center gap-0.5 sm:gap-2 me-1">
              <Link
                href="/wiki"
                className="text-[11px] sm:text-xs font-semibold text-slate-600 hover:text-emerald-700 transition-colors px-2 sm:px-2.5 py-1 rounded-full hover:bg-white/60"
              >
                {language === "fa" ? "دانشنامه" : "Wiki"}
              </Link>
              <Link
                href="/blog"
                className="text-[11px] sm:text-xs font-semibold text-slate-600 hover:text-emerald-700 transition-colors px-2 sm:px-2.5 py-1 rounded-full hover:bg-white/60"
              >
                {language === "fa" ? "وبلاگ" : "Blog"}
              </Link>
              <Link
                href="/marketplace"
                className="text-[11px] sm:text-xs font-semibold text-slate-600 hover:text-emerald-700 transition-colors px-2 sm:px-2.5 py-1 rounded-full hover:bg-white/60"
              >
                {language === "fa" ? "بازارچه" : "Market"}
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLanguage}
              className="flex items-center justify-center h-8 w-8 rounded-full text-slate-500 hover:text-emerald-700 bg-white/40 hover:bg-white/70 backdrop-blur-sm transition-colors"
              title={language === "en" ? "فارسی" : "English"}
              aria-label={language === "en" ? "فارسی" : "English"}
            >
              <Globe className="h-4 w-4" />
            </button>
            {!isLastSlide && (
              <button
                type="button"
                onClick={() => goTo(totalSlides - 1)}
                className="text-sm font-semibold text-slate-500 hover:text-slate-800 transition-colors px-3 py-1 bg-white/40 hover:bg-white/70 backdrop-blur-sm rounded-full"
              >
                {t("landing_skip")}
              </button>
            )}
            {isLastSlide && (
              <Link
                href="/login"
                rel="nofollow"
                className="text-xs font-medium text-slate-400 hover:text-slate-600 transition-colors px-2 py-1"
              >
                {t("landing_cta_secondary")}
              </Link>
            )}
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center relative z-10 w-full min-h-[380px]">
          <div className="w-full relative h-full min-h-[360px] flex items-center">
            {slides.map((slide, idx) => (
              <div
                key={slide.id}
                className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ease-out w-full
                  ${idx === currentSlide ? "opacity-100 translate-x-0" : "opacity-0 pointer-events-none"}
                  ${idx < currentSlide ? (isRtl ? "translate-x-10" : "-translate-x-10") : ""}
                  ${idx > currentSlide ? (isRtl ? "-translate-x-10" : "translate-x-10") : ""}
                `}
                aria-hidden={idx !== currentSlide}
              >
                {slide.content}
              </div>
            ))}
          </div>
        </div>

        <div className="flex-none p-6 pb-8 flex flex-col gap-6 relative z-10">
          <div className="flex justify-center gap-2.5" role="tablist" aria-label="Onboarding slides">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={idx === currentSlide}
                onClick={() => goTo(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  idx === currentSlide ? "w-8 bg-emerald-600" : "w-2.5 bg-emerald-200 hover:bg-emerald-300"
                }`}
                aria-label={`${idx + 1}`}
              />
            ))}
          </div>

          {!isLastSlide ? (
            <div className="flex justify-between items-center min-h-[56px] px-1 max-w-md w-full mx-auto">
              {currentSlide > 0 ? (
                <button
                  type="button"
                  onClick={handlePrev}
                  className="w-14 h-14 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center text-slate-600 hover:bg-slate-50 hover:scale-105 transition-all"
                  aria-label={t("landing_prev")}
                >
                  {arrowLeftIcon}
                </button>
              ) : (
                <div className="w-14 h-14" />
              )}

              <button
                type="button"
                onClick={handleNext}
                className="flex items-center justify-center gap-2 px-8 h-14 rounded-full bg-emerald-600 text-white font-bold text-lg shadow-lg hover:bg-emerald-700 hover:scale-105 transition-all shadow-emerald-600/20"
              >
                {t("landing_next")}
                {arrowRightIcon}
              </button>
            </div>
          ) : (
            <p className="text-center text-[11px] text-slate-400 max-w-xs mx-auto leading-relaxed">
              {t("landing_cta_footer_note")}
            </p>
          )}
        </div>
      </section>

      {/* Crawl-friendly & user-helpful discovery sections below the hero fold */}
      <section className="w-full border-t border-emerald-100/70 bg-white/80 py-12 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto space-y-12">
          {/* Core Services */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <Link
              href="/plants/diagnose"
              className="group rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all space-y-2.5"
            >
              <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <Camera className="w-5 h-5" />
              </div>
              <h2 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                {language === "fa" ? "تشخیص بیماری و آفت گیاه با عکس" : "AI Plant Disease Diagnosis"}
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                {language === "fa"
                  ? "عکس برگ آسیب‌دیده را آپلود کنید تا هوش مصنوعی علت زردی، لکه یا آفت و روش درمان قطعی را فوری اعلام کند."
                  : "Upload a leaf photo to detect pests, diseases, and watering stress in seconds."}
              </p>
            </Link>

            <Link
              href="/wiki"
              className="group rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all space-y-2.5"
            >
              <div className="w-11 h-11 rounded-2xl bg-sky-50 text-sky-700 flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <h2 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                {language === "fa" ? "دانشنامه تخصصی گیاهان آپارتمانی" : "Houseplant Encyclopedia"}
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                {language === "fa"
                  ? "شناسنامه کامل محبوب‌ترین گیاهان: دوره آبیاری، نور مناسب، ترکیب خاک، سمیت برای حیوانات خانگی و رفع مشکلات."
                  : "Complete species profiles with watering intervals, light needs, soil mix, and pet safety."}
              </p>
            </Link>

            <Link
              href="/marketplace"
              className="group rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all space-y-2.5"
            >
              <div className="w-11 h-11 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center">
                <Store className="w-5 h-5" />
              </div>
              <h2 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                {language === "fa" ? "بازارچه خرید و فروش گیاه و بذر" : "Plants & Seeds Marketplace"}
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                {language === "fa"
                  ? "خرید، فروش و تبادل قلمه، گیاه آپارتمانی، بذر و ابزار باغبانی بدون واسطه همراه با پرداخت امن."
                  : "Buy, sell, or swap seeds, cuttings, houseplants, and tools directly with growers."}
              </p>
            </Link>
          </div>

          {/* Popular Encyclopedia Species */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <Droplets className="w-5 h-5 text-emerald-600" />
                <span>{language === "fa" ? "محبوب‌ترین گیاهان در دانشنامه جالیز" : "Popular Species Guides"}</span>
              </h2>
              <div className="flex items-center gap-4">
                <Link href="/plants/finder" className="text-xs font-bold text-teal-700 hover:underline">
                  {language === "fa" ? "تست انتخاب گیاه مناسب ←" : "Plant Finder Quiz →"}
                </Link>
                <Link href="/wiki" className="text-xs font-bold text-emerald-700 hover:underline">
                  {language === "fa" ? "مشاهده همه گیاهان ←" : "Browse all →"}
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 text-xs font-semibold">
              {[
                { slug: "سانسوریا", label: "سانسوریا (شمشیری)" },
                { slug: "پتوس", label: "پتوس (پوتوس)" },
                { slug: "زامیفولیا", label: "زامیفولیا" },
                { slug: "برگ-انجیری", label: "برگ انجیری (مانسترا)" },
                { slug: "بنجامین", label: "گل بنجامین" },
                { slug: "اسپاتی-فیلوم", label: "اسپاتی فیلوم" },
              ].map((item) => (
                <Link
                  key={item.slug}
                  href={`/wiki/${encodeURIComponent(item.slug)}`}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-emerald-50 hover:border-emerald-300 px-3 py-3 text-center text-slate-700 hover:text-emerald-800 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Pillar Blog Guides */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-black text-slate-900">
                {language === "fa" ? "مقالات پربازدید نگهداری و درمان گیاهان" : "Essential Care Guides"}
              </h2>
              <Link href="/blog" className="text-xs font-bold text-emerald-700 hover:underline">
                {language === "fa" ? "همه مقالات وبلاگ ←" : "All blog posts →"}
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              <Link href="/blog/راهنمای-آبیاری-گیاهان-آپارتمانی" className="rounded-2xl border border-slate-200 p-4 hover:border-emerald-300 hover:bg-emerald-50/40 transition-colors">
                <strong className="block text-slate-900 mb-1">اصول آبیاری گیاهان آپارتمانی</strong>
                <span className="text-slate-500">جلوگیری از پوسیدگی ریشه و تشخیص تشنگی واقعی</span>
              </Link>
              <Link href="/blog/علت-زرد-شدن-برگ-گیاهان" className="rounded-2xl border border-slate-200 p-4 hover:border-emerald-300 hover:bg-emerald-50/40 transition-colors">
                <strong className="block text-slate-900 mb-1">علت زرد شدن برگ گیاهان</strong>
                <span className="text-slate-500">عیب‌یابی فوری زردی برگ‌های پایینی و بالایی</span>
              </Link>
              <Link href="/blog/گیاهان-آپارتمانی-نور-کم" className="rounded-2xl border border-slate-200 p-4 hover:border-emerald-300 hover:bg-emerald-50/40 transition-colors">
                <strong className="block text-slate-900 mb-1">گیاهان مقاوم به نور کم</strong>
                <span className="text-slate-500">بهترین گونه‌ها برای آپارتمان و فضای کم‌نور</span>
              </Link>
              <Link href="/blog/درمان-شپشک-آردآلود" className="rounded-2xl border border-slate-200 p-4 hover:border-emerald-300 hover:bg-emerald-50/40 transition-colors">
                <strong className="block text-slate-900 mb-1">درمان شپشک آردآلود گیاه</strong>
                <span className="text-slate-500">روش‌های خانگی و تخصصی ریشه‌کنی سفیدک پنبه‌ای</span>
              </Link>
            </div>
          </div>

          {/* Public Footer */}
          <footer className="pt-6 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
            <span>© ۱۴۰۵ جالیز — دستیار هوشمند مراقبت از گیاهان آپارتمانی</span>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/wiki" className="hover:text-emerald-700">دانشنامه گیاهان</Link>
              <Link href="/plants/finder" className="hover:text-emerald-700">انتخاب گیاه مناسب</Link>
              <Link href="/blog" className="hover:text-emerald-700">وبلاگ</Link>
              <Link href="/marketplace" className="hover:text-emerald-700">بازارچه</Link>
              <Link href="/plants/diagnose" className="hover:text-emerald-700">تشخیص بیماری</Link>
              <Link href="/changelog" className="hover:text-emerald-700">تغییرات</Link>
              <Link href="/privacy" className="hover:text-emerald-700">حریم خصوصی</Link>
              <Link href="/en" className="hover:text-emerald-700 font-semibold">English</Link>
            </div>
          </footer>
        </div>
      </section>
    </div>
  )
}
