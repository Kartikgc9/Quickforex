import type { Metadata } from "next";
import { Phone, Mail, Building2, Clock } from "lucide-react";
import { PageHero, SectionHead } from "@/components/ui";
import { EnquiryForm } from "@/components/enquiry-form";
import { BranchList } from "@/components/branch-list";
import { site, wa } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Quick Forex — Call, WhatsApp, Email & 10 Branch Locations",
  description: "Reach Quick Forex on +91 98916 64241, WhatsApp, or support@quickforex.in. Confirm the nearest published branch and service availability before visiting.",
};

export default function Contact() {
  return (
    <>
      <PageHero crumbs={[{ name: "Home", href: "/" }, { name: "Contact" }]} title="Get in Touch" lede="Have questions about our forex services? Our team is ready to help you with competitive rates and expert guidance." />
      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.25fr] items-start">
          <div>
            <SectionHead kicker="We're Here" title="Let's Talk Forex" lede="Whether you need a quote for buying forex, sending money abroad, or setting up a corporate forex account — we're just a call or message away." className="!mb-8" />
            <dl className="divide-y divide-rule-2 border-y border-rule-2">
              {[
                [Phone, "Call · WhatsApp", <a key="p" href={site.phoneHref} className="link tnum text-lg">{site.phone}</a>],
                [Mail, "Email", <a key="e" href={`mailto:${site.email}`} className="link text-lg">{site.email}</a>],
                [Building2, "Corporate Office", "Arunachal Building, Barakhamba Road, Connaught Place, New Delhi 110001"],
                [Clock, "Business Hours", site.hours],
              ].map(([Icon, k, v]) => {
                const I = Icon as typeof Phone;
                return (
                  <div key={k as string} className="flex gap-4 py-5">
                    <I className="size-5 text-cobalt shrink-0 mt-0.5" aria-hidden />
                    <div><dt className="text-sm text-muted">{k as string}</dt><dd className="mt-1 font-semibold text-ink">{v as React.ReactNode}</dd></div>
                  </div>
                );
              })}
            </dl>
            <a href={wa("Hello! I'd like to inquire about Quick Forex services.")} target="_blank" rel="noopener noreferrer" className="btn btn-wa mt-8">Chat on WhatsApp</a>
          </div>
          <div className="panel p-6 md:p-8">
            <h2 className="t-3 text-[1.4rem]">Send Us a Message</h2>
            <p className="mt-1 mb-6 text-sm text-muted">Response timing is confirmed when your message is assigned.</p>
            <EnquiryForm
              topic="contact"
              submit="Send Message"
              done="Message sent. Response timing is confirmed when your message is assigned."
              fields={[
                { name: "name", label: "Full Name", placeholder: "Your name", required: true },
                { name: "email", label: "Email Address", type: "email", placeholder: "your@email.com", required: true, span: 1 },
                { name: "phone", label: "Phone Number", type: "tel", placeholder: "+91 XXXXX XXXXX", required: true, span: 1 },
                { name: "message", label: "Message", type: "textarea", placeholder: "Tell us about your forex requirement...", required: true },
              ]}
            />
          </div>
        </div>
      </section>
      <section className="section bg-white border-t border-rule-2">
        <div className="wrap">
          <SectionHead title="Our Branch Network" lede="Published branch locations are available below. Confirm the requested service and opening hours before visiting." />
          <BranchList filter={false} />
          <p className="mt-6 text-sm text-muted">Confirm the requested service, opening hours and appointment requirements before visiting.</p>
        </div>
      </section>
    </>
  );
}
