import type { Content } from "./types";

const ar: Content = {
  lang: "ar",
  meta: {
    title: "لا ميزون أريفيه — استقبال المواليد واحتفالاتهم في الرياض",
    description:
      "تنسيقات خاصة لاستقبال المواليد في الرياض: تجهيز جناح المستشفى، الاستقبال في المنزل، حفلات استقبال المولود، كشف جنس المولود، والتوزيعات.",
    keywords:
      "استقبال مولود الرياض, تنسيق غرفة ولادة, تزيين جناح المستشفى, حفلة استقبال مولود, كشف جنس المولود, توزيعات مواليد",
  },
  nav: { services: "خدماتنا", contact: "تواصل معنا", switchLabel: "English", switchHref: "/" },
  hero: { line: "فخامة تليق بكل لحظة" },
  services: {
    title: "خدماتنا",
    items: ["أجنحة المستشفى", "الاستقبال في المنزل", "حفلات استقبال المولود", "كشف جنس المولود", "التوزيعات"],
  },
  contact: {
    title: "أخبرونا بموعدكم",
    // TODO: placeholder, replace with the real WhatsApp number
    details: [
      { label: "واتساب", value: "+966 5X XXX XXXX" },
    ],
  },
  footer: "© 2026 لا ميزون أريفيه",
};

export default ar;
