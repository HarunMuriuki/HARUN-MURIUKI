import type { Metadata } from "next";
import { Cinzel, Cormorant_Garamond, Public_Sans } from "next/font/google";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant-garamond",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

const publicSans = Public_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-public-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Harun Njihia Muriuki | Core Banking and AI Engineer",
  description:
    "Harun Njihia Muriuki is a software engineer working across Infosys Finacle core banking, applied AI and graph engineering, and full-stack development in Nairobi.",
  openGraph: {
    title: "Harun Njihia Muriuki | Core Banking and AI Engineer",
    description:
      "Engineering case studies in core banking, graph intelligence, applied AI and full-stack systems.",
    type: "website",
    locale: "en_KE",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorantGaramond.variable} ${cinzel.variable} ${publicSans.variable}`}>
      <body className="bg-night font-sans text-paper">
        <div className="grain" aria-hidden />
        {children}
      </body>
    </html>
  );
}
