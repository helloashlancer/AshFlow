import { NextResponse } from "next/server";
import { db } from "@/db";
import { contactMessages } from "@/db/schema";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: Request) {
  const b = (await req.json().catch(() => null)) as { name?: string; email?: string; topic?: string; message?: string } | null;
  const name = b?.name?.trim() ?? "";
  const email = b?.email?.trim() ?? "";
  const topic = b?.topic?.trim() || "General";
  const message = b?.message?.trim() ?? "";
  if (name.length < 2 || !EMAIL_RE.test(email) || message.length < 10 || message.length > 3000) {
    return NextResponse.json({ message: "Please complete all fields correctly." }, { status: 400 });
  }
  try {
    await db.insert(contactMessages).values({ name: name.slice(0, 120), email: email.slice(0, 254), topic: topic.slice(0, 60), message });
    return NextResponse.json({ message: "Thank you — your message has been received. We reply within one business day." });
  } catch (e) {
    console.error("contact error", e);
    return NextResponse.json({ message: "We couldn’t send your message. Please try again." }, { status: 500 });
  }
}
