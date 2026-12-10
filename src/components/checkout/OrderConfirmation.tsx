"use client";
import { ButtonLink } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";
import { PAYMENT_CONFIG } from "@/lib/payments";
import { formatINR } from "@/lib/pricing";
import { useStore } from "@/lib/store";

export function OrderConfirmation({ reference }: { reference?: string }) {
  const orders = useStore((s) => s.orders);
  const hydrated = useStore((s) => s.hydrated);
  if (!hydrated) return <div className="skeleton h-64" aria-busy="true" />;
  const order = orders.find((o) => o.reference === reference) ?? (reference ? undefined : orders[0]);

  if (!order) {
    return (
      <div className="border border-ink/15 px-6 py-16 text-center">
        <p className="display text-4xl">{reference ? "Order details not found on this device." : "No recent order."}</p>
        {reference && <p className="mt-4 text-sm text-charcoal/80">Reference <strong>{reference}</strong>. Order summaries are stored locally in this demo.</p>}
        <ButtonLink href="/shop" className="mt-8">Continue shopping</ButtonLink>
      </div>
    );
  }
  const method = PAYMENT_CONFIG.methods.find((m) => m.id === order.method)?.label ?? order.method;
  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
      <div>
        <p className="eyebrow text-[11px] text-charcoal/70">Demo order reference</p>
        <p className="display mt-3 text-4xl tabular-nums break-all sm:text-6xl">{order.reference}</p>
        <p className="mt-6 max-w-md leading-relaxed text-charcoal/85">
          A confirmation would be sent to <strong>{order.email}</strong>. This is a demonstration order — <strong>no payment has been taken</strong> and nothing will be shipped.
        </p>
        <dl className="mt-8 grid gap-6 text-sm sm:grid-cols-2">
          <div>
            <dt className="eyebrow mb-2 text-[10px] text-charcoal/70">Delivering to</dt>
            <dd>{order.address.fullName}<br />{order.address.line1}{order.address.line2 ? `, ${order.address.line2}` : ""}<br />{order.address.city}, {order.address.state} {order.address.pin}</dd>
          </div>
          <div>
            <dt className="eyebrow mb-2 text-[10px] text-charcoal/70">Payment method</dt>
            <dd>{method}<br /><span className="text-charcoal/65">Status: demo — not charged</span></dd>
          </div>
        </dl>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/shop">Continue shopping</ButtonLink>
          <ButtonLink href="/account" variant="outline">View order history</ButtonLink>
        </div>
      </div>
      <section aria-label="Order summary" className="bg-stone/50 p-6">
        <h2 className="eyebrow mb-5 text-[12px]">Order summary</h2>
        <ul className="divide-y divide-ink/15">
          {order.items.map((it) => (
            <li key={`${it.productId}-${it.size}-${it.color}`} className="flex items-center gap-4 py-4">
              <span className="relative h-24 w-[72px] shrink-0 bg-stone"><SafeImage src={it.image} alt={it.name} fill sizes="72px" quality={60} className="object-cover" /></span>
              <div className="flex-1 text-sm"><p>{it.name}</p><p className="mt-1 text-charcoal/70">{it.color} · {it.size} · Qty {it.qty}</p></div>
              <p className="text-sm tabular-nums">{formatINR(it.price * it.qty)}</p>
            </li>
          ))}
        </ul>
        <dl className="mt-4 space-y-2 border-t border-ink/15 pt-4 text-sm">
          <div className="flex justify-between"><dt>Subtotal</dt><dd className="tabular-nums">{formatINR(order.subtotal)}</dd></div>
          <div className="flex justify-between"><dt>Delivery</dt><dd className="tabular-nums">{order.shipping ? formatINR(order.shipping) : "Free"}</dd></div>
          <div className="flex justify-between border-t border-ink/15 pt-3 text-base"><dt>Total</dt><dd className="tabular-nums">{formatINR(order.total)}</dd></div>
        </dl>
      </section>
    </div>
  );
}
