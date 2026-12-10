import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "dark" | "light" | "outline";
const cls = (v: Variant, extra = "") => `btn btn-${v} ${extra}`.trim();

export function Button({
  variant = "dark",
  className,
  children,
  ...rest
}: { variant?: Variant; className?: string; children: ReactNode } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" className={cls(variant, className)} {...rest}>
      {children}
    </button>
  );
}

export function ButtonLink({
  href,
  variant = "dark",
  className,
  children,
  ...rest
}: { href: string; variant?: Variant; className?: string; children: ReactNode } & Omit<React.ComponentProps<typeof Link>, "href">) {
  return (
    <Link href={href} className={cls(variant, className)} {...rest}>
      {children}
    </Link>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden width="18" height="10" viewBox="0 0 18 10" fill="none" stroke="currentColor" strokeWidth="1.1" className={className}>
      <path d="M0 5h16M12 1l4 4-4 4" />
    </svg>
  );
}
