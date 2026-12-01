export type Lang = "en" | "ar";

export type Content = {
  lang: Lang;
  meta: { title: string; description: string; keywords: string };
  nav: { services: string; contact: string; switchLabel: string; switchHref: string };
  hero: { line: string };
  services: { title: string; items: string[] };
  contact: { title: string; details: { label: string; value: string; href: string }[] };
  footer: string;
};
