"use client";

import { ArrowUpRight, Heart } from "lucide-react";
import ScrollLink from "@/components/ui/ScrollLink";
import { SOCIAL_ICON_MAP, WhatsAppIcon } from "@/components/ui/SocialIcons";
import { useLang } from "@/components/providers/LanguageProvider";
import { PROFILE } from "@/lib/constants";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="border-t border-white/10 bg-[#0e0709]">
      <div className="container-main flex flex-col justify-between gap-6 py-9 sm:flex-row sm:items-center">
        <div>
          <ScrollLink id="home" className="text-lg font-black">
            Sandronnn<span className="text-[#f0a0b5]">.</span>
          </ScrollLink>
          <p className="mt-1 text-xs text-[#b9a3aa]">
            © {new Date().getFullYear()} {PROFILE.name}. {t.footer.rights}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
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
                className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 text-[#b9a3aa] transition hover:border-[#f0a0b5]/50 hover:text-[#f0a0b5]"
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
            className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 text-[#b9a3aa] transition hover:border-[#f0a0b5]/50 hover:text-[#f0a0b5]"
          >
            <WhatsAppIcon className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="ml-1 inline-flex items-center gap-1.5 text-sm font-semibold hover:text-[#f0a0b5]"
          >
            {t.footer.create} <ArrowUpRight size={16} />
          </a>
        </div>

        <p className="flex items-center gap-1 text-xs text-[#b9a3aa]">
          {t.footer.made} <Heart size={13} className="fill-[#f0a0b5] text-[#f0a0b5]" /> {t.footer.by}
        </p>
      </div>
    </footer>
  );
}
