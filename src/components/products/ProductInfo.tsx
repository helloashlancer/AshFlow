import { PurchasePanel } from "@/components/products/PurchasePanel";
import { categoryLabel, type Product } from "@/data/products";
import { FREE_SHIPPING_THRESHOLD, formatINR } from "@/lib/pricing";

function Accordion({ title, children, open = false }: { title: string; children: React.ReactNode; open?: boolean }) {
  return (
    <details className="group border-b border-ink/15" open={open}>
      <summary className="eyebrow flex min-h-14 cursor-pointer list-none items-center justify-between text-[11px] [&::-webkit-details-marker]:hidden">
        {title}
        <span aria-hidden className="text-lg transition-transform group-open:rotate-45">+</span>
      </summary>
      <div className="pb-5 text-sm leading-relaxed text-charcoal/85">{children}</div>
    </details>
  );
}

export function ProductInfo({ product }: { product: Product }) {
  const status = product.stock <= 0 ? "Sold out" : product.stock <= 5 ? "Low stock" : "In stock";
  return (
    <div>
      <p className="eyebrow text-[11px] text-charcoal/70">
        {categoryLabel(product.category)} · {product.gender === "unisex" ? "Unisex" : product.gender === "men" ? "Men" : "Women"}
      </p>
      <h1 className="display mt-3 text-[40px] sm:text-5xl">{product.name}</h1>
      <div className="mt-4 flex flex-wrap items-baseline gap-x-5 gap-y-1">
        <p className="text-xl tabular-nums">{formatINR(product.price)}</p>
        <p className="text-xs text-charcoal/65">Inclusive of all taxes</p>
        <p className={`eyebrow text-[10px] ${product.stock <= 0 ? "text-oxide" : "text-charcoal/80"}`}>
          {status} · {product.sku}
        </p>
      </div>
      <p className="mt-6 mb-8 max-w-prose leading-relaxed text-charcoal/85">{product.description}</p>
      <PurchasePanel product={product} />
      <div className="mt-10 border-t border-ink/15">
        <Accordion title="Product details" open>
          <ul className="list-inside list-disc space-y-1">{product.details.map((d) => <li key={d}>{d}</li>)}</ul>
        </Accordion>
        <Accordion title="Fabric">{product.fabric}</Accordion>
        <Accordion title="Care instructions">
          <ul className="list-inside list-disc space-y-1">{product.care.map((d) => <li key={d}>{d}</li>)}</ul>
        </Accordion>
        <Accordion title="Delivery">
          Free standard delivery on orders above {formatINR(FREE_SHIPPING_THRESHOLD)}; otherwise ₹149. Metro cities 2–4 business days, rest of India 4–7 business days. Cash on delivery available up to ₹25,000.
        </Accordion>
        <Accordion title="Returns">Free returns and exchanges within 14 days of delivery for unworn items with tags attached. Full details in our shipping &amp; returns policy.</Accordion>
      </div>
    </div>
  );
}
