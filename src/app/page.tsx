import Link from "next/link";
import type { Metadata } from "next";
import {
  GraduationCap, HeartHandshake, Plane, CreditCard, Banknote, ArrowLeftRight, ShieldCheck, Receipt, FileText, Headset,
  Send, Umbrella, ArrowUpRight, Zap, Eye, Users, MapPin, MessageCircle,
} from "lucide-react";
import { GuillocheWaves } from "@/components/guilloche";
import { HeroQuote, InstantQuote } from "@/components/quote-tools";
import { Journeys } from "@/components/journeys";
import { ForexCardArt } from "@/components/forex-card-art";
import { Checks, SectionHead, IconTile } from "@/components/ui";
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

export default function Home() {
  return (
    <>
      {/* ───────────── Hero ───────────── */}
      <section className="on-ink relative overflow-hidden bg-ink text-white/75">
        <GuillocheWaves className="pointer-events-none absolute inset-x-0 top-0 h-full w-full text-[#4d9bd6]/[0.14]" lines={28} />
        <div className="pointer-events-none absolute -right-40 -top-40 size-[640px] rounded-full bg-cobalt/25 blur-[120px]" aria-hidden />
        <div className="wrap relative grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-16 pt-14 pb-20 md:pt-20 md:pb-24 items-center">
          <div>
            <p className="kicker mb-6">Foreign Exchange · Clear Quotes · Guided Support</p>
            <h1 className="t-display text-white max-w-[15ch]">Forex, Travel Cards &amp; Global Remittances Made Simple</h1>
            <p className="lede mt-6 text-white/70">Request a customer quote for foreign exchange and outward remittance. Eligibility, availability, pricing and timing are confirmed before booking.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/start" className="btn btn-primary">Send Money Abroad</Link>
              <Link href="#rates" className="btn btn-outline-light">Check Rates</Link>
            </div>
            <ul className="mt-10 grid sm:grid-cols-2 gap-px rounded-2xl overflow-hidden bg-white/10">
              {heroLinks.map(({ icon: Icon, t, d, h }) => (
                <li key={t}>
                  <Link href={h} className="group flex gap-3 h-full bg-ink/80 hover:bg-ink-2 px-4 py-3.5 transition-colors">
                    <Icon className="size-5 mt-0.5 text-marigold shrink-0" aria-hidden />
                    <span className="min-w-0">
                      <span className="flex items-center gap-1 font-semibold text-white text-[0.95rem]">{t}<ArrowUpRight className="size-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition" aria-hidden /></span>
                      <span className="block text-[0.8rem] text-white/55 leading-snug mt-0.5">{d}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <HeroQuote />
        </div>
      </section>

      {/* ───────────── Assurance strip ───────────── */}
      <section className="bg-white border-b border-rule-2">
        <ul className="wrap grid grid-cols-2 lg:grid-cols-4">
          {[
            [ShieldCheck, "Eligibility checked before booking"], [Receipt, "Itemised customer quote"],
            [FileText, "Purpose-specific document guidance"], [Users, "Human support available"],
          ].map(([Icon, t], i) => {
            const I = Icon as typeof ShieldCheck;
            return (
              <li key={i} className="flex items-center gap-3 py-5 px-2 lg:px-6 text-sm font-semibold text-ink border-rule-2 [&:nth-child(n+3)]:border-t lg:[&:nth-child(n+3)]:border-t-0 lg:[&:not(:first-child)]:border-l">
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
          <div className="panel grid md:grid-cols-2 xl:grid-cols-4 overflow-hidden">
            {personas.map((p, i) => (
              <article key={p.k} className={`flex flex-col p-7 border-rule-2 ${i > 0 ? "border-t md:border-t-0" : ""} ${i % 2 === 1 ? "md:border-l" : ""} ${i >= 2 ? "md:border-t xl:border-t-0" : ""} ${i === 2 ? "xl:border-l" : ""}`}>
                <p className="text-sm text-muted">{p.k}</p>
                <h3 className="t-3 mt-1 text-[1.45rem]">{p.t}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed">{p.d}</p>
                <ul className="mt-5 space-y-2 text-sm text-ink">
                  {p.tags.map((t) => <li key={t} className="flex gap-2"><span className="mt-[0.55em] size-1.5 rounded-full bg-cobalt shrink-0" aria-hidden />{t}</li>)}
                </ul>
                <div className="mt-auto pt-7 flex flex-col gap-3">
                  <Link href={p.cta[1]} className="btn btn-ink btn-sm w-full">{p.cta[0]}</Link>
                  <Link href={p.alt[1]} className="link text-sm text-center">{p.alt[0]}</Link>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-5 text-sm text-muted">Eligibility · Itemised · Location availability confirmed per request</p>
        </div>
      </section>

      {/* ───────────── Services index ───────────── */}
      <section className="section bg-white border-y border-rule-2">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div className="lg:sticky lg:top-32 self-start">
            <SectionHead kicker="What we do" title="One platform for every forex need" lede="From travel money to supplier-payment enquiries, each service has its own availability, documents and confirmation steps." className="!mb-0" />
            <Link href="/services" className="btn btn-ghost mt-8">View all services</Link>
          </div>
          <ul className="border-t border-rule">
            {services.map(({ icon: Icon, t, d, h }) => (
              <li key={t} className="border-b border-rule">
                <Link href={h} className="group grid grid-cols-[auto_1fr_auto] gap-5 items-start py-6">
                  <IconTile><Icon className="size-5" /></IconTile>
                  <span>
                    <span className="block font-display text-xl font-semibold text-ink group-hover:text-cobalt transition-colors">{t}</span>
                    <span className="block mt-1.5 leading-relaxed max-w-[56ch]">{d}</span>
                  </span>
                  <span className="hidden sm:grid place-items-center size-10 rounded-full ring-1 ring-rule text-ink group-hover:bg-ink group-hover:text-white group-hover:ring-ink transition" aria-label="Learn more">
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
      <section className="section bg-paper-2/70 border-y border-rule-2">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <SectionHead kicker="Why Quick Forex" title="Banking-grade trust, fintech-grade convenience" className="!mb-0" />
          <dl className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {why.map(({ icon: Icon, t, d }) => (
              <div key={t}>
                <dt className="flex items-center gap-3"><Icon className="size-5 text-cobalt" aria-hidden /><span className="font-display text-lg font-semibold text-ink">{t}</span></dt>
                <dd className="mt-3 leading-relaxed text-[0.95rem]">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ───────────── Forex card ───────────── */}
      <section className="section">
        <div className="wrap grid gap-14 lg:grid-cols-2 items-center">
          <div className="order-2 lg:order-1"><ForexCardArt /></div>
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
      <section className="section bg-white border-y border-rule-2">
        <div className="wrap">
          <SectionHead kicker="Send Money Abroad" title="From quote to credit · in five steps" lede="Designed for students, families and businesses who want an itemised, TCS-aware customer quote and guided documentation." />
          <ol className="grid gap-8 md:grid-cols-5 md:gap-6 relative">
            <span className="hidden md:block absolute top-5 left-5 right-5 h-px bg-rule" aria-hidden />
            {steps.map((s, i) => (
              <li key={s.t} className="relative flex md:block gap-5">
                <span className="relative z-10 grid place-items-center size-10 shrink-0 rounded-full bg-ink text-white font-display font-semibold tnum ring-8 ring-white">{String(i + 1).padStart(2, "0")}</span>
                <div className="md:mt-6">
                  <h3 className="t-3">{s.t}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed">{s.d}</p>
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
      <section className="section bg-white border-y border-rule-2">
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
          <div className="relative rounded-[24px] bg-paper p-3 ring-1 ring-rule-2">
            <div className="rounded-[18px] bg-white p-6 ring-1 ring-rule-2">
              <div className="flex items-center gap-3 pb-5 border-b border-dashed border-rule">
                <IconTile className="bg-ink text-white"><Receipt className="size-5" /></IconTile>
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
              <Link href="/locations" className="group panel p-5 hover:ring-1 hover:ring-ink transition">
                <MapPin className="size-5 text-cobalt" aria-hidden />
                <p className="mt-4 font-display font-semibold text-ink text-lg">Find a Branch</p>
                <p className="mt-1 text-sm text-muted">Published locations · pickup timing confirmed before booking</p>
              </Link>
              <Link href="/contact" className="group panel p-5 hover:ring-1 hover:ring-ink transition">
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
          <div className="on-ink relative overflow-hidden rounded-[28px] bg-cobalt-deep text-white px-6 py-14 md:px-14 md:py-16">
            <GuillocheWaves className="pointer-events-none absolute inset-0 size-full text-white/[0.08]" lines={20} />
            <div className="relative max-w-3xl">
              <p className="kicker mb-4 !text-white/70">Start with a clear quote</p>
              <h2 className="t-1 text-white">Start your forex journey with Quick Forex</h2>
              <p className="lede mt-4 text-white/75">No signup fees · itemised pricing · eligibility and operational checks before every booking.</p>
            </div>
            <div className="relative mt-10 flex flex-wrap gap-2">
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
