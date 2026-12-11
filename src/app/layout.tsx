
import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import ContentProtection from "@/components/providers/ContentProtection";
import "./globals.css";

const fontSans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const fontDisplay = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const fontMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  title: {
    default: "Bagas Sandrianto | Vibe Coder",
    template: "%s | Bagas Sandrianto",
  },
  description:
    "Portfolio Bagas Sandrianto Siregar — Informatics Engineering Student, Vibe Coder, and Information Systems Developer.",
  keywords: [
    "Bagas Sandrianto",
    "Sandronnn",
    "Vibe Coder",
    "Informatics Engineering",
    "Portfolio",
    "Bojonegoro",
  ],
  authors: [{ name: "Bagas Sandrianto Siregar" }],
  openGraph: {
    title: "Bagas Sandrianto | Portfolio",
    description: "Vibe Coder & Informatics Engineering Student.",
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
    <html lang="en">
      <body
        className={`${fontSans.variable} ${fontDisplay.variable} ${fontMono.variable} antialiased`}
      >
        <ContentProtection />
        {children}
      </body>
    </html>
  );
}
