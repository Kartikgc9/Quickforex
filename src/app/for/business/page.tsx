import Link from "next/link";
import type { Metadata } from "next";
import { Building, Users, PackageOpen, PlaneTakeoff } from "lucide-react";
import { Checks } from "@/components/ui";
import { EnquiryForm } from "@/components/enquiry-form";
import { GuillocheWaves } from "@/components/guilloche";
import { RateStrip } from "@/components/quote-tools";

export const metadata: Metadata = {
  title: "Business Foreign Exchange Enquiries · Quick Forex",
  description: "Request business foreign-exchange support. Eligibility, authorisation scope, pricing, taxes, provider availability and settlement timing are confirmed before execution.",
};

const tiers = [
  { n: "Starter", v: "Under ₹50 lakh / month", p: "Quoted", s: "Pricing is confirmed for your currency, amount and purpose", f: ["Self-serve dashboard", "Itemised customer quote", "Transaction-specific timing", "Payment method confirmed before booking"] },
  { n: "Growth", v: "₹50 lakh – ₹1 crore / month", p: "Reviewed", s: "Volume and workflow needs are reviewed with your quote", f: ["Dedicated relationship manager", "Multi-user team access", "Bulk CSV remittance", "Approval requirements discussed during review"], top: true },
  { n: "Treasury", v: "Above ₹1 crore / month", p: "Custom", s: "Complex or recurring requirements receive a scoped proposal", f: ["Treasury desk access", "Integration requirements review", "Risk-management needs discussion", "Pricing terms recorded in the proposal"] },
];

export default function ForBusiness() {
  return (
    <>
      <section className="on-ink relative overflow-hidden bg-ink text-white/75">
        <GuillocheWaves className="pointer-events-none absolute inset-0 size-full text-[#4d9bd6]/[0.12]" lines={22} />
        <div className="wrap relative py-16 md:py-24 grid gap-12 lg:grid-cols-[1.3fr_1fr] items-end">
          <div>
            <p className="kicker mb-6">Business forex desk</p>
            <h1 className="t-1 text-white max-w-[20ch]">Business forex requests. Clear quote, scoped support.</h1>
            <p className="lede mt-6 text-white/70">Share the currency, amount, purpose and beneficiary. Your finance team can review the customer rate, fees, GST and applicable TCS before making a commitment.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/quote?service=send_money" className="btn btn-light">Get instant business quote</Link>
              <a href="#talk-to-treasury" className="btn btn-outline-light">Talk to treasury desk</a>
              <Link href="/business" className="btn btn-outline-light">Open Business Suite</Link>
            </div>
          </div>
          <RateStrip list={["USD", "EUR", "GBP", "AUD", "CAD", "SGD"]} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="t-2">Built for every B2B forex flow</h2>
          <ul className="mt-10 grid gap-px bg-rule-2 rounded-[20px] overflow-hidden ring-1 ring-rule-2 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [Building, "Vendor payouts", "Discuss overseas supplier invoices and beneficiary requirements"],
              [Users, "Employee payments", "Review the applicable purpose, documents and payment route"],
              [PackageOpen, "Imports / services", "Match the customer request to the relevant purpose and documents"],
              [PlaneTakeoff, "MICE & corporate travel", "Group forex cards · cash + insurance"],
            ].map(([Icon, t, d]) => {
              const I = Icon as typeof Building;
              return <li key={t as string} className="bg-white p-6"><I className="size-6 text-cobalt" aria-hidden /><h3 className="t-3 mt-4">{t as string}</h3><p className="mt-2 text-[0.95rem] leading-relaxed">{d as string}</p></li>;
            })}
          </ul>
        </div>
      </section>

      <section className="section bg-white border-y border-rule-2">
        <div className="wrap">
          <h2 className="t-2">A quote built around your business</h2>
          <p className="lede mt-3">The pricing approach depends on the transaction and any agreed business terms.</p>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {tiers.map((t) => (
              <article key={t.n} className={`rounded-[20px] p-7 flex flex-col ${t.top ? "bg-ink text-white/75" : "bg-paper ring-1 ring-rule-2"}`}>
                <div className="flex items-center justify-between">
                  <h3 className={`t-3 ${t.top ? "text-white" : ""}`}>{t.n}</h3>
                  {t.top && <span className="rounded-full bg-marigold text-ink text-xs font-bold px-2.5 py-1">Most chosen</span>}
                </div>
                <p className={`text-sm mt-1 ${t.top ? "text-white/60" : "text-muted"}`}>{t.v}</p>
                <p className={`mt-6 font-display text-4xl font-semibold ${t.top ? "text-white" : "text-ink"}`}>{t.p}</p>
                <p className={`text-sm ${t.top ? "text-white/60" : "text-muted"}`}>pricing approach</p>
                <p className="mt-4 text-[0.95rem]">{t.s}</p>
                <Checks tone={t.top ? "light" : "cobalt"} className="mt-6 text-[0.95rem]" items={[...t.f]} />
                <Link href="/quote" className={`btn mt-8 ${t.top ? "btn-light" : "btn-ink"}`}>Review a customer quote</Link>
              </article>
            ))}
          </div>
          <p className="mt-5 text-sm text-muted">Indicative only — the final customer rate, fees, GST and applicable TCS are confirmed before booking.</p>
        </div>
      </section>

      <section id="talk-to-treasury" className="section">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.3fr] items-start">
          <div>
            <h2 className="t-2">Talk to the treasury desk.</h2>
            <p className="lede mt-4">For recurring or complex volumes, the team can review your transaction pattern, approval needs, documents and integration requirements before proposing a workflow.</p>
            <Checks className="mt-8" items={["A named contact for the reviewed requirement", "Transaction-specific pricing review", "Technical integration scoping where available", "Risk-management requirements discussion"]} />
          </div>
          <div className="panel p-6 md:p-8">
            <EnquiryForm
              topic="treasury-desk"
              submit="Talk to treasury desk"
              note="Response timing is confirmed after your request is reviewed."
              fields={[
                { name: "company", label: "Company name", required: true, span: 1 },
                { name: "name", label: "Your name", required: true, span: 1 },
                { name: "email", label: "Work email", type: "email", required: true, span: 1 },
                { name: "phone", label: "Phone", type: "tel", required: true, span: 1 },
                { name: "volume", label: "Monthly volume", type: "select", span: 1, options: ["Under ₹10 lakh", "₹10L – ₹50L", "₹50L – ₹1cr", "₹1cr – ₹5cr", "Above ₹5cr"].map((v) => ({ value: v, label: v })) },
                { name: "useCase", label: "Primary use-case", type: "select", span: 1, options: ["Vendor payouts", "Employee payroll", "Imports / Services", "Travel / MICE", "Other"].map((v) => ({ value: v, label: v })) },
                { name: "message", label: "Anything we should know?", type: "textarea" },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
