"use client";

import { useEffect } from "react";

/* One set of photographed flowers, drawn on canvas, that drifts between a
   flower bed under the logo, a bouquet for each service and a wreath round the
   number. Baby things stand inside the flowers, never on their own. */

const STEPS = 7, GOLD = 2.39996;

// Blooms on a stem rise at the back of an arrangement; open faces sit in front.
const STEMS = ["peony-hot", "peony-b", "peony-a", "rose-blush", "tulip", "muscari"];
const BOUQUETS = [
  { faces: ["red-a", "rose-tango", "rose-cream", "rose-pink", "red-c", "daisy", "rose-two", "rose-red", "lemon-c", "hibiscus-pink", "rose-coral"], stems: ["peony-hot", "rose-blush", "tulip", "peony-b", "muscari"] },
  { faces: ["hyd-blue", "rose-cream", "daisy", "hyd-mix", "rose-two", "lemon-a", "hyd-blue", "rose-pink", "hibiscus-yellow", "daisy", "dahlia"], stems: ["muscari", "rose-blush", "peony-a", "muscari", "rose-blush"] },
  { faces: ["rose-magenta", "rose-two", "dahlia", "hyd-pink", "rose-pink", "rose-coral", "daisy", "rose-magenta", "hibiscus-pink", "rose-cream", "dahlia-y"], stems: ["peony-b", "tulip", "peony-hot", "rose-blush", "peony-a"] },
  { faces: ["hyd-blue", "rose-pink", "hyd-pink", "rose-two", "hyd-blue", "rose-magenta", "daisy", "dahlia", "rose-pink", "hyd-mix", "rose-cream"], stems: ["muscari", "peony-b", "tulip", "muscari", "peony-hot"] },
  { faces: ["hibiscus-yellow", "lemon-a", "rose-tango", "rose-magenta", "lemon-c", "red-a", "daisy", "hyd-blue", "rose-cream", "hibiscus-pink", "red-c"], stems: ["peony-hot", "tulip", "muscari", "rose-blush", "tulip"] },
];

// Where each baby thing stands. Opening and closing: share of the page;
// services: distance from the bouquet's heart. Then size, tilt, and facing.
type Place = [x: number, y: number, size: number, tilt?: number, facing?: 1 | -1];
const THINGS: { kind: string; open?: Place; openPhone?: Place; at: Record<number, Place>; end?: Place }[] = [
  { kind: "horse-blue", open: [0.215, 0.735, 0.4], openPhone: [0.25, 0.755, 0.46], at: { 2: [-0.03, -0.06, 0.44], 4: [-0.165, -0.06, 0.37] }, end: [-0.7, 0.5, 0.25] },
  { kind: "horse-pink", open: [0.785, 0.735, 0.4, 0, -1], openPhone: [0.75, 0.755, 0.46, 0, -1], at: { 4: [0.165, -0.06, 0.37, 0, -1] }, end: [0.7, 0.5, 0.25, 0, -1] },
  { kind: "teddy", open: [0.55, 0.775, 0.22, 4], openPhone: [0.53, 0.81, 0.23, 4], at: { 1: [-0.06, -0.06, 0.36, -3] }, end: [0.06, 0.74, 0.16] },
  { kind: "shoes-pink", open: [0.425, 0.81, 0.15, -6], openPhone: [0.4, 0.835, 0.17, -6], at: { 3: [-0.09, -0.01, 0.28, -5] }, end: [-0.28, 0.79, 0.12, -8] },
  { kind: "shoes-white", open: [0.335, 0.815, 0.12, 8], openPhone: [0.14, 0.855, 0.15, 8], at: { 1: [0.16, 0.03, 0.2, 7] }, end: [0.36, 0.77, 0.12, 8] },
  { kind: "rattle", open: [0.655, 0.785, 0.17, 18], openPhone: [0.88, 0.83, 0.17, 18], at: { 3: [0.16, -0.05, 0.3, 14] }, end: [-0.7, -0.5, 0.14, -30] },
  { kind: "rocking", at: { 2: [0.23, 0.02, 0.2, 4] } },
  { kind: "gift-white", at: { 5: [-0.11, -0.01, 0.28, -4] } },
  { kind: "gift-blue", at: { 5: [0.09, 0.02, 0.22, 5] } },
  { kind: "shoes-knit", at: { 5: [0.23, 0.02, 0.18, 6] } },
];
const TINTS = ["255,255,255", "246,150,120", "130,160,245", "245,140,185", "170,170,245", "250,205,110", "255,255,255"];

