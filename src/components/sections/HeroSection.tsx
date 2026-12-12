"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight, Braces, Cpu, Database } from "lucide-react";
import LanyardIdCard from "@/components/ui/LanyardIdCard";
import { ScrollLayer } from "@/components/ui/ScrollParallax3D";
import ScrollLink from "@/components/ui/ScrollLink";
import { useLang } from "@/components/providers/LanguageProvider";
import { pick } from "@/lib/i18n";
import { PROFILE } from "@/lib/constants";

/** Taruh foto di: public/images/bagas.jpg  (atau ganti path ini) */
const PHOTO_SRC = "/images/bagas.jpg";

/** Teks "ekstrusi" 3D: lapisan bayangan mengikuti arah kursor. */
function extrude(x: number, y: number) {
  const dx = 0.7 - x * 1.1;
  const dy = 0.9 - y * 0.9;
  const layers = Array.from({ length: 16 }, (_, i) => {
    const d = i + 1;
    return `${(dx * d).toFixed(1)}px ${(dy * d).toFixed(1)}px 0 hsl(343 62% ${Math.max(10, 36 - d * 1.6)}%)`;
  });
  layers.push(`${(dx * 26).toFixed(1)}px ${(dy * 26).toFixed(1)}px 36px rgba(0,0,0,.55)`);
  return layers.join(",");
}

const CUBE_FACES = [
  "rotateY(0deg)",
  "rotateY(90deg)",
  "rotateY(180deg)",
  "rotateY(270deg)",
  "rotateX(90deg)",
  "rotateX(-90deg)",
];

const CHIPS = [
  { label: "CodeIgniter", icon: Braces, pos: "right-[-3%] top-[26%]", z: 150, dur: 5 },
  { label: "MySQL", icon: Database, pos: "right-[1%] bottom-[24%]", z: 80, dur: 6.5 },
  { label: "ESP32", icon: Cpu, pos: "left-[1%] top-[7%]", z: 170, dur: 5.8 },
];

