import type { Metadata } from "next";
import "../globals.css";
import t from "@/content/en";
import { fontVariables } from "../fonts";

export const metadata: Metadata = {
  metadataBase: new URL("https://lamaisonarrivee.com"),
  title: t.meta.title,
  description: t.meta.description,
  keywords: t.meta.keywords,
  alternates: { languages: { ar: "/ar" } },
  openGraph: {
    title: t.meta.title,
    description: t.hero.what + ". " + t.hero.line + ".",
    siteName: "La Maison Arrivée",
    url: "/",
    type: "website",
    locale: "en",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "La Maison Arrivée, Riyadh and Doha: pink and blue carousel horses among flowers" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.jpg"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
