"use client";
import { useState } from "react";
import { INDIAN_STATES, validateAddress } from "@/components/checkout/CheckoutFlow";
import { Button, ButtonLink } from "@/components/ui/Button";
import { PAYMENT_CONFIG } from "@/lib/payments";
import { formatINR } from "@/lib/pricing";
import { actions, useStore, type Address } from "@/lib/store";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
type Errors = Record<string, string>;

function AuthForms() {
  const [mode, setMode] = useState<"signin" | "register">("signin");
  const [f, setF] = useState({ name: "", email: "", phone: "", password: "" });
  const [errors, setErrors] = useState<Errors>({});
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF((s) => ({ ...s, [k]: e.target.value }));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const er: Errors = {};
    if (mode === "register" && f.name.trim().length < 2) er.name = "Enter your name.";
    if (!EMAIL_RE.test(f.email.trim())) er.email = "Enter a valid email address.";
    if (mode === "register" && f.phone && !/^[6-9]\d{9}$/.test(f.phone)) er.phone = "Enter a valid 10-digit mobile number.";
    if (f.password.length < 8) er.password = "Use at least 8 characters.";
    setErrors(er);
    if (Object.keys(er).length) return;
    // DEMO ONLY: nothing is sent to a server and the password is discarded.
    actions.signIn({ name: f.name.trim() || f.email.split("@")[0], email: f.email.trim(), phone: f.phone });
  }

  const inp = (id: keyof typeof f, label: string, type = "text", extra: Record<string, unknown> = {}) => (
    <div>
      <label htmlFor={`a-${id}`} className="label">{label}</label>
      <input id={`a-${id}`} type={type} className="field" value={f[id]} onChange={set(id)} aria-invalid={!!errors[id]} aria-describedby={errors[id] ? `a-${id}-err` : undefined} {...extra} />
      {errors[id] && <p id={`a-${id}-err`} role="alert" className="err">{errors[id]}</p>}
    </div>
  );

  return (
    <div className="max-w-md">
      <div className="mb-8 flex gap-6" role="tablist" aria-label="Account access">
        {(["signin", "register"] as const).map((m) => (
          <button key={m} role="tab" aria-selected={mode === m} onClick={() => { setMode(m); setErrors({}); }} className={`eyebrow link-underline min-h-11 text-[12px] ${mode === m ? "" : "text-ash"}`} aria-current={mode === m ? "page" : undefined}>
            {m === "signin" ? "Sign in" : "Create account"}
          </button>
        ))}
      </div>
      <form noValidate onSubmit={submit} className="space-y-6">
        {mode === "register" && inp("name", "Full name", "text", { autoComplete: "name" })}
        {inp("email", "Email", "email", { autoComplete: "email", inputMode: "email" })}
        {mode === "register" && inp("phone", "Mobile (optional)", "tel", { autoComplete: "tel-national", inputMode: "numeric", maxLength: 10 })}
        {inp("password", "Password", "password", { autoComplete: mode === "signin" ? "current-password" : "new-password" })}
        <Button type="submit" className="w-full">{mode === "signin" ? "Sign in" : "Create account"}</Button>
      </form>
      <p className="mt-6 border border-ink/20 px-4 py-3 text-xs leading-relaxed text-charcoal/80">
        <strong className="eyebrow mr-2 text-[10px]">Demo account</strong>
        There is no authentication backend yet: details stay in this browser, and your password is neither sent nor stored. Production needs server-side auth (e.g. Auth.js / Clerk) with hashed credentials.
      </p>
    </div>
  );
}

function AddressForm({ onDone }: { onDone: () => void }) {
  const [label, setLabel] = useState("Home");
  const [a, setA] = useState<Address>({ fullName: "", phone: "", line1: "", line2: "", city: "", state: "", pin: "" });
  const [errors, setErrors] = useState<Errors>({});
  const set = (k: keyof Address) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setA((s) => ({ ...s, [k]: e.target.value }));
  function save(e: React.FormEvent) {
    e.preventDefault();
    const er = validateAddress(a);
    setErrors(er);
    if (Object.keys(er).length) return;
    actions.saveAddress({ ...a, id: String(Date.now()), label: label.trim() || "Address" });
    onDone();
  }
  const f = (id: keyof Address | "addrPhone", key: keyof Address, label: string, extra: Record<string, unknown> = {}) => (
    <div>
      <label htmlFor={`ad-${id}`} className="label">{label}</label>
      <input id={`ad-${id}`} className="field" value={a[key]} onChange={set(key)} aria-invalid={!!errors[id]} {...extra} />
      {errors[id] && <p role="alert" className="err">{errors[id]}</p>}
    </div>
  );
  return (
    <form noValidate onSubmit={save} className="mt-6 grid gap-6 border border-ink/15 p-5 sm:grid-cols-2">
      <div><label htmlFor="ad-label" className="label">Label</label><input id="ad-label" className="field" value={label} onChange={(e) => setLabel(e.target.value)} /></div>
      {f("fullName", "fullName", "Full name", { autoComplete: "name" })}
      {f("addrPhone", "phone", "Mobile", { inputMode: "numeric", maxLength: 10 })}
      {f("line1", "line1", "Address line 1")}
      <div><label htmlFor="ad-line2" className="label">Address line 2</label><input id="ad-line2" className="field" value={a.line2} onChange={set("line2")} /></div>
      {f("city", "city", "City")}
      {f("pin", "pin", "PIN code", { inputMode: "numeric", maxLength: 6 })}
      <div>
        <label htmlFor="ad-state" className="label">State</label>
        <select id="ad-state" className="field" value={a.state} onChange={set("state")} aria-invalid={!!errors.state}>
          <option value="">Select state</option>
          {INDIAN_STATES.map((s) => <option key={s}>{s}</option>)}
        </select>
        {errors.state && <p role="alert" className="err">{errors.state}</p>}
      </div>
      <div className="flex gap-3 sm:col-span-2"><Button type="submit">Save address</Button><Button variant="outline" onClick={onDone}>Cancel</Button></div>
    </form>
  );
}

