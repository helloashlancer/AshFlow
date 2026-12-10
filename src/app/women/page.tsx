import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Catalogue } from "@/components/products/Catalogue";
import { parseListing, type ListingSearchParams } from "@/lib/params";

export const metadata: Metadata = {
  title: "Womenswear",
  description: "Womenswear from ASH FLOW — wool trenches, wide trousers, oversized shirts and sculpted hoodies.",
};

export default async function WomenPage({ searchParams }: { searchParams: ListingSearchParams }) {
  const { category, q } = await parseListing(searchParams);
  return (
    <>
      <PageHeader eyebrow="Women" title="Womenswear" intro="Fluid tailoring, sculpted outerwear and quiet, oversized essentials." />
      <div className="wrap pb-24 md:pb-32">
        <Catalogue key={`${category}-${q}`} base={{ gender: "women" }} initialCategory={category} initialQuery={q} />
      </div>
    </>
  );
}
