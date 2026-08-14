import { Cairo, IBM_Plex_Mono, Manrope } from "next/font/google";

/**
 * Self-hosted at build time by `next/font` — no request to Google at runtime,
 * no layout shift, and no third-party origin on the critical path.
 *
 * **Standing in for the brand sheet's pair.** The sheet specifies Tajawal for
 * Arabic and Satoshi for Latin. Neither ships here:
 *
 * - *Arabic → Cairo.* The nearest freely-licensed match — the same geometric,
 *   modern, low-contrast register as Tajawal, and variable, so the 300–700
 *   range comes from one file instead of five static cuts.
 * - *Latin → Manrope*, which was already in place and is close enough to
 *   Satoshi in proportion and aperture that swapping it would be motion
 *   without improvement. Satoshi is a Fontshare face requiring manual
 *   download and self-hosting, not an npm install.
 *
 * Replace both with the licensed originals when they are supplied; only this
 * file and the `--font-*` tokens need to change.
 */

export const arabic = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-arabic-face",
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
  arabic.variable,
  manrope.variable,
  plexMono.variable,
].join(" ");
