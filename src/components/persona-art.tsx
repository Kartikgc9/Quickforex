"use client";
import Image from "next/image";
import { Check, FileSpreadsheet } from "lucide-react";
import { useRates } from "./rates-provider";
import { Flag, LiveDot } from "./ui";
import { CURRENCIES, buyRate, num, type Ccy } from "@/lib/rates";

/**
 * Small product scenes for the persona cards: each one shows the thing the visitor
 * actually gets (a transfer, a card, a payout run, a commission ladder), using live rates.
 */

const shell = "rounded-[12px] bg-white ring-1 ring-rule-2 shadow-[0_14px_30px_-16px_rgb(10_26_58/0.35)]";

function RateRow({ c }: { c: Ccy }) {
  const { mid } = useRates();
  return (
    <div className="flex items-center gap-2 px-2.5 py-1.5 text-[0.7rem]">
      <Flag code={CURRENCIES[c].flag} className="size-4" />
      <span className="font-semibold text-ink">{c}</span>
      <span className="ml-auto tnum text-muted">₹{num(buyRate(mid[c]))}</span>
      <Check className="size-3 text-cobalt" strokeWidth={3} aria-hidden />
    </div>
  );
}

/** Student: a tuition transfer INR -> CAD with progress. */
function Student() {
  const { mid } = useRates();
  return (
    <div className="relative w-[210px] transition-transform duration-500 group-hover:-translate-y-1">
      <div className={`${shell} absolute inset-x-4 -bottom-2 h-full opacity-60`} />
      <div className={`${shell} relative p-3`}>
        <div className="flex items-center gap-1.5">
          <Flag code="in" className="size-5" />
          <span className="h-px flex-1 bg-[repeating-linear-gradient(90deg,#1f5eff_0_4px,transparent_4px_8px)] opacity-60" />
          <Flag code="ca" className="size-5" />
        </div>
        <p className="mt-2.5 text-[0.65rem] text-muted">Tuition · GIC · Sperrkonto</p>
        <p className="tnum text-[0.95rem] font-semibold text-ink leading-tight">1 CAD = ₹{num(buyRate(mid.CAD))}</p>
        <div className="mt-2.5 flex gap-1" aria-hidden>
          {[1, 1, 1, 0].map((on, i) => (
            <span key={i} className={`h-1 flex-1 rounded-full ${on ? "bg-cobalt" : "bg-rule-2 overflow-hidden"}`}>
              {!on && <span className="block h-full w-1/2 rounded-full bg-cobalt-soft animate-pulse" />}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Traveller: a multicurrency card with a second card behind it. */
function Traveller() {
  const card = "absolute inset-0 rounded-[12px] overflow-hidden text-white";
  return (
    <div className="relative w-[200px] aspect-[1.586] transition-transform duration-500 group-hover:-translate-y-1">
      <div className={`${card} translate-x-3 -translate-y-2 rotate-[4deg] bg-[linear-gradient(135deg,#9fb6dd,#e8efff)] ring-1 ring-rule`} />
      <div className={`${card} bg-[linear-gradient(135deg,#061433_0%,#1846b8_55%,#5b8cff_100%)] shadow-[0_18px_34px_-14px_rgb(10_26_58/0.6)]`}>
        <div className="absolute -right-10 -bottom-14 size-40 rounded-full ring-1 ring-white/15" />
        <div className="absolute -right-4 -bottom-8 size-24 rounded-full ring-1 ring-white/15" />
        <div className="relative flex h-full flex-col justify-between p-3">
          <div className="flex items-center gap-1.5">
            <span className="grid place-items-center size-5 rounded-full bg-white"><Image src="/brand/qf-logo-128.webp" alt="" width={16} height={16} /></span>
            <span className="text-[0.6rem] font-semibold">Forex Travel Card</span>
          </div>
          <span className="h-5 w-7 rounded-[4px] bg-[linear-gradient(135deg,#eef4ff,#9fb6dd)]" />
          <div className="flex items-end justify-between">
            <span className="tnum text-[0.65rem] tracking-[0.16em]">•••• 4242</span>
            <span className="flex gap-1 text-[0.5rem] font-semibold">
              {["USD", "EUR", "GBP"].map((c) => <span key={c} className="rounded-[6px] bg-white/15 px-1 py-px">{c}</span>)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Business: a vendor payout run with live rates. */
function Business() {
  return (
    <div className={`${shell} w-[210px] overflow-hidden transition-transform duration-500 group-hover:-translate-y-1`}>
      <div className="flex items-center justify-between border-b border-rule-2 bg-paper px-2.5 py-1.5 text-[0.65rem] font-medium text-ink">
        Vendor payouts <span className="flex items-center gap-1.5 text-muted"><LiveDot />Live</span>
      </div>
      <div className="divide-y divide-rule-2">
        {(["USD", "EUR", "AED"] as Ccy[]).map((c) => <RateRow key={c} c={c} />)}
      </div>
    </div>
  );
}

/** Partner: tiered commission ladder plus a bulk CSV file. */
function Partner() {
  const bars = [28, 40, 54, 70, 88];
  return (
    <div className="relative flex items-end gap-3 transition-transform duration-500 group-hover:-translate-y-1">
      <div className={`${shell} relative flex h-[104px] items-end gap-1.5 px-3 pb-3 pt-6`}>
        <span className="absolute left-3 top-2 text-[0.6rem] font-medium text-muted">Tiered commission ladder</span>
        {bars.map((h, i) => (
          <span key={h} className={`w-5 rounded-t-[4px] ${i === bars.length - 1 ? "bg-cobalt" : "bg-cobalt-wash ring-1 ring-inset ring-cobalt/15"}`} style={{ height: `${h}%` }} />
        ))}
      </div>
      <div className={`${shell} mb-1 flex items-center gap-1.5 px-2 py-1.5 text-[0.6rem] font-medium text-ink`}>
        <FileSpreadsheet className="size-3.5 text-cobalt" aria-hidden />.csv
      </div>
    </div>
  );
}

const scenes = [Student, Traveller, Business, Partner];

export function PersonaArt({ index }: { index: number }) {
  const Scene = scenes[index] ?? Student;
  return (
    <div aria-hidden className="relative">
      <Scene />
    </div>
  );
}
