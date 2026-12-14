import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EnquiryForm } from "@/components/enquiry-form";
import { GuillocheWaves } from "@/components/guilloche";

const segments = {
  ota: {
    meta: ["Foreign Exchange Enquiries for Travel Agencies — Quick Forex", "Discuss supplier-payment currencies, booking cycles and supporting documents with Quick Forex. Available routes, pricing and timing are confirmed for the proposed flow before onboarding."],
    kicker: "For OTAs · Online Travel Agencies",
    title: "Plan overseas supplier payments around your travel operations.",
    lede: "Discuss supplier-payment currencies, booking cycles and supporting documents with Quick Forex. Available routes, pricing and timing are confirmed for the proposed flow before onboarding.",
    points: [["Destinations and currencies", "Share the countries, currencies and beneficiary types involved in your supplier payments."], ["Booking cycle", "Explain typical payment dates, seasonal peaks and any supplier cut-offs."], ["Documents and systems", "List the invoices, booking records and file or system format your team currently uses."]],
  },
  fintech: {
    meta: ["Foreign Exchange Integration Enquiries for Fintechs — Quick Forex", "Describe your customer journey, requested endpoints and expected operating model. API access, providers, data handling, compliance responsibilities and launch timing are confirmed during onboarding."],
    kicker: "For Fintechs · Integration Enquiries",
    title: "Explore a cross-border integration with scope agreed before build.",
    lede: "Describe your customer journey, requested endpoints and expected operating model. API access, providers, data handling, compliance responsibilities and launch timing are confirmed during onboarding.",
    points: [["Customer journey", "Share who your users are, what they need to do and where Quick Forex would appear in the flow."], ["Technical scope", "List the rates, quote, order, status or webhook interactions you want to discuss."], ["Controls and ownership", "Identify customer support, data, identity, transaction and reconciliation responsibilities."]],
  },
  "education-consultants": {
    meta: ["Student Remittance Enquiries for Education Consultants — Quick Forex", "Discuss tuition, living-expense, GIC and blocked-account enquiries for your students. Destination, purpose, documents, pricing and timing are confirmed for each eligible request."],
    kicker: "For Education & Student Consultants",
    title: "Support student payment enquiries from admission to departure.",
    lede: "Discuss tuition, living-expense, GIC and blocked-account enquiries for your students. Destination, purpose, documents, pricing and timing are confirmed for each eligible request.",
    points: [["Destinations and intake", "Share the countries, institutions and intake periods represented by your student pipeline."], ["Payment purposes", "Identify tuition, living expenses, deposits, GIC or blocked-account requirements."], ["Counsellor workflow", "Explain how students submit documents and how your team wants to coordinate status."]],
  },
  importers: {
    meta: ["Overseas Supplier Payment Enquiries for Importers — Quick Forex", "Discuss your supplier country, currency, import purpose and documents. Available payment routes, pricing, beneficiary requirements and timing are confirmed for the proposed transaction."],
    kicker: "For Importers of Goods & Services",
    title: "Plan overseas supplier payments with the right purpose and documents.",
    lede: "Discuss your supplier country, currency, import purpose and documents. Available payment routes, pricing, beneficiary requirements and timing are confirmed for the proposed transaction.",
    points: [["Supplier and currency", "Share the supplier country, invoice currency and beneficiary-bank details available to you."], ["Import purpose", "Describe the goods or services, payment stage and supporting invoice or agreement."], ["Payment schedule", "Explain advance, milestone or final-payment dates and any documentary dependencies."]],
  },
} as const;
type Key = keyof typeof segments;

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(segments).map((segment) => ({ segment }));
}
export async function generateMetadata({ params }: { params: Promise<{ segment: string }> }): Promise<Metadata> {
  const s = segments[(await params).segment as Key];
  return s ? { title: s.meta[0], description: s.meta[1] } : {};
}

export default async function Segment({ params }: { params: Promise<{ segment: string }> }) {
  const key = (await params).segment as Key;
  const s = segments[key];
  if (!s) notFound();
  return (
    <>
      <section className="on-ink relative overflow-hidden bg-ink text-white/75">
        <GuillocheWaves className="pointer-events-none absolute inset-0 size-full text-[#4d9bd6]/[0.12]" lines={22} />
        <div className="wrap relative py-16 md:py-24">
          <p className="kicker mb-6">{s.kicker}</p>
          <h1 className="t-1 text-white max-w-[22ch]">{s.title}</h1>
          <p className="lede mt-6 text-white/70">{s.lede}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#enquiry" className="btn btn-light">Send an enquiry</a>
            <Link href="/trust" className="btn btn-outline-light">See customer controls</Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.2fr] items-start">
          <div>
            <p className="kicker mb-4">For a useful first review</p>
            <h2 className="t-2">Tell us how your cross-border flow works.</h2>
            <dl className="mt-10 border-t border-rule">
              {s.points.map(([t, d]) => (
                <div key={t} className="border-b border-rule py-6 grid sm:grid-cols-[200px_1fr] gap-2 sm:gap-6">
                  <dt className="font-display font-semibold text-ink text-lg">{t}</dt>
                  <dd className="leading-relaxed">{d}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm text-muted">Available products, provider involvement, integration scope, pricing and timing are confirmed after review and before any commitment.</p>
          </div>
          <div id="enquiry" className="panel p-6 md:p-8 lg:sticky lg:top-28">
            <h2 className="t-3 text-[1.4rem] mb-6">Send an enquiry</h2>
            <EnquiryForm
              topic={`for-${key}`}
              submit="Send enquiry"
              fields={[
                { name: "name", label: "Full name", placeholder: "Priya Sharma", required: true },
                { name: "email", label: "Work email", type: "email", placeholder: "you@company.com", required: true, span: 1 },
                { name: "phone", label: "Phone", type: "tel", placeholder: "+91 98xxxxxxxx", required: true, span: 1 },
                { name: "company", label: "Company name", placeholder: "Company name", required: true, span: 1 },
                { name: "volume", label: "Monthly forex volume in ₹ lakhs", type: "number", placeholder: "Optional", span: 1 },
                { name: "message", label: "How does your flow work?", type: "textarea", placeholder: "Currencies, cycles, documents, systems…" },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
