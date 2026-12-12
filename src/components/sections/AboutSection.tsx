"use client";

import { useState } from "react";
import { ArrowUpRight, Code2, FileText, GraduationCap, MapPin } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Tilt3D, { Depth } from "@/components/ui/Tilt3D";
import { ScrollLayer } from "@/components/ui/ScrollParallax3D";
import ScrollLink from "@/components/ui/ScrollLink";
import CvPreviewModal from "@/components/ui/CvPreviewModal";
import { useLang } from "@/components/providers/LanguageProvider";
import { pick } from "@/lib/i18n";
import { PROFILE } from "@/lib/constants";

const ICONS = [GraduationCap, Code2, MapPin];

export default function AboutSection() {
  const { t, lang } = useLang();
  const [cvOpen, setCvOpen] = useState(false);

  return (
    <section id="about" className="section-padding">
      <div className="container-main">
        <SectionHeading title={t.about.title} description={t.about.desc} />

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <ScrollLayer speed={18} tilt={6} tiltY={4} className="h-full">
            <Reveal className="h-full">
              <Tilt3D
                wrapperClassName="h-full"
                max={8}
                className="h-full rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#2e1520] to-[#170c10] p-6 sm:p-10"
              >
                <Depth z={40}>
                  <p className="whitespace-pre-line text-base leading-8 text-[#f6ecef] sm:text-lg">
                    {pick(PROFILE.about, lang)}
                  </p>
                </Depth>
                <Depth z={80} className="mt-9">
                  <ScrollLayer speed={10}>
                    <div className="flex flex-wrap items-center gap-3">
                      <ScrollLink
                        id="contact"
                        className="inline-flex items-center gap-2 rounded-full bg-[#8c2347] px-5 py-3 text-sm font-bold text-white shadow-[0_12px_24px_-8px_rgba(140,35,71,0.7)] transition hover:-translate-y-0.5 hover:bg-[#a62b57]"
                      >
                        {t.about.connect} <ArrowUpRight size={16} />
                      </ScrollLink>
                      <button
                        type="button"
                        onClick={() => setCvOpen(true)}
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-[#f6ecef] transition hover:border-[#f0a0b5] hover:text-[#f0a0b5]"
                      >
                        <FileText size={16} /> {t.about.viewCv}
                      </button>
                    </div>
                  </ScrollLayer>
                </Depth>
              </Tilt3D>
            </Reveal>
          </ScrollLayer>

          <div className="grid gap-4">
            {t.about.cards.map((item, index) => {
              const Icon = ICONS[index];
              return (
                <ScrollLayer key={item.title} speed={-(14 + index * 10)} tilt={5} tiltY={-4}>
                  <Reveal delay={index * 0.1}>
                    <Tilt3D
                      max={12}
                      className="flex items-start gap-5 rounded-2xl border border-white/10 bg-[#1b0f14] p-6"
                    >
                      <Depth z={55} className="rounded-xl bg-[#8c2347]/30 p-3 text-[#f0a0b5]">
                        <Icon size={22} />
                      </Depth>
                      <Depth z={25}>
                        <p className="text-sm text-[#b9a3aa]">{item.title}</p>
                        <h3 className="mt-1 font-bold">{item.value}</h3>
                        <p className="mt-1 text-sm text-[#b9a3aa]">{item.detail}</p>
                      </Depth>
                    </Tilt3D>
                  </Reveal>
                </ScrollLayer>
              );
            })}
          </div>
        </div>
      </div>

      <CvPreviewModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </section>
  );
}
