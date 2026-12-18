"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { useLanguage } from "@/components/LanguageProvider"
import { Header } from "@/components/Header"
import { blogPosts, BlogPost } from "@/lib/blogData"
import { getBlogCoverImage } from "@/lib/seo-links"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  BookOpen,
  Search,
  Calendar,
  Clock,
  User,
  ArrowRight,
  ArrowLeft,
  BookOpenCheck
} from "lucide-react"

export function BlogIndexClient({ forcedLang }: { forcedLang?: "fa" | "en" } = {}) {
  const { language: ctxLanguage } = useLanguage()
  const language = forcedLang ?? ctxLanguage
  const [searchQuery, setSearchQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState("all")

  const categories = useMemo(() => {
    if (language === "fa") {
      return [
        { key: "all", label: "همه" },
        { key: "care", label: "مراقبت از گیاهان 💧" },
        { key: "plants", label: "معرفی گیاهان 🪴" },
        { key: "tutorials", label: "آموزش‌های کاربردی 📚" },
      ]
    }
    return [
      { key: "all", label: "All" },
      { key: "care", label: "Care & Watering" },
      { key: "plants", label: "Plant Intro" },
      { key: "tutorials", label: "Tutorials" },
    ]
  }, [language])

  const filteredPosts = useMemo(() => {
    return blogPosts.filter((post: BlogPost) => {
      if (post.lang !== language) return false
      if (activeCategory !== "all" && post.categoryEn !== activeCategory) return false
      if (searchQuery.trim() !== "") {
        const query = searchQuery.toLowerCase()
        const matchTitle = post.title.toLowerCase().includes(query)
        const matchDesc = post.description.toLowerCase().includes(query)
        const matchKeywords = post.keywords.some((k) => k.toLowerCase().includes(query))
        return matchTitle || matchDesc || matchKeywords
      }
      return true
    })
  }, [language, activeCategory, searchQuery])

  const isRtl = language === "fa"

  return (
    <div
      className="min-h-screen bg-[#fcfaf8] selection:bg-emerald-200 selection:text-emerald-900"
      dir={isRtl ? "rtl" : "ltr"}
      lang={language}
    >
      <Header />

      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-teal-50 border-b border-emerald-100/50 py-12 md:py-16">
        <div className="pointer-events-none absolute -top-24 -end-24 h-72 w-72 rounded-full bg-lime-200/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 -start-24 h-72 w-72 rounded-full bg-teal-200/20 blur-3xl" />

        <div className="container mx-auto px-4 max-w-6xl relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-emerald-100/70 text-emerald-800 text-xs font-bold px-3 py-1.5 rounded-full border border-emerald-200/50">
            <BookOpenCheck className="h-3.5 w-3.5" />
            {language === "fa" ? "دانستنی‌های سبز جالیز" : "Jaliz Green Magazine"}
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            {language === "fa" ? "مقالات آموزشی و راهنمای باغبانی 🌿" : "Houseplant Care Blog & Guides 🌿"}
          </h1>
          <p className="text-slate-600 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            {language === "fa"
              ? "مجموعه‌ای از مقالات ساده، علمی و کاربردی برای نگهداری از گیاهان آپارتمانی، رشد بهتر آن‌ها و برطرف کردن مشکلات متداول."
              : "Science-backed indoor plant care guides covering watering schedules, lighting, propagation, pest fixes, and soil mixes."}
          </p>
          <div>
            <Link
              href={language === "fa" ? "/en/blog" : "/blog"}
              className="inline-flex items-center gap-1.5 rounded-full bg-white border border-emerald-200 px-3.5 py-1.5 text-xs font-bold text-emerald-700 hover:bg-emerald-50 transition-colors"
            >
              {language === "fa" ? "Browse English Plant Guides →" : "← مطالعه مقالات فارسی"}
            </Link>
          </div>
        </div>
      </section>

      <main className="container mx-auto px-4 py-8 max-w-6xl space-y-8">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex flex-wrap gap-2 w-full md:w-auto justify-start">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all duration-300 ${
                  activeCategory === cat.key
                    ? "bg-emerald-600 border-emerald-600 text-white shadow-sm shadow-emerald-200"
                    : "bg-white border-slate-200 text-slate-600 hover:border-emerald-300 hover:text-emerald-700"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute start-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder={language === "fa" ? "جستجو در مقالات… 🔍" : "Search articles… 🔍"}
              value={searchQuery}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
              className="w-full h-9 ps-10 rounded-full border border-slate-200 bg-white text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
            />
          </div>
        </div>

        {filteredPosts.length === 0 ? (
          <div className="py-24 text-center bg-white/50 backdrop-blur-sm rounded-2xl border-2 border-slate-200 border-dashed shadow-sm max-w-md mx-auto">
            <BookOpen className="h-12 w-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-700 mb-2">
              {language === "fa" ? "مقاله‌ای پیدا نشد" : "No articles found"}
            </h3>
            <p className="text-slate-500 text-sm px-4">
              {language === "fa"
                ? "هیچ مطلبی متناسب با جستجوی شما یافت نشد. کلمات کلیدی دیگری را امتحان کنید."
                : "We couldn't find any articles matching your search criteria. Try using different keywords."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => {
              const coverImage = getBlogCoverImage(post)
              return (
                <Card
                  key={post.slug}
                  className="group overflow-hidden rounded-2xl border-slate-200 bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <Link href={`/blog/${encodeURIComponent(post.slug)}`} className="block w-full aspect-video relative overflow-hidden bg-emerald-50 shrink-0">
                    <img
                      src={coverImage}
                      alt={post.title}
                      width={1200}
                      height={675}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute bottom-3 start-3">
                      <span className="bg-white/95 backdrop-blur-sm text-slate-800 text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm">
                        {post.category}
                      </span>
                    </div>
                  </Link>

                  <CardContent className="p-5 flex flex-col grow justify-between">
                    <div className="space-y-3">
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors leading-snug line-clamp-2">
                        <Link href={`/blog/${encodeURIComponent(post.slug)}`}>
                          {post.title}
                        </Link>
                      </h3>
                      <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                        {post.description}
                      </p>
                    </div>

                    <div className="border-t border-slate-100 pt-4 mt-5 space-y-4">
                      <div className="flex items-center justify-between text-[10px] text-slate-400 font-medium">
                        <span className="flex items-center gap-1">
                          <User className="h-3 w-3" />
                          {post.author}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {post.publishedAt}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {post.readTime}
                        </span>
                      </div>

                      <Button
                        asChild
                        variant="ghost"
                        size="sm"
                        className="w-full text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50/50 justify-between group-hover:bg-emerald-50/30 transition-all font-semibold rounded-xl text-xs"
                      >
                        <Link href={`/blog/${post.slug}`} className="flex items-center w-full justify-between">
                          <span>{language === "fa" ? "مطالعه مقاله" : "Read Article"}</span>
                          {isRtl ? (
                            <ArrowLeft className="h-3.5 w-3.5 group-hover:-translate-x-1 transition-transform" />
                          ) : (
                            <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                          )}
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}

        {/* Encyclopedia Cross-Link Footer */}
        <section className="rounded-3xl border border-emerald-200/70 bg-white p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
          <div className="space-y-1 text-center sm:text-start">
            <h2 className="text-base font-black text-slate-900">
              {language === "fa"
                ? "به دنبال جدول سریع مشخصات گیاهان هستید؟"
                : "Looking for quick plant care specs?"}
            </h2>
            <p className="text-xs text-slate-500">
              {language === "fa"
                ? "در دانشنامه گیاهان جالیز، دوره آبیاری، نور، ترکیب خاک و سمیت هر گیاه را یکجا ببینید."
                : "Explore watering schedules, light levels, soil mixes, and pet toxicity in the Jaliz Wiki."}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <Button asChild variant="outline" size="sm" className="rounded-xl border-emerald-300 text-emerald-800 hover:bg-emerald-50 font-bold text-xs">
              <Link href={language === "fa" ? "/wiki" : "/en/wiki"}>
                {language === "fa" ? "دانشنامه گیاهان" : "Plant Encyclopedia"}
              </Link>
            </Button>
            <Button asChild variant="outline" size="sm" className="rounded-xl border-emerald-300 text-emerald-800 hover:bg-emerald-50 font-bold text-xs">
              <Link href={language === "fa" ? "/plants/finder" : "/en/plant-finder"}>
                {language === "fa" ? "انتخاب گیاه مناسب" : "Plant Finder Quiz"}
              </Link>
            </Button>
            <Button asChild size="sm" className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs">
              <Link href={language === "fa" ? "/plants/diagnose" : "/en/diagnose"}>
                {language === "fa" ? "تشخیص بیماری با AI" : "AI Diagnosis"}
              </Link>
            </Button>
          </div>
        </section>
      </main>
    </div>
  )
}
