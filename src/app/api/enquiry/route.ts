import { NextResponse } from "next/server";

// Receives every site form (contact, partner, insurance, travel packs, treasury desk, complaints, sell-back).
// Wire DELIVERY to your CRM / email provider; until then submissions are validated and logged server-side.

const MAX = 4000;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  if (body.website) return NextResponse.json({ ok: true }); // honeypot

  const clean: Record<string, string> = {};
  for (const [k, v] of Object.entries(body)) {
    if (typeof v !== "string") continue;
    clean[k.slice(0, 40)] = v.trim().slice(0, MAX);
  }
  if (!clean.topic) return NextResponse.json({ error: "Missing form topic" }, { status: 400 });
  if (clean.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean.email)) {
    return NextResponse.json({ error: "Enter a valid email address" }, { status: 422 });
  }
  const phone = clean.phone || clean.mobile;
  if (phone && phone.replace(/\D/g, "").length < 10) {
    return NextResponse.json({ error: "Enter a 10-digit mobile number" }, { status: 422 });
  }

  const ref = "QF" + Date.now().toString(36).toUpperCase();
  console.info("[enquiry]", ref, clean.topic, Object.keys(clean).join(","));
  return NextResponse.json({ ok: true, ref });
}
