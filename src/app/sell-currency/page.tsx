import type { Metadata } from "next";
import { Info } from "lucide-react";
import { PageHero } from "@/components/ui";
import { SellBack } from "@/components/quote-tools";

export const metadata: Metadata = {
  title: "Sell Currency | Quick Forex Limited",
  description: "Quick Forex · Sell Currency. Customer rates, fees, GST, conditional TCS and eligibility are confirmed in the quote.",
};

export default function SellCurrency() {
  return (
    <>
      <PageHero crumbs={[{ name: "Home", href: "/" }, { name: "Services", href: "/services" }, { name: "Sell Currency" }]} kicker="Sell Foreign Currency" title="Sell your leftover currency" lede="Get an indicative buy-back estimate from our current service rate, then arrange note and ID verification with a branch." />
      <section className="section">
        <div className="wrap">
          <p className="mb-8 flex gap-3 max-w-4xl rounded-2xl bg-cobalt-wash p-4 text-sm text-ink"><Info className="size-5 shrink-0 text-cobalt" aria-hidden />Branch-assisted service. Under FEMA, currency notes are verified in person — submit this form and we will confirm whether a location and service are available, together with the applicable customer rate. Eligible completed transactions may receive an encashment certificate.</p>
          <SellBack />
        </div>
      </section>
    </>
  );
}
