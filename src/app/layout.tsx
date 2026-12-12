import type { Metadata, Viewport } from "next";
import { Fraunces, IBM_Plex_Sans_Arabic, Inter, Noto_Naskh_Arabic } from "next/font/google";
import "./globals.css";

// The Story Machine type: Fraunces for display, Inter for text, each with an
// Arabic partner (Noto Naskh Arabic, IBM Plex Sans Arabic) second in its stack.
// No auto fallback on the Latin faces: its local font (Times, Arial) has Arabic
// glyphs and would catch Arabic text before the Arabic face.
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], adjustFontFallback: false });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], adjustFontFallback: false });
const naskh = Noto_Naskh_Arabic({ variable: "--font-naskh", subsets: ["arabic"] });
const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-plex-arabic",
  subsets: ["arabic"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: "General Knowledge Quiz · اختبار المعلومات العامة",
  description: "A bilingual (English / Arabic) general knowledge quiz.",
};

export const viewport: Viewport = {
  themeColor: "#fbf5e9",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={[fraunces.variable, inter.variable, naskh.variable, plexArabic.variable].join(" ")}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
