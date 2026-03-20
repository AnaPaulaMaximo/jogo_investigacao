import type { Metadata } from "next";
import { Inter, Caveat, Special_Elite } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
});

const specialElite = Special_Elite({
  variable: "--font-special-elite",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jogo de Investigação",
  description: "Resolva crimes gerados dinamicamente com IA",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${inter.variable} ${caveat.variable} ${specialElite.variable} antialiased font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
