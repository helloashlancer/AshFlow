"use client";
import { useEffect, useMemo, useState } from "react";
import { ProductCard } from "@/components/products/ProductCard";
import {
  ALL_SIZES,
  CATEGORIES,
  PALETTE,
  products as allProducts,
  searchProducts,
  type CategoryKey,
  type CollectionKey,
  type Gender,
} from "@/data/products";
import { formatINR } from "@/lib/pricing";

export type CatalogueBase = { gender?: Exclude<Gender, "unisex">; collection?: CollectionKey; newOnly?: boolean };
type Sort = "newest" | "popular" | "price-asc" | "price-desc";

const PRICE_BANDS = [
  { label: "Under ₹5,000", min: 0, max: 5000 },
  { label: "₹5,000 – ₹10,000", min: 5000, max: 10000 },
  { label: "₹10,000 – ₹20,000", min: 10000, max: 20000 },
  { label: "Above ₹20,000", min: 20000, max: Infinity },
];

export function Catalogue({
  base = {},
  initialCategory = "all",
  initialQuery = "",
  defaultSort = "popular",
  showSearch = true,
}: {
  base?: CatalogueBase;
  initialCategory?: CategoryKey | "all";
  initialQuery?: string;
  defaultSort?: Sort;
  showSearch?: boolean;
}) {
  const [category, setCategory] = useState<CategoryKey | "all">(initialCategory);
  const [query, setQuery] = useState(initialQuery);
  const [band, setBand] = useState<number | null>(null);
  const [sizes, setSizes] = useState<string[]>([]);
  const [colors, setColors] = useState<string[]>([]);
  const [inStock, setInStock] = useState(false);
  const [sort, setSort] = useState<Sort>(defaultSort);
  const [open, setOpen] = useState(false);

  const pool = useMemo(
    () =>
      allProducts.filter(
        (p) =>
          (!base.gender || p.gender === base.gender || p.gender === "unisex") &&
          (!base.collection || p.collection === base.collection) &&
          (!base.newOnly || p.isNew),
      ),
    [base.gender, base.collection, base.newOnly],
  );
  const sizeOptions = useMemo(() => ALL_SIZES.filter((s) => pool.some((p) => p.sizes.includes(s))), [pool]);
  const colorOptions = useMemo(() => Object.keys(PALETTE).filter((c) => pool.some((p) => p.colors.includes(c))), [pool]);
  const catOptions = useMemo(() => CATEGORIES.filter((c) => pool.some((p) => p.category === c.key)), [pool]);

  const results = useMemo(() => {
    let list = searchProducts(query, pool);
    if (category !== "all") list = list.filter((p) => p.category === category);
    if (band !== null) list = list.filter((p) => p.price >= PRICE_BANDS[band].min && p.price < PRICE_BANDS[band].max);
    if (sizes.length) list = list.filter((p) => sizes.some((s) => p.sizes.includes(s) && !p.soldOutSizes?.includes(s)));
    if (colors.length) list = list.filter((p) => colors.some((c) => p.colors.includes(c)));
    if (inStock) list = list.filter((p) => p.stock > 0);
    const sorted = [...list];
    if (sort === "newest") sorted.sort((a, b) => b.releasedAt.localeCompare(a.releasedAt));
    if (sort === "popular") sorted.sort((a, b) => b.popularity - a.popularity);
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    return sorted;
  }, [pool, query, category, band, sizes, colors, inStock, sort]);

  const activeCount = (band !== null ? 1 : 0) + sizes.length + colors.length + (inStock ? 1 : 0);
  const anyActive = activeCount > 0 || category !== "all" || query.trim() !== "";

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    category === "all" ? params.delete("category") : params.set("category", category);
    query.trim() ? params.set("q", query.trim()) : params.delete("q");
    const qs = params.toString();
    window.history.replaceState(null, "", window.location.pathname + (qs ? `?${qs}` : ""));
  }, [category, query]);

  const toggle = <T,>(arr: T[], v: T, set: (a: T[]) => void) => set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  const clear = () => {
    setCategory("all");
    setQuery("");
    setBand(null);
    setSizes([]);
    setColors([]);
    setInStock(false);
  };

  const chip = (active: boolean) =>
    `min-h-11 whitespace-nowrap border px-4 text-[11px] tracking-[0.18em] uppercase transition-colors ${
      active ? "border-ink bg-ink text-ivory" : "border-ink/25 hover:border-ink"
    }`;

  return (
    <section aria-label="Product catalogue">
      <div className="-mx-5 overflow-x-auto px-5 md:mx-0 md:px-0 no-scrollbar">
        <div className="flex gap-2 pb-1" role="group" aria-label="Category">
          <button className={chip(category === "all")} aria-pressed={category === "all"} onClick={() => setCategory("all")}>
            All
          </button>
          {catOptions.map((c) => (
            <button key={c.key} className={chip(category === c.key)} aria-pressed={category === c.key} onClick={() => setCategory(c.key)}>
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-y border-ink/15 py-3">
        <button
          className="eyebrow flex min-h-11 items-center gap-3 text-[11px] lg:hidden"
          aria-expanded={open}
          aria-controls="filters"
          onClick={() => setOpen((o) => !o)}
        >
          Filters{activeCount ? ` (${activeCount})` : ""} <span aria-hidden>{open ? "−" : "+"}</span>
        </button>
        <p className="text-sm text-charcoal/80" role="status" aria-live="polite">
          {results.length} {results.length === 1 ? "piece" : "pieces"}
        </p>
        <div className="flex items-center gap-4">
          {anyActive && (
            <button onClick={clear} className="link-underline eyebrow min-h-11 text-[11px]">
              Clear all
            </button>
          )}
          <label className="flex items-center gap-3 text-sm">
            <span className="eyebrow hidden text-[11px] sm:inline">Sort</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="min-h-11 border-0 bg-transparent pr-2 text-sm focus:outline-none"
              aria-label="Sort products"
            >
              <option value="popular">Popularity</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </select>
          </label>
        </div>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[240px_1fr] xl:grid-cols-[260px_1fr]">
        <aside id="filters" className={`${open ? "block" : "hidden"} space-y-8 lg:sticky lg:top-[calc(var(--header-h)+24px)] lg:block lg:self-start`} aria-label="Filters">
          {showSearch && (
            <div>
              <label htmlFor="cat-search" className="label">
                Search
              </label>
              <input
                id="cat-search"
                type="search"
                inputMode="search"
                className="field"
                placeholder="Hoodie, linen, black…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          )}
          <fieldset>
            <legend className="label mb-3">Price</legend>
            <div className="flex flex-col gap-1">
              {PRICE_BANDS.map((b, i) => (
                <label key={b.label} className="flex min-h-11 cursor-pointer items-center gap-3 text-sm">
                  <input type="checkbox" className="h-4 w-4 accent-ink" checked={band === i} onChange={() => setBand(band === i ? null : i)} />
                  {b.label}
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="label mb-3">Size</legend>
            <div className="flex flex-wrap gap-2">
              {sizeOptions.map((s) => (
                <button key={s} className={`${chip(sizes.includes(s))} px-3`} aria-pressed={sizes.includes(s)} onClick={() => toggle(sizes, s, setSizes)}>
                  {s}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="label mb-3">Colour</legend>
            <div className="flex flex-wrap gap-2">
              {colorOptions.map((c) => (
                <button
                  key={c}
                  onClick={() => toggle(colors, c, setColors)}
                  aria-pressed={colors.includes(c)}
                  aria-label={c}
                  title={c}
                  className={`h-11 w-11 rounded-full border p-1 ${colors.includes(c) ? "border-ink" : "border-transparent hover:border-ink/40"}`}
                >
                  <span className="block h-full w-full rounded-full border border-ink/20" style={{ background: PALETTE[c] }} />
                </button>
              ))}
            </div>
          </fieldset>
          <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm">
            <input type="checkbox" className="h-4 w-4 accent-ink" checked={inStock} onChange={(e) => setInStock(e.target.checked)} />
            In stock only
          </label>
        </aside>

        <div>
          {results.length ? (
            <ul className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 md:grid-cols-3 xl:gap-x-6">
              {results.map((p, i) => (
                <li key={p.id}>
                  <ProductCard product={p} priority={i < 2} sizes="(min-width:1280px) 28vw, (min-width:768px) 32vw, 50vw" />
                </li>
              ))}
            </ul>
          ) : (
            <div className="border border-ink/15 px-6 py-16 text-center" role="status">
              <p className="display text-4xl">Nothing matches.</p>
              <p className="mx-auto mt-4 max-w-sm text-sm text-charcoal/80">Try removing a filter or searching for something broader — a category, a colour, a fabric.</p>
              <button onClick={clear} className="btn btn-dark mt-8">
                Clear all filters
              </button>
              <p className="mt-6 text-xs text-charcoal/60">Prices from {formatINR(Math.min(...allProducts.map((p) => p.price)))}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
