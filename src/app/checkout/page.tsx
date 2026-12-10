import type { Metadata } from "next";
import { CheckoutFlow } from "@/components/checkout/CheckoutFlow";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <>
      <PageHeader eyebrow="Secure demo checkout" title="Checkout" />
      <div className="wrap pb-24 md:pb-32"><CheckoutFlow /></div>
    </>
  );
}
