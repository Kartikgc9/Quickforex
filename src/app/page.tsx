import Link from "next/link";
import type { Metadata } from "next";
import {
  GraduationCap, HeartHandshake, Plane, CreditCard, Banknote, ArrowLeftRight, ShieldCheck, Receipt, FileText, Headset,
  Send, Umbrella, ArrowUpRight, Zap, Eye, Users, MapPin, MessageCircle, Check, ChevronRight, ArrowRight, Plus,
} from "lucide-react";
import { Aura, RateLine, FlowLines } from "@/components/decor";
import { PersonaArt } from "@/components/persona-art";
import { HeroFlow } from "@/components/hero-flow-lazy";
import { HeroQuote, InstantQuote } from "@/components/quote-tools";
import { Journeys } from "@/components/journeys";
import { ForexCardArt } from "@/components/forex-card-art";
import { Checks, SectionHead, IconTile, LiveDot, Flag } from "@/components/ui";
import { branches } from "@/lib/data";

export const metadata: Metadata = {
  title: "Quick Forex — Foreign Exchange & Outward Remittance Quotes",
  description:
    "Foreign exchange and outward remittance quote tools for students, travellers and global payments. Eligibility, authorisation scope and operational readiness are confirmed before booking.",
};

const heroLinks = [
  { icon: GraduationCap, t: "Pay University Fees", d: "Tuition · GIC · living costs", h: "/start?persona=student" },
  { icon: HeartHandshake, t: "Family Maintenance", d: "Support family abroad · LRS", h: "/quote?service=send_money&purpose=S1301" },
  { icon: Plane, t: "Travel Agent Payments", d: "Weekly B2B payouts · partners", h: "/partner" },
  { icon: CreditCard, t: "View card options", d: "Availability and terms depend on the selected issuer and card", h: "/forex-card" },
  { icon: Banknote, t: "Buy Forex", d: "Currency notes · pickup timing confirmed by the branch", h: "/buy-forex" },
  { icon: ArrowLeftRight, t: "Sell Currency", d: "Encash leftover notes · FEMA-safe", h: "/sell-currency" },
];

const personas = [
  { k: "For Students", t: "I’m a Student", d: "Tuition wires · GIC · Living expenses · Forex card.", tags: ["Tuition · GIC · Sperrkonto", "University auto-pay", "Parent co-signer flow"], cta: ["Start Student Remittance", "/start?persona=student&service=student_forex&purpose=S0305"], alt: ["Learn more", "/student-forex"] },
  { k: "For Travellers", t: "I’m a Traveller", d: "Currency, card and insurance enquiries — availability and fulfilment confirmed separately.", tags: ["Multicurrency card options", "Current terms shown before application", "Pickup options where supported"], cta: ["Start Travel Order", "/start?persona=traveller&service=forex_card"], alt: ["Browse travel packs", "/travel-packs"] },
  { k: "For Businesses", t: "I’m a Business", d: "Vendor payouts · imports · MICE · institutional rates.", tags: ["Dedicated RM", "GST-compliant invoices", "Treasury desk access"], cta: ["Get Business Quote", "/for/business"], alt: ["Open Business Suite", "/business"] },
  { k: "For Partners", t: "I’m a Partner", d: "Travel agents · consultants · fintechs — earn recurring commissions.", tags: ["Tiered commission ladder", "Bulk CSV remittance", "API + sandbox"], cta: ["Become a Partner", "/partner"], alt: ["Partner Portal", "/partner/dashboard"] },
];

const services = [
  { icon: Banknote, t: "Foreign Currency Notes", d: "Currency availability and branch pick-up or delivery options are confirmed with your quote.", h: "/buy-forex" },
  { icon: Send, t: "Outward Remittance", d: "Wire money abroad under LRS · settlement depends on documents, cleared funds and destination cut-offs.", h: "/send-money" },
  { icon: GraduationCap, t: "Student Remittance", d: "Tuition · GIC · Sperrkonto · living costs. Dedicated student desk.", h: "/student-forex" },
  { icon: CreditCard, t: "Forex Travel Card", d: "Explore forex-card options. Features and charges depend on the selected issuer and card.", h: "/forex-card" },
  { icon: Umbrella, t: "Travel Insurance", d: "Travel-insurance enquiry; provider and cover confirmed before application.", h: "/insurance" },
  { icon: ArrowLeftRight, t: "Sell Foreign Currency", d: "Encash leftover currency notes at transparent rates · FEMA-compliant encashment certificate.", h: "/sell-currency" },
];

