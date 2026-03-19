"use client";

import { ThemeProvider } from "next-themes";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className="bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300">
        {/* Bọc toàn site */}
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navbar />          {/* Navbar 1 lần */}
          <main>{children}</main> {/* Nội dung chính */}
          <Footer />          {/* Footer 1 lần */}
        </ThemeProvider>
      </body>
    </html>
  );
}