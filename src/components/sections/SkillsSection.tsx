"use client";

import { Code2 } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Tilt3D, { Depth } from "@/components/ui/Tilt3D";
import { ScrollLayer } from "@/components/ui/ScrollParallax3D";
import { useLang } from "@/components/providers/LanguageProvider";
import { pick } from "@/lib/i18n";
import { SKILL_GROUPS } from "@/lib/constants";

export default function SkillsSection() {
  const { t, lang } = useLang();

  return (
    <section id="skills" className="section-padding">
      <div className="container-main">
        <SectionHeading title={t.skills.title} description={t.skills.desc} />

        <div className="grid gap-6 md:grid-cols-3">
          {SKILL_GROUPS.map((group, index) => {
            const speeds = [-18, 22, -24];
            const yaws = [6, 0, -6];
            return (
              <ScrollLayer
                key={pick(group.title, "id")}
                speed={speeds[index % speeds.length]}
                tilt={7}
                tiltY={yaws[index % yaws.length]}
                className="h-full"
              >
                <Reveal delay={index * 0.1} className="h-full">
                  <Tilt3D
                    wrapperClassName="h-full"
                    max={13}
                    className="h-full rounded-[1.7rem] border border-white/10 bg-gradient-to-b from-[#2a1620] to-[#170c10] p-7"
                  >
                    <Depth z={60} className="mb-6 inline-flex rounded-xl bg-[#8c2347]/30 p-3 text-[#f0a0b5]">
                      <Code2 size={22} />
                    </Depth>
                    <Depth z={35}>
                      <h3 className="mb-6 text-lg font-bold">{pick(group.title, lang)}</h3>
                    </Depth>
                    <div className="flex flex-wrap gap-2" style={{ transformStyle: "preserve-3d" }}>
                      {group.skills.map((skill: string, i: number) => (
                        <span
                          key={skill}
                          style={{ transform: `translateZ(${20 + (i % 3) * 16}px)` }}
                          className="rounded-full border border-white/10 bg-[#3a1d28] px-3 py-2 text-xs font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </Tilt3D>
                </Reveal>
              </ScrollLayer>
            );
          })}
        </div>
      </div>
    </section>
  );
}
