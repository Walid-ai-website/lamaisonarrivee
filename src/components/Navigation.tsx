"use client";

import { useState, useEffect } from "react";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = ["Philosophy", "Services", "Portfolio", "Contact"];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled
          ? "bg-[#FAF7F2]/95 backdrop-blur-sm shadow-[0_1px_0_rgba(201,169,110,0.2)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="font-cormorant text-[#1C1C1E] text-xl tracking-[0.15em] font-light"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          LA MAISON ARRIVÉE
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="font-montserrat text-[10px] tracking-[0.25em] text-[#1C1C1E]/70 uppercase hover:text-[#C9A96E] transition-colors duration-300"
              style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 200 }}
            >
              {link}
            </a>
          ))}
          <a
            href="#contact"
            className="font-montserrat text-[9px] tracking-[0.25em] uppercase border border-[#C9A96E] text-[#C9A96E] px-5 py-2.5 hover:bg-[#C9A96E] hover:text-white transition-all duration-300"
            style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 200 }}
          >
            Begin Your Story
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={`block w-6 h-px bg-[#1C1C1E] transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-px bg-[#1C1C1E] transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-px bg-[#1C1C1E] transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden transition-all duration-500 overflow-hidden ${menuOpen ? "max-h-80" : "max-h-0"}`}>
        <div className="bg-[#FAF7F2] px-8 pb-6 flex flex-col gap-6">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="font-montserrat text-[11px] tracking-[0.25em] text-[#1C1C1E]/70 uppercase"
              style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 200 }}
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
