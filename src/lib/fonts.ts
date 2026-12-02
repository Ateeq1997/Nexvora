import { IBM_Plex_Mono, Instrument_Serif, Manrope, Space_Grotesk } from "next/font/google";

/** Body copy. */
export const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

/** Headlines: tight, geometric grotesk. */
export const displayFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

/** Editorial accent words inside headlines (italic serif). */
export const serifFont = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

/** Small uppercase labels, counters and UI chrome. */
export const monoFont = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex",
  display: "swap",
});
