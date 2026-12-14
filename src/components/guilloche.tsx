// Banknote-style security linework, computed geometrically.

function round(n: number) {
  return Math.round(n * 10) / 10;
}

/** Interfering sine bands — used as a quiet backdrop in hero and dark sections. */
export function GuillocheWaves({
  className,
  lines = 22,
  width = 1440,
  height = 520,
  amp = 46,
  stroke = "currentColor",
}: {
  className?: string;
  lines?: number;
  width?: number;
  height?: number;
  amp?: number;
  stroke?: string;
}) {
  const paths: string[] = [];
  for (let i = 0; i < lines; i++) {
    const t = i / (lines - 1);
    const base = height * 0.18 + t * height * 0.64;
    const phase = t * Math.PI * 1.6;
    let d = "";
    for (let x = 0; x <= width; x += 12) {
      const k = x / width;
      const y =
        base +
        Math.sin(k * Math.PI * 3 + phase) * amp * (0.6 + 0.4 * Math.sin(k * Math.PI)) +
        Math.sin(k * Math.PI * 9 - phase * 2) * amp * 0.18;
      d += `${x === 0 ? "M" : "L"}${round(x)} ${round(y)}`;
    }
    paths.push(d);
  }
  return (
    <svg className={className} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" aria-hidden fill="none">
      {paths.map((d, i) => (
        <path key={i} d={d} stroke={stroke} strokeWidth={0.9} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}

/** Hypotrochoid rosette, the classic engraved seal. */
export function GuillocheRosette({
  className,
  size = 400,
  R = 150,
  r = 52,
  d = 96,
  rings = 4,
  stroke = "currentColor",
}: {
  className?: string;
  size?: number;
  R?: number;
  r?: number;
  d?: number;
  rings?: number;
  stroke?: string;
}) {
  const c = size / 2;
  const paths: string[] = [];
  for (let ring = 0; ring < rings; ring++) {
    const scale = 1 - ring * 0.12;
    const dd = d * (1 - ring * 0.08);
    let p = "";
    const steps = 1400;
    const turns = r / gcd(R, r);
    for (let s = 0; s <= steps; s++) {
      const t = (s / steps) * Math.PI * 2 * turns;
      const x = ((R - r) * Math.cos(t) + dd * Math.cos(((R - r) / r) * t)) * scale * 0.82;
      const y = ((R - r) * Math.sin(t) - dd * Math.sin(((R - r) / r) * t)) * scale * 0.82;
      p += `${s === 0 ? "M" : "L"}${round(c + x)} ${round(c + y)}`;
    }
    paths.push(p);
  }
  return (
    <svg className={className} viewBox={`0 0 ${size} ${size}`} aria-hidden fill="none">
      {paths.map((p, i) => (
        <path key={i} d={p} stroke={stroke} strokeWidth={0.6} opacity={1 - i * 0.18} />
      ))}
    </svg>
  );
}

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}
