"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowDown, ShieldCheck, Phone, Lock, ChevronDown, Info } from "lucide-react";
import { clsx } from "clsx";
import { useRates } from "./rates-provider";
import { Flag, LiveDot } from "./ui";
import { CCY_LIST, CURRENCIES, type Ccy, buyRate, sellRate, inr, num, BUY_MARGIN } from "@/lib/rates";
import { gstOnConversion, tcs, TCS_PURPOSES, type TcsPurpose } from "@/lib/pricing";
import { purposeCodes } from "@/lib/data";
import { site, wa } from "@/lib/site";

const parseAmt = (s: string) => Number(s.replace(/[^\d.]/g, "")) || 0;
const fmtIn = (n: number) => (n ? Math.round(n).toLocaleString("en-IN") : "");

function CcySelect({ value, onChange, list = CCY_LIST, label }: { value: Ccy; onChange: (c: Ccy) => void; list?: Ccy[]; label: string }) {
  return (
    <label className="relative inline-flex items-center gap-2 h-11 pl-2.5 pr-8 rounded-[10px] bg-white ring-1 ring-rule hover:ring-ink transition cursor-pointer">
      <Flag code={CURRENCIES[value].flag} className="size-6" />
      <span className="font-semibold text-ink text-sm">{value}</span>
      <ChevronDown className="size-4 absolute right-2.5 text-muted pointer-events-none" aria-hidden />
      <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value as Ccy)} className="absolute inset-0 opacity-0 cursor-pointer">
        {list.map((c) => <option key={c} value={c}>{c} — {CURRENCIES[c].name}</option>)}
      </select>
    </label>
  );
}

function useUpdated() {
  const { updated } = useRates();
  return new Date(updated).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" });
}

