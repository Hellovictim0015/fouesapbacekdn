import { getServices } from "@/server/container";

/** The plan prices for the public pages. If the database is unreachable the pages must still load, so fall back to the launch prices. */
export async function publicPrices(): Promise<{ student: number; parent: number }> {
  try {
    return await getServices().repos.planPrices.get();
  } catch (e) {
    console.error("[foues] public prices unavailable, showing defaults:", e instanceof Error ? e.message : e);
    return { student: 49, parent: 99 };
  }
}
