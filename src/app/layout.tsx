import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Shell } from "@/components/layout/Shell";
import "./globals.css";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-cormorant", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const description = "ASH FLOW — contemporary luxury fashion and premium streetwear. Beyond the ordinary. Form follows individuality.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: "ASH FLOW — Beyond the Ordinary", template: "%s — ASH FLOW" },
  description,
  openGraph: {
    type: "website",
    siteName: "ASH FLOW",
    title: "ASH FLOW — Beyond the Ordinary",
    description,
    images: [{ url: "/images/hero.jpg", width: 1024, height: 1536, alt: "A charcoal wool coat draped over a concrete plinth" }],
  },
  twitter: { card: "summary_large_image", title: "ASH FLOW — Beyond the Ordinary", description, images: ["/images/hero.jpg"] },
};

export const viewport: Viewport = { themeColor: "#090909", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <a href="#main" className="fixed top-2 left-2 z-[200] -translate-y-24 bg-ink px-4 py-3 text-sm text-ivory focus:translate-y-0">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Shell />
      </body>
    </html>
  );
}
