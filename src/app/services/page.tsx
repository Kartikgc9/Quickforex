import Link from "next/link";
import type { Metadata } from "next";
import { Banknote, Send, CreditCard, GraduationCap, Umbrella, Presentation, Building2 } from "lucide-react";
import { PageHero, Checks, IconTile } from "@/components/ui";
import { CtaBand } from "@/components/blocks";

export const metadata: Metadata = {
  title: "Forex Services in India — Buy, Send, Travel Card, Student & Corporate | Quick Forex Limited",
  description: "Foreign-exchange and outward-remittance quote tools. Product eligibility, authorisation scope, providers, pricing and operational readiness are confirmed before booking.",
};

const items = [
  { icon: Banknote, t: "Buy Foreign Currency", h: "/buy-forex", d: "Purchase international currencies for travel, tourism, and personal use. We offer competitive rates on USD, EUR, GBP, AUD, CAD, SGD, AED, and many more currencies.", p: ["Currency availability confirmed per quote", "Fulfilment method confirmed per booking", "KYC method shown before submission", "No fixed delivery SLA"] },
  { icon: Send, t: "International Money Transfers", h: "/send-money", d: "Send money abroad for education, family support, medical expenses, and other approved purposes under FEMA guidelines.", p: ["Transaction-specific settlement estimate", "Customer rate shown before booking", "Document requirements shown before execution", "Eligibility reviewed per purpose"] },
  { icon: CreditCard, t: "Forex Card Enquiry", h: "/forex-card", d: "Register interest in a forex card. Issuer, programme, supported currencies, fees, issuance, reload and operations are confirmed before application.", p: ["Card enquiry", "Compare available issuer options", "Confirm reload and usage controls", "Review terms before application"] },
  { icon: GraduationCap, t: "Student Remittances", h: "/student-forex", d: "Specialized forex solutions for students pursuing education overseas and their families. Tuition, living expenses, and travel made easy.", p: ["University tuition payments", "Living expense transfers", "Student travel forex", "Parent-friendly process"] },
  { icon: Umbrella, t: "Travel Insurance", h: "/insurance", d: "Travel-insurance enquiry. Insurer, intermediary, cover, exclusions, premium, timing and data handling are confirmed before application.", p: ["Enquiry only", "Provider confirmed before application", "Cover and exclusions supplied by insurer", "No response-time promise"] },
  { icon: Presentation, t: "MICE & Corporate Services", h: "/corporate-forex", d: "Specialized financial solutions for Meetings, Incentives, Conferences, and Exhibitions — plus vendor payments, import/export settlements, and dedicated account management.", p: ["Bulk event forex", "Dedicated relationship manager", "Preferential corporate rates", "End-to-end compliance"] },
  { icon: Building2, t: "Corporate Forex Support", h: "/corporate-forex", d: "Reliable foreign exchange services for businesses managing import payments, export proceeds, vendor remittances, and more.", p: ["Preferential rates for bulk orders", "Multiple currency accounts", "Compliance support", "API-based integrations"] },
];

export default function Services() {
  return (
    <>
      <PageHero crumbs={[{ name: "Home", href: "/" }, { name: "Services" }]} title="Foreign Exchange & Global Payment Solutions" lede="Quick Forex offers reliable foreign exchange services designed for individuals, travelers, students, and businesses — with speed and transparency." />
      <section className="section">
        <div className="wrap">
          <div className="mb-12 max-w-2xl">
            <h2 className="t-2">Our Complete Service Range</h2>
            <p className="lede mt-3">From buying travel cash to sending money internationally, we have a solution for every forex need.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {items.map(({ icon: Icon, t, h, d, p }, i) => (
              <article key={t} className={`panel p-7 md:p-8 flex flex-col ${i === 0 ? "md:col-span-2 md:grid md:grid-cols-[1.2fr_1fr] md:gap-10" : ""}`}>
                <div>
                  <IconTile><Icon className="size-5" /></IconTile>
                  <h3 className="t-3 mt-5 text-[1.4rem]">{t}</h3>
                  <p className="mt-3 leading-relaxed">{d}</p>
                </div>
                <div className={i === 0 ? "md:border-l md:border-rule-2 md:pl-10 mt-6 md:mt-0 flex flex-col" : "flex flex-col flex-1"}>
                  <Checks items={p} className="mt-6 text-[0.95rem] text-ink" />
                  <div className="mt-auto pt-7 flex gap-3">
                    <Link href={h} className="btn btn-ink btn-sm">Learn More</Link>
                    <Link href="/contact" className="btn btn-ghost btn-sm">Get a Quote</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Not Sure Which Service Is Right for You?" text="Our experts are here to guide you to the best solution for your needs." primary={{ label: "Talk to an Expert", href: "/contact" }} />
    </>
  );
}
