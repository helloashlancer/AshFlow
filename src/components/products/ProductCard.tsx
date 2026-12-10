"use client";
import Link from "next/link";
import { useState } from "react";
import { SafeImage } from "@/components/ui/SafeImage";
import { categoryLabel, PALETTE, type Product } from "@/data/products";
import { formatINR } from "@/lib/pricing";
import { actions, useStore } from "@/lib/store";

export function Swatches({ colors, size = 12 }: { colors: string[]; size?: number }) {
  return (
    <ul className="flex items-center gap-1.5" aria-label={`Available colours: ${colors.join(", ")}`}>
      {colors.map((c) => (
        <li
          key={c}
          title={c}
          className="rounded-full border border-ink/25"
          style={{ width: size, height: size, background: PALETTE[c] ?? "#999" }}
        />
      ))}
    </ul>
  );
}

export function WishlistButton({ id, name, className = "" }: { id: string; name: string; className?: string }) {
  const saved = useStore((s) => s.wishlist.includes(id));
  return (
    <button
      type="button"
      onClick={() => actions.toggleWishlist(id)}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${name} from wishlist` : `Save ${name} to wishlist`}
      className={`flex h-11 w-11 items-center justify-center transition-transform active:scale-90 ${className}`}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.3">
        <path d="M12 20.5s-7.5-4.6-9.2-9.4C1.7 7.700 4 4.500 7.200 4.500c2 0 3.700 1.100 4.800 2.800C13.100 5.600 14.800 4.500 16.800 4.500c3.200 0 5.500 3.200 4.400 6.600-1.700 4.800-9.200 9.400-9.200 9.400Z" />
      </svg>
    </button>
  );
}

export function ProductCard({
  product,
  priority = false,
  sizes = "(min-width:1024px) 25vw, 50vw",
  className = "",
}: {
  product: Product;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  const [hover, setHover] = useState(false);
  const soldOut = product.stock <= 0;
  const alt = `${product.name} — ${categoryLabel(product.category)}`;
  return (
    <article className={`group anim-fade ${className}`} onPointerEnter={() => setHover(true)}>
      <div className="relative aspect-[3/4] overflow-hidden bg-stone">
        <Link href={`/product/${product.id}`} className="absolute inset-0 block" aria-label={`${product.name}, ${formatINR(product.price)}`}>
          <SafeImage
            src={product.images[0]}
            alt={alt}
            fill
            sizes={sizes}
            quality={75}
            priority={priority}
            className={`object-cover transition-transform duration-[900ms] ease-[var(--ease)] group-hover:scale-[1.03] ${soldOut ? "opacity-70" : ""}`}
          />
          {hover && product.images[1] && (
            <SafeImage
              src={product.images[1]}
              alt=""
              fill
              sizes={sizes}
              quality={60}
              className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}
        </Link>
        <div className="pointer-events-none absolute top-3 left-3 flex flex-col gap-1">
          {product.isNew && !soldOut && <span className="eyebrow bg-ivory px-2 py-1 text-[10px]">New</span>}
          {soldOut && <span className="eyebrow bg-ink px-2 py-1 text-[10px] text-ivory">Sold out</span>}
        </div>
        <WishlistButton id={product.id} name={product.name} className="absolute top-1 right-1 text-ink mix-blend-normal" />
        <button
          type="button"
          onClick={() => actions.openQuickView(product.id)}
          className="eyebrow absolute inset-x-0 bottom-0 min-h-11 translate-y-0 bg-ivory/90 py-3 text-[10px] text-ink backdrop-blur-sm transition duration-500 lg:translate-y-full lg:group-focus-within:translate-y-0 lg:group-hover:translate-y-0"
          aria-label={`Quick view ${product.name}`}
        >
          Quick view
        </button>
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="eyebrow text-[10px] text-charcoal/70">{categoryLabel(product.category)}</p>
          <h3 className="mt-1.5 text-[15px] leading-snug">
            <Link href={`/product/${product.id}`} className="link-underline">
              {product.name}
            </Link>
          </h3>
        </div>
        <p className="shrink-0 text-[15px] tabular-nums">{formatINR(product.price)}</p>
      </div>
      <div className="mt-2.5">
        <Swatches colors={product.colors} />
      </div>
    </article>
  );
}

export function ProductCardSkeleton() {
  return (
    <div aria-hidden>
      <div className="skeleton aspect-[3/4]" />
      <div className="skeleton mt-4 h-3 w-1/3" />
      <div className="skeleton mt-2 h-4 w-2/3" />
    </div>
  );
}