const why = [
  { icon: ShieldCheck, t: "Booking-specific checks", d: "Product availability, purpose, documents, customer details and operational readiness are confirmed for each booking." },
  { icon: Zap, t: "Fast processing", d: "Delivery and settlement timing depend on completed documents, cleared funds, availability and applicable cut-offs. Rate-lock duration is shown with your quote." },
  { icon: Eye, t: "Transparent rates", d: "Customer booking rates are identified clearly. Available mid-market reference, dealer margin, GST and applicable TCS are shown before rate lock." },
  { icon: Headset, t: "Human + digital convenience", d: "Digital onboarding plus specialist support by published phone, WhatsApp and email channels. Branch availability is confirmed for the requested service." },
];

const steps = [
  { t: "Choose purpose", d: "Tuition, family maintenance, medical, business — pick the right LRS purpose code." },
  { t: "Complete KYC", d: "Complete the available PAN and identity checks. Timing depends on provider availability and review." },
  { t: "Upload documents", d: "Invoices, university letter, or supplier docs · drag-and-drop secure upload." },
  { t: "Transfer securely", d: "Choose payment at secure checkout. Dispatch depends on document review, cleared funds and applicable cut-offs." },
  { t: "Track status", d: "Live status updates from rate-lock to settlement · SWIFT MT103 on request." },
];

const finalLinks = [
  ["Buy Forex", "/buy-forex"], ["Send Money Abroad", "/send-money"], ["Get Forex Card", "/forex-card"], ["Pay University Fees", "/start?persona=student"],
  ["Family Maintenance", "/quote?service=send_money&purpose=S1301"], ["Travel Agents · Partner With Us", "/partner"], ["Sell Forex", "/sell-currency"], ["Talk to Support", "/contact"],
];

/** Overlapping round flags, after the reference's logo stack. */
function FlagStack({ codes, more = false, size = "size-11" }: { codes: string[]; more?: boolean; size?: string }) {
  return (
    <span className="flex items-center" aria-hidden>
      {codes.map((c, i) => (
        <span key={c} className="-mr-2.5 rounded-full bg-white p-[3px] shadow-[0_2px_8px_rgb(10_26_58/0.12)] ring-1 ring-rule-2" style={{ zIndex: codes.length - i }}>
          <Flag code={c} className={size} />
        </span>
      ))}
      {more && <span className={`grid place-items-center ${size} rounded-full bg-paper-2 text-muted ring-1 ring-rule-2 ml-0.5`}><Plus className="size-4" /></span>}
    </span>
  );
}

/** Source -> arrow -> destinations row. */
function FlowRow({ from, to, more = false }: { from: string[]; to: string[]; more?: boolean }) {
  return (
    <span className="flex flex-wrap items-center gap-3" aria-hidden>
      <FlagStack codes={from} size="size-9" more={more && from.length > 1} />
      <ArrowRight className="size-6 text-ink ml-2" strokeWidth={1.5} />
      <FlagStack codes={to} size="size-9" more={more && to.length > 1} />
    </span>
  );
}

