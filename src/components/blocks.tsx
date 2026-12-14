import Link from "next/link";
import { GuillocheWaves } from "./guilloche";
import { site } from "@/lib/site";

type Act = { label: string; href: string; external?: boolean };

/** Closing call-to-action band. */
export function CtaBand({ title, text, primary, secondary, tone = "ink" }: { title: string; text?: string; primary: Act; secondary?: Act; tone?: "ink" | "cobalt" }) {
  const ext = (a: Act) => (a.external || a.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});
  return (
    <section className="py-16 md:py-24">
      <div className="wrap">
        <div className={`on-ink relative overflow-hidden rounded-[28px] ${tone === "ink" ? "bg-ink" : "bg-cobalt-deep"} px-6 py-12 md:px-14 md:py-14 grid gap-8 lg:grid-cols-[1.5fr_auto] lg:items-end`}>
          <GuillocheWaves className="pointer-events-none absolute inset-0 size-full text-[#4d9bd6]/[0.12]" lines={18} />
          <div className="relative">
            <h2 className="t-2 text-white max-w-[24ch]">{title}</h2>
            {text && <p className="mt-3 text-white/70 max-w-[60ch] leading-relaxed">{text}</p>}
          </div>
          <div className="relative flex flex-wrap gap-3">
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
            <span className="size-2 rounded-[2px] bg-cobalt rotate-45 shrink-0" aria-hidden />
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
    <div className="mt-14 rounded-2xl bg-paper p-6 md:p-7 ring-1 ring-rule-2">
      <h3 className="font-sans text-base font-bold text-ink">Contact for queries on this policy</h3>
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
    <div className={`grid gap-x-8 gap-y-10 ${c}`}>
      {items.map((it) => (
        <div key={it.t} className="border-t-2 border-ink pt-5">
          {it.icon && <span className="text-cobalt block mb-3" aria-hidden>{it.icon}</span>}
          <h3 className="t-3">{it.t}</h3>
          <p className="mt-2 leading-relaxed text-[0.95rem]">{it.d}</p>
        </div>
      ))}
    </div>
  );
}