function Dashboard() {
  const user = useStore((s) => s.user)!;
  const orders = useStore((s) => s.orders);
  const addresses = useStore((s) => s.addresses);
  const [tab, setTab] = useState<"profile" | "orders" | "addresses">("orders");
  const [adding, setAdding] = useState(false);
  const [p, setP] = useState(user);
  const [saved, setSaved] = useState(false);

  return (
    <div>
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-4">
        <div className="flex gap-6" role="tablist" aria-label="Account sections">
          {(["orders", "profile", "addresses"] as const).map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`eyebrow link-underline min-h-11 text-[12px] capitalize ${tab === t ? "" : "text-ash"}`} aria-current={tab === t ? "page" : undefined}>
              {t === "orders" ? "Order history" : t === "addresses" ? "Saved addresses" : "Profile"}
            </button>
          ))}
        </div>
        <button onClick={actions.signOut} className="link-underline eyebrow min-h-11 text-[11px]">Sign out</button>
      </div>

      {tab === "profile" && (
        <form
          className="max-w-md space-y-6"
          onSubmit={(e) => { e.preventDefault(); actions.signIn(p); setSaved(true); setTimeout(() => setSaved(false), 2000); }}
        >
          <div><label htmlFor="p-name" className="label">Name</label><input id="p-name" className="field" value={p.name} onChange={(e) => setP({ ...p, name: e.target.value })} /></div>
          <div><label htmlFor="p-email" className="label">Email</label><input id="p-email" type="email" className="field" value={p.email} onChange={(e) => setP({ ...p, email: e.target.value })} /></div>
          <div><label htmlFor="p-phone" className="label">Mobile</label><input id="p-phone" type="tel" inputMode="numeric" maxLength={10} className="field" value={p.phone} onChange={(e) => setP({ ...p, phone: e.target.value.replace(/\D/g, "") })} /></div>
          <Button type="submit">{saved ? "Saved ✓" : "Save profile"}</Button>
        </form>
      )}

      {tab === "orders" &&
        (orders.length === 0 ? (
          <div className="border border-ink/15 px-6 py-16 text-center">
            <p className="display text-4xl">No orders yet.</p>
            <p className="mt-3 text-sm text-charcoal/80">Demo orders you place will appear here (stored on this device).</p>
            <ButtonLink href="/shop" className="mt-8">Start shopping</ButtonLink>
          </div>
        ) : (
          <ul className="divide-y divide-ink/15 border-y border-ink/15">
            {orders.map((o) => (
              <li key={o.reference} className="flex flex-wrap items-center justify-between gap-4 py-5">
                <div>
                  <p className="tabular-nums">{o.reference}</p>
                  <p className="mt-1 text-xs text-charcoal/70">{new Date(o.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })} · {o.items.reduce((n, i) => n + i.qty, 0)} items · {PAYMENT_CONFIG.methods.find((m) => m.id === o.method)?.label}</p>
                </div>
                <div className="flex items-center gap-6"><span className="tabular-nums">{formatINR(o.total)}</span><ButtonLink href={`/order-confirmation?ref=${o.reference}`} variant="outline" className="min-h-11 px-5">View</ButtonLink></div>
              </li>
            ))}
          </ul>
        ))}

      {tab === "addresses" && (
        <div>
          {addresses.length === 0 && !adding && <p className="mb-6 text-sm text-charcoal/80">No saved addresses yet.</p>}
          <ul className="grid gap-4 sm:grid-cols-2">
            {addresses.map((a) => (
              <li key={a.id} className="border border-ink/15 p-5 text-sm">
                <p className="eyebrow mb-3 text-[10px]">{a.label}</p>
                <p>{a.fullName}</p><p>{a.line1}{a.line2 ? `, ${a.line2}` : ""}</p><p>{a.city}, {a.state} {a.pin}</p><p>+91 {a.phone}</p>
                <button onClick={() => actions.removeAddress(a.id)} className="link-underline mt-3 min-h-11 text-xs">Remove</button>
              </li>
            ))}
          </ul>
          {adding ? <AddressForm onDone={() => setAdding(false)} /> : <Button variant="outline" className="mt-6" onClick={() => setAdding(true)}>Add an address</Button>}
        </div>
      )}
    </div>
  );
}

export function AccountView() {
  const user = useStore((s) => s.user);
  const hydrated = useStore((s) => s.hydrated);
  if (!hydrated) return <div className="skeleton h-64" aria-busy="true" />;
  return user ? <Dashboard key={user.email} /> : <AuthForms />;
}
