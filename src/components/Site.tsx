import type { Content } from "@/content/types";
import Navigation from "./Navigation";
import Hero from "./Hero";
import Philosophy from "./Philosophy";
import Services from "./Services";
import Portfolio from "./Portfolio";
import Testimonial from "./Testimonial";
import CTA from "./CTA";
import Footer from "./Footer";

export default function Site({ t }: { t: Content }) {
  return (
    <main>
      <Navigation t={t} />
      <Hero t={t} />
      <Philosophy t={t} />
      <Services t={t} />
      <Portfolio t={t} />
      <Testimonial t={t} />
      <CTA t={t} />
      <Footer t={t} />
    </main>
  );
}
