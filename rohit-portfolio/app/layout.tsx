import type { Metadata, Viewport } from "next";
import { Orbitron, Inter } from "next/font/google";
import "./globals.css";

// Orbitron: sci-fi display font for headings and hero text
const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

// Inter: clean sans-serif for body text and UI elements
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rohit Kumar Lakra — Full Stack Developer",
  description:
    "Portfolio of Rohit Kumar Lakra, a Full Stack Developer based in Bengaluru, Karnataka. Specializing in React, Node.js, Spring Boot, and modern web technologies.",
  keywords: [
    "Rohit Kumar Lakra",
    "Full Stack Developer",
    "React",
    "Node.js",
    "Spring Boot",
    "Bengaluru",
    "Portfolio",
  ],
  authors: [{ name: "Rohit Kumar Lakra" }],
  openGraph: {
    title: "Rohit Kumar Lakra — Full Stack Developer",
    description:
      "Portfolio of Rohit Kumar Lakra, a Full Stack Developer based in Bengaluru, Karnataka.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rohit Kumar Lakra — Full Stack Developer",
    description:
      "Portfolio of Rohit Kumar Lakra, a Full Stack Developer based in Bengaluru, Karnataka.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${inter.variable} h-full`}
    >
      <body
        className="min-h-full antialiased"
        style={{ backgroundColor: "#0a0a0f", color: "#e2e8f0" }}
        suppressHydrationWarning
      >
        {/* Skip-to-main-content link for keyboard users */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:rounded focus:bg-cyan-500 focus:px-4 focus:py-2 focus:text-black focus:font-semibold"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
