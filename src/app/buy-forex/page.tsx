import Link from "next/link";
import type { Metadata } from "next";
import { Coins, Receipt, FileText, ShieldCheck, ArrowRight } from "lucide-react";
import { PageHero, Flag } from "@/components/ui";
import { CtaBand, DocList, FeatureRow } from "@/components/blocks";
import { RateFigure } from "@/components/quote-tools";
import { CURRENCIES, type Ccy } from "@/lib/rates";
import { wa, site } from "@/lib/site";
import { cities } from "@/lib/data";

export const metadata: Metadata = {
  title: "Buy Foreign Currency in India — USD, EUR, GBP Quotes | Quick Forex Limited",
  description: "Request foreign currency through Quick Forex. Currency availability, delivery timing, customer rate, fees and applicable taxes are confirmed in the quote before payment.",
};

const list: Ccy[] = ["USD", "EUR", "GBP", "AUD", "CAD", "SGD", "AED", "CHF"];
const lockHref = "/quote?service=buy_forex&currency=USD&amount=1000&purpose=S0302";

export default function BuyForex() {
  return (
    <>
      <PageHero crumbs={[{ name: "Home", href: "/" }, { name: "Services", href: "/services" }, { name: "Buy Foreign Currency" }]} title="Buy Foreign Currency at Competitive Rates" lede="Planning an international trip? Buy foreign currency quickly and securely with transparent exchange rates." />

      <section className="section">
        <div className="wrap">
          <div className="max-w-2xl mb-12">
            <p className="kicker mb-4">Travel Forex</p>
            <h2 className="t-2">Live Rates for Your Travel Money</h2>
            <p className="lede mt-3">Whether you are travelling to the US, UK, Europe or elsewhere, review the available customer rate, required documents and fulfilment timing before booking.</p>
          </div>
          <FeatureRow items={[
            { icon: <Coins className="size-5" />, t: "Multiple Currencies", d: "Currency availability is confirmed for your destination before booking." },
            { icon: <Receipt className="size-5" />, t: "Clear Customer Rates", d: "Review the customer rate, dealer spread, fees and taxes before rate lock." },
            { icon: <FileText className="size-5" />, t: "Purpose-Based Documents", d: "The required passport, travel and identity documents are confirmed for your order." },
            { icon: <ShieldCheck className="size-5" />, t: "Compliance Review", d: "Orders remain subject to purpose, KYC, FEMA and availability checks." },
          ]} />
          <div className="mt-12 flex flex-wrap gap-3">
            <Link href={lockHref} className="btn btn-primary">Get Live Rate &amp; Lock</Link>
            <Link href="/contact" className="btn btn-ghost">Talk to a Dealer</Link>
          </div>
        </div>
      </section>

      <section className="section-sm bg-white border-y border-rule-2">
        <div className="wrap grid gap-8 lg:grid-cols-[1.6fr_1fr] items-start">
          <div className="panel overflow-hidden">
            <div className="flex items-center justify-between px-6 py-5 border-b border-rule-2">
              <h3 className="t-3">Available Currencies</h3>
              <Link href="/buy-forex/currency-notes" className="link text-sm inline-flex items-center gap-1">Currency notes <ArrowRight className="size-4" aria-hidden /></Link>
            </div>
            <table className="w-full text-left">
              <caption className="sr-only">Indicative customer rates</caption>
              <thead className="text-xs text-muted bg-paper">
                <tr><th scope="col" className="font-semibold px-6 py-2.5">Currency</th><th scope="col" className="font-semibold px-6 py-2.5 text-right">Customer rate (₹)</th></tr>
              </thead>
              <tbody className="divide-y divide-rule-2">
                {list.map((c) => (
                  <tr key={c}>
                    <td className="px-6 py-3.5"><span className="flex items-center gap-3"><Flag code={CURRENCIES[c].flag} className="size-7" /><span><span className="block font-semibold text-ink">{c}</span><span className="block text-sm text-muted">{CURRENCIES[c].name}</span></span></span></td>
                    <td className="px-6 py-3.5 text-right font-semibold text-ink"><RateFigure ccy={c} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="grid gap-6">
            <DocList items={["Valid Passport", "Visa (for applicable countries)", "Air Ticket / Travel Booking", "PAN Card", "Aadhaar / Govt. Photo ID"]} />
            <div className="panel p-6">
              <h3 className="t-3">Buy forex in your city</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {cities.map((c) => <li key={c.slug}><Link href={`/buy-forex/${c.slug}`} className="inline-block rounded-[10px] bg-paper px-3 py-1.5 text-sm font-medium text-ink ring-1 ring-rule-2 hover:ring-ink">{c.name}</Link></li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Ready to lock today's rate?" text="Review the current customer quote · any hold starts only after server confirmation." primary={{ label: "Get Live Rate", href: lockHref }} secondary={{ label: "WhatsApp the desk", href: wa("Hi! I'd like to buy foreign currency.", site.whatsappDesk) }} />
    </>
  );
}
