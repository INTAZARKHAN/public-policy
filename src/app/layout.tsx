// src/app/layout.tsx
import React from "react";
import type { Metadata } from "next";
import "../styles/globals.css";            // global Tailwind imports
import Navbar from "@/components/Navbar";  // client component (has "use client")
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "GovPolicy Portal",
  description: "Government & Public Policy Portal — Next.js 15 + TypeScript + Tailwind",
};

type Props = {
  children: React.ReactNode;
};

const RootLayout: React.FC<Props> = ({ children }) => {
  return (
    <html lang="en">
      <head />
      <body className="bg-gray-50 text-gray-800 min-h-screen flex flex-col">
        {/* Accessibility: skip link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 rounded bg-white px-3 py-2 shadow"
        >
          Skip to content
        </a>

        {/* Global navbar (if your Navbar is fixed, keep it fixed in the component) */}
        <Navbar />

        {/* main content — add top padding to avoid overlap with fixed navbar */}
        <main id="main-content" className="flex-1 pt-24 max-w-7xl mx-auto w-full px-6">
          {children}
        </main>

        {/* Global footer */}
        <Footer />
      </body>
    </html>
  );
};

export default RootLayout;
