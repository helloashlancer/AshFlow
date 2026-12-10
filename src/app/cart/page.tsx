import type { Metadata } from "next";
import { CartView } from "@/components/cart/CartView";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata: Metadata = { title: "Your Bag", robots: { index: false } };

export default function CartPage() {
  return (
    <>
      <PageHeader eyebrow="Shopping bag" title="Your bag" />
      <div className="wrap pb-24 md:pb-32"><CartView /></div>
    </>
  );
}
