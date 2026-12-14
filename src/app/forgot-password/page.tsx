import Link from "next/link";
import type { Metadata } from "next";
import { EnquiryForm } from "@/components/enquiry-form";

export const metadata: Metadata = { title: "Reset your password · Quick Forex", robots: { index: false } };

export default function ForgotPassword() {
  return (
    <section className="py-16 md:py-24">
      <div className="wrap max-w-md">
        <h1 className="t-1">Reset your password</h1>
        <p className="mt-3 text-muted mb-8">Enter the email registered with your account. If it matches an account, reset instructions are sent to it.</p>
        <EnquiryForm topic="password-reset" submit="Send reset link" done="If the email matches an account, reset instructions are on their way." fields={[{ name: "email", label: "Email", type: "email", required: true, placeholder: "you@example.com" }]} />
        <Link href="/login" className="link inline-block mt-6 text-sm">Back to sign in</Link>
      </div>
    </section>
  );
}
