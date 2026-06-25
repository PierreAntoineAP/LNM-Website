import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const bebasNeue = Bebas_Neue({
  weight: "400",
  variable: "--font-bebas",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lyon Natation Métropole — Club de natation à Lyon",
  description:
    "Club de natation de Lyon — 2185 licenciés, 6 piscines, école de natation pour enfants et adultes, équipe compétition.",
  keywords: ["natation Lyon", "club natation", "LNM", "piscine Lyon", "école natation"],
  openGraph: {
    title: "Lyon Natation Métropole",
    description: "Club de natation à Lyon — 2185 licenciés, 6 piscines, école de natation.",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${bebasNeue.variable} ${inter.variable}`}>
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
