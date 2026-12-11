import { Header } from "@/components/Header";
import { HashScroll } from "@/components/HashScroll";
import { Hero } from "@/components/Hero";
import { CtaStrip } from "@/components/CtaStrip";
import { GrowthStack } from "@/components/GrowthStack";
import { AboutTeaser } from "@/components/AboutTeaser";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <HashScroll />
      <Header />
      <main className="relative isolate">
        <Hero />
        <CtaStrip />
        <GrowthStack />
        <AboutTeaser />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
