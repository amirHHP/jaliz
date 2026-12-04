import { Metadata } from "next"
import { notFound } from "next/navigation"
import { getListingWithOwnerAction } from "@/app/actions/marketplace"
import { ListingPageClient } from "./ListingPageClient"
import { getCanonicalSiteUrl } from "@/lib/siteUrl"

const SITE_URL = getCanonicalSiteUrl()

interface Props {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const data = await getListingWithOwnerAction(id)
  if (!data) {
    return { title: "آگهی یافت نشد" }
  }

  const { listing } = data

  const title = `${listing.title} | بازارچه`
  const fullOgTitle = `${title} | جالیز`
  const description =
    listing.description?.slice(0, 160) ||
    `خرید و فروش ${listing.type === "seed" ? "بذر" : listing.type === "cutting" ? "قلمه" : listing.type === "tool" ? "ابزار باغبانی" : "محصول"} در فروشگاه جالیز`
  const ogImages =
    listing.image && !listing.image.startsWith("data:")
      ? [listing.image]
      : ["/screenshots/desktop.png"]

  return {
    title,
    description,
    alternates: {
      canonical: `/marketplace/${listing.id}`,
    },
    openGraph: {
      title: fullOgTitle,
      description,
      type: "website",
      locale: "fa_IR",
      url: `${SITE_URL}/marketplace/${listing.id}`,
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: fullOgTitle,
      description,
      images: ogImages,
    },
  }
}

export default async function ListingPage({ params }: Props) {
  const { id } = await params
  const data = await getListingWithOwnerAction(id)
  if (!data) notFound()

  const { listing, owner } = data

  // Map Prisma dates to serializable strings
  const serializedListing = {
    id: listing.id,
    ownerId: listing.ownerId,
    title: listing.title,
    description: listing.description,
    type: listing.type as "seed" | "cutting" | "tool" | "produce",
    mode: listing.mode as "sell" | "exchange" | "free",
    price: listing.price ?? undefined,
    exchangeFor: listing.exchangeFor ?? undefined,
    location: listing.location ?? undefined,
    image: listing.image ?? undefined,
    contactPhone: listing.contactPhone ?? undefined,
    status: listing.status as "active" | "completed",
    createdAt: listing.createdAt.toISOString(),
    completedAt: listing.completedAt?.toISOString(),
  }

  const ownerName = owner?.fullName || "—"
  const ownerPhone = owner?.phone ?? undefined

  // JSON-LD structured data for SEO (schema.org/Product)
  const typeMap: Record<string, string> = {
    seed: "بذر",
    cutting: "قلمه",
    tool: "ابزار باغبانی",
    produce: "محصول",
  }
  const productImage =
    listing.image && !listing.image.startsWith("data:")
      ? listing.image.startsWith("http")
        ? listing.image
        : `${SITE_URL}${listing.image}`
      : `${SITE_URL}/screenshots/desktop.png`

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: listing.title,
    description: listing.description,
    category: typeMap[listing.type] || listing.type,
    image: productImage,
    url: `${SITE_URL}/marketplace/${listing.id}`,
    offers: {
      "@type": "Offer",
      priceCurrency: "IRR",
      price:
        listing.mode === "sell" && listing.price
          ? listing.price * 10 // toman to rial
          : 0,
      availability:
        listing.status === "active"
          ? "https://schema.org/InStock"
          : "https://schema.org/SoldOut",
      ...(listing.location ? { areaServed: listing.location } : {}),
    },
    seller: {
      "@type": "Person",
      name: ownerName,
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ListingPageClient
        listing={serializedListing}
        ownerName={ownerName}
        ownerPhone={ownerPhone}
      />
    </>
  )
}
