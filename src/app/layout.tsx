
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import ContentProtection from "@/components/providers/ContentProtection";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  title: {
    default: "Bagas Sandrianto | Web Developer",
    template: "%s | Bagas Sandrianto",
  },
  description:
    "Portfolio Bagas Sandrianto Siregar — Informatics Engineering Student, Web Developer, dan pengembang sistem informasi.",
  keywords: [
    "Bagas Sandrianto",
    "Web Developer",
    "Informatics Engineering",
    "Portfolio",
    "Bojonegoro",
  ],
  authors: [{ name: "Bagas Sandrianto Siregar" }],
  openGraph: {
    title: "Bagas Sandrianto | Portfolio",
    description: "Web Developer & Informatics Engineering Student.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ContentProtection />
        {children}
      </body>
    </html>
  );
}
