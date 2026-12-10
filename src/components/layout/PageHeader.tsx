export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <header className="wrap page-top pb-10 md:pb-14">
      <p className="eyebrow text-[11px] text-charcoal/70">{eyebrow}</p>
      <h1 className="display mt-4 text-[clamp(40px,9vw,140px)] [overflow-wrap:anywhere]">{title}</h1>
      {intro && <p className="mt-6 max-w-xl leading-relaxed text-charcoal/80">{intro}</p>}
    </header>
  );
}
