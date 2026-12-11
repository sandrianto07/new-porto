"use client";

import { useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight, Braces, Cpu, Database } from "lucide-react";
import { Depth } from "@/components/ui/Tilt3D";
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
  ["", '  role: "Web Dev",'],
  ["", '  stack: ["PHP", "MySQL"],'],
  ["", "};"],
];

export default function HeroSection() {
  const reduce = useReducedMotion();
  const { t, lang } = useLang();
  const [photoOk, setPhotoOk] = useState(true);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 80, damping: 16 });
  const sy = useSpring(py, { stiffness: 80, damping: 16 });

  const rotateY = useTransform(sx, [-1, 1], [-24, 24]);
  const rotateX = useTransform(sy, [-1, 1], [18, -18]);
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
      id="home"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative flex min-h-screen items-center overflow-hidden pb-24 pt-32"
    >
      {/* lantai grid berperspektif */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] overflow-hidden"
        style={{ perspective: 700 }}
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
      </div>

      <div className="container-main relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-[#d9c6cc]">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            {t.hero.badge}
          </div>

          <p className="mb-3 text-sm font-semibold text-[#f0a0b5]">{pick(PROFILE.greeting, lang)}</p>

          <motion.h1
            style={{ textShadow }}
            className="text-[2.6rem] font-black leading-[0.95] tracking-[-0.05em] text-[#fbeff2] sm:text-6xl xl:text-[5.4rem]"
          >
            Bagas
            <br />
            Sandrianto
            <br />
            Siregar.
          </motion.h1>

          <p className="mt-12 max-w-xl text-base leading-8 text-[#b9a3aa] sm:text-lg">
            {pick(PROFILE.description, lang)}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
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
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className="relative mx-auto aspect-[480/540] w-full max-w-[480px]"
            style={{ perspective: 1400 }}
          >
            <motion.div
              className="absolute inset-0"
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            >
              {/* lapisan belakang */}
              <div
                aria-hidden
                className="absolute inset-[4%] rounded-[3rem] border border-white/10 bg-gradient-to-b from-[#2a1219]/70 to-transparent"
                style={{ transform: "translateZ(-130px)" }}
              />
              <div
                aria-hidden
                className="absolute left-[8%] top-[18%] aspect-square w-[84%] rounded-full border border-[#f0a0b5]/20"
                style={{ transform: "translateZ(-60px)" }}
              />

              {/* kartu foto */}
              <div
                className="absolute left-[17%] top-[9%] h-[80%] w-[66%] rounded-[2rem] border border-white/20 bg-gradient-to-br from-[#b02f5c] via-[#7a1d38] to-[#3a0e1d] p-3 shadow-[0_40px_80px_-20px_rgba(140,35,71,.6)]"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-white/20" />

                <Depth z={40} className="relative h-full w-full">
                  <div className="relative h-full w-full overflow-hidden rounded-[1.5rem] bg-[#3a0e1d]">
                    {photoOk ? (
                      <Image
                        src={PHOTO_SRC}
                        alt={t.hero.photoAlt}
                        fill
                        priority
                        sizes="(min-width: 1024px) 320px, 70vw"
                        className="origin-center -translate-y-11 scale-[1.32] object-cover object-top"
                        onError={() => setPhotoOk(false)}
                      />
                    ) : (
                      <div className="grid h-full place-items-center px-4 text-center">
                        <span className="text-3xl font-black tracking-tight text-white/90 sm:text-4xl">
                          Sandronnn
                        </span>
                      </div>
                    )}
                    <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#2a0d16] to-transparent" />
                  </div>
                </Depth>

                <Depth z={95} className="absolute inset-x-6 bottom-6">
                  <p className="text-sm font-semibold">{t.hero.role}</p>
                  <p className="mt-1 text-xs text-white/75">{pick(PROFILE.location, lang)}</p>
                </Depth>
                <Depth z={115} className="absolute left-6 top-6 rounded-full bg-black/40 px-3 py-1 text-xs font-bold">
                  Sandronnn
                </Depth>
              </div>

              {/* jendela kode */}
              <motion.div
                style={{ z: 120 }}
                animate={reduce ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-[4%] left-0 w-[56%] overflow-hidden rounded-2xl border border-white/10 bg-[#170c10] p-2.5 shadow-2xl sm:-left-[4%] sm:w-[46%] sm:p-3"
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

              {/* chip melayang */}
              {CHIPS.map(({ label, icon: Icon, pos, z, dur }) => (
                <motion.div
                  key={label}
                  style={{ z }}
                  animate={reduce ? undefined : { y: [0, -12, 0] }}
                  transition={{ duration: dur, repeat: Infinity, ease: "easeInOut" }}
                  className={`absolute ${pos} flex items-center gap-1.5 rounded-full border border-white/15 bg-[#241218] px-3 py-1.5 text-[11px] font-semibold shadow-xl sm:gap-2 sm:px-4 sm:py-2.5 sm:text-xs`}
                >
                  <Icon size={14} className="text-[#f0a0b5]" /> {label}
                </motion.div>
              ))}

              {/* kubus berputar */}
              <motion.div
                aria-hidden
                style={{ z: 60, transformStyle: "preserve-3d" }}
                className="absolute right-[4%] top-[-1%] h-[84px] w-[84px] scale-75 sm:right-[8%] sm:scale-100"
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
                      style={{ transform: `${f} translateZ(42px)` }}
                    />
                  ))}
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
          <p className="mt-6 text-center text-xs text-[#8f7a82]">{t.hero.hint}</p>
        </motion.div>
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
