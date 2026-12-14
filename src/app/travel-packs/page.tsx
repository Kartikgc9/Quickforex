import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHero, Flag } from "@/components/ui";
import { packs } from "@/lib/data";

export const metadata: Metadata = {
  title: "Travel Pack Enquiries | Quick Forex",
  description: "Request destination-specific currency, card and travel-insurance information from Quick Forex.",
};

export default function TravelPacks() {
  return (
    <>
      <PageHero crumbs={[{ name: "Home", href: "/" }, { name: "Travel Packs" }]} kicker="Travel Packs" title="Pick a destination. Review the options before you apply." lede="Currency, card and insurance enquiry — availability, terms and fulfilment confirmed separately." />
      <section className="section">
        <div className="wrap grid gap-5 sm:grid-cols-2">
          {packs.map((p) => (
            <Link key={p.slug} href={`/travel-packs/${p.slug}`} className="group panel p-7 md:p-8 flex flex-col hover:ring-1 hover:ring-ink transition">
              <div className="flex items-start justify-between">
                <Flag code={p.flag} className="size-12" />
                <span className="grid place-items-center size-10 rounded-full ring-1 ring-rule group-hover:bg-ink group-hover:text-white group-hover:ring-ink transition" aria-hidden><ArrowUpRight className="size-4" /></span>
              </div>
              <p className="mt-8 text-sm text-muted">Travel Pack</p>
              <h2 className="t-2 mt-1">{p.name}</h2>
              <p className="mt-3 leading-relaxed">Plan a{p.short === "USA" ? " USA" : p.short === "UAE" ? " UAE" : ` ${p.short}`} currency, card and insurance enquiry in one place.</p>
              <div className="mt-6 flex items-center justify-between">
                <ul className="flex gap-1.5">{p.ccys.map((c) => <li key={c} className="rounded-[10px] bg-paper px-2.5 py-1 text-xs font-semibold text-ink ring-1 ring-rule-2">{c}</li>)}</ul>
                <span className="link text-sm">Explore</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
