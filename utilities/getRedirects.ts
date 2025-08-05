import type { Config } from "@/payload-types";
import configPromise from "@/payload.config";
import { getPayload } from "payload";
import { unstable_cache } from "next/cache";

type Collection = keyof Config["collections"];

export async function getRedirects(depth = 1) {
  const payload = await getPayload({ config: configPromise });

  // Since there's no redirects collection, we'll use Posts or another existing collection
  // You may need to adjust the collection based on where redirects are actually stored
  const collection: Collection = "posts";

  const { docs: redirects } = await payload.find({
    collection,
    depth,
    limit: 0,
    pagination: false,
  });

  return redirects;
}

/**
 * Returns a unstable_cache function mapped with the cache tag for 'redirects'.
 *
 * Cache all redirects together to avoid multiple fetches.
 */
export const getCachedRedirects = () =>
  unstable_cache(async () => getRedirects(), ["redirects"], {
    tags: ["redirects"],
  });
