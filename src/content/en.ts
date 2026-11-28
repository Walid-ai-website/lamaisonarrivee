import type { Content } from "./types";

const en: Content = {
  lang: "en",
  meta: {
    title: "La Maison Arrivée — Newborn Welcomes & Baby Celebrations, Riyadh",
    description:
      "Bespoke welcomes for new arrivals in Riyadh: hospital suite styling, welcome home setups, baby showers, gender reveals and aqiqah gatherings.",
    keywords:
      "newborn welcome Riyadh, hospital room decoration Riyadh, baby shower Riyadh, gender reveal Riyadh, aqiqah decoration, baby arrival",
  },
  nav: {
    links: [
      { label: "Philosophy", href: "#philosophy" },
      { label: "Services", href: "#services" },
      { label: "Moments", href: "#moments" },
      { label: "Contact", href: "#contact" },
    ],
    cta: "Plan Your Welcome",
    switchLabel: "العربية",
    switchHref: "/ar",
    homeHref: "/",
  },
  hero: {
    pre: "Riyadh · Newborn Welcomes",
    line1: "Every arrival",
    line2: "deserves a welcome",
    sub: "Bespoke styling for the first days of a new life, from the hospital suite to the welcome home and every celebration in between.",
    primary: "Plan Your Welcome",
    secondary: "Explore Our Services →",
    scroll: "Scroll",
  },
  philosophy: {
    eyebrow: "Our Philosophy",
    line1: "A house for",
    line2: "first moments",
    p1: "La Maison Arrivée was founded on a simple belief: the day a child arrives is one of the few days a family remembers forever, and it deserves to look the part.",
    p2: "We design every welcome around your family (your colours, your traditions, your little one's name) and take care of every detail, so you can spend those first days with your baby, not with the preparations.",
    caption: "From the very first day",
    values: [
      { title: "Bespoke", label: "Designed around your family" },
      { title: "Discreet", label: "Calm, private, on time" },
      { title: "Complete", label: "From concept to clear-up" },
    ],
  },
  services: {
    eyebrow: "The Atelier",
    title: "Our Services",
    items: [
      {
        title: "Hospital Suite Styling",
        description:
          "Your room becomes a welcome. Florals, a styled reception corner and personalised details for the family and friends who come to meet your baby.",
        detail: "Florals · Backdrop · Reception · Name details",
      },
      {
        title: "Welcome Home",
        description:
          "The front door, the entrance, the nursery. We prepare the house so your baby's first arrival home feels like an occasion.",
        detail: "Entrance · Balloons & florals · Nursery touches",
      },
      {
        title: "Baby Showers",
        description:
          "An afternoon for the mother-to-be, designed down to the last detail, from the table and backdrop to the favours guests take home.",
        detail: "Concept · Tablescape · Backdrop · Favours",
      },
      {
        title: "Gender Reveals",
        description:
          "The moment everyone is waiting for, staged with style. Intimate or grand, we design the reveal and everything around it.",
        detail: "Reveal concept · Setup · Styling",
      },
      {
        title: "Aqiqah & Welcome Gatherings",
        description:
          "Celebrating your newborn with family and friends, in a setting that honours tradition and feels entirely your own.",
        detail: "Majlis styling · Tables · Hospitality",
      },
      {
        title: "Gifts & Keepsakes",
        description:
          "Personalised gift boxes, chocolates and favours for visitors, with your baby's name and your colours carried through every piece.",
        detail: "Visitor gifts · Chocolates · Name cards",
      },
    ],
  },
  moments: {
    eyebrow: "Moments",
    title: "What We Design",
    link: "Plan your welcome →",
    tiles: [
      { category: "The first welcome", title: "Hospital Suites" },
      { category: "At home", title: "Welcome Home" },
      { category: "Before the arrival", title: "Baby Showers" },
      { category: "The big moment", title: "Gender Reveals" },
      { category: "With family", title: "Aqiqah Gatherings" },
    ],
    note: "Photographs of our work are coming soon.",
  },
  promise: {
    quote: "A child arrives only once. We make sure the welcome is remembered for a lifetime.",
    by: "La Maison Arrivée",
    place: "Riyadh",
  },
  contact: {
    eyebrow: "Plan Your Welcome",
    line1: "Every beautiful welcome",
    line2: "begins with a ",
    em: "conversation",
    intro:
      "Tell us about your little one and the welcome you have in mind. We will come back to you with ideas, options and a clear plan.",
    // TODO: placeholders, replace with the real WhatsApp number and email
    details: [
      { label: "WhatsApp", value: "+966 5X XXX XXXX" },
      { label: "Email", value: "bonjour@lamaisonarrivee.com" },
    ],
    firstName: "First Name",
    lastName: "Last Name",
    phone: "Mobile",
    phonePlaceholder: "05X XXX XXXX",
    email: "Email Address",
    date: "Due Date",
    datePlaceholder: "Expected or actual date",
    occasion: "Occasion",
    occasionPlaceholder: "Hospital suite, welcome home, shower...",
    notes: "Your Ideas",
    notesPlaceholder: "Colours, your baby's name, the hospital or venue, anything you have in mind...",
    submit: "Send Enquiry",
    reply: "We will be in touch shortly.",
  },
  footer: {
    tagline: "Riyadh · Newborn Welcomes & Celebrations",
    social: ["Instagram", "TikTok"],
    rights: "La Maison Arrivée. All rights reserved.",
    legal: "Privacy Policy · Terms of Service",
  },
};

export default en;
