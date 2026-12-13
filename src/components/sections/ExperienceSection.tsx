"use client";

import {
  BriefcaseBusiness,
  Code2,
  Cpu,
  GraduationCap,
  MapPin,
  Palette,
  Sparkles,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Tilt3D, { Depth } from "@/components/ui/Tilt3D";
import { ScrollLayer } from "@/components/ui/ScrollParallax3D";
import { useLang } from "@/components/providers/LanguageProvider";
import { pick } from "@/lib/i18n";
import { EXPERIENCES, EDUCATION } from "@/lib/constants";

const EXP_ICONS = [Code2, Palette, Cpu, Sparkles];

export default function ExperienceSection() {
  const { t, lang } = useLang();

  return (
    <section id="experience" className="section-padding">
      <div className="container-main">
        <ScrollLayer speed={-10} tilt={3} pop={false}>
          <SectionHeading title={t.experience.title} description={t.experience.desc} />
        </ScrollLayer>

        <div className="space-y-20">
          {/* Pendidikan — Alur Zigzag / Belak-belok Responsif */}
          <div>
            <div className="mb-10 flex items-center gap-3">
              <GraduationCap className="text-[#f0a0b5]" />
              <h3 className="text-xl font-bold">{t.experience.edu}</h3>
            </div>

            <div className="relative mx-auto max-w-5xl">
              {/* Garis tulang punggung: kiri di mobile, tengah di desktop */}
              <div
                aria-hidden
                className="pointer-events-none absolute bottom-6 left-4 top-6 w-0.5 rounded-full bg-gradient-to-b from-[#f0a0b5] via-[#8c2347] to-[#f0a0b5] md:left-1/2 md:-translate-x-1/2"
              />

              <div className="space-y-8 md:space-y-10">
                {EDUCATION.map((item, index) => {
                  const step = String(index + 1).padStart(2, "0");
                  const isRight = index % 2 === 1;

                  return (
                    <Reveal key={pick(item.institution, "id")} delay={index * 0.08}>
                      <div className="relative grid items-center md:grid-cols-2">
                        {/* Simpul tengah (desktop) / kiri (mobile) */}
                        <div
                          aria-hidden
                          className="absolute left-4 top-7 z-20 flex -translate-x-1/2 items-center justify-center md:left-1/2 md:top-1/2 md:-translate-y-1/2"
                        >
                          <span
                            className={`relative flex h-9 w-9 items-center justify-center rounded-full border-2 font-mono text-xs font-black ${
                              item.current
                                ? "border-[#f0a0b5] bg-[#8c2347] text-white shadow-[0_0_20px_rgba(240,160,181,0.75)]"
                                : "border-[#f0a0b5]/60 bg-[#12090c] text-[#f0a0b5] shadow-[0_0_12px_rgba(140,35,71,0.5)]"
                            }`}
                          >
                            {item.current && (
                              <span className="absolute inset-0 animate-ping rounded-full bg-[#f0a0b5]/35" />
                            )}
                            <span className="relative">{step}</span>
                          </span>
                        </div>

                        {/* Lengan konektor horizontal di mobile (dari tulang punggung ke kartu) */}
                        <div
                          aria-hidden
                          className="pointer-events-none absolute left-8 top-[45px] h-0.5 w-4 bg-gradient-to-r from-[#f0a0b5]/70 to-transparent md:hidden"
                        />

                        {/* Kolom kartu: selang-seling kiri & kanan di desktop */}
                        <div
                          className={`relative pl-12 md:pl-0 ${
                            isRight
                              ? "md:col-start-2 md:pl-10"
                              : "md:col-start-1 md:pr-10"
                          }`}
                        >
                          {/* Lengan konektor belok dari simpul tengah ke kartu di desktop */}
                          <div
                            aria-hidden
                            className={`pointer-events-none absolute top-1/2 hidden h-0.5 w-6 -translate-y-1/2 md:block ${
                              isRight
                                ? "left-4 bg-gradient-to-r from-[#f0a0b5]/80 to-[#f0a0b5]/20"
                                : "right-4 bg-gradient-to-l from-[#f0a0b5]/80 to-[#f0a0b5]/20"
                            }`}
                          />

                          <ScrollLayer
                            speed={isRight ? 16 : -14}
                            tilt={5}
                            tiltY={isRight ? -4 : 4}
                          >
                            <Tilt3D
                              max={6}
                              className={`group relative overflow-hidden rounded-2xl border p-5 transition-colors duration-150 sm:p-6 ${
                                item.current
                                  ? "border-[#f0a0b5]/55 bg-gradient-to-br from-[#3d1526] via-[#241019] to-[#140a0e] shadow-[0_24px_50px_-20px_rgba(240,160,181,0.42)] ring-1 ring-[#f0a0b5]/25"
                                  : "border-white/10 bg-gradient-to-br from-[#231218] to-[#160b0f] hover:border-[#f0a0b5]/35"
                              }`}
                            >
                            {/* Aksen garis samping */}
                            <div
                              aria-hidden
                              className={`absolute inset-y-0 w-1 ${
                                isRight ? "left-0" : "left-0 md:left-auto md:right-0"
                              } ${
                                item.current
                                  ? "bg-gradient-to-b from-[#f0a0b5] via-[#a62b57] to-[#f0a0b5]"
                                  : "bg-gradient-to-b from-[#8c2347] to-transparent"
                              }`}
                            />

                            {item.current && (
                              <div
                                aria-hidden
                                className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#f0a0b5]/15 blur-2xl"
                              />
                            )}

                            <Depth z={30} className="flex flex-wrap items-center justify-between gap-2">
                              <span
                                className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${
                                  item.current
                                    ? "bg-[#f0a0b5] text-[#2a0d16] shadow-[0_0_16px_rgba(240,160,181,0.45)]"
                                    : "bg-[#8c2347]/45 text-[#f6c7d3]"
                                }`}
                              >
                                {pick(item.period, lang)}
                              </span>
                              {item.npsn && (
                                <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] font-medium text-[#d9c6cc]">
                                  NPSN: {item.npsn}
                                </span>
                              )}
                            </Depth>

                            <Depth z={25} className="mt-3.5">
                              <h4 className="text-base font-bold leading-snug text-[#f6ecef] sm:text-lg">
                                {pick(item.institution, lang)}
                              </h4>
                              <p className="mt-1 text-sm font-semibold text-[#f0a0b5]">
                                {pick(item.degree, lang)}
                              </p>
                            </Depth>

                            {item.description && (
                              <Depth z={15}>
                                <p className="mt-2.5 text-xs leading-relaxed text-[#d9c6cc]/85 sm:text-sm">
                                  {pick(item.description, lang)}
                                </p>
                              </Depth>
                            )}

                            <Depth z={15} className="mt-4 border-t border-white/10 pt-3">
                              <p className="flex items-start gap-2 text-xs leading-relaxed text-[#b9a3aa]">
                                <MapPin size={14} className="mt-0.5 shrink-0 text-[#f0a0b5]/80" />
                                <span>{pick(item.address, lang)}</span>
                              </p>
                            </Depth>
                            </Tilt3D>
                          </ScrollLayer>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Pengalaman — Jalur Milestone Interaktif */}
          <div>
            <div className="mb-8 flex items-center gap-3">
              <BriefcaseBusiness className="text-[#f0a0b5]" />
              <h3 className="text-xl font-bold">{t.experience.exp}</h3>
            </div>

            <div className="relative mx-auto max-w-4xl pl-7 sm:pl-10">
              <div
                aria-hidden
                className="pointer-events-none absolute bottom-4 left-[15px] top-4 w-0.5 rounded-full bg-gradient-to-b from-[#f0a0b5]/80 via-[#8c2347] to-transparent sm:left-[19px]"
              />

              <div className="space-y-5">
                {EXPERIENCES.map((item, index) => {
                  const Icon = EXP_ICONS[index % EXP_ICONS.length];
                  return (
                    <Reveal key={pick(item.role, "id")} delay={index * 0.08}>
                      <div className="relative">
                        {/* Ikon milestone pada jalur */}
                        <span
                          aria-hidden
                          className="absolute -left-7 top-6 z-10 grid h-8 w-8 place-items-center rounded-full border border-[#f0a0b5]/50 bg-[#1b0f14] text-[#f0a0b5] shadow-[0_0_14px_rgba(240,160,181,0.3)] sm:-left-10 sm:h-10 sm:w-10"
                        >
                          <Icon size={16} />
                        </span>

                        <ScrollLayer speed={10 + (index % 2) * 8} tilt={4} tiltY={-2}>
                          <Tilt3D
                            max={6}
                            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#251319] to-[#170c10] p-5 transition-colors duration-150 hover:border-[#f0a0b5]/40 sm:p-6"
                          >
                          <div
                            aria-hidden
                            className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#f0a0b5] to-[#8c2347] opacity-60 transition group-hover:opacity-100"
                          />

                          <Depth z={30} className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <h4 className="text-base font-bold text-[#f6ecef] sm:text-lg">
                                {pick(item.role, lang)}
                              </h4>
                              <p className="mt-0.5 text-sm font-semibold text-[#f0a0b5]">
                                {pick(item.organization, lang)}
                              </p>
                            </div>

                            <span className="inline-block rounded-full border border-[#f0a0b5]/25 bg-[#8c2347]/45 px-3 py-1 text-xs font-semibold text-[#f6c7d3]">
                              {pick(item.period, lang)}
                            </span>
                          </Depth>

                          <Depth z={15}>
                            <p className="mt-3 text-sm leading-7 text-[#b9a3aa]">
                              {pick(item.description, lang)}
                            </p>
                          </Depth>
                          </Tilt3D>
                        </ScrollLayer>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
