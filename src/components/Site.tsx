import type { Content } from "@/content/types";
import GardenMotion from "./GardenMotion";

export default function Site({ t }: { t: Content }) {
  return (
    <main id="garden">
      <header className="bar">
        <a href={t.contact.href} target="_blank" rel="noopener">
          {t.contact.label}
        </a>
        <a href={t.nav.switchHref} lang={t.lang === "en" ? "ar" : "en"} className="other-script">
          {t.nav.switchLabel}
        </a>
      </header>

      <div className="stage">
        <div className="tint" aria-hidden="true" />

        <section className="services" aria-label={t.services.title}>
          {t.services.items.map((item, i) => (
            <div key={item} className={i % 2 ? "service far" : "service"}>
              <h2 className="display">{item}</h2>
            </div>
          ))}
        </section>

        <canvas className="flowers" aria-hidden="true" />

        <section className="hero">
          <div className="logo" role="img" aria-label="La Maison Arrivée, Riyadh and Doha">
            {["name", "cities", "accent"].map((part) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={part} src={`/logo-${part}.svg`} alt="" width={828} height={549} />
            ))}
          </div>
          <h1 className="display">{t.hero.what}</h1>
          <p className="line">{t.hero.line}</p>
        </section>

        <section className="end" id="contact">
          <h2 className="display">{t.contact.title}</h2>
          <p>{t.contact.label}</p>
          <a className="call" href={t.contact.href} dir="ltr" target="_blank" rel="noopener">
            {t.contact.value}
          </a>
        </section>
      </div>
      <GardenMotion />
    </main>
  );
}
