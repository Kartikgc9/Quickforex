import Image from "next/image";
import { Orbit, Aura } from "./decor";

export function ForexCardArt({ last4 = "4242", label = "Forex Travel Card" }: { last4?: string; label?: string }) {
  return (
    <figure aria-label="Card illustration" className="relative mx-auto w-full max-w-[440px] aspect-[1.586] rounded-[22px] overflow-hidden text-white shadow-[0_40px_70px_-30px_rgb(20_20_20/0.6)] bg-[linear-gradient(135deg,#140a33_0%,#3b16b8_55%,#8f6bff_100%)]">
      <Aura className="absolute inset-0 size-full" />
      <Orbit className="absolute -right-16 -bottom-20 w-[300px]" />
      <div className="relative h-full p-6 flex flex-col justify-between">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <span className="grid place-items-center size-9 rounded-full bg-white"><Image src="/brand/qf-logo-128.webp" alt="" width={32} height={32} loading="eager" /></span>
            <span className="text-sm font-semibold">{label}</span>
          </div>
          <span className="text-xs text-white/70">Issuer-specific</span>
        </div>
        <div className="w-11 h-8 rounded-md bg-[linear-gradient(135deg,#f3d58d,#c99a3b)] ring-1 ring-black/10" aria-hidden />
        <div>
          <p className="tnum tracking-[0.18em] text-lg">•••• •••• •••• {last4}</p>
          <div className="mt-3 flex items-end justify-between">
            <div>
              <p className="text-[0.65rem] text-white/60">Cardholder</p>
              <p className="text-sm font-semibold">YOUR NAME</p>
            </div>
            <div className="flex gap-1.5 text-[0.7rem] font-semibold">
              {["USD", "EUR", "GBP"].map((c) => <span key={c} className="rounded-[10px] bg-white/15 px-2 py-0.5">{c}</span>)}
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}
