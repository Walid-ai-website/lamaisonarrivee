export type Lang = "en" | "ar";

export type Content = {
  lang: Lang;
  meta: { title: string; description: string; keywords: string };
  nav: {
    links: { label: string; href: string }[];
    cta: string;
    switchLabel: string;
    switchHref: string;
    homeHref: string;
  };
  hero: {
    pre: string;
    line1: string;
    line2: string;
    sub: string;
    primary: string;
    secondary: string;
    scroll: string;
  };
  philosophy: {
    eyebrow: string;
    line1: string;
    line2: string;
    p1: string;
    p2: string;
    caption: string;
    values: { title: string; label: string }[];
  };
  services: {
    eyebrow: string;
    title: string;
    items: { title: string; description: string; detail: string }[];
  };
  moments: {
    eyebrow: string;
    title: string;
    link: string;
    tiles: { category: string; title: string }[];
    note: string;
  };
  promise: { quote: string; by: string; place: string };
  contact: {
    eyebrow: string;
    line1: string;
    line2: string;
    em: string;
    intro: string;
    details: { label: string; value: string }[];
    firstName: string;
    lastName: string;
    phone: string;
    phonePlaceholder: string;
    email: string;
    date: string;
    datePlaceholder: string;
    occasion: string;
    occasionPlaceholder: string;
    notes: string;
    notesPlaceholder: string;
    submit: string;
    reply: string;
  };
  footer: {
    tagline: string;
    social: string[];
    rights: string;
    legal: string;
  };
};
