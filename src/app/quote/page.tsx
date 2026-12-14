import Link from "next/link";
import { Suspense } from "react";
import type { Metadata } from "next";
import { QuoteBuilder } from "@/components/quote-tools";

export const metadata: Metadata = {
  title: "Review today’s customer forex quote and itemised total | Quick Forex Limited",
  description: "Review the customer rate, mid-market reference, principal, fees, GST and conditional TCS before an eligible booking.",
};

export default function Quote() {
  return (
    <section className="pt-10 pb-24 md:pt-14">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-8 mb-10 border-b border-rule">
          <div>
            <p className="text-sm font-semibold text-cobalt">Step 1 of 2</p>
            <h1 className="t-1 mt-2">Review a current quote</h1>
            <p className="lede mt-3">Review your exchange rate, fees and taxes before you lock. No payment is taken at this step.</p>
          </div>
          <Link href="/support" className="link text-sm">Need help? Contact our team</Link>
        </div>
        <Suspense><QuoteBuilder /></Suspense>
      </div>
    </section>
  );
}
