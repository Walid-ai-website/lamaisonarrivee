import type { Content } from "./types";

const en: Content = {
  lang: "en",
  meta: {
    title: "La Maison Arrivée — Baby Receptions, Riyadh & Doha",
    description:
      "Bespoke baby receptions in Riyadh and Doha: hospital suite styling, welcome home setups, baby showers, gender reveals and giveaways.",
    keywords:
      "baby reception Riyadh, baby reception Doha, newborn welcome, hospital room decoration Riyadh, baby shower Riyadh, gender reveal Riyadh, newborn giveaways, baby arrival",
  },
  nav: { switchLabel: "العربية", switchHref: "/ar" },
  hero: { what: "Baby receptions", line: "Luxury for every milestone" },
  services: {
    title: "Services",
    // In order: each has its own bouquet in GardenMotion.
    items: ["Hospital suites", "Welcome home", "Baby showers", "Gender reveals", "Giveaways"],
  },
  contact: { title: "Tell us your date", label: "WhatsApp", value: "053 000 92 93", href: "https://wa.me/966530009293" },
};

export default en;
