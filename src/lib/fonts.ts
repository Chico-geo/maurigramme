import { IBM_Plex_Sans_Arabic, IBM_Plex_Mono, Manrope } from "next/font/google";

/**
 * Self-hosted at build time by `next/font` — no request to Google at runtime,
 * no layout shift, and no third-party origin on the critical path.
 *
 * IBM Plex Sans Arabic and IBM Plex Mono share a design system, so the
 * technical/numeric layer sits coherently against Arabic copy.
 */

export const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-plex-arabic",
  display: "swap",
});

export const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const fontVariables = [
  plexArabic.variable,
  manrope.variable,
  plexMono.variable,
].join(" ");
