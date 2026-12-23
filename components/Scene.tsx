"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";

const N = 13;
type Shape = [number, number, number, number, number, number, number];
type Block = { obj: THREE.Object3D; intro: number };

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => {
  t = clamp(t, 0, 1);
  return t * t * (3 - 2 * t);
};

/* per-theme colours for the parts that are not the signal orange */
const PALETTE = {
  dark: { ink: 0x2c3843, bar: 0xd3dce2, link: 0x8797a3, sky: 0xdfe8ee, ground: 0x1b232a },
  light: { ink: 0x161c22, bar: 0x9aa6ae, link: 0x3a444c, sky: 0xffffff, ground: 0x8a9399 },
} as const;

function slabGeometry() {
  const w = 1.6, h = 1.05, r = 0.16, x = -w / 2, y = -h / 2;
  const s = new THREE.Shape();
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  const g = new THREE.ExtrudeGeometry(s, {
    depth: 0.42, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 3, curveSegments: 8,
  });
  g.translate(0, 0, -0.21);
  return g;
}

export default function Scene() {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = wrap.current;
    if (!host) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ac = new AbortController();
    const sheets = Array.from(document.querySelectorAll<HTMLElement>("[data-sheet]"));
    const ruler = document.getElementById("rulerMark");
    const rulerRead = document.getElementById("rulerRead");
    const skewEl = document.getElementById("skew");

    let wf = 1;
    let raf = 0;
    let running = true;
    const mouse = { x: 0, y: 0 };
    let spin = 0, lastY = window.scrollY, vel = 0, skewCur = 0;

    /* canvas is created here so React strict mode can mount and unmount it cleanly */
    const canvas = document.createElement("canvas");
    canvas.id = "gl";
    canvas.setAttribute("aria-hidden", "true");
    host.appendChild(canvas);

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      canvas.style.display = "none";
    }

    const blocks: Block[] = [];
    const links: THREE.Mesh[] = [];
    const starts: number[][] = [];
    for (let q = 0; q < N; q++) {
      starts.push([
        (Math.random() - 0.5) * 34, (Math.random() - 0.5) * 24, (Math.random() - 0.2) * 18 - 4,
        Math.random() * 6 - 3, Math.random() * 6 - 3, Math.random() * 6 - 3,
      ]);
    }

    function shapeAt(k: number, i: number): Shape {
      const t = i / (N - 1);
      const f = wf;
      let a: number;
      switch (k) {
        case 0:
          a = t * Math.PI * 2.2;
          return [(4.6 + Math.sin(a) * 1.7) * f, (0.5 - t) * 9.4, Math.cos(a) * 1.5, 0.25, a * 0.9, Math.sin(a) * 0.25, 1];
        case 1:
          return [(t - 0.5) * 17.5 * Math.max(f, 0.55), -4.05, 0, 0, 0, 0, 0.5];
        case 2:
          a = t * Math.PI * 3.4;
          return [(6.2 + Math.cos(a) * 1.9) * f, (0.5 - t) * 8.4, Math.sin(a) * 1.9, 0, -a + Math.PI / 2, 0, 0.8];
        case 3:
          a = t * Math.PI * 2;
          return [(-5.4 + Math.cos(a) * 2.8) * f, Math.sin(a) * 2.8, Math.sin(a * 2) * 0.6, 0, 0.3, a + Math.PI / 2, 0.85];
        default:
          return [(5.8 + Math.sin(i * 1.7) * 0.12) * f, -4.3 + i * 0.66, 0, 0, Math.sin(i * 0.9) * 0.35, 0, 0.6];
      }
    }

    // function getF() {
    //   const vh = window.innerHeight;
    //   let f = 0;
    //   for (let s = 1; s < sheets.length; s++) {
    //     f += smooth((vh - sheets[s].getBoundingClientRect().top) / (vh * 0.85));
    //   }
    //   return f;
    // }

    // Replace getF() with a scroll-progress-aware calculation that still respects pinned sections:
    function getF() {
      const vh = window.innerHeight;
      const docMax = Math.max(1, document.documentElement.scrollHeight - vh);
      const progress = clamp(window.scrollY / docMax, 0, 1);
      // Maps 0..1 across 4 transitions (5 sheets) smoothly even while #work is pinned
      const sheetApprox = progress * (sheets.length - 1);
      let blended = 0;
      for (let s = 1; s < sheets.length; s++) {
        const top = sheets[s].getBoundingClientRect().top;
        blended += smooth((vh - top) / (vh * 0.85));
      }
      return lerp(blended, sheetApprox, 0.25);
    }

    /* ---- scene ---- */
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0, 0, 16);
    const group = new THREE.Group();
    scene.add(group);

    const hemi = new THREE.HemisphereLight(0xffffff, 0x8a9399, 0.85 * Math.PI);
    const key = new THREE.DirectionalLight(0xfff0e4, 2.1 * Math.PI);
    key.position.set(5, 8, 9);
    const rim = new THREE.DirectionalLight(0xb4cdff, 1.3 * Math.PI);
    rim.position.set(-8, 3, -6);
    const fill = new THREE.PointLight(0xf0501a, 0.9 * Math.PI, 0, 0);
    fill.position.set(-4, -3, 6);
    scene.add(hemi, new THREE.AmbientLight(0xffffff, 0.25 * Math.PI), key, rim, fill);

    const inkMat = new THREE.MeshStandardMaterial({ roughness: 0.4, metalness: 0.3 });
    const orangeMat = new THREE.MeshStandardMaterial({ color: 0xf0501a, roughness: 0.38, metalness: 0.08 });
    const barMat = new THREE.MeshStandardMaterial({ roughness: 0.5, metalness: 0.35 });
    const linkMat = new THREE.MeshStandardMaterial({ roughness: 0.5, metalness: 0.4 });

    function applyTheme() {
      const p = document.documentElement.dataset.theme === "light" ? PALETTE.light : PALETTE.dark;
      inkMat.color.setHex(p.ink);
      barMat.color.setHex(p.bar);
      linkMat.color.setHex(p.link);
      hemi.color.setHex(p.sky);
      hemi.groundColor.setHex(p.ground);
    }
    applyTheme();
    const observer = new MutationObserver(applyTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const geo = slabGeometry();
    const barGeo = new THREE.BoxGeometry(0.9, 0.07, 0.02);
    const sqGeo = new THREE.BoxGeometry(0.2, 0.2, 0.02);
    const cylGeo = new THREE.CylinderGeometry(0.035, 0.035, 1, 8);

    for (let i = 0; i < N; i++) {
      const hot = i % 4 === 1;
      const unit = new THREE.Object3D();
      unit.add(new THREE.Mesh(geo, hot ? orangeMat : inkMat));
      const detail = hot ? inkMat : barMat;
      ([[0.22, 0.9], [0.04, 0.62], [-0.14, 0.76]] as const).forEach(([py, w]) => {
        const b = new THREE.Mesh(barGeo, detail);
        b.scale.x = w / 0.9;
        b.position.set(-0.62 + w / 2, py, 0.27);
        unit.add(b);
      });
      const sq = new THREE.Mesh(sqGeo, hot ? inkMat : orangeMat);
      sq.position.set(0.55, 0.2, 0.27);
      unit.add(sq);
      group.add(unit);
      blocks.push({ obj: unit, intro: reduced ? 1 : 0 });
    }
    for (let j = 0; j < N - 1; j++) {
      const l = new THREE.Mesh(cylGeo, linkMat);
      group.add(l);
      links.push(l);
    }

    function resize() {
      if (!renderer) return;
      const w = window.innerWidth, h = window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      wf = clamp(w / h - 0.45, 0, 10) / (1.78 - 0.45);
      wf = clamp(wf, 0.18, 1);
    }
    if (renderer) {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      resize();
    }
    window.addEventListener("resize", resize, { signal: ac.signal });
    window.addEventListener(
      "pointermove",
      (e) => {
        mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
        mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
      },
      { signal: ac.signal }
    );
    document.addEventListener(
      "visibilitychange",
      () => {
        running = !document.hidden;
        if (running) raf = requestAnimationFrame(loop);
      },
      { signal: ac.signal }
    );

    /* intro: blocks fly in and assemble */
    const tweens: gsap.core.Tween[] = [];
    if (!reduced) {
      blocks.forEach((b, i) => {
        tweens.push(gsap.to(b, { intro: 1, duration: 2.2, ease: "power3.out", delay: 0.2 + i * 0.08 }));
      });
    }

    const up = new THREE.Vector3(0, 1, 0);
    const d = new THREE.Vector3();

    function frame(time: number) {
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      vel = lerp(vel, y - lastY, 0.2);
      lastY = y;
      if (ruler && rulerRead) {
        const p = clamp(y / max, 0, 1);
        ruler.style.transform = `translateY(${p * (window.innerHeight - 60) + 20}px)`;
        rulerRead.textContent = "Y " + String(Math.round(p * 9999)).padStart(4, "0");
      }
      if (skewEl && !reduced) {
        skewCur = lerp(skewCur, clamp(-vel * 0.35, -14, 14), 0.12);
        skewEl.style.transform = `skewX(${skewCur.toFixed(2)}deg)`;
      }
      if (!renderer) return;

      const f = getF();
      const k = Math.min(3, Math.floor(f));
      const m = f - k;
      const tt = time * 0.001;
      spin = spin * 0.94 + vel * 0.0016;
      group.rotation.y = lerp(group.rotation.y, mouse.x * 0.32 + spin, 0.06);
      group.rotation.x = lerp(group.rotation.x, mouse.y * 0.14, 0.06);

      for (let i = 0; i < N; i++) {
        const b = blocks[i];
        const loc = smooth(m * 1.6 - (i / (N - 1)) * 0.6);
        const A = shapeAt(k, i), B = shapeAt(k + 1, i);
        const v = A.map((val, c) => lerp(val, B[c], loc));
        const e = b.intro, st = starts[i];
        b.obj.position.set(
          lerp(st[0], v[0], e),
          lerp(st[1], v[1], e) + Math.sin(tt * 1.2 + i * 0.7) * 0.06,
          lerp(st[2], v[2], e)
        );
        b.obj.rotation.set(
          lerp(st[3], v[3], e),
          lerp(st[4], v[4], e) + Math.sin(tt * 0.6 + i) * 0.07,
          lerp(st[5], v[5], e)
        );
        b.obj.scale.setScalar(v[6] * lerp(0.2, 1, e));
      }
      for (let j = 0; j < N - 1; j++) {
        const p1 = blocks[j].obj.position, p2 = blocks[j + 1].obj.position;
        d.subVectors(p2, p1);
        const len = d.length();
        links[j].position.copy(p1).addScaledVector(d, 0.5);
        links[j].scale.set(1, Math.max(0.001, len), 1);
        if (len > 0.0001) links[j].quaternion.setFromUnitVectors(up, d.normalize());
      }
      renderer.render(scene, camera);
    }
    function loop(time: number) {
      if (!running) return;
      frame(time);
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ac.abort();
      observer.disconnect();
      tweens.forEach((t) => t.kill());
      geo.dispose(); barGeo.dispose(); sqGeo.dispose(); cylGeo.dispose();
      inkMat.dispose(); orangeMat.dispose(); barMat.dispose(); linkMat.dispose();
      renderer?.dispose();
      canvas.remove();
    };
  }, []);

  return <div ref={wrap} />;
}
