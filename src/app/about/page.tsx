import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SafeImage } from "@/components/ui/SafeImage";

export const metadata: Metadata = {
  title: "About",
  description: "ASH FLOW is a contemporary luxury label where architectural restraint meets premium streetwear. Form follows individuality.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About ASH FLOW" title="Beyond the ordinary." />
      <section className="wrap grid gap-12 pb-24 md:grid-cols-12 md:pb-32">
        <Reveal className="relative aspect-[4/5] overflow-hidden bg-stone md:col-span-5">
          <SafeImage src="/images/story.jpg" alt="Paper patterns, tailor's chalk and shears on a concrete workbench" fill priority sizes="(min-width:768px) 40vw, 100vw" className="object-cover" />
        </Reveal>
        <div className="space-y-8 text-lg leading-relaxed text-charcoal/90 md:col-span-6 md:col-start-7 md:pt-16">
          <Reveal><p className="display text-3xl leading-tight md:text-5xl">We make clothes the way architects make rooms: with intent, with restraint, and with room for you.</p></Reveal>
          <Reveal delay={80}><p>ASH FLOW began in a small Mumbai studio with a stack of paper patterns and a simple question — what would clothing look like if every line had to earn its place? The answer became our language: weighted wool, heavyweight cotton, matte technicals, and silhouettes that hold their shape.</p></Reveal>
          <Reveal delay={120}><p>Our palette comes from the city itself — ash, stone, concrete and ink. Our pieces are produced in small runs with mills and workshops across India and Italy, and finished by hand. We would rather make fewer things, properly.</p></Reveal>
        </div>
      </section>
      <section className="on-dark bg-ink py-20 text-ivory md:py-32">
        <div className="wrap grid gap-12 md:grid-cols-3">
          {[
            ["Material first", "We begin with the cloth — its weight, its drape, how it ages — and cut to honour it."],
            ["Made in small runs", "Limited production reduces waste and keeps every piece considered. When it’s gone, it’s gone."],
            ["Worn for years", "Repairable, washable and timeless in shape. We stand behind our work with a 14-day return window and lifetime repair advice."],
          ].map(([t, d], i) => (
            <Reveal key={t} delay={i * 100}>
              <p className="eyebrow text-[11px] text-ash">0{i + 1}</p>
              <h2 className="display mt-4 text-4xl">{t}</h2>
              <p className="mt-4 text-sm leading-relaxed text-ivory/75">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="wrap py-20 text-center md:py-32">
        <p className="display text-4xl md:text-7xl">Form follows individuality.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/shop">Shop collection</ButtonLink>
          <ButtonLink href="/contact" variant="outline">Get in touch</ButtonLink>
        </div>
      </section>
    </>
  );
}
