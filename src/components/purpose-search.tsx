"use client";
import { useState } from "react";
import { Search } from "lucide-react";
import { purposeCodes } from "@/lib/data";

export function PurposeSearch() {
  const [q, setQ] = useState("");
  const t = q.trim().toLowerCase();
  const list = t ? purposeCodes.filter(([c, l]) => c.toLowerCase().includes(t) || l.toLowerCase().includes(t)) : purposeCodes;
  return (
    <div>
      <label className="relative block max-w-xl">
        <span className="sr-only">Search purpose codes</span>
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-muted" aria-hidden />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search e.g. education, S1301, medical…" className="field h-14 pl-12 text-base" />
      </label>
      <p className="mt-4 text-sm text-muted" aria-live="polite">{list.length} of {purposeCodes.length} codes</p>
      {list.length ? (
        <ul className="mt-6 grid gap-px bg-rule-2 rounded-[20px] overflow-hidden ring-1 ring-rule-2 sm:grid-cols-2 lg:grid-cols-3">
          {list.map(([c, l]) => (
            <li key={c} className="bg-white px-5 py-4 flex items-baseline gap-4">
              <span className="font-display font-semibold text-cobalt tnum w-16 shrink-0">{c}</span>
              <span className="text-ink">{l}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 rounded-2xl bg-white p-6 ring-1 ring-rule-2">No code matches “{q}”. Try a broader word such as travel, education or services.</p>
      )}
    </div>
  );
}
