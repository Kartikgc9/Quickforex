import Link from "next/link";
import type { Metadata } from "next";
import { GuillocheRosette, GuillocheWaves } from "@/components/guilloche";
import { CtaBand } from "@/components/blocks";

export const metadata: Metadata = {
  title: "About Quick Forex — Foreign Exchange & Remittance Support",
  description: "Meet the Quick Forex team and learn how we support foreign-exchange and outward-remittance enquiries with clear quotes and transaction-specific checks.",
};

const values = [
  ["Responsible communication", "We explain what is available for each request and confirm important terms before booking."],
  ["Radical Transparency", "Clear pricing, transparent processes, and honest communication form the foundation of every customer relationship."],
  ["Speed Through Technology", "Digital systems, streamlined workflows, and modern infrastructure enable fast and reliable service delivery."],
  ["Customer-Centric Excellence", "Every process and platform is designed around customer convenience, trust, and long-term value."],
  ["Inclusive Financial Access", "From students and travellers to SMEs and corporates — solutions for every global financial need."],
  ["Operational Discipline", "Robust SOPs, audit systems, governance structures, and internal controls drive scalable, compliant growth."],
];
const controls = [
  ["Purpose and documents", "The applicable purpose, documents and eligibility are checked before execution."],
  ["Clear customer quote", "Review the booking rate, available reference rate, fees, taxes and total before confirmation."],
  ["Card options compared", "Issuer, supported currencies, controls and charges are confirmed before application."],
  ["Identity checks", "Required identity and transaction checks are completed for the selected service."],
  ["Availability confirmed", "Provider, location and service availability are confirmed for each request."],
  ["Transfer tracking", "Available status and reference information are shared through the customer journey."],
];
const team = [
  ["Lakshya Dhanwariya", "Head of Remittance", "Leads remittance operations and customer transfer coordination."],
  ["Arun Gaur", "Senior Accounts Manager", "Leads accounts, financial operations and reconciliation."],
  ["Pankaj Karmarkar", "Head of Human Resources", "Leads people operations and team support."],
  ["Abhinav Tyagi", "Principal Officer", "Leads principal-officer responsibilities and supports the transaction-control framework."],
];
const initials = (n: string) => n.split(" ").map((p) => p[0]).join("").slice(0, 2);

