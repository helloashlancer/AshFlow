"use client";
import { useRef } from "react";
import { ProductCard } from "@/components/products/ProductCard";
import type { Product } from "@/data/products";

/** Horizontal snap rail on md+, 2-column grid on mobile. */
export function ProductRail({ items }: { items: Product[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const scroll = (dir: 1 | -1) => ref.current?.scrollBy({ left: dir * Math.min(ref.current.clientWidth * 0.8, 900), behavior: "smooth" });
  return (
    <div className="relative">
      <div className="mb-6 hidden justify-end gap-2 md:flex">
        <button onClick={() => scroll(-1)} aria-label="Scroll products left" className="flex h-12 w-12 items-center justify-center border border-ink/30 transition hover:bg-ink hover:text-ivory">
          ←
        </button>
        <button onClick={() => scroll(1)} aria-label="Scroll products right" className="flex h-12 w-12 items-center justify-center border border-ink/30 transition hover:bg-ink hover:text-ivory">
          →
        </button>
      </div>
      <ul
        ref={ref}
        className="grid grid-cols-2 gap-x-3 gap-y-10 md:-mx-10 md:flex md:snap-x md:snap-mandatory md:gap-6 md:overflow-x-auto md:px-10 md:pb-2 xl:-mx-16 xl:px-16 no-scrollbar"
        tabIndex={-1}
      >
        {items.map((p, i) => (
          <li key={p.id} className="md:w-[30vw] md:max-w-[400px] md:min-w-[280px] md:shrink-0 md:snap-start">
            <ProductCard product={p} sizes="(min-width:1280px) 400px, (min-width:768px) 30vw, 50vw" className={i > 7 ? "" : ""} />
          </li>
        ))}
      </ul>
    </div>
  );
}
