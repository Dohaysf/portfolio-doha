
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Doha Yousfi | Computer Engineer & Full-Stack Developer",
  description:
    "Personal portfolio of Doha Yousfi, Computer Engineering student and Full-Stack Developer. Discover my skills, projects and professional journey.",
  keywords: [
    "Doha Yousfi",
    "Computer Engineer",
    "Full-Stack Developer",
    "Portfolio",
    "React",
    "Next.js",
    "Spring Boot",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
