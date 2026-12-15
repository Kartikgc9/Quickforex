import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Check } from "lucide-react";
import { clsx } from "clsx";
import { FlowLines } from "./decor";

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
      <span className="grid place-items-center size-10 rounded-[12px] bg-white ring-1 ring-black/[0.06] shadow-[0_1px_2px_rgb(10_26_58/0.06)]">
        <Image src="/brand/qf-logo-128.webp" alt="" width={34} height={34} priority />
      </span>
      <span className="leading-none">
        <span className={clsx("block font-display text-[1.15rem] font-bold tracking-[-0.03em]", light ? "text-white" : "text-ink")}>Quick Forex</span>
        <span className={clsx("block mt-1 text-[0.72rem]", light ? "text-white/55" : "text-muted")}>Foreign exchange support</span>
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

/**
 * Inner-page hero. Reference layout: title on the left, lede and actions on the right,
 * set on the open canvas. With an `aside`, the copy stacks left and the aside sits right.
 */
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
    <section className="relative overflow-hidden border-b border-rule-2">
      <div className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(180deg,#000_40%,transparent)]" aria-hidden>
        <FlowLines className="absolute inset-0 size-full opacity-80" />
        <div className="absolute -top-32 right-[-6%] h-[360px] w-[480px] rounded-full bg-cobalt/10 blur-[100px]" />
      </div>
      <div className="wrap relative pt-10 pb-14 md:pt-14 md:pb-20">
        {crumbs && <Crumbs items={crumbs} />}
        {aside ? (
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <div>
              {kicker && <p className="kicker mb-4">{kicker}</p>}
              <h1 className="t-1 max-w-[20ch]">{title}</h1>
              {lede && <p className="lede mt-5">{lede}</p>}
              {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
            </div>
            {aside}
          </div>
        ) : (
          <div className="grid gap-6 lg:gap-16 lg:grid-cols-[1.35fr_1fr] lg:items-end">
            <div>
              {kicker && <p className="kicker mb-4">{kicker}</p>}
              <h1 className="t-1 max-w-[20ch]">{title}</h1>
            </div>
            {(lede || children) && (
              <div className="lg:pb-1.5">
                {lede && <p className="lede">{lede}</p>}
                {children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * Section header. In wide containers (container query) the title sits left and the
 * lede right, as in the reference; in narrow columns it stacks.
 */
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
  if (center) {
    return (
      <div className={clsx("mb-12 md:mb-14 text-center mx-auto", className)}>
        {kicker && <p className="kicker mb-3">{kicker}</p>}
        <h2 className="t-2 max-w-[24ch] mx-auto">{title}</h2>
        {lede && <p className="lede mt-4 mx-auto">{lede}</p>}
      </div>
    );
  }
  return (
    <div className={clsx("@container mb-12 md:mb-14", className)}>
      <div className={clsx("grid gap-4", lede && "@3xl:grid-cols-[1.25fr_1fr] @3xl:gap-16 @3xl:items-end")}>
        <div>
          {kicker && <p className="kicker mb-3">{kicker}</p>}
          <h2 className="t-2 max-w-[22ch]">{title}</h2>
        </div>
        {lede && <p className="lede @3xl:pb-1">{lede}</p>}
      </div>
    </div>
  );
}

export function Checks({ items, className, tone = "cobalt" }: { items: React.ReactNode[]; className?: string; tone?: "cobalt" | "light" }) {
  return (
    <ul className={clsx("space-y-3", className)}>
      {items.map((it, i) => (
        <li key={i} className="flex gap-3 leading-relaxed">
          <span className={clsx("mt-[3px] grid place-items-center size-5 shrink-0 rounded-[6px]", tone === "light" ? "bg-white/12 text-white" : "bg-cobalt-wash text-cobalt")}>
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
    <span className={clsx("grid place-items-center size-11 shrink-0 rounded-[12px] bg-cobalt-wash text-cobalt ring-1 ring-inset ring-cobalt/10", className)} aria-hidden>
      {children}
    </span>
  );
}

export function Badge({ children, tone = "cobalt" }: { children: React.ReactNode; tone?: "cobalt" | "mint" | "marigold" }) {
  const map = { cobalt: "bg-cobalt-wash text-cobalt-deep", mint: "bg-mint-wash text-mint", marigold: "bg-marigold-wash text-[#123a8f]" };
  return <span className={clsx("inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-medium", map[tone])}>{children}</span>;
}

export function LiveDot() {
  return (
    <span className="relative flex size-2" aria-hidden>
      <span className="absolute inline-flex size-full animate-ping rounded-full bg-marigold opacity-60" />
      <span className="relative inline-flex size-2 rounded-full bg-marigold" />
    </span>
  );
}
