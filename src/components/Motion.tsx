"use client";

import { useEffect } from "react";

// Scroll choreography. The page is complete without it: with JavaScript off or
// reduced motion on, every word and line is simply there.
export default function Motion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const site = document.getElementById("site")!;
    const svg = document.getElementById("thread") as unknown as SVGSVGElement;
    const path = svg.querySelector("path")!;
    const oval = site.querySelector<HTMLElement>(".oval")!;
    const services = [...site.querySelectorAll<HTMLElement>(".service")];
    const tagline = site.querySelector<HTMLElement>(".tagline")!;
    const word = site.querySelector<HTMLElement>(".word")!;
    const rtl = document.documentElement.dir === "rtl";
    site.classList.add("moving");

    const pageY = (el: Element) => el.getBoundingClientRect().top + window.scrollY;
    const clamp = (n: number) => Math.min(1, Math.max(0, n));
    let table: { y: number; s: number }[] = [];
    let startY = 0;
    let crown = 0;

    // Lay the thread: from under the tagline, past the free side of each
    // service, to the crown of the oval.
    const lay = () => {
      const w = site.clientWidth;
      const h = site.scrollHeight;
      svg.setAttribute("width", String(w));
      svg.setAttribute("height", String(h));
      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
      startY = pageY(tagline) + tagline.offsetHeight + 30;
      crown = pageY(oval) + 1;
      const edge = w < 760 ? 0.045 : 0.13;
      const pts: [number, number][] = [[w / 2, startY], [w / 2, startY + 70]];
      services.forEach((el, i) => {
        const onStart = i % 2 === 0;
        const right = onStart !== rtl;
        pts.push([right ? w * (1 - edge) : w * edge, pageY(el) + el.offsetHeight / 2]);
      });
      pts.push([w / 2, crown - 90], [w / 2, crown]);
      let d = `M${pts[0][0]} ${pts[0][1]}`;
      for (let i = 1; i < pts.length; i++) {
        const [x0, y0] = pts[i - 1];
        const [x1, y1] = pts[i];
        const k = (y1 - y0) * 0.5;
        d += `C${x0} ${y0 + k} ${x1} ${y1 - k} ${x1} ${y1}`;
      }
      path.setAttribute("d", d);
      const total = path.getTotalLength();
      table = Array.from({ length: 241 }, (_, i) => ({
        s: i / 240,
        y: path.getPointAtLength((total * i) / 240).y,
      }));
    };

    const lengthAt = (y: number) => {
      if (y <= table[0].y) return 0;
      for (let i = 1; i < table.length; i++) {
        if (table[i].y >= y) {
          const a = table[i - 1];
          const b = table[i];
          return a.s + ((b.s - a.s) * (y - a.y)) / (b.y - a.y || 1);
        }
      }
      return 1;
    };

    let shown = 0;
    let raf = 0;
    let opened = false;

    const paint = () => {
      raf = 0;
      const vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      const target = window.scrollY;
      shown += (target - shown) * 0.12;
      if (Math.abs(target - shown) < 0.4) shown = target;

      // The tip travels a little ahead of the reader's eye.
      const tip = Math.max(shown + vh * 0.66, opened ? startY + 64 : 0);
      path.style.strokeDashoffset = String(1 - (opened || shown > 4 ? lengthAt(Math.min(tip, shown < 4 ? startY + 64 : tip)) : 0));

      services.forEach((el) => {
        const mid = pageY(el) + el.offsetHeight / 2 - shown;
        const near = clamp(1 - Math.abs(mid - vh * 0.52) / (vh * 0.42));
        el.style.setProperty("--near", near.toFixed(3));
        el.style.setProperty("--drift", ((mid - vh * 0.52) / vh).toFixed(3));
      });

      const from = crown - vh * 0.66;
      const to = Math.min(max - 4, crown + oval.offsetHeight - vh * 0.86);
      const q = clamp((shown - from) / Math.max(1, to - from));
      oval.style.setProperty("--q", q.toFixed(4));

      word.style.setProperty("--lift", (shown * -0.12).toFixed(1) + "px");
      word.style.setProperty("--fade", clamp(1 - shown / (vh * 0.75)).toFixed(3));
      if (shown !== target) ask();
    };
    const ask = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };

    const relay = () => {
      lay();
      ask();
    };
    // Gold foil: the light moves with the pointer, or with the page on touch.
    const light = (e: PointerEvent) => {
      const r = word.getBoundingClientRect();
      word.style.setProperty("--light", clamp((e.clientX - r.left + r.width * 0.25) / (r.width * 1.5)).toFixed(3));
    };

    shown = window.scrollY;
    lay();
    paint();
    const open = window.setTimeout(() => {
      opened = true;
      path.classList.add("opening");
      ask();
      window.setTimeout(() => path.classList.remove("opening"), 1300);
    }, 3000);
    document.fonts?.ready.then(relay);
    const watch = new ResizeObserver(relay);
    watch.observe(site);
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("pointermove", light, { passive: true });
    return () => {
      clearTimeout(open);
      cancelAnimationFrame(raf);
      watch.disconnect();
      window.removeEventListener("scroll", ask);
      window.removeEventListener("pointermove", light);
      site.classList.remove("moving");
    };
  }, []);

  return null;
}
