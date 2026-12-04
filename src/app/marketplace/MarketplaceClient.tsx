"use client"

import { Suspense, useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { track } from "@vercel/analytics"
import {
  ArrowLeftRight,
  Apple,
  BookOpen,
  Plus,
  Scissors,
  Search,
  Sparkles,
  Sprout,
  Wrench,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Header } from "@/components/Header"
import { useAuth } from "@/components/AuthProvider"
import { useLanguage } from "@/components/LanguageProvider"
import { useMarketplace } from "@/components/MarketplaceProvider"
import { ListingCard } from "@/components/marketplace/ListingCard"
import { ListingDetailsModal } from "@/components/marketplace/ListingDetailsModal"
import { ListingFormModal } from "@/components/marketplace/ListingFormModal"
import { Listing, ListingType } from "@/lib/marketplace"
import { MarketplacePromoCard } from "@/components/marketplace/MarketplacePromoCard"

type Tab = "all" | ListingType | "mine"

const TAB_DEFS: { id: Tab; key: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "all", key: "mp_tab_all", icon: ArrowLeftRight },
  { id: "seed", key: "mp_tab_seed", icon: Sprout },
  { id: "cutting", key: "mp_tab_cutting", icon: Scissors },
  { id: "tool", key: "mp_tab_tool", icon: Wrench },
  { id: "produce", key: "mp_tab_produce", icon: Apple },
]

function MarketplaceOpenFromQuery({
  setSelectedId,
  onOpenCreate,
  setSearch,
}: {
  setSelectedId: (id: string) => void
  onOpenCreate: () => void
  setSearch: (query: string) => void
}) {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const { get, ready } = useMarketplace({ loadListings: false })

  useEffect(() => {
    const queryParam = searchParams.get("query") || searchParams.get("q")
    if (queryParam) {
      setSearch(queryParam.trim())
    }
  }, [searchParams, setSearch])

  useEffect(() => {
    if (!ready) return
    const raw = searchParams.get("open")
    const action = searchParams.get("action")
    const shouldCreate = action === "new" || searchParams.get("create") === "1"

    if (shouldCreate) {
      onOpenCreate()
    } else if (raw) {
      const openId = decodeURIComponent(raw)
      if (get(openId)) setSelectedId(openId)
    }

    if (raw || shouldCreate) {
      const sp = new URLSearchParams(searchParams.toString())
      sp.delete("open")
      sp.delete("action")
      sp.delete("create")
      const q = sp.toString()
      router.replace(`${pathname}${q ? `?${q}` : ""}`, { scroll: false })
    }
  }, [searchParams, ready, get, router, pathname, setSelectedId, onOpenCreate])

  return null
}

function filterListingsLocal(
  items: Listing[],
  activeTab: Tab,
  search: string,
  userId?: string,
): Listing[] {
  const q = search.trim().toLowerCase()
  return items
    .filter((l) => {
      if (activeTab === "mine") {
        if (!userId || l.ownerId !== userId) return false
      } else if (activeTab !== "all" && l.type !== activeTab) {
        return false
      }
      if (q && !`${l.title} ${l.description}`.toLowerCase().includes(q)) return false
      return true
    })
    .sort((a, b) => {
      if (a.status !== b.status) return a.status === "active" ? -1 : 1
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    })
}

export interface MarketplaceClientProps {
  initialListings: Listing[]
  initialOwnerNames: Record<string, string>
}

