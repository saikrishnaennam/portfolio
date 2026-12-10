import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { GalaxyCanvas } from "@/components/ui/GalaxyCanvas";
import { ScrollProgressBeam } from "@/components/ui/ScrollProgressBeam";
import { CosmicCommandPalette } from "@/components/ui/CosmicCommandPalette";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ennam Sai Krishna | Backend-Focused Full-Stack Developer",
  description:
    "Cosmic engineering portfolio of Ennam Sai Krishna — Node.js, TypeScript, Express.js, MySQL, Sequelize & Redis. Multi-tenant SaaS payroll, GST/TDS accounting, and high-reliability APIs.",
  keywords: [
    "Ennam Sai Krishna",
    "Backend Developer",
    "Node.js Engineer",
    "TypeScript",
    "Express.js",
    "MySQL",
    "Redis",
    "Sequelize",
    "SaaS Architecture",
    "Hyderabad Software Engineer",
  ],
  authors: [{ name: "Ennam Sai Krishna" }],
  creator: "Ennam Sai Krishna",
  openGraph: {
    title: "Ennam Sai Krishna | Backend-Focused Full-Stack Developer",
    description: "ARCHITECTING GALAXIES OF RELIABLE CODE. Interactive cosmic engineering portfolio & live backend lab.",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full dark`}
    >
      <body className="min-h-full flex flex-col bg-[#030308] text-[#F8FAFC] font-sans antialiased selection:bg-[#8B5CF6] selection:text-white relative">
        <ScrollProgressBeam />
        <GalaxyCanvas />
        <CosmicCommandPalette />
        <Navigation />
        <main className="flex-1 pt-20 relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
