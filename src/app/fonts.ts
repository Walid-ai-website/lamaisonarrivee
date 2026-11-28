import { Cormorant_Garamond, Montserrat, Jost, Amiri, IBM_Plex_Sans_Arabic } from "next/font/google";

// Self-hosted at build time by next/font. (A CSS @import of Google Fonts in
// globals.css was silently dropped from the build, so no custom font loaded.)
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400"],
  variable: "--font-montserrat",
  display: "swap",
});
const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-jost",
  display: "swap",
});
const amiri = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
});
const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["300", "400", "500"],
  variable: "--font-plex-arabic",
  display: "swap",
});

export const fontVariables = [cormorant, montserrat, jost, amiri, plexArabic]
  .map((f) => f.variable)
  .join(" ");
