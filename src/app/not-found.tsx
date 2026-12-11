"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Tilt3D, { Depth } from "@/components/ui/Tilt3D";
import SceneBackground from "@/components/ui/SceneBackground";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AccessibilityWidget from "@/components/ui/AccessibilityWidget";
import CookieConsent from "@/components/ui/CookieConsent";
import BackToTop from "@/components/ui/BackToTop";
import { LanguageProvider, useLang } from "@/components/providers/LanguageProvider";

function Content() {
  const { t } = useLang();
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-[#12090c] text-[#f6ecef] antialiased">
      <SceneBackground />
      <Navbar />
      <main className="relative z-10 flex flex-1 items-center justify-center px-5 pb-20 pt-32">
        <Tilt3D
          max={12}
          className="w-full max-w-lg rounded-[2rem] border border-[#f0a0b5]/25 bg-gradient-to-br from-[#2a1219]/95 to-[#170c10]/95 px-8 py-12 text-center shadow-[0_30px_70px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:px-12"
        >
          <Depth z={20}>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f0a0b5]">
              {t.notFound.label}
            </p>
          </Depth>
          <Depth z={70}>
            <h1
              className="mt-3 text-[6.5rem] font-black leading-none tracking-tighter sm:text-[8.5rem]"
              style={{
                textShadow:
                  "0 2px 0 #7a1d38,0 4px 0 #6a1830,0 6px 0 #5a1428,0 8px 0 #4a1022,0 10px 0 #3a0e1d,0 26px 30px rgba(0,0,0,.6)",
              }}
            >
              404
            </h1>
          </Depth>
          <Depth z={45}>
            <p className="mt-4 text-sm leading-relaxed text-[#b9a3aa]">{t.notFound.desc}</p>
            <Link
              href="/"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#8c2347] px-6 py-3 text-sm font-bold text-white shadow-[0_12px_28px_-8px_rgba(140,35,71,0.8)] transition hover:-translate-y-0.5 hover:bg-[#a62b57]"
            >
              <ArrowLeft size={16} /> {t.notFound.back}
            </Link>
          </Depth>
        </Tilt3D>
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
      <AccessibilityWidget />
      <CookieConsent />
      <BackToTop />
    </div>
  );
}

export default function NotFound() {
  return (
    <LanguageProvider>
      <Content />
    </LanguageProvider>
  );
}
