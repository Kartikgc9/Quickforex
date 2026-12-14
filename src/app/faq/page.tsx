import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { Faq } from "@/components/faq";
import { mainFaqs } from "@/lib/data";
import { wa } from "@/lib/site";

export const metadata: Metadata = {
  title: "Quick Forex FAQ — Buying Forex, Sending Money Abroad, Forex Cards",
  description: "Answers to common questions about buying foreign currency, international wire transfers under LRS, multicurrency forex cards, documentation, RBI compliance, and Quick Forex services.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Home", href: "/" }, { name: "FAQ" }]} title="Frequently Asked Questions" lede="Find answers to the most common questions about our forex and remittance services." />
      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-[2fr_1fr] items-start">
          <Faq items={mainFaqs} />
          <aside className="rounded-[20px] ink-card text-white/75 p-7 lg:sticky lg:top-28">
            <h2 className="t-3 text-white">Still Have Questions?</h2>
            <p className="mt-3 leading-relaxed">Our team is here to help. Reach out via WhatsApp, phone, or our contact form for personalized assistance.</p>
            <div className="mt-6 grid gap-2">
              <a href={wa("Hello! I have a question about Quick Forex.")} target="_blank" rel="noopener noreferrer" className="btn btn-wa">WhatsApp Us</a>
              <Link href="/contact" className="btn btn-outline-light">Contact Form</Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