export default function About() {
  return (
    <>
      <section className="on-ink relative overflow-hidden bg-ink text-white/75">
        <GuillocheRosette className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 w-[560px] text-[#4d9bd6]/[0.18]" />
        <div className="wrap relative py-20 md:py-28">
          <p className="kicker mb-6">Quick Forex Limited</p>
          <h1 className="t-display text-white max-w-[16ch]">Global money support, built around clarity.</h1>
          <p className="lede mt-6 text-white/70">Quick Forex helps individuals, students and businesses navigate foreign exchange and outward remittance with clear customer quotes, guided documentation and transaction-specific checks.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/quote" className="btn btn-light">Lock a Rate Now</Link>
            <Link href="/contact" className="btn btn-outline-light">Talk to our team</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div>
            <p className="kicker mb-4">From the Managing Director</p>
            <h2 className="t-2">A note on what we&apos;re building</h2>
          </div>
          <figure>
            <blockquote className="space-y-5 text-[1.12rem] leading-[1.8] text-ink/85">
              <p className="font-display text-[1.45rem] leading-snug text-ink font-medium">“Quick Forex stands at the forefront of India’s evolving cross-border financial ecosystem — combining trust, regulatory strength, and modern technology to deliver seamless global money solutions.</p>
              <p>Over the years, we have built a strong foundation in foreign exchange and remittance services. Today, our vision goes beyond transactions. We are creating a comprehensive global financial platform designed to support individuals, students, businesses, institutions, and international partners with speed, transparency, and reliability.</p>
              <p>Our strength lies in combining regulatory discipline with a customer-first approach. Every process, platform, and partnership is built with a focus on compliance, efficiency, and long-term value creation.</p>
              <p>As global financial needs become more complex, Quick Forex is committed to simplifying cross-border payments, expanding access, and building trusted financial infrastructure for the future.</p>
              <p>We are not just enabling transactions — we are building confidence in every global financial journey.”</p>
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4 border-t border-rule pt-6">
              <span className="grid place-items-center size-12 rounded-full bg-ink text-white font-display font-semibold">QF</span>
              <span><span className="block font-semibold text-ink">Yash Sharma</span><span className="block text-sm text-muted">Managing Director · Quick Forex Limited</span></span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-white border-y border-rule-2">
        <div className="wrap grid md:grid-cols-2">
          {[["Our Mission", "Make cross-border money seamless.", "Empower every Indian — student, traveller, professional, business — with fast, compliant, transparent, and intelligently-priced foreign exchange and cross-border financial services."],
            ["Our Vision", "India's most trusted global money platform.", "To be the most trusted and globally connected platform for forex, remittances, and cross-border payments — built on regulatory strength, technology depth, and a culture of long-term integrity."]].map(([k, t, d], i) => (
            <div key={k} className={`py-14 md:py-20 ${i === 0 ? "md:pr-12 border-b md:border-b-0 md:border-r border-rule-2" : "md:pl-12"}`}>
              <p className="text-sm font-semibold text-cobalt">{k}</p>
              <h3 className="t-2 mt-3">{t}</h3>
              <p className="mt-4 leading-relaxed max-w-[52ch]">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="kicker mb-4">What we stand for</p>
          <h2 className="t-2 max-w-[22ch]">Six non-negotiable values behind every transaction.</h2>
          <dl className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {values.map(([t, d]) => (
              <div key={t} className="border-t-2 border-ink pt-5"><dt className="t-3">{t}</dt><dd className="mt-2 leading-relaxed text-[0.95rem]">{d}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section bg-paper-2/70 border-y border-rule-2">
        <div className="wrap">
          <p className="kicker mb-4">Leadership</p>
          <h2 className="t-2">The people guiding Quick Forex.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {[["Satish Sharma", "Chairman", "Provides board leadership and long-term direction for Quick Forex Limited."], ["Yash Sharma", "Managing Director", "Leads company direction, service delivery and the next phase of Quick Forex."]].map(([n, r, d]) => (
              <article key={n} className="panel p-7 flex gap-5">
                <span className="grid place-items-center size-16 shrink-0 rounded-2xl bg-ink text-white font-display text-xl font-semibold">{initials(n)}</span>
                <div><h3 className="t-3 text-[1.35rem]">{n}</h3><p className="text-sm font-semibold text-cobalt mt-0.5">{r}</p><p className="mt-3 leading-relaxed">{d}</p></div>
              </article>
            ))}
          </div>
          <p className="kicker mt-16 mb-4">The team</p>
          <h2 className="t-2">The team behind each customer journey.</h2>
          <ul className="mt-10 grid gap-px bg-rule-2 rounded-[20px] overflow-hidden ring-1 ring-rule-2 sm:grid-cols-2 lg:grid-cols-4">
            {team.map(([n, r, d]) => (
              <li key={n} className="bg-white p-6">
                <span className="grid place-items-center size-11 rounded-full bg-cobalt-wash text-cobalt-deep font-semibold">{initials(n)}</span>
                <p className="mt-4 font-display font-semibold text-ink text-lg">{n}</p>
                <p className="text-sm text-cobalt font-semibold">{r}</p>
                <p className="mt-3 text-[0.92rem] leading-relaxed">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div><p className="kicker mb-4">How we work</p><h2 className="t-2">Six practical controls around every request.</h2></div>
          <dl className="border-t border-rule">
            {controls.map(([t, d]) => (
              <div key={t} className="grid sm:grid-cols-[220px_1fr] gap-2 sm:gap-8 border-b border-rule py-5">
                <dt className="font-display font-semibold text-ink text-lg">{t}</dt><dd className="leading-relaxed">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="on-ink relative overflow-hidden bg-ink text-white/75">
        <GuillocheWaves className="pointer-events-none absolute inset-0 size-full text-[#4d9bd6]/[0.1]" lines={20} />
        <div className="wrap relative section grid gap-14 lg:grid-cols-2">
          <div>
            <p className="kicker mb-4">Who we serve</p>
            <h2 className="t-2 text-white">Built for every kind of global Indian.</h2>
            <ul className="mt-8 flex flex-wrap gap-2">
              {["Students Abroad", "Travellers & MICE", "HNI & Family Office", "SMEs & Corporates", "Importers & Exporters", "Travel Operators"].map((t) => <li key={t} className="rounded-full bg-white/[0.07] ring-1 ring-white/15 px-4 py-2 text-white font-medium">{t}</li>)}
            </ul>
          </div>
          <div>
            <p className="kicker mb-4">Where we&apos;re heading</p>
            <h2 className="t-2 text-white">The future of cross-border finance, made in India.</h2>
            <ul className="mt-8 grid sm:grid-cols-2 gap-x-6">
              {["Digital Payments", "Global Remittance Infrastructure", "Forex Technology", "Multicurrency Instruments", "Corporate Treasury Solutions", "International Payment Enablement", "Embedded Financial Infrastructure", "Responsible activation controls"].map((t) => <li key={t} className="border-b border-white/10 py-3 text-white/85">{t}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand tone="cobalt" title="Ready to experience a better way to move money?" text="Review a customer quote and eligibility. Rate holds and settlement timing are confirmed for the specific transaction." primary={{ label: "Lock a rate now", href: "/quote" }} secondary={{ label: "Talk to our team", href: "/contact" }} />
    </>
  );
}
