import Link from "next/link";

/** Monogram: an "A" drawn as a single architectural stroke with a flowing crossbar. */
export function Monogram({ className = "", size = 28 }: { className?: string; size?: number }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" className={className}>
      <path d="M3 29 16 3l13 26" strokeLinejoin="miter" />
      <path d="M9 21c4-3 8 3 14 0" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  return (
    <Link href="/" aria-label="ASH FLOW — home" className={`inline-flex items-center ${compact ? "gap-2" : "gap-3"} ${className}`}>
      <Monogram size={compact ? 20 : 26} className={compact ? "max-[399px]:hidden" : ""} />
      <span
        className={`font-display leading-none font-medium uppercase ${
          compact ? "text-[17px] tracking-[0.2em] min-[400px]:text-[19px] min-[400px]:tracking-[0.28em]" : "text-[22px] tracking-[0.34em] sm:text-[24px]"
        }`}
      >
        Ash Flow
      </span>
    </Link>
  );
}
