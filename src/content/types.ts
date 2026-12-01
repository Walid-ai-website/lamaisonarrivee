export type Lang = "en" | "ar";

export type Content = {
  lang: Lang;
  meta: { title: string; description: string; keywords: string };
  nav: { switchLabel: string; switchHref: string };
  hero: { what: string; line: string };
  services: { title: string; items: string[] };
  contact: { title: string; label: string; value: string; href: string };
};
