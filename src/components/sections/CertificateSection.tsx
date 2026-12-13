"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Eye, X } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Tilt3D, { Depth } from "@/components/ui/Tilt3D";
import Folder3D from "@/components/ui/Folder3D";
import { ScrollLayer } from "@/components/ui/ScrollParallax3D";
import CertificateThumb from "@/components/certificates/CertificateThumb";
import CertificatePreviewModal, {
  type PreviewCert,
} from "@/components/certificates/CertificatePreviewModal";
import { useLang } from "@/components/providers/LanguageProvider";
import { pick, type Localized } from "@/lib/i18n";

type Certificate = {
  id: number;
  title: Localized;
  issuer: Localized;
  category: Localized;
  year: string;
  description: Localized;
  url: string;
};

type CertificateFolder = {
  id: string;
  title: Localized;
  description: Localized;
  back: string;
  front: string;
  certificates: Certificate[];
};

const YEAR_FOLDERS: CertificateFolder[] = [
  {
    id: "cert-2026",
    title: { id: "Sertifikat 2026", en: "2026 Certificates" },
    description: {
      id: "Jaringan, keamanan siber, pemrograman, AI, dan data science.",
      en: "Networking, cybersecurity, programming, AI, and data science.",
    },
    back: "#7a5a1e",
    front: "#c08a2e",
    certificates: [
      {
        id: 20269,
        title: {
          id: "Getting Started with Cisco Packet Tracer",
          en: "Getting Started with Cisco Packet Tracer",
        },
        issuer: "Cisco Networking Academy",
        category: "Networking",
        year: "2026",
        description: {
          id: "Sertifikat penyelesaian kursus dasar simulasi, konfigurasi perangkat, dan pemecahan masalah jaringan menggunakan Cisco Packet Tracer.",
          en: "Course completion certificate covering network simulation, device configuration, and troubleshooting with Cisco Packet Tracer.",
        },
        url: "/certificate/2026/Getting_Started_with_Cisco_Packet_Tracer_certificate_sandriantosiregar07-gmail-com_d429e252-a52c-4216-ae7a-6d160a547cce.pdf",
      },
      {
        id: 20260,
        title: {
          id: "Fundamental Cybersecurity (Nasional)",
          en: "Fundamental Cybersecurity (National)",
        },
        issuer: "Komdigi × Google (DEX)",
        category: "Digital Talent Academy",
        year: "2026",
        description: {
          id: "Pelatihan dan sertifikasi nasional dasar-dasar keamanan siber (DEX) hasil kolaborasi Komdigi bersama Google.",
          en: "National cybersecurity fundamentals training and certification (DEX) in collaboration between Komdigi and Google.",
        },
        url: "/certificate/2026/Sertifikat_BAGAS SANDRIANTO SIREGAR_Fundamental Cybersecurity - DEX - Google - Nasional.pdf",
      },
      {
        id: 20261,
        title: {
          id: "Fundamental of Associate Network Administrator (Nasional)",
          en: "Fundamental of Associate Network Administrator (National)",
        },
        issuer: "Komdigi",
        category: "Digital Talent Academy",
        year: "2026",
        description: {
          id: "Pelatihan dan uji kompetensi dasar administrasi jaringan komputer, konfigurasi perangkat, serta pemecahan masalah jaringan.",
          en: "Training and competency certification in fundamental computer network administration, device configuration, and troubleshooting.",
        },
        url: "/certificate/2026/Sertifikat_BAGAS SANDRIANTO SIREGAR_Fundamental of Associate Network Administrator - Nasional.pdf",
      },
      {
        id: 20262,
        title: {
          id: "Intermediate Associate Network Administrator (Nasional)",
          en: "Intermediate Associate Network Administrator (National)",
        },
        issuer: "Komdigi",
        category: "Digital Talent Academy",
        year: "2026",
        description: {
          id: "Sertifikasi tingkat menengah administrasi jaringan meliputi routing, manajemen trafik, dan keamanan infrastruktur jaringan.",
          en: "Intermediate-level network administration certification covering routing, traffic management, and network infrastructure security.",
        },
        url: "/certificate/2026/Sertifikat_BAGAS SANDRIANTO SIREGAR_Intermediate Associate Network Administrator - Nasional.pdf",
      },
      {
        id: 20263,
        title: "Introduction to Cyber Security and Career Awareness",
        issuer: "Komdigi",
        category: "Micro Skill",
        year: "2026",
        description: {
          id: "Pengenalan konsep dasar keamanan siber, jenis ancaman digital, serta pengenalan jalur karier di bidang keamanan informasi.",
          en: "Introduction to cybersecurity fundamentals, digital threat landscapes, and career pathways in information security.",
        },
        url: "/certificate/2026/Sertifikat_BAGAS SANDRIANTO SIREGAR_Introduction to Cyber Security and Career Awareness.pdf",
      },
      {
        id: 20264,
        title: {
          id: "Ancaman Pembobolan Akun Pribadi dan Pencegahannya",
          en: "Personal Account Breach Threats and Prevention",
        },
        issuer: "Komdigi",
        category: "Micro Skill",
        year: "2026",
        description: {
          id: "Pembelajaran mengenai modus peretasan akun pribadi, phishing, manajemen kata sandi, dan praktik pencegahan serangan.",
          en: "Training on personal account hijacking methods, phishing, password hygiene, and practical attack prevention.",
        },
        url: "/certificate/2026/Sertifikat_BAGAS SANDRIANTO SIREGAR_Ancaman Pembobolan Akun Pribadi dan Pencegahannya.pdf",
      },
      {
        id: 20265,
        title: {
          id: "Konsep Pemrograman",
          en: "Programming Concepts",
        },
        issuer: "Komdigi",
        category: "Micro Skill",
        year: "2026",
        description: {
          id: "Penguasaan logika pemrograman dasar, struktur kontrol, algoritma, dan fondasi penulisan kode yang terstruktur.",
          en: "Mastery of core programming logic, control structures, algorithms, and structured coding fundamentals.",
        },
        url: "/certificate/2026/Sertifikat_BAGAS SANDRIANTO SIREGAR_Konsep Pemrograman.pdf",
      },
      {
        id: 20266,
        title: {
          id: "Kecerdasan Artifisial No-Code Studio: Membuat Aplikasi & Website Tanpa Coding",
          en: "No-Code AI Studio: Building Apps & Websites Without Coding",
        },
        issuer: "Komdigi",
        category: "Micro Skill",
        year: "2026",
        description: {
          id: "Pemanfaatan platform kecerdasan artifisial no-code untuk merancang dan meluncurkan prototipe website serta aplikasi secara cepat.",
          en: "Using no-code AI platforms to rapidly design and launch functional website and application prototypes.",
        },
        url: "/certificate/2026/Sertifikat_BAGAS SANDRIANTO SIREGAR_Kecerdasan Artifisial No-Code Studio Membuat Aplikasi dan Website Tanpa Coding.pdf",
      },
      {
        id: 20267,
        title: {
          id: "Literasi AI bagi Tenaga Pendidik — Program AI Ready ASEAN",
          en: "AI Literacy for Educators — AI Ready ASEAN Program",
        },
        issuer: "Komdigi × Ruangguru × ASEAN Foundation",
        category: { id: "Kolaborasi Program", en: "Program Collaboration" },
        year: "2026",
        description: {
          id: "Program kolaborasi literasi kecerdasan artifisial untuk memahami etika, penerapan, dan pemanfaatan AI dalam pendidikan.",
          en: "Collaborative AI literacy program covering ethics, practical adoption, and responsible AI use in education.",
        },
        url: "/certificate/2026/Sertifikat_BAGAS SANDRIANTO SIREGAR_Literasi AI bagi Tenaga Pendidik Program AI Ready ASEAN bersama Ruangguru.pdf",
      },
      {
        id: 20268,
        title: {
          id: "Pengenalan Data Science dan Pemanfaatannya di Berbagai Sektor",
          en: "Introduction to Data Science and Its Cross-Sector Applications",
        },
        issuer: "Komdigi",
        category: "Micro Skill",
        year: "2026",
        description: {
          id: "Pengenalan alur kerja pengolahan data, analisis dasar, serta studi kasus penerapan data science di berbagai bidang.",
          en: "Introduction to data processing workflows, basic analytics, and real-world data science applications across industries.",
        },
        url: "/certificate/2026/Sertifikat_BAGAS SANDRIANTO SIREGAR_Pengenalan Data Science dan Pemanfaatannya di Berbagai Sektor.pdf",
      },
    ],
  },
  {
    id: "cert-2025",
    title: { id: "Sertifikat 2025", en: "2025 Certificates" },
    description: {
      id: "Sertifikat pembelajaran dan pengembangan kompetensi di tahun 2025.",
      en: "Learning and competency development certificates in 2025.",
    },
    back: "#6e1832",
    front: "#a02c55",
    certificates: [
      {
        id: 20251,
        title: "Dicoding Academy Certificate",
        issuer: "Dicoding Indonesia",
        category: { id: "Kursus Online", en: "Online Course" },
        year: "2025",
        description: {
          id: "Sertifikat kelulusan kelas pemrograman dan pengembangan teknologi digital di Dicoding Academy.",
          en: "Course completion certificate in programming and digital technology development at Dicoding Academy.",
        },
        url: "/certificate/2025/sertifikat_course_653_3772268_270925175750.pdf",
      },
    ],
  },
  {
    id: "cert-2024",
    title: { id: "Sertifikat 2024", en: "2024 Certificates" },
    description: {
      id: "Sertifikat software testing dan pelatihan teknologi tahun 2024.",
      en: "Software testing and technology training certificates in 2024.",
    },
    back: "#3d2a4d",
    front: "#664a80",
    certificates: [
      {
        id: 20241,
        title: "Software Tester Certificate",
        issuer: "Growia",
        category: { id: "Pelatihan Intensif", en: "Intensive Training" },
        year: "2024",
        description: {
          id: "Pelatihan pengujian perangkat lunak meliputi penyusunan test case, identifikasi bug, dan quality assurance aplikasi.",
          en: "Software testing training covering test case design, bug reporting, and application quality assurance.",
        },
        url: "/certificate/2024/BAGAS SANDRIANTO SIREGAR_SOFTWARE TESTER CERTIFICATE_GROWIA.pdf",
      },
      {
        id: 20242,
        title: { id: "Sertifikat Pelatihan & Kompetensi #1", en: "Training & Competency Certificate #1" },
        issuer: "Kemnaker",
        category: { id: "Pelatihan & Kompetensi", en: "Training & Competency" },
        year: "2024",
        description: {
          id: "Sertifikat keikutsertaan dan penyelesaian pelatihan pengembangan kompetensi digital tahun 2024.",
          en: "Certificate of participation and completion for digital competency training in 2024.",
        },
        url: "/certificate/2024/download-certificate.pdf",
      },
      {
        id: 20243,
        title: { id: "Sertifikat Pelatihan & Kompetensi #2", en: "Training & Competency Certificate #2" },
        issuer: "Kemnaker",
        category: { id: "Pelatihan & Kompetensi", en: "Training & Competency" },
        year: "2024",
        description: {
          id: "Sertifikat pelatihan teknis dan penguatan keterampilan teknologi informasi tahun 2024.",
          en: "Technical training certificate for strengthening information technology skills in 2024.",
        },
        url: "/certificate/2024/download-certificate (1).pdf",
      },
      {
        id: 20244,
        title: { id: "Sertifikat Pelatihan & Kompetensi #3", en: "Training & Competency Certificate #3" },
        issuer: "Kemnaker",
        category: { id: "Pelatihan & Kompetensi", en: "Training & Competency" },
        year: "2024",
        description: {
          id: "Sertifikat penyelesaian program pembelajaran dan pengembangan diri bidang teknologi tahun 2024.",
          en: "Certificate of completion for a technology learning and skill development program in 2024.",
        },
        url: "/certificate/2024/download-certificate (2).pdf",
      },
    ],
  },
];

