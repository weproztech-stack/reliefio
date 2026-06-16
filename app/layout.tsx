// app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css"; // Next.js ka default global CSS path
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Brand metadata optimized for Reliefio Health Tech
export const metadata: Metadata = {
  title: "Reliefio Health Tech | Healthcare at Your Fingertips",
  description: "Instant Doctor consultations, expert Physiotherapists, and rapid Lab Diagnostics delivered to your home in 30 minutes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 font-sans">
        {/* Global Navigation Bar */}
        <Navbar />
        
        {/* Dynamic Pages Area */}
        <main className="flex-grow">
          {children}
        </main>
        
        {/* Global Footer Layout */}
        <Footer />
      </body>
    </html>
  );
}