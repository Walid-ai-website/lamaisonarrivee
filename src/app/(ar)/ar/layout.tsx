import type { Metadata } from "next";
import "../../globals.css";
import t from "@/content/ar";
import { fontVariables } from "../../fonts";

export const metadata: Metadata = {
  title: t.meta.title,
  description: t.meta.description,
  keywords: t.meta.keywords,
  alternates: { languages: { en: "/" } },
  openGraph: {
    title: "لا ميزون أريفيه",
    description: t.hero.line1 + " " + t.hero.line2 + ".",
    type: "website",
    locale: "ar_SA",
  },
};

export default function ArabicRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
