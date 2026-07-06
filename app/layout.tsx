import { Space_Grotesk, Inter } from "next/font/google";
import type { Metadata } from "next";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Platform A | Residential Construction Marketplace",
  description:
    "Find verified residential contractors, compare bids, source materials smarter, and move your project into SiteProof when construction starts.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`scroll-smooth ${spaceGrotesk.variable} ${inter.variable}`}>
      <body className={`min-h-screen font-sans ${spaceGrotesk.className}`} data-theme="light">
        {children}
      </body>
    </html>
  );
}
