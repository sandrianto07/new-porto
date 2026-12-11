"use client";

import { BriefcaseBusiness, ChevronRight, GraduationCap, MapPin } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Tilt3D, { Depth } from "@/components/ui/Tilt3D";
import { useLang } from "@/components/providers/LanguageProvider";
import { pick } from "@/lib/i18n";
import { EXPERIENCES, EDUCATION } from "@/lib/constants";

const CARD = "rounded-2xl border border-white/10 bg-gradient-to-br from-[#251319] to-[#1a0f13] p-5 sm:p-6";
const BADGE = "inline-block rounded-full bg-[#8c2347]/40 px-3 py-1 text-xs font-semibold text-[#f6c7d3]";

export default function ExperienceSection() {
  const { t, lang } = useLang();

  return (
    <section id="experience" className="section-padding">
      <div className="container-main">
        <SectionHeading title={t.experience.title} description={t.experience.desc} />

        <div className="space-y-16">
          {/* Pendidikan (Atas — alur step 01 -> 04 kiri ke kanan) */}
          <div>
            <div className="mb-8 flex items-center gap-3">
              <GraduationCap className="text-[#f0a0b5]" />
              <h3 className="text-xl font-bold">{t.experience.edu}</h3>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {EDUCATION.map((item, index) => {
                const step = String(index + 1).padStart(2, "0");
                const isLast = index === EDUCATION.length - 1;
                return (
                  <Reveal key={pick(item.institution, "id")} delay={index * 0.08} className="relative h-full">
                    {/* Panah penghubung antar tahap di desktop */}
                    {!isLast && (
                      <div
                        aria-hidden
                        className="pointer-events-none absolute -right-4 top-1/2 z-20 hidden -translate-y-1/2 items-center justify-center lg:flex"
                      >
                        <span className="grid h-6 w-6 place-items-center rounded-full border border-[#f0a0b5]/30 bg-[#12090c] text-[#f0a0b5] shadow-[0_0_12px_rgba(240,160,181,0.3)]">
                          <ChevronRight size={13} />
                        </span>
                      </div>
                    )}

                    <Tilt3D
                      max={6}
                      wrapperClassName="h-full"
                      className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-5 transition sm:p-6 ${
                        item.current
                          ? "border-[#f0a0b5]/55 bg-gradient-to-br from-[#3d1526] via-[#241019] to-[#140a0e] shadow-[0_24px_50px_-20px_rgba(240,160,181,0.45)] ring-1 ring-[#f0a0b5]/25"
                          : "border-white/10 bg-gradient-to-br from-[#231218] to-[#160b0f] hover:border-[#f0a0b5]/30"
                      }`}
                    >
                      {/* Aksen garis atas & glow sudut untuk kartu aktif */}
                      <div
                        aria-hidden
                        className={`absolute inset-x-0 top-0 h-1 ${
                          item.current
                            ? "bg-gradient-to-r from-[#f0a0b5] via-[#a62b57] to-[#f0a0b5]"
                            : "bg-gradient-to-r from-[#8c2347]/70 to-transparent"
                        }`}
                      />
                      {item.current && (
                        <div
                          aria-hidden
                          className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#f0a0b5]/15 blur-2xl"
                        />
                      )}

                      <div>
                        <Depth z={30} className="flex items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${
                              item.current
                                ? "bg-[#f0a0b5] text-[#2a0d16] shadow-[0_0_16px_rgba(240,160,181,0.45)]"
                                : "bg-[#8c2347]/45 text-[#f6c7d3]"
                            }`}
                          >
                            {pick(item.period, lang)}
                          </span>
                          <span
                            className={`font-mono text-xl font-black tracking-tight ${
                              item.current ? "text-[#f0a0b5]" : "text-white/20"
                            }`}
                          >
                            {step}
                          </span>
                        </Depth>

                        <Depth z={25} className="mt-4">
                          <h4 className="text-base font-bold leading-snug text-[#f6ecef]">
                            {pick(item.institution, lang)}
                          </h4>
                          <p className="mt-1.5 text-sm font-semibold text-[#f0a0b5]">
                            {pick(item.degree, lang)}
                          </p>
                        </Depth>

                        {item.npsn && (
                          <Depth z={20} className="mt-2.5">
                            <span className="inline-block rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] font-medium text-[#d9c6cc]">
                              NPSN: {item.npsn}
                            </span>
                          </Depth>
                        )}

                        {item.description && (
                          <Depth z={15}>
                            <p className="mt-2.5 text-xs leading-relaxed text-[#d9c6cc]/85">
                              {pick(item.description, lang)}
                            </p>
                          </Depth>
                        )}
                      </div>

                      <Depth z={15} className="mt-4 border-t border-white/10 pt-3">
                        <p className="flex items-start gap-2 text-xs leading-relaxed text-[#b9a3aa]">
                          <MapPin size={14} className="mt-0.5 shrink-0 text-[#f0a0b5]/80" />
                          <span>{pick(item.address, lang)}</span>
                        </p>
                      </Depth>
                    </Tilt3D>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Pengalaman (Bawah) */}
          <div>
            <div className="mb-7 flex items-center gap-3">
              <BriefcaseBusiness className="text-[#f0a0b5]" />
              <h3 className="text-xl font-bold">{t.experience.exp}</h3>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {EXPERIENCES.map((item, index) => (
                <Reveal key={pick(item.role, "id")} delay={index * 0.08} className="h-full">
                  <Tilt3D max={7} wrapperClassName="h-full" className={`${CARD} h-full`}>
                    <Depth z={45}>
                      <span className={BADGE}>{pick(item.period, lang)}</span>
                    </Depth>
                    <Depth z={30}>
                      <h4 className="mt-3 text-base font-bold">{pick(item.role, lang)}</h4>
                      <p className="mt-1 text-sm text-[#f0a0b5]/90">{pick(item.organization, lang)}</p>
                    </Depth>
                    <Depth z={15}>
                      <p className="mt-3 text-sm leading-7 text-[#b9a3aa]">{pick(item.description, lang)}</p>
                    </Depth>
                  </Tilt3D>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
