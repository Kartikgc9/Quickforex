import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { PackageOpen, PackageCheck, Building, Scale } from "lucide-react";
import { PageHero, SectionHead, Checks } from "@/components/ui";
import { CtaBand, FeatureRow } from "@/components/blocks";

export const metadata: Metadata = {
  title: "Corporate Forex India — Vendor Payouts, Trade Settlement, MICE | Quick Forex Limited",
  description: "Institutional forex desk for Indian businesses — vendor wires, import/export settlements, MICE forex, employee travel. Dedicated RM, GST-compliant invoicing, preferential bulk rates.",
};

export default function CorporateForex() {
  return (
    <>
      <PageHero crumbs={[{ name: "Home", href: "/" }, { name: "Services", href: "/services" }, { name: "Corporate Forex" }]} title="Forex Solutions for Businesses" lede="Quick Forex supports businesses with reliable foreign exchange services for all global transactions — import, export, and beyond." />
      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <SectionHead kicker="For Businesses" title="Powering Global Business Transactions" className="!mb-6" />
            <p className="leading-relaxed">From SMEs to large enterprises, Quick Forex delivers seamless, cost-effective foreign exchange services that help your business operate efficiently across borders.</p>
            <p className="mt-4 leading-relaxed">Our experienced corporate team provides personalized support, competitive rates, and compliance guidance — making global business payments simple and reliable.</p>
            <Link href="/contact" className="btn btn-primary mt-8">Talk to Our Team</Link>
          </div>
          <div className="relative aspect-[4/3] rounded-[24px] overflow-hidden ring-1 ring-rule-2">
            <Image src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1000&q=80" alt="Corporate team meeting" fill sizes="(min-width:1024px) 600px, 100vw" className="object-cover" />
          </div>
        </div>
      </section>
      <section className="section-sm bg-white border-y border-rule-2">
        <div className="wrap">
          <FeatureRow items={[
            { icon: <PackageOpen className="size-5" />, t: "Import Payments", d: "Settle import invoices in foreign currency with competitive exchange rates and full compliance." },
            { icon: <PackageCheck className="size-5" />, t: "Export Proceeds", d: "Receive and convert export earnings efficiently with maximized returns." },
            { icon: <Building className="size-5" />, t: "Vendor Remittances", d: "Pay overseas vendors, freelancers, and service providers with ease." },
            { icon: <Scale className="size-5" />, t: "Regulatory Support", d: "Full documentation assistance for all FEMA and RBI compliance requirements." },
          ]} />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="rounded-[24px] ink-card text-white/75 p-8 md:p-12 grid gap-10 lg:grid-cols-[1fr_1.3fr]">
            <div>
              <h2 className="t-2 text-white">Corporate Advantages</h2>
              <p className="mt-4 leading-relaxed">Partner with Quick Forex for your business forex needs and enjoy exclusive benefits designed for corporate clients.</p>
            </div>
            <Checks tone="light" className="sm:columns-2 sm:gap-8 sm:space-y-0 sm:[&>li]:mb-4 sm:[&>li]:break-inside-avoid" items={["Preferential rates for bulk and recurring transactions", "Dedicated relationship manager for your business", "Flexible settlement timelines to suit your business cycle", "Comprehensive forex risk management advice", "Multi-currency accounts and solutions", "Real-time rate alerts for better decision-making"]} />
          </div>
        </div>
      </section>
      <CtaBand tone="cobalt" title="Ready to Streamline Your Business Forex?" text="Get in touch with our corporate team for a customized quote and solution." primary={{ label: "Request a Business Quote", href: "/contact" }} secondary={{ label: "Business forex desk", href: "/for/business" }} />
    </>
  );
}
