import { HeroSection } from "@/components/hero/hero-section";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { AboutContact } from "@/components/sections/about-contact/about-contact";
import { Approach } from "@/components/sections/approach";
import { BelowHero } from "@/components/sections/below-hero";
import { Capabilities } from "@/components/sections/capabilities/capabilities";
import { Experience } from "@/components/sections/experience";
import { SelectedWork } from "@/components/sections/selected-work/selected-work";
import { Stack } from "@/components/sections/stack";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col">
        <HeroSection />
        <BelowHero />
        <SelectedWork />
        <Capabilities />
        <Approach />
        <Stack />
        <Experience />
        <AboutContact />
      </main>
      <Footer />
    </>
  );
}
