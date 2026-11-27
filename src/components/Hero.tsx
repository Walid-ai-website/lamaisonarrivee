"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (overlayRef.current) {
        const y = window.scrollY;
        overlayRef.current.style.transform = `translateY(${y * 0.4}px)`;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative h-screen min-h-[700px] overflow-hidden flex items-center justify-center">
      {/* Background — editorial gradient that evokes golden Riviera light */}
      <div
        ref={overlayRef}
        className="absolute inset-0 w-full"
        style={{
          background: `
            radial-gradient(ellipse at 30% 60%, rgba(201,169,110,0.18) 0%, transparent 60%),
            radial-gradient(ellipse at 75% 30%, rgba(212,165,165,0.12) 0%, transparent 50%),
            linear-gradient(165deg, #1C1C1E 0%, #2a2219 40%, #1C1C1E 100%)
          `,
        }}
      />

      {/* Textured overlay pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            #C9A96E 0px,
            #C9A96E 1px,
            transparent 1px,
            transparent 12px
          )`,
        }}
      />

      {/* Thin gold horizontal rule — top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A96E]/40 to-transparent" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Pre-heading */}
        <p
          className="text-[#C9A96E]/80 text-[9px] tracking-[0.4em] uppercase mb-10"
          style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 200 }}
        >
          Monaco · Côte d&apos;Azur · Paris
        </p>

        {/* Main headline */}
        <h1
          className="text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.05] mb-8 font-light"
          style={{ fontFamily: "'Cormorant Garamond', serif", letterSpacing: "0.02em" }}
        >
          Where desire
          <br />
          <em className="text-[#C9A96E] not-italic">meets craft</em>
        </h1>

        {/* Divider */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="w-16 h-px bg-[#C9A96E]/40" />
          <div className="w-1 h-1 rounded-full bg-[#C9A96E]/60" />
          <div className="w-16 h-px bg-[#C9A96E]/40" />
        </div>

        {/* Sub-headline */}
        <p
          className="text-white/50 text-sm md:text-base font-light leading-relaxed max-w-lg mx-auto mb-14 tracking-wide"
          style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
        >
          Bespoke wedding design and private event curation for those who understand
          that every detail is a declaration.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          <a
            href="#contact"
            className="font-montserrat text-[10px] tracking-[0.3em] uppercase border border-[#C9A96E] text-[#C9A96E] px-10 py-4 hover:bg-[#C9A96E] hover:text-[#1C1C1E] transition-all duration-500"
            style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 200 }}
          >
            Begin Your Story
          </a>
          <a
            href="#portfolio"
            className="font-montserrat text-[10px] tracking-[0.3em] uppercase text-white/50 hover:text-[#C9A96E] transition-colors duration-300"
            style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 200 }}
          >
            View Portfolio →
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span
          className="text-white text-[8px] tracking-[0.3em] uppercase"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          Scroll
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-white/60 to-transparent animate-pulse" />
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#FAF7F2] to-transparent" />
    </section>
  );
}
