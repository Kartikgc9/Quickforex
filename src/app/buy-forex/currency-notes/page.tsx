import Link from "next/link";
import type { Metadata } from "next";
import { Info } from "lucide-react";
import { PageHero, SectionHead } from "@/components/ui";
import { CtaBand, DocList } from "@/components/blocks";
import { DeliveryToggle, NotesGrid } from "@/components/notes-tools";
import { Faq } from "@/components/faq";
import { wa, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Buy Foreign Currency Notes Online — Live Rates, Doorstep Delivery & Branch Pickup | Quick Forex Limited",
  description: "Request foreign-currency notes with a customer rate and itemised taxes. Currency, handover method, timing, eligibility and operational readiness are confirmed before booking.",
};

const faqs = [
  { q: "How much foreign currency cash can I carry abroad?", a: "Foreign-currency note limits depend on the travel purpose and applicable rules. The team confirms whether the remaining requirement can be handled through an available card or transfer option." },
  { q: "Which documents do I need to buy currency notes?", a: "A valid passport, visa (where applicable), confirmed air ticket, and your PAN card. For orders above ₹50,000 payment must be from your own bank account." },
  { q: "How fast is doorstep delivery?", a: "Fulfilment method, denomination availability, delivery timing and any charge are confirmed for the specific booking before payment." },
  { q: "Can I choose my note denominations?", a: "Yes — tell us your preferred mix (e.g. small bills for tips and taxis) when the dealer confirms your order. Availability varies by currency and city." },
  { q: "Is the online rate the final rate?", a: "Yes. The rate you lock online is the rate you pay — GST is computed per Rule 32(2)(b) and shown in the quote breakdown before you commit. No hidden margins." },
  { q: "Can I sell back unused notes after my trip?", a: "Absolutely. Quick Forex buys back unused foreign currency at live buy-back rates — visit any branch or book a pickup from the Sell Currency page." },
];
const lockHref = "/quote?service=buy_forex&currency=USD&amount=1000&purpose=S0302";

export default function CurrencyNotes() {
  return (
    <>
      <PageHero crumbs={[{ name: "Home", href: "/" }, { name: "Buy Forex", href: "/buy-forex" }, { name: "Currency Notes" }]} title="Buy Foreign Currency Notes" lede="Request available foreign-currency notes. Note condition, source, handover method and timing are confirmed for the specific booking." />

      <section className="section-sm">
        <div className="wrap">
          <SectionHead kicker="How do you want your cash?" title="Doorstep delivery or branch pickup" className="!mb-8" />
          <DeliveryToggle />
        </div>
      </section>

      <section className="section bg-white border-y border-rule-2">
        <div className="wrap">
          <SectionHead kicker="Live Notes Rates" title="Pick your currency" lede="Rates may refresh before confirmation. A server-confirmed hold displays its own expiry while you complete the order." />
          <NotesGrid />
          <p className="mt-6 flex items-start gap-3 rounded-2xl bg-marigold-wash p-4 text-sm text-[#123a8f]">
            <Info className="size-5 shrink-0" aria-hidden />
            <span><strong>RBI limit on currency notes:</strong> USD 3,000 equivalent per trip. For the remainder, ask about <Link href="/forex-card" className="underline">available forex-card options</Link> or a <Link href="/send-money" className="underline">wire transfer</Link>.</span>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.5fr] items-start">
          <div>
            <p className="kicker mb-4">Keep these handy</p>
            <DocList title="Documents required" items={["Valid Passport", "Visa (for applicable countries)", "Air Ticket / Travel Booking", "PAN Card", "Aadhaar / Govt. Photo ID"]} />
          </div>
          <div>
            <p className="kicker mb-4">Good to know</p>
            <h2 className="t-2 mb-8">Currency notes — FAQ</h2>
            <Faq items={faqs} />
          </div>
        </div>
      </section>

      <CtaBand title="Lock today's rate before it moves" text="Review the current customer quote · any hold starts only after server confirmation · GST shown separately." primary={{ label: "Get Live Rate & Lock", href: lockHref }} secondary={{ label: "WhatsApp the desk", href: wa("Hi! I'd like to buy foreign currency notes.", site.whatsappDesk) }} />
    </>
  );
}
