import Link from "next/link";
import { ProductRail } from "@/components/products/ProductRail";
import { Arrow, ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SafeImage } from "@/components/ui/SafeImage";
import { COLLECTIONS, categoryLabel, getProduct, newArrivals } from "@/data/products";
import { formatINR } from "@/lib/pricing";

export function NewArrivals() {
  const items = newArrivals().slice(0, 8);
  return (
    <section id="new-arrivals" aria-labelledby="na-title" className="scroll-mt-16 bg-ivory py-20 md:py-32">
      <div className="wrap">
        <Reveal className="mb-10 flex items-end justify-between gap-6 md:mb-4">
          <div>
            <p className="eyebrow text-[11px] text-charcoal/70">01 — Just landed</p>
            <h2 id="na-title" className="display mt-4 text-5xl sm:text-6xl lg:text-7xl">
              New arrivals
            </h2>
          </div>
          <Link href="/new-arrivals" className="link-underline eyebrow hidden items-center gap-3 pb-1 text-[11px] sm:flex">
            View all <Arrow />
          </Link>
        </Reveal>
        <ProductRail items={items} />
        <Link href="/new-arrivals" className="btn btn-outline mt-12 w-full sm:hidden">
          View all new arrivals
        </Link>
      </div>
    </section>
  );
}

