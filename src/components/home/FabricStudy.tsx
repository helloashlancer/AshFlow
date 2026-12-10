"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";

const FabricCanvas = dynamic(() => import("@/components/home/FabricCanvas"), { ssr: false });

type NetInfo = { saveData?: boolean };

/**
 * Signature 3D moment. The static campaign photograph is always rendered first;
 * the WebGL layer is code-split, loaded only when the section nears the viewport,
 * and skipped entirely for reduced-motion, data-saver or very low-power devices.
 */
export function FabricStudy() {
  const section = useRef<HTMLElement>(null);
  const [wanted, setWanted] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: NetInfo }).connection?.saveData;
    const lowPower = (navigator.hardwareConcurrency ?? 4) <= 2;
    if (reduce || saveData || lowPower) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setWanted(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const live = wanted && !failed;
  return (
    <section ref={section} aria-labelledby="study-title" className="on-dark relative isolate flex min-h-[88svh] items-end overflow-hidden bg-ink text-ivory">
      <SafeImage
        src="/images/campaign.jpg"
        alt="Black pleated silk organza garment in motion against a black background"
        fill
        quality={75}
        sizes="100vw"
        className={`-z-20 object-cover transition-opacity duration-1000 ${ready && live ? "opacity-0" : "opacity-100"}`}
      />
      {live && (
        <div className={`absolute inset-0 -z-10 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}>
          <FabricCanvas paused={paused} onReady={() => setReady(true)} onFail={() => setFailed(true)} />
        </div>
      )}
      <div aria-hidden className="absolute inset-0 -z-[5] bg-[linear-gradient(to_top,rgba(9,9,9,0.85),transparent_55%)]" />
      <div className="wrap w-full py-14 md:py-20">
        <p className="eyebrow text-[11px] text-ash">Form Study — 01</p>
        <h2 id="study-title" className="display mt-5 max-w-3xl text-[44px] font-light sm:text-6xl lg:text-8xl">
          Fabric, in conversation with light.
        </h2>
        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-[15px] leading-relaxed text-ivory/80">
            Every ASH FLOW silhouette begins as a study of pleat, weight and shadow. {live && ready ? "Move across the cloth to bend the light." : ""}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            {live && ready && (
              <button onClick={() => setPaused((p) => !p)} aria-pressed={paused} className="btn btn-outline">
                {paused ? "Play motion" : "Pause motion"}
              </button>
            )}
            <ButtonLink href="/shop?collection=after-hours" variant="light">
              Shop After Hours
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
