"use client";
import { useEffect, useRef } from "react";
import { Arrow, ButtonLink } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";

export function Hero() {
  const root = useRef<HTMLElement>(null);

  // One pointer listener, rAF-throttled, writing two CSS variables (transform-only parallax).
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    let raf = 0;
    let x = 0;
    let y = 0;
    const apply = () => {
      raf = 0;
      el.style.setProperty("--px", x.toFixed(3));
      el.style.setProperty("--py", y.toFixed(3));
    };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      x = (e.clientX - r.left) / r.width - 0.5;
      y = (e.clientY - r.top) / r.height - 0.5;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    el.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      el.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={root}
      aria-labelledby="hero-title"
      className="on-dark relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink text-ivory"
      style={{ "--px": 0, "--py": 0 } as React.CSSProperties}
    >
      <div
        className="absolute -inset-[3%] -z-20 transition-transform duration-[900ms] ease-out will-change-transform"
        style={{ transform: "translate3d(calc(var(--px) * -26px), calc(var(--py) * -18px), 0)" }}
      >
        <div className="hero-drift absolute inset-0">
          <SafeImage
            src="/images/hero.jpg"
            alt="A charcoal wool coat draped over a raw concrete plinth in a sunlit architectural studio"
            fill
            priority
            fetchPriority="high"
            quality={75}
            sizes="100vw"
            className="object-cover object-[50%_58%] md:object-[50%_52%]"
          />
        </div>
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(9,9,9,0.82)_0%,rgba(9,9,9,0.25)_45%,rgba(9,9,9,0.35)_100%)]" />
      <div aria-hidden className="grain absolute inset-0 -z-10" />

      <div className="wrap pt-[calc(var(--header-h)+24px)] pb-10 md:pb-14">
        <p className="eyebrow anim-rise text-[11px]" style={{ "--d": "200ms" } as React.CSSProperties}>
          Spring / Summer 2026 — The Monolith Edit
        </p>
        <h1 id="hero-title" className="display mt-5 text-[clamp(44px,12.5vw,70px)] font-light uppercase md:text-[clamp(70px,10vw,210px)]">
          <span className="mask-line">
            <span style={{ "--d": "300ms" } as React.CSSProperties}>Beyond</span>
          </span>
          <span className="mask-line">
            <span style={{ "--d": "450ms" } as React.CSSProperties}>the ordinary.</span>
          </span>
        </h1>
        <div className="mt-8 flex flex-col gap-8 md:mt-12 md:flex-row md:items-end md:justify-between">
          <div className="anim-rise max-w-md" style={{ "--d": "800ms" } as React.CSSProperties}>
            <p className="text-[15px] leading-relaxed text-ivory/85">
              Contemporary luxury cut like architecture. Weighted wools, matte technicals and quiet silhouettes — made for people who refuse to blend in.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/shop" variant="light">
                Shop collection <Arrow />
              </ButtonLink>
              <ButtonLink href="/collections" variant="outline">
                Explore collections
              </ButtonLink>
            </div>
          </div>
          <a href="#new-arrivals" className="anim-fade eyebrow hidden items-center gap-4 text-[10px] md:flex" style={{ animationDelay: "1.4s" }}>
            Scroll
            <span aria-hidden className="relative block h-14 w-px overflow-hidden bg-ivory/25">
              <span className="absolute inset-0 bg-ivory" style={{ animation: "scroll-cue 2.4s var(--ease) infinite" }} />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
