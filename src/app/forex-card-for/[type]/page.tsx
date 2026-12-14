import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero, Checks } from "@/components/ui";
import { Faq } from "@/components/faq";
import { ForexCardArt } from "@/components/forex-card-art";
import { cardTypes, sharedFaqs } from "@/lib/data";

export const dynamicParams = false;
export function generateStaticParams() {
  return cardTypes.map((c) => ({ type: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ type: string }> }): Promise<Metadata> {
  const { type } = await params;
  const c = cardTypes.find((x) => x.slug === type);
  if (!c) return {};
  return {
    title: `${c.title} — Forex-card options | Quick Forex Limited`,
    description: `Request ${c.lower} options. Issuer, availability, supported currencies, features, charges and fulfilment are confirmed before application.`,
  };
}

export default async function CardFor({ params }: { params: Promise<{ type: string }> }) {
  const { type } = await params;
  const c = cardTypes.find((x) => x.slug === type);
  if (!c) notFound();
  const faqs = [
    { q: `What is the eligibility for ${c.title}?`, a: `Eligibility depends on the selected issuer, travel purpose and required documents (${c.docs.join(", ")}). Available limits and amounts are confirmed before application.` },
    { q: "Which purpose code applies?", a: `RBI purpose code ${c.code} — Quick Forex auto-selects this during checkout for eligible flows.` },
    ...sharedFaqs,
  ];
  return (
    <>
      <PageHero crumbs={[{ name: "Home", href: "/" }, { name: "Forex Card", href: "/forex-card" }, { name: c.label }]} title={c.title} lede={`Request ${c.lower} options. Issuer, availability, supported currencies, features, charges and fulfilment are confirmed before application.`} />
      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-2 items-start">
          <div>
            <h2 className="t-2">Why choose Quick Forex Card?</h2>
            <Checks className="mt-8" items={["Compare available issuer and card options before applying", "Review the customer rate, fees and taxes before confirmation", "Confirm supported currencies, reloads and usage charges", "Get purpose-specific document guidance"]} />
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <div className="panel p-6">
                <p className="text-sm text-muted">Documents</p>
                <ul className="mt-3 space-y-2">
                  {c.docs.map((d) => <li key={d} className="flex items-center gap-2.5 font-semibold text-ink"><span className="size-1.5 rounded-full bg-cobalt" aria-hidden />{d}</li>)}
                </ul>
              </div>
              <div className="panel p-6">
                <p className="text-sm text-muted">Purpose code</p>
                <p className="mt-2 font-display text-3xl font-semibold text-cobalt tnum">{c.code}</p>
                <p className="mt-4 text-sm text-muted">Typical load</p>
                <p className="font-semibold text-ink">Confirmed before application</p>
              </div>
            </div>
            <Link href={`/quote?service=forex_card&purpose=${c.code}`} className="btn btn-primary mt-8">Request card options</Link>
            <p className="mt-3 text-sm text-muted">Issuer, card terms and availability confirmed before application</p>
          </div>
          <div className="lg:pt-10"><ForexCardArt label={c.title.replace("Forex Card for ", "")} /></div>
        </div>
      </section>
      <section className="section-sm bg-white border-y border-rule-2 mb-16">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr]">
          <h2 className="t-2">Frequently Asked Questions</h2>
          <Faq items={faqs} />
        </div>
      </section>
    </>
  );
}
