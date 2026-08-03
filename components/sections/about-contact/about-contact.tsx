import Image from "next/image";

import { About } from "@/components/sections/about-contact/about";
import { Contact } from "@/components/sections/about-contact/contact";

/**
 * About and Contact share one backdrop that runs taller than the viewport.
 */
export function AboutContact() {
  return (
    <div className="relative isolate min-h-[130vh] overflow-hidden bg-surface-warm">
      <Image
        src="/background.png"
        alt=""
        fill
        sizes="100vw"
        aria-hidden
        className="-z-10 object-cover object-center"
      />
      {/* The backdrop is a light image — mute it so light type stays readable. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 hidden bg-canvas/85 dark:block"
      />

      <About />
      <Contact />
    </div>
  );
}
