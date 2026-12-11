"use client";

import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Tilt3D, { Depth } from "@/components/ui/Tilt3D";
import { ScrollLayer } from "@/components/ui/ScrollParallax3D";
import { SOCIAL_ICON_MAP, WhatsAppIcon } from "@/components/ui/SocialIcons";
import { useLang } from "@/components/providers/LanguageProvider";
import { pick } from "@/lib/i18n";
import { PROFILE } from "@/lib/constants";

export default function ContactSection() {
  const { t, lang } = useLang();

  return (
    <section id="contact" className="section-padding">
      <div className="container-main grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <ScrollLayer speed={-12}>
            <h2 className="text-3xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              {t.contact.title1}
              <br />
              <span className="text-[#f0a0b5]">{t.contact.title2}</span>
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-[#b9a3aa] sm:text-base">
              {t.contact.desc}
            </p>
          </ScrollLayer>

          <ScrollLayer speed={26} tilt={4} pop={false} className="mt-8">
            <div className="flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${PROFILE.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#8c2347] px-6 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_-8px_rgba(140,35,71,.75)] transition hover:-translate-y-0.5 hover:bg-[#a62b57]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                {t.contact.whatsappCta}
                <ArrowUpRight size={16} />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-[#f6ecef] transition hover:border-[#f0a0b5] hover:text-[#f0a0b5]"
              >
                <Mail size={16} />
                {t.contact.emailCta}
              </a>
            </div>
          </ScrollLayer>
        </div>

        <ScrollLayer speed={-22} tilt={7} tiltY={-5}>
          <Tilt3D
            max={8}
            className="space-y-5 rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#2a1620] to-[#170c10] p-6 text-sm sm:p-8"
          >
          <Depth z={35}>
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex items-center gap-3 break-all text-[#f6ecef]/90 transition hover:text-[#f0a0b5]"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#8c2347]/30 text-[#f0a0b5]">
                <Mail size={18} />
              </span>
              <span>{PROFILE.email}</span>
            </a>
          </Depth>

          <Depth z={30}>
            <a
              href={`tel:+${PROFILE.whatsapp}`}
              className="flex items-center gap-3 text-[#f6ecef]/90 transition hover:text-[#f0a0b5]"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#8c2347]/30 text-[#f0a0b5]">
                <Phone size={18} />
              </span>
              <span>{PROFILE.whatsappDisplay}</span>
            </a>
          </Depth>

          <Depth z={25}>
            <div className="flex items-center gap-3 text-[#f6ecef]/85">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#8c2347]/30 text-[#f0a0b5]">
                <MapPin size={18} />
              </span>
              <span>{pick(PROFILE.location, lang)}</span>
            </div>
          </Depth>

          <Depth z={40} className="border-t border-white/10 pt-4">
            <div className="flex flex-wrap items-center gap-2.5">
              {PROFILE.socials.map((s) => {
                const Icon = SOCIAL_ICON_MAP[s.name as keyof typeof SOCIAL_ICON_MAP];
                return (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.name}
                    title={s.name}
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-[#f6ecef] transition hover:border-[#f0a0b5]/60 hover:bg-[#8c2347]/40 hover:text-[#f0a0b5]"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                );
              })}
              <a
                href={`https://wa.me/${PROFILE.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                title="WhatsApp"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-[#f6ecef] transition hover:border-[#f0a0b5]/60 hover:bg-[#8c2347]/40 hover:text-[#f0a0b5]"
              >
                <WhatsAppIcon className="h-[18px] w-[18px]" />
              </a>
            </div>
          </Depth>
          </Tilt3D>
        </ScrollLayer>
      </div>
    </section>
  );
}
