import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { BranchList } from "@/components/branch-list";
import { CtaBand } from "@/components/blocks";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Quick Forex Branches in India — 10 Published Locations",
  description: "Find published Quick Forex branch addresses and contact links. Confirm opening hours, service availability and appointment requirements before visiting.",
};

export default function Locations() {
  return (
    <>
      <PageHero crumbs={[{ name: "Home", href: "/" }, { name: "Locations" }]} kicker="10 Published Locations · 6 States" title="Visit a Branch — 10 Locations Across India" lede="Find published branch addresses for in-person support. Confirm opening hours and the requested service with the branch before visiting." />
      <section className="section">
        <div className="wrap">
          <BranchList />
          <p className="mt-6 text-sm text-muted">Please confirm before travelling.</p>
        </div>
      </section>
      <CtaBand title="Can't visit in person?" text="Ask the support team about available digital, branch pick-up and delivery options for your location and requested service." primary={{ label: `Call ${site.phone}`, href: site.phoneHref }} secondary={{ label: "WhatsApp Us", href: site.whatsapp }} />
    </>
  );
}
