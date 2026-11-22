import type { Metadata } from "next";
import { Anton, Space_Grotesk, Roboto_Mono } from "next/font/google";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
});

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-grotesk",
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  weight: ["600"],
  style: ["normal", "italic"],
  variable: "--font-roboto-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Harun Njihia Muriuki — AI Engineer & Finacle Engineer",
  description:
    "AI engineer and Finacle core banking engineer in Nairobi, building RAG, graph analytics and full-stack systems for banking.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${grotesk.variable} ${robotoMono.variable}`}
    >
      <body className="font-body">
        <div className="grain" />
        {children}
      </body>
    </html>
  );
}