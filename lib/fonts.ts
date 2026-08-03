import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";

/**
 * Self-hosted Geist Sans + Geist Mono.
 * Exposed to CSS as --font-geist-sans / --font-geist-mono, which
 * globals.css maps onto the --font-sans / --font-mono theme tokens.
 */
export const fontSans = GeistSans;
export const fontMono = GeistMono;

export const fontVariables = `${GeistSans.variable} ${GeistMono.variable}`;
