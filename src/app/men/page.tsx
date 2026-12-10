import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Catalogue } from "@/components/products/Catalogue";
import { parseListing, type ListingSearchParams } from "@/lib/params";

export const metadata: Metadata = {
  title: "Menswear",
  description: "Menswear from ASH FLOW — heavyweight tees, outerwear, hoodies and utility trousers.",
};

export default async function MenPage({ searchParams }: { searchParams: ListingSearchParams }) {
  const { category, q } = await parseListing(searchParams);
  return (
    <>
      <PageHeader eyebrow="Men" title="Menswear" intro="Structured basics and technical outerwear in a restrained palette." />
      <div className="wrap pb-24 md:pb-32">
        <Catalogue key={`${category}-${q}`} base={{ gender: "men" }} initialCategory={category} initialQuery={q} />
      </div>
    </>
  );
}
