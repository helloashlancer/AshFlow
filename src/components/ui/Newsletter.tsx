"use client";
import { useId, useState } from "react";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function NewsletterForm({ tone = "light" }: { tone?: "light" | "dark" }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = (await res.json()) as { message?: string };
      if (!res.ok) throw new Error(data.message || "Something went wrong.");
      setStatus("success");
      setMessage(data.message || "You’re on the list.");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  const border = tone === "dark" ? "border-ivory" : "border-ink";
  return (
    <form onSubmit={onSubmit} noValidate aria-label="Newsletter signup">
      <label htmlFor={id} className="sr-only">
        Email address
      </label>
      <div className={`flex items-end gap-3 border-b ${border}`}>
        <input
          id={id}
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="Your email address"
          value={email}
          aria-invalid={status === "error"}
          aria-describedby={`${id}-msg`}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== "idle") setStatus("idle");
          }}
          className="min-h-14 w-full bg-transparent text-base placeholder:text-ash focus:outline-none"
        />
        <button type="submit" disabled={status === "loading"} className="eyebrow min-h-14 shrink-0 pl-2 text-[11px] disabled:opacity-50">
          {status === "loading" ? "Joining…" : "Subscribe →"}
        </button>
      </div>
      <p id={`${id}-msg`} role={status === "error" ? "alert" : "status"} className={`mt-3 min-h-5 text-sm ${status === "error" ? "text-[#e0866a]" : ""}`}>
        {status === "success" || status === "error" ? message : ""}
      </p>
    </form>
  );
}

export function NewsletterSection() {
  return (
    <section className="bg-ivory py-24 md:py-36" aria-labelledby="newsletter-h">
      <div className="wrap grid gap-10 md:grid-cols-2 md:items-end">
        <div>
          <p className="eyebrow text-[11px] text-charcoal/70">The Index</p>
          <h2 id="newsletter-h" className="display mt-5 text-[44px] sm:text-6xl lg:text-7xl">
            First access.
            <br />
            Nothing else.
          </h2>
        </div>
        <div className="max-w-md">
          <p className="mb-6 text-charcoal/80">New drops, studio notes and early access to limited pieces. One email, only when it matters.</p>
          <NewsletterForm />
          <p className="mt-2 text-xs text-charcoal/60">By subscribing you agree to our privacy policy. Unsubscribe anytime.</p>
        </div>
      </div>
    </section>
  );
}
