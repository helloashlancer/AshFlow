"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { CATEGORIES } from "@/data/products";
import { actions, selCount, useStore } from "@/lib/store";

type NavItem = { label: string; href: string; menu?: { label: string; href: string }[]; feature?: { href: string; title: string; text: string; image: string } };

const catLinks = (base: string) => [
  { label: "All " + (base === "/men" ? "Menswear" : "Womenswear"), href: base },
  ...CATEGORIES.map((c) => ({ label: c.label, href: `${base}?category=${c.key}` })),
];

export const NAV: NavItem[] = [
  { label: "New Arrivals", href: "/new-arrivals" },
  {
    label: "Men",
    href: "/men",
    menu: catLinks("/men"),
    feature: { href: "/shop?collection=after-hours", title: "After Hours", text: "Technical shells, leather and utility cuts.", image: "/images/afterhours.jpg" },
  },
  {
    label: "Women",
    href: "/women",
    menu: catLinks("/women"),
    feature: { href: "/product/monolith-trench", title: "Monolith Trench", text: "Double-faced wool. Architectural line.", image: "/images/signature.jpg" },
  },
  {
    label: "Collections",
    href: "/collections",
    menu: [
      { label: "All collections", href: "/collections" },
      { label: "The Essentials", href: "/shop?collection=essentials" },
      { label: "After Hours", href: "/shop?collection=after-hours" },
      { label: "Signature pieces", href: "/collections#signature" },
    ],
    feature: { href: "/shop?collection=essentials", title: "The Essentials", text: "Quiet foundations in stone and ivory.", image: "/images/essentials.jpg" },
  },
  { label: "About", href: "/about" },
];

const Icon = {
  search: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
      <circle cx="10.500" cy="10.500" r="6.500" />
      <path d="m15.500 15.500 5 5" />
    </svg>
  ),
  user: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c1-4.500 4-6.500 8-6.500s7 2 8 6.500" />
    </svg>
  ),
  bag: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
      <path d="M5 8h14l-1 12H6L5 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  ),
  heart: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
      <path d="M12 20.500s-7.500-4.600-9.200-9.400C1.700 7.700 4 4.500 7.200 4.500c2 0 3.700 1.100 4.800 2.800 1.100-1.700 2.800-2.800 4.800-2.800 3.200 0 5.500 3.200 4.400 6.600-1.700 4.800-9.200 9.400-9.200 9.400Z" />
    </svg>
  ),
};

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const sentinel = useRef<HTMLDivElement>(null);
  const count = useStore(selCount);
  const wishCount = useStore((s) => s.wishlist.length);

  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setScrolled(!e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || !isHome || !!open;
  const tone = solid ? "bg-ivory text-ink border-b border-ink/10" : "bg-transparent text-ivory border-b border-transparent";
  const iconBtn = "relative flex h-11 min-w-11 items-center justify-center gap-2";
  const current = NAV.find((n) => n.label === open);

  return (
    <>
      <div ref={sentinel} aria-hidden className="pointer-events-none absolute top-0 left-0 h-[60px] w-px" />
      <header className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,border-color] duration-500 ${tone}`} onMouseLeave={() => setOpen(null)}>
        <div className="wrap grid h-[var(--header-h)] grid-cols-[auto_1fr_auto] items-center lg:grid-cols-[1fr_auto_1fr]">
          <div className="flex items-center">
            <button className={`${iconBtn} -ml-3 lg:hidden`} onClick={actions.openMenu} aria-label="Open menu" aria-haspopup="dialog">
              <svg width="22" height="14" viewBox="0 0 22 14" stroke="currentColor" strokeWidth="1.3" aria-hidden>
                <path d="M0 1h22M0 13h14" />
              </svg>
            </button>
            <Logo className="hidden lg:inline-flex" />
          </div>

          <div className="flex justify-center lg:hidden">
            <Logo compact />
          </div>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-9 xl:gap-11">
              {NAV.map((n) => (
                <li
                  key={n.label}
                  onMouseEnter={() => setOpen(n.menu ? n.label : null)}
                  onFocus={() => setOpen(n.menu ? n.label : null)}
                  onBlur={(e) => {
                    if (!e.currentTarget.parentElement?.contains(e.relatedTarget as Node)) setOpen(null);
                  }}
                >
                  <Link
                    href={n.href}
                    aria-current={pathname === n.href ? "page" : undefined}
                    aria-expanded={n.menu ? open === n.label : undefined}
                    className="link-underline eyebrow flex min-h-11 items-center text-[11px]"
                    onClick={() => setOpen(null)}
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center justify-end lg:col-start-3 lg:row-start-1">
            <button className={`${iconBtn} eyebrow text-[11px]`} onClick={actions.openSearch} aria-label="Search" aria-haspopup="dialog">
              {Icon.search}
              <span className="hidden xl:inline link-underline">Search</span>
            </button>
            <Link href="/account" className={`${iconBtn} eyebrow hidden text-[11px] sm:flex`} aria-label="Account">
              {Icon.user}
              <span className="hidden xl:inline link-underline">Account</span>
            </Link>
            <Link href="/wishlist" className={`${iconBtn} hidden sm:flex`} aria-label={`Wishlist, ${wishCount} saved`}>
              {Icon.heart}
              {wishCount > 0 && <span className="absolute top-2 right-1 h-1.5 w-1.5 rounded-full bg-current" />}
            </Link>
            <button className={`${iconBtn} eyebrow -mr-2 text-[11px] lg:mr-0`} onClick={actions.openCart} aria-label={`Open bag, ${count} items`} aria-haspopup="dialog">
              {Icon.bag}
              <span className="hidden xl:inline link-underline">Bag</span>
              <span key={count} className={`tabular-nums ${count ? "anim-pop" : "opacity-60"}`} aria-hidden>
                {count}
              </span>
            </button>
          </div>
        </div>

        {current?.menu && (
          <div className="anim-fade hidden border-t border-ink/10 bg-ivory text-ink lg:block">
            <div className="wrap grid grid-cols-[1fr_380px] gap-16 py-10">
              <ul className="grid auto-rows-min grid-cols-2 gap-x-10 gap-y-1">
                {current.menu.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} onClick={() => setOpen(null)} className="font-display flex min-h-11 items-center text-3xl transition-opacity hover:opacity-60">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              {current.feature && (
                <Link href={current.feature.href} onClick={() => setOpen(null)} className="group grid grid-cols-[120px_1fr] items-center gap-5">
                  <span className="relative block aspect-[3/4] overflow-hidden bg-stone">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={current.feature.image} alt="" loading="lazy" width={120} height={160} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </span>
                  <span>
                    <span className="eyebrow block text-[10px] text-charcoal/70">Featured</span>
                    <span className="font-display mt-2 block text-2xl">{current.feature.title}</span>
                    <span className="mt-1 block text-sm text-charcoal/75">{current.feature.text}</span>
                  </span>
                </Link>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
