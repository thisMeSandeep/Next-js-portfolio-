import { HeroSection } from "@/components/hero/hero-section";
import { Navbar } from "@/components/layout/navbar";
import { BelowHero } from "@/components/sections/below-hero";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col">
        <HeroSection />
        <BelowHero />

        {/* Placeholder — below-hero strip and the following sections land here. */}
        <section id="work" className="bg-canvas">
          <div className="container-content py-section">
            <p className="eyebrow">01 Selected work</p>
            <h2 className="mt-6 max-w-3xl text-heading text-ink md:text-heading-lg">
              Next section goes here.
            </h2>
          </div>
        </section>
      </main>
    </>
  );
}
