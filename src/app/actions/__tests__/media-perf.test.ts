import { beforeEach, describe, expect, it, vi } from "vitest"

const mockPrisma = {
  userPlant: {
    findMany: vi.fn(),
    findUnique: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
  },
  marketplaceListing: {
    findMany: vi.fn(),
    findUnique: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
  },
  $queryRaw: vi.fn(),
}

vi.mock("@/lib/prisma", () => ({
  default: mockPrisma,
}))

vi.mock("@/app/actions/auth", () => ({
  getSessionUserId: vi.fn(async () => "user-1"),
}))

vi.mock("@/lib/subscription-status", () => ({
  userHasActiveSubscription: vi.fn(async () => true),
}))

const SAMPLE_DATA_URL =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////wgALCAABAAEBAREA/8QAFBABAAAAAAAAAAAAAAAAAAAAAP/aAAgBAQABPxA="

describe("media image offloading in plant & marketplace actions", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("getUserPlantsAction omits image blobs from findMany and attaches /media/plants URLs", async () => {
    mockPrisma.userPlant.findMany.mockResolvedValue([
      {
        id: "plant-1",
        userId: "user-1",
        name: "پتوس",
        type: "Pothos",
        locationType: "Indoor",
        lightExposure: "Bright Indirect",
        potType: "Plastic",
        growingMedium: "Soil",
        hasDrainage: true,
        lastWatered: new Date("2026-12-01T00:00:00Z"),
        nextWateringDate: new Date("2026-12-08T00:00:00Z"),
        wateringInterval: 7,
        recentlyReplanted: false,
        lastSoilChange: null,
        health: "Excellent",
        careTips: null,
        wateringTips: null,
        createdAt: new Date("2026-11-01T00:00:00Z"),
      },
    ])
    mockPrisma.$queryRaw.mockResolvedValue([
      { id: "plant-1", imageRef: "/media/plants/plant-1?v=190_aQABPxA" },
    ])

    const { getUserPlantsAction } = await import("../plants")
    const result = await getUserPlantsAction()

    expect(mockPrisma.userPlant.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        select: expect.not.objectContaining({ image: true }),
      }),
    )
    expect(result).toHaveLength(1)
    expect(result[0].image).toBe("/media/plants/plant-1?v=190_aQABPxA")
  })

  it("updateUserPlantAction keeps DB image when given a /media/plants/ ref and updates on new data URL", async () => {
    mockPrisma.userPlant.findUnique.mockResolvedValue({
      lastWatered: new Date("2026-12-01T00:00:00Z"),
      wateringInterval: 7,
    })
    mockPrisma.userPlant.update.mockImplementation(
      async ({ data }: { data: { name?: string; image?: string | null } }) => ({
        id: "plant-1",
        userId: "user-1",
        name: data.name ?? "پتوس",
        image: data.image ?? SAMPLE_DATA_URL,
      }),
    )

    const { updateUserPlantAction } = await import("../plants")

    // Keeping existing /media/plants/ ref should NOT overwrite DB image with the URL
    const kept = await updateUserPlantAction("plant-1", {
      name: "پتوس جدید",
      image: "/media/plants/plant-1?v=190_old",
    })
    expect(mockPrisma.userPlant.update).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.not.objectContaining({ image: "/media/plants/plant-1?v=190_old" }),
      }),
    )
    expect(kept?.image).toMatch(/^\/media\/plants\/plant-1\?v=/)

    // Passing a new data: URI should save the new image and return a media ref
    const replaced = await updateUserPlantAction("plant-1", {
      image: SAMPLE_DATA_URL,
    })
    expect(mockPrisma.userPlant.update).toHaveBeenLastCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ image: SAMPLE_DATA_URL }),
      }),
    )
    expect(replaced?.image).toMatch(/^\/media\/plants\/plant-1\?v=/)
  })

  it("getMarketplaceListingsAction omits image blobs and updateListingAction preserves /media/listings/ refs", async () => {
    mockPrisma.marketplaceListing.findMany.mockResolvedValue([
      {
        id: "listing-1",
        ownerId: "user-1",
        title: "قلمه پتوس",
        description: "شاداب",
        type: "cutting",
        mode: "sell",
        price: 50000,
        exchangeFor: null,
        location: "تهران",
        contactPhone: null,
        status: "active",
        createdAt: new Date("2026-12-01T00:00:00Z"),
        completedAt: null,
        owner: { fullName: "امیر", phone: null },
      },
    ])
    mockPrisma.$queryRaw.mockResolvedValue([
      { id: "listing-1", imageRef: "/media/listings/listing-1?v=190_aQABPxA" },
    ])

    const { getMarketplaceListingsAction, updateListingAction } = await import("../marketplace")
    const listings = await getMarketplaceListingsAction()

    expect(mockPrisma.marketplaceListing.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        select: expect.not.objectContaining({ image: true }),
      }),
    )
    expect(listings[0].image).toBe("/media/listings/listing-1?v=190_aQABPxA")

    mockPrisma.marketplaceListing.findUnique.mockResolvedValue({
      id: "listing-1",
      ownerId: "user-1",
    })
    mockPrisma.marketplaceListing.update.mockImplementation(
      async ({ data }: { data: { title?: string; image?: string | null } }) => ({
        id: "listing-1",
        ownerId: "user-1",
        title: data.title ?? "قلمه پتوس",
        image: data.image ?? SAMPLE_DATA_URL,
      }),
    )

    const updated = await updateListingAction("listing-1", {
      title: "قلمه پتوس ابلق",
      image: "/media/listings/listing-1?v=190_old",
    })
    expect(mockPrisma.marketplaceListing.update).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.not.objectContaining({ image: "/media/listings/listing-1?v=190_old" }),
      }),
    )
    expect(updated.image).toMatch(/^\/media\/listings\/listing-1\?v=/)
  })
})
