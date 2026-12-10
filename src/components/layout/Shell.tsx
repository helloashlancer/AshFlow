"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { CartLineItem, CartSummary } from "@/components/cart/CartParts";
import { NAV } from "@/components/layout/Header";
import { QuickView } from "@/components/products/QuickView";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { SafeImage } from "@/components/ui/SafeImage";
import { categoryLabel, products, searchProducts } from "@/data/products";
import { useDialog } from "@/hooks/useDialog";
import { formatINR } from "@/lib/pricing";
import { actions, hydrate, selCount, syncFromStorage, useStore } from "@/lib/store";

function CartDrawer() {
  const open = useStore((s) => s.cartOpen);
  const cart = useStore((s) => s.cart);
  const count = useStore(selCount);
  const ref = useRef<HTMLDivElement>(null);
  useDialog(open, actions.closeCart, ref);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[80]">
      <button aria-label="Close bag" tabIndex={-1} className="anim-fade absolute inset-0 bg-ink/55" onClick={actions.closeCart} />
      <aside
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        tabIndex={-1}
        className="anim-slide-r absolute inset-y-0 right-0 flex w-full max-w-[460px] flex-col bg-ivory"
      >
        <div className="flex items-center justify-between border-b border-ink/15 px-5 py-2 sm:px-8">
          <h2 className="eyebrow text-[12px]">Your bag ({count})</h2>
          <button onClick={actions.closeCart} className="h-12 w-12 text-2xl leading-none" aria-label="Close bag" data-autofocus>
            ×
          </button>
        </div>
        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <p className="display text-4xl">Your bag is empty.</p>
            <p className="mt-4 text-sm text-charcoal/75">Pieces you add will wait for you here.</p>
            <ButtonLink href="/shop" className="mt-8" onClick={actions.closeCart}>
              Continue shopping
            </ButtonLink>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-ink/10 overflow-y-auto px-5 sm:px-8">
              {cart.map((l) => (
                <li key={l.key}>
                  <CartLineItem line={l} compact onNavigate={actions.closeCart} />
                </li>
              ))}
            </ul>
            <div className="border-t border-ink/15 px-5 py-5 sm:px-8">
              <CartSummary />
              <div className="mt-5 grid gap-3">
                <ButtonLink href="/checkout" onClick={actions.closeCart}>
                  Proceed to checkout
                </ButtonLink>
                <div className="flex justify-between text-sm">
                  <button onClick={actions.closeCart} className="link-underline min-h-11">
                    Continue shopping
                  </button>
                  <Link href="/cart" onClick={actions.closeCart} className="link-underline flex min-h-11 items-center">
                    View full bag
                  </Link>
                </div>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

const POPULAR_TERMS = ["Hoodie", "Trench", "Linen", "Leather", "Black", "Trousers"];

function SearchOverlay() {
  const open = useStore((s) => s.searchOpen);
  const router = useRouter();
  const [q, setQ] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  useDialog(open, actions.closeSearch, ref);
  const results = useMemo(() => (q.trim() ? searchProducts(q) : []), [q]);
  const suggested = useMemo(() => [...products].sort((a, b) => b.popularity - a.popularity).slice(0, 4), []);
  if (!open) return null;

  const close = () => {
    actions.closeSearch();
    setQ("");
  };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!q.trim()) return;
    router.push(`/search?q=${encodeURIComponent(q.trim())}`);
    close();
  };

  return (
    <div className="fixed inset-0 z-[85]">
      <button aria-label="Close search" tabIndex={-1} className="anim-fade absolute inset-0 bg-ink/55" onClick={close} />
      <div ref={ref} role="dialog" aria-modal="true" aria-label="Search" tabIndex={-1} className="anim-fade absolute inset-x-0 top-0 max-h-[100dvh] overflow-y-auto bg-ivory">
        <div className="wrap py-5 md:py-8">
          <form onSubmit={submit} role="search" className="flex items-center gap-3 border-b border-ink">
            <label htmlFor="overlay-search" className="sr-only">
              Search products
            </label>
            <input
              id="overlay-search"
              data-autofocus
              type="search"
              inputMode="search"
              autoComplete="off"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search pieces, categories, colours"
              className="font-display min-h-14 w-full bg-transparent text-2xl focus:outline-none md:text-4xl"
            />
            {q && (
              <button type="button" onClick={() => setQ("")} className="eyebrow min-h-11 shrink-0 text-[10px]">
                Clear
              </button>
            )}
            <button type="button" onClick={close} aria-label="Close search" className="h-11 w-11 shrink-0 text-2xl">
              ×
            </button>
          </form>

          <div className="py-8" aria-live="polite">
            {!q.trim() && (
              <>
                <p className="eyebrow text-[11px] text-charcoal/70">Popular searches</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {POPULAR_TERMS.map((t) => (
                    <button key={t} onClick={() => setQ(t)} className="min-h-11 border border-ink/25 px-4 text-xs tracking-[0.16em] uppercase transition hover:bg-ink hover:text-ivory">
                      {t}
                    </button>
                  ))}
                </div>
              </>
            )}
            {q.trim() && results.length > 0 && (
              <>
                <p className="eyebrow mb-4 text-[11px] text-charcoal/70">
                  {results.length} {results.length === 1 ? "result" : "results"}
                </p>
                <ul className="grid gap-x-10 md:grid-cols-2">
                  {results.slice(0, 6).map((p) => (
                    <li key={p.id}>
                      <Link href={`/product/${p.id}`} onClick={close} className="flex items-center gap-4 border-b border-ink/10 py-3 transition-opacity hover:opacity-70">
                        <span className="relative h-20 w-16 shrink-0 bg-stone">
                          <SafeImage src={p.images[0]} alt="" fill sizes="64px" quality={60} className="object-cover" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate">{p.name}</span>
                          <span className="eyebrow text-[10px] text-charcoal/65">{categoryLabel(p.category)}</span>
                        </span>
                        <span className="text-sm tabular-nums">{formatINR(p.price)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href={`/search?q=${encodeURIComponent(q.trim())}`} onClick={close} className="link-underline eyebrow mt-6 inline-block text-[11px]">
                  View all {results.length} results
                </Link>
              </>
            )}
            {q.trim() && results.length === 0 && (
              <p className="display text-3xl">
                No results for “{q.trim()}”.
                <span className="mt-2 block font-sans text-sm text-charcoal/75">Check the spelling, or try a category like “hoodie” or “jacket”.</span>
              </p>
            )}
            {(!q.trim() || results.length === 0) && (
              <div className="mt-10">
                <p className="eyebrow mb-4 text-[11px] text-charcoal/70">Suggested for you</p>
                <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
                  {suggested.map((p) => (
                    <li key={p.id}>
                      <Link href={`/product/${p.id}`} onClick={close} className="block">
                        <span className="relative block aspect-[3/4] bg-stone">
                          <SafeImage src={p.images[0]} alt={p.name} fill sizes="(min-width:768px) 22vw, 45vw" quality={60} className="object-cover" />
                        </span>
                        <span className="mt-2 flex justify-between gap-2 text-sm">
                          <span>{p.name}</span>
                          <span className="tabular-nums">{formatINR(p.price)}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileMenu() {
  const open = useStore((s) => s.menuOpen);
  const count = useStore(selCount);
  const ref = useRef<HTMLDivElement>(null);
  useDialog(open, actions.closeMenu, ref);
  if (!open) return null;
  const link = "font-display flex min-h-12 items-center text-[34px] leading-none";
  return (
    <div className="fixed inset-0 z-[85] lg:hidden">
      <button aria-label="Close menu" tabIndex={-1} className="anim-fade absolute inset-0 bg-ink/55" onClick={actions.closeMenu} />
      <div ref={ref} role="dialog" aria-modal="true" aria-label="Menu" tabIndex={-1} className="anim-slide-l absolute inset-y-0 left-0 flex w-[88vw] max-w-sm flex-col overflow-y-auto bg-ivory">
        <div className="flex items-center justify-between px-5 py-2">
          <Logo compact />
          <button onClick={actions.closeMenu} aria-label="Close menu" className="h-12 w-12 text-2xl" data-autofocus>
            ×
          </button>
        </div>
        <nav aria-label="Mobile" className="flex-1 px-5 py-6">
          <ul className="space-y-2">
            {NAV.map((n) => (
              <li key={n.label}>
                {n.menu && n.label !== "Collections" ? (
                  <details className="group">
                    <summary className={`${link} cursor-pointer list-none justify-between [&::-webkit-details-marker]:hidden`}>
                      {n.label}
                      <span aria-hidden className="text-2xl transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <ul className="mt-1 mb-4 grid gap-0.5 border-l border-ink/20 pl-4">
                      {n.menu.map((m) => (
                        <li key={m.label}>
                          <Link href={m.href} onClick={actions.closeMenu} className="flex min-h-11 items-center text-[15px]">
                            {m.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                ) : (
                  <Link href={n.href} onClick={actions.closeMenu} className={link}>
                    {n.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="grid grid-cols-2 gap-px border-t border-ink/15 bg-ink/15 text-[11px] tracking-[0.2em] uppercase">
          {[
            { href: "/account", label: "Account" },
            { href: "/wishlist", label: "Wishlist" },
            { href: "/search", label: "Search" },
            { href: "/cart", label: `Bag (${count})` },
          ].map((l) => (
            <Link key={l.href} href={l.href} onClick={actions.closeMenu} className="flex min-h-14 items-center justify-center bg-ivory">
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function Toast() {
  const toast = useStore((s) => s.toast);
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-[120] flex justify-center px-4" role="status" aria-live="polite">
      {toast && (
        <p key={toast.id} className="anim-rise bg-ink px-5 py-3 text-center text-sm text-ivory shadow-lg">
          {toast.message}
        </p>
      )}
    </div>
  );
}

/** Client-side shell: hydrates persisted state and hosts overlays. */
export function Shell() {
  useEffect(() => {
    hydrate();
    const onStorage = (e: StorageEvent) => e.key === "ashflow:v1" && syncFromStorage();
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);
  return (
    <>
      <CartDrawer />
      <SearchOverlay />
      <MobileMenu />
      <QuickView />
      <Toast />
    </>
  );
}
