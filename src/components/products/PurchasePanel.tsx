"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { WishlistButton } from "@/components/products/ProductCard";
import { Button } from "@/components/ui/Button";
import { PALETTE, type Product } from "@/data/products";
import { formatINR } from "@/lib/pricing";
import { actions, maxQtyFor } from "@/lib/store";

export function PurchasePanel({ product, compact = false }: { product: Product; compact?: boolean }) {
  const router = useRouter();
  const [size, setSize] = useState<string | null>(product.sizes.length === 1 ? product.sizes[0] : null);
  const [color, setColor] = useState(product.colors[0]);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");
  const [shake, setShake] = useState(0);
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => void (timer.current && clearTimeout(timer.current)), []);

  const soldOut = product.stock <= 0;
  const max = maxQtyFor(product.id);

  function validate() {
    if (!size) {
      setError("Please select a size to continue.");
      setShake((n) => n + 1);
      return false;
    }
    setError("");
    return true;
  }

  function add() {
    if (added || !validate() || !size) return;
    const res = actions.addToCart(product.id, size, color, qty);
    if (res.ok) {
      setAdded(true);
      timer.current = setTimeout(() => setAdded(false), 1400);
    } else setError(res.message);
  }

  function buyNow() {
    if (!validate() || !size) return;
    const res = actions.addToCart(product.id, size, color, qty, false);
    if (res.ok || res.message.startsWith("You already")) router.push("/checkout");
    else setError(res.message);
  }

  return (
    <div className={compact ? "space-y-5" : "space-y-7"}>
      <fieldset>
        <legend className="label mb-3 flex w-full justify-between">
          <span>Colour</span>
          <span className="text-charcoal/70 normal-case tracking-normal">{color}</span>
        </legend>
        <div className="flex flex-wrap gap-3" role="radiogroup" aria-label="Colour">
          {product.colors.map((c) => (
            <button
              key={c}
              type="button"
              role="radio"
              aria-checked={color === c}
              aria-label={c}
              title={c}
              onClick={() => setColor(c)}
              className={`h-11 w-11 rounded-full border p-1 transition ${color === c ? "border-ink" : "border-transparent hover:border-ink/40"}`}
            >
              <span className="block h-full w-full rounded-full border border-ink/20" style={{ background: PALETTE[c] }} />
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset key={shake} className={shake ? "anim-shake" : ""}>
        <legend className="label mb-3 flex w-full justify-between">
          <span>Size</span>
          <span className="text-charcoal/70 normal-case tracking-normal">{size ?? "Select"}</span>
        </legend>
        <div className="grid grid-cols-5 gap-2" role="radiogroup" aria-label="Size">
          {product.sizes.map((s) => {
            const out = product.soldOutSizes?.includes(s) || soldOut;
            const sel = size === s;
            return (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={sel}
                disabled={out}
                onClick={() => {
                  setSize(s);
                  setError("");
                }}
                className={`relative min-h-12 border text-[13px] transition-colors ${
                  sel ? "border-ink bg-ink text-ivory" : "border-ink/30 hover:border-ink"
                } ${out ? "cursor-not-allowed text-ink/30 line-through hover:border-ink/30" : ""} ${product.sizes.length === 1 ? "col-span-5" : ""}`}
              >
                {s}
                {out && <span className="sr-only"> (unavailable)</span>}
              </button>
            );
          })}
        </div>
        {error && (
          <p role="alert" className="err">
            {error}
          </p>
        )}
      </fieldset>

      {!soldOut && (
        <div className="flex items-center justify-between">
          <span className="label mb-0">Quantity</span>
          <div className="flex items-center border border-ink/30" role="group" aria-label="Quantity">
            <button type="button" className="h-12 w-12 text-lg" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1}>
              −
            </button>
            <output className="w-10 text-center tabular-nums" aria-live="polite">
              {qty}
            </output>
            <button type="button" className="h-12 w-12 text-lg" aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(max, q + 1))} disabled={qty >= max}>
              +
            </button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {soldOut ? (
          <>
            <p role="status" className="border border-oxide px-4 py-3 text-sm text-oxide">
              Sold out — this piece is not available right now. Save it to your wishlist and check back soon.
            </p>
            <Button className="w-full" disabled>
              Sold out
            </Button>
          </>
        ) : (
          <>
            <Button className="w-full" onClick={add} aria-live="polite">
              {added ? "Added to bag ✓" : `Add to bag · ${formatINR(product.price * qty)}`}
            </Button>
            <Button className="w-full" variant="outline" onClick={buyNow}>
              Buy now
            </Button>
          </>
        )}
        {!compact && (
          <div className="flex items-center justify-between pt-1 text-sm">
            <span className="flex items-center gap-1">
              <WishlistButton id={product.id} name={product.name} className="-ml-3" /> Save to wishlist
            </span>
            {!soldOut && product.stock <= 5 && <span className="text-oxide">Only {product.stock} left</span>}
          </div>
        )}
      </div>
    </div>
  );
}
