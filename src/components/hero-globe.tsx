"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import land110 from "world-atlas/land-110m.json";

/**
 * Hero background: a dotted Earth (land sampled from Natural Earth 110m data) with
 * remittance corridors arcing out of New Delhi. Bright "packets" travel each corridor
 * and the destination pulses on arrival. Blue and white only.
 */

const HUB = { lat: 28.61, lon: 77.21 }; // New Delhi
const DESTS = [
  { lat: 40.71, lon: -74.0 }, // New York
  { lat: 51.51, lon: -0.13 }, // London
  { lat: 43.65, lon: -79.38 }, // Toronto
  { lat: -33.87, lon: 151.21 }, // Sydney
  { lat: 25.2, lon: 55.27 }, // Dubai
  { lat: 1.35, lon: 103.82 }, // Singapore
  { lat: 50.11, lon: 8.68 }, // Frankfurt
  { lat: 35.68, lon: 139.69 }, // Tokyo
  { lat: 37.77, lon: -122.42 }, // San Francisco
  { lat: 52.52, lon: 13.4 }, // Berlin
  { lat: -37.81, lon: 144.96 }, // Melbourne
  { lat: 13.75, lon: 100.5 }, // Bangkok
];

const R = 1;

function toVec(lat: number, lon: number, r = R) {
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lon + 180);
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
}

/** Rasterise land polygons to an equirectangular mask, then sample an even dot grid. */
function landDots(): Float32Array {
  const W = 720, H = 360;
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const ctx = c.getContext("2d", { willReadFrequently: true })!;
  const topo = land110 as unknown as Topology<{ land: GeometryCollection }>;
  const geo = feature(topo, topo.objects.land) as unknown as GeoJSON.FeatureCollection<GeoJSON.Polygon | GeoJSON.MultiPolygon>;
  ctx.fillStyle = "#fff";
  for (const f of geo.features) {
    const polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
    for (const poly of polys) {
      ctx.beginPath();
      for (const ring of poly) {
        ring.forEach(([lon, lat], i) => {
          const x = ((lon + 180) / 360) * W, y = ((90 - lat) / 180) * H;
          if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
        });
        ctx.closePath();
      }
      ctx.fill("evenodd");
    }
  }
  const px = ctx.getImageData(0, 0, W, H).data;
  const out: number[] = [];
  const step = 1.15; // degrees of latitude between rows
  for (let lat = -55; lat <= 80; lat += step) {
    const n = Math.max(1, Math.round((360 / step) * Math.cos(THREE.MathUtils.degToRad(lat))));
    for (let i = 0; i < n; i++) {
      const lon = -180 + (360 * i) / n;
      const x = Math.min(W - 1, Math.floor(((lon + 180) / 360) * W));
      const y = Math.min(H - 1, Math.floor(((90 - lat) / 180) * H));
      if (px[(y * W + x) * 4] > 128) {
        const v = toVec(lat, lon, R * 1.002);
        out.push(v.x, v.y, v.z);
      }
    }
  }
  return new Float32Array(out);
}

const dotVert = /* glsl */ `
  uniform float uSize; uniform float uPixelRatio;
  varying float vFacing;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vec3 n = normalize(normalMatrix * normalize(position));
    vFacing = dot(n, normalize(-mv.xyz));
    gl_PointSize = uSize * uPixelRatio * (3.2 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }`;
const dotFrag = /* glsl */ `
  uniform vec3 uColor; varying float vFacing;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.25, d) * smoothstep(-0.05, 0.45, vFacing);
    gl_FragColor = vec4(uColor, a * 0.9);
  }`;
const rimVert = /* glsl */ `
  varying vec3 vN; varying vec3 vV;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }`;
const haloFrag = /* glsl */ `
  uniform vec3 uColor; uniform float uAlpha;
  varying vec3 vN; varying vec3 vV;
  void main() {
    float d = -dot(vN, vV);               // 0 at the halo's outer edge, rising inward
    float band = smoothstep(0.0, 0.32, d) * (1.0 - smoothstep(0.32, 0.62, d));
    gl_FragColor = vec4(uColor, band * uAlpha);
  }`;
