import { cacheLife } from "next/cache";
import { HOMEPAGE_STATIC_DATA } from "@/data/homepage";
import type { HomepageData } from "@/types/homepage";

/**
 * Server-side data loader for the InvestoXpert homepage.
 *
 * Uses Next.js 16 Cache Components (`'use cache'` + `cacheLife`) so that
 * structured homepage data is fetched/assembled strictly on the server and
 * streamed with the Server Component HTML payload without shipping raw data-fetching
 * logic to the client bundle.
 */
export async function getHomepageData(): Promise<HomepageData> {
  "use cache";
  cacheLife("hours");

  return {
    ...HOMEPAGE_STATIC_DATA,
    generatedAtIso: new Date().toISOString(),
  };
}

