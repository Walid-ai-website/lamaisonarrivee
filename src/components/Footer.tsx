export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="bg-[#1C1C1E] px-6 py-16">
      <div className="max-w-7xl mx-auto">
        {/* Top section */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="w-16 h-px bg-[#C9A96E]/30 mb-8" />
          <p
            className="text-white/90 text-2xl tracking-[0.2em] mb-2"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300 }}
          >
            LA MAISON ARRIVÉE
          </p>
          <p
            className="text-[#C9A96E]/50 text-[9px] tracking-[0.35em] uppercase"
            style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 200 }}
          >
            Monaco · Côte d&apos;Azur · Paris
          </p>
        </div>

        {/* Nav links */}
        <div className="flex flex-wrap justify-center gap-8 mb-16">
          {["Philosophy", "Services", "Portfolio", "Contact"].map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-white/30 hover:text-[#C9A96E] text-[9px] tracking-[0.3em] uppercase transition-colors duration-300"
              style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 200 }}
            >
              {link}
            </a>
          ))}
        </div>

        {/* Social */}
        <div className="flex justify-center gap-8 mb-16">
          {["Instagram", "Pinterest"].map((s) => (
            <a
              key={s}
              href="#"
              className="text-white/20 hover:text-[#C9A96E]/60 text-[9px] tracking-[0.3em] uppercase transition-colors duration-300"
              style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 200 }}
            >
              {s}
            </a>
          ))}
        </div>

        {/* Bottom divider */}
        <div className="w-full h-px bg-[#C9A96E]/10 mb-8" />

        {/* Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            className="text-white/20 text-[9px] tracking-[0.2em]"
            style={{ fontFamily: "'Jost', sans-serif" }}
          >
            © {currentYear} La Maison Arrivée. All rights reserved.
          </p>
          <p
            className="text-white/15 text-[9px] tracking-[0.2em]"
            style={{ fontFamily: "'Jost', sans-serif" }}
          >
            Privacy Policy · Terms of Service
          </p>
        </div>
      </div>
    </footer>
  );
}
