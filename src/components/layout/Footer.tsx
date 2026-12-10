"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NewsletterForm } from "@/components/ui/Newsletter";
import { Monogram } from "@/components/ui/Logo";

const cols = [
  {
    title: "Shop",
    links: [
      ["New Arrivals", "/new-arrivals"],
      ["Men", "/men"],
      ["Women", "/women"],
      ["Collections", "/collections"],
      ["All products", "/shop"],
    ],
  },
  {
    title: "Support",
    links: [
      ["Contact", "/contact"],
      ["Shipping & Returns", "/shipping-returns"],
      ["Track an order", "/account"],
      ["Wishlist", "/wishlist"],
    ],
  },
  {
    title: "ASH FLOW",
    links: [
      ["About the brand", "/about"],
      ["Privacy Policy", "/privacy"],
      ["Terms & Conditions", "/terms"],
    ],
  },
];

const social = [
  ["Instagram", "https://www.instagram.com/"],
  ["Pinterest", "https://www.pinterest.com/"],
  ["YouTube", "https://www.youtube.com/"],
  ["X", "https://x.com/"],
];

export function Footer() {
  const home = usePathname() === "/";
  return (
    <footer className="on-dark relative overflow-hidden bg-ink text-ivory">
      <div className="wrap pt-20 pb-10 md:pt-28">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <Monogram size={40} />
            <p className="display mt-8 max-w-sm text-4xl">Form follows individuality.</p>
            {!home && (
              <div className="mt-10 max-w-sm">
                <p className="eyebrow mb-2 text-[11px] text-ash">Newsletter</p>
                <NewsletterForm tone="dark" />
              </div>
            )}
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            {cols.map((c) => (
              <nav key={c.title} aria-label={c.title}>
                <h2 className="eyebrow mb-5 text-[11px] text-ash">{c.title}</h2>
                <ul className="space-y-1">
                  {c.links.map(([label, href]) => (
                    <li key={label}>
                      <Link href={href} className="link-underline flex min-h-9 w-fit items-center text-sm">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
            <div>
              <h2 className="eyebrow mb-5 text-[11px] text-ash">Social</h2>
              <ul className="space-y-1">
                {social.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noopener noreferrer" className="link-underline flex min-h-9 w-fit items-center text-sm">
                      {label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <p aria-hidden className="font-display mt-20 -mb-[0.12em] text-center text-[15vw] leading-[0.8] font-medium tracking-[0.04em] whitespace-nowrap text-ivory/[0.06] select-none lg:text-[14vw]">
          ASH FLOW
        </p>
        <div className="mt-8 flex flex-col gap-3 border-t border-ivory/15 pt-6 text-xs text-ash sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} ASH FLOW. All rights reserved. A fictional brand — demo storefront.</p>
          <p>Beyond the ordinary.</p>
        </div>
      </div>
    </footer>
  );
}
