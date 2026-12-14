import Link from "next/link";
import type { Metadata } from "next";
import { TrendingUp, Timer, LockKeyhole, FileText, GraduationCap, HeartHandshake, Stethoscope, Plane, Briefcase, Home } from "lucide-react";
import { PageHero, SectionHead, Checks, Flag } from "@/components/ui";
import { CtaBand, DocList, FeatureRow } from "@/components/blocks";
import { countries } from "@/lib/data";

export const metadata: Metadata = {
  title: "Send Money Abroad from India — LRS Remittance Quotes | Quick Forex Limited",
  description: "Request an outward-remittance quote for tuition, family support, GIC, medical or eligible business purposes. Settlement timing is confirmed after documents, funds and destination checks.",
};

const purposes = [
  { icon: GraduationCap, t: "Education", d: "Tuition fees, university applications, and student living expenses abroad." },
  { icon: HeartHandshake, t: "Family Support", d: "Send money to family members living or traveling internationally." },
  { icon: Stethoscope, t: "Medical Expenses", d: "Cover medical treatment and healthcare costs overseas." },
  { icon: Plane, t: "Travel & Tourism", d: "Fund your international vacation and travel expenses." },
  { icon: Briefcase, t: "Business Payments", d: "Pay overseas vendors, suppliers, and service providers." },
  { icon: Home, t: "Property & Investments", d: "Remittances for overseas property and permitted investments." },
];
const how = ["Get a live quote online — currency, amount, purpose", "Lock the rate for 10 minutes once you’re ready", "Submit KYC documents and purpose proof", "Settlement timing confirmed after checks and bank cut-offs"];

export default function SendMoney() {
  return (
    <>
      <PageHero crumbs={[{ name: "Home", href: "/" }, { name: "Services", href: "/services" }, { name: "Send Money Abroad" }]} title="Fast & Secure International Money Transfers" lede="Send funds abroad for education, family support, medical expenses, travel and other permitted purposes, subject to document and compliance checks." />

      <section className="section-sm">
        <div className="wrap">
          <FeatureRow items={[
            { icon: <TrendingUp className="size-5" />, t: "Competitive Rates", d: "Live rates with our dealer margin shown transparently on every quote." },
            { icon: <Timer className="size-5" />, t: "Transaction-specific timing", d: "Timing is confirmed after checks, cleared funds and destination-bank cut-offs." },
            { icon: <LockKeyhole className="size-5" />, t: "Controlled Transfers", d: "HTTPS transport, authenticated access and transaction status tracking. Settlement remains subject to KYC, funds and banking-partner checks." },
            { icon: <FileText className="size-5" />, t: "Transparent Documentation", d: "Clear paperwork with every charge shown upfront." },
          ]} />
        </div>
      </section>

      <section className="section bg-white border-y border-rule-2">
        <div className="wrap">
          <SectionHead kicker="Use Cases" title="Approved Transfer Purposes" lede="Eligible resident individuals may remit within the applicable annual LRS limit for permitted purposes, subject to current rules and prior usage." />
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-rule-2">
            {purposes.map(({ icon: Icon, t, d }) => (
              <li key={t} className="border-b border-r border-rule-2 p-7">
                <Icon className="size-6 text-cobalt" aria-hidden />
                <h3 className="t-3 mt-4">{t}</h3>
                <p className="mt-2 leading-relaxed text-[0.95rem]">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-8 lg:grid-cols-[1.3fr_1fr] items-start">
          <div className="panel p-7 md:p-9">
            <h3 className="t-2">How to Send Money</h3>
            <ol className="mt-8 space-y-0">
              {how.map((s, i) => (
                <li key={s} className="relative flex gap-5 pb-8 last:pb-0">
                  {i < how.length - 1 && <span className="absolute left-5 top-10 bottom-0 w-px bg-rule" aria-hidden />}
                  <span className="relative grid place-items-center size-10 shrink-0 rounded-[12px] bg-cobalt text-white font-display font-semibold tnum">{String(i + 1).padStart(2, "0")}</span>
                  <p className="pt-2 text-ink font-medium leading-relaxed">{s}</p>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/start" className="btn btn-primary">Send Money Now</Link>
              <Link href="/contact" className="btn btn-ghost">Talk to a Remittance Expert</Link>
            </div>
          </div>
          <DocList items={["Valid Passport", "PAN Card", "Aadhaar Card", "Proof of purpose (invoice / admission letter)", "Source of funds declaration", "Bank statement (last 3 months)"]} />
        </div>
      </section>

      <section className="section bg-paper-2/70 border-y border-rule-2">
        <div className="wrap grid gap-12 lg:grid-cols-[1.4fr_1fr] items-start">
          <div>
            <SectionHead kicker="Family Maintenance" title="Supporting family abroad, made simple" className="!mb-6" />
            <p className="leading-relaxed max-w-[64ch]">Sending regular support to parents, children, or a spouse overseas is one of the most common LRS remittances — and one of the easiest to get wrong on paperwork. We guide you to the correct RBI purpose code (S1301 — family maintenance), show GST and any applicable TCS upfront, and keep every transfer fully documented.</p>
            <Checks className="mt-7" items={["Enter beneficiary → complete documentation → lock rate → send", "Correct purpose code and TCS treatment guided automatically", "Repeat transfers made easy — beneficiary details saved securely"]} />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/quote?service=send_money&purpose=S1301" className="btn btn-primary">Send Family Maintenance</Link>
              <Link href="/contact" className="btn btn-ghost">Ask us anything</Link>
            </div>
          </div>
          <div className="panel p-7">
            <h3 className="t-3">Good to know</h3>
            <dl className="mt-5 divide-y divide-rule-2">
              {[
                ["Which purpose code applies?", "S1301 — remittance towards family maintenance and savings, under RBI LRS."],
                ["Is TCS charged?", "TCS on LRS remittances depends on your total remittances in the financial year — your quote shows the exact amount before you pay, and TCS is adjustable against your income-tax liability."],
                ["How fast does it reach?", "Timing depends on completed checks, destination banks and cut-offs; it is confirmed for the transaction."],
              ].map(([q, a]) => (
                <div key={q} className="py-4"><dt className="font-semibold text-ink">{q}</dt><dd className="mt-1.5 text-[0.95rem] leading-relaxed">{a}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="wrap">
          <h2 className="t-3 text-[1.4rem]">Send money by destination</h2>
          <ul className="mt-6 grid gap-2 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
            {countries.map((c) => (
              <li key={c.slug}><Link href={`/send-money-to/${c.slug}`} className="flex items-center gap-2.5 rounded-xl bg-white px-3 py-2.5 ring-1 ring-rule-2 hover:ring-ink text-sm font-semibold text-ink"><Flag code={c.flag} className="size-5" />{c.name}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Get a remittance quote" text="Customer rate, GST and applicable TCS are shown before you confirm." primary={{ label: "Send Money Now", href: "/start" }} secondary={{ label: "TCS & GST calculator", href: "/tcs-calculator" }} />
    </>
  );
}
