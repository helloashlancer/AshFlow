"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CartSummary } from "@/components/cart/CartParts";
import { Button, ButtonLink } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";
import { getProduct } from "@/data/products";
import { COD_LIMIT, PAYMENT_CONFIG, type PaymentMethod } from "@/lib/payments";
import { formatINR } from "@/lib/pricing";
import { actions, useCartTotals, useStore, type Address, type Order } from "@/lib/store";

export const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh",
  "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
  "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Chandigarh", "Jammu & Kashmir",
  "Ladakh", "Puducherry",
];

const STEPS = ["Contact", "Delivery", "Review", "Payment"] as const;
type Errors = Record<string, string>;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const validateAddress = (a: Address): Errors => {
  const e: Errors = {};
  if (a.fullName.trim().length < 2) e.fullName = "Enter the recipient’s full name.";
  if (!/^[6-9]\d{9}$/.test(a.phone.replace(/\s/g, ""))) e.addrPhone = "Enter a valid 10-digit mobile number.";
  if (a.line1.trim().length < 4) e.line1 = "Enter your street address.";
  if (a.city.trim().length < 2) e.city = "Enter your city.";
  if (!a.state) e.state = "Select your state.";
  if (!/^[1-9]\d{5}$/.test(a.pin.trim())) e.pin = "Enter a valid 6-digit PIN code.";
  return e;
};

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      {children}
      {error && <p id={`${id}-err`} role="alert" className="err">{error}</p>}
    </div>
  );
}

