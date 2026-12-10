import { CATEGORIES, COLLECTIONS, type CategoryKey, type CollectionKey } from "@/data/products";

export type ListingSearchParams = Promise<{ category?: string; collection?: string; q?: string }>;

export async function parseListing(sp: ListingSearchParams) {
  const p = await sp;
  const category = (CATEGORIES.some((c) => c.key === p.category) ? p.category : "all") as CategoryKey | "all";
  const collection = COLLECTIONS.find((c) => c.key === p.collection)?.key as CollectionKey | undefined;
  const q = (p.q ?? "").slice(0, 80);
  return { category, collection, q };
}