export function Campaign() {
  return (
    <section aria-labelledby="campaign-title" className="on-dark relative overflow-hidden bg-ink py-20 text-ivory md:py-32">
      <div className="wrap">
        <p className="eyebrow text-[11px] text-ash">02 — The campaign</p>
        <div className="relative mt-10 grid grid-cols-12 gap-x-3 md:gap-x-6">
          <h2
            id="campaign-title"
            className="display relative z-10 col-span-12 text-[clamp(44px,13vw,80px)] leading-[0.9] font-light uppercase md:text-[clamp(80px,9vw,190px)] md:mix-blend-difference"
          >
            <Reveal as="span" className="block">Not made</Reveal>
            <Reveal as="span" className="block md:pl-[10vw]" delay={120}>to blend in.</Reveal>
          </h2>
          <Reveal className="relative col-span-7 -mt-6 aspect-[3/4] overflow-hidden bg-charcoal md:col-span-4 md:-mt-[9vw]">
            <SafeImage src="/images/p/10077947.jpg" alt="A model in black technical outerwear leaning against a concrete wall" fill sizes="(min-width:768px) 33vw, 60vw" className="object-cover" />
          </Reveal>
          <Reveal className="relative col-span-5 mt-16 aspect-[3/4] self-end overflow-hidden bg-charcoal md:col-span-3 md:col-start-6 md:mt-40" delay={150}>
            <SafeImage src="/images/p/10077946.jpg" alt="A model in a dark outfit against a wall at night" fill sizes="(min-width:768px) 25vw, 40vw" className="object-cover" />
          </Reveal>
          <Reveal className="col-span-12 mt-10 md:col-span-4 md:col-start-9 md:self-end" delay={200}>
            <p className="max-w-sm text-[15px] leading-relaxed text-ivory/80">
              Shot on raw concrete at dusk. The After Hours campaign pairs technical fabrics with brutalist architecture — clothing that holds its ground.
            </p>
            <ButtonLink href="/shop?collection=after-hours" variant="outline" className="mt-7">
              Shop the campaign <Arrow />
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function CollectionTiles() {
  const [ess, night] = COLLECTIONS;
  return (
    <section aria-labelledby="collections-title" className="bg-ivory py-20 md:py-32">
      <div className="wrap">
        <p className="eyebrow text-[11px] text-charcoal/70">03 — Collections</p>
        <h2 id="collections-title" className="display mt-4 mb-12 text-5xl sm:text-6xl lg:text-7xl">
          Two ways to dress the day.
        </h2>
        <div className="grid gap-5 md:grid-cols-2 md:gap-6">
          <Reveal>
            <Link href={`/shop?collection=${ess.key}`} className="group block bg-stone p-5 md:p-8">
              <div className="relative aspect-[4/5] overflow-hidden">
                <SafeImage src={ess.image} alt="Folded ivory and stone knitwear stacked on a concrete block" fill sizes="(min-width:768px) 45vw, 100vw" className="object-cover transition-transform duration-[1200ms] ease-[var(--ease)] group-hover:scale-105" />
              </div>
              <div className="mt-6 flex items-end justify-between gap-4">
                <div>
                  <p className="eyebrow text-[10px] text-charcoal/70">Collection 01</p>
                  <h3 className="display mt-2 text-4xl md:text-5xl">{ess.name}</h3>
                  <p className="mt-3 max-w-xs text-sm text-charcoal/80">{ess.blurb}</p>
                </div>
                <span className="eyebrow link-underline hidden shrink-0 text-[11px] sm:inline">Explore</span>
              </div>
            </Link>
          </Reveal>
          <Reveal delay={150} className="md:mt-24">
            <Link href={`/shop?collection=${night.key}`} className="on-dark group block bg-ink p-5 text-ivory md:p-8">
              <div className="relative aspect-[4/5] overflow-hidden">
                <SafeImage src={night.image} alt="A black technical bomber jacket hanging under a single spotlight" fill sizes="(min-width:768px) 45vw, 100vw" className="object-cover transition-transform duration-[1200ms] ease-[var(--ease)] group-hover:scale-105" />
              </div>
              <div className="mt-6 flex items-end justify-between gap-4">
                <div>
                  <p className="eyebrow text-[10px] text-ash">Collection 02</p>
                  <h3 className="display mt-2 text-4xl md:text-5xl">{night.name}</h3>
                  <p className="mt-3 max-w-xs text-sm text-ivory/75">{night.blurb}</p>
                </div>
                <span className="eyebrow link-underline hidden shrink-0 text-[11px] sm:inline">Explore</span>
              </div>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function SignaturePieces() {
  const trench = getProduct("monolith-trench")!;
  const tote = getProduct("sculpt-tote")!;
  const leather = getProduct("void-leather-jacket")!;
  const small = [
    { p: tote, n: "02", cls: "md:col-start-9 md:col-span-4" },
    { p: leather, n: "03", cls: "md:col-start-7 md:col-span-4 md:mt-[-4vw]" },
  ];
  return (
    <section id="signature" aria-labelledby="sig-title" className="scroll-mt-16 bg-stone py-20 md:py-32">
      <div className="wrap">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-[11px] text-charcoal/70">05 — Signature pieces</p>
            <h2 id="sig-title" className="display mt-4 text-5xl sm:text-6xl lg:text-7xl">
              The index.
            </h2>
          </div>
          <p className="hidden max-w-xs text-sm text-charcoal/80 md:block">Three pieces that define the house — numbered, considered, built to last beyond a season.</p>
        </div>

        <div className="mt-14 grid grid-cols-12 gap-x-4 gap-y-14 md:gap-x-6">
          <Reveal className="col-span-12 md:col-span-6">
            <Link href={`/product/${trench.id}`} className="group block">
              <div className="relative aspect-[3/4] overflow-hidden bg-charcoal">
                <SafeImage src={trench.images[0]} alt={`${trench.name} — a long charcoal wool trench on a tailor's torso`} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-[1200ms] ease-[var(--ease)] group-hover:scale-[1.03]" />
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <p><span className="display text-6xl md:text-7xl">01</span> <span className="ml-3 text-lg">{trench.name}</span></p>
                <p className="tabular-nums">{formatINR(trench.price)}</p>
              </div>
            </Link>
          </Reveal>
          {small.map(({ p, n, cls }, i) => (
            <Reveal key={p.id} delay={i * 150} className={`col-span-12 sm:col-span-6 ${cls} ${i === 0 ? "md:row-start-1 md:mt-24" : "md:row-start-2"}`}>
              <Link href={`/product/${p.id}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-ivory">
                  <SafeImage src={p.images[0]} alt={`${p.name} — ${categoryLabel(p.category)}`} fill sizes="(min-width:768px) 30vw, 100vw" className="object-cover transition-transform duration-[1200ms] ease-[var(--ease)] group-hover:scale-[1.04]" />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <p><span className="display text-4xl">{n}</span> <span className="ml-2">{p.name}</span></p>
                  <p className="text-sm tabular-nums">{formatINR(p.price)}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BrandStory() {
  const pillars = [
    ["Architecture", "Every pattern begins as a drawing. Lines are measured, weight is distributed, nothing is added without purpose."],
    ["Restraint", "A palette of ash, stone and ink. Fewer pieces, made better — wearable for years, not weeks."],
    ["Individuality", "Our silhouettes are a starting point. What you add — the way you carry it — is the point."],
  ];
  return (
    <section aria-labelledby="story-title" className="bg-ivory py-20 md:py-36">
      <div className="wrap grid gap-14 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <p className="eyebrow text-[11px] text-charcoal/70">06 — The philosophy</p>
          <div className="relative mt-8 aspect-[4/5] max-w-md overflow-hidden bg-stone">
            <SafeImage src="/images/story.jpg" alt="Paper patterns, tailor's chalk and shears on a concrete workbench" fill sizes="(min-width:768px) 36vw, 90vw" className="object-cover" />
          </div>
        </Reveal>
        <div className="md:col-span-7 md:pt-24">
          <Reveal>
            <h2 id="story-title" className="display text-[clamp(44px,7.5vw,128px)]">
              Form follows <em className="font-light">individuality.</em>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-charcoal/85">
              ASH FLOW was founded on a simple belief: clothing should hold its shape, and so should you. Designed in studio and made with long-standing partner mills and workshops across India and Italy, each piece is a quiet argument against the ordinary.
            </p>
          </Reveal>
          <dl className="mt-14 grid gap-8 border-t border-ink/20 pt-8 sm:grid-cols-3">
            {pillars.map(([t, d], i) => (
              <Reveal key={t} delay={i * 100}>
                <dt className="eyebrow text-[11px]">{String(i + 1).padStart(2, "0")} · {t}</dt>
                <dd className="mt-3 text-sm leading-relaxed text-charcoal/80">{d}</dd>
              </Reveal>
            ))}
          </dl>
          <ButtonLink href="/about" variant="outline" className="mt-12">
            Read our story <Arrow />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
