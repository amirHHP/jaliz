import { NextRequest, NextResponse } from "next/server"
import prisma from "@/lib/prisma"
import { createMediaImageResponse } from "@/lib/media-image"

export const dynamic = "force-dynamic"

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params
  if (!id) {
    return new NextResponse("Not found", { status: 404 })
  }

  const version = req.nextUrl.searchParams.get("v")
  const listing = await prisma.marketplaceListing.findUnique({
    where: { id },
    select: { image: true },
  })

  if (!listing || !listing.image) {
    return new NextResponse("Not found", { status: 404 })
  }

  return createMediaImageResponse(req, listing.image, {
    cacheVisibility: "public",
    version,
  })
}
