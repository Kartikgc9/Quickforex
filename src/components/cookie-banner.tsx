"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Cookie, SlidersHorizontal } from "lucide-react";

type Consent = { a: boolean; m: boolean };

function save(c: Consent) {
  document.cookie = `qf_consent=${encodeURIComponent(JSON.stringify(c))}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
}

export function CookieBanner() {
  const [show, setShow] = useState(false);
  const [custom, setCustom] = useState(false);
  const [pref, setPref] = useState<Consent>({ a: false, m: false });

  useEffect(() => {
    if (!document.cookie.includes("qf_consent=")) setShow(true);
  }, []);
  if (!show) return null;

  const done = (c: Consent) => { save(c); setShow(false); };

  return (
    <div role="dialog" aria-label="Cookie preferences" className="fixed inset-x-3 bottom-3 z-[55] sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-[min(760px,calc(100vw-2rem))]">
      <div className="panel shadow-[0_20px_50px_-15px_rgb(11_31_51/0.35)] p-5">
        <div className="flex gap-4">
          <span className="hidden sm:grid place-items-center size-10 rounded-xl bg-paper text-ink shrink-0"><Cookie className="size-5" aria-hidden /></span>
          <div className="flex-1">
            <p className="text-sm leading-relaxed text-body">
              We use cookies to keep you signed in and, with your consent, to measure traffic and run remarketing campaigns under the Digital Personal Data Protection Act, 2023.{" "}
              <Link href="/cookie-policy" className="link">Read our Cookie Policy</Link>
            </p>
            {custom && (
              <div className="mt-4 grid gap-2 text-sm">
                <label className="flex items-center justify-between gap-4 rounded-lg bg-paper px-3 py-2.5"><span><strong className="text-ink">Strictly necessary</strong> · always on</span><input type="checkbox" checked disabled className="size-4 accent-[var(--color-cobalt)]" /></label>
                <label className="flex items-center justify-between gap-4 rounded-lg bg-paper px-3 py-2.5 cursor-pointer"><span><strong className="text-ink">Analytics</strong> · traffic measurement</span><input type="checkbox" checked={pref.a} onChange={(e) => setPref({ ...pref, a: e.target.checked })} className="size-4 accent-[var(--color-cobalt)]" /></label>
                <label className="flex items-center justify-between gap-4 rounded-lg bg-paper px-3 py-2.5 cursor-pointer"><span><strong className="text-ink">Advertising</strong> · remarketing</span><input type="checkbox" checked={pref.m} onChange={(e) => setPref({ ...pref, m: e.target.checked })} className="size-4 accent-[var(--color-cobalt)]" /></label>
              </div>
            )}
            <div className="mt-4 flex flex-wrap gap-2">
              {custom ? (
                <button className="btn btn-ghost btn-sm" onClick={() => done(pref)}>Save choices</button>
              ) : (
                <button className="btn btn-ghost btn-sm" onClick={() => setCustom(true)}><SlidersHorizontal className="size-4" aria-hidden />Customise</button>
              )}
              <button className="btn btn-ghost btn-sm" onClick={() => done({ a: false, m: false })}>Reject non-essential</button>
              <button className="btn btn-ink btn-sm" onClick={() => done({ a: true, m: true })}>Accept all</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
