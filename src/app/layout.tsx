import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/ui/CustomCursor";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Harish Kumar — Full Stack Developer",
  description:
    "Full Stack Developer specializing in MERN & PERN stacks. Building scalable, high-performance web applications for real-world business impact.",
  keywords: [
    "Full Stack Developer",
    "React",
    "Next.js",
    "Node.js",
    "MERN",
    "PERN",
    "Freelance Developer",
    "Harish Kumar",
  ],
  authors: [{ name: "Harish Kumar" }],
  openGraph: {
    title: "Harish Kumar — Full Stack Developer",
    description:
      "Building scalable, high-performance web applications for real-world business impact.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      {/* suppressHydrationWarning: browser extensions (e.g. Grammarly) inject attributes like
          cz-shortcut-listen into <body> after hydration, causing a benign mismatch warning */}
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        style={{ background: "#050505", color: "#f0f0f0" }}
        suppressHydrationWarning
      >
        <CustomCursor />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
