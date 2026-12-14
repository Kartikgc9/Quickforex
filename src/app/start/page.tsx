import Link from "next/link";
import { Suspense } from "react";
import type { Metadata } from "next";
import { clsx } from "clsx";
import { QuoteBuilder } from "@/components/quote-tools";

export const metadata: Metadata = {
  title: "Start your order · Quick Forex",
  description: "Review the customer rate, complete available verification and proceed only when eligibility and operational readiness are confirmed.",
};

export default function Start() {
  return (
    <section className="pt-10 pb-24 md:pt-14">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6 pb-8 mb-10 border-b border-rule">
          <div>
            <p className="text-sm font-semibold text-cobalt">Quick Forex / Secure transfer</p>
            <h1 className="t-1 mt-2">Review a current quote</h1>
            <p className="lede mt-3">Live institutional rate — full GST + TCS breakup shown before you commit.</p>
          </div>
          <div className="flex flex-col items-end gap-4">
            <ol className="flex items-center gap-2 text-sm" aria-label="Progress">
              {["Quote", "Verify", "Pay"].map((s, i) => (
                <li key={s} className="flex items-center gap-2">
                  {i > 0 && <span className="w-6 h-px bg-rule" aria-hidden />}
                  <span className={clsx("grid place-items-center size-7 rounded-full text-xs font-bold tnum", i === 0 ? "bg-ink text-white" : "bg-white ring-1 ring-rule text-muted")}>{i + 1}</span>
                  <span className={i === 0 ? "font-semibold text-ink" : "text-muted"} aria-current={i === 0 ? "step" : undefined}>{s}</span>
                </li>
              ))}
            </ol>
            <Link href="/support" className="link text-sm">Need help? Contact our team</Link>
          </div>
        </div>
        <Suspense><QuoteBuilder variant="start" /></Suspense>
      </div>
    </section>
  );
}
