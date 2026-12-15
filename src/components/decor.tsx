import { clsx } from "clsx";

/**
 * Backdrop for dark and violet surfaces: a masked dot grid with a soft violet bloom.
 * Pure CSS, no imagery. Extra props are accepted for call-site compatibility.
 */
export function Aura({ className, tone = "violet" }: { className?: string; tone?: "violet" | "plain"; lines?: number; amp?: number }) {
  return (
    <div className={clsx("pointer-events-none", className)} aria-hidden>
      <div className="absolute inset-0 dotgrid [mask-image:radial-gradient(70%_80%_at_50%_0%,#000,transparent_75%)]" />
      {tone === "violet" && (
        <>
          <div className="absolute -top-1/3 right-[-10%] h-[85%] w-[60%] rounded-full bg-[#5b8cff]/30 blur-[110px]" />
          <div className="absolute -bottom-1/2 left-1/2 h-[90%] w-[80%] -translate-x-1/2 rounded-full bg-[#1f5eff]/35 blur-[120px]" />
        </>
      )}
    </div>
  );
}

/** Concentric violet arcs, the "planet edge" device from the reference. Sized by className width. */
export function Orbit({ className }: { className?: string; lines?: number }) {
  const rings = [0, 1, 2, 3, 4, 5];
  return (
    <svg viewBox="0 0 600 600" className={clsx("pointer-events-none aspect-square", className)} aria-hidden fill="none">
      <defs>
        <linearGradient id="orbit-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".9" />
          <stop offset=".35" stopColor="#5b8cff" stopOpacity=".8" />
          <stop offset=".7" stopColor="#1f5eff" stopOpacity=".5" />
          <stop offset="1" stopColor="#9fc2ff" stopOpacity=".25" />
        </linearGradient>
        <radialGradient id="orbit-fill" cx=".5" cy=".5" r=".5">
          <stop offset=".55" stopColor="#1f5eff" stopOpacity="0" />
          <stop offset="1" stopColor="#1f5eff" stopOpacity=".28" />
        </radialGradient>
      </defs>
      <circle cx="300" cy="300" r="290" fill="url(#orbit-fill)" />
      {rings.map((i) => (
        <circle key={i} cx="300" cy="300" r={290 - i * 34} stroke="url(#orbit-g)" strokeWidth={i === 0 ? 1.6 : 1} strokeOpacity={1 - i * 0.14} strokeDasharray={i % 2 ? "2 7" : undefined} />
      ))}
      <circle cx="300" cy="10" r="4" fill="#fff" />
      <circle cx="505" cy="95" r="3" fill="#9dbcff" />
    </svg>
  );
}

/** A smooth "rate line" with soft vertical bars, for violet call-to-action bands. */
export function RateLine({ className }: { className?: string }) {
  const d = "M0 300 C 60 300, 80 230, 130 232 S 200 330, 250 318 S 320 220, 380 238 S 470 270, 520 262 S 610 280, 660 250 S 740 120, 800 80 S 860 190, 900 210 S 960 170, 1000 150";
  return (
    <svg viewBox="0 0 1000 360" preserveAspectRatio="none" className={clsx("pointer-events-none", className)} aria-hidden fill="none">
      <defs>
        <linearGradient id="rl-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".16" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="rl-bar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="1" stopColor="#ffffff" stopOpacity=".09" />
        </linearGradient>
      </defs>
      {Array.from({ length: 25 }, (_, i) => (
        <rect key={i} x={i * 41 + 8} y="60" width="14" height="300" fill="url(#rl-bar)" />
      ))}
      <path d={`${d} L 1000 360 L 0 360 Z`} fill="url(#rl-fill)" />
      <path d={d} stroke="#fff" strokeOpacity=".75" strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/**
 * Faded flow lines for light heroes: a family of long curves that converge toward the
 * right, like routes gathering into one rail, over a hairline grid. Pure SVG, static.
 */
export function FlowLines({ className }: { className?: string }) {
  const W = 1440, H = 820, N = 22;
  const paths = Array.from({ length: N }, (_, i) => {
    const t = i / (N - 1); // 0..1
    const y0 = -60 + t * (H + 120);           // spread on the left
    const y1 = 250 + (t - 0.5) * 140;         // gathered on the right
    const c1 = y0 + (t - 0.5) * 60;
    const c2 = y1 - (t - 0.5) * 220;
    return { d: `M -40 ${y0.toFixed(1)} C 420 ${c1.toFixed(1)}, 860 ${c2.toFixed(1)}, ${W + 40} ${y1.toFixed(1)}`, o: 0.35 + 0.65 * Math.sin(Math.PI * t) };
  });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className={clsx("pointer-events-none", className)} aria-hidden fill="none">
      <defs>
        <linearGradient id="flow-g" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1f5eff" stopOpacity="0" />
          <stop offset=".35" stopColor="#1f5eff" stopOpacity=".55" />
          <stop offset="1" stopColor="#5b8cff" stopOpacity=".2" />
        </linearGradient>
        <pattern id="flow-grid" width="80" height="80" patternUnits="userSpaceOnUse">
          <path d="M 80 0 L 0 0 0 80" stroke="#1f5eff" strokeOpacity=".07" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width={W} height={H} fill="url(#flow-grid)" />
      {paths.map((p, i) => (
        <path key={i} d={p.d} stroke="url(#flow-g)" strokeWidth={i % 5 === 2 ? 1.4 : 0.9} strokeOpacity={p.o * 0.5} strokeDasharray={i % 4 === 1 ? "2 6" : undefined} />
      ))}
    </svg>
  );
}
