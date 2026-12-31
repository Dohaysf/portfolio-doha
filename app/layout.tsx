import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Doha Yousfi | Full-Stack & AI Engineer",
  description: "Portfolio of Doha Yousfi, Computer Engineer: full-stack web applications and AI integration.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,800;1,600&family=Figtree:wght@400;500;700&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
