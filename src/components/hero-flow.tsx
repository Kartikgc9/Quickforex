"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useRates } from "./rates-provider";
import { Flag } from "./ui";
import { CURRENCIES, buyRate, num, type Ccy } from "@/lib/rates";

/**
 * "Exchange lens": particle streams leave a single INR source, swell through a lens
 * (the conversion), then gather into one endpoint per currency. Each endpoint carries
 * its live customer rate. Blue and white only.
 */

const TARGETS: Ccy[] = ["USD", "EUR", "GBP", "AED", "CAD", "AUD"];
// Shared layout, in normalised [0..1] box space, used by both WebGL and the HTML chips.
const SRC = { x: 0.1, y: 0.5 };
const DST_X = 0.74;
const targetY = (i: number) => 0.16 + (i * 0.68) / (TARGETS.length - 1);

const LANES_PER_TARGET = 5;
const PARTICLES_PER_LANE = 26;

export default function HeroFlow({ className }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const { mid } = useRates();

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    } catch {
      return; // No WebGL: the static gradient and chips remain.
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.className = "absolute inset-0 size-full";
    el.prepend(renderer.domElement);

    const scene = new THREE.Scene();
    // Orthographic camera mapped 1:1 to the normalised box: x,y in [0,1], y up.
    const camera = new THREE.OrthographicCamera(0, 1, 1, 0, -1, 1);
    const disposables: { dispose(): void }[] = [];
    const track = <T extends { dispose(): void }>(o: T) => (disposables.push(o), o);

    // Lane geometry: source -> lens -> target, as a function of u in [0,1].
    type Lane = { t: number; spread: number; phase: number; speed: number };
    const lanes: Lane[] = [];
    TARGETS.forEach((_, ti) => {
      for (let k = 0; k < LANES_PER_TARGET; k++) {
        const o = (k / (LANES_PER_TARGET - 1)) * 2 - 1; // -1..1 within the bundle
        lanes.push({ t: ti, spread: o, phase: Math.random(), speed: 0.07 + Math.random() * 0.05 });
      }
    });
    let aspect = 1;
    const smooth = (a: number) => a * a * (3 - 2 * a);
    const lanePoint = (l: Lane, u: number, time: number, out: THREE.Vector3) => {
      const ty = targetY(l.t);
      const e = smooth(THREE.MathUtils.clamp((u - 0.18) / 0.72, 0, 1));
      // Lens: lanes fan out by bundle and by position within the bundle, peaking mid-way.
      const lens = Math.sin(Math.PI * Math.min(u / 0.9, 1));
      const bundle = (ty - 0.5) * 0.55 * lens;
      const inner = l.spread * 0.035 * lens * (1 - e * 0.85);
      const wobble = Math.sin(u * 9 + time * 1.3 + l.t * 1.7 + l.spread * 2) * 0.006 * lens;
      const y = SRC.y * (1 - e) + ty * e + bundle * (1 - e) + inner + wobble;
      out.set(SRC.x + (DST_X - SRC.x) * u, y, 0);
      return out;
    };

    // Faint guide lines for each lane
    const SEG = 90;
    const guideGeo = track(new THREE.BufferGeometry());
    const guidePos = new Float32Array(lanes.length * SEG * 2 * 3);
    guideGeo.setAttribute("position", new THREE.BufferAttribute(guidePos, 3));
    const guides = new THREE.LineSegments(guideGeo, track(new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.14 })));
    scene.add(guides);

    // Particles
    const COUNT = lanes.length * PARTICLES_PER_LANE;
    const pGeo = track(new THREE.BufferGeometry());
    const pPos = new Float32Array(COUNT * 3);
    const pAlpha = new Float32Array(COUNT);
    const pSize = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) pSize[i] = 1.5 + Math.random() * 2.5;
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    pGeo.setAttribute("alpha", new THREE.BufferAttribute(pAlpha, 1));
    pGeo.setAttribute("size", new THREE.BufferAttribute(pSize, 1));
    const pMat = track(new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uPixelRatio: { value: dpr } },
      vertexShader: /* glsl */ `attribute float alpha; attribute float size; varying float vA; uniform float uPixelRatio;
        void main(){ vA = alpha; gl_PointSize = size * uPixelRatio; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: /* glsl */ `varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard;
        gl_FragColor = vec4(mix(vec3(0.72,0.82,1.0), vec3(1.0), vA), smoothstep(0.5, 0.05, d) * vA); }`,
    }));
    scene.add(new THREE.Points(pGeo, pMat));

    // Soft glows at the source and each destination
    const glowMat = track(new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uPulse: { value: 0 } },
      vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: /* glsl */ `varying vec2 vUv; uniform float uPulse; void main(){ float d = length(vUv - 0.5) * 2.0;
        float a = smoothstep(1.0, 0.0, d); gl_FragColor = vec4(1.0, 1.0, 1.0, a * a * (0.35 + 0.15 * uPulse)); }`,
    }));
    const glowGeo = track(new THREE.PlaneGeometry(1, 1));
    const glows = [{ x: SRC.x, y: SRC.y, s: 0.22 }, ...TARGETS.map((_, i) => ({ x: DST_X, y: targetY(i), s: 0.11 }))].map((g) => {
      const m = new THREE.Mesh(glowGeo, glowMat);
      m.position.set(g.x, g.y, 0);
      scene.add(m);
      return { m, s: g.s };
    });

    const v = new THREE.Vector3();
    const draw = (time: number) => {
      // guides
      let gi = 0;
      for (const l of lanes) {
        for (let s = 0; s < SEG; s++) {
          lanePoint(l, s / SEG, time, v); guidePos[gi++] = v.x; guidePos[gi++] = v.y; guidePos[gi++] = 0;
          lanePoint(l, (s + 1) / SEG, time, v); guidePos[gi++] = v.x; guidePos[gi++] = v.y; guidePos[gi++] = 0;
        }
      }
      guideGeo.attributes.position.needsUpdate = true;
      // particles
      let pi = 0;
      for (const l of lanes) {
        for (let k = 0; k < PARTICLES_PER_LANE; k++) {
          const u = (l.phase + k / PARTICLES_PER_LANE + time * l.speed) % 1;
          lanePoint(l, u, time, v);
          pPos[pi * 3] = v.x; pPos[pi * 3 + 1] = v.y; pPos[pi * 3 + 2] = 0;
          pAlpha[pi] = Math.sin(Math.PI * u) ** 0.6 * (0.35 + 0.65 * ((k * 7) % 5) / 4);
          pi++;
        }
      }
      pGeo.attributes.position.needsUpdate = true;
      pGeo.attributes.alpha.needsUpdate = true;
      glowMat.uniforms.uPulse.value = 0.5 + 0.5 * Math.sin(time * 2.2);
      // glows are round in screen space
      for (const g of glows) g.m.scale.set(g.s / aspect, g.s, 1);
      renderer.render(scene, camera);
    };

    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight;
      if (!w || !h) return;
      aspect = w / h;
      renderer.setSize(w, h, false);
      if (reduce) draw(4);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    let raf = 0, visible = true, last = performance.now(), time = 4;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!visible || document.hidden) return;
      time += dt;
      draw(time);
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(el);
    if (reduce) draw(time); else raf = requestAnimationFrame(frame);
    el.dataset.ready = "true";

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div ref={host} className={className}>
      {/* Source */}
      <span className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 rounded-full bg-white/95 py-1 pl-1 pr-2.5 text-xs font-semibold text-ink shadow-[0_6px_20px_-6px_rgb(4_18_51/0.5)]" style={{ left: `${SRC.x * 100}%`, top: `${(1 - SRC.y) * 100}%` }}>
        <Flag code="in" className="size-5" />INR
      </span>
      {/* Destinations with live customer rates */}
      {TARGETS.map((c, i) => (
        <span key={c} className="absolute -translate-y-1/2 flex items-center gap-1.5 rounded-full bg-white/95 py-1 pl-1 pr-2.5 text-xs text-ink shadow-[0_6px_20px_-6px_rgb(4_18_51/0.5)] tnum" style={{ left: `calc(${DST_X * 100}% + 10px)`, top: `${(1 - targetY(i)) * 100}%` }}>
          <Flag code={CURRENCIES[c].flag} className="size-5" />
          <span className="font-semibold">{c}</span>
          <span className="hidden sm:inline text-muted">₹{num(buyRate(mid[c]))}</span>
        </span>
      ))}
    </div>
  );
}
