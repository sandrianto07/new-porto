"use client";

import { useEffect, useState } from "react";
import { Printer } from "lucide-react";
import { EDUCATION, EXPERIENCES, PROFILE } from "@/lib/constants";
import { pick, type Lang, type Localized } from "@/lib/i18n";

const ATS_PROJECTS: { name: Localized; url: string; desc: Localized }[] = [
  {
    name: {
      id: "Penerimaan Santri Baru",
      en: "New Student Admission Portal",
    },
    url: "psb.allathifiyyah.com",
    desc: {
      id: "Portal pendaftaran santri baru secara daring lengkap dengan manajemen data calon santri.",
      en: "Online new student admission portal with applicant data management.",
    },
  },
  {
    name: {
      id: "ZISCare — Platform Zakat, Infaq & Sedekah",
      en: "ZISCare — Zakat, Infaq & Sadaqah Platform",
    },
    url: "ziscare.com",
    desc: {
      id: "Platform digital pengelolaan dan penyaluran dana Zakat, Infaq, dan Sedekah secara terstruktur.",
      en: "Digital platform for structured Zakat, Infaq, and Sadaqah fund management and distribution.",
    },
  },
  {
    name: {
      id: "Sistem Pendataan Alumni",
      en: "Alumni Data Management System",
    },
    url: "sipa.allathifiyyah.com",
    desc: {
      id: "Sistem informasi pendataan alumni terpusat untuk memudahkan pencarian dan pembaruan data.",
      en: "Centralized alumni database system for streamlined tracking and data updates.",
    },
  },
  {
    name: {
      id: "Koreksi LJK Otomatis",
      en: "Automatic LJK Answer Sheet Grader",
    },
    url: "koreksi-soal-mts.vercel.app",
    desc: {
      id: "Aplikasi web koreksi lembar jawaban komputer (LJK) otomatis untuk mempercepat penilaian ujian.",
      en: "Automated OMR answer sheet grading web app to speed up exam scoring.",
    },
  },
];

const ATS_CERTIFICATES: Localized[] = [
  {
    id: "Intermediate Associate Network Administrator — Komdigi (2026)",
    en: "Intermediate Associate Network Administrator — Komdigi (2026)",
  },
  {
    id: "Pelatihan Keamanan Siber (DEX) — Komdigi × Google (2026)",
    en: "Cybersecurity Training (DEX) — Komdigi × Google (2026)",
  },
  {
    id: "Sertifikasi Software Tester — Growia Education (2024)",
    en: "Software Tester Certificate — Growia Education (2024)",
  },
  {
    id: "Program Terapan AI & Data Science — Komdigi / AI Ready ASEAN (2026)",
    en: "AI & Data Science Applied Program — Komdigi / AI Ready ASEAN (2026)",
  },
];