const ALL_CERTIFICATES = YEAR_FOLDERS.flatMap((folder) => folder.certificates);

const CERTIFICATE_FOLDERS: CertificateFolder[] = [
  {
    id: "cert-all",
    title: { id: "Semua Sertifikat", en: "All Certificates" },
    description: {
      id: `Buka seluruh ${ALL_CERTIFICATES.length} sertifikat & pelatihan dari tahun 2024–2026.`,
      en: `Open all ${ALL_CERTIFICATES.length} certificates & trainings from 2024–2026.`,
    },
    back: "#1b3a4b",
    front: "#2a607a",
    certificates: ALL_CERTIFICATES,
  },
  ...YEAR_FOLDERS,
];

export default function CertificateSection() {
  const { t, lang } = useLang();
  const [selected, setSelected] = useState<string | null>(null);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const active = CERTIFICATE_FOLDERS.find((f) => f.id === selected);

  const activeCert =
    active && previewIndex !== null ? active.certificates[previewIndex] ?? null : null;

  const preview: PreviewCert | null = activeCert
    ? {
        title: pick(activeCert.title, lang),
        issuer: pick(activeCert.issuer, lang),
        category: pick(activeCert.category, lang),
        year: activeCert.year,
        url: activeCert.url,
      }
    : null;

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && previewIndex === null) setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    if (window.matchMedia("(max-width: 767px)").matches) {
      panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    return () => window.removeEventListener("keydown", onKey);
  }, [selected, previewIndex]);

  return (
    <section id="certificates" className="section-padding">
      <div className="container-main">
        <ScrollLayer speed={-12}>
          <SectionHeading title={t.certificates.title} description={t.certificates.desc} />
        </ScrollLayer>

        <ScrollLayer speed={14}>
          <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATE_FOLDERS.map((folder, index) => {
            const isOpen = selected === folder.id;
            const title = pick(folder.title, lang);
            return (
              <Reveal key={folder.id} delay={index * 0.08}>
                <Folder3D
                  title={title}
                  description={pick(folder.description, lang)}
                  badge={t.certificates.count(folder.certificates.length)}
                  back={folder.back}
                  front={folder.front}
                  papers={folder.certificates.map((c) => ({
                    id: c.id,
                    title: pick(c.title, lang),
                    subtitle: `${pick(c.issuer, lang)}, ${c.year}`,
                    pdfUrl: c.url,
                  }))}
                  selected={isOpen}
                  onToggle={() => {
                    setPreviewIndex(null);
                    setSelected(isOpen ? null : folder.id);
                  }}
                  ariaLabel={isOpen ? t.certificates.closeAria : t.certificates.openAria}
                  hint={isOpen ? t.certificates.close : t.certificates.open}
                  controls="certificate-panel"
                />
              </Reveal>
            );
          })}
          </div>
        </ScrollLayer>

        <div ref={panelRef} id="certificate-panel" className="scroll-mt-28" style={{ perspective: 1200 }}>
          <AnimatePresence mode="wait">
            {active && (
              <motion.div
                key={active.id}
                initial={{ opacity: 0, rotateX: -50, y: 20 }}
                animate={{ opacity: 1, rotateX: 0, y: 0 }}
                exit={{ opacity: 0, rotateX: -25, y: 15 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "50% 0%", borderTop: `3px solid ${active.front}` }}
                className="mt-10 rounded-[2rem] border border-white/10 bg-[#1b0f14] p-6 sm:p-8"
              >
                <div className="mb-6 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold sm:text-2xl">{pick(active.title, lang)}</h3>
                    <p className="mt-1 text-sm text-[#b9a3aa]">{pick(active.description, lang)}</p>
                  </div>
                  <button
                    onClick={() => {
                      setPreviewIndex(null);
                      setSelected(null);
                    }}
                    aria-label={t.certificates.closeAria}
                    className="btn-3d-icon rounded-full border border-white/15 p-3 text-[#f6ecef] hover:border-[#f0a0b5]/50 hover:text-[#f0a0b5]"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {active.certificates.map((c, i) => (
                    <motion.div
                      key={c.id}
                      initial={{ opacity: 0, y: 24, rotateY: -12, transformPerspective: 1000 }}
                      animate={{ opacity: 1, y: 0, rotateY: 0 }}
                      transition={{ delay: 0.06 + i * 0.04, type: "spring", stiffness: 120, damping: 16 }}
                    >
                      <Tilt3D
                        max={8}
                        className="group flex h-full flex-col rounded-2xl border border-white/10 bg-gradient-to-br from-[#2e1520] to-[#170c10] p-4 transition-colors duration-150 hover:border-[#f0a0b5]/35"
                      >
                        <Depth z={20} className="mb-4">
                          <div className="relative">
                            <CertificateThumb url={c.url} title={pick(c.title, lang)} />
                            <button
                              type="button"
                              onClick={() => setPreviewIndex(i)}
                              className="absolute inset-0 z-20 flex items-center justify-center rounded-xl bg-black/25 opacity-100 transition duration-200 focus-visible:opacity-100 sm:bg-black/50 sm:opacity-0 sm:backdrop-blur-[2px] sm:group-hover:opacity-100"
                            >
                              <span className="btn-3d-primary inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold text-white">
                                <Eye size={14} /> {t.certificates.view}
                              </span>
                            </button>
                          </div>
                        </Depth>
                        <Depth z={25}>
                          <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#f0a0b5]">
                            <span className="rounded-full bg-[#8c2347]/55 px-2.5 py-0.5 text-[11px] text-white">
                              {c.year}
                            </span>
                            <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-[#d9c6cc]">
                              {pick(c.category, lang)}
                            </span>
                          </div>
                          <p className="mt-2 truncate text-xs font-semibold text-[#f0a0b5]">
                            {pick(c.issuer, lang)}
                          </p>
                          <h4 className="mt-1 line-clamp-2 text-sm font-bold leading-snug sm:text-base">
                            {pick(c.title, lang)}
                          </h4>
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

      <CertificatePreviewModal
        certificate={preview}
        onClose={() => setPreviewIndex(null)}
        onPrev={() => setPreviewIndex((i) => (i !== null && i > 0 ? i - 1 : i))}
        onNext={() =>
          setPreviewIndex((i) =>
            i !== null && active && i < active.certificates.length - 1 ? i + 1 : i
          )
        }
        hasPrev={previewIndex !== null && previewIndex > 0}
        hasNext={
          previewIndex !== null &&
          Boolean(active && previewIndex < active.certificates.length - 1)
        }
        closeLabel={t.certificates.closeAria}
        prevLabel={lang === "id" ? "Sertifikat sebelumnya" : "Previous certificate"}
        nextLabel={lang === "id" ? "Sertifikat selanjutnya" : "Next certificate"}
        loadingLabel={lang === "id" ? "Memuat pratinjau sertifikat..." : "Loading certificate preview..."}
        errorLabel={lang === "id" ? "Gagal memuat pratinjau sertifikat." : "Failed to load certificate preview."}
        protectedLabel={lang === "id" ? "Pratinjau Terproteksi" : "Protected Preview"}
        labels={
          lang === "id"
            ? {
                title: "Nama Pelatihan",
                issuer: "Penyelenggara",
                category: "Kategori",
                year: "Tahun",
              }
            : {
                title: "Training Name",
                issuer: "Organizer",
                category: "Category",
                year: "Year",
              }
        }
      />
    </section>
  );
}
