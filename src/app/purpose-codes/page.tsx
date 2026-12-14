import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { Faq } from "@/components/faq";
import { PurposeSearch } from "@/components/purpose-search";
import { CtaBand } from "@/components/blocks";

export const metadata: Metadata = {
  title: "RBI Purpose Codes for Outward Remittance — Complete Guide | Quick Forex",
  description: "Searchable guide to RBI purpose codes for sending money abroad: education (S0305), family maintenance (S1301), medical, gifts and more — with documents and TCS impact.",
};

const faqs = [
  { q: "What is an RBI purpose code?", a: "Every cross-border payment from India carries a purpose code that tells the RBI why money is moving — e.g. S0305 for education tuition. Your Authorised Dealer selects and reports it; picking the right code determines documentation and TCS treatment." },
  { q: "What happens if the wrong purpose code is used?", a: "The remittance may be delayed, returned by the beneficiary bank, or misreported for TCS. Quick Forex suggests the right code from your stated purpose and beneficiary, and our compliance team verifies it before funds move." },
  { q: "Do purpose codes change my TCS?", a: "Yes — education funded by a loan attracts concessional TCS, while general purposes attract standard slabs above the annual threshold, as per current rules. The code drives the calculation." },
];

export default function PurposeCodes() {
  return (
    <>
      <PageHero crumbs={[{ name: "Home", href: "/" }, { name: "Purpose codes" }]} kicker="Guide" title="RBI purpose codes, decoded" />
      <section className="section"><div className="wrap"><PurposeSearch /></div></section>
      <section className="section-sm bg-white border-t border-rule-2">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr]">
          <h2 className="t-2">FAQs</h2>
          <Faq items={faqs} />
        </div>
      </section>
      <CtaBand title="Not sure which code applies?" text="Start a remittance and the right code is suggested from your purpose and beneficiary, then verified by compliance." primary={{ label: "Start a remittance", href: "/quote" }} />
    </>
  );
}
