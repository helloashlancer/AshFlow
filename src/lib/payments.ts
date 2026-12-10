/**
 * PAYMENT ARCHITECTURE
 * --------------------
 * The storefront never touches card numbers, UPI PINs or bank credentials.
 * Checkout only chooses a *method*; the server creates an order, and a
 * PaymentProvider decides what happens next.
 *
 *   DemoProvider (default, below)  -> records the order, charges NOTHING.
 *   RazorpayProvider (future)      -> createOrder() calls Razorpay Orders API
 *                                     server-side, the client opens Razorpay
 *                                     Checkout with the returned order id, and
 *                                     a signed webhook (/api/payments/webhook)
 *                                     flips paymentStatus to "paid".
 *
 * Set PAYMENT_PROVIDER=razorpay and implement the provider to go live.
 */
export type PaymentMethod = "upi" | "card" | "netbanking" | "cod";

export const PAYMENT_CONFIG = {
  mode: "demo" as "demo" | "live",
  codEnabled: true,
  methods: [
    { id: "upi", label: "UPI", note: "Pay with any UPI app. You will be handed over to the secure payment provider." },
    { id: "card", label: "Credit / Debit card", note: "Card details are entered on the payment provider's hosted page — never on this site." },
    { id: "netbanking", label: "Net banking", note: "Choose your bank on the payment provider's page." },
    { id: "cod", label: "Cash on delivery", note: "Pay in cash or UPI when your order arrives. Available for orders up to ₹25,000." },
  ] as { id: PaymentMethod; label: string; note: string }[],
};

export const COD_LIMIT = 25000;

export type PaymentIntent = {
  provider: "demo" | "razorpay";
  status: "demo-not-charged" | "pending" | "paid";
  providerOrderId?: string;
};

export interface PaymentProvider {
  createIntent(args: { reference: string; amountInr: number; method: PaymentMethod }): Promise<PaymentIntent>;
}

export const demoProvider: PaymentProvider = {
  async createIntent() {
    return { provider: "demo", status: "demo-not-charged" };
  },
};

export function getPaymentProvider(): PaymentProvider {
  // if (process.env.PAYMENT_PROVIDER === "razorpay") return razorpayProvider;
  return demoProvider;
}
