import type { Content } from "@/content/types";

export default function Site({ t }: { t: Content }) {
  return (
    <>
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-7 text-[15px] md:px-10">
        <nav className="flex gap-7">
          <a href="#services">{t.nav.services}</a>
          <a href="#contact">{t.nav.contact}</a>
        </nav>
        <a href={t.nav.switchHref} lang={t.lang === "en" ? "ar" : "en"} className="other-script">
          {t.nav.switchLabel}
        </a>
      </header>

      <main className="text-center">
        <section className="flex min-h-[calc(100svh-5rem)] flex-col items-center justify-center gap-10 px-6 pb-20 pt-4">
          {/* Oval proportions are taken from the brand's oval logo (579 x 790). */}
          <div className="relative aspect-[579/790] h-[min(62svh,560px,96vw)]">
            <svg viewBox="0 0 579 790" className="oval absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
              <ellipse cx="289.5" cy="395" rx="288" ry="393.5" pathLength={1} />
              <ellipse cx="289.5" cy="395" rx="268" ry="373.5" pathLength={1} />
            </svg>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-dark.png"
              alt="La Maison Arrivée Riyadh"
              width={828}
              height={549}
              className="arrive absolute left-[14.5%] top-[52%] h-auto w-[71%] -translate-y-1/2"
            />
          </div>
          <h1 className="display text-[26px] md:text-[34px]">{t.hero.line}</h1>
        </section>

        <section id="services" className="px-6 py-28 md:py-40">
          <h2 className="sr-only">{t.services.title}</h2>
          <ul className="flex flex-col gap-5 md:gap-6">
            {t.services.items.map((item) => (
              <li key={item} className="display text-[34px] md:text-[52px]">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="mx-auto max-w-6xl border-t border-[var(--hair)] px-6 py-28 md:py-40">
          <h2 className="display mb-10 text-[34px] md:text-[52px]">{t.contact.title}</h2>
          <dl className="flex flex-col items-center justify-center gap-8 md:flex-row md:gap-20">
            {t.contact.details.map((d) => (
              <div key={d.label}>
                <dt className="mb-1 text-[15px] text-[var(--quiet)]">{d.label}</dt>
                <dd className="text-[17px]" style={{ fontFamily: "var(--font-jost), sans-serif" }}>
                  <a href={d.href} dir="ltr" target="_blank" rel="noopener">
                    {d.value}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer className="pb-10 text-center text-sm text-[var(--quiet)]">{t.footer}</footer>
    </>
  );
}
