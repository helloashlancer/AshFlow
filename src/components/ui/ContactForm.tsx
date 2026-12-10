"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactForm() {
  const [f, setF] = useState({ name: "", email: "", topic: "Order support", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [msg, setMsg] = useState("");
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF((s) => ({ ...s, [k]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (f.name.trim().length < 2) er.name = "Please enter your name.";
    if (!EMAIL_RE.test(f.email.trim())) er.email = "Please enter a valid email address.";
    if (f.message.trim().length < 10) er.message = "Please write at least 10 characters.";
    setErrors(er);
    if (Object.keys(er).length) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
      const data = (await res.json()) as { message: string };
      if (!res.ok) throw new Error(data.message);
      setStatus("success");
      setMsg(data.message);
      setF({ name: "", email: "", topic: "Order support", message: "" });
    } catch (err) {
      setStatus("error");
      setMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <form noValidate onSubmit={submit} className="space-y-7" aria-label="Contact form">
      <div>
        <label htmlFor="c-name" className="label">Name</label>
        <input id="c-name" className="field" autoComplete="name" value={f.name} onChange={set("name")} aria-invalid={!!errors.name} />
        {errors.name && <p role="alert" className="err">{errors.name}</p>}
      </div>
      <div>
        <label htmlFor="c-email" className="label">Email</label>
        <input id="c-email" type="email" className="field" autoComplete="email" value={f.email} onChange={set("email")} aria-invalid={!!errors.email} />
        {errors.email && <p role="alert" className="err">{errors.email}</p>}
      </div>
      <div>
        <label htmlFor="c-topic" className="label">Topic</label>
        <select id="c-topic" className="field" value={f.topic} onChange={set("topic")}>
          {["Order support", "Sizing & fit", "Returns & exchanges", "Press & collaborations", "Something else"].map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="c-msg" className="label">Message</label>
        <textarea id="c-msg" rows={5} className="field resize-y" value={f.message} onChange={set("message")} aria-invalid={!!errors.message} />
        {errors.message && <p role="alert" className="err">{errors.message}</p>}
      </div>
      <Button type="submit" disabled={status === "loading"}>{status === "loading" ? "Sending…" : "Send message"}</Button>
      <p role={status === "error" ? "alert" : "status"} className={`text-sm ${status === "error" ? "text-oxide" : ""}`}>{status === "success" || status === "error" ? msg : ""}</p>
    </form>
  );
}
