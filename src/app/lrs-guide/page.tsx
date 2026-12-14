import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { Faq } from "@/components/faq";
import { CtaBand } from "@/components/blocks";

export const metadata: Metadata = {
  title: "LRS Guide 2026 — Liberalised Remittance Scheme Explained | Quick Forex",
  description: "Complete plain-language guide to RBI's Liberalised Remittance Scheme: the USD 250,000 limit, permitted purposes, TCS rules, documents, and how to remit compliantly.",
};

const faqs = [
  { q: "What is the LRS limit per year?", a: "Under the Liberalised Remittance Scheme, resident individuals may remit up to USD 250,000 per financial year (April–March) for permitted current and capital account transactions, as per current RBI regulations. The limit is per person, so family members each have their own limit." },
  { q: "What can I send money abroad for under LRS?", a: "Permitted purposes include education (tuition and living expenses), family maintenance, medical treatment, overseas travel, gifts and donations, investments in shares or property, and maintenance of relatives abroad. Every remittance is tagged with an RBI purpose code." },
  { q: "Is TCS deducted on LRS remittances?", a: "The applicable Tax Collected at Source is calculated from the current approved financial-year threshold and purpose-specific rules shown in the live quote. TCS is adjustable against income-tax liability or refundable subject to your tax filing." },
  { q: "What documents are needed for an LRS transfer?", a: "PAN is mandatory. Depending on the purpose you will also need identity/address proof and purpose-specific documents — e.g. a university offer letter or fee invoice for education, medical estimates for treatment, or a relationship proof for family maintenance. Quick Forex shows you the exact checklist for your purpose code before you start." },
  { q: "Can NRIs use LRS?", a: "No. LRS is only for resident individuals as defined under FEMA. NRIs remit through their NRE/NRO accounts under separate regulations." },
];

export default function LrsGuide() {
  return (
    <>
      <PageHero crumbs={[{ name: "Home", href: "/" }, { name: "LRS Guide" }]} kicker="Guide" title="The Liberalised Remittance Scheme, explained" />
      <article className="section">
        <div className="wrap grid gap-12 lg:grid-cols-[220px_1fr]">
          <nav aria-label="On this page" className="hidden lg:block">
            <ul className="sticky top-32 space-y-2 text-sm border-l border-rule">
              {[["what", "What is LRS?"], ["purposes", "Common LRS purposes"], ["tcs", "TCS in one minute"], ["faqs", "FAQs"]].map(([id, t]) => (
                <li key={id}><a href={`#${id}`} className="block -ml-px border-l-2 border-transparent pl-4 py-1 text-muted hover:text-ink hover:border-ink">{t}</a></li>
              ))}
            </ul>
          </nav>
          <div className="max-w-[760px]">
            <section id="what">
              <h2 className="t-2">What is LRS?</h2>
              <p className="mt-5 text-[1.08rem] leading-[1.8]">The Liberalised Remittance Scheme is the RBI framework that lets resident individuals remit up to <strong className="text-ink">USD 250,000 per financial year</strong> abroad for permitted purposes, as per current regulations. Every remittance goes through an Authorised Dealer — like Quick Forex (RBI AD Category-II) — which verifies KYC, purpose and documentation before funds move.</p>
            </section>
            <section id="purposes" className="mt-16">
              <h2 className="t-2">Common LRS purposes</h2>
              <dl className="mt-6 border-t border-rule">
                {[
                  ["Education abroad", "Tuition fees, living expenses, GIC (Canada), Blocked Account (Germany). Lower TCS when funded by an education loan."],
                  ["Medical treatment", "Hospital invoices and estimates accepted; higher documentation but priority processing."],
                  ["Family maintenance", "Regular support to close relatives abroad under the FEMA definition of \"relative\"."],
                  ["Business travel & more", "Private visits, employment abroad, emigration, gifts, and overseas investments."],
                ].map(([t, d]) => (
                  <div key={t} className="grid sm:grid-cols-[200px_1fr] gap-2 sm:gap-6 border-b border-rule py-5"><dt className="font-display font-semibold text-ink text-lg">{t}</dt><dd className="leading-relaxed">{d}</dd></div>
                ))}
              </dl>
            </section>
            <section id="tcs" className="mt-16 rounded-[20px] ink-card text-white/75 p-7 md:p-9">
              <h2 className="t-2 text-white">TCS in one minute</h2>
              <p className="mt-4 leading-[1.8]">Tax Collected at Source applies to LRS remittances above the prevailing aggregate threshold per financial year. Education via loan attracts a concessional rate; other purposes attract higher slabs, as per current Income-tax rules. TCS is not a fee — it appears in your Form 26AS and adjusts against your tax liability. Our <Link href="/tcs-calculator" className="text-white underline underline-offset-4">TCS &amp; GST calculator</Link> shows the exact figure before you commit, and every Quick Forex quote itemises rate, GST and TCS separately.</p>
            </section>
            <section id="faqs" className="mt-16">
              <h2 className="t-2 mb-8">FAQs</h2>
              <Faq items={faqs} />
            </section>
            <p className="mt-10 text-sm text-muted leading-relaxed">This guide is educational, not tax or legal advice. Limits, thresholds and TCS rates are as per regulations prevailing on the date of publication and may change; the figures applied to your transaction are always computed live at quote time.</p>
          </div>
        </div>
      </article>
      <CtaBand title="Ready to remit compliantly?" text="Live rate, purpose-code guidance and a document checklist before you pay a rupee." primary={{ label: "Get a live quote", href: "/quote" }} />
    </>
  );
}
