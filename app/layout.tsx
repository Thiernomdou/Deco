import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Architecte-IA Africa - Redécorez votre intérieur en 10 secondes",
  description:
    "Visualisez la rénovation de votre intérieur avec l'IA. Moins de 1$ (500 FCFA) par design HD via Mobile Money.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}

