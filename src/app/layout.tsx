import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { LiquidBackground } from "@/components/ui/LiquidBackground";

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
  title: "Ennam Saikrishna | Backend Developer & Node.js Engineer",
  description:
    "Official portfolio and engineering architecture showcase of Ennam Saikrishna. Specializing in Node.js, Express, MySQL, multi-tenant SaaS backends, and high-reliability data systems.",
  keywords: [
    "Ennam Saikrishna",
    "Backend Developer",
    "Node.js Engineer",
    "Express.js",
    "MySQL",
    "Sequelize",
    "SaaS Architecture",
    "Hyderabad Software Engineer",
  ],
  authors: [{ name: "Ennam Saikrishna" }],
  creator: "Ennam Saikrishna",
  openGraph: {
    title: "Ennam Saikrishna | Backend Developer & Node.js Engineer",
    description: "ENGINEERING THE SYSTEMS BEHIND WHAT'S NEXT. Interactive engineering portfolio and architecture showcase.",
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
      <body className="min-h-full flex flex-col bg-[#080A09] text-[#F4F5F1] font-sans antialiased selection:bg-[#C4FF4D] selection:text-[#080A09] relative">
        <LiquidBackground />
        <Navigation />
        <main className="flex-1 pt-20 relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
