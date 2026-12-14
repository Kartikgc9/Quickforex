import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero, Flag } from "@/components/ui";
import { Faq } from "@/components/faq";
import { CtaBand } from "@/components/blocks";
import { RateFigure } from "@/components/quote-tools";
import { countries, sharedFaqs } from "@/lib/data";

export const dynamicParams = false;
export function generateStaticParams() {
  return countries.map((c) => ({ country: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ country: string }> }): Promise<Metadata> {
  const { country } = await params;
  const c = countries.find((x) => x.slug === country);
  if (!c) return {};
  return {
    title: `Send Money to ${c.name} from India — ${c.ccy} Quote | Quick Forex Limited`,
    description: `Request a ${c.ccy} customer quote for ${c.name}. Eligibility, documents, taxes, bank support and settlement timing are confirmed before execution.`,
  };
}

export default async function CountryPage({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  const c = countries.find((x) => x.slug === country);
  if (!c) notFound();
  const codes = c.codes.map((x) => x.code).join(", ");
  const faqs = [
    { q: `How do I send money to ${c.name} from India?`, a: `Request a quote, choose the applicable purpose (commonly ${codes}), and submit the required documents. Settlement timing is confirmed after checks, cleared funds and destination-bank cut-offs.` },
    { q: `What is the current ${c.ccy} exchange rate?`, a: `We publish live ${c.ccy}/INR rates on our Home page, refreshed throughout the trading day. You can lock a rate for 10 minutes while completing your order.` },
    { q: `What documents are needed to remit to ${c.name}?`, a: "PAN Card + Passport are mandatory. For education, add admission letter + fee invoice. For family support, add a relationship proof. Quick Forex guides you in-flow." },
    ...sharedFaqs,
  ];
  const facts = [
    ["Currency", <span key="c" className="flex items-center gap-2"><Flag code={c.flag} className="size-5" />{c.ccy}</span>],
    ["Common purposes", c.purposes],
    ["Typical amounts", "Confirmed from your amount and purpose"],
    ["Settlement time", "Confirmed after checks and bank cut-offs"],
  ] as const;

  return (
    <>
      <PageHero
        crumbs={[{ name: "Home", href: "/" }, { name: "Send Money", href: "/send-money" }, { name: c.name }]}
        title={<><span className="block mb-5"><Flag code={c.flag} className="size-11 md:size-14" /></span>Send Money to {c.name}</>}
        lede={`Request a wire-transfer quote to ${c.name}. Customer pricing, KYC method, eligibility and settlement timing are confirmed before execution.`}
      />
      <section className="section">
        <div className="wrap">
          <p className="lede mb-10">Request a {c.ccy} quote for {c.name}. Bank support, documents, taxes and settlement timing are confirmed for the specific transfer.</p>
          <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr] items-stretch">
            <div className="panel p-7 md:p-8">
              <dl className="grid sm:grid-cols-2 gap-x-8">
                {facts.map(([k, v]) => (
                  <div key={k} className="border-b border-rule-2 py-4">
                    <dt className="text-sm text-muted">{k}</dt>
                    <dd className="mt-1 font-semibold text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-sm text-muted">Popular institutions</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {c.unis.map((u) => <li key={u} className="rounded-[10px] bg-paper px-3 py-1.5 text-sm font-medium text-ink ring-1 ring-rule-2">{u}</li>)}
              </ul>
            </div>
            <div className="rounded-[20px] ink-card text-white/75 p-7 md:p-8 flex flex-col">
              <p className="text-sm">Live rate today</p>
              <p className="mt-2 font-display text-5xl font-semibold text-white"><RateFigure ccy={c.ccy} /><span className="text-lg font-sans font-normal text-white/60 ml-2">/ {c.ccy}</span></p>
              <p className="mt-3 text-sm text-white/55">Customer rate · fees and taxes confirmed before payment</p>
              <div className="mt-auto pt-8"><Link href="/start" className="btn btn-light w-full">Start Transfer to {c.name}</Link></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-sm bg-white border-y border-rule-2">
        <div className="wrap">
          <h2 className="t-2">Applicable RBI Purpose Codes</h2>
          <p className="lede mt-3">The applicable purpose code is confirmed from your intent and supporting documents.</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {c.codes.map((p) => (
              <li key={p.code} className="flex items-baseline gap-4 rounded-2xl bg-paper p-5 ring-1 ring-rule-2">
                <span className="font-display text-xl font-semibold text-cobalt tnum">{p.code}</span>
                <span className="text-ink">{p.label}</span>
              </li>
            ))}
          </ul>
          <Link href="/purpose-codes" className="link inline-block mt-6 text-sm">Browse all RBI purpose codes</Link>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="t-2">Frequently Asked Questions</h2>
            <p className="mt-3 text-muted">Everything about sending money to {c.name}</p>
          </div>
          <Faq items={faqs} />
        </div>
      </section>

      <CtaBand title={`Ready to send money to ${c.name}?`} text="Review the customer quote and eligibility. Any rate hold begins only after server confirmation." primary={{ label: "Start Transfer", href: "/quote?service=send_money" }} />
    </>
  );
}