export default function Home() {
  return (
    <>
      {/* ───────────── Hero: sticky headline, cards stack over it on scroll ───────────── */}
      <section className="relative isolate pt-12 pb-16 md:pt-16 md:pb-24" aria-labelledby="hero-title">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[760px] overflow-hidden [mask-image:linear-gradient(180deg,#000_55%,transparent)]" aria-hidden>
          <FlowLines className="absolute inset-0 size-full" />
          <div className="absolute -top-40 right-[-8%] h-[520px] w-[620px] rounded-full bg-cobalt/10 blur-[110px]" />
          <div className="absolute top-24 -left-40 h-[380px] w-[420px] rounded-full bg-cobalt-soft/10 blur-[100px]" />
        </div>
        <div className="wrap flex flex-col gap-6 lg:gap-8">
          <header className="relative z-0 grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12 pb-4">
            <h1 id="hero-title" className="font-display font-medium text-ink tracking-[-0.045em] leading-[0.98] text-[clamp(2.75rem,6.4vw,6rem)] max-w-[12ch]">
              Forex, Travel Cards &amp; Global Remittances Made Simple
            </h1>
            <div className="lg:pt-6 flex flex-col items-start gap-5">
              <FlagStack codes={["us", "eu", "gb", "ae", "ca", "au"]} more />
              <p className="max-w-[46ch] leading-relaxed text-body">
                <strong className="font-semibold text-ink">Foreign Exchange · Clear Quotes · Guided Support</strong>
                <br />
                Request a customer quote for foreign exchange and outward remittance. Eligibility, availability, pricing and timing are confirmed before booking.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/start" className="btn btn-primary h-12 px-6 !rounded-full">Send Money Abroad <ArrowRight className="size-4" aria-hidden /></Link>
                <Link href="#rates" className="btn btn-ghost h-12 px-6 !rounded-full">Check Rates</Link>
              </div>
            </div>
          </header>

          {/* Card 1 — INR flowing out to the world, rendered live in three.js */}
          <article className="stack-sticky [--stack-top:96px] z-10 grid gap-6 rounded-[24px] bg-paper-2 p-3 sm:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:p-8 lg:pl-12 ring-1 ring-rule-2">
            <div className="flex flex-col justify-between gap-8 px-2 pt-3 sm:p-0 lg:py-4 lg:pr-6">
              <FlowRow from={["in"]} to={["us", "eu", "gb", "ae", "ca"]} />
              <div>
                <h2 className="font-display text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.08] tracking-[-0.03em] font-medium text-ink max-w-[13ch]">Send Money Abroad</h2>
                <p className="mt-4 max-w-[40ch] leading-relaxed text-body">Wire money abroad under LRS · settlement depends on documents, cleared funds and destination cut-offs.</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href="/send-money" className="btn btn-ink btn-sm !rounded-full">Start a Transfer <ArrowRight className="size-4" aria-hidden /></Link>
                  <Link href="/student-forex" className="btn btn-ghost btn-sm !rounded-full">For Students</Link>
                </div>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-[18px] h-[300px] sm:h-[380px] lg:h-[460px] bg-[radial-gradient(70%_80%_at_20%_50%,#3a74ff_0%,transparent_70%),linear-gradient(135deg,#0b2f9e_0%,#1f5eff_55%,#5b8cff_100%)]">
              <div className="absolute inset-0 dotgrid opacity-40 [mask-image:radial-gradient(80%_80%_at_50%_50%,#000,transparent)]" aria-hidden />
              <HeroFlow className="absolute inset-0" />
              <p className="absolute left-4 bottom-4 flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md ring-1 ring-white/25"><LiveDot /> Live Rates</p>
            </div>
          </article>

          {/* Card 2 — the live quote */}
          <article className="stack-sticky [--stack-top:112px] z-20 grid gap-6 rounded-[24px] bg-paper-2 p-3 sm:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:p-8 lg:pl-12 ring-1 ring-rule-2">
            <div className="flex flex-col justify-between gap-8 px-2 pt-3 sm:p-0 lg:py-4 lg:pr-6">
              <FlowRow from={["us", "eu", "gb", "au"]} to={["in"]} more />
              <div>
                <h2 className="font-display text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.08] tracking-[-0.03em] font-medium text-ink max-w-[13ch]">Review a current quote</h2>
                <p className="mt-4 max-w-[40ch] leading-relaxed text-body">Review your exchange rate, fees and taxes before you lock. No payment is taken at this step.</p>
              </div>
            </div>
            <div className="on-ink relative overflow-hidden rounded-[18px] bg-[linear-gradient(160deg,#041233_0%,#0b2a6e_100%)] p-1 sm:p-8 lg:min-h-[460px] flex items-center justify-center">
              <div className="pointer-events-none absolute -bottom-1/3 left-1/2 h-2/3 w-3/4 -translate-x-1/2 rounded-full bg-[#1f5eff]/40 blur-[90px]" aria-hidden />
              <div className="relative w-full max-w-[470px]"><HeroQuote /></div>
            </div>
          </article>

          {/* Card 3 — every path, one place */}
          <article className="stack-sticky [--stack-top:128px] z-30 grid gap-6 rounded-[24px] bg-paper-2 p-3 sm:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:p-8 lg:pl-12 ring-1 ring-rule-2">
            <div className="flex flex-col justify-between gap-8 px-2 pt-3 sm:p-0 lg:py-4 lg:pr-6">
              <FlowRow from={["ae", "sg", "gb", "us"]} to={["in"]} more />
              <div>
                <h2 className="font-display text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.08] tracking-[-0.03em] font-medium text-ink max-w-[13ch]">Sell Foreign Currency</h2>
                <p className="mt-4 max-w-[40ch] leading-relaxed text-body">Encash leftover currency notes at transparent rates · FEMA-compliant encashment certificate.</p>
                <div className="mt-6"><Link href="/sell-currency" className="btn btn-ink btn-sm !rounded-full">Sell Forex <ArrowRight className="size-4" aria-hidden /></Link></div>
              </div>
            </div>
            <div className="rounded-[18px] bg-white ring-1 ring-rule-2 p-3 sm:p-4 lg:min-h-[460px]">
              <ul className="grid sm:grid-cols-2 sm:auto-rows-fr gap-2 h-full">
                {heroLinks.map(({ icon: Icon, t, d, h }) => (
                  <li key={t}>
                    <Link href={h} className="group flex items-center gap-3 h-full rounded-[14px] bg-paper ring-1 ring-inset ring-rule-2 hover:ring-cobalt/40 hover:bg-white px-4 py-4 transition">
                      <span className="grid place-items-center size-10 shrink-0 rounded-[12px] bg-[linear-gradient(180deg,#5b8cff,#1f5eff)] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.35)]"><Icon className="size-[18px]" aria-hidden /></span>
                      <span className="min-w-0">
                        <span className="flex items-center gap-1 font-medium text-ink text-[0.95rem]">{t}<ArrowUpRight className="size-3.5 text-cobalt opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition" aria-hidden /></span>
                        <span className="block text-[0.8rem] text-muted leading-snug mt-0.5">{d}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </section>

      {/* ───────────── Assurance strip ───────────── */}
      <section>
        <ul className="wrap grid grid-cols-2 lg:grid-cols-4 py-4">
          {[
            [ShieldCheck, "Eligibility checked before booking"], [Receipt, "Itemised customer quote"],
            [FileText, "Purpose-specific document guidance"], [Users, "Human support available"],
          ].map(([Icon, t], i) => {
            const I = Icon as typeof ShieldCheck;
            return (
              <li key={i} className="flex flex-col items-center text-center gap-2.5 py-6 px-3 text-sm font-medium text-ink border-dashed border-rule [&:nth-child(n+3)]:border-t lg:[&:nth-child(n+3)]:border-t-0 [&:nth-child(even)]:border-l lg:[&:not(:first-child)]:border-l">
                <I className="size-5 text-cobalt shrink-0" aria-hidden />{t as string}
              </li>
            );
          })}
        </ul>
      </section>

      {/* ───────────── Personas ───────────── */}
      <section className="section">
        <div className="wrap">
          <SectionHead kicker="India's Trusted Cross-Border Financial Partner" title="What are you looking for today?" lede="Tell us who you are and we'll take you to the fastest path — 3 clicks to transaction." />
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {personas.map((p, i) => {
              return (
                <article key={p.k} className="panel group relative flex flex-col overflow-hidden">
                  <div className="relative grid h-48 pt-10 place-items-center overflow-hidden border-b border-rule-2 bg-[linear-gradient(180deg,#f3f7ff,#e9f0ff)]">
                    <div className="absolute inset-0 dotgrid-ink [mask-image:radial-gradient(60%_70%_at_50%_50%,#000,transparent)]" aria-hidden />
                    <div className="absolute -bottom-16 left-1/2 h-32 w-3/4 -translate-x-1/2 rounded-full bg-cobalt/15 blur-2xl" aria-hidden />
                    <PersonaArt index={i} />
                    <Link href={p.alt[1]} aria-label={p.alt[0]} className="absolute right-3 top-3 grid place-items-center size-8 rounded-[8px] bg-white ring-1 ring-rule text-cobalt hover:ring-cobalt transition"><ArrowUpRight className="size-4" aria-hidden /></Link>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-sm text-muted">{p.k}</p>
                    <h3 className="t-3 mt-1 text-[1.35rem]">{p.t}</h3>
                    <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted">{p.d}</p>
                    <ul className="mt-5 space-y-2 text-sm text-ink">
                      {p.tags.map((t) => <li key={t} className="flex gap-2"><Check className="mt-[3px] size-3.5 text-cobalt shrink-0" strokeWidth={2.5} aria-hidden />{t}</li>)}
                    </ul>
                    <div className="mt-auto pt-7 flex flex-col gap-3">
                      <Link href={p.cta[1]} className="btn btn-ink btn-sm w-full">{p.cta[0]}</Link>
                      <Link href={p.alt[1]} className="chev-link justify-center text-sm">{p.alt[0]}<ChevronRight className="size-4" aria-hidden /></Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="mt-5 text-sm text-muted">Eligibility · Itemised · Location availability confirmed per request</p>
        </div>
      </section>

      {/* ───────────── Services index ───────────── */}
      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div className="lg:sticky lg:top-32 self-start">
            <SectionHead kicker="What we do" title="One platform for every forex need" lede="From travel money to supplier-payment enquiries, each service has its own availability, documents and confirmation steps." className="!mb-0" />
            <Link href="/services" className="btn btn-ghost mt-8">View all services</Link>
          </div>
          <ul className="panel overflow-hidden divide-y divide-rule-2">
            {services.map(({ icon: Icon, t, d, h }) => (
              <li key={t}>
                <Link href={h} className="group grid grid-cols-[auto_1fr_auto] gap-5 items-start px-5 py-6 md:px-7 hover:bg-[#f8faff] transition-colors">
                  <IconTile><Icon className="size-5" /></IconTile>
                  <span>
                    <span className="block font-display text-xl font-semibold tracking-tight text-ink group-hover:text-cobalt transition-colors">{t}</span>
                    <span className="block mt-1.5 leading-relaxed max-w-[56ch] text-muted">{d}</span>
                  </span>
                  <span className="hidden sm:grid place-items-center size-9 rounded-[10px] ring-1 ring-rule text-cobalt group-hover:bg-cobalt group-hover:text-white group-hover:ring-cobalt transition" aria-label="Learn more">
                    <ArrowUpRight className="size-4" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── Journeys ───────────── */}
      <section className="section">
        <div className="wrap">
          <SectionHead kicker="Made for you" title="Whatever takes your money abroad, start here" lede="Five customer journeys, each with purpose-specific guidance and an itemised quote before booking." />
          <Journeys />
        </div>
      </section>

      {/* ───────────── Why ───────────── */}
      <section className="on-ink stage relative overflow-hidden text-white/70">
        <Aura className="absolute inset-0 size-full" tone="plain" />
        <div className="wrap relative py-20 md:py-28">
          <div className="text-center">
            <p className="kicker mb-3">Why Quick Forex</p>
            <h2 className="t-1 text-white max-w-[20ch] mx-auto">Banking-grade trust, fintech-grade convenience</h2>
          </div>
          <dl className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4">
            {why.map(({ icon: Icon, t, d }) => (
              <div key={t} className="flex flex-col items-center text-center px-6 py-8 border-dashed border-white/15 sm:[&:nth-child(even)]:border-l lg:[&:not(:first-child)]:border-l [&:not(:first-child)]:border-t sm:[&:nth-child(2)]:border-t-0 lg:[&:not(:first-child)]:border-t-0">
                <span className="relative grid place-items-center size-20 rounded-full bg-[radial-gradient(circle_at_50%_30%,#6e9bff,#1f5eff_55%,#0f3a9e)] shadow-[0_0_50px_-6px_rgb(31_94_255/0.8),inset_0_1px_0_rgb(255_255_255/0.4)]" aria-hidden>
                  <span className="absolute -inset-3 rounded-full dotgrid opacity-50 [mask-image:radial-gradient(circle,#000_55%,transparent_72%)]" />
                  <Icon className="relative size-8 text-white" strokeWidth={1.6} />
                </span>
                <dt className="mt-6 font-display text-lg font-semibold tracking-tight text-white">{t}</dt>
                <dd className="mt-2.5 leading-relaxed text-[0.92rem] text-white/60 max-w-[34ch]">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ───────────── Forex card ───────────── */}
      <section className="section">
        <div className="wrap grid gap-14 lg:grid-cols-2 items-center">
          <div className="order-2 lg:order-1 px-4 pt-6 sm:px-10">
            <div className="relative mx-auto max-w-[440px]">
              <ForexCardArt tone="frost" decorative className="!absolute inset-0 -translate-x-[6%] -translate-y-[9%] -rotate-[7deg]" />
              <ForexCardArt className="relative" />
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <SectionHead kicker="Forex Travel Card" title="Card options. Compare before you apply." lede="Explore forex-card options. Availability, supported currencies, features and charges depend on the selected issuer and card." className="!mb-8" />
            <Checks items={["Supported currencies depend on the selected card", "Review issuer card-blocking and support arrangements", "Spending alerts depend on issuer features", "Confirm reload availability, timings and charges", "Check cross-currency and ATM charges before applying", "Merchant and ATM acceptance depends on the card network"]} className="sm:columns-2 sm:gap-8 sm:[&>li]:break-inside-avoid sm:[&>li]:mb-3 sm:space-y-0" />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/forex-card" className="btn btn-primary">View card options</Link>
              <Link href="/start?persona=traveller" className="btn btn-ghost">Get Started</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Five steps ───────────── */}
      <section className="section">
        <div className="wrap">
          <SectionHead kicker="Send Money Abroad" title="From quote to credit · in five steps" lede="Designed for students, families and businesses who want an itemised, TCS-aware customer quote and guided documentation." />
          <ol className="panel p-6 md:p-8 grid gap-8 md:grid-cols-5 md:gap-6 relative">
            <span className="hidden md:block absolute top-[52px] left-12 right-12 h-px border-t border-dashed border-[#bcd0ff]" aria-hidden />
            {steps.map((s, i) => (
              <li key={s.t} className="relative flex md:block gap-5">
                <span className="relative z-10 grid place-items-center size-10 shrink-0 rounded-[12px] bg-[linear-gradient(180deg,#5b8cff,#1f5eff)] text-white font-display font-semibold tnum ring-8 ring-white shadow-[inset_0_1px_0_rgb(255_255_255/0.3)]">{String(i + 1).padStart(2, "0")}</span>
                <div className="md:mt-6">
                  <h3 className="t-3">{s.t}</h3>
                  <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-wrap gap-3">
            <Link href="/send-money" className="btn btn-primary">Start a Transfer</Link>
            <Link href="/student-forex" className="btn btn-ghost">For Students</Link>
          </div>
        </div>
      </section>

      {/* ───────────── Live rates ───────────── */}
      <section id="rates" className="section">
        <div className="wrap">
          <SectionHead kicker="Live Rates" title="Customer booking rates with clear reference pricing" lede="Review the customer rate, available mid-market reference, dealer margin, GST and applicable TCS before confirming a 10-minute rate lock." />
          <InstantQuote />
          <p className="mt-4 text-sm text-muted">Rates refresh every minute · final rate locked at the time of confirmation.</p>
        </div>
      </section>

      {/* ───────────── Before you book ───────────── */}
      <section className="section">
        <div className="wrap grid gap-14 lg:grid-cols-2 items-center">
          <div>
            <SectionHead kicker="Before you book" title="Know what is confirmed, before money moves." lede="Your customer quote separates the booking rate, available reference rate, fees, GST and applicable TCS. Product availability, documents and timing are confirmed for your specific request before execution." className="!mb-8" />
            <Checks items={["Check the currency, amount, purpose and beneficiary details", "Review fees, taxes and the total payable before confirmation", "Confirm service availability and expected timing for the booking"]} />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/quote" className="btn btn-primary">Review a Quote</Link>
              <Link href="/contact" className="btn btn-ghost">Ask a Question</Link>
            </div>
            <p className="mt-5 text-sm text-muted">Final terms come from the confirmed customer quote and applicable policy.</p>
          </div>
          <div className="relative rounded-[24px] bg-[linear-gradient(180deg,#eef3ff,#f7f9fd)] p-3 ring-1 ring-[#d6e3ff]">
            <div className="rounded-[18px] bg-white p-6 ring-1 ring-rule-2">
              <div className="flex items-center gap-3 pb-5 border-b border-dashed border-rule">
                <IconTile className="!bg-cobalt !text-white"><Receipt className="size-5" /></IconTile>
                <div><p className="text-sm text-muted">Customer quote</p><p className="font-display text-lg font-semibold text-ink">Clear before confirmation</p></div>
              </div>
              <dl className="divide-y divide-rule-2">
                {[["Pricing", "Itemised"], ["Checks", "Purpose · documents · eligibility"], ["Confirmation", "Availability · rate hold · timing"]].map(([k, v], i) => (
                  <div key={k} className="flex items-center justify-between gap-4 py-4">
                    <dt className="text-sm text-muted">{k}</dt>
                    <dd className="flex items-center gap-2 font-semibold text-ink text-right">{v}{i === 0 && <span className="size-2 rounded-full bg-marigold" aria-hidden />}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Human support ───────────── */}
      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.2fr] items-start">
          <div>
            <SectionHead kicker="Digital · Human · Always" title="Digital convenience. Human support." lede="Published branch locations backed by a forex support desk, WhatsApp, and email. Talk to a forex specialist about your specific request." className="!mb-8" />
            <div className="grid gap-3 sm:grid-cols-2">
              <Link href="/locations" className="group panel p-5 hover:border-cobalt/40 transition">
                <MapPin className="size-5 text-cobalt" aria-hidden />
                <p className="mt-4 font-display font-semibold text-ink text-lg">Find a Branch</p>
                <p className="mt-1 text-sm text-muted">Published locations · pickup timing confirmed before booking</p>
              </Link>
              <Link href="/contact" className="group panel p-5 hover:border-cobalt/40 transition">
                <MessageCircle className="size-5 text-cobalt" aria-hidden />
                <p className="mt-4 font-display font-semibold text-ink text-lg">Talk to a Forex Expert</p>
                <p className="mt-1 text-sm text-muted">Call · WhatsApp · email</p>
              </Link>
            </div>
          </div>
          <div className="panel p-2">
            <ul className="grid sm:grid-cols-2">
              {branches.map((b) => (
                <li key={b.no} className="flex items-baseline gap-3 px-4 py-3 border-b border-rule-2 sm:[&:nth-last-child(-n+2)]:border-b-0 last:border-b-0">
                  <span className="text-xs tnum text-muted w-5">{b.no}</span>
                  <span className="font-semibold text-ink text-[0.95rem]">{b.name}</span>
                  <span className="ml-auto text-xs text-muted">{b.state}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────────── Final CTA ───────────── */}
      <section className="pb-20 md:pb-28">
        <div className="wrap">
          <div className="on-ink violet-band relative overflow-hidden rounded-[20px] text-white px-6 py-14 md:px-14 md:py-20 text-center">
            <RateLine className="absolute inset-x-0 bottom-0 h-[58%] w-full" />
            <div className="relative mx-auto max-w-2xl">
              <p className="kicker mb-4">Start with a clear quote</p>
              <h2 className="t-1 text-white">Start your forex journey with Quick Forex</h2>
              <p className="mt-4 text-white/80 leading-relaxed">No signup fees · itemised pricing · eligibility and operational checks before every booking.</p>
            </div>
            <div className="relative mt-9 flex flex-wrap justify-center gap-2">
              {finalLinks.map(([t, h], i) => (
                <Link key={t} href={h} className={i < 3 ? "btn btn-light btn-sm" : "btn btn-outline-light btn-sm"}>
                  {t}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
