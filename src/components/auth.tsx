"use client";
import Link from "next/link";
import { useState } from "react";
import { User, Building2, ArrowRight, LockKeyhole } from "lucide-react";
import { clsx } from "clsx";
import { GuillocheRosette } from "./guilloche";

function Google() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 01-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0012 24z" />
      <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 010-4.6V6.6H1.3a12 12 0 000 10.8l4-3.1z" />
      <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 001.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9z" />
    </svg>
  );
}

export function AuthCard({ mode }: { mode: "login" | "signup" }) {
  const [msg, setMsg] = useState("");
  return (
    <section className="py-12 md:py-20">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1fr] items-center">
        <div className="hidden lg:block relative h-full min-h-[520px] rounded-[28px] overflow-hidden bg-ink p-10 text-white/75">
          <GuillocheRosette className="absolute -right-20 -bottom-20 w-[520px] text-[#4d9bd6]/25" />
          <LockKeyhole className="size-6 text-marigold" aria-hidden />
          <p className="mt-6 font-display text-3xl font-semibold text-white max-w-[16ch] leading-tight">Rates, locks and transfer status in one account.</p>
          <p className="mt-4 max-w-[40ch] leading-relaxed">Product access remains subject to current eligibility, authorisation scope and operational readiness.</p>
        </div>
        <div className="w-full max-w-md mx-auto">
          <h1 className="t-1">{mode === "login" ? "Welcome back" : "Create your passport"}</h1>
          <p className="mt-3 text-muted">{mode === "login" ? "Sign in to send money, lock rates and track your QF Passport." : "Create an account · fees and eligibility shown before any available booking."}</p>
          <div className="mt-8 grid grid-cols-2 rounded-full bg-paper-2 p-1" role="tablist">
            <Link href="/login" role="tab" aria-selected={mode === "login"} className={clsx("text-center rounded-full py-2.5 text-sm font-semibold", mode === "login" ? "bg-white text-ink shadow-sm" : "text-muted")}>Sign in</Link>
            <Link href="/signup" role="tab" aria-selected={mode === "signup"} className={clsx("text-center rounded-full py-2.5 text-sm font-semibold", mode === "signup" ? "bg-white text-ink shadow-sm" : "text-muted")}>Create account</Link>
          </div>
          {mode === "login" ? (
            <form className="mt-8 grid gap-4" onSubmit={(e) => { e.preventDefault(); setMsg("Account sign-in is not connected in this build. Contact support to access your account."); }}>
              <div><label htmlFor="em" className="label">Email</label><input id="em" type="email" required placeholder="you@example.com" className="field" autoComplete="email" /></div>
              <div>
                <div className="flex justify-between"><label htmlFor="pw" className="label">Password</label><Link href="/forgot-password" className="link text-sm">Forgot password?</Link></div>
                <input id="pw" type="password" required placeholder="Your password" className="field" autoComplete="current-password" />
              </div>
              <button className="btn btn-primary w-full mt-2">Sign in</button>
            </form>
          ) : (
            <div className="mt-8 grid gap-3">
              {[[User, "Individual", "Travel, education, medical, family."], [Building2, "Company", "Bulk forex, vendor payments."]].map(([Icon, t, d]) => {
                const I = Icon as typeof User;
                return (
                  <button key={t as string} onClick={() => setMsg("Account creation is not connected in this build. Contact support to open an account.")} className="group flex items-center gap-4 rounded-2xl bg-white p-5 ring-1 ring-rule hover:ring-ink text-left transition">
                    <span className="grid place-items-center size-11 rounded-xl bg-cobalt-wash text-cobalt"><I className="size-5" aria-hidden /></span>
                    <span className="flex-1"><span className="block font-semibold text-ink">{t as string}</span><span className="block text-sm text-muted">{d as string}</span></span>
                    <span className="flex items-center gap-1 text-sm font-semibold text-cobalt">Continue<ArrowRight className="size-4" aria-hidden /></span>
                  </button>
                );
              })}
            </div>
          )}
          <div className="my-6 flex items-center gap-4 text-sm text-muted"><span className="h-px flex-1 bg-rule" />or<span className="h-px flex-1 bg-rule" /></div>
          <button onClick={() => setMsg("Google sign-in is not connected in this build.")} className="btn btn-ghost w-full"><Google />Continue with Google</button>
          {msg && <p role="status" className="mt-4 rounded-xl bg-marigold-wash p-3 text-sm text-[#5c3d06]">{msg}</p>}
          <p className="mt-6 text-xs text-muted text-center">Encrypted session · 7-day sign-in · FEMA &amp; RBI compliant.</p>
          <p className="mt-1 text-xs text-muted text-center">By continuing you agree to our <Link href="/terms" className="underline">Terms</Link> &amp; <Link href="/privacy" className="underline">Privacy Policy</Link>.</p>
        </div>
      </div>
    </section>
  );
}
