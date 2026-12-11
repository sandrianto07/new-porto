"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import Tilt3D, { Depth } from "@/components/ui/Tilt3D";
import Folder3D from "@/components/ui/Folder3D";
import { useLang } from "@/components/providers/LanguageProvider";
import { pick, type Localized } from "@/lib/i18n";

type Project = {
  id: number;
  name: Localized;
  type: Localized;
  description: Localized;
  stack: string[];
  image: string;
};

type FolderDef = {
  id: string;
  title: Localized;
  description: Localized;
  back: string;
  front: string;
  projects: Project[];
};

const ALL_PROJECTS: Project[] = [
  {
    id: 1,
    name: "PSB Al Lathifiyah",
    type: { id: "Aplikasi Web", en: "Web Application" },
    description: {
      id: "Platform penerimaan santri baru dengan pengelolaan pendaftaran, administrasi, dan pembayaran.",
      en: "New student admission platform covering registration, administration, and payments.",
    },
    stack: ["CodeIgniter 3", "MySQL", "Tailwind CSS"],
    image: "/project/psb.png",
  },
  {
    id: 4,
    name: "ZISCare",
    type: { id: "Aplikasi Web", en: "Web Application" },
    description: {
      id: "Website layanan pengelolaan zakat, infak, dan sedekah.",
      en: "A website for managing zakat, infaq, and alms services.",
    },
    stack: ["CodeIgniter 3", "Tailwind CSS", "MySQL"],
    image: "/project/ziscare.png",
  },
  {
    id: 3,
    name: { id: "Pusat Informasi dan Data Internal", en: "Internal Data & Information Center" },
    type: { id: "Sistem Informasi", en: "Information System" },
    description: {
      id: "Sistem pengelolaan data internal yayasan dan integrasi informasi lembaga.",
      en: "Internal data management and information integration for the foundation.",
    },
    stack: ["PHP", "CodeIgniter 3", "MySQL"],
    image: "/project/pidi.png",
  },
];

const FOLDERS: FolderDef[] = [
  {
    id: "all-projects",
    title: { id: "Semua Proyek", en: "All Projects" },
    description: {
      id: "Buka seluruh proyek web dan sistem informasi.",
      en: "Open all web and information system projects.",
    },
    back: "#1b3a4b",
    front: "#2a607a",
    projects: ALL_PROJECTS,
  },
  {
    id: "web-development",
    title: { id: "Pengembangan Web", en: "Web Development" },
    description: {
      id: "Website dan aplikasi web untuk pengguna nyata.",
      en: "Websites and web apps built for real users.",
    },
    back: "#6e1832",
    front: "#a02c55",
    projects: ALL_PROJECTS.filter((p) => p.id === 1 || p.id === 4),
  },
  {
    id: "information-systems",
    title: { id: "Sistem Informasi", en: "Information Systems" },
    description: {
      id: "Sistem informasi dan pengelolaan data internal lembaga.",
      en: "Information systems and internal data management for institutions.",
    },
    back: "#3d2a4d",
    front: "#664a80",
    projects: ALL_PROJECTS.filter((p) => p.id === 3),
  },
];

export default function FolderArchive() {
  const { t, lang } = useLang();
  const [selected, setSelected] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const active = FOLDERS.find((f) => f.id === selected);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    if (window.matchMedia("(max-width: 767px)").matches) {
      panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <div>
      <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-3">
        {FOLDERS.map((f) => {
          const isOpen = selected === f.id;
          const title = pick(f.title, lang);
          return (
            <Folder3D
              key={f.id}
              title={title}
              description={pick(f.description, lang)}
              badge={t.projects.count(f.projects.length)}
              back={f.back}
              front={f.front}
              papers={f.projects.map((p) => ({
                id: p.id,
                title: pick(p.name, lang),
                subtitle: pick(p.type, lang),
                image: p.image,
              }))}
              selected={isOpen}
              onToggle={() => setSelected(isOpen ? null : f.id)}
              ariaLabel={isOpen ? t.projects.closeAria(title) : t.projects.openAria(title)}
              hint={isOpen ? t.projects.close : t.projects.open}
              controls="folder-panel"
            />
          );
        })}
      </div>

      <div ref={panelRef} className="scroll-mt-28" style={{ perspective: 1200 }}>
        <AnimatePresence mode="wait">
          {active && (
            <motion.div
              key={active.id}
              id="folder-panel"
              initial={{ opacity: 0, rotateX: -60, y: 30 }}
              animate={{ opacity: 1, rotateX: 0, y: 0 }}
              exit={{ opacity: 0, rotateX: -30, y: 20 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "50% 0%", borderTop: `3px solid ${active.front}` }}
              className="mt-10 rounded-[2rem] border border-white/10 bg-[#1b0f14] p-6 sm:p-9"
            >
              <div className="mb-8 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-bold">{pick(active.title, lang)}</h3>
                  <p className="mt-1 text-sm text-[#b9a3aa]">{pick(active.description, lang)}</p>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  aria-label={t.projects.closeBtn}
                  className="rounded-full border border-white/10 p-3 transition hover:bg-white/10"
                >
                  <X size={18} />
                </button>
              </div>

              <div className={`grid gap-5 ${active.projects.length > 1 ? "md:grid-cols-2" : ""}`}>
                {active.projects.map((p, i) => (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 30, rotateY: -20, transformPerspective: 1000 }}
                    animate={{ opacity: 1, y: 0, rotateY: 0 }}
                    transition={{ delay: 0.15 + i * 0.1, type: "spring", stiffness: 110, damping: 16 }}
                  >
                    <Tilt3D
                      max={11}
                      className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#2a1620] to-[#1f1117] p-6"
                    >
                      <Depth z={25} className="mb-5">
                        <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-[#12090c]">
                          <Image
                            src={p.image}
                            alt={pick(p.name, lang)}
                            fill
                            sizes="(min-width: 768px) 460px, 90vw"
                            className="select-none object-cover object-top"
                            draggable={false}
                          />
                        </div>
                      </Depth>
                      <Depth z={30}>
                        <span
                          className="inline-block rounded-full px-3 py-1 text-xs font-semibold text-white"
                          style={{ background: active.front }}
                        >
                          {pick(p.type, lang)}
                        </span>
                      </Depth>
                      <Depth z={55}>
                        <h4 className="mt-5 text-xl font-bold">{pick(p.name, lang)}</h4>
                      </Depth>
                      <Depth z={22}>
                        <p className="mt-2 text-sm leading-6 text-[#b9a3aa]">{pick(p.description, lang)}</p>
                      </Depth>
                      <Depth z={40} className="mt-5 flex flex-wrap gap-2">
                        {p.stack.map((s) => (
                          <span key={s} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs">
                            {s}
                          </span>
                        ))}
                      </Depth>
                    </Tilt3D>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
