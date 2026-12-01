import type { Metadata } from "next";
import "../../globals.css";
import t from "@/content/ar";
import { fontVariables } from "../../fonts";

export const metadata: Metadata = {
  metadataBase: new URL("https://lamaisonarrivee.com"),
  title: t.meta.title,
  description: t.meta.description,
  keywords: t.meta.keywords,
  alternates: { languages: { en: "/" } },
  openGraph: {
    title: t.meta.title,
    description: t.hero.what + ". " + t.hero.line + ".",
    siteName: "لا ميزون أريفيه",
    url: "/ar",
    type: "website",
    locale: "ar_SA",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "لا ميزون أريفيه، الرياض والدوحة: أحصنة كاروسيل وردية وزرقاء بين الزهور" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.jpg"] },
};

export default function ArabicRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
