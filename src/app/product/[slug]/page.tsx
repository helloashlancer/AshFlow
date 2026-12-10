import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductGallery } from "@/components/products/ProductGallery";
import { ProductInfo } from "@/components/products/ProductInfo";
import { categoryLabel, getProduct, getRelated, products } from "@/data/products";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return { title: "Product not found" };
  return {
    title: p.name,
    description: p.description,
    alternates: { canonical: `/product/${p.id}` },
    openGraph: { title: `${p.name} — ASH FLOW`, description: p.description, images: [{ url: p.images[0] }], type: "website" },
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    sku: p.sku,
    description: p.description,
    image: p.images.map((i) => base + i),
    brand: { "@type": "Brand", name: "ASH FLOW" },
    category: categoryLabel(p.category),
    color: p.colors.join(", "),
    offers: {
      "@type": "Offer",
      url: `${base}/product/${p.id}`,
      priceCurrency: "INR",
      price: p.price,
      availability: p.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
  };
  const related = getRelated(p, 4);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="wrap page-top pb-20 md:pb-28">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-charcoal/70">
          <ol className="flex flex-wrap gap-2">
            <li><Link href="/" className="link-underline">Home</Link></li>
            <li aria-hidden>/</li>
            <li><Link href={`/shop?category=${p.category}`} className="link-underline">{categoryLabel(p.category)}</Link></li>
            <li aria-hidden>/</li>
            <li aria-current="page">{p.name}</li>
          </ol>
        </nav>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16 xl:gap-24">
          <ProductGallery images={p.images} name={p.name} />
          <div>
            <ProductInfo product={p} />
          </div>
        </div>
      </div>
      <section aria-labelledby="related-title" className="border-t border-ink/10 bg-ivory py-16 md:py-24">
        <div className="wrap">
          <h2 id="related-title" className="display mb-10 text-4xl md:text-6xl">You may also like</h2>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-4 md:gap-x-6">
            {related.map((r) => (
              <li key={r.id}>
                <ProductCard product={r} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
