"use client";

import { Mail } from "lucide-react";
import ScrollLink from "@/components/ui/ScrollLink";
import { ScrollLand3D } from "@/components/ui/ScrollParallax3D";
import { SOCIAL_ICON_MAP, WhatsAppIcon } from "@/components/ui/SocialIcons";
import { useLang } from "@/components/providers/LanguageProvider";
import { pick } from "@/lib/i18n";
import { PROFILE } from "@/lib/constants";

const NAV_IDS = ["about", "projects", "skills", "experience", "certificates", "contact"] as const;

export default function Footer() {
  const { t, lang } = useLang();

  return (
    <footer className="border-t border-white/10 bg-[#0e0709]">
      <ScrollLand3D>
        <div className="container-main py-10 sm:py-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          {/* Brand & Info Singkat */}
          <div className="max-w-sm">
            <ScrollLink id="home" className="inline-block text-xl font-black tracking-tight">
              Sandronnn<span className="text-[#f0a0b5]">.</span>
            </ScrollLink>
            <p className="mt-2 text-xs leading-relaxed text-[#b9a3aa] sm:text-sm">
              {pick(PROFILE.role, lang)} • {pick(PROFILE.location, lang)}
            </p>
          </div>

          {/* Navigasi Cepat */}
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV_IDS.map((id) => (
              <ScrollLink
                key={id}
                id={id}
                className="text-xs font-medium text-[#b9a3aa] transition hover:text-[#f0a0b5] sm:text-sm"
              >
                {t.nav[id as keyof typeof t.nav] as string}
              </ScrollLink>
            ))}
          </nav>

          {/* Ikon Sosial & Kontak */}
          <div className="flex items-center gap-2.5">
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
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 text-[#d9c6cc] transition hover:border-[#f0a0b5]/60 hover:bg-[#8c2347]/40 hover:text-[#f0a0b5]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
            <a
              href={`https://wa.me/${PROFILE.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              title="WhatsApp"
              className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 text-[#d9c6cc] transition hover:border-[#f0a0b5]/60 hover:bg-[#8c2347]/40 hover:text-[#f0a0b5]"
            >
              <WhatsAppIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              title={PROFILE.email}
              className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 text-[#d9c6cc] transition hover:border-[#f0a0b5]/60 hover:bg-[#8c2347]/40 hover:text-[#f0a0b5]"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6 text-center text-xs text-[#8f7a82] sm:text-left">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. {t.footer.rights}
          </p>
        </div>
        </div>
      </ScrollLand3D>
    </footer>
  );
}
