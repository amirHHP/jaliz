import { NextRequest, NextResponse } from "next/server"
import prisma from "@/lib/prisma"
import { getSessionUserId } from "@/app/actions/auth"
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

  const shareToken = req.nextUrl.searchParams.get("share")
  const version = req.nextUrl.searchParams.get("v")

  const [sessionUserId, plant] = await Promise.all([
    getSessionUserId(),
    prisma.userPlant.findUnique({
      where: { id },
      select: { userId: true, image: true },
    }),
  ])

  if (!plant || !plant.image) {
    return new NextResponse("Not found", { status: 404 })
  }

  let authorized = Boolean(sessionUserId && plant.userId === sessionUserId)
  if (!authorized && shareToken && shareToken.length >= 10 && shareToken.length <= 128) {
    const share = await prisma.plantShare.findUnique({
      where: { token: shareToken },
      select: { ownerId: true, isActive: true, expiresAt: true },
    })
    if (
      share &&
      share.ownerId === plant.userId &&
      share.isActive &&
      (!share.expiresAt || new Date(share.expiresAt) > new Date())
    ) {
      authorized = true
    }
  }

  if (!authorized) {
    return new NextResponse("Unauthorized", { status: 401 })
  }

  return createMediaImageResponse(req, plant.image, {
    cacheVisibility: "private",
    version,
  })
}