type Sheet = HTMLImageElement & { ready?: number };
type Flower = {
  kind: string; g: number; n: number; type: "face" | "stem" | "leaf" | "thing"; k: number; z: number; i: number; im: Sheet;
  thing?: (typeof THINGS)[number]; face: number;
  turn: number; tv: number; t: number; mass: number; r: number; q: number; lag: number; ang: number;
  x: number; y: number; vx: number; vy: number; s: number; a: number; fresh: boolean;
};

const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (v: number) => { const t = clamp(v); return t * t * t * (t * (6 * t - 15) + 10); };

export default function GardenMotion() {
  useEffect(() => {
    const root = document.getElementById("garden")!;
    const cv = root.querySelector<HTMLCanvasElement>(".flowers")!;
    const cx = cv.getContext("2d");
    if (!cx) return;
    const hero = root.querySelector<HTMLElement>(".hero")!;
    const end = root.querySelector<HTMLElement>(".end")!;
    const tint = root.querySelector<HTMLElement>(".tint")!;
    const heads = [...root.querySelectorAll<HTMLElement>(".service h2")];
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rtl = document.documentElement.dir === "rtl";
    const dir = window.innerWidth < 760 ? "/garden/s/" : "/garden/";
    root.classList.add("live");

    let seed = 33;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    let W = 1, H = 1, U = 1, D = 1, phone = false, px = -9999, py = -9999, idle = false, alive = true, raf = 0;

    const sheets: Record<string, Sheet> = {};
    const sheet = (kind: string) => {
      if (!sheets[kind]) {
        const im: Sheet = new Image();
        im.decoding = "async";
        im.onload = () => { im.ready = performance.now(); wake(); };
        im.src = dir + kind + ".webp";
        sheets[kind] = im;
      }
      return sheets[kind];
    };

    const F: Flower[] = [];
    const add = (kind: string, g: number, n: number, type: Flower["type"], k: number, z: number, thing?: Flower["thing"]) => {
      F.push({
        kind, g, n, type, k, z, i: F.length, im: sheet(kind), thing, face: 1,
        turn: 0, tv: 0, t: rnd() * 100, mass: 0.75 + rnd() * 0.8, r: rnd(), q: rnd(), lag: rnd(),
        ang: type === "thing" ? 0 : (rnd() - 0.5) * (type === "stem" ? 26 : 70),
        x: 0, y: 0, vx: 0, vy: 0, s: 0, a: 0, fresh: true,
      });
    };
    BOUQUETS.forEach((b, g) => {
      b.faces.forEach((kind, n) => add(kind, g, n, "face", 0.86 + rnd() * 0.3, 6 + (n % 4) * 0.7 + rnd() * 0.5));
      b.stems.forEach((kind, n) => add(kind, g, n, "stem", 0.95 + rnd() * 0.25, 2 + rnd() * 2));
      for (let n = 0; n < 7; n++) add(["leaf-b", "leaf-a", "leaf-c"][n % 3], g, n, "leaf", 0.85 + rnd() * 0.35, rnd());
    });
    THINGS.forEach((thing, n) => add(thing.kind, 0, n, "thing", 1, 4.6 + n * 0.02, thing));
    const order = F.slice().sort((a, b) => a.z - b.z);
    const petals = Array.from({ length: 7 }, (_, i) => ({ im: sheet(i % 3 ? "petal-a" : "petal-b"), x: rnd(), y: rnd(), s: 13 + rnd() * 14, t: rnd() * 60, v: 0.03 + rnd() * 0.03 }));
    const isStem = (f: Flower) => f.type === "stem" && STEMS.includes(f.kind);

    // Bouquets sit on the free side of the words; Arabic mirrors that.
    const sideX = (k: number) => (phone ? 0.5 : (k % 2 === 1) !== rtl ? 0.72 : 0.28) * W;

    type Spot = [x: number, y: number, size: number, angle: number, facing: number];
    const spot = (f: Flower, k: number): Spot => {
      if (f.thing) {
        const p = k === 0 ? (phone ? f.thing.openPhone ?? f.thing.open : f.thing.open) : k <= 5 ? f.thing.at[k] : f.thing.end;
        if (!p) return [W * (0.2 + (f.n % 5) * 0.15), H * 1.5, U * 0.25, 0, 1];
        const face = p[4] ?? 1, tilt = p[3] ?? 0;
        if (k === 0) return [p[0] * W, p[1] * H, p[2] * U, tilt, face];
        if (k <= 5) return [sideX(k) + p[0] * U * (phone ? 1.05 : 1.1), (phone ? H * 0.37 : H * 0.48) + p[1] * U * 1.1, p[2] * U * (phone ? 1.02 : 1.1), tilt, face];
        const rx = Math.min(W * (phone ? 0.42 : 0.4), H * 0.56), ry = Math.min(H * 0.4, W * 0.68);
        return [W / 2 + p[0] * rx, H * 0.48 + p[1] * ry, p[2] * U * (phone ? 1.15 : 1), tilt, face];
      }
      const leaf = f.type === "leaf", stem = isStem(f);
      if (k === 0) {
        /* a bed of flowers along the foot of the page, banked up at the sides; a few hang in the top corners */
        const u = (f.i * 0.61803 + 0.13) % 1;
        if (!stem && f.i % 6 === 0) {
          const left = f.i % 12 === 0, a = f.i * GOLD, d = U * (phone ? 0.19 : 0.17) * Math.sqrt(f.q);
          return [(left ? W * 0.035 : W * 0.965) + Math.cos(a) * d * 1.25, H * (phone ? 0.015 : 0.03) + Math.sin(a) * d * 0.8, U * (phone ? 0.23 : 0.21) * f.k, leaf ? (left ? 130 : -130) + (f.r - 0.5) * 70 : f.ang, 1];
        }
        const e = Math.abs(u * 2 - 1), bank = U * ((phone ? 0.2 : 0.16) + (phone ? 0.2 : 0.22) * e * e);
        if (stem) return [u * W, H - bank * (0.92 + f.r * 0.2) - U * 0.02, U * (phone ? 0.25 : 0.21) * f.k, (u - 0.5) * 34 + f.ang * 0.5, 1];
        const v = leaf ? 0.75 + f.r * 0.4 : Math.pow(f.r, 1.1) * 0.86;
        return [u * W, H + U * 0.02 - bank * v, U * (leaf ? 0.2 : (phone ? 0.21 : 0.185) - v * 0.02) * f.k, leaf ? (u - 0.5) * 120 + (f.q - 0.5) * 60 : f.ang, 1];
      }
      if (k <= 5) {
        const X = sideX(k), Y = phone ? H * 0.37 : H * 0.48, M = U * (phone ? 1.02 : 1.1);
        if (f.g === k - 1) {
          if (leaf) {
            const a = -2.95 + (f.n / 6) * 5.9 - 1.5708 + (f.r - 0.5) * 0.4 + Math.PI, d = M * (0.27 + f.q * 0.04);
            return [X + Math.cos(a) * d, Y + M * 0.07 + Math.sin(a) * d * 0.8, M * 0.22 * f.k, (a * 180) / Math.PI + 60 + (f.q - 0.5) * 40, 1];
          }
          if (stem) {
            const a = (-152 + f.n * 31 + (f.r - 0.5) * 10) * (Math.PI / 180), d = M * (0.215 + f.q * 0.04);
            return [X + Math.cos(a) * d * 1.08, Y + M * 0.03 + Math.sin(a) * d, M * 0.23 * f.k, ((a * 180) / Math.PI + 90) * 0.62 + f.ang * 0.25, 1];
          }
          /* two banked rows across the front, a pair tucked up each side */
          const rows: [number, number, number][] = [[-0.25, 0.06, 0.2], [-0.13, 0.12, 0.2], [0.0, 0.135, 0.2], [0.13, 0.12, 0.2], [0.25, 0.06, 0.2], [-0.2, 0.2, 0.17], [-0.07, 0.235, 0.18], [0.07, 0.235, 0.18], [0.2, 0.2, 0.165], [-0.29, -0.06, 0.16], [0.29, -0.05, 0.16]];
          const r = rows[f.n];
          return [X + (r[0] + (f.r - 0.5) * 0.03) * M, Y + (r[1] + (f.q - 0.5) * 0.025) * M, r[2] * M * (0.92 + f.r * 0.2), f.ang, 1];
        }
        const a = f.i * GOLD + f.g * 1.3 + k * 0.5, out = 0.64 + f.r * 0.22;
        return [W / 2 + Math.cos(a) * W * out, H / 2 + Math.sin(a) * H * (out + 0.08), U * 0.17 * f.k * (0.8 + f.q * 0.4), f.ang, 1];
      }
      const u = (f.i * 0.61803) % 1, a = (u + Math.sin(u * 18.85) * 0.022) * 6.283 - 0.6;
      const heavy = 0.84 + 0.3 * Math.max(0, Math.sin(a), Math.cos(a + 0.75) * 0.5);
      const rx = Math.min(W * (phone ? 0.43 : 0.4), H * 0.56), ry = Math.min(H * 0.4, W * 0.68);
      const j = (f.q - 0.5) * U * 0.1 * heavy + (leaf || stem ? U * 0.045 : 0), deg = (a * 180) / Math.PI;
      return [W / 2 + Math.cos(a) * (rx + j), H * 0.48 + Math.sin(a) * (ry + j), U * (phone ? 0.175 : 0.15) * f.k * heavy * (leaf ? 1.15 : stem ? 1.2 : 1), leaf ? deg + 60 + (f.q - 0.5) * 50 : stem ? deg + 90 : f.ang, 1];
    };

    const build = () => {
      W = document.documentElement.clientWidth;
      H = cv.parentElement!.clientHeight;
      phone = W < 760;
      U = phone ? Math.min(W * 1.02, H) : Math.min(W, H);
      D = Math.min(1.6, window.devicePixelRatio || 1);
      cv.width = Math.round(W * D);
      cv.height = Math.round(H * D);
    };
    /* Photographs do not rotate in space, so wind is a lean, a little shear and a breath of width. */
    const draw = (f: Flower, x: number, y: number) => {
      const im = f.im, w0 = im.naturalWidth, h0 = im.naturalHeight, m = f.s / Math.max(w0, h0), w = w0 * m, h = h0 * m;
      const thing = f.type === "thing", foot = thing || isStem(f) ? 0.42 : 0.1, rot = ((f.a + f.turn * (thing ? 1.1 : 3.6)) * Math.PI) / 180, sh = thing ? 0 : f.turn * 0.05;
      const co = Math.cos(rot), si = Math.sin(rot), sx = f.face * (thing ? 1 : 1 - Math.abs(f.turn) * 0.035);
      cx.setTransform(co * sx * D, si * sx * D, (-si + sh * co) * D, (co + sh * si) * D, x * D, (y + foot * h) * D);
      cx.drawImage(im, -w / 2, -h * (0.5 + foot), w, h);
    };

    let shown = window.scrollY, lastY = shown, gust = 0, prev = 0;
    const frame = (now: number) => {
      if (!alive) return;
      const time = now / 1000, dt = Math.min(0.12, (now - prev) / 1000 || 0.016);
      prev = now;
      const top = window.scrollY;
      shown += (top - shown) * (calm ? 1 : 1 - Math.exp(-dt * 7));
      if (Math.abs(top - shown) < 0.2) shown = top;
      const vel = (shown - lastY) / Math.max(dt, 0.008);
      lastY = shown;
      gust += (clamp(vel / 1600, -0.9, 0.9) - gust) * Math.min(1, dt * 5);
      const t = clamp(shown / (root.offsetHeight - H)) * (STEPS - 1), k = Math.min(STEPS - 2, Math.floor(t)), fr = t - k;
      let fading = false;
      cx.setTransform(1, 0, 0, 1, 0, 0);
      cx.clearRect(0, 0, cv.width, cv.height);

      for (const f of order) {
        const e = smooth((fr - 0.16 - f.lag * 0.24) / 0.46), A = spot(f, k), Z = spot(f, k + 1), mid = Math.sin(e * Math.PI);
        // Each bloom takes its own curving route, drifting like something light on water.
        const dx = Z[0] - A[0], dy = Z[1] - A[1], bend = (f.q - 0.5) * 0.5 * mid;
        const tx = mix(A[0], Z[0], e) - dy * bend, ty = mix(A[1], Z[1], e) + dx * bend - mid * U * 0.05;
        const ts = mix(A[2], Z[2], e) * (1 + mid * (f.type === "leaf" ? 0.05 : 0.12) * (0.5 + f.r));
        const ta = A[3] + (((((Z[3] - A[3] + 540) % 360) + 360) % 360) - 180) * e;
        f.face = mix(A[4], Z[4], e); // a horse that must face the other way turns as it travels
        if (f.fresh || calm) { f.x = tx; f.y = ty; f.s = ts; f.a = ta; f.fresh = false; }
        else {
          const st = 46 / f.mass, steps = Math.ceil(dt / 0.025), h = dt / steps;
          for (let n = 0; n < steps; n++) {
            f.vx += ((tx - f.x) * st - f.vx * 9.5) * h; f.vy += ((ty - f.y) * st - f.vy * 9.5) * h;
            f.x += f.vx * h; f.y += f.vy * h;
          }
          f.s += (ts - f.s) * Math.min(1, dt * 7);
          f.a += ((((((ta - f.a + 540) % 360) + 360) % 360) - 180)) * Math.min(1, dt * 5);
        }
        const x = f.x, y = f.y, r = f.s * 0.62;
        if (x < -r || x > W + r || y < -r || y > H + r || !f.im.ready) continue;
        const swell = Math.sin(time * 0.5 - x * 0.0035 + y * 0.002) * 0.5 + Math.sin(time * 0.21 + x * 0.002) * 0.4;
        const own = Math.sin(time * (0.5 + f.mass * 0.2) + f.t) * 0.22 + Math.sin(time * 1.05 * f.mass + f.t * 2.3) * 0.07;
        const ox = x - px, oyy = y - py, near = Math.exp(-(ox * ox + oyy * oyy) / 26000);
        const want = swell * 0.34 + own + (gust * 0.5) / f.mass + clamp(f.vx / 900, -0.7, 0.7) + (ox > 0 ? 1 : -1) * near * 0.55;
        if (calm) f.turn = 0;
        else { const h = Math.min(dt, 0.04); f.tv += (((want - f.turn) * 9) / f.mass - f.tv * 2.6) * h; f.turn += f.tv * h; }
        const bob = calm || f.type === "thing" ? 0 : (swell * 2 + own * 4) * (f.s / 220), show = calm ? 1 : clamp((now - f.im.ready) / 700);
        if (show < 1) fading = true;
        cx.globalAlpha = show;
        draw(f, x, y + bob);
      }
      cx.globalAlpha = 1;
      if (!calm) for (const p of petals) {
        p.y += p.v * dt * (1 + Math.abs(gust)); p.x += (Math.sin(time * 0.7 + p.t) * 0.02 + gust * 0.05) * dt;
        if (p.y > 1.06) { p.y = -0.06; p.x = rnd(); }
        if (!p.im.ready) continue;
        const w = time * (0.5 + p.s / 50) + p.t, tip = 0.35 + 0.65 * Math.abs(Math.cos(w * 1.1)), rr = Math.sin(w * 0.6) * 1.6 + p.t, co = Math.cos(rr) * D, si = Math.sin(rr) * D;
        cx.setTransform(co, si, -si * tip, co * tip, (p.x * W + Math.sin(w) * 26) * D, p.y * H * D);
        cx.drawImage(p.im, -p.s / 2, -p.s / 2, p.s, p.s);
      }

      const ti = Math.round(t);
      tint.style.background = `radial-gradient(60% 70% at ${phone ? "50% 38%" : (ti % 2 === 1) !== rtl ? "72% 50%" : "28% 50%"}, rgba(${TINTS[ti]},.26), rgba(${TINTS[ti]},0) 75%)`;
      tint.style.opacity = String(clamp((1 - Math.abs(t - ti) * 2) * 1.6));
      hero.style.opacity = String(clamp(1 - t * 2.6));
      hero.style.transform = `scale(${1 + t * 0.1})`;
      heads.forEach((h, i) => { const d = t - (i + 1); h.style.opacity = String(clamp(1.25 - Math.abs(d) * 3)); h.style.transform = `translateY(${(-d * 150).toFixed(1)}px)`; });
      const z = clamp((t - 5.5) * 2.4);
      end.style.opacity = String(z);
      end.style.visibility = z ? "visible" : "hidden";
      end.style.transform = `translateY(-2%) scale(${0.94 + z * 0.06})`;
      if (!calm || shown !== top || fading) raf = requestAnimationFrame(frame);
      else idle = true;
    };
    function wake() { if (idle && alive) { idle = false; raf = requestAnimationFrame(frame); } }

    const resize = () => { build(); wake(); };
    const move = (e: PointerEvent) => { if (e.pointerType === "mouse") { px = e.clientX; py = e.clientY; } };
    build();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(frame);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("pointermove", move);
      root.classList.remove("live");
      [hero, end, ...heads].forEach((el) => el.removeAttribute("style"));
    };
  }, []);

  return null;
}
