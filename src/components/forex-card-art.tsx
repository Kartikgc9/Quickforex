import Image from "next/image";

/**
 * A physical-looking prepaid card: matte face, real EMV chip, contactless mark,
 * embossed holder line. Everything is sized in container units (cqw) so the same
 * card renders at 440px in a hero and at 200px inside a persona scene.
 */

type Tone = "night" | "frost";

const faces: Record<Tone, { face: string; text: string; soft: string; emboss: string }> = {
  night: {
    face: "linear-gradient(158deg,#16306f 0%,#0c1f4f 46%,#081738 100%)",
    text: "#f3f6fc",
    soft: "rgb(222 231 247 / 0.62)",
    emboss: "0 1px 0 rgb(0 0 0 / 0.45), 0 -1px 0 rgb(255 255 255 / 0.14)",
  },
  frost: {
    face: "linear-gradient(158deg,#fbfcfe 0%,#eef2f9 55%,#dfe6f2 100%)",
    text: "#0a1a3a",
    soft: "rgb(10 26 58 / 0.55)",
    emboss: "0 1px 0 rgb(255 255 255 / 0.9), 0 -1px 0 rgb(10 26 58 / 0.12)",
  },
};

function Chip() {
  return (
    <svg viewBox="0 0 40 30" className="block w-full h-auto" aria-hidden>
      <defs>
        <linearGradient id="qf-chip" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#eef2f8" />
          <stop offset="0.45" stopColor="#c3ccda" />
          <stop offset="1" stopColor="#e4e9f1" />
        </linearGradient>
      </defs>
      <rect x="0.5" y="0.5" width="39" height="29" rx="5" fill="url(#qf-chip)" stroke="#9aa6b9" strokeWidth="0.6" />
      <g fill="none" stroke="#8f9bb0" strokeWidth="0.7">
        <rect x="14" y="8.5" width="12" height="13" rx="2.5" />
        <path d="M0.5 10.5H14M0.5 19.5H14M26 10.5H39.5M26 19.5H39.5M20 0.5V8.5M20 21.5V29.5" />
      </g>
    </svg>
  );
}

function Contactless({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.9" strokeLinecap="round" className="block w-full h-auto" aria-hidden>
      <path d="M7 9a5 5 0 0 1 0 6" />
      <path d="M10.5 6.5a9 9 0 0 1 0 11" />
      <path d="M14 4a13 13 0 0 1 0 16" />
      <path d="M17.5 1.75a17 17 0 0 1 0 20.5" />
    </svg>
  );
}

export function ForexCardArt({
  last4 = "4242",
  label = "Forex Travel Card",
  tone = "night",
  className = "",
  decorative = false,
}: {
  last4?: string;
  label?: string;
  tone?: Tone;
  className?: string;
  decorative?: boolean;
}) {
  const t = faces[tone];
  return (
    <figure
      aria-label={decorative ? undefined : `${label} illustration`}
      aria-hidden={decorative || undefined}
      className={`relative mx-auto w-full max-w-[440px] aspect-[1.586] @container ${className}`}
    >
      <div
        className="absolute inset-0 overflow-hidden rounded-[4.2cqw]"
        style={{
          background: t.face,
          color: t.text,
          boxShadow:
            tone === "night"
              ? "inset 0 1px 0 rgb(255 255 255 / 0.16), inset 0 -1px 0 rgb(0 0 0 / 0.35), 0 1px 2px rgb(4 18 51 / 0.2), 0 14px 28px -12px rgb(4 18 51 / 0.45), 0 44px 70px -34px rgb(4 18 51 / 0.55)"
              : "inset 0 1px 0 rgb(255 255 255), inset 0 0 0 1px rgb(10 26 58 / 0.07), 0 1px 2px rgb(10 26 58 / 0.08), 0 14px 28px -14px rgb(10 26 58 / 0.25)",
        }}
      >
        {/* matte grain (dark face only) + one soft light falling from the top-left edge */}
        {tone === "night" && <div className="card-grain absolute inset-0 opacity-[0.22] mix-blend-overlay" aria-hidden />}
        {/* the seal, debossed large into the face */}
        <Image
          src="/brand/qf-logo-128.webp"
          alt=""
          width={128}
          height={128}
          aria-hidden
          className={`pointer-events-none absolute -right-[14cqw] top-[6cqw] size-[68cqw] rounded-full grayscale ${tone === "night" ? "opacity-[0.055] mix-blend-screen" : "opacity-[0.06] mix-blend-multiply"}`}
        />
        <div className="absolute inset-0 bg-[radial-gradient(120%_85%_at_0%_0%,rgb(255_255_255/0.10),transparent_55%)]" aria-hidden />

        <div className="relative flex h-full flex-col p-[6.5cqw]">
          <div className="flex items-center justify-between">
            <div className="flex min-w-0 items-center gap-[2.4cqw]">
              <span className="grid shrink-0 place-items-center size-[8.4cqw] rounded-full bg-white shadow-[0_0_0_1px_rgb(10_26_58/0.08)]">
                <Image src="/brand/qf-logo-128.webp" alt="" width={64} height={64} className="size-[7.6cqw]" />
              </span>
              <span className="text-[3.9cqw] font-semibold tracking-[-0.01em] leading-none">{label}</span>
            </div>
            <span className="w-[5.4cqw] shrink-0"><Contactless color={t.soft} /></span>
          </div>

          <span className="mt-[9cqw] w-[11.5cqw]"><Chip /></span>

          <div className="mt-auto flex items-end justify-between gap-[3cqw]">
            <div className="min-w-0" style={{ textShadow: t.emboss }}>
              <p className="tnum text-[3.6cqw] tracking-[0.16em] leading-none" style={{ color: t.soft }}>•••• {last4}</p>
              <p className="mt-[2.4cqw] text-[3.9cqw] font-medium tracking-[0.12em] leading-none">YOUR NAME</p>
            </div>
            <div className="text-right leading-none">
              <p className="text-[2.6cqw]" style={{ color: t.soft }}>Issuer-specific</p>
              <p className="mt-[1.8cqw] flex justify-end gap-[2.2cqw] text-[3.1cqw] font-semibold tracking-[0.04em]">
                <span>USD</span><span>EUR</span><span>GBP</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}
