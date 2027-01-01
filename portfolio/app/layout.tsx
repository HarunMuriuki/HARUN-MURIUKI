import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const cormorantGaramond = localFont({
  src: [
    {
      path: "./fonts/CormorantGaramond.woff2",
      weight: "400 700",
      style: "normal",
    },
    {
      path: "./fonts/CormorantGaramond-Italic.woff2",
      weight: "400 700",
      style: "italic",
    },
  ],
  variable: "--font-cormorant-garamond",
  display: "swap",
});

const cinzel = localFont({
  src: [
    {
      path: "./fonts/Cinzel.woff2",
      weight: "400 700",
      style: "normal",
    },
  ],
  variable: "--font-cinzel",
  display: "swap",
});

const publicSans = localFont({
  src: [
    {
      path: "./fonts/PublicSans.woff2",
      weight: "400 600",
      style: "normal",
    },
  ],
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
