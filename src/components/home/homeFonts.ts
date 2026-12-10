import { Bricolage_Grotesque } from "next/font/google";

/** Display face for home-page headings; exposed as the CSS variable --font-display. */
export const displayFont = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-display",
});
