import type { Content } from "@/content/types";
import Motion from "./Motion";

// The oval from the logo, as four arcs running from the crown down to the
// jasmine at its foot, so the gold thread can arrive at the top and split.
const ovalArcs = [
  "M289.5 1.5A288 393.5 0 0 1 366.32 774.24",
  "M289.5 1.5A288 393.5 0 0 0 212.68 774.24",
  "M289.5 21.5A268 373.5 0 0 1 376.34 748.35",
  "M289.5 21.5A268 373.5 0 0 0 202.66 748.35",
];

export default function Site({ t }: { t: Content }) {
  return (
    <div id="site">
      <svg id="thread" aria-hidden="true">
        <path pathLength={1} />
      </svg>

      <header className="top">
        <nav>
          <a href="#services">{t.nav.services}</a>
          <a href="#contact">{t.nav.contact}</a>
        </nav>
        <a href={t.nav.switchHref} lang={t.lang === "en" ? "ar" : "en"} className="other-script">
          {t.nav.switchLabel}
        </a>
      </header>

      <main>
        <section className="hero">
          <div className="word" role="img" aria-label="La Maison Arrivée Riyadh">
            <span className="line line-1" />
            <span className="line line-2" />
            <span className="foil riyadh" />
            <span className="foil accent" />
          </div>
          <h1 className="tagline display">
            {t.hero.line.split(" ").map((w, i) => (
              <span key={i} className="rise" style={{ "--i": i } as React.CSSProperties}>
                <span>{w}</span>{" "}
              </span>
            ))}
          </h1>
        </section>

        <section id="services" className="services">
          <h2 className="sr-only">{t.services.title}</h2>
          <ul>
            {t.services.items.map((item) => (
              <li key={item} className="service display">
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="contact">
          <div className="oval">
            <svg viewBox="0 0 579 832" aria-hidden="true">
              {ovalArcs.map((d) => (
                <path key={d} d={d} pathLength={1} />
              ))}
            </svg>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-jasmine.svg" alt="" width={579} height={832} className="jasmine" />
            <div className="inside">
              <h2 className="display">{t.contact.title}</h2>
              <dl>
                {t.contact.details.map((d) => (
                  <div key={d.label}>
                    <dt>{d.label}</dt>
                    <dd>
                      <a href={d.href} dir="ltr" target="_blank" rel="noopener">
                        {d.value}
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </main>

      <footer>{t.footer}</footer>
      <Motion />
    </div>
  );
}
