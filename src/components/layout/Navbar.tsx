"use client";

import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import ScrollLink, { scrollToSection } from "@/components/ui/ScrollLink";
import { useLang } from "@/components/providers/LanguageProvider";
import { PROFILE } from "@/lib/constants";

const IDS = ["home", "about", "projects", "skills", "experience", "certificates", "contact"] as const;

function LangToggle() {
  const { lang, setLang, t } = useLang();
  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className="flex items-center rounded-full border border-white/10 bg-white/5 p-0.5 text-[11px] font-bold"
    >
      {(["id", "en"] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`rounded-full px-2.5 py-1 transition ${
            lang === l ? "bg-[#f6ecef] text-[#2a0d16]" : "text-[#b9a3aa] hover:text-white"
          }`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export default function Navbar() {
  const { t } = useLang();
  const [active, setActive] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    // kalau ada #hash dari link lama: bersihkan dari URL lalu gulir
    if (window.location.hash) {
      const id = window.location.hash.slice(1);
      history.replaceState(null, "", window.location.pathname + window.location.search);
      setTimeout(() => scrollToSection(id), 50);
    }

    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      for (const id of IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= 180 && r.bottom >= 180) setActive(id);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = IDS.filter((id) => id !== "home");

  return (
    <header className="fixed left-0 right-0 top-4 z-50 px-4">
      <nav
        className={`mx-auto flex max-w-5xl items-center justify-between gap-3 rounded-full border px-5 py-3 backdrop-blur-xl transition-all duration-300 ${
          scrolled
            ? "border-white/15 bg-[#1b0f14]/90 shadow-[0_20px_40px_-12px_rgba(0,0,0,.7)]"
            : "border-white/10 bg-[#1b0f14]/60"
        }`}
      >
        <ScrollLink id="home" className="text-sm font-black tracking-tight">
          Sandronnn<span className="text-[#f0a0b5]">.</span>
        </ScrollLink>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((id) => (
            <ScrollLink
              key={id}
              id={id}
              className={`rounded-full px-3.5 py-2 text-xs font-medium transition ${
                active === id ? "bg-[#8c2347] text-white" : "text-[#b9a3aa] hover:bg-white/10 hover:text-white"
              }`}
            >
              {t.nav[id as keyof typeof t.nav] as string}
            </ScrollLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <LangToggle />
          <a
            href={`mailto:${PROFILE.email}`}
            className="hidden items-center gap-2 rounded-full bg-[#f6ecef] px-4 py-2.5 text-xs font-semibold text-[#2a0d16] transition hover:bg-[#f0a0b5] md:flex"
          >
            {t.nav.talk} <ArrowUpRight size={14} />
          </a>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-full p-2 md:hidden"
            aria-label={t.nav.toggleMenu}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="mx-auto mt-2 max-w-5xl rounded-3xl border border-white/10 bg-[#1b0f14] p-4 shadow-xl md:hidden">
          {links.map((id) => (
            <ScrollLink
              key={id}
              id={id}
              onClick={() => setMenuOpen(false)}
              className="block rounded-xl px-4 py-3 text-sm font-medium hover:bg-white/10"
            >
              {t.nav[id as keyof typeof t.nav] as string}
            </ScrollLink>
          ))}
        </div>
      )}
    </header>
  );
}
