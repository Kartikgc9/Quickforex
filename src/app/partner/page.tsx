import Link from "next/link";
import type { Metadata } from "next";
import { FileSignature, Target, Workflow, GraduationCap, Info } from "lucide-react";
import { Checks } from "@/components/ui";
import { EnquiryForm } from "@/components/enquiry-form";
import { GuillocheWaves } from "@/components/guilloche";
import { FeatureRow } from "@/components/blocks";

export const metadata: Metadata = {
  title: "Forex Business Associate Program — Partner with Quick Forex India",
  description: "Submit a partner enquiry. Authorisation scope, programme terms, due diligence, activation and any compensation require documented approval.",
};

export default function Partner() {
  return (
    <>
      <section className="on-ink relative overflow-hidden bg-ink text-white/75">
        <GuillocheWaves className="pointer-events-none absolute inset-0 size-full text-[#4d9bd6]/[0.12]" lines={24} />
        <div className="wrap relative py-16 md:py-20 grid gap-12 lg:grid-cols-[1fr_1fr] items-start">
          <div className="lg:pt-6">
            <p className="kicker mb-6">Partnership Program</p>
            <h1 className="t-1 text-white">Become a Business Associate or Forex Correspondent with Quick Forex</h1>
            <p className="lede mt-6 text-white/75">Partner with one of India&apos;s trusted foreign exchange specialists and offer forex, remittances, travel cards, and international payment solutions through a scalable and compliant business model.</p>
            <p className="mt-4 leading-relaxed text-white/60">Designed for travel agents, financial consultants, NBFCs, education consultants, tour operators, immigration firms, and entrepreneurs seeking to expand into the regulated forex industry.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#partner-form" className="btn btn-light">Apply Now</a>
              <Link href="/partner/dashboard" className="btn btn-outline-light">Open Partner Portal</Link>
            </div>
            <div className="mt-10">
              <p className="text-sm font-semibold text-white mb-4">Program Overview</p>
              <Checks tone="light" items={["Scope confirmed before activation", "Application and due-diligence stages", "Location and service fit reviewed", "Protected application handling"]} />
            </div>
          </div>
          <div id="partner-form" className="rounded-[24px] bg-white p-6 md:p-8 text-body shadow-[0_40px_80px_-30px_rgb(0_0_0/0.5)]">
            <h2 className="t-3 text-[1.4rem]">Apply for Partnership</h2>
            <p className="mt-1 mb-6 text-sm text-muted">Enquiry only · review timing is confirmed after due-diligence assignment</p>
            <EnquiryForm
              topic="partner-application"
              submit="Submit Application"
              done="Application received. Review timing is confirmed after due-diligence assignment."
              consent="I agree to share my information with Quick Forex Limited for partnership evaluation. I understand my data will be processed per the company's privacy policy and applicable RBI/FEMA guidelines."
              note="Protected submission · your application is reviewed only for the proposed relationship"
              fields={[
                { name: "name", label: "Full name", placeholder: "Priya Sharma", required: true, span: 1 },
                { name: "company", label: "Company name", placeholder: "ABC Travels Pvt. Ltd.", required: true, span: 1 },
                { name: "mobile", label: "Mobile", type: "tel", placeholder: "98xxxxxxxx", required: true, span: 1 },
                { name: "email", label: "Email", type: "email", placeholder: "you@company.com", required: true, span: 1 },
                { name: "city", label: "City", placeholder: "Mumbai", required: true, span: 1 },
                { name: "state", label: "State", placeholder: "Maharashtra", required: true, span: 1 },
                { name: "businessType", label: "Existing business type", type: "select", required: true, span: 1, options: [
                  { value: "travel_agency", label: "Travel Agency" }, { value: "immigration_consultant", label: "Immigration Consultant" }, { value: "education_consultant", label: "Education Consultant" },
                  { value: "financial_services", label: "Financial Services" }, { value: "tour_operator", label: "Tour Operator" }, { value: "corporate_consultant", label: "Corporate Consultant" },
                  { value: "freelancer", label: "Freelancer" }, { value: "other", label: "Other" },
                ] },
                { name: "volume", label: "Expected monthly forex volume", type: "select", required: true, span: 1, options: [
                  { value: "below_10l", label: "Below ₹10 Lakhs" }, { value: "10l_to_50l", label: "₹10 Lakhs – ₹50 Lakhs" }, { value: "50l_to_2cr", label: "₹50 Lakhs – ₹2 Crores" }, { value: "above_2cr", label: "Above ₹2 Crores" },
                ] },
                { name: "message", label: "Tell us about your business and goals", type: "textarea", required: true, placeholder: "Brief about your business, customer base, and what you're looking to achieve..." },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="kicker mb-4">Why Partner with Quick Forex</p>
          <h2 className="t-2">A structured path from enquiry to approval</h2>
          <p className="lede mt-3 mb-12">Quick Forex reviews business fit, proposed services, responsibilities and commercial terms before any partner activity begins.</p>
          <FeatureRow items={[
            { icon: <FileSignature className="size-5" />, t: "Commercial Terms in Writing", d: "Any commission or commercial arrangement applies only when recorded in approved partner terms." },
            { icon: <Target className="size-5" />, t: "Service Scope Confirmed", d: "Available products, locations and operating responsibilities are agreed during review." },
            { icon: <Workflow className="size-5" />, t: "Structured Partner Onboarding", d: "Application, document review, due diligence and approval remain distinct stages; your timeline is confirmed after review." },
            { icon: <GraduationCap className="size-5" />, t: "Onboarding Coordination", d: "Training, collateral, operations and support requirements are confirmed in the onboarding plan." },
          ]} />
          <div className="mt-14 flex gap-3 rounded-2xl bg-marigold-wash p-5 text-sm text-[#5c3d06] max-w-4xl">
            <Info className="size-5 shrink-0" aria-hidden />
            <p><strong>Compliance Note:</strong> Business Associate / Forex Correspondent onboarding is subject to internal due diligence, compliance verification, and applicable RBI/FEMA guidelines.<span className="block mt-1 opacity-80">Quick Forex Limited · application does not confirm approval, service scope or commercial terms</span></p>
          </div>
        </div>
      </section>
    </>
  );
}