const rimFrag = /* glsl */ `
  uniform vec3 uColor; uniform float uPower; uniform float uAlpha;
  varying vec3 vN; varying vec3 vV;
  void main() {
    float f = pow(1.0 - max(dot(vN, vV), 0.0), uPower);
    gl_FragColor = vec4(uColor, f * uAlpha);
  }`;

export default function HeroGlobe({ className }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    } catch {
      return; // No WebGL: the section's CSS gradient remains as the background.
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.setAttribute("aria-hidden", "true");
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0, 4.4);

    const globe = new THREE.Group();
    globe.rotation.x = 0.32;
    scene.add(globe);
    const disposables: { dispose(): void }[] = [];
    const track = <T extends { dispose(): void }>(o: T) => (disposables.push(o), o);

    // Ocean body + atmosphere rim
    const sphereGeo = track(new THREE.SphereGeometry(R, 96, 96));
    const ocean = new THREE.Mesh(sphereGeo, track(new THREE.MeshBasicMaterial({ color: 0x061a4a, transparent: true, opacity: 0.85 })));
    globe.add(ocean);
    const rimMat = track(new THREE.ShaderMaterial({
      vertexShader: rimVert, fragmentShader: rimFrag, transparent: true, depthWrite: false,
      uniforms: { uColor: { value: new THREE.Color(0x6fa8ff) }, uPower: { value: 3.0 }, uAlpha: { value: 0.75 } },
    }));
    globe.add(new THREE.Mesh(sphereGeo, rimMat));
    const halo = new THREE.Mesh(track(new THREE.SphereGeometry(R * 1.14, 64, 64)), track(new THREE.ShaderMaterial({
      vertexShader: rimVert, fragmentShader: haloFrag, transparent: true, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending,
      uniforms: { uColor: { value: new THREE.Color(0x3f7cff) }, uAlpha: { value: 0.55 } },
    })));
    scene.add(halo);

    // Land dots
    const dotGeo = track(new THREE.BufferGeometry());
    dotGeo.setAttribute("position", new THREE.BufferAttribute(landDots(), 3));
    const dotMat = track(new THREE.ShaderMaterial({
      vertexShader: dotVert, fragmentShader: dotFrag, transparent: true, depthWrite: false,
      uniforms: { uSize: { value: 4.2 }, uPixelRatio: { value: dpr }, uColor: { value: new THREE.Color(0xcfe0ff) } },
    }));
    globe.add(new THREE.Points(dotGeo, dotMat));

    // Corridors: raised great-circle arcs with travelling packets
    const hub = toVec(HUB.lat, HUB.lon);
    const arcs = DESTS.map((d, i) => {
      const end = toVec(d.lat, d.lon);
      const lift = 1.06 + Math.min(hub.distanceTo(end), 1.7) * 0.13;
      const mid1 = hub.clone().lerp(end, 0.33).normalize().multiplyScalar(lift);
      const mid2 = hub.clone().lerp(end, 0.66).normalize().multiplyScalar(lift);
      const curve = new THREE.CubicBezierCurve3(hub, mid1, mid2, end);
      const pts = curve.getPoints(80);
      const lineGeo = track(new THREE.BufferGeometry().setFromPoints(pts));
      const line = new THREE.Line(lineGeo, track(new THREE.LineBasicMaterial({ color: 0x9cc3ff, transparent: true, opacity: 0.55, depthWrite: false })));
      globe.add(line);

      const TRAIL = 14;
      const trailGeo = track(new THREE.BufferGeometry());
      trailGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(TRAIL * 3), 3));
      const alphas = new Float32Array(TRAIL).map((_, k) => 1 - k / TRAIL);
      trailGeo.setAttribute("alpha", new THREE.BufferAttribute(alphas, 1));
      const trailMat = track(new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
        uniforms: { uPixelRatio: { value: dpr } },
        vertexShader: /* glsl */ `attribute float alpha; varying float vA; uniform float uPixelRatio;
          void main(){ vA = alpha; vec4 mv = modelViewMatrix * vec4(position,1.0);
          gl_PointSize = (3.0 + 10.0 * alpha) * uPixelRatio * (3.2 / -mv.z); gl_Position = projectionMatrix * mv; }`,
        fragmentShader: /* glsl */ `varying float vA; void main(){ float d = length(gl_PointCoord-0.5); if(d>0.5) discard;
          gl_FragColor = vec4(mix(vec3(0.45,0.66,1.0), vec3(1.0), vA), smoothstep(0.5,0.0,d) * vA); }`,
      }));
      const trail = new THREE.Points(trailGeo, trailMat);
      globe.add(trail);

      const ring = new THREE.Mesh(track(new THREE.RingGeometry(0.018, 0.026, 40)), track(new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false })));
      ring.position.copy(end.clone().multiplyScalar(1.004));
      ring.lookAt(end.clone().multiplyScalar(2));
      globe.add(ring);

      return { curve, trail, ring, TRAIL, offset: i / DESTS.length, speed: 0.16 + (i % 4) * 0.025 };
    });

    // Hub marker
    const hubDot = new THREE.Mesh(track(new THREE.CircleGeometry(0.022, 32)), track(new THREE.MeshBasicMaterial({ color: 0xffffff })));
    hubDot.position.copy(hub.clone().multiplyScalar(1.004));
    hubDot.lookAt(hub.clone().multiplyScalar(2));
    globe.add(hubDot);
    const hubRing = new THREE.Mesh(track(new THREE.RingGeometry(0.03, 0.036, 48)), track(new THREE.MeshBasicMaterial({ color: 0x9cc3ff, transparent: true, side: THREE.DoubleSide, depthWrite: false })));
    hubRing.position.copy(hubDot.position);
    hubRing.lookAt(hub.clone().multiplyScalar(2));
    globe.add(hubRing);

    // Face India towards the viewer (slightly left of centre) so the corridors fan out across the visible side.
    const baseY = -THREE.MathUtils.degToRad(HUB.lon + 90) - 0.25;
    globe.rotation.y = baseY;

    const tmp = new THREE.Vector3();
    const update = (t: number) => {
      // Slow sway rather than a full spin, so the hub never turns away.
      globe.rotation.y = baseY + Math.sin(t * 0.07) * 0.45;
      halo.rotation.copy(globe.rotation);
      for (const a of arcs) {
        const p = ((t * a.speed + a.offset) % 1.35); // pause beyond 1 before relaunch
        const pos = a.trail.geometry.getAttribute("position") as THREE.BufferAttribute;
        for (let k = 0; k < a.TRAIL; k++) {
          const u = THREE.MathUtils.clamp(p - k * 0.012, 0, 1);
          a.curve.getPoint(u, tmp);
          pos.setXYZ(k, tmp.x, tmp.y, tmp.z);
        }
        pos.needsUpdate = true;
        (a.trail.material as THREE.ShaderMaterial).visible = p < 1.1;
        const arrive = p >= 1 ? (p - 1) / 0.35 : -1;
        const m = a.ring.material as THREE.MeshBasicMaterial;
        if (arrive >= 0) { a.ring.scale.setScalar(1 + arrive * 2.6); m.opacity = 0.9 * (1 - arrive); }
        else m.opacity = 0;
      }
      const s = 1 + ((t * 0.8) % 1) * 1.8;
      hubRing.scale.setScalar(s);
      (hubRing.material as THREE.MeshBasicMaterial).opacity = 0.8 * (1 - (s - 1) / 1.8);
    };

    // Gentle pointer parallax
    const target = { x: 0, y: 0 };
    const onPointer = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target.x = ((e.clientX - r.left) / r.width - 0.5) * 0.25;
      target.y = ((e.clientY - r.top) / r.height - 0.5) * 0.15;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      camera.aspect = w / h;
      // Keep the globe a constant share of the shorter side
      camera.position.z = w < 768 ? 6.2 : 5.1;
      camera.updateProjectionMatrix();
      if (reduce) renderer.render(scene, camera);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    let raf = 0, visible = true, last = performance.now(), t = 6;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!visible || document.hidden) return;
      t += dt;
      globe.rotation.x += (0.32 + target.y - globe.rotation.x) * 0.04;
      camera.position.x += (target.x - camera.position.x) * 0.04;
      camera.lookAt(0, 0, 0);
      update(t);
      renderer.render(scene, camera);
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 });
    io.observe(el);

    if (reduce) {
      update(t);
      renderer.render(scene, camera);
    } else {
      raf = requestAnimationFrame(frame);
    }
    el.dataset.ready = "true";

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointer);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={host} className={className} aria-hidden />;
}
