"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Tilt3D, { Depth } from "@/components/ui/Tilt3D";
import { LanguageProvider, useLang } from "@/components/providers/LanguageProvider";

function Content() {
  const { t } = useLang();
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#12090c] px-5 text-[#f6ecef]">
      <Tilt3D
        max={16}
        className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#2a1219] to-[#170c10] px-10 py-12 text-center"
      >
        <Depth z={20}>
          <p className="text-sm font-semibold text-[#f0a0b5]">{t.notFound.label}</p>
        </Depth>
        <Depth z={90}>
          <h1
            className="mt-3 text-[7rem] font-black leading-none tracking-tighter sm:text-[9rem]"
            style={{
              textShadow:
                "0 2px 0 #7a1d38,0 4px 0 #6a1830,0 6px 0 #5a1428,0 8px 0 #4a1022,0 10px 0 #3a0e1d,0 26px 30px rgba(0,0,0,.6)",
            }}
          >
            404
          </h1>
        </Depth>
        <Depth z={50}>
          <p className="mt-4 text-sm text-[#b9a3aa]">{t.notFound.desc}</p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#8c2347] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#a62b57]"
          >
            <ArrowLeft size={16} /> {t.notFound.back}
          </Link>
        </Depth>
      </Tilt3D>
    </main>
  );
}

export default function NotFound() {
  return (
    <LanguageProvider>
      <Content />
    </LanguageProvider>
  );
}
