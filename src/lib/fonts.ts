import { Plus_Jakarta_Sans, Sora } from "next/font/google";

export const bodyFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const displayFont = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
