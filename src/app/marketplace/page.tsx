import { getMarketplaceListingsAction } from "@/app/actions/marketplace"
import { getCanonicalSiteUrl } from "@/lib/siteUrl"
import type { Listing } from "@/lib/marketplace"
import { MarketplaceClient } from "./MarketplaceClient"

export const dynamic = "force-dynamic"

const SITE_URL = getCanonicalSiteUrl()

export default async function MarketplacePage() {
  let rawListings: Awaited<ReturnType<typeof getMarketplaceListingsAction>> = []
  try {
    rawListings = await getMarketplaceListingsAction()
  } catch (err) {
    console.error("MarketplacePage SSR failed to fetch listings:", err)
  }

  const initialOwnerNames: Record<string, string> = {}
  const serializedListings: Listing[] = rawListings.map((l) => {
    if (l.owner?.fullName) {
      initialOwnerNames[l.ownerId] = l.owner.fullName
    }
    return {
      id: l.id,
      ownerId: l.ownerId,
      title: l.title,
      description: l.description,
      type: l.type as Listing["type"],
      mode: l.mode as Listing["mode"],
      price: l.price ?? undefined,
      exchangeFor: l.exchangeFor ?? undefined,
      location: l.location ?? undefined,
      image: l.image ?? undefined,
      contactPhone: l.contactPhone ?? undefined,
      status: l.status as Listing["status"],
      createdAt: l.createdAt.toISOString(),
      completedAt: l.completedAt?.toISOString(),
    }
  })

  const activeListings = serializedListings.filter((l) => l.status === "active")
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "بازارچه گل و گیاه، بذر و ابزار باغبانی جالیز",
    url: `${SITE_URL}/marketplace`,
    numberOfItems: activeListings.length,
    itemListElement: activeListings.slice(0, 20).map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.title,
      url: `${SITE_URL}/marketplace/${item.id}`,
    })),
  }

  return (
    <>
      {activeListings.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
        />
      )}
      <MarketplaceClient
        initialListings={serializedListings}
        initialOwnerNames={initialOwnerNames}
      />
    </>
  )
}
