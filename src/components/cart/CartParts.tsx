"use client";
import Link from "next/link";
import { SafeImage } from "@/components/ui/SafeImage";
import { PALETTE, getProduct } from "@/data/products";
import { FREE_SHIPPING_THRESHOLD, formatINR } from "@/lib/pricing";
import { actions, maxQtyFor, useCartTotals, type CartLine } from "@/lib/store";

export function CartLineItem({ line, compact = false, onNavigate }: { line: CartLine; compact?: boolean; onNavigate?: () => void }) {
  const p = getProduct(line.productId);
  if (!p) return null;
  const max = maxQtyFor(p.id);
  return (
    <div className={`flex gap-4 ${compact ? "py-5" : "py-6"}`}>
      <Link href={`/product/${p.id}`} onClick={onNavigate} className={`relative block shrink-0 bg-stone ${compact ? "h-28 w-[84px]" : "h-36 w-28 sm:h-44 sm:w-[132px]"}`}>
        <SafeImage src={p.images[0]} alt={p.name} fill sizes="132px" quality={60} className="object-cover" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex justify-between gap-3">
          <div className="min-w-0">
            <Link href={`/product/${p.id}`} onClick={onNavigate} className="link-underline">
              {p.name}
            </Link>
            <p className="mt-1.5 flex items-center gap-2 text-xs text-charcoal/75">
              <span className="inline-block h-3 w-3 rounded-full border border-ink/25" style={{ background: PALETTE[line.color] }} aria-hidden />
              {line.color}
            </p>
          </div>
          <p className="text-sm tabular-nums">{formatINR(p.price * line.qty)}</p>
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1 pt-3">
          {p.sizes.length > 1 ? (
            <label className="flex items-center gap-2 text-xs">
              <span className="text-charcoal/75">Size</span>
              <select
                value={line.size}
                onChange={(e) => actions.changeSize(line.key, e.target.value)}
                className="min-h-11 border-0 border-b border-ink/30 bg-transparent pr-1 text-sm focus:outline-none"
                aria-label={`Size for ${p.name}`}
              >
                {p.sizes.map((s) => (
                  <option key={s} value={s} disabled={p.soldOutSizes?.includes(s)}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <span className="text-xs text-charcoal/75">{line.size}</span>
          )}
          <div className="flex items-center border border-ink/25" role="group" aria-label={`Quantity for ${p.name}`}>
            <button className="h-11 w-11" aria-label="Decrease quantity" onClick={() => actions.setQty(line.key, line.qty - 1)}>
              −
            </button>
            <span className="w-7 text-center text-sm tabular-nums" aria-live="polite">
              {line.qty}
            </span>
            <button className="h-11 w-11 disabled:opacity-30" aria-label="Increase quantity" disabled={line.qty >= max} onClick={() => actions.setQty(line.key, line.qty + 1)}>
              +
            </button>
          </div>
          <button onClick={() => actions.removeLine(line.key)} className="link-underline min-h-11 text-xs" aria-label={`Remove ${p.name} from bag`}>
            Remove
          </button>
        </div>
        {line.qty >= max && <p className="text-xs text-oxide">Maximum available quantity.</p>}
      </div>
    </div>
  );
}

export function CartSummary({ showProgress = true }: { showProgress?: boolean }) {
  const { subtotal, shipping, total } = useCartTotals();
  const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
  return (
    <div>
      {showProgress && subtotal > 0 && (
        <div className="mb-5">
          <p className="text-xs text-charcoal/80">
            {remaining > 0 ? `Add ${formatINR(remaining)} more for free delivery.` : "You’ve unlocked free delivery."}
          </p>
          <div className="mt-2 h-px bg-ink/20" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100))} aria-label="Progress to free delivery">
            <div className="h-px origin-left bg-ink transition-transform duration-700" style={{ transform: `scaleX(${Math.min(1, subtotal / FREE_SHIPPING_THRESHOLD)})` }} />
          </div>
        </div>
      )}
      <dl className="space-y-2 text-sm">
        <div className="flex justify-between">
          <dt>Subtotal</dt>
          <dd className="tabular-nums">{formatINR(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt>Delivery</dt>
          <dd className="tabular-nums">{shipping === 0 ? "Free" : formatINR(shipping)}</dd>
        </div>
        <div className="flex justify-between border-t border-ink/15 pt-3 text-base">
          <dt>Total</dt>
          <dd className="tabular-nums">{formatINR(total)}</dd>
        </div>
        <p className="text-xs text-charcoal/65">Inclusive of all taxes.</p>
      </dl>
    </div>
  );
}
