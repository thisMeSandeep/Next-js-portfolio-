import { HeroSection } from "@/components/hero/hero-section";
import { Navbar } from "@/components/layout/navbar";
import { BelowHero } from "@/components/sections/below-hero";
import { SelectedWork } from "@/components/sections/selected-work/selected-work";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col">
        <HeroSection />
        <BelowHero />

        <SelectedWork />
      </main>
    </>
  );
}
