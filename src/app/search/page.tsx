import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Catalogue } from "@/components/products/Catalogue";
import { parseListing, type ListingSearchParams } from "@/lib/params";

export const metadata: Metadata = {
  title: "Search",
  description: "Search the ASH FLOW catalogue by product name, category, colour or fabric.",
  robots: { index: false },
};

export default async function SearchPage({ searchParams }: { searchParams: ListingSearchParams }) {
  const { category, q } = await parseListing(searchParams);
  return (
    <>
      <PageHeader eyebrow="Search" title={q ? `“${q}”` : "Search"} intro="Search by name, category, colour or fabric — results update as you type." />
      <div className="wrap pb-24 md:pb-32">
        <Catalogue key={`${category}-${q}`} initialCategory={category} initialQuery={q} />
      </div>
    </>
  );
}
