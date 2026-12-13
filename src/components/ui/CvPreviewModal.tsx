"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Printer,
  ShieldCheck,
  X,
} from "lucide-react";
import { useLang } from "@/components/providers/LanguageProvider";
import { pick } from "@/lib/i18n";
import { EDUCATION, EXPERIENCES, PROFILE, SKILL_GROUPS } from "@/lib/constants";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function CvPreviewModal({ open, onClose }: Props) {
  const { lang } = useLang();
  const [obscured, setObscured] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const onBlur = () => setObscured(true);
    const onFocus = () => setObscured(false);
    const onVis = () => setObscured(document.hidden);

    window.addEventListener("keydown", onKey);
    window.addEventListener("blur", onBlur);
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [open, onClose]);

  if (typeof document === "undefined") return null;

  const copy =
    lang === "id"
      ? {
          badge: "Pratinjau CV Terproteksi",
          printBtn: "Cetak CV",
          close: "Tutup pratinjau CV",
          summary: "Ringkasan Profil",
          experience: "Pengalaman",
          education: "Pendidikan",
          skills: "Keahlian Teknis",
        }
      : {
          badge: "Protected CV Preview",
          printBtn: "Print CV",
          close: "Close CV preview",
          summary: "Profile Summary",
          experience: "Experience",
          education: "Education",
          skills: "Technical Skills",
        };

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          onContextMenu={(e) => e.preventDefault()}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 backdrop-blur-md select-none sm:p-6"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Curriculum Vitae"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25 }}
            className="relative flex max-h-[76dvh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#1b0f14] text-[#f6ecef] shadow-2xl sm:max-h-[86vh]"
          >
            {/* Header Modal */}
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6 sm:py-3.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-[#d9c6cc]">
                <ShieldCheck size={13} className="text-[#f0a0b5]" />
                {copy.badge}
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={`/cv?lang=${lang}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-3d-primary inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold text-white"
                >
                  <Printer size={13} />
                  <span>{copy.printBtn}</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={copy.close}
                  className="btn-3d-icon rounded-full border border-white/15 p-2 text-[#f6ecef]"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Isi CV */}
            <div className="relative flex-1 overflow-y-auto overscroll-contain bg-[#12090c] p-4 sm:p-8">
              <div
                className={`space-y-6 transition duration-200 ${
                  obscured ? "opacity-10 blur-xl" : "opacity-100"
                }`}
              >
                {/* Identitas */}
                <div className="border-b border-white/10 pb-5">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f0a0b5]">
                    Sandronnn • Curriculum Vitae
                  </p>
                  <h2 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">
                    {PROFILE.name}
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-[#f0a0b5]">
                    {pick(PROFILE.role, lang)}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-[#b9a3aa]">
                    <span className="inline-flex items-center gap-1.5">
                      <Mail size={13} className="text-[#f0a0b5]" /> {PROFILE.email}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Phone size={13} className="text-[#f0a0b5]" /> {PROFILE.whatsappDisplay}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin size={13} className="text-[#f0a0b5]" /> {pick(PROFILE.location, lang)}
                    </span>
                  </div>
                </div>

                {/* Ringkasan */}
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#f0a0b5]">
                    {copy.summary}
                  </h3>
                  <p className="mt-2 whitespace-pre-line text-xs leading-relaxed text-[#d9c6cc] sm:text-sm">
                    {pick(PROFILE.about, lang)}
                  </p>
                </div>

                {/* Pengalaman */}
                <div>
                  <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#f0a0b5]">
                    <BriefcaseBusiness size={14} /> {copy.experience}
                  </h3>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {EXPERIENCES.map((item) => (
                      <div
                        key={pick(item.role, "id")}
                        className="rounded-2xl border border-white/10 bg-[#1b0f14] p-4"
                      >
                        <p className="text-[11px] font-semibold text-[#f0a0b5]">
                          {pick(item.period, lang)}
                        </p>
                        <h4 className="mt-1 text-sm font-bold">{pick(item.role, lang)}</h4>
                        <p className="text-xs text-[#b9a3aa]">{pick(item.organization, lang)}</p>
                        <p className="mt-2 text-xs leading-relaxed text-[#d9c6cc]/85">
                          {pick(item.description, lang)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pendidikan */}
                <div>
                  <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#f0a0b5]">
                    <GraduationCap size={14} /> {copy.education}
                  </h3>
                  <div className="mt-3 space-y-2.5">
                    {[...EDUCATION].reverse().map((edu) => (
                      <div
                        key={pick(edu.institution, "id")}
                        className="flex flex-col justify-between gap-1 rounded-xl border border-white/10 bg-[#1b0f14] px-4 py-3 sm:flex-row sm:items-center"
                      >
                        <div>
                          <h4 className="text-sm font-bold">{pick(edu.institution, lang)}</h4>
                          <p className="text-xs text-[#b9a3aa]">{pick(edu.degree, lang)}</p>
                        </div>
                        <span className="text-xs font-semibold text-[#f0a0b5]">
                          {pick(edu.period, lang)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Keahlian */}
                <div>
                  <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#f0a0b5]">
                    <Code2 size={14} /> {copy.skills}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {SKILL_GROUPS.flatMap((g) => g.skills).map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-white/10 bg-[#1b0f14] px-3 py-1 text-xs font-medium text-[#f6ecef]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {obscured && (
                <div className="absolute inset-0 z-20 flex items-center justify-center">
                  <span className="rounded-full border border-white/15 bg-[#1b0f14]/90 px-5 py-2 text-xs font-semibold text-[#f0a0b5]">
                    {copy.badge}
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
