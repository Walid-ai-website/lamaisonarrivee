"use client";

import { useState, useEffect } from "react";
import type { Content } from "@/content/types";

export default function Navigation({ t }: { t: Content }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Over the dark hero the bar is transparent, so everything is drawn light;
  // once scrolled (or with the mobile menu open) it sits on ivory and goes dark.
  const light = !scrolled && !menuOpen;
  const linkColour = light ? "text-white/70" : "text-[#1C1C1E]/70";
  const barColour = light ? "bg-white" : "bg-[#1C1C1E]";

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        light ? "bg-transparent" : "bg-[#FAF7F2]/95 backdrop-blur-sm shadow-[0_1px_0_rgba(201,169,110,0.2)]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href={t.nav.homeHref} className="relative block h-12 w-[72px]" aria-label="La Maison Arrivée">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-light.png"
            alt="La Maison Arrivée Riyadh"
            className={`absolute inset-0 h-full w-auto transition-opacity duration-500 ${light ? "opacity-100" : "opacity-0"}`}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-dark.png"
            alt=""
            aria-hidden="true"
            className={`absolute inset-0 h-full w-auto transition-opacity duration-500 ${light ? "opacity-0" : "opacity-100"}`}
          />
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-10">
          {t.nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`f-label text-[10px] tracking-[0.25em] uppercase hover:text-[#C9A96E] transition-colors duration-300 ${linkColour}`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={t.nav.switchHref}
            className={`f-label-alt text-[11px] hover:text-[#C9A96E] transition-colors duration-300 ${linkColour}`}
          >
            {t.nav.switchLabel}
          </a>
          <a
            href="#contact"
            className="f-label text-[9px] tracking-[0.25em] uppercase border border-[#C9A96E] text-[#C9A96E] px-5 py-2.5 hover:bg-[#C9A96E] hover:text-white transition-all duration-300"
          >
            {t.nav.cta}
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={`block w-6 h-px transition-all duration-300 ${barColour} ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-px transition-all duration-300 ${barColour} ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-px transition-all duration-300 ${barColour} ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden transition-all duration-500 overflow-hidden ${menuOpen ? "max-h-96" : "max-h-0"}`}>
        <div className="bg-[#FAF7F2] px-8 pb-6 flex flex-col gap-6">
          {t.nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="f-label text-[11px] tracking-[0.25em] text-[#1C1C1E]/70 uppercase"
            >
              {link.label}
            </a>
          ))}
          <a href={t.nav.switchHref} className="f-label-alt text-[12px] text-[#C9A96E]">
            {t.nav.switchLabel}
          </a>
        </div>
      </div>
    </nav>
  );
}
