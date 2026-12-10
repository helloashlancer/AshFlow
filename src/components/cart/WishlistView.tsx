"use client";
import Link from "next/link";
import { useState } from "react";
import { Swatches, WishlistButton } from "@/components/products/ProductCard";
import { Button, ButtonLink } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";
import { categoryLabel, getProduct, type Product } from "@/data/products";
import { formatINR } from "@/lib/pricing";
import { actions, useStore } from "@/lib/store";

function WishItem({ p }: { p: Product }) {
  const [size, setSize] = useState(p.sizes.length === 1 ? p.sizes[0] : "");
  const [error, setError] = useState("");
  const soldOut = p.stock <= 0;

  function move() {
    if (!size) return setError("Choose a size first.");
    const res = actions.addToCart(p.id, size, p.colors[0], 1);
    if (res.ok) actions.removeFromWishlist(p.id);
    else setError(res.message);
  }

  return (
    <article className="anim-fade">
      <div className="relative aspect-[3/4] bg-stone">
        <Link href={`/product/${p.id}`} className="absolute inset-0" aria-label={p.name}>
          <SafeImage src={p.images[0]} alt={p.name} fill sizes="(min-width:1024px) 25vw, 50vw" quality={75} className="object-cover" />
        </Link>
        <WishlistButton id={p.id} name={p.name} className="absolute top-1 right-1" />
        {soldOut && <span className="eyebrow absolute top-3 left-3 bg-ink px-2 py-1 text-[10px] text-ivory">Sold out</span>}
      </div>
      <div className="mt-4 flex justify-between gap-3">
        <div>
          <p className="eyebrow text-[10px] text-charcoal/70">{categoryLabel(p.category)}</p>
          <Link href={`/product/${p.id}`} className="link-underline mt-1.5 inline-block">{p.name}</Link>
        </div>
        <p className="tabular-nums">{formatINR(p.price)}</p>
      </div>
      <div className="mt-2"><Swatches colors={p.colors} /></div>
      {!soldOut && (
        <div className="mt-4 space-y-3">
          {p.sizes.length > 1 && (
            <>
              <label className="sr-only" htmlFor={`size-${p.id}`}>Size for {p.name}</label>
              <select id={`size-${p.id}`} className="field" value={size} aria-invalid={!!error} onChange={(e) => { setSize(e.target.value); setError(""); }}>
                <option value="">Select size</option>
                {p.sizes.map((s) => (
                  <option key={s} value={s} disabled={p.soldOutSizes?.includes(s)}>{s}</option>
                ))}
              </select>
            </>
          )}
          {error && <p role="alert" className="err">{error}</p>}
          <Button variant="outline" className="w-full" onClick={move}>Move to bag</Button>
        </div>
      )}
    </article>
  );
}

export function WishlistView() {
  const ids = useStore((s) => s.wishlist);
  const hydrated = useStore((s) => s.hydrated);
  if (!hydrated) return <div className="skeleton h-64" aria-busy="true" aria-label="Loading wishlist" />;
  const items = ids.map(getProduct).filter((p): p is Product => !!p);
  if (!items.length) {
    return (
      <div className="border border-ink/15 px-6 py-20 text-center">
        <p className="display text-5xl">Nothing saved yet.</p>
        <p className="mx-auto mt-4 max-w-sm text-charcoal/80">Tap the heart on any piece to keep it here. Your wishlist is saved on this device.</p>
        <ButtonLink href="/new-arrivals" className="mt-8">Browse new arrivals</ButtonLink>
      </div>
    );
  }
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-12 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
      {items.map((p) => (
        <li key={p.id}><WishItem p={p} /></li>
      ))}
    </ul>
  );
}
