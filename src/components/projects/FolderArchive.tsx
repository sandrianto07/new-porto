"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import Tilt3D, { Depth } from "@/components/ui/Tilt3D";
import Folder3D from "@/components/ui/Folder3D";
import { useLang } from "@/components/providers/LanguageProvider";
import { pick, type Localized } from "@/lib/i18n";

type Project = {
  id: number;
  name: Localized;
  type: Localized;
  description: Localized;
  highlight: Localized;
  stack: string[];
  image: string;
  url: string;
};

type FolderDef = {
  id: string;
  title: Localized;
  description: Localized;
  back: string;
  front: string;
  projects: Project[];
};

const WEB_PROJECTS: Project[] = [
  {
    id: 8,
    name: {
      id: "Koreksi LJK Otomatis — MTs",
      en: "Automated LJK/OMR Grader — MTs",
    },
    type: { id: "Aplikasi Web", en: "Web Application" },
    description: {
      id: "Aplikasi web untuk memindai dan mengoreksi lembar jawaban komputer (LJK) secara otomatis dan cepat.",
      en: "Web application for scanning and grading optical answer sheets (LJK/OMR) automatically and accurately.",
    },
    highlight: {
      id: "Mempercepat proses koreksi ujian dari hitungan jam menjadi hitungan detik.",
      en: "Speeds up exam sheet grading from hours down to seconds.",
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/project/koreksi.png",
    url: "https://koreksi-soal-mts.vercel.app",
  },
  {
    id: 1,
    name: {
      id: "PSB — Penerimaan Santri Baru",
      en: "PSB — New Student Admission",
    },
    type: { id: "Aplikasi Web", en: "Web Application" },
    description: {
      id: "Platform penerimaan santri baru dengan pengelolaan pendaftaran, administrasi, dan pembayaran.",
      en: "New student admission platform covering registration, administration, and payments.",
    },
    highlight: {
      id: "Mendigitalisasi alur pendaftaran, verifikasi berkas, dan administrasi santri baru.",
      en: "Digitized registration workflow, document verification, and student admissions.",
    },
    stack: ["CodeIgniter 3", "MySQL", "Tailwind CSS"],
    image: "/project/psb.png",
    url: "https://psb.allathifiyyah.com",
  },
  {
    id: 2,
    name: "ZISCare",
    type: { id: "Aplikasi Web", en: "Web Application" },
    description: {
      id: "Website layanan pengelolaan zakat, infak, dan sedekah.",
      en: "A website for managing zakat, infaq, and alms services.",
    },
    highlight: {
      id: "Mempermudah pencatatan donasi serta transparansi penyaluran ZIS.",
      en: "Streamlined donation tracking and transparent ZIS fund distribution.",
    },
    stack: ["CodeIgniter 3", "Tailwind CSS", "MySQL"],
    image: "/project/ziscare.png",
    url: "https://ziscare.com",
  },
  {
    id: 3,
    name: {
      id: "SIPA — Sistem Pendataan Alumni",
      en: "SIPA — Alumni Data System",
    },
    type: { id: "Sistem Informasi", en: "Information System" },
    description: {
      id: "Sistem pendataan alumni berbasis web untuk menghimpun, mengelola, dan memperbarui data alumni secara terstruktur.",
      en: "Web-based alumni data system for collecting, managing, and updating alumni records systematically.",
    },
    highlight: {
      id: "Menghimpun database alumni lintas angkatan dalam satu portal terpusat.",
      en: "Centralized cross-cohort alumni database in a single web portal.",
    },
    stack: ["CodeIgniter 3", "PHP", "MySQL"],
    image: "/project/sipa.png",
    url: "https://sipa.allathifiyyah.com",
  },
];

const MAINTENANCE_PROJECTS: Project[] = [
  {
    id: 4,
    name: "Portal YPPTQ Al Lathifiyah Marzuqi",
    type: { id: "Maintenance & Perawatan", en: "Maintenance & Care" },
    description: {
      id: "Pemeliharaan berkala, pembaruan konten, serta penjagaan performa dan keamanan portal utama yayasan.",
      en: "Routine maintenance, content updates, and performance & security upkeep for the foundation's main portal.",
    },
    highlight: {
      id: "Menjaga ketersediaan portal utama yayasan tetap stabil, cepat, dan terbarui.",
      en: "Kept the foundation's main portal fast, up-to-date, and reliably online.",
    },
    stack: ["Web Maintenance", "Performance", "Security"],
    image: "/project/maintenance/portal.png",
    url: "https://allathifiyyah.com",
  },
  {
    id: 5,
    name: "SMA Islam Terpadu",
    type: { id: "Maintenance & Perawatan", en: "Maintenance & Care" },
    description: {
      id: "Perawatan website resmi SMA Islam Terpadu, pembaruan informasi akademik, dan optimalisasi tampilan.",
      en: "Maintenance of the official SMA Islam Terpadu website, academic updates, and UI optimization.",
    },
    highlight: {
      id: "Memastikan informasi sekolah dan pengumuman akademik tersaji rapi setiap saat.",
      en: "Ensured school info and academic announcements stay accurate and clean.",
    },
    stack: ["Web Maintenance", "UI Updates", "Monitoring"],
    image: "/project/maintenance/sma.png",
    url: "https://sma.allathifiyyah.com",
  },
  {
    id: 6,
    name: "MTs Tahfidz Al Lathifiyah",
    type: { id: "Maintenance & Perawatan", en: "Maintenance & Care" },
    description: {
      id: "Pengelolaan teknis, perbaikan berkala, dan pemeliharaan website informasi MTs Tahfidz Al Lathifiyah.",
      en: "Technical management, routine fixes, and ongoing maintenance for the MTs Tahfidz Al Lathifiyah website.",
    },
    highlight: {
      id: "Menjaga uptime dan kelancaran akses informasi bagi wali santri dan siswa.",
      en: "Maintained high uptime and smooth information access for parents and students.",
    },
    stack: ["Web Maintenance", "Bug Fixes", "Uptime"],
    image: "/project/maintenance/mts.png",
    url: "https://mts.allathifiyyah.com",
  },
  {
    id: 7,
    name: "Web PPTQ Al Lathifiyah",
    type: { id: "Maintenance & Perawatan", en: "Maintenance & Care" },
    description: {
      id: "Perawatan sistem website PPTQ Al Lathifiyah, pembaruan informasi publik, serta dukungan teknis berkelanjutan.",
      en: "Ongoing maintenance for the PPTQ Al Lathifiyah website, public updates, and technical support.",
    },
    highlight: {
      id: "Mendukung operasional publikasi pesantren lewat perawatan dan backup rutin.",
      en: "Supported boarding school communications via routine upkeep and backups.",
    },
    stack: ["Web Maintenance", "Backup", "Technical Support"],
    image: "/project/maintenance/pondok.png",
    url: "https://web.allathifiyyah.com",
  },
];

const ALL_PROJECTS: Project[] = [...WEB_PROJECTS, ...MAINTENANCE_PROJECTS];

const FOLDERS: FolderDef[] = [
  {
    id: "all-projects",
    title: { id: "Semua Proyek", en: "All Projects" },
    description: {
      id: "Seluruh karya pengembangan web serta website yang saya tangani perawatannya.",
      en: "All web development projects and websites under my ongoing maintenance.",
    },
    back: "#1b3a4b",
    front: "#2a607a",
    projects: ALL_PROJECTS,
  },
  {
    id: "web-development",
    title: { id: "Pengembangan Web", en: "Web Development" },
    description: {
      id: "Website dan sistem informasi yang dibangun untuk pengguna nyata.",
      en: "Websites and information systems built for real users.",
    },
    back: "#6e1832",
    front: "#a02c55",
    projects: WEB_PROJECTS,
  },
  {
    id: "maintenance",
    title: { id: "Maintenance & Perawatan", en: "Maintenance & Care" },
    description: {
      id: "Website lembaga yang saya kelola pemeliharaan, pembaruan, dan kestabilannya.",
      en: "Institutional websites I maintain for stability, updates, and reliability.",
    },
    back: "#3d2a4d",
    front: "#664a80",
    projects: MAINTENANCE_PROJECTS,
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
                  className="btn-3d-icon rounded-full border border-white/15 p-3 text-[#f6ecef] hover:border-[#f0a0b5]/50 hover:text-[#f0a0b5]"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {active.projects.map((p, i) => (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 24, rotateY: -12, transformPerspective: 1000 }}
                    animate={{ opacity: 1, y: 0, rotateY: 0 }}
                    transition={{ delay: 0.06 + i * 0.04, type: "spring", stiffness: 120, damping: 16 }}
                  >
                    <Tilt3D
                      max={8}
                      className="group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-gradient-to-br from-[#2a1620] to-[#1f1117] p-4 transition-colors duration-150 hover:border-[#f0a0b5]/35"
                    >
                      <div>
                        <Depth z={20} className="mb-4">
                          <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-[#12090c]">
                            <Image
                              src={p.image}
                              alt={pick(p.name, lang)}
                              fill
                              sizes="(min-width: 1024px) 320px, (min-width: 768px) 45vw, 90vw"
                              className="select-none object-cover object-top"
                              draggable={false}
                            />
                            <a
                              href={p.url}
                              target="_blank"
                              rel="noreferrer"
                              className="absolute inset-0 z-20 flex items-center justify-center rounded-xl bg-black/25 opacity-100 transition duration-200 focus-visible:opacity-100 sm:bg-black/50 sm:opacity-0 sm:backdrop-blur-[2px] sm:group-hover:opacity-100"
                            >
                              <span className="btn-3d-primary inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold text-white">
                                <ExternalLink size={14} /> {t.projects.visit}
                              </span>
                            </a>
                          </div>
                        </Depth>
                        <Depth z={25}>
                          <span
                            className="inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-white"
                            style={{ background: active.front }}
                          >
                            {pick(p.type, lang)}
                          </span>
                          <h4 className="mt-2.5 text-sm font-bold leading-snug sm:text-base">
                            {pick(p.name, lang)}
                          </h4>
                          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#b9a3aa]">
                            {pick(p.description, lang)}
                          </p>
                          <p className="mt-2 rounded-lg border border-white/5 bg-white/[0.03] px-2.5 py-1.5 text-[11px] leading-snug text-[#f0a0b5]/90">
                            ✦ {pick(p.highlight, lang)}
                          </p>
                        </Depth>
                      </div>

                      <Depth z={30} className="mt-4 flex flex-wrap gap-1.5">
                        {p.stack.map((s) => (
                          <span
                            key={s}
                            className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px]"
                          >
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
