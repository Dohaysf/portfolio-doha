import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";

const police = Bricolage_Grotesque({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Doha Yousfi, ingénieure full stack",
  description: "Portfolio de Doha Yousfi : projets, parcours et compétences.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className={police.className}>{children}</body>
    </html>
  );
}
