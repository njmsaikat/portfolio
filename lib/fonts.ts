import { Inter, JetBrains_Mono, Noto_Sans_Bengali } from "next/font/google";

export const bodyFont = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
  display: "swap",
});

export const technicalFont = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-technical",
  display: "swap",
  // Not preloaded: small labels only, so it shouldn't compete with the body font.
  preload: false,
});

// Bangla pages only (/bn/*): applied on the content wrapper, not globally.
export const banglaFont = Noto_Sans_Bengali({
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bangla",
  display: "swap",
  // Not preloaded: a preload would fetch it (~105 KB) on every English page too.
  // Its unicode-range means browsers download it only where Bangla text appears.
  preload: false,
});
