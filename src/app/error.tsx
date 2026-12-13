"use client";

import Link from "next/link";
import { ArrowLeft, RotateCcw } from "lucide-react";
import Tilt3D, { Depth } from "@/components/ui/Tilt3D";
import SceneBackground from "@/components/ui/SceneBackground";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AccessibilityWidget from "@/components/ui/AccessibilityWidget";
import CookieConsent from "@/components/ui/CookieConsent";
import BackToTop from "@/components/ui/BackToTop";
import { LanguageProvider, useLang } from "@/components/providers/LanguageProvider";

function ErrorContent({ reset }: { reset: () => void }) {
  const { lang } = useLang();
  const copy =
    lang === "id"
      ? {
          tag: "Terjadi kesalahan",
          title: "Ups!",
          desc: "Terjadi kesalahan tak terduga saat memuat halaman ini.",
          retry: "Coba Lagi",
          home: "Kembali ke beranda",
        }
      : {
          tag: "Something went wrong",
          title: "Oops!",
          desc: "An unexpected error occurred while loading this page.",
          retry: "Try Again",
          home: "Back to home",
        };

  return (
    <main className="relative z-10 flex flex-1 items-center justify-center px-5 pb-20 pt-32">
      <Tilt3D
        max={12}
        className="w-full max-w-lg rounded-[2rem] border border-[#f0a0b5]/25 bg-gradient-to-br from-[#2a1219]/95 to-[#170c10]/95 px-8 py-12 text-center shadow-[0_30px_70px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:px-12"
      >
        <Depth z={20}>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f0a0b5]">{copy.tag}</p>
        </Depth>
        <Depth z={65}>
          <h1
            className="mt-3 text-6xl font-black leading-none tracking-tight sm:text-7xl"
            style={{
              textShadow:
                "0 2px 0 #7a1d38,0 4px 0 #6a1830,0 6px 0 #5a1428,0 18px 26px rgba(0,0,0,.6)",
            }}
          >
            {copy.title}
          </h1>
        </Depth>
        <Depth z={40}>
          <p className="mt-4 text-sm leading-relaxed text-[#b9a3aa]">{copy.desc}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={reset}
              className="btn-3d-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white"
            >
              <RotateCcw size={16} /> {copy.retry}
            </button>
            <Link
              href="/"
              className="btn-3d-secondary inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-[#f6ecef] hover:border-[#f0a0b5] hover:text-[#f0a0b5]"
            >
              <ArrowLeft size={16} /> {copy.home}
            </Link>
          </div>
        </Depth>
      </Tilt3D>
    </main>
  );
}

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <LanguageProvider>
      <div className="relative flex min-h-screen flex-col overflow-x-clip bg-[#12090c] text-[#f6ecef] antialiased">
        <SceneBackground />
        <Navbar />
        <ErrorContent reset={reset} />
        <div className="relative z-10">
          <Footer />
        </div>
        <AccessibilityWidget />
        <CookieConsent />
        <BackToTop />
      </div>
    </LanguageProvider>
  );
}
