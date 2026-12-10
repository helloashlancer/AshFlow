import type { Metadata } from "next";
import { WishlistView } from "@/components/cart/WishlistView";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata: Metadata = { title: "Wishlist", robots: { index: false } };

export default function WishlistPage() {
  return (
    <>
      <PageHeader eyebrow="Saved pieces" title="Wishlist" intro="Your saved pieces, kept on this device. Choose a size and move them to your bag." />
      <div className="wrap pb-24 md:pb-32"><WishlistView /></div>
    </>
  );
}
