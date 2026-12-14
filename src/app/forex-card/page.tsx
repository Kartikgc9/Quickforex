import Link from "next/link";
import type { Metadata } from "next";
import { Globe2, ShieldCheck, RefreshCw, Nfc, Plane, GraduationCap, Briefcase, ShoppingBag, Hotel, UtensilsCrossed, Info } from "lucide-react";
import { PageHero, SectionHead } from "@/components/ui";
import { CtaBand, FeatureRow } from "@/components/blocks";
import { ForexCardArt } from "@/components/forex-card-art";
import { cardTypes } from "@/lib/data";

export const metadata: Metadata = {
  title: "Forex-card options — Review issuer features and charges | Quick Forex Limited",
  description: "Explore forex-card options. Availability, supported currencies, features and charges depend on the selected issuer and card.",
};

const ideal = [
  [Plane, "International Travelers"], [GraduationCap, "Students Abroad"], [Briefcase, "Business Travelers"],
  [ShoppingBag, "Online Shopping"], [Hotel, "Hotel Bookings"], [UtensilsCrossed, "Dining & Tourism"],
] as const;

export default function ForexCard() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Home", href: "/" }, { name: "Services", href: "/services" }, { name: "Forex Card" }]}
        title="Travel Smart with a Forex Card"
        lede="Explore forex-card options. Availability, supported currencies, features and charges depend on the selected issuer and card."
        aside={
          <div>
            <ForexCardArt last4="4241" label="Prepaid Forex Card" />
            <dl className="mt-6 grid grid-cols-3 text-center text-sm">
              {[["Currencies", "Issuer-specific"], ["Availability", "Confirm first"], ["Support", "Review terms"]].map(([k, v]) => (
                <div key={k} className="border-l first:border-l-0 border-rule-2 px-2"><dt className="text-muted">{k}</dt><dd className="font-semibold text-ink mt-0.5">{v}</dd></div>
              ))}
            </dl>
          </div>
        }
      />
      <section className="section">
        <div className="wrap">
          <SectionHead kicker="Why Forex Card" title="The Smarter Way to Spend Abroad" />
          <FeatureRow items={[
            { icon: <Globe2 className="size-5" />, t: "Acceptance and coverage", d: "Review merchant, ATM and online acceptance for the selected issuer and card." },
            { icon: <ShieldCheck className="size-5" />, t: "Security features", d: "Confirm the selected card’s security features and issuer support arrangements." },
            { icon: <RefreshCw className="size-5" />, t: "Reload options", d: "Check reload options, limits, processing times and charges before applying." },
            { icon: <Nfc className="size-5" />, t: "Contactless availability", d: "Contactless availability depends on the selected card and supported terminals." },
          ]} />
          <div className="mt-12 flex flex-wrap gap-3">
            <Link href="/contact?topic=forex-card-options" className="btn btn-primary">Request approved options</Link>
            <Link href="/contact" className="btn btn-ghost">Talk to a Card Expert</Link>
          </div>
          <p className="mt-8 flex gap-3 max-w-3xl rounded-2xl bg-marigold-wash p-4 text-sm text-[#123a8f]"><Info className="size-5 shrink-0" aria-hidden />The approved issuer schedule is not yet published on this site. We will confirm the issuer, supported currencies, issuance/reload/ATM charges, load limits and applicable terms before any registration or application.</p>
        </div>
      </section>
      <section className="section-sm bg-white border-y border-rule-2">
        <div className="wrap grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="t-2">Ideal For</h2>
            <ul className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-px bg-rule-2 rounded-2xl overflow-hidden ring-1 ring-rule-2">
              {ideal.map(([Icon, t]) => (
                <li key={t} className="bg-white p-5"><Icon className="size-5 text-cobalt" aria-hidden /><p className="mt-3 font-semibold text-ink text-[0.95rem]">{t}</p></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="t-2">Cards by purpose</h2>
            <ul className="mt-8 border-t border-rule">
              {cardTypes.map((c) => (
                <li key={c.slug} className="border-b border-rule"><Link href={`/forex-card-for/${c.slug}`} className="flex items-center justify-between gap-4 py-4 font-semibold text-ink hover:text-cobalt">{c.title}<span className="text-sm font-normal text-muted tnum">{c.code}</span></Link></li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <CtaBand title="Compare forex-card options before you apply" text="Issuer, supported currencies, controls and charges are confirmed before application." primary={{ label: "Request approved options", href: "/contact?topic=forex-card-options" }} secondary={{ label: "Get Started", href: "/start?persona=traveller" }} />
    </>
  );
}
