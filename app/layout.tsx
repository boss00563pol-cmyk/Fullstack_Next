import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Porsche Task Studio",
  description: "A Porsche-inspired full-stack experience for managing tasks.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <div className="site-shell">
          <header className="site-nav">
            <Link className="brand" href="/">
              Oneless Studio
            </Link>
            <NavBar />
          </header>
          <div className="site-main">{children}</div>
          <footer className="site-footer">
            Inspired by Porsche.com &mdash; Educational project
          </footer>
        </div>
      </body>
    </html>
  );
}
