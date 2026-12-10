import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactForm } from "@/components/ui/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact the ASH FLOW client care team for help with orders, sizing, returns and press.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Client care" title="Contact" intro="Questions about an order, sizing or a collaboration? Write to us — we reply within one business day." />
      <div className="wrap grid gap-16 pb-24 md:pb-32 lg:grid-cols-[1fr_1fr] lg:gap-24">
        <ContactForm />
        <div className="space-y-10 text-sm leading-relaxed">
          <section>
            <h2 className="eyebrow mb-3 text-[11px] text-charcoal/70">Client care</h2>
            <p>Monday – Saturday, 10:00 – 19:00 IST</p>
            <p>care@ashflow.example</p>
          </section>
          <section>
            <h2 className="eyebrow mb-3 text-[11px] text-charcoal/70">Studio</h2>
            <p>ASH FLOW Studio<br />Fictional address — demo storefront<br />Mumbai, India</p>
          </section>
          <section>
            <h2 className="eyebrow mb-3 text-[11px] text-charcoal/70">Helpful links</h2>
            <ul className="space-y-1">
              <li><a className="link-underline" href="/shipping-returns">Shipping &amp; returns</a></li>
              <li><a className="link-underline" href="/account">Your orders</a></li>
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}
