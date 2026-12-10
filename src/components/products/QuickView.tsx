"use client";
import Link from "next/link";
import { useRef } from "react";
import { PurchasePanel } from "@/components/products/PurchasePanel";
import { SafeImage } from "@/components/ui/SafeImage";
import { categoryLabel, getProduct } from "@/data/products";
import { useDialog } from "@/hooks/useDialog";
import { formatINR } from "@/lib/pricing";
import { actions, useStore } from "@/lib/store";

export function QuickView() {
  const id = useStore((s) => s.quickView);
  const product = id ? getProduct(id) : undefined;
  const ref = useRef<HTMLDivElement>(null);
  useDialog(!!product, actions.closeQuickView, ref);
  if (!product) return null;
  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-6">
      <button aria-label="Close quick view" className="anim-fade absolute inset-0 bg-ink/60" onClick={actions.closeQuickView} tabIndex={-1} />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={`Quick view: ${product.name}`}
        tabIndex={-1}
        className="anim-rise relative grid max-h-[92dvh] w-full max-w-4xl overflow-y-auto bg-ivory sm:grid-cols-2"
      >
        <div className="relative aspect-[4/3] bg-stone sm:aspect-auto sm:min-h-[520px]">
          <SafeImage src={product.images[0]} alt={`${product.name} — ${categoryLabel(product.category)}`} fill sizes="(min-width:640px) 420px, 100vw" className="object-cover" />
        </div>
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="eyebrow text-[10px] text-charcoal/70">{categoryLabel(product.category)}</p>
              <h2 className="font-display mt-2 text-3xl">{product.name}</h2>
              <p className="mt-2 tabular-nums">{formatINR(product.price)}</p>
            </div>
            <button onClick={actions.closeQuickView} aria-label="Close" className="-mt-2 -mr-3 h-11 w-11 text-2xl leading-none" data-autofocus>
              ×
            </button>
          </div>
          <p className="mt-4 mb-6 text-sm leading-relaxed text-charcoal/80">{product.description}</p>
          <PurchasePanel product={product} compact />
          <Link href={`/product/${product.id}`} onClick={actions.closeQuickView} className="link-underline eyebrow mt-6 inline-block text-[11px]">
            View full details
          </Link>
        </div>
      </div>
    </div>
  );
}
