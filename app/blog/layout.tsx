import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";

/**
 * No hero here, so the nav renders in its past-hero (solid) state from the top.
 */
export default function BlogLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Navbar hasHero={false} />
      <main className="flex flex-1 flex-col bg-canvas pt-[var(--height-nav)]">
        {children}
      </main>
      <Footer />
    </>
  );
}
