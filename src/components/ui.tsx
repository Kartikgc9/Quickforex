import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Check } from "lucide-react";
import { clsx } from "clsx";

export function Flag({ code, className }: { code: string; className?: string }) {
  return (
    <span
      className={clsx("fi fis inline-block shrink-0 rounded-full ring-1 ring-black/10", `fi-${code}`, className ?? "size-6")}
      aria-hidden
    />
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3 shrink-0" aria-label="Quick Forex home">
      <span className="grid place-items-center size-11 rounded-full bg-white ring-1 ring-black/5">
        <Image src="/brand/qf-logo-128.webp" alt="" width={40} height={40} priority />
      </span>
      <span className="leading-tight">
        <span className={clsx("block font-display text-[1.1rem] font-semibold tracking-tight", light ? "text-white" : "text-ink")}>Quick Forex</span>
        <span className={clsx("block text-[0.75rem]", light ? "text-white/60" : "text-muted")}>Foreign exchange support</span>
      </span>
    </Link>
  );
}

export function Crumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="size-3.5 opacity-60" aria-hidden />}
            {it.href ? (
              <Link href={it.href} className="hover:text-ink">{it.name}</Link>
            ) : (
              <span className="text-ink font-medium" aria-current="page">{it.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Standard inner-page hero. Left aligned, ruled bottom edge. */
export function PageHero({
  crumbs,
  kicker = "Foreign exchange · eligibility checked",
  title,
  lede,
  children,
  aside,
}: {
  crumbs?: { name: string; href?: string }[];
  kicker?: string | null;
  title: React.ReactNode;
  lede?: React.ReactNode;
  children?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <section className="relative border-b border-rule-2 bg-white">
      <div className="wrap pt-10 pb-14 md:pt-14 md:pb-20">
        {crumbs && <Crumbs items={crumbs} />}
        <div className={clsx("grid gap-10", aside && "lg:grid-cols-[1.25fr_1fr] lg:items-end")}>
          <div>
            {kicker && <p className="kicker mb-5">{kicker}</p>}
            <h1 className="t-1 max-w-[22ch]">{title}</h1>
            {lede && <p className="lede mt-5">{lede}</p>}
            {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
          </div>
          {aside}
        </div>
      </div>
    </section>
  );
}

export function SectionHead({
  kicker,
  title,
  lede,
  center = false,
  className,
}: {
  kicker?: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  center?: boolean;
  className?: string;
}) {
  return (
    <div className={clsx("mb-12 md:mb-14", center && "text-center mx-auto", className)}>
      {kicker && <p className="kicker mb-4">{kicker}</p>}
      <h2 className={clsx("t-2 max-w-[24ch]", center && "mx-auto")}>{title}</h2>
      {lede && <p className={clsx("lede mt-4", center && "mx-auto")}>{lede}</p>}
    </div>
  );
}

export function Checks({ items, className, tone = "cobalt" }: { items: React.ReactNode[]; className?: string; tone?: "cobalt" | "light" }) {
  return (
    <ul className={clsx("space-y-3", className)}>
      {items.map((it, i) => (
        <li key={i} className="flex gap-3 leading-relaxed">
          <span className={clsx("mt-[3px] grid place-items-center size-5 shrink-0 rounded-full", tone === "light" ? "bg-white/10 text-white" : "bg-cobalt-wash text-cobalt")}>
            <Check className="size-3" strokeWidth={3} aria-hidden />
          </span>
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

export function IconTile({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={clsx("grid place-items-center size-11 shrink-0 rounded-xl bg-cobalt-wash text-cobalt", className)} aria-hidden>
      {children}
    </span>
  );
}

export function Badge({ children, tone = "cobalt" }: { children: React.ReactNode; tone?: "cobalt" | "mint" | "marigold" }) {
  const map = { cobalt: "bg-cobalt-wash text-cobalt-deep", mint: "bg-mint-wash text-mint", marigold: "bg-marigold-wash text-[#8a5a0b]" };
  return <span className={clsx("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold", map[tone])}>{children}</span>;
}

export function LiveDot() {
  return (
    <span className="relative flex size-2" aria-hidden>
      <span className="absolute inline-flex size-full animate-ping rounded-full bg-marigold opacity-60" />
      <span className="relative inline-flex size-2 rounded-full bg-marigold" />
    </span>
  );
}
