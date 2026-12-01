import type { Content } from "./types";

const en: Content = {
  lang: "en",
  meta: {
    title: "La Maison Arrivée — Newborn Welcomes & Baby Celebrations, Riyadh",
    description:
      "Bespoke welcomes for new arrivals in Riyadh: hospital suite styling, welcome home setups, baby showers, gender reveals and giveaways.",
    keywords:
      "newborn welcome Riyadh, hospital room decoration Riyadh, baby shower Riyadh, gender reveal Riyadh, newborn giveaways, baby arrival",
  },
  nav: { services: "Services", contact: "Contact", switchLabel: "العربية", switchHref: "/ar" },
  hero: { line: "Luxury for every milestone" },
  services: {
    title: "Services",
    items: ["Hospital suites", "Welcome home", "Baby showers", "Gender reveals", "Giveaways"],
  },
  contact: {
    title: "Tell us your date",
    // TODO: placeholder, replace with the real WhatsApp number
    details: [
      { label: "WhatsApp", value: "+966 5X XXX XXXX" },
    ],
  },
  footer: "© 2026 La Maison Arrivée",
};

export default en;
