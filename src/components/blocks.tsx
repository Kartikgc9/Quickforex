import Link from "next/link";
import { Check } from "lucide-react";
import { RateLine } from "./decor";
import { site } from "@/lib/site";

type Act = { label: string; href: string; external?: boolean };

/** Closing call-to-action band: violet field with a rate line, after the reference pricing band. */
export function CtaBand({ title, text, primary, secondary, tone = "ink" }: { title: string; text?: string; primary: Act; secondary?: Act; tone?: "ink" | "cobalt" }) {
  const ext = (a: Act) => (a.external || a.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});
  return (
    <section className="py-16 md:py-24">
      <div className="wrap">
        <div className={`on-ink relative overflow-hidden rounded-[20px] ${tone === "ink" ? "violet-band" : "bg-night"} px-6 py-14 md:px-14 md:py-16 text-center`}>
          <RateLine className="absolute inset-x-0 bottom-0 h-[70%] w-full" />
          {tone === "cobalt" && <div className="pointer-events-none absolute -bottom-1/2 left-1/2 h-full w-[80%] -translate-x-1/2 rounded-full bg-[#1f5eff]/40 blur-[100px]" aria-hidden />}
          <div className="relative mx-auto max-w-2xl">
            <h2 className="t-2 text-white">{title}</h2>
            {text && <p className="mt-4 text-white/80 leading-relaxed">{text}</p>}
          </div>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <Link href={primary.href} {...ext(primary)} className="btn btn-light">{primary.label}</Link>
            {secondary && <Link href={secondary.href} {...ext(secondary)} className="btn btn-outline-light">{secondary.label}</Link>}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Ruled document checklist. */
export function DocList({ title = "Documents Required", items, className }: { title?: string; items: string[]; className?: string }) {
  return (
    <div className={`panel p-6 md:p-7 ${className ?? ""}`}>
      <h3 className="t-3">{title}</h3>
      <ol className="mt-5 divide-y divide-rule-2">
        {items.map((d) => (
          <li key={d} className="flex items-center gap-3 py-3 text-ink">
            <span className="grid place-items-center size-5 rounded-[6px] bg-cobalt-wash text-cobalt shrink-0" aria-hidden><Check className="size-3" strokeWidth={3} /></span>
            {d}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Contact card for legal pages and help sections. */
export function PolicyContact() {
  return (
    <div className="mt-14 panel p-6 md:p-7">
      <h3 className="font-display text-lg font-semibold tracking-tight text-ink">Contact for queries on this policy</h3>
      <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-[0.95rem]">
        <a href={`mailto:${site.email}`} className="link">{site.email}</a>
        <a href={site.phoneHref} className="link tnum">{site.phone}</a>
        <span>{site.addressShort}</span>
      </div>
      <p className="mt-4 text-sm text-muted">Quick Forex Limited · current authorisation evidence available from Compliance</p>
    </div>
  );
}

/** Simple feature list: icon + title + body, laid out in columns with top rules. */
export function FeatureRow({ items, cols = 4 }: { items: { icon?: React.ReactNode; t: string; d: string }[]; cols?: 2 | 3 | 4 }) {
  const c = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[cols];
  return (
    <div className={`grid gap-3 ${c}`}>
      {items.map((it) => (
        <div key={it.t} className="panel p-6">
          {it.icon && <span className="grid place-items-center size-10 rounded-[10px] bg-cobalt-wash text-cobalt mb-5 [&>svg]:size-5" aria-hidden>{it.icon}</span>}
          <h3 className="t-3">{it.t}</h3>
          <p className="mt-2 leading-relaxed text-[0.95rem]">{it.d}</p>
        </div>
      ))}
    </div>
  );
}
