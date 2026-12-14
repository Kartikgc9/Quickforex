"use client";
import { useMemo, useState } from "react";
import { Phone, MapPin } from "lucide-react";
import { clsx } from "clsx";
import { branches } from "@/lib/data";
import { site, wa } from "@/lib/site";

export function BranchList({ filter = true }: { filter?: boolean }) {
  const states = useMemo(() => {
    const m = new Map<string, number>();
    branches.forEach((b) => m.set(b.state, (m.get(b.state) ?? 0) + 1));
    return [...m.entries()];
  }, []);
  const [s, setS] = useState<string | null>(null);
  const list = s ? branches.filter((b) => b.state === s) : branches;

  return (
    <div>
      {filter && (
        <div className="flex flex-wrap items-center gap-2 mb-8" role="group" aria-label="Filter by state">
          <span className="text-sm font-semibold text-muted mr-1">Filter:</span>
          {[[null, `All (${branches.length})`] as const, ...states.map(([st, n]) => [st, `${st} (${n})`] as const)].map(([v, l]) => (
            <button key={l} onClick={() => setS(v)} aria-pressed={s === v} className={clsx("rounded-[10px] px-3.5 py-2 text-sm font-semibold ring-1 transition", s === v ? "bg-ink text-white ring-ink" : "bg-white text-ink ring-rule hover:ring-ink")}>{l}</button>
          ))}
        </div>
      )}
      <ul className="grid gap-4 md:grid-cols-2">
        {list.map((b) => (
          <li key={b.no} className="panel p-6 flex flex-col">
            <p className="text-sm text-muted tnum">Branch {b.no} · {b.state}</p>
            <h3 className="t-3 mt-1.5">{b.name}</h3>
            <p className="mt-3 leading-relaxed text-[0.95rem]">{b.address}</p>
            <div className="mt-auto pt-6 flex flex-wrap gap-2">
              <a href={site.phoneHref} className="btn btn-ghost btn-sm"><Phone className="size-4" aria-hidden />Call</a>
              <a href={wa(`Hi, I'd like to visit your ${b.name} branch for a forex enquiry. Could you confirm timing and the best person to meet?`)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">WhatsApp</a>
              <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.address)}`} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm"><MapPin className="size-4" aria-hidden />Map</a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
