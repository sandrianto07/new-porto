import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import ContentProtection from "@/components/providers/ContentProtection";
import { PROFILE } from "@/lib/constants";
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

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://sandronn.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Bagas Sandrianto (Sandronnn) | Vibe Coder",
    template: "%s | Sandronnn",
  },
  description:
    "Official portfolio of Bagas Sandrianto Siregar (Sandronnn) — Vibe Coder, Web Developer, Graphic Designer, and Informatics Engineering student at UNUGIRI Bojonegoro.",
  keywords: [
    "Bagas Sandrianto",
    "Bagas Sandrianto Siregar",
    "Sandronnn",
    "Vibe Coder",
    "Web Developer",
    "Web Developer Bojonegoro",
    "Informatics Engineering",
    "UNUGIRI Bojonegoro",
    "Portfolio",
    "Bojonegoro",
  ],
  authors: [{ name: PROFILE.name, url: SITE_URL }],
  creator: PROFILE.name,
  publisher: "Sandronnn",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Bagas Sandrianto (Sandronnn) | Vibe Coder",
    description:
      "Vibe Coder, Web Developer, Graphic Designer & Informatics Engineering student at UNUGIRI Bojonegoro.",
    url: SITE_URL,
    siteName: "Sandronnn",
    type: "website",
    locale: "en_US",
    alternateLocale: ["id_ID"],
    images: [
      {
        url: "/images/bagas.jpg",
        width: 1200,
        height: 1200,
        alt: "Bagas Sandrianto Siregar — Sandronnn",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bagas Sandrianto (Sandronnn) | Vibe Coder",
    description:
      "Vibe Coder, Web Developer, Graphic Designer & Informatics Engineering student at UNUGIRI Bojonegoro.",
    images: ["/images/bagas.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Sandronnn — Bagas Sandrianto Siregar",
      inLanguage: ["en", "id"],
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: PROFILE.name,
      alternateName: ["Sandronnn", "Bagas Sandrianto"],
      jobTitle: "Vibe Coder & Informatics Engineering Student",
      description:
        "Vibe Coder, Web Developer, Graphic Designer, and Informatics Engineering student at Universitas Nahdlatul Ulama Sunan Giri Bojonegoro.",
      url: SITE_URL,
      image: `${SITE_URL}/images/bagas.jpg`,
      email: `mailto:${PROFILE.email}`,
      telephone: `+${PROFILE.whatsapp}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bojonegoro",
        addressRegion: "East Java",
        addressCountry: "ID",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Universitas Nahdlatul Ulama Sunan Giri Bojonegoro",
      },
      knowsAbout: [
        "Web Development",
        "Vibe Coding",
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "PHP",
        "CodeIgniter",
        "MySQL",
        "Graphic Design",
        "Internet of Things",
        "Robotics",
      ],
      sameAs: PROFILE.socials.map((s) => s.url),
    },
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ContentProtection />
        {children}
      </body>
    </html>
  );
}
