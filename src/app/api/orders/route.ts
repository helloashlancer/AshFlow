import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { db } from "@/db";
import { orders } from "@/db/schema";
import { getProduct } from "@/data/products";
import { COD_LIMIT, PAYMENT_CONFIG, getPaymentProvider, type PaymentMethod } from "@/lib/payments";
import { MAX_LINE_QTY, computeTotals } from "@/lib/pricing";

type Body = {
  items?: { productId: string; size: string; color: string; qty: number }[];
  email?: string;
  phone?: string;
  address?: { fullName: string; phone: string; line1: string; line2?: string; city: string; state: string; pin: string };
  method?: PaymentMethod;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * DEMO order creation. Prices are re-computed server-side from the catalogue —
 * never trust client totals. No payment is taken: see src/lib/payments.ts for
 * how a Razorpay (or other) provider plugs in.
 */
export async function POST(req: Request) {
  const b = (await req.json().catch(() => null)) as Body | null;
  if (!b || !Array.isArray(b.items) || b.items.length === 0) return NextResponse.json({ message: "Your bag is empty." }, { status: 400 });

  const a = b.address;
  const valid =
    EMAIL_RE.test(b.email ?? "") &&
    /^[6-9]\d{9}$/.test(b.phone ?? "") &&
    a &&
    a.fullName?.trim().length >= 2 &&
    a.line1?.trim().length >= 4 &&
    a.city?.trim().length >= 2 &&
    a.state?.trim() &&
    /^[1-9]\d{5}$/.test(a.pin ?? "") &&
    PAYMENT_CONFIG.methods.some((m) => m.id === b.method && (m.id !== "cod" || PAYMENT_CONFIG.codEnabled));
  if (!valid || !a || !b.method) return NextResponse.json({ message: "Some checkout details are invalid." }, { status: 400 });

  const items = [];
  let subtotal = 0;
  for (const it of b.items) {
    const p = getProduct(it.productId);
    const qty = Math.floor(Number(it.qty));
    if (!p || !p.sizes.includes(it.size) || p.soldOutSizes?.includes(it.size) || !p.colors.includes(it.color)) {
      return NextResponse.json({ message: "An item in your bag is no longer available." }, { status: 409 });
    }
    if (p.stock <= 0 || qty < 1 || qty > Math.min(p.stock, MAX_LINE_QTY)) {
      return NextResponse.json({ message: `${p.name} is not available in the requested quantity.` }, { status: 409 });
    }
    subtotal += p.price * qty;
    items.push({ productId: p.id, name: p.name, image: p.images[0], size: it.size, color: it.color, qty, price: p.price });
  }
  const totals = computeTotals(subtotal);
  if (b.method === "cod" && totals.total > COD_LIMIT) {
    return NextResponse.json({ message: "Cash on delivery is available up to ₹25,000. Please choose another method." }, { status: 400 });
  }

  const reference = `AF-${Date.now().toString(36).toUpperCase().slice(-5)}${randomBytes(2).toString("hex").toUpperCase()}`;
  const intent = await getPaymentProvider().createIntent({ reference, amountInr: totals.total, method: b.method });

  try {
    await db.insert(orders).values({
      reference,
      items,
      ...totals,
      contact: { email: b.email, phone: b.phone },
      address: a,
      paymentMethod: b.method,
      paymentStatus: intent.status,
    });
  } catch (e) {
    console.error("order error", e);
    return NextResponse.json({ message: "We couldn’t create your order. Please try again." }, { status: 500 });
  }
  return NextResponse.json({ reference, items, ...totals, createdAt: new Date().toISOString(), demo: true });
}
