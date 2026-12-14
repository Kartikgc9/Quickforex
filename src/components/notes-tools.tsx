"use client";
import Link from "next/link";
import { useState } from "react";
import { Truck, Store, Clock, FileCheck2, Handshake, MapPin } from "lucide-react";
import { clsx } from "clsx";
import { useRates } from "./rates-provider";
import { Flag } from "./ui";
import { CURRENCIES, CCY_LIST, buyRate, inr } from "@/lib/rates";
import { notesDenoms, cities } from "@/lib/data";

export function DeliveryToggle() {
  const [mode, setMode] = useState<"delivery" | "pickup">("delivery");
  return (
    <div>
      <div role="tablist" aria-label="Handover method" className="inline-flex rounded-[12px] bg-paper-2 p-1">
        {([["delivery", "Doorstep Delivery", Truck], ["pickup", "Branch Pickup", Store]] as const).map(([v, l, Icon]) => (
          <button key={v} role="tab" aria-selected={mode === v} onClick={() => setMode(v)} className={clsx("inline-flex items-center gap-2 h-10 px-4 rounded-[10px] text-sm font-semibold transition", mode === v ? "bg-ink text-white" : "text-ink hover:bg-white")}>
            <Icon className="size-4" aria-hidden />{l}
          </button>
        ))}
      </div>
      <div className="mt-8 animate-[fade_.25s_ease-out]" key={mode}>
        {mode === "delivery" ? (
          <div className="grid gap-8 sm:grid-cols-3">
            {[
              [Clock, "Booking-specific timing", "Dispatch or pickup timing is confirmed after inventory and location checks."],
              [FileCheck2, "Delivery terms confirmed", "Availability, address coverage, charges and timing are confirmed for the specific booking."],
              [Handshake, "Handover process confirmed", "The team explains verification, payment and handover steps before delivery."],
            ].map(([Icon, t, d]) => {
              const I = Icon as typeof Clock;
              return (
                <div key={t as string} className="border-t border-rule pt-5">
                  <I className="size-5 text-cobalt" aria-hidden />
                  <h4 className="t-3 mt-3">{t as string}</h4>
                  <p className="mt-2 text-[0.95rem] leading-relaxed">{d as string}</p>
                </div>
              );
            })}
          </div>
        ) : (
          <div>
            <p className="max-w-[62ch] leading-relaxed">Confirm the requested currency, documents, collection branch and opening hours before visiting one of the published locations across 9 cities.</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {cities.map((c) => (
                <li key={c.slug}><Link href={`/buy-forex/${c.slug}`} className="inline-flex items-center gap-1.5 rounded-[10px] bg-white px-3.5 py-2 text-sm font-semibold text-ink ring-1 ring-rule hover:ring-ink"><MapPin className="size-3.5 text-cobalt" aria-hidden />{c.name}</Link></li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export function NotesGrid() {
  const { mid } = useRates();
  return (
    <ul className="grid gap-px bg-rule-2 rounded-[20px] overflow-hidden ring-1 ring-rule-2 sm:grid-cols-2 lg:grid-cols-3">
      {CCY_LIST.map((c) => {
        const n = notesDenoms[c]!;
        return (
          <li key={c} className="bg-white p-6 flex flex-col">
            <div className="flex items-center gap-3">
              <Flag code={CURRENCIES[c].flag} className="size-9" />
              <div><p className="font-display font-semibold text-lg text-ink leading-none">{c}</p><p className="text-sm text-muted mt-1">{CURRENCIES[c].name}</p></div>
            </div>
            <p className="mt-5 font-display text-3xl font-semibold text-ink tnum">{inr(buyRate(mid[c]))}<span className="text-sm font-sans font-normal text-muted ml-1.5">per {c}</span></p>
            <ul className="mt-3 flex gap-1.5" aria-label="Typical denominations">
              {n.d.map((d) => <li key={d} className="rounded-md bg-paper px-2 py-1 text-xs font-semibold text-ink tnum ring-1 ring-rule-2">{d}</li>)}
            </ul>
            <Link href={`/quote?service=buy_forex&currency=${c}&amount=${n.amt}&purpose=S0302`} className="btn btn-ghost btn-sm mt-6 self-start">Buy {c} notes</Link>
          </li>
        );
      })}
      <li className="ink-card text-white/70 p-6 flex flex-col lg:col-span-2">
        <p className="font-display font-semibold text-xl text-white">Need another currency?</p>
        <p className="mt-2 text-[0.95rem] leading-relaxed max-w-[44ch]">Availability for other currencies and denominations is confirmed by the dealer with your quote.</p>
        <Link href="/contact" className="btn btn-light btn-sm mt-6 self-start">Ask the desk</Link>
      </li>
    </ul>
  );
}
