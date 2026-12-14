import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MapPin, Truck } from "lucide-react";
import { PageHero, Checks } from "@/components/ui";
import { Faq } from "@/components/faq";
import { CtaBand } from "@/components/blocks";
import { cities, sharedFaqs } from "@/lib/data";

export const dynamicParams = false;
export function generateStaticParams() {
  return cities.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const { city } = await params;
  const c = cities.find((x) => x.slug === city);
  if (!c) return {};
  return {
    title: `Buy Forex in ${c.name} — Branch and Delivery Options | Quick Forex Limited`,
    description: `Request foreign currency in ${c.name}, ${c.state}. Confirm currency inventory, customer rate, fees, branch service and delivery timing before booking.`,
  };
}

export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const c = cities.find((x) => x.slug === city);
  if (!c) notFound();
  const faqs = [
    { q: `Where is Quick Forex located in ${c.name}?`, a: `Our published ${c.name} location(s): ${c.spots.join(", ")}. Confirm opening hours and service availability before visiting.` },
    { q: `Can I get doorstep forex delivery in ${c.name}?`, a: `Delivery and branch-pickup options in ${c.name} depend on currency, address, completed checks and current availability. The team confirms the method and timing with your quote.` },
    ...sharedFaqs,
  ];
  return (
    <>
      <PageHero crumbs={[{ name: "Home", href: "/" }, { name: "Buy Forex", href: "/buy-forex" }, { name: c.name }]} title={`Buy Forex in ${c.name}`} lede={`Request forex in ${c.name}. Published branch, delivery and online options remain subject to confirmed inventory, service availability and timing.`} />
      <section className="section">
        <div className="wrap">
          <p className="lede mb-10">Request a customer quote and confirm currency, service and fulfilment availability before visiting.</p>
          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] items-start">
            <div className="panel p-7 md:p-8">
              <h2 className="t-3 text-[1.4rem]">Our branches in {c.name}</h2>
              <ul className="mt-6 divide-y divide-rule-2 border-y border-rule-2">
                {c.spots.map((s) => (
                  <li key={s} className="flex gap-4 py-5">
                    <MapPin className="size-5 text-cobalt shrink-0 mt-0.5" aria-hidden />
                    <div><p className="text-sm text-muted">{c.name}, {c.state}</p><p className="font-semibold text-ink mt-0.5">{s}</p></div>
                  </li>
                ))}
                <li className="flex gap-4 py-5">
                  <Truck className="size-5 text-cobalt shrink-0 mt-0.5" aria-hidden />
                  <p className="font-semibold text-ink">Doorstep delivery</p>
                </li>
              </ul>
            </div>
            <div className="rounded-[20px] ink-card text-white/80 p-7 md:p-8">
              <h2 className="t-3 text-white">All services in {c.name}</h2>
              <Checks tone="light" className="mt-6" items={["Foreign currency cash", "Visa-powered forex cards", "SWIFT wire transfers", "Student & corporate forex", "Travel insurance"]} />
              <Link href="/quote?service=buy_forex" className="btn btn-light w-full mt-8">Start Your Order</Link>
            </div>
          </div>
        </div>
      </section>
      <section className="section-sm bg-white border-y border-rule-2">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr]">
          <h2 className="t-2">FAQ — Quick Forex in {c.name}</h2>
          <Faq items={faqs} />
        </div>
      </section>
      <CtaBand title={`Visit or order in ${c.name}`} text="Confirm the requested service, opening hours and appointment requirements before visiting." primary={{ label: "Start Your Order", href: "/quote?service=buy_forex" }} secondary={{ label: "All branch locations", href: "/locations" }} />
    </>
  );
}
