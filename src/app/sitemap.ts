import type { MetadataRoute } from "next";
import { products } from "@/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const pages = ["", "/shop", "/new-arrivals", "/men", "/women", "/collections", "/about", "/contact", "/search", "/privacy", "/terms", "/shipping-returns"];
  return [...pages.map((p) => ({ url: base + p })), ...products.map((p) => ({ url: `${base}/product/${p.id}` }))];
}
