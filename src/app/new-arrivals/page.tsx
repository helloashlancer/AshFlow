import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Catalogue } from "@/components/products/Catalogue";
import { parseListing, type ListingSearchParams } from "@/lib/params";

export const metadata: Metadata = {
  title: "New Arrivals",
  description: "The latest pieces from ASH FLOW — fresh from the studio this season.",
};

export default async function NewArrivalsPage({ searchParams }: { searchParams: ListingSearchParams }) {
  const { category, q } = await parseListing(searchParams);
  return (
    <>
      <PageHeader eyebrow="Just landed" title="New arrivals" intro="The newest silhouettes from the studio. Limited runs — once they’re gone, they’re gone." />
      <div className="wrap pb-24 md:pb-32">
        <Catalogue key={`${category}-${q}`} base={{ newOnly: true }} initialCategory={category} initialQuery={q} defaultSort="newest" />
      </div>
    </>
  );
}
