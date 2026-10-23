import localFont from "next/font/local";
import { Cormorant_Garamond } from "next/font/google";

// Sansation by Bernd Montag — the typeface of the Blooming Lotus Yoga wordmark.
// Shipped unmodified per the font licence (src/fonts/LICENSE-Sansation.txt).
export const sansation = localFont({
  src: [
    { path: "../fonts/Sansation_Light.ttf", weight: "300", style: "normal" },
    { path: "../fonts/Sansation_Regular.ttf", weight: "400", style: "normal" },
    { path: "../fonts/Sansation_Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-sansation",
  display: "swap",
  fallback: ["Segoe UI", "Helvetica Neue", "Arial", "sans-serif"],
});

// Cormorant Garamond — the display serif for the hero and wordmark.
export const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});
