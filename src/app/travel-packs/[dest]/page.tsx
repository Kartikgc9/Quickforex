import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, CreditCard, Coins, Umbrella } from "lucide-react";
import { Flag, Checks } from "@/components/ui";
import { EnquiryForm } from "@/components/enquiry-form";
import { packs } from "@/lib/data";

export const dynamicParams = false;
export function generateStaticParams() {
  return packs.map((p) => ({ dest: p.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ dest: string }> }): Promise<Metadata> {
  const { dest } = await params;
  const p = packs.find((x) => x.slug === dest);
  return p ? { title: `${p.name} Travel Pack | Quick Forex`, description: `Plan a ${p.short} currency, card and insurance enquiry in one place.` } : {};
}

export default async function Pack({ params }: { params: Promise<{ dest: string }> }) {
  const { dest } = await params;
  const p = packs.find((x) => x.slug === dest);
  if (!p) notFound();
  return (
    <>
      <section className="bg-white border-b border-rule-2">
        <div className="wrap pt-10 pb-14 md:pt-14 md:pb-16">
          <Link href="/travel-packs" className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-ink"><ArrowLeft className="size-4" aria-hidden />All packs</Link>
          <p className="kicker mt-8 mb-5">{p.name} · Travel Pack</p>
          <h1 className="t-1 flex flex-wrap items-center gap-4"><Flag code={p.flag} className="size-12" />One bundle for {p.name}.</h1>
          <p className="lede mt-5">Plan a {p.short} currency, card and insurance enquiry in one place.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid gap-8 lg:grid-cols-[1.2fr_1fr] items-start">
          <div className="grid gap-5">
            <div className="panel p-6 md:p-7 flex gap-4">
              <CreditCard className="size-6 text-cobalt shrink-0" aria-hidden />
              <div><p className="text-sm text-muted">Forex Card</p><h2 className="t-3 mt-0.5">Compare card options</h2><p className="mt-2 text-[0.95rem] leading-relaxed">Issuer, supported currencies, controls, reloads and charges are confirmed before application.</p></div>
            </div>
            <div className="panel p-6 md:p-7 flex gap-4">
              <Coins className="size-6 text-cobalt shrink-0" aria-hidden />
              <div className="flex-1"><h2 className="t-3">Currency enquiry</h2>
                <ul className="mt-4 divide-y divide-rule-2">{p.ccys.map((c) => <li key={c} className="flex justify-between py-3"><span className="font-semibold text-ink">{c}</span><span className="text-sm text-muted">Availability confirmed with quote</span></li>)}</ul>
              </div>
            </div>
            <div className="panel p-6 md:p-7 flex gap-4">
              <Umbrella className="size-6 text-cobalt shrink-0" aria-hidden />
              <div><h2 className="t-3">Travel Insurance Enquiry</h2><p className="mt-2 text-[0.95rem] leading-relaxed">Provider, policy wording, cover, exclusions, price and eligibility come from the insurer and are confirmed separately.</p><Link href="/insurance" className="link inline-block mt-3 text-sm">Get custom insurance quote</Link></div>
            </div>
            <div className="rounded-[20px] ink-card text-white/80 p-6 md:p-7">
              <h2 className="t-3 text-white">Highlights</h2>
              <Checks tone="light" className="mt-4" items={p.highlights} />
            </div>
          </div>
          <div className="panel p-6 md:p-8 lg:sticky lg:top-28">
            <p className="text-sm font-semibold text-cobalt">{p.name} pack enquiry</p>
            <h2 className="t-3 mt-1 text-[1.4rem]">Request a travel-pack quote.</h2>
            <p className="mt-2 text-sm text-muted mb-6">No commitment — availability, rate-hold conditions, providers and fulfilment are confirmed after review.</p>
            <EnquiryForm
              topic={`travel-pack-${p.slug}`}
              submit={`Request ${p.name} pack quote`}
              note="Your enquiry is reviewed before any provider, product or application step is confirmed."
              fields={[
                { name: "name", label: "Full name", required: true },
                { name: "email", label: "Email", type: "email", required: true, span: 1 },
                { name: "phone", label: "Phone (10-15 digits)", type: "tel", required: true, span: 1 },
                { name: "date", label: "Travel date", type: "date", span: 1 },
                { name: "travellers", label: "Travellers", type: "number", defaultValue: "1", span: 1 },
                { name: "notes", label: "Notes", type: "textarea", placeholder: "Add any context (cities, mix, etc.)" },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
