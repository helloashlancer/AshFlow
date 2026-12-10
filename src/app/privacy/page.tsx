import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy", description: "How ASH FLOW collects, uses and protects your personal information." };

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy policy"
      intro="We collect only what we need to serve you, and we never sell your data."
      sections={[
        { h: "Information we collect", p: ["Details you give us: your name, email, phone number, delivery address and messages you send through our forms.", "Technical data such as device type and pages visited, used in aggregate to improve the site."] },
        { h: "How we use it", p: ["To process and deliver orders, respond to enquiries, and — only if you subscribe — send our newsletter. You can unsubscribe at any time from any email."] },
        { h: "Payments", p: ["ASH FLOW never sees or stores your card, UPI PIN or net-banking credentials. Payments are handled by a PCI-DSS compliant payment provider on its own hosted pages."] },
        { h: "Local storage", p: ["Your bag, wishlist and demo account details are stored in your browser’s local storage on this device. Clearing your browser data removes them."] },
        { h: "Your rights", p: ["You may request access to, correction of, or deletion of your personal data by writing to care@ashflow.example."] },
      ]}
    />
  );
}
