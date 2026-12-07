import type { Metadata } from "next";
import { Syne, Fraunces, Plus_Jakarta_Sans, Space_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "MAISON FORMA — Next-Generation Digital Furniture Showroom",
  description:
    "Discover thoughtfully designed contemporary furniture in an interactive neo-playful luxury catalog. Sculptural silhouettes, tactile materials, and spatial inspiration.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${fraunces.variable} ${jakarta.variable} ${spaceMono.variable} h-full`}
    >
      <body className="min-h-full bg-[#F6F1E8] text-[#20201E] antialiased selection:bg-[#D9F36A] selection:text-[#20201E]">
        {children}
      </body>
    </html>
  );
}
