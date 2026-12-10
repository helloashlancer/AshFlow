import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Catalogue } from "@/components/products/Catalogue";
import { COLLECTIONS } from "@/data/products";
import { parseListing, type ListingSearchParams } from "@/lib/params";

export const metadata: Metadata = {
  title: "Shop All",
  description: "Shop the full ASH FLOW catalogue — t-shirts, shirts, hoodies, sweatshirts, jackets, trousers and accessories.",
};

export default async function ShopPage({ searchParams }: { searchParams: ListingSearchParams }) {
  const { category, collection, q } = await parseListing(searchParams);
  const col = COLLECTIONS.find((c) => c.key === collection);
  return (
    <>
      <PageHeader eyebrow={col ? "Collection" : "The catalogue"} title={col ? col.name : "Shop all"} intro={col ? col.blurb : "Every piece, every category. Filter by size, colour and price to find your fit."} />
      <div className="wrap pb-24 md:pb-32">
        <Catalogue key={`${category}-${collection}-${q}`} base={{ collection }} initialCategory={category} initialQuery={q} />
      </div>
    </>
  );
}
