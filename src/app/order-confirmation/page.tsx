import type { Metadata } from "next";
import { OrderConfirmation } from "@/components/checkout/OrderConfirmation";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata: Metadata = { title: "Order Confirmed", robots: { index: false } };

export default async function OrderConfirmationPage({ searchParams }: { searchParams: Promise<{ ref?: string }> }) {
  const { ref } = await searchParams;
  return (
    <>
      <PageHeader eyebrow="Thank you" title="Order received." />
      <div className="wrap pb-24 md:pb-32"><OrderConfirmation reference={ref?.slice(0, 32)} /></div>
    </>
  );
}
