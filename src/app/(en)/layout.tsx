import type { Metadata } from "next";
import "../globals.css";
import t from "@/content/en";
import { fontVariables } from "../fonts";

export const metadata: Metadata = {
  title: t.meta.title,
  description: t.meta.description,
  keywords: t.meta.keywords,
  alternates: { languages: { ar: "/ar" } },
  openGraph: {
    title: "La Maison Arrivée",
    description: t.hero.line1 + " " + t.hero.line2 + ".",
    type: "website",
    locale: "en",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
