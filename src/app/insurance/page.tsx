import Link from "next/link";
import type { Metadata } from "next";
import { PageHero, Checks } from "@/components/ui";
import { EnquiryForm } from "@/components/enquiry-form";

export const metadata: Metadata = {
  title: "Travel Insurance Quote — Quick Forex",
  description: "Submit a travel-insurance enquiry. Insurer, intermediary, destination cover, exclusions, premium, timing and operational readiness are confirmed before application.",
};

export default function Insurance() {
  return (
    <>
      <PageHero crumbs={[{ name: "Home", href: "/" }, { name: "Travel Insurance" }]} kicker="Travel Insurance" title="Insurance enquiry only." lede="Tell us your trip. If an approved option is available, a relationship manager can share insurer-provided cover, exclusions and premium information. Any policy is issued by the named provider." />
      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] items-start">
          <div>
            <Checks items={["Insurer and intermediary confirmed before application", "Options, if available, come from the approved provider", "Destination cover and exclusions confirmed before purchase"]} />
            <Link href="/travel-packs" className="btn btn-ghost mt-8">Explore Travel Packs</Link>
          </div>
          <div className="panel p-6 md:p-8">
            <h2 className="t-3 mb-6">Tell us about your trip</h2>
            <EnquiryForm
              topic="travel-insurance"
              submit="Get my quote"
              note="No payment now · provider, authorisation and data handling confirmed before application"
              fields={[
                { name: "name", label: "Full name", required: true },
                { name: "email", label: "Email", type: "email", required: true, span: 1 },
                { name: "phone", label: "Phone", type: "tel", required: true, span: 1 },
                { name: "destination", label: "Destination", defaultValue: "USA", required: true },
                { name: "start", label: "Trip starts", type: "date", required: true, span: 1 },
                { name: "end", label: "Trip ends", type: "date", required: true, span: 1 },
                { name: "travellers", label: "Travellers", type: "number", defaultValue: "1", span: 1 },
                { name: "tripType", label: "Trip type", type: "select", span: 1, options: [
                  { value: "leisure", label: "Leisure travel" }, { value: "business", label: "Business trip" }, { value: "student", label: "Student / Study" },
                  { value: "medical", label: "Medical / Treatment" }, { value: "family", label: "Family / Visit" },
                ] },
                { name: "notes", label: "Anything else", type: "textarea", placeholder: "Pre-existing conditions, adventure sports, etc. (optional)" },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
