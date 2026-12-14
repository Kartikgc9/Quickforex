"use client";
import Link from "next/link";
import { useState } from "react";
import { GraduationCap, HeartHandshake, Plane, Banknote } from "lucide-react";
import { clsx } from "clsx";
import { Checks } from "./ui";

const journeys = [
  {
    tag: "Students & Education", icon: GraduationCap, title: "Pay university fees abroad",
    body: "Tuition, GIC, Sperrkonto and living costs — quoted, documented, and settled in one guided flow.",
    points: ["Dedicated student desk for documentation support", "Education TCS purpose applied automatically on quotes", "Track every payment from rate-lock to university credit"],
    cta: { t: "Pay University Fees Abroad", h: "/start?persona=student" }, alt: { t: "Student forex guide", h: "/student-forex" },
  },
  {
    tag: "Family Maintenance", icon: HeartHandshake, title: "Send money to family abroad",
    body: "Enter the beneficiary, complete simple documentation, lock the rate, and send — fully LRS-compliant.",
    points: ["Correct RBI purpose code (S1301) guided for you", "Transparent quote with GST + TCS shown upfront", "Human support on call and WhatsApp at every step"],
    cta: { t: "Send Family Maintenance", h: "/quote?service=send_money&purpose=S1301" }, alt: { t: "How remittance works", h: "/send-money" },
  },
  {
    tag: "Travel Agents & B2B", icon: Plane, title: "Weekly payments for your customers",
    body: "A dedicated desk for travel agents and B2B partners who move money abroad every week.",
    points: ["Bulk handling with fast turnaround on repeat transactions", "Dedicated relationship support + compliance documentation", "Partner commissions and a portal to track every deal"],
    cta: { t: "Partner With Quick Forex", h: "/partner" }, alt: { t: "For online travel agencies", h: "/for/ota" },
  },
  {
    tag: "Currency Exchange", icon: Banknote, title: "Buy & sell foreign currency",
    body: "Foreign currency notes at live rates with a transparent dealer margin — and FEMA-compliant sell-back when you return.",
    points: ["Currency availability and pickup or delivery timing confirmed before booking", "Customer booking rate with available mid-market comparison", "Sell-back with encashment certificate, handled in-branch"],
    cta: { t: "Buy Forex", h: "/buy-forex" }, alt: { t: "Sell Forex", h: "/sell-currency" },
  },
];

export function Journeys() {
  const [i, setI] = useState(0);
  const j = journeys[i];
  return (
    <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
      <div role="tablist" aria-label="Customer journeys" className="flex lg:flex-col gap-2 overflow-x-auto -mx-5 px-5 lg:mx-0 lg:px-0 pb-1 snap-x">
        {journeys.map((x, k) => {
          const Icon = x.icon;
          return (
            <button
              key={x.tag}
              role="tab"
              aria-selected={i === k}
              aria-controls="journey-panel"
              onClick={() => setI(k)}
              className={clsx(
                "snap-start shrink-0 flex items-center gap-3 rounded-2xl px-4 py-4 text-left transition lg:w-full",
                i === k ? "bg-ink text-white" : "bg-white ring-1 ring-rule-2 text-ink hover:ring-rule",
              )}
            >
              <Icon className={clsx("size-5 shrink-0", i === k ? "text-marigold" : "text-cobalt")} aria-hidden />
              <span className="whitespace-nowrap lg:whitespace-normal">
                <span className="block font-semibold">{x.tag}</span>
                <span className={clsx("hidden lg:block text-sm", i === k ? "text-white/60" : "text-muted")}>{x.title}</span>
              </span>
            </button>
          );
        })}
      </div>
      <div id="journey-panel" role="tabpanel" key={i} className="panel p-7 md:p-10 animate-[fade_.25s_ease-out]">
        <p className="text-sm font-semibold text-cobalt">{j.tag}</p>
        <h3 className="t-2 mt-2">{j.title}</h3>
        <p className="lede mt-3">{j.body}</p>
        <Checks items={j.points} className="mt-7" />
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link href={j.cta.h} className="btn btn-primary">{j.cta.t}</Link>
          <Link href={j.alt.h} className="link">{j.alt.t}</Link>
        </div>
      </div>
    </div>
  );
}
