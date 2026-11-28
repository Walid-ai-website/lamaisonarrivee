import type { Content } from "@/content/types";

export default function Footer({ t }: { t: Content }) {
  const currentYear = 2026;

  return (
    <footer className="bg-[#1C1C1E] px-6 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="w-16 h-px bg-[#C9A96E]/30 mb-8" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-light.png" alt="La Maison Arrivée Riyadh" className="h-24 w-auto mb-4 opacity-90" />
          <p className="f-label text-[#C9A96E]/50 text-[9px] tracking-[0.35em] uppercase">{t.footer.tagline}</p>
        </div>

        <div className="flex flex-wrap justify-center gap-8 mb-16">
          {t.nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="f-label text-white/30 hover:text-[#C9A96E] text-[9px] tracking-[0.3em] uppercase transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
          <a
            href={t.nav.switchHref}
            className="f-label-alt text-white/30 hover:text-[#C9A96E] text-[11px] transition-colors duration-300"
          >
            {t.nav.switchLabel}
          </a>
        </div>

        {/* TODO: social links still point nowhere */}
        <div className="flex justify-center gap-8 mb-16">
          {t.footer.social.map((s) => (
            <a
              key={s}
              href="#"
              className="f-label text-white/20 hover:text-[#C9A96E]/60 text-[9px] tracking-[0.3em] uppercase transition-colors duration-300"
            >
              {s}
            </a>
          ))}
        </div>

        <div className="w-full h-px bg-[#C9A96E]/10 mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="f-body text-white/20 text-[9px] tracking-[0.2em]">
            © {currentYear} {t.footer.rights}
          </p>
          <p className="f-body text-white/15 text-[9px] tracking-[0.2em]">{t.footer.legal}</p>
        </div>
      </div>
    </footer>
  );
}