export function CheckoutFlow() {
  const router = useRouter();
  const cart = useStore((s) => s.cart);
  const hydrated = useStore((s) => s.hydrated);
  const user = useStore((s) => s.user);
  const saved = useStore((s) => s.addresses);
  const totals = useCartTotals();

  const [step, setStep] = useState(0);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [addr, setAddr] = useState<Address>({ fullName: "", phone: "", line1: "", line2: "", city: "", state: "", pin: "" });
  const [method, setMethod] = useState<PaymentMethod>("upi");
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [apiError, setApiError] = useState("");
  const [done, setDone] = useState(false);
  const [prefilled, setPrefilled] = useState(false);

  if (hydrated && !prefilled) {
    setPrefilled(true);
    if (user) {
      setEmail(user.email);
      setPhone(user.phone);
      setAddr((a) => ({ ...a, fullName: user.name, phone: user.phone }));
    }
  }

  if (done) return <p className="py-24 text-center" role="status">Order placed — taking you to your confirmation…</p>;
  if (!hydrated) return <div className="skeleton h-96" aria-busy="true" aria-label="Loading checkout" />;
  if (cart.length === 0) {
    return (
      <div className="border border-ink/15 px-6 py-20 text-center">
        <p className="display text-5xl">Nothing to check out.</p>
        <p className="mx-auto mt-4 max-w-sm text-charcoal/80">Your bag is empty. Add a piece to begin.</p>
        <ButtonLink href="/shop" className="mt-8">Continue shopping</ButtonLink>
      </div>
    );
  }

  const setA = (k: keyof Address) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setAddr((a) => ({ ...a, [k]: e.target.value }));
  const codBlocked = totals.total > COD_LIMIT;

  function next() {
    const e: Errors = {};
    if (step === 0) {
      if (!EMAIL_RE.test(email.trim())) e.email = "Enter a valid email address.";
      if (!/^[6-9]\d{9}$/.test(phone.replace(/\s/g, ""))) e.phone = "Enter a valid 10-digit mobile number.";
    }
    if (step === 1) Object.assign(e, validateAddress(addr));
    setErrors(e);
    if (Object.keys(e).length === 0) {
      if (step === 1 && !addr.phone) setAddr((a) => ({ ...a, phone }));
      setStep((s) => s + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.getElementById(Object.keys(e)[0])?.focus();
    }
  }

  async function place() {
    if (method === "cod" && codBlocked) return setApiError("Cash on delivery is available up to ₹25,000.");
    setBusy(true);
    setApiError("");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart.map((l) => ({ productId: l.productId, size: l.size, color: l.color, qty: l.qty })),
          email: email.trim(),
          phone: phone.replace(/\s/g, ""),
          address: { ...addr, phone: (addr.phone || phone).replace(/\s/g, "") },
          method,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "We couldn’t place your order.");
      const order: Order = {
        reference: data.reference,
        createdAt: data.createdAt,
        items: data.items,
        subtotal: data.subtotal,
        shipping: data.shipping,
        total: data.total,
        method,
        email: email.trim(),
        address: { ...addr, phone: (addr.phone || phone).replace(/\s/g, "") },
      };
      setDone(true);
      actions.placeOrder(order);
      router.push(`/order-confirmation?ref=${order.reference}`);
    } catch (err) {
      setApiError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setBusy(false);
    }
  }

  const fieldProps = (id: string) => ({ id, className: "field", "aria-invalid": !!errors[id], "aria-describedby": errors[id] ? `${id}-err` : undefined });

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_420px] lg:gap-20">
      <div>
        <ol className="mb-10 flex flex-wrap gap-x-6 gap-y-2" aria-label="Checkout progress">
          {STEPS.map((s, i) => (
            <li key={s} aria-current={i === step ? "step" : undefined} className={`eyebrow text-[11px] ${i === step ? "" : i < step ? "text-charcoal" : "text-ash"}`}>
              {i < step ? (
                <button className="link-underline min-h-9" onClick={() => setStep(i)}>{String(i + 1).padStart(2, "0")} {s} ✓</button>
              ) : (
                <span>{String(i + 1).padStart(2, "0")} {s}</span>
              )}
            </li>
          ))}
        </ol>

        <p className="mb-8 border border-ink/20 px-4 py-3 text-xs leading-relaxed text-charcoal/85">
          <strong className="eyebrow mr-2 text-[10px]">Demo checkout</strong>
          No real payment is processed and no card details are collected. Orders are recorded for demonstration only.
        </p>

        {step === 0 && (
          <form noValidate onSubmit={(e) => { e.preventDefault(); next(); }} className="anim-fade space-y-7">
            <h2 className="display text-4xl">Contact details</h2>
            <Field id="email" label="Email" error={errors.email}>
              <input {...fieldProps("email")} type="email" autoComplete="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
            </Field>
            <Field id="phone" label="Mobile number" error={errors.phone}>
              <input {...fieldProps("phone")} type="tel" autoComplete="tel-national" inputMode="numeric" maxLength={10} value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))} placeholder="10-digit mobile number" />
            </Field>
            <Button type="submit" className="w-full sm:w-auto">Continue to delivery</Button>
          </form>
        )}

        {step === 1 && (
          <form noValidate onSubmit={(e) => { e.preventDefault(); next(); }} className="anim-fade space-y-7">
            <h2 className="display text-4xl">Delivery address</h2>
            {saved.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {saved.map((s) => (
                  <button key={s.id} type="button" className="min-h-11 border border-ink/25 px-4 text-[11px] tracking-[0.16em] uppercase hover:border-ink" onClick={() => setAddr({ fullName: s.fullName, phone: s.phone, line1: s.line1, line2: s.line2, city: s.city, state: s.state, pin: s.pin })}>
                    Use “{s.label}”
                  </button>
                ))}
              </div>
            )}
            <Field id="fullName" label="Full name" error={errors.fullName}>
              <input {...fieldProps("fullName")} autoComplete="name" value={addr.fullName} onChange={setA("fullName")} />
            </Field>
            <Field id="addrPhone" label="Recipient mobile" error={errors.addrPhone}>
              <input {...fieldProps("addrPhone")} type="tel" inputMode="numeric" maxLength={10} autoComplete="tel-national" value={addr.phone || phone} onChange={(e) => setAddr((a) => ({ ...a, phone: e.target.value.replace(/\D/g, "") }))} />
            </Field>
            <Field id="line1" label="Address line 1" error={errors.line1}>
              <input {...fieldProps("line1")} autoComplete="address-line1" value={addr.line1} onChange={setA("line1")} placeholder="House / flat, street" />
            </Field>
            <Field id="line2" label="Address line 2 (optional)">
              <input id="line2" className="field" autoComplete="address-line2" value={addr.line2} onChange={setA("line2")} placeholder="Area, landmark" />
            </Field>
            <div className="grid gap-7 sm:grid-cols-2">
              <Field id="city" label="City" error={errors.city}>
                <input {...fieldProps("city")} autoComplete="address-level2" value={addr.city} onChange={setA("city")} />
              </Field>
              <Field id="pin" label="PIN code" error={errors.pin}>
                <input {...fieldProps("pin")} inputMode="numeric" maxLength={6} autoComplete="postal-code" value={addr.pin} onChange={(e) => setAddr((a) => ({ ...a, pin: e.target.value.replace(/\D/g, "") }))} />
              </Field>
            </div>
            <Field id="state" label="State" error={errors.state}>
              <select {...fieldProps("state")} autoComplete="address-level1" value={addr.state} onChange={setA("state")}>
                <option value="">Select state</option>
                {INDIAN_STATES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </Field>
            <div className="flex flex-wrap gap-3">
              <Button variant="outline" onClick={() => setStep(0)}>Back</Button>
              <Button type="submit">Review order</Button>
            </div>
          </form>
        )}

        {step === 2 && (
          <div className="anim-fade space-y-8">
            <h2 className="display text-4xl">Review your order</h2>
            <ul className="divide-y divide-ink/15 border-y border-ink/15">
              {cart.map((l) => {
                const p = getProduct(l.productId);
                if (!p) return null;
                return (
                  <li key={l.key} className="flex items-center gap-4 py-4">
                    <span className="relative h-24 w-[72px] shrink-0 bg-stone"><SafeImage src={p.images[0]} alt={p.name} fill sizes="72px" quality={60} className="object-cover" /></span>
                    <div className="flex-1 text-sm">
                      <p>{p.name}</p>
                      <p className="mt-1 text-charcoal/70">{l.color} · {l.size} · Qty {l.qty}</p>
                    </div>
                    <p className="text-sm tabular-nums">{formatINR(p.price * l.qty)}</p>
                  </li>
                );
              })}
            </ul>
            <div className="grid gap-6 text-sm sm:grid-cols-2">
              <div>
                <p className="eyebrow mb-2 text-[10px] text-charcoal/70">Contact</p>
                <p>{email}</p><p>+91 {phone}</p>
                <button className="link-underline mt-2 min-h-9 text-xs" onClick={() => setStep(0)}>Edit</button>
              </div>
              <div>
                <p className="eyebrow mb-2 text-[10px] text-charcoal/70">Deliver to</p>
                <p>{addr.fullName}</p>
                <p>{addr.line1}{addr.line2 ? `, ${addr.line2}` : ""}</p>
                <p>{addr.city}, {addr.state} {addr.pin}</p>
                <button className="link-underline mt-2 min-h-9 text-xs" onClick={() => setStep(1)}>Edit</button>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
              <Button onClick={() => setStep(3)}>Continue to payment</Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="anim-fade space-y-7">
            <h2 className="display text-4xl">Payment method</h2>
            <fieldset>
              <legend className="sr-only">Choose a payment method</legend>
              <div className="divide-y divide-ink/15 border-y border-ink/15">
                {PAYMENT_CONFIG.methods.filter((m) => m.id !== "cod" || PAYMENT_CONFIG.codEnabled).map((m) => {
                  const disabled = m.id === "cod" && codBlocked;
                  return (
                    <label key={m.id} className={`flex min-h-16 cursor-pointer items-start gap-4 py-4 ${disabled ? "opacity-50" : ""}`}>
                      <input type="radio" name="method" className="mt-1 h-4 w-4 accent-ink" checked={method === m.id} disabled={disabled} onChange={() => setMethod(m.id)} />
                      <span>
                        <span className="block">{m.label}{disabled ? " (unavailable above ₹25,000)" : ""}</span>
                        <span className="mt-1 block text-xs text-charcoal/70">{m.note}</span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
            <p className="text-xs leading-relaxed text-charcoal/70">
              In production this step creates an order with a payment provider (e.g. Razorpay) and opens its hosted checkout. In this demo, pressing “Place demo order” records the order only — <strong>you will not be charged</strong>.
            </p>
            {apiError && <p role="alert" className="err">{apiError}</p>}
            <div className="flex flex-wrap gap-3">
              <Button variant="outline" onClick={() => setStep(2)}>Back</Button>
              <Button onClick={place} disabled={busy}>{busy ? "Placing order…" : `Place demo order · ${formatINR(totals.total)}`}</Button>
            </div>
          </div>
        )}
      </div>

      <aside className="h-fit bg-stone/50 p-6 lg:sticky lg:top-[calc(var(--header-h)+24px)]" aria-label="Order summary">
        <h2 className="eyebrow mb-5 text-[12px]">Order summary</h2>
        <ul className="mb-6 space-y-3 text-sm">
          {cart.map((l) => {
            const p = getProduct(l.productId);
            return p ? (
              <li key={l.key} className="flex justify-between gap-3"><span>{p.name} <span className="text-charcoal/65">× {l.qty}</span></span><span className="tabular-nums">{formatINR(p.price * l.qty)}</span></li>
            ) : null;
          })}
        </ul>
        <CartSummary showProgress={false} />
        <Link href="/cart" className="link-underline mt-5 inline-block text-xs">Edit bag</Link>
      </aside>
    </div>
  );
}
