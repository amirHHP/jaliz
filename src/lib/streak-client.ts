import { getWateringStreakAction } from "@/app/actions/plants"

const STREAK_CACHE_TTL_MS = 5_000

let inFlightStreak: Promise<{ streak: number }> | null = null
let cachedStreak: { value: { streak: number }; fetchedAt: number } | null = null

/**
 * Deduplicates concurrent `getWateringStreakAction()` calls on `/schedule`
 * (WeatherAdvice + WateringSchedule mount together) and caches briefly.
 */
export function getWateringStreakDeduped(): Promise<{ streak: number }> {
  if (cachedStreak && Date.now() - cachedStreak.fetchedAt < STREAK_CACHE_TTL_MS) {
    return Promise.resolve(cachedStreak.value)
  }
  if (inFlightStreak) {
    return inFlightStreak
  }

  const p = getWateringStreakAction()
    .then((res) => {
      cachedStreak = { value: res, fetchedAt: Date.now() }
      return res
    })
    .finally(() => {
      if (inFlightStreak === p) {
        inFlightStreak = null
      }
    })

  inFlightStreak = p
  return p
}

export function invalidateWateringStreakCache(): void {
  cachedStreak = null
}
