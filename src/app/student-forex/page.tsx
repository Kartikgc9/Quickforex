import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { School, Home, CreditCard, Users } from "lucide-react";
import { PageHero, SectionHead, Checks, Flag } from "@/components/ui";
import { CtaBand, FeatureRow } from "@/components/blocks";
import { RateFigure } from "@/components/quote-tools";
import type { Ccy } from "@/lib/rates";

export const metadata: Metadata = {
  title: "Student Forex India — Tuition Wires, GIC, Blocked Account Transfers | Quick Forex Limited",
  description: "Specialised forex support for Indian students abroad — university tuition, Canada GIC, Germany blocked accounts and living expenses. Documents and settlement timing are confirmed for each transfer.",
};

const dest: { n: string; f: string; c: Ccy; s: string }[] = [
  { n: "USA", f: "us", c: "USD", s: "usa" }, { n: "UK", f: "gb", c: "GBP", s: "uk" }, { n: "Australia", f: "au", c: "AUD", s: "australia" },
  { n: "Canada", f: "ca", c: "CAD", s: "canada" }, { n: "Germany", f: "de", c: "EUR", s: "germany" }, { n: "Singapore", f: "sg", c: "SGD", s: "singapore" },
];

export default function StudentForex() {
  return (
    <>
      <PageHero crumbs={[{ name: "Home", href: "/" }, { name: "Services", href: "/services" }, { name: "Student Forex" }]} title="Forex Solutions for Students Studying Abroad" lede="Managing finances abroad becomes easier with specialized forex services designed for students and parents." />
      <section className="section">
        <div className="wrap">
          <SectionHead kicker="For Students & Parents" title="Complete Student Forex Support" lede="From paying university tuition to managing daily expenses, we make international student finance simple." />
          <FeatureRow items={[
            { icon: <School className="size-5" />, t: "Tuition Fee Payments", d: "Direct payments to universities and colleges worldwide with documentation support." },
            { icon: <Home className="size-5" />, t: "Living Expense Transfers", d: "Regular transfers for accommodation, food, transport, and daily living abroad." },
            { icon: <CreditCard className="size-5" />, t: "Student Travel Forex Card", d: "A prepaid card loaded with the destination currency for hassle-free spending." },
            { icon: <Users className="size-5" />, t: "Parent-to-Student Transfers", d: "Easy process for parents in India to send money to students overseas." },
          ]} />
        </div>
      </section>
      <section className="section-sm bg-white border-y border-rule-2">
        <div className="wrap">
          <h2 className="t-2">Popular Study Destinations</h2>
          <ul className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {dest.map((d) => (
              <li key={d.n}>
                <Link href={`/send-money-to/${d.s}`} className="block rounded-2xl bg-paper p-5 ring-1 ring-rule-2 hover:ring-ink transition">
                  <Flag code={d.f} className="size-9" />
                  <p className="mt-4 font-display font-semibold text-lg text-ink">{d.n}</p>
                  <p className="text-sm text-muted tnum">{d.c} · <RateFigure ccy={d.c} /></p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <h2 className="t-2">Why Students Choose Quick Forex</h2>
            <Checks className="mt-8" items={["Competitive exchange rates — save more on every transfer", "Settlement estimate confirmed after checks and destination-bank cut-offs", "Complete documentation support for LRS compliance", "Parent can manage transfers from India with ease", "Dedicated student support team", "Transparent fees — no surprises"]} />
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/start?persona=student" className="btn btn-primary">Get a student quote</Link>
              <Link href="/contact" className="btn btn-ghost">Contact student support</Link>
            </div>
          </div>
          <div className="relative aspect-[4/3.4] rounded-[24px] overflow-hidden ring-1 ring-rule-2">
            <Image src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1000&q=80" alt="Students studying abroad" fill sizes="(min-width:1024px) 600px, 100vw" className="object-cover" />
          </div>
        </div>
      </section>
      <CtaBand title="Pay tuition, GIC or living costs with one guided flow" text="Education purpose applied on the quote · documents confirmed for each transfer." primary={{ label: "Get a student quote", href: "/start?persona=student" }} secondary={{ label: "Read the LRS guide", href: "/lrs-guide" }} />
    </>
  );
}