/* ───────────────────────── Home hero converter (ticket) ───────────────────────── */
export function HeroQuote() {
  const { mid } = useRates();
  const updated = useUpdated();
  const [send, setSend] = useState("1,00,000");
  const [ccy, setCcy] = useState<Ccy>("USD");
  const amount = parseAmt(send);
  const rate = buyRate(mid[ccy]);
  const gst = amount ? gstOnConversion(amount) : 0;
  const gets = amount ? (amount - gst) / rate : 0;
  const quick: Ccy[] = ["USD", "EUR", "GBP", "AUD"];

  return (
    <div className="relative">
      <div className="relative rounded-[24px] bg-white shadow-[0_40px_80px_-30px_rgb(10_26_58/0.45)] ring-1 ring-black/5">
        <div className="flex items-start justify-between gap-4 px-6 pt-5 pb-4">
          <p className="flex items-center gap-2 text-sm font-semibold text-ink"><LiveDot /> Indicative customer rate · refreshed live</p>
          <p className="text-xs text-muted tnum">Updated {updated}</p>
        </div>

        <div className="px-6">
          <div className="rounded-2xl bg-paper p-4">
            <label htmlFor="hero-send" className="text-xs font-semibold text-muted">You send</label>
            <div className="mt-1 flex items-center justify-between gap-3">
              <div className="flex items-baseline gap-1 min-w-0">
                <span className="font-display text-2xl font-semibold text-ink">₹</span>
                <input id="hero-send" inputMode="numeric" value={send} onChange={(e) => setSend(fmtIn(parseAmt(e.target.value)))} className="w-full min-w-0 bg-transparent font-display text-[1.6rem] sm:text-[2rem] font-semibold text-ink tnum outline-none" />
              </div>
              <span className="inline-flex items-center gap-2 h-11 px-3 rounded-[10px] bg-white ring-1 ring-rule text-sm font-semibold text-ink shrink-0"><Flag code="in" className="size-6" />INR</span>
            </div>
          </div>
        </div>

        {/* itemised rail */}
        <div className="relative px-6">
          <div className="ml-6 border-l-2 border-dashed border-rule pl-6 py-4 space-y-2 text-sm">
            <div className="flex justify-between gap-4"><span className="text-muted">Customer booking rate · 1 {ccy} =</span><span className="tnum font-semibold text-ink">{inr(rate)}</span></div>
            <div className="flex justify-between gap-4"><span className="text-muted">GST (Rule 32)</span><span className="tnum font-semibold text-ink">{inr(gst, 0)}</span></div>
            <div className="flex justify-between gap-4 text-xs"><span className="text-muted">GST estimate shown · TCS appears when applicable</span><Link href="/terms" className="link">terms</Link></div>
          </div>
          <span className="absolute left-[19px] top-1/2 -translate-y-1/2 grid place-items-center size-7 rounded-full bg-ink text-white" aria-hidden><ArrowDown className="size-3.5" /></span>
        </div>

        <div className="px-6">
          <div className="rounded-2xl bg-cobalt-wash p-4">
            <p className="text-xs font-semibold text-cobalt-deep">Recipient gets</p>
            <div className="mt-1 flex items-center justify-between gap-3">
              <output className="font-display text-[1.6rem] sm:text-[2rem] font-semibold text-ink tnum truncate" aria-live="polite">{num(gets)}</output>
              <CcySelect value={ccy} onChange={setCcy} label="Recipient currency" />
            </div>
          </div>
        </div>

        <div className="ticket-edge my-5 border-t border-dashed border-rule mx-0" aria-hidden />

        <div className="px-6 pb-6">
          <Link href={`/quote?service=send_money&currency=${ccy}&amount=${Math.round(gets)}`} className="btn btn-primary w-full h-[52px] text-base">
            <ShieldCheck className="size-5" aria-hidden /> Review quote & rate lock
          </Link>
          <ul className="mt-3 grid grid-cols-3 gap-2 text-[0.72rem] leading-snug text-muted text-center">
            <li>Lock lasts 10 min after confirmation</li>
            <li>No payment yet</li>
            <li>Fees and taxes shown before payment</li>
          </ul>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        <span className="font-semibold text-white/80">Check rates</span>
        {quick.map((c) => (
          <button key={c} onClick={() => setCcy(c)} className={clsx("tnum rounded-[10px] px-3 py-1.5 ring-1 transition", c === ccy ? "bg-white text-ink ring-white" : "bg-white/5 ring-white/15 text-white hover:ring-white/40")}>
            {c} <span className={c === ccy ? "text-ink/70" : "text-white/55"}>{num(buyRate(mid[c]))}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ───────────────────────── Instant quote desk (home) ───────────────────────── */
export function InstantQuote() {
  const { mid } = useRates();
  const [ccy, setCcy] = useState<Ccy>("USD");
  const [amt, setAmt] = useState("1000");
  const [purpose, setPurpose] = useState("travel");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pin, setPin] = useState("");
  const rate = buyRate(mid[ccy]);
  const total = parseAmt(amt) * rate;
  const purposes = [
    { v: "travel", l: "Travel / Holiday" }, { v: "education", l: "Education" }, { v: "medical", l: "Medical" },
    { v: "business", l: "Business travel" }, { v: "family", l: "Family maintenance" },
  ];
  const message = `Hi Quick Forex, please share a live quote.\nCurrency: ${ccy}\nAmount: ${amt}\nPurpose: ${purposes.find((p) => p.v === purpose)?.l}\nName: ${name || "-"}\nMobile: +91 ${phone || "-"}${pin ? `\nPIN: ${pin}` : ""}`;

  return (
    <div className="panel overflow-hidden grid lg:grid-cols-[1.1fr_1fr]">
      <div className="p-6 md:p-8">
        <p className="text-sm font-semibold text-cobalt">Instant Quote</p>
        <h3 className="t-3 mt-1">Check Today&apos;s Forex Rates</h3>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="iq-ccy" className="label">Currency</label>
            <select id="iq-ccy" className="field" value={ccy} onChange={(e) => setCcy(e.target.value as Ccy)}>
              {CCY_LIST.map((c) => <option key={c} value={c}>{c} — {CURRENCIES[c].name}</option>)}
            </select>
            <p className="hint">Select the foreign currency you want to exchange.</p>
          </div>
          <div>
            <label htmlFor="iq-amt" className="label">Amount ({ccy})</label>
            <input id="iq-amt" inputMode="numeric" className="field tnum" value={amt} onChange={(e) => setAmt(e.target.value.replace(/[^\d]/g, ""))} />
            <p className="hint">Enter the amount of foreign currency you want to convert or exchange.</p>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="iq-purpose" className="label">Purpose</label>
            <select id="iq-purpose" className="field" value={purpose} onChange={(e) => setPurpose(e.target.value)}>
              {purposes.map((p) => <option key={p.v} value={p.v}>{p.l}</option>)}
            </select>
            <p className="hint">Select the purpose of your foreign exchange transaction.</p>
          </div>
        </div>
      </div>
      <div className="ink-card text-white/80 p-6 md:p-8 flex flex-col">
        <p className="text-sm">Customer booking rate · indicative until locked</p>
        <p className="mt-2 font-display text-5xl font-semibold text-white tnum">{inr(rate)}<span className="text-base font-normal text-white/60 ml-2">per {ccy}</span></p>
        <p className="mt-2 text-lg text-white tnum">≈ {inr(total, 0)}</p>
        <p className="mt-3 text-sm text-white/60 tnum">Mid-market {inr(mid[ccy])} · dealer margin {(BUY_MARGIN * 100).toFixed(2)}% (buy forex)</p>
        <p className="mt-4 text-xs leading-relaxed text-white/50">Rates shown are mid-market reference rates. Your final rate at booking includes an RBI-permitted dealer margin ranging 0.65% – 1.5% depending on service (currency notes / forex card / remittance).</p>
        <div className="mt-6 grid gap-2 sm:grid-cols-[1fr_1fr]">
          <input aria-label="Your name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} className="h-11 rounded-[10px] bg-white/10 px-3 text-white placeholder:text-white/40 outline-none focus:bg-white/15 focus:ring-2 focus:ring-white/30" />
          <div className="flex h-11 rounded-[10px] bg-white/10 focus-within:ring-2 focus-within:ring-white/30">
            <span className="grid place-items-center px-3 text-white/60 text-sm">+91</span>
            <input aria-label="Mobile number" inputMode="tel" placeholder="Mobile number" value={phone} onChange={(e) => setPhone(e.target.value.replace(/[^\d]/g, "").slice(0, 10))} className="w-full bg-transparent pr-3 text-white placeholder:text-white/40 outline-none" />
          </div>
          <input aria-label="PIN code (optional)" inputMode="numeric" placeholder="PIN code (optional)" value={pin} onChange={(e) => setPin(e.target.value.replace(/[^\d]/g, "").slice(0, 6))} className="sm:col-span-2 h-11 rounded-[10px] bg-white/10 px-3 text-white placeholder:text-white/40 outline-none focus:bg-white/15 focus:ring-2 focus:ring-white/30" />
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <a href={wa(message)} target="_blank" rel="noopener noreferrer" className="btn btn-light sm:col-span-2">Get Live Quote on WhatsApp</a>
          <a href={wa("Hello! I'd like to inquire about Quick Forex services.")} target="_blank" rel="noopener noreferrer" className="btn btn-wa">Chat on WhatsApp</a>
          <a href={site.phoneHref} className="btn btn-outline-light"><Phone className="size-4" aria-hidden />Call Dealer</a>
        </div>
        <p className="mt-4 text-xs text-white/50">Customer quote · eligibility, evidence and corridor availability checked before booking</p>
      </div>
    </div>
  );
}

/* ───────────────────────── Quote builder (/quote, /start) ───────────────────────── */
const SERVICES = [
  { v: "send_money", name: "Send Money Abroad", desc: "Tuition, family, vendor — under RBI LRS" },
  { v: "buy_forex", name: "Buy Foreign Currency", desc: "Currency and fulfilment confirmed before booking" },
  { v: "forex_card", name: "Forex Card Reload", desc: "Multicurrency Visa card top-up" },
  { v: "student_forex", name: "Student Remittance", desc: "Education abroad · tuition · living expense" },
];

export function QuoteBuilder({ variant = "quote" }: { variant?: "quote" | "start" }) {
  const { mid } = useRates();
  const sp = useSearchParams();
  const initCcy = (sp.get("currency") as Ccy) || "USD";
  const [ccy, setCcy] = useState<Ccy>(CCY_LIST.includes(initCcy) ? initCcy : "USD");
  const [amt, setAmt] = useState(sp.get("amount") || "1000");
  const persona = sp.get("persona");
  const [service, setService] = useState(sp.get("service") || (persona === "student" ? "student_forex" : persona === "traveller" ? "forex_card" : "send_money"));
  const [purpose, setPurpose] = useState(sp.get("purpose") || (persona === "student" ? "S0305" : ""));

  const q = useMemo(() => {
    const rate = buyRate(mid[ccy]);
    const base = parseAmt(amt) * rate;
    const gst = base ? gstOnConversion(base) : 0;
    const tp: TcsPurpose = purpose === "S0305" ? "education_self" : purpose === "S1108" || purpose === "S0304" ? "medical" : "general";
    const t = service === "buy_forex" || service === "forex_card" ? (purpose ? tcs(base, tp) : 0) : tcs(base, tp);
    return { rate, base, gst, tcs: t, total: base + gst + t };
  }, [mid, ccy, amt, purpose, service]);

  const next = `/login?next=${encodeURIComponent(`/quote?service=${service}&currency=${ccy}&amount=${amt}&purpose=${purpose}`)}`;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] items-start">
      <div className="panel p-6 md:p-8">
        <p className="text-sm font-semibold text-cobalt tnum">01 · Your transfer</p>
        <h2 className="t-3 mt-1">{variant === "start" ? "How much are you sending?" : "Choose your amount"}</h2>
        <p className="mt-1 text-sm text-muted">{variant === "start" ? "Select your currency and amount. Review the estimate before continuing." : "Start with the currency and amount you need."}</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-[180px_1fr]">
          <div>
            <label htmlFor="qb-ccy" className="label">Currency</label>
            <select id="qb-ccy" className="field" value={ccy} onChange={(e) => setCcy(e.target.value as Ccy)}>
              {CCY_LIST.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="qb-amt" className="label">Amount ({ccy})</label>
            <input id="qb-amt" inputMode="numeric" className="field tnum text-xl font-semibold h-[52px]" value={amt} onChange={(e) => setAmt(e.target.value.replace(/[^\d]/g, ""))} />
            {variant === "start" && <p className="hint">We&apos;ll show INR total including GST + TCS instantly.</p>}
          </div>
        </div>
        <fieldset className="mt-6">
          <legend className="label">Service</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {SERVICES.map((s) => (
              <label key={s.v} className={clsx("cursor-pointer rounded-xl p-3.5 ring-1 transition", service === s.v ? "ring-2 ring-cobalt bg-cobalt-wash/60" : "ring-rule hover:ring-ink bg-white")}>
                <input type="radio" name="service" value={s.v} checked={service === s.v} onChange={() => setService(s.v)} className="sr-only" />
                <span className="block font-semibold text-ink text-[0.95rem]">{s.name}</span>
                <span className="block text-xs text-muted mt-0.5">{s.desc}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="mt-6">
          <label htmlFor="qb-purpose" className="label">FEMA purpose</label>
          <select id="qb-purpose" className="field" value={purpose} onChange={(e) => setPurpose(e.target.value)}>
            <option value="">Choose the reason for this transaction</option>
            {purposeCodes.map(([c, l]) => <option key={c} value={c}>{c} — {l}</option>)}
          </select>
          <p className="hint">Your selection sets the document checklist and server-calculated tax treatment.</p>
        </div>
      </div>

      <aside className="lg:sticky lg:top-28 rounded-[20px] ink-card text-white/75 p-6 md:p-8">
        <p className="text-sm font-semibold text-[#9dbcff] tnum">02 · Quote summary</p>
        <h2 className="t-3 mt-1 text-white">Your estimated cost</h2>
        <p className="mt-1 text-sm text-white/55">Rate, fees and taxes shown together.</p>
        <dl className="mt-6 divide-y divide-white/10 text-sm">
          {[
            ["Customer booking rate", `${inr(q.rate)} / ${ccy}`],
            ["Mid-market reference", inr(mid[ccy])],
            ["Principal", inr(q.base)],
            ["GST (Rule 32)", inr(q.gst, 0)],
            ["TCS (§206C(1G))", q.tcs ? inr(q.tcs, 0) : "₹0 · below threshold"],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 py-3"><dt>{k}</dt><dd className="tnum text-white font-medium text-right">{v}</dd></div>
          ))}
        </dl>
        <div className="mt-2 pt-4 border-t border-white/20 flex items-end justify-between gap-4">
          <span className="text-sm">Total payable</span>
          <span className="font-display text-3xl font-semibold text-white tnum">{inr(q.total, 0)}</span>
        </div>
        <Link href={next} className="btn btn-light w-full mt-6"><Lock className="size-4" aria-hidden />Continue securely</Link>
        <p className="mt-3 text-xs text-white/50 text-center">Sign in or create an account · pricing refreshed before rate lock</p>
        <p className="mt-5 flex gap-2 text-xs text-white/50"><Info className="size-4 shrink-0" aria-hidden />TCS shown assumes this is your first LRS remittance this financial year; final figures are confirmed at checkout.</p>
      </aside>
    </div>
  );
}

/* ───────────────────────── TCS & GST calculator ───────────────────────── */
export function TcsCalculator() {
  const { mid } = useRates();
  const list: Ccy[] = ["USD", "EUR", "GBP", "CAD", "AUD", "AED", "SGD", "CHF", "JPY", "NZD"];
  const [ccy, setCcy] = useState<Ccy>("USD");
  const [amt, setAmt] = useState("10000");
  const [p, setP] = useState<TcsPurpose>("general");
  const rate = buyRate(mid[ccy]);
  const base = parseAmt(amt) * rate;
  const gst = base ? gstOnConversion(base) : 0;
  const t = tcs(base, p);
  return (
    <div className="panel overflow-hidden grid md:grid-cols-2">
      <div className="p-6 md:p-8 grid gap-5 content-start">
        <div>
          <label htmlFor="tc-ccy" className="label">Currency</label>
          <select id="tc-ccy" className="field" value={ccy} onChange={(e) => setCcy(e.target.value as Ccy)}>{list.map((c) => <option key={c}>{c}</option>)}</select>
        </div>
        <div>
          <label htmlFor="tc-amt" className="label">Amount ({ccy})</label>
          <input id="tc-amt" inputMode="numeric" className="field tnum" value={amt} onChange={(e) => setAmt(e.target.value.replace(/[^\d]/g, ""))} />
        </div>
        <div>
          <label htmlFor="tc-p" className="label">Purpose</label>
          <select id="tc-p" className="field" value={p} onChange={(e) => setP(e.target.value as TcsPurpose)}>{TCS_PURPOSES.map((x) => <option key={x.value} value={x.value}>{x.label}</option>)}</select>
        </div>
      </div>
      <div className="bg-paper-2/60 p-6 md:p-8 border-t md:border-t-0 md:border-l border-rule-2">
        <dl className="divide-y divide-rule">
          {[["Live rate", `${inr(rate)}/${ccy}`], ["Base amount", inr(base, 0)], ["GST", inr(gst, 0)], ["TCS", inr(t, 0)]].map(([k, v]) => (
            <div key={k} className="flex justify-between py-3"><dt className="text-muted">{k}</dt><dd className="tnum font-semibold text-ink">{v}</dd></div>
          ))}
        </dl>
        <div className="flex justify-between items-end pt-4 mt-1 border-t border-rule">
          <span className="font-semibold text-ink">Total payable</span>
          <span className="font-display text-3xl font-semibold text-ink tnum">{inr(base + gst + t, 0)}</span>
        </div>
        <p className="mt-5 text-xs leading-relaxed text-muted">TCS shown assumes this is your first LRS remittance this financial year; your aggregate across all AD banks/dealers determines the final figure at checkout. TCS is adjustable against income tax — it is not a fee.</p>
        <Link href="/quote" className="btn btn-primary w-full mt-5">Lock this rate now</Link>
      </div>
    </div>
  );
}

/* ───────────────────────── Sell-back estimator ───────────────────────── */
export function SellBack() {
  const { mid } = useRates();
  const list: Ccy[] = ["USD", "EUR", "GBP", "AUD", "CAD", "SGD", "AED", "JPY", "CHF", "THB", "HKD"];
  const [ccy, setCcy] = useState<Ccy>("USD");
  const [amt, setAmt] = useState("1000");
  const [mode, setMode] = useState<"branch" | "pickup">("branch");
  const [sent, setSent] = useState(false);
  const rate = Math.floor(sellRate(mid[ccy]) * 100) / 100;
  const pay = parseAmt(amt) * rate;

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    const r = await fetch("/api/enquiry", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ topic: "sell-back", ccy, amount: amt, mode, ...data }) });
    if (r.ok) setSent(true);
  }

  return (
    <form onSubmit={submit} className="grid gap-6 lg:grid-cols-[1fr_1fr] items-start">
      <div className="panel p-6 md:p-8 grid gap-5">
        <div className="grid gap-4 sm:grid-cols-[180px_1fr]">
          <div>
            <label htmlFor="sb-ccy" className="label">Currency you&apos;re selling</label>
            <select id="sb-ccy" className="field" value={ccy} onChange={(e) => setCcy(e.target.value as Ccy)}>{list.map((c) => <option key={c}>{c}</option>)}</select>
          </div>
          <div>
            <label htmlFor="sb-amt" className="label">Amount</label>
            <input id="sb-amt" inputMode="numeric" className="field tnum" value={amt} onChange={(e) => setAmt(e.target.value.replace(/[^\d]/g, ""))} />
          </div>
        </div>
        <div className="rounded-2xl ink-card text-white p-5">
          <p className="text-sm text-white/60">We pay you</p>
          <p className="font-display text-4xl font-semibold tnum mt-1">{inr(pay)}</p>
          <p className="text-sm text-white/60 mt-1 tnum">@ {inr(rate)} per {ccy} · current indicative buy rate</p>
        </div>
        <fieldset>
          <legend className="label">How do you want to deliver the cash?</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {[
              { v: "branch" as const, t: "Visit branch", d: "Availability confirmed by our team" },
              { v: "pickup" as const, t: "Doorstep pickup", d: "Available locations confirmed after review" },
            ].map((o) => (
              <label key={o.v} className={clsx("cursor-pointer rounded-xl p-3.5 ring-1 transition", mode === o.v ? "ring-2 ring-cobalt bg-cobalt-wash/60" : "ring-rule hover:ring-ink")}>
                <input type="radio" name="mode" className="sr-only" checked={mode === o.v} onChange={() => setMode(o.v)} />
                <span className="block font-semibold text-ink text-sm">{o.t}</span>
                <span className="block text-xs text-muted mt-0.5">{o.d}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="panel p-6 md:p-8">
        {sent ? (
          <div className="rounded-2xl bg-mint-wash p-6" role="status"><p className="font-semibold text-ink">Request submitted</p><p className="mt-1 text-sm">The team will confirm location, service availability and the applicable customer rate.</p></div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label htmlFor="sb-name" className="label">Your name <span className="text-cobalt">*</span></label><input id="sb-name" name="name" required className="field" /></div>
            <div><label htmlFor="sb-mobile" className="label">Mobile <span className="text-cobalt">*</span></label><input id="sb-mobile" name="mobile" required inputMode="tel" className="field" /></div>
            <div><label htmlFor="sb-city" className="label">City</label><input id="sb-city" name="city" className="field" /></div>
            <div><label htmlFor="sb-email" className="label">Email (optional)</label><input id="sb-email" name="email" type="email" className="field" /></div>
            <p className="sm:col-span-2 text-xs leading-relaxed text-muted">Per FEMA Sec 9, sell-back of foreign cash requires PAN + photo-ID verification at branch / pickup. Certificate availability and any later regulatory use are confirmed for the completed transaction.</p>
            <button className="btn btn-primary sm:col-span-2">Request sell-back</button>
          </div>
        )}
      </div>
    </form>
  );
}

/* ───────────────────────── Small live-rate readouts ───────────────────────── */
export function RateFigure({ ccy, className }: { ccy: Ccy; className?: string }) {
  const { mid } = useRates();
  return <span className={clsx("tnum", className)}>{inr(buyRate(mid[ccy]), ccy === "JPY" ? 2 : 2)}</span>;
}

export function RateStrip({ list }: { list: Ccy[] }) {
  const { mid } = useRates();
  return (
    <ul className="grid grid-cols-3 sm:grid-cols-6 gap-px bg-white/10 rounded-2xl overflow-hidden">
      {list.map((c) => (
        <li key={c} className="bg-ink-2 px-4 py-3">
          <p className="text-xs text-white/55 flex items-center gap-1.5"><Flag code={CURRENCIES[c].flag} className="size-4" />{c}</p>
          <p className="tnum font-semibold text-white mt-1">₹{num(buyRate(mid[c]))}</p>
        </li>
      ))}
    </ul>
  );
}
