import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { Faq } from "@/components/faq";
import { TcsCalculator } from "@/components/quote-tools";

export const metadata: Metadata = {
  title: "TCS & GST Calculator for Foreign Remittance (Live) | Quick Forex",
  description: "Calculate exact TCS and GST on your outward remittance or forex purchase using Quick Forex's live pricing engine. Same figures as checkout — no surprises.",
};

const faqs = [
  { q: "Is TCS an extra cost on foreign remittance?", a: "No. TCS (Tax Collected at Source) is collected upfront but credited to your PAN — it appears in Form 26AS and adjusts against your income-tax liability, or is refunded when you file your return." },
  { q: "How is GST calculated on forex?", a: "GST applies only on the currency-conversion service value (a slab-based fraction of the transaction amount), not on the full amount you send. The calculator above shows the exact figure from our live pricing engine." },
  { q: "When does TCS not apply?", a: "The live calculator uses the current approved aggregate annual threshold and purpose-specific treatment. Education funded through an eligible loan, self-funded education, medical and tour purposes can follow different configured rules." },
];

export default function TcsPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Home", href: "/" }, { name: "TCS & GST calculator" }]} kicker="Tool" title="TCS & GST calculator" />
      <section className="section">
        <div className="wrap max-w-5xl">
          <TcsCalculator />
        </div>
      </section>
      <section className="section-sm bg-white border-t border-rule-2 pb-24">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr]">
          <h2 className="t-2">FAQs</h2>
          <Faq items={faqs} />
        </div>
      </section>
    </>
  );
}
