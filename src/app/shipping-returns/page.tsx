import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = { title: "Shipping & Returns", description: "Delivery times, charges, returns and exchanges at ASH FLOW." };

export default function ShippingReturnsPage() {
  return (
    <LegalPage
      eyebrow="Client care"
      title="Shipping & returns"
      intro="Free delivery above ₹5,000. Free returns within 14 days."
      sections={[
        { h: "Delivery charges", p: ["Standard delivery is free on orders of ₹5,000 and above, and ₹149 on smaller orders."] },
        { h: "Delivery times", p: ["Metro cities: 2–4 business days. Rest of India: 4–7 business days. You will receive tracking details by email once your order ships."] },
        { h: "Cash on delivery", p: ["Available for orders up to ₹25,000 on serviceable PIN codes. Please keep the exact amount or use UPI at the door."] },
        { h: "Returns & exchanges", p: ["Return unworn, unwashed items with tags attached within 14 days of delivery for a refund or exchange. Sale and personalised items are final sale. Refunds are issued to the original payment method within 5–7 business days of the return reaching us."] },
        { h: "How to start a return", p: ["Write to care@ashflow.example with your order reference, or use the contact form. We will arrange a free pickup in most locations."] },
      ]}
    />
  );
}
