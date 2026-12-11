"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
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
      className="relative flex items-center rounded-full border border-white/15 bg-black/30 p-0.5 text-[11px] font-bold shadow-inner"
    >
      {(["id", "en"] as const).map((l) => {
        const active = lang === l;
        return (
          <button
            key={l}
            type="button"
            onClick={() => setLang(l)}
            aria-pressed={active}
            className={`relative z-10 rounded-full px-2.5 py-1 transition-colors ${
              active ? "text-[#2a0d16]" : "text-[#b9a3aa] hover:text-white"
            }`}
          >
            {active && (
              <motion.span
                layoutId="lang-pill"
                transition={{ type: "spring", stiffness: 320, damping: 26 }}
                className="absolute inset-0 -z-10 rounded-full bg-[#f6ecef] shadow-[0_2px_10px_rgba(246,236,239,0.4)]"
              />
            )}
            {l.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}

export default function Navbar() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const [active, setActive] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  // Efek 3D tilt & spotlight mengikuti kursor
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const activeHover = useMotionValue(0);

  const sx = useSpring(mx, { stiffness: 180, damping: 20 });
  const sy = useSpring(my, { stiffness: 180, damping: 20 });
  const sa = useSpring(activeHover, { stiffness: 200, damping: 24 });

  const rotateY = useTransform(sx, [0, 1], [-2.5, 2.5]);
  const rotateX = useTransform(sy, [0, 1], [3, -3]);
  const gx = useTransform(sx, (v) => `${v * 100}%`);
  const gy = useTransform(sy, (v) => `${v * 100}%`);
  const spotlight = useMotionTemplate`radial-gradient(260px circle at ${gx} ${gy}, rgba(240,160,181,0.18), transparent 65%)`;

  useEffect(() => {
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

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduce || !scrolled || e.pointerType === "touch" || !navRef.current) return;
    const r = navRef.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
    activeHover.set(1);
  };

  const onPointerLeave = () => {
    mx.set(0.5);
    my.set(0.5);
    activeHover.set(0);
  };

  const links = IDS.filter((id) => id !== "home");

  return (
    <header
      className={`fixed left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "top-4 px-4" : "top-0 px-0"
      }`}
      style={{ perspective: 1100 }}
    >
      <motion.nav
        ref={navRef}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        style={{
          rotateX: reduce || !scrolled ? 0 : rotateX,
          rotateY: reduce || !scrolled ? 0 : rotateY,
          transformStyle: "preserve-3d",
          boxShadow: scrolled
            ? "inset 0 1px 0 rgba(255,255,255,0.2), 0 22px 45px -14px rgba(0,0,0,0.8), 0 0 25px -10px rgba(240,160,181,0.22)"
            : "none",
        }}
        className={`relative mx-auto flex items-center justify-between gap-3 overflow-hidden backdrop-blur-xl transition-all duration-300 ${
          scrolled
            ? "max-w-5xl rounded-full border border-[#f0a0b5]/25 bg-[#1b0f14]/90 px-5 py-2.5"
            : "max-w-full rounded-none border-b border-white/10 bg-[#12090c]/80 px-5 py-3.5 sm:px-10"
        }`}
      >
        {/* Spotlight kilau kursor */}
        {!reduce && (
          <motion.div
            aria-hidden
            style={{ background: spotlight, opacity: sa }}
            className="pointer-events-none absolute inset-0 rounded-full"
          />
        )}

        {/* Garis progres scroll di bagian bawah navbar */}
        <motion.div
          aria-hidden
          style={{ scaleX: progress, transformOrigin: "0% 50%" }}
          className={`pointer-events-none absolute bottom-0 h-[2px] rounded-full bg-gradient-to-r from-[#8c2347] via-[#f0a0b5] to-[#8c2347] ${
            scrolled ? "left-4 right-4" : "left-0 right-0"
          }`}
        />

        <div style={{ transform: "translateZ(16px)" }} className="relative z-10">
          <ScrollLink id="home" className="text-sm font-black tracking-tight">
            Sandronnn<span className="text-[#f0a0b5]">.</span>
          </ScrollLink>
        </div>

        <div
          style={{ transform: "translateZ(18px)" }}
          className="relative z-10 hidden items-center gap-1 rounded-full border border-white/5 bg-black/20 p-1 md:flex"
        >
          {links.map((id) => {
            const isActive = active === id;
            return (
              <ScrollLink
                key={id}
                id={id}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  isActive ? "text-white" : "text-[#b9a3aa] hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 300, damping: 26 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-b from-[#a62b57] to-[#7a1d38] shadow-[0_6px_18px_-4px_rgba(240,160,181,0.55),inset_0_1px_0_rgba(255,255,255,0.28)]"
                  />
                )}
                {t.nav[id as keyof typeof t.nav] as string}
              </ScrollLink>
            );
          })}
        </div>

        <div style={{ transform: "translateZ(16px)" }} className="relative z-10 flex items-center gap-2">
          <LangToggle />
          <a
            href={`mailto:${PROFILE.email}`}
            className="hidden items-center gap-2 rounded-full bg-gradient-to-b from-[#f6ecef] to-[#e6d1d8] px-4 py-2 text-xs font-semibold text-[#2a0d16] shadow-[0_6px_16px_-4px_rgba(240,160,181,0.45),inset_0_1px_0_rgba(255,255,255,0.9)] transition hover:-translate-y-0.5 hover:from-[#f0a0b5] hover:to-[#e089a1] md:flex"
          >
            {t.nav.talk} <ArrowUpRight size={14} />
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-full border border-white/10 bg-white/5 p-2 transition hover:bg-white/10 md:hidden"
            aria-label={t.nav.toggleMenu}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, rotateX: -18 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, y: -10, rotateX: -14 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "50% 0%" }}
            className={`mx-auto max-w-5xl border-[#f0a0b5]/20 bg-[#1b0f14]/95 p-4 shadow-[0_24px_50px_-12px_rgba(0,0,0,0.85)] backdrop-blur-xl md:hidden ${
              scrolled ? "mt-2 rounded-3xl border" : "mt-0 rounded-b-3xl border-x border-b"
            }`}
          >
            {links.map((id) => {
              const isActive = active === id;
              return (
                <ScrollLink
                  key={id}
                  id={id}
                  onClick={() => setMenuOpen(false)}
                  className={`block rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-gradient-to-r from-[#8c2347] to-[#6e1832] text-white"
                      : "text-[#d9c6cc] hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {t.nav[id as keyof typeof t.nav] as string}
                </ScrollLink>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
