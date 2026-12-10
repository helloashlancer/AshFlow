import type { Metadata } from "next";
import Link from "next/link";
import { CollectionTiles, SignaturePieces } from "@/components/home/Sections";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProductRail } from "@/components/products/ProductRail";
import { Arrow } from "@/components/ui/Button";
import { COLLECTIONS, products } from "@/data/products";

export const metadata: Metadata = {
  title: "Collections",
  description: "Explore ASH FLOW collections: The Essentials and After Hours, plus our signature pieces.",
};

export default function CollectionsPage() {
  return (
    <>
      <PageHeader eyebrow="Collections" title="Two worlds, one house." intro="Quiet foundations for the day, technical armour for the night." />
      <CollectionTiles />
      {COLLECTIONS.map((c) => (
        <section key={c.key} aria-label={c.name} className={`py-16 md:py-24 ${c.key === "after-hours" ? "on-dark bg-ink text-ivory" : "bg-ivory"}`}>
          <div className="wrap">
            <div className="mb-8 flex items-end justify-between gap-4">
              <h2 className="display text-4xl md:text-6xl">{c.name}</h2>
              <Link href={`/shop?collection=${c.key}`} className="link-underline eyebrow flex items-center gap-3 text-[11px]">
                Shop all <Arrow />
              </Link>
            </div>
            <ProductRail items={products.filter((p) => p.collection === c.key).slice(0, 6)} />
          </div>
        </section>
      ))}
      <SignaturePieces />
    </>
  );
}
