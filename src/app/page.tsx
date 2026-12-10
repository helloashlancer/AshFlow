import type { Metadata } from "next";
import { FabricStudy } from "@/components/home/FabricStudy";
import { Hero } from "@/components/home/Hero";
import { BrandStory, Campaign, CollectionTiles, NewArrivals, SignaturePieces } from "@/components/home/Sections";
import { NewsletterSection } from "@/components/ui/Newsletter";

export const metadata: Metadata = {
  title: { absolute: "ASH FLOW — Contemporary Luxury Fashion | Beyond the Ordinary" },
  description: "Contemporary luxury fashion and premium streetwear. Heavyweight cottons, wool trenches, leather and technical shells — designed with architectural restraint.",
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "ASH FLOW",
  slogan: "Beyond the ordinary.",
  description: "Contemporary luxury fashion and premium streetwear.",
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      <Hero />
      <NewArrivals />
      <Campaign />
      <CollectionTiles />
      <FabricStudy />
      <SignaturePieces />
      <BrandStory />
      <NewsletterSection />
    </>
  );
}
