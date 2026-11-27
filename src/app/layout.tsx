import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "La Maison Arrivée — Luxury Wedding & Events, Monaco · Paris",
  description: "Bespoke wedding design and event curation on the Côte d'Azur and Paris. Floral architecture, venue transformation, couture table design.",
  keywords: "luxury wedding Monaco, wedding planner Paris, event decoration Côte d'Azur, bespoke wedding design",
  openGraph: {
    title: "La Maison Arrivée",
    description: "Where every detail is a conversation between craft and desire.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
