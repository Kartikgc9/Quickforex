import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, Lock } from "lucide-react";
import { Checks } from "@/components/ui";
import { GuillocheRosette } from "@/components/guilloche";
import { CtaBand } from "@/components/blocks";

export const metadata: Metadata = {
  title: "Trust Center — Quick Forex Customer Controls",
  description: "How Quick Forex presents quotes, confirms eligibility, handles documents and supports transaction tracking.",
};

const pillars = [
  { tag: "Service scope", t: "Scope confirmed before booking", d: "The team confirms whether the requested product, location and transaction are available before accepting a booking. You can also ask for the current authorisation information relevant to your service.", p: ["Published branch directory; service availability confirmed before visit", "Product availability is checked against the approved scope", "Current authorisation information is available on request"] },
  { tag: "FEMA", t: "Purpose and LRS details", d: "Outward-remittance requests capture an applicable purpose code and LRS usage inputs. TCS and other requirements depend on validated customer information and transaction approval.", p: ["Versioned purpose-code catalogue with server-side eligibility gates", "LRS inputs are rechecked before a booking is created", "Required forms and declarations are confirmed for the transaction"] },
  { tag: "KYC", t: "Identity and document checks", d: "Identity and document checks are selected for the transaction purpose. Available verification methods are shown in the customer journey when they are ready to use.", p: ["Available PAN and identity checks are shown in the journey", "Unavailable verification methods are not presented as active", "Beneficiary checks are confirmed before transaction approval"] },
  { tag: "Transaction review", t: "Checks before approval", d: "A transaction can require additional review based on its customer, beneficiary, purpose, amount and destination. A potential issue is held for review rather than processed automatically.", p: ["Customer and beneficiary details are reviewed where required", "Potential issues require a human decision", "Duplicate-processing controls apply to transaction actions"] },
  { tag: "Data Security", t: "Data and account controls", d: "The website uses HTTPS transport and protected session controls. Sensitive values are excluded from public responses and customer-visible logs.", p: ["Sensitive values are excluded from client logs and public responses", "Secure, httpOnly session cookies", "Access to private records depends on account and role permissions"] },
];

export default function Trust() {
  return (
    <>
      <section className="on-ink relative overflow-hidden bg-ink text-white/75">
        <GuillocheRosette className="pointer-events-none absolute -right-24 -top-24 w-[560px] text-[#4d9bd6]/[0.2]" />
        <div className="wrap relative pt-16 pb-12 md:pt-24">
          <p className="kicker mb-6">Trust Center · clear customer controls</p>
          <h1 className="t-display text-white max-w-[16ch]">What you can expect before money moves.</h1>
          <p className="lede mt-6 text-white/70">See how quotes are presented, availability is confirmed, customer information is checked and transaction status is supported.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#pillars" className="btn btn-light">Explore our 5 pillars</a>
            <Link href="/contact?topic=compliance-evidence" className="btn btn-outline-light">Request current evidence</Link>
          </div>
          <dl className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/15 border-y border-white/15">
            {[["10", "Published locations"], ["Itemised quote", "Customer pricing"], ["Server confirmed", "Rate hold"], ["Reference based", "Support and tracking"]].map(([v, k]) => (
              <div key={k} className="bg-ink py-6 px-5 flex flex-col-reverse">
                <dd className="font-display text-2xl font-semibold text-white">{v}</dd>
                <dt className="mt-1 text-sm text-white/60">{k}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="pillars" className="section">
        <div className="wrap">
          <p className="kicker mb-4">Five pillars</p>
          <h2 className="t-2">Our compliance, your peace of mind.</h2>
          <div className="mt-12 grid gap-5">
            {pillars.map((p) => (
              <article key={p.tag} className="panel p-7 md:p-9 grid gap-6 lg:grid-cols-[220px_1fr_1fr]">
                <p className="text-sm font-semibold text-cobalt">{p.tag}</p>
                <div><h3 className="t-3 text-[1.4rem]">{p.t}</h3><p className="mt-3 leading-relaxed">{p.d}</p></div>
                <Checks items={p.p} className="text-[0.95rem] text-ink" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white border-y border-rule-2">
        <div className="wrap">
          <p className="kicker mb-4">Audit cadence</p>
          <h2 className="t-2">Controls need current evidence, not slogans.</h2>
          <p className="lede mt-3">The entries below identify control cadence without claiming an external audit or completed filing where current evidence is unavailable.</p>
          <ol className="mt-12 grid gap-8 md:grid-cols-4 relative">
            <span className="hidden md:block absolute top-[7px] left-0 right-0 h-px bg-rule" aria-hidden />
            {[["Before booking", "Availability, purpose, documents and eligibility are confirmed"], ["Before payment", "The customer rate, fees, taxes and total are presented separately"], ["Before execution", "Cleared funds, beneficiary details and transaction checks are confirmed"], ["After action", "Available status and reference information are retained for support and tracking"]].map(([t, d]) => (
              <li key={t} className="relative">
                <span className="relative block size-[15px] rounded-full bg-white ring-4 ring-cobalt" aria-hidden />
                <h3 className="t-3 mt-5">{t}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="kicker mb-4">Public disclosures</p>
            <h2 className="t-2">All our policies. Plain English.</h2>
            <ul className="mt-8 border-t border-rule">
              {[["Privacy Policy", "/privacy"], ["Terms of Service", "/terms"], ["Refund Policy", "/refund"], ["Cancellation Policy", "/cancellation-policy"]].map(([t, h]) => (
                <li key={h} className="border-b border-rule"><Link href={h} className="group flex items-center justify-between py-5 font-display text-lg font-semibold text-ink hover:text-cobalt">{t}<span className="flex items-center gap-1 text-sm font-sans text-cobalt">Read<ArrowUpRight className="size-4" aria-hidden /></span></Link></li>
              ))}
            </ul>
          </div>
          <div className="rounded-[20px] bg-ink text-white/75 p-7 md:p-8 self-start">
            <Lock className="size-5 text-marigold" aria-hidden />
            <h3 className="t-3 text-white mt-4">Security at a glance</h3>
            <Checks tone="light" className="mt-5" items={["HTTPS transport enforced where configured", "Private records protected by access controls", "httpOnly · Secure sessions", "Aadhaar masked (UIDAI mandate)"]} />
          </div>
        </div>
      </section>

      <CtaBand title="Ask for the evidence behind the claim." text="Have a compliance question? Email compliance@quickforex.in. Response timing is confirmed when the request is acknowledged." primary={{ label: "Lock a rate now", href: "/quote" }} secondary={{ label: "Talk to compliance", href: "/contact" }} />
    </>
  );
}