export default function AtsCvPage() {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    document.body.classList.add("allow-print");
    const param = new URLSearchParams(window.location.search).get("lang");
    const rafId =
      param === "id" || param === "en"
        ? requestAnimationFrame(() => setLang(param))
        : undefined;
    return () => {
      if (rafId !== undefined) cancelAnimationFrame(rafId);
      document.body.classList.remove("allow-print");
    };
  }, []);

  const labels =
    lang === "id"
      ? {
          toolbarTitle: "Curriculum Vitae (Siap Cetak / PDF)",
          print: "Cetak / Simpan PDF",
          summary: "RINGKASAN PROFESIONAL",
          experience: "PENGALAMAN",
          education: "PENDIDIKAN",
          projects: "PROYEK PILIHAN",
          certificates: "SERTIFIKASI & PELATIHAN",
        }
      : {
          toolbarTitle: "Curriculum Vitae (Print / Save as PDF)",
          print: "Print / Save PDF",
          summary: "PROFESSIONAL SUMMARY",
          experience: "EXPERIENCE",
          education: "EDUCATION",
          projects: "SELECTED PROJECTS",
          certificates: "CERTIFICATIONS & TRAINING",
        };

  const educations = [EDUCATION[3], EDUCATION[2]];

  return (
    <div className="min-h-screen bg-neutral-900 px-3 py-6 text-neutral-900 sm:px-6 print:min-h-0 print:bg-white print:p-0">
      {/* Toolbar (tersembunyi saat print) */}
      <div className="mx-auto mb-5 flex max-w-[210mm] flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#1b0f14] px-4 py-3 text-white shadow-xl print:hidden">
        <span className="text-xs font-semibold tracking-wide text-[#f0a0b5] sm:text-sm">
          {labels.toolbarTitle}
        </span>
        <div className="flex items-center gap-2">
          <div className="flex rounded-full border border-white/15 bg-black/30 p-0.5 text-xs font-bold">
            {(["id", "en"] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={`rounded-full px-3 py-1 uppercase transition ${
                  lang === code ? "bg-[#f6ecef] text-[#2a0d16]" : "text-[#b9a3aa] hover:text-white"
                }`}
              >
                {code}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="btn-3d-primary inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold text-white"
          >
            <Printer size={14} />
            {labels.print}
          </button>
        </div>
      </div>

      {/* Lembar CV ATS (A4 Single-Column High-Contrast, Font Arial, Spasi 1.15) */}
      <article
        style={{ fontFamily: "Arial, Helvetica, sans-serif", lineHeight: 1.15 }}
        className="mx-auto max-w-[210mm] bg-white px-8 py-8 text-[10.5pt] leading-[1.15] text-[#111111] shadow-2xl sm:px-14 sm:py-10 print:max-w-none print:px-0 print:py-0 print:shadow-none"
      >
        {/* Header (Rata Tengah: Nama, Peran, Nomor, Email, Alamat) */}
        <header className="border-b-2 border-[#111111] pb-3 text-center">
          <h1 className="text-[20pt] font-bold uppercase tracking-wide text-[#111111]">
            {PROFILE.name}
          </h1>
          <p className="mt-1 text-[10.5pt] font-semibold text-[#333333]">
            {pick(PROFILE.role, lang)}
          </p>
          <p className="mt-1.5 text-[9.5pt] text-[#222222]">
            <a
              href={`https://wa.me/${PROFILE.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              {PROFILE.whatsappDisplay}
            </a>
            {" "}&nbsp;|&nbsp;{" "}
            <a href={`mailto:${PROFILE.email}`} className="hover:underline">
              {PROFILE.email}
            </a>
            {" "}&nbsp;|&nbsp; {pick(PROFILE.location, lang)}
          </p>
        </header>

        {/* Professional Summary (Justify) */}
        <section className="mt-3.5">
          <h2 className="mb-1.5 border-b border-[#333333] pb-0.5 text-[10.5pt] font-bold uppercase tracking-wider text-[#111111]">
            {labels.summary}
          </h2>
          <p className="whitespace-pre-line text-justify text-[9.8pt] leading-[1.15] text-[#222222]">
            {pick(PROFILE.about, lang)}
          </p>
        </section>

        {/* Experience (Instansi di bawah nama pengalaman) */}
        <section className="mt-3.5">
          <h2 className="mb-1.5 border-b border-[#333333] pb-0.5 text-[10.5pt] font-bold uppercase tracking-wider text-[#111111]">
            {labels.experience}
          </h2>
          <div className="space-y-2">
            {EXPERIENCES.map((item) => {
              const isRobotics = pick(item.role, "id").toLowerCase().includes("robotik");
              const workType = isRobotics ? "Part-Time" : "Freelance";
              return (
                <div key={pick(item.role, "id")}>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-[10pt] font-bold text-[#111111]">
                      {pick(item.role, lang)}
                    </h3>
                    <span className="shrink-0 text-[9.3pt] font-bold text-[#111111]">
                      {pick(item.period, lang)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[9.4pt] italic text-[#333333]">{workType}</p>
                  <p className="text-[9.5pt] text-[#333333]">{pick(item.organization, lang)}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Education (S1 & SMA, Tanpa Pengulangan Jurusan) */}
        <section className="mt-3.5">
          <h2 className="mb-1.5 border-b border-[#333333] pb-0.5 text-[10.5pt] font-bold uppercase tracking-wider text-[#111111]">
            {labels.education}
          </h2>
          <div className="space-y-2">
            {educations.map((edu) => (
              <div key={pick(edu.institution, "id")}>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-[10pt] font-bold text-[#111111]">
                    {pick(edu.institution, lang)}
                  </h3>
                  <span className="shrink-0 text-[9.3pt] font-bold text-[#111111]">
                    {pick(edu.period, lang)}
                  </span>
                </div>
                <p className="mt-0.5 text-[9.5pt] text-[#222222]">{pick(edu.degree, lang)}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Projects (Urutan: PSB, ZISCare, SIPA, Koreksi; Tautan di kanan) */}
        <section className="mt-3.5">
          <h2 className="mb-1.5 border-b border-[#333333] pb-0.5 text-[10.5pt] font-bold uppercase tracking-wider text-[#111111]">
            {labels.projects}
          </h2>
          <ul className="space-y-2 text-[9.6pt] leading-[1.15] text-[#222222]">
            {ATS_PROJECTS.map((proj) => (
              <li key={proj.url}>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-bold text-[#111111]">• {pick(proj.name, lang)}</span>
                  <a
                    href={`https://${proj.url}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 text-[9.3pt] font-bold text-[#111111] underline decoration-[#666666] underline-offset-2 hover:text-black"
                  >
                    {proj.url}
                  </a>
                </div>
                <p className="mt-0.5 max-w-[56%] pl-2.5 text-[9.3pt] text-[#333333]">
                  {pick(proj.desc, lang)}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* Certifications */}
        <section className="mt-3.5">
          <h2 className="mb-1.5 border-b border-[#333333] pb-0.5 text-[10.5pt] font-bold uppercase tracking-wider text-[#111111]">
            {labels.certificates}
          </h2>
          <ul className="list-disc space-y-1 pl-5 text-[9.6pt] leading-[1.15] text-[#222222]">
            {ATS_CERTIFICATES.map((cert) => (
              <li key={pick(cert, "en")}>{pick(cert, lang)}</li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
}
