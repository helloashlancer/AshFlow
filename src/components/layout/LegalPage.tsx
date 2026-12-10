import { PageHeader } from "@/components/layout/PageHeader";

export function LegalPage({ eyebrow, title, intro, sections }: { eyebrow: string; title: string; intro: string; sections: { h: string; p: string[] }[] }) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} intro={intro} />
      <div className="wrap pb-24 md:pb-32">
        <div className="grid gap-12 border-t border-ink/15 pt-12 lg:grid-cols-[260px_1fr]">
          <nav aria-label="On this page" className="hidden lg:block">
            <ul className="sticky top-[calc(var(--header-h)+24px)] space-y-1">
              {sections.map((s, i) => (
                <li key={s.h}>
                  <a href={`#s${i}`} className="link-underline flex min-h-9 items-center text-sm">{s.h}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="max-w-2xl space-y-12">
            {sections.map((s, i) => (
              <section key={s.h} id={`s${i}`} className="scroll-mt-28">
                <h2 className="display text-3xl md:text-4xl">{s.h}</h2>
                <div className="mt-4 space-y-4 leading-relaxed text-charcoal/85">{s.p.map((t) => <p key={t}>{t}</p>)}</div>
              </section>
            ))}
            <p className="border-t border-ink/15 pt-6 text-xs text-charcoal/65">Last updated: January 2026. This is template content for a demonstration storefront and does not constitute legal advice; have it reviewed before going live.</p>
          </div>
        </div>
      </div>
    </>
  );
}
