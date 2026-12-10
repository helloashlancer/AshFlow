"use client";
import { CartLineItem, CartSummary } from "@/components/cart/CartParts";
import { ButtonLink } from "@/components/ui/Button";
import { useStore } from "@/lib/store";

export function CartView() {
  const cart = useStore((s) => s.cart);
  const hydrated = useStore((s) => s.hydrated);
  if (!hydrated) return <div className="skeleton h-64" aria-busy="true" aria-label="Loading your bag" />;
  if (cart.length === 0) {
    return (
      <div className="border border-ink/15 px-6 py-20 text-center">
        <p className="display text-5xl">Your bag is empty.</p>
        <p className="mx-auto mt-4 max-w-sm text-charcoal/80">Pieces you add will wait for you here. Your bag is saved on this device.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/shop">Continue shopping</ButtonLink>
          <ButtonLink href="/wishlist" variant="outline">
            View wishlist
          </ButtonLink>
        </div>
      </div>
    );
  }
  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_400px] lg:gap-20">
      <ul className="divide-y divide-ink/15 border-y border-ink/15">
        {cart.map((l) => (
          <li key={l.key}>
            <CartLineItem line={l} />
          </li>
        ))}
      </ul>
      <aside className="h-fit bg-stone/50 p-6 lg:sticky lg:top-[calc(var(--header-h)+24px)]" aria-label="Order summary">
        <h2 className="eyebrow mb-6 text-[12px]">Summary</h2>
        <CartSummary />
        <ButtonLink href="/checkout" className="mt-6 w-full">
          Proceed to checkout
        </ButtonLink>
        <ButtonLink href="/shop" variant="outline" className="mt-3 w-full">
          Continue shopping
        </ButtonLink>
      </aside>
    </div>
  );
}
