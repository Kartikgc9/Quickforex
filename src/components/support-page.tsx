import Link from "next/link";
import { Phone, Mail, BookOpen } from "lucide-react";
import { EnquiryForm } from "./enquiry-form";
import { site } from "@/lib/site";

export function SupportPage() {
  return (
    <>
      <section className="bg-white border-b border-rule-2">
        <div className="wrap pt-12 pb-14 md:pt-16 md:pb-20">
          <p className="kicker mb-5">Support &amp; Grievance Redressal</p>
          <h1 className="t-1">Something not right? Tell us.</h1>
          <p className="lede mt-5">Every complaint gets a trackable ID. Response targets and escalation routes are shown only when present in the approved grievance policy.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] items-start">
          <div className="grid gap-4">
            <a href={site.phoneHref} className="panel p-5 flex gap-4 hover:ring-1 hover:ring-ink"><Phone className="size-5 text-cobalt mt-0.5" aria-hidden /><span><span className="block text-sm text-muted">Call / WhatsApp</span><span className="block font-semibold text-ink tnum">{site.phone}</span></span></a>
            <a href={`mailto:${site.email}`} className="panel p-5 flex gap-4 hover:ring-1 hover:ring-ink"><Mail className="size-5 text-cobalt mt-0.5" aria-hidden /><span><span className="block text-sm text-muted">Email</span><span className="block font-semibold text-ink">{site.email}</span></span></a>
            <Link href="/faq" className="panel p-5 flex gap-4 hover:ring-1 hover:ring-ink"><BookOpen className="size-5 text-cobalt mt-0.5" aria-hidden /><span><span className="block text-sm text-muted">Quick answers</span><span className="block font-semibold text-ink">Browse the FAQ</span></span></Link>
            <div className="rounded-[20px] ink-card text-white/75 p-6 mt-2">
              <h2 className="text-white font-semibold">Escalation path</h2>
              <ol className="mt-4 space-y-3 text-sm">
                <li className="flex gap-3"><span className="font-display font-semibold text-marigold tnum">1</span><span><strong className="text-white">Acknowledgement</strong> — within 1 business day</span></li>
                <li className="flex gap-3"><span className="font-display font-semibold text-marigold tnum">2</span><span><strong className="text-white">Resolution</strong> — within 7 business days</span></li>
                <li className="flex gap-3"><span className="font-display font-semibold text-marigold tnum">3</span><span>If unresolved after 30 days you may escalate to the RBI Ombudsman (cms.rbi.org.in) quoting your complaint ID.</span></li>
              </ol>
            </div>
          </div>
          <div className="panel p-6 md:p-8">
            <h2 className="t-3 text-[1.4rem] mb-6">Register a complaint</h2>
            <EnquiryForm
              topic="complaint"
              submit="Register complaint"
              done="Complaint registered. You will receive an acknowledgement with your complaint ID."
              note="Your complaint details are used for acknowledgement, review and resolution under the published policy."
              fields={[
                { name: "name", label: "Full name", required: true },
                { name: "phone", label: "Phone (optional)", type: "tel", span: 1 },
                { name: "email", label: "Email", type: "email", required: true, span: 1 },
                { name: "category", label: "What is this about?", type: "select", defaultValue: "other", span: 1, options: [
                  { value: "transaction_delay", label: "Transaction delayed / not credited" }, { value: "rate_or_charges", label: "Rate, margin or charges" }, { value: "kyc_issue", label: "KYC / verification issue" },
                  { value: "refund", label: "Refund not received" }, { value: "card", label: "Forex card" }, { value: "staff_conduct", label: "Branch / staff conduct" },
                  { value: "website_or_app", label: "Website or app problem" }, { value: "data_privacy", label: "Data & privacy (DPDP)" }, { value: "other", label: "Something else" },
                ] },
                { name: "orderId", label: "Order ID (optional)", placeholder: "TX…", span: 1 },
                { name: "message", label: "What happened?", type: "textarea", required: true, placeholder: "The more detail you give (dates, amounts, branch), the faster we can resolve it." },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
