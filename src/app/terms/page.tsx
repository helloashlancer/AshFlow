import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = { title: "Terms & Conditions", description: "The terms that apply to shopping with ASH FLOW." };

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms & conditions"
      intro="The simple terms that apply when you use this site and shop with us."
      sections={[
        { h: "Demo storefront", p: ["ASH FLOW is a fictional brand and this site is a demonstration. Orders placed here are not fulfilled and no payment is collected."] },
        { h: "Products and pricing", p: ["All prices are in Indian Rupees and include applicable taxes. We make every effort to display colours accurately, but screens vary. We may correct pricing errors before an order is accepted."] },
        { h: "Orders", p: ["An order is accepted when it is dispatched. We may cancel an order if an item is unavailable, in which case any payment taken is refunded in full."] },
        { h: "Intellectual property", p: ["All imagery, text, logos and designs on this site belong to ASH FLOW or its licensors and may not be reproduced without permission."] },
        { h: "Governing law", p: ["These terms are governed by the laws of India. Disputes fall under the jurisdiction of the courts of Mumbai."] },
      ]}
    />
  );
}
