import type { Metadata, Viewport } from "next";
import { Readex_Pro } from "next/font/google";
import "./globals.css";

// Readex Pro is the design system's typeface; it covers Arabic and Latin.
const readex = Readex_Pro({
  variable: "--font-readex",
  subsets: ["arabic", "latin"],
});

export const metadata: Metadata = {
  title: "General Knowledge Quiz · اختبار المعلومات العامة",
  description: "A bilingual (English / Arabic) general knowledge quiz.",
};

export const viewport: Viewport = {
  themeColor: "#121c24",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" dir="ltr" className={readex.variable} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