const CODE = [
  ["const", " bagas = {"],
  ["", '  role: "Vibe Coder",'],
  ["", '  stack: ["PHP", "MySQL"],'],
  ["", "};"],
];

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { t, lang } = useLang();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const sp = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.35 });

  const gridY = useTransform(sp, [0, 1], [0, 54]);
  const photoY = useTransform(sp, [0, 1], [0, -24]);
  const jsonY = useTransform(sp, [0, 1], [0, 56]);
  const cubeY = useTransform(sp, [0, 1], [0, -86]);
  const chipY0 = useTransform(sp, [0, 1], [0, -52]);
  const chipY1 = useTransform(sp, [0, 1], [0, 42]);
  const chipY2 = useTransform(sp, [0, 1], [0, -74]);
  const chipYs = [chipY0, chipY1, chipY2];

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 80, damping: 16 });
  const sy = useSpring(py, { stiffness: 80, damping: 16 });

  const textShadow = useTransform([sx, sy], ([x, y]: number[]) => extrude(x, y));

  function onMove(e: React.PointerEvent<HTMLElement>) {
    if (reduce || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    py.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  }

  function onLeave() {
    px.set(0);
    py.set(0);
  }

  return (
    <section
      ref={heroRef}
      id="home"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-32"
    >
      {/* lantai grid berperspektif */}
      <motion.div
        aria-hidden
        style={{ perspective: 700, y: reduce ? 0 : gridY }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] overflow-hidden"
      >
        <div
          className="absolute inset-x-[-50%] bottom-[-20%] h-[140%]"
          style={{
            transform: "rotateX(68deg)",
            transformOrigin: "50% 100%",
            backgroundImage:
              "linear-gradient(rgba(240,160,181,.2) 1px,transparent 1px),linear-gradient(90deg,rgba(240,160,181,.2) 1px,transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "linear-gradient(to top,black 10%,transparent 75%)",
            WebkitMaskImage: "linear-gradient(to top,black 10%,transparent 75%)",
          }}
        />
      </motion.div>

      <div className="container-main relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <ScrollLayer speed={-12}>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-[#d9c6cc] sm:mb-7">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              {t.hero.badge}
            </div>

            <p className="mb-2.5 text-sm font-semibold text-[#f0a0b5] sm:mb-3">{pick(PROFILE.greeting, lang)}</p>

            <motion.h1
              style={{ textShadow }}
              className="text-[clamp(2.9rem,13.5vw,3.75rem)] font-black leading-[0.95] tracking-[-0.05em] text-[#fbeff2] sm:text-6xl xl:text-[5.4rem]"
            >
              Bagas
              <br />
              Sandrianto
              <br />
              Siregar.
            </motion.h1>

            <p className="mt-7 max-w-xl text-base leading-7 text-[#b9a3aa] sm:mt-10 sm:text-lg sm:leading-8">
              {pick(PROFILE.description, lang)}
            </p>

            {/* Pilar fokus singkat agar langsung terbaca */}
            <div className="mt-5 flex flex-wrap gap-2 sm:mt-6">
              {(lang === "id"
                ? ["Full-Stack Web", "Vibe Coding", "Desain Visual", "IoT & Robotika"]
                : ["Full-Stack Web", "Vibe Coding", "Visual Design", "IoT & Robotics"]
              ).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-[#d9c6cc]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </ScrollLayer>

          <ScrollLayer speed={28} tilt={4} pop={false} className="mt-7 sm:mt-9">
            <div className="flex flex-wrap gap-3">
              <ScrollLink
                id="projects"
                className="inline-flex items-center gap-3 rounded-full bg-[#8c2347] px-6 py-4 text-sm font-semibold text-white shadow-[0_14px_30px_-8px_rgba(140,35,71,.8)] transition hover:-translate-y-1 hover:bg-[#a62b57]"
              >
                {t.hero.explore} <ArrowUpRight size={17} />
              </ScrollLink>
              <ScrollLink
                id="contact"
                className="rounded-full border border-white/15 bg-white/5 px-6 py-4 text-sm font-semibold transition hover:border-[#f0a0b5] hover:text-[#f0a0b5]"
              >
                {t.hero.contact}
              </ScrollLink>
            </div>
          </ScrollLayer>
        </motion.div>

        <ScrollLayer speed={-30} tilt={6} tiltY={-4}>
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
          <div className="relative mx-auto w-full max-w-[480px] pt-2">
            {/* ID Card 3D dengan Lanyard yang bisa ditarik & dilepaskan */}
            <motion.div style={{ y: reduce ? 0 : photoY }} className="relative z-20">
              <LanyardIdCard
                photoSrc={PHOTO_SRC}
                photoAlt={t.hero.photoAlt}
                name={PROFILE.name}
                role={t.hero.role}
                location={pick(PROFILE.location, lang)}
                dragHint={lang === "id" ? "Tarik & lepas" : "Drag & release"}
              />
            </motion.div>

            {/* jendela kode di depan sudut kiri bawah tanpa menutupi ID Card */}
            <motion.div
              style={{ y: reduce ? 0 : jsonY }}
              className="pointer-events-none absolute -left-[4%] bottom-[8%] z-30 hidden w-[40%] sm:block sm:-left-[10%]"
            >
              <motion.div
                animate={reduce ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#170c10]/95 p-3 shadow-2xl"
              >
                <div className="mb-2 flex gap-1.5">
                  <i className="h-2 w-2 rounded-full bg-[#f0a0b5]" />
                  <i className="h-2 w-2 rounded-full bg-white/25" />
                  <i className="h-2 w-2 rounded-full bg-white/25" />
                </div>
                <div className="font-mono text-[9px] leading-4 text-[#f6ecef]/85 sm:text-[10px]">
                  {CODE.map(([kw, rest], i) => (
                    <div key={i} className="whitespace-pre">
                      <span className="text-[#f0a0b5]">{kw}</span>
                      {rest}
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* chip melayang */}
            {CHIPS.map(({ label, icon: Icon, pos, dur }, i) => (
              <motion.div
                key={label}
                style={{ y: reduce ? 0 : chipYs[i] }}
                className={`pointer-events-none absolute z-30 ${pos}`}
              >
                <motion.div
                  animate={reduce ? undefined : { y: [0, -12, 0] }}
                  transition={{ duration: dur, repeat: Infinity, ease: "easeInOut" }}
                  className="flex items-center gap-1.5 rounded-full border border-white/15 bg-[#241218] px-3 py-1.5 text-[11px] font-semibold shadow-xl sm:gap-2 sm:px-4 sm:py-2.5 sm:text-xs"
                >
                  <Icon size={14} className="text-[#f0a0b5]" /> {label}
                </motion.div>
              </motion.div>
            ))}

            {/* kubus berputar */}
            <motion.div
              aria-hidden
              style={{ y: reduce ? 0 : cubeY, transformStyle: "preserve-3d" }}
              className="pointer-events-none absolute right-[4%] top-[2%] z-10 h-[72px] w-[72px] scale-75 sm:right-[6%] sm:scale-100"
            >
              <motion.div
                className="relative h-full w-full"
                style={{ transformStyle: "preserve-3d" }}
                animate={reduce ? undefined : { rotateX: 360, rotateY: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              >
                {CUBE_FACES.map((f) => (
                  <div
                    key={f}
                    className="absolute inset-0 border border-[#f0a0b5]/60 bg-[#8c2347]/20"
                    style={{ transform: `${f} translateZ(36px)` }}
                  />
                ))}
              </motion.div>
            </motion.div>
          </div>
          </motion.div>
        </ScrollLayer>
      </div>

      <ScrollLink
        id="about"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs text-[#b9a3aa] md:flex"
      >
        {t.hero.scroll} <ArrowDown size={14} />
      </ScrollLink>
    </section>
  );
}