export function MarketplaceClient({
  initialListings,
  initialOwnerNames,
}: MarketplaceClientProps) {
  const { t, language } = useLanguage()
  const { user, status, getUser } = useAuth()
  const { ready, revision, list, get, seedListings, ensureLoaded } = useMarketplace({ loadListings: false })

  useEffect(() => {
    seedListings(initialListings)
    ensureLoaded()
  }, [initialListings, seedListings, ensureLoaded])

  const [activeTab, setActiveTab] = useState<Tab>("all")
  const [search, setSearch] = useState("")
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [showCreate, setShowCreate] = useState(false)

  const listings = useMemo<Listing[]>(() => {
    if (!ready) {
      return filterListingsLocal(initialListings, activeTab, search, user?.id)
    }
    if (activeTab === "mine") {
      if (!user) return []
      return list({ ownerId: user.id, query: search })
    }
    if (activeTab === "all") {
      return list({ query: search })
    }
    return list({ type: activeTab, query: search })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, initialListings, activeTab, search, list, user?.id, revision])

  const selected = useMemo<Listing | null>(
    () => (selectedId ? (get(selectedId) ?? initialListings.find((l) => l.id === selectedId) ?? null) : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [selectedId, get, initialListings, revision],
  )
  const editing = useMemo<Listing | null>(
    () => (editingId ? (get(editingId) ?? initialListings.find((l) => l.id === editingId) ?? null) : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [editingId, get, initialListings, revision],
  )

  const handlePostClick = () => {
    track("Marketplace Clicked Post Button")
    if (status !== "authenticated") {
      window.location.href = `/login?redirect=${encodeURIComponent("/marketplace?action=new")}`
      return
    }
    setEditingId(null)
    setShowCreate(true)
  }

  useEffect(() => {
    const handleOpenCreateEvent = () => {
      handlePostClick()
    }
    window.addEventListener("jaliz:open-create-listing", handleOpenCreateEvent)
    return () => {
      window.removeEventListener("jaliz:open-create-listing", handleOpenCreateEvent)
    }
  }, [status])

  const isRtl = language === "fa"

  return (
    <div className="page-shell">
      <Suspense fallback={null}>
        <MarketplaceOpenFromQuery
          setSelectedId={setSelectedId}
          onOpenCreate={handlePostClick}
          setSearch={setSearch}
        />
      </Suspense>
      <Header />

      <main className="container mx-auto px-4 pt-4 sm:pt-6 pb-10 max-w-6xl">
        {/* SSR-friendly SEO Header */}
        <section className="mb-5 flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-black text-foreground tracking-tight">
              {isRtl
                ? "بازارچه خرید و فروش گیاه، بذر، قلمه و ابزار باغبانی"
                : "Plants, Seeds, Cuttings & Gardening Marketplace"}
            </h1>
            <p className="text-xs sm:text-sm text-muted max-w-2xl leading-relaxed">
              {t("mp_subtitle")}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0 text-xs">
            <Link
              href="/wiki"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-card hover:border-emerald-300 hover:text-emerald-700 transition-colors font-medium"
            >
              <BookOpen className="h-3.5 w-3.5 text-emerald-600" />
              <span>{isRtl ? "دانشنامه نگهداری گیاهان" : "Plant Wiki"}</span>
            </Link>
            <Link
              href="/plants/diagnose"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-card hover:border-emerald-300 hover:text-emerald-700 transition-colors font-medium"
            >
              <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
              <span>{isRtl ? "تشخیص بیماری گیاه با AI" : "AI Diagnosis"}</span>
            </Link>
          </div>
        </section>

        {/* Contextual first-purchase promo card */}
        <MarketplacePromoCard />

        {/* Search + Tabs */}
        <div className="surface-card p-3 mb-6 flex flex-col gap-3">
          <div className="relative">
            <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("mp_search_ph" as never)}
              className="surface-input w-full h-10 ps-9 pe-3 text-sm"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {TAB_DEFS.map(({ id, key, icon: Icon }) => {
              const isActive = activeTab === id
              return (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "bg-slate-100 dark:bg-slate-800 text-foreground hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {t(key as never)}
                </button>
              )
            })}
          </div>
        </div>

        {/* Grid */}
        {listings.length === 0 ? (
          <EmptyState
            isFiltered={activeTab !== "all" || !!search.trim()}
            onPostClick={handlePostClick}
          />
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
            {listings.map((listing) => (
              <ListingCard
                key={listing.id}
                listing={listing}
                ownerName={
                  listing.ownerId === user?.id
                    ? user?.fullName || undefined
                    : getUser(listing.ownerId)?.fullName || initialOwnerNames[listing.ownerId]
                }
                onClick={() => {
                  setSelectedId(listing.id)
                  track("Marketplace Clicked Listing Card", { id: listing.id, type: listing.type })
                }}
              />
            ))}
          </div>
        )}
      </main>

      {selected && (
        <ListingDetailsModal
          key={selected.id}
          listing={selected}
          onClose={() => setSelectedId(null)}
          onEdit={(l) => {
            setSelectedId(null)
            setEditingId(l.id)
            setShowCreate(true)
          }}
        />
      )}

      {showCreate && (
        <ListingFormModal
          key={editingId ?? "new"}
          editingListing={editing}
          onClose={() => {
            setShowCreate(false)
            setEditingId(null)
          }}
          onSaved={(saved) => {
            setSelectedId(saved.id)
          }}
        />
      )}
    </div>
  )
}

function EmptyState({
  isFiltered,
  onPostClick,
}: {
  isFiltered: boolean
  onPostClick: () => void
}) {
  const { t } = useLanguage()
  return (
    <div className="surface-card border-dashed py-16 px-6 text-center">
      <div className="mx-auto h-12 w-12 rounded-full bg-emerald-50 flex items-center justify-center mb-4">
        <Sprout className="h-6 w-6 text-emerald-600" />
      </div>
      <h3 className="text-lg font-semibold text-foreground">
        {isFiltered
          ? t("mp_no_results" as never)
          : t("mp_empty_title" as never)}
      </h3>
      {!isFiltered && (
        <p className="text-muted mt-1 max-w-sm mx-auto text-sm">
          {t("mp_empty_desc" as never)}
        </p>
      )}
      <div className="mt-5">
        <Button
          onClick={onPostClick}
          className="gap-2 bg-emerald-600 hover:bg-emerald-700 text-white"
        >
          <Plus className="h-4 w-4" />
          {t("mp_post_btn" as never)}
        </Button>
      </div>
      <p className="mt-3 text-xs text-muted">
        <Link href="/" prefetch={false} className="underline-offset-2 hover:underline">
          {t("go_home" as never)}
        </Link>
      </p>
    </div>
  )
}
