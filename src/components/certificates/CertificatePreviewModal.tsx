"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Building2,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Tag,
  X,
} from "lucide-react";

export type PreviewCert = {
  title: string;
  issuer: string;
  category: string;
  year: string;
  url: string;
};

type Props = {
  certificate: PreviewCert | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
  closeLabel: string;
  prevLabel: string;
  nextLabel: string;
  loadingLabel: string;
  errorLabel: string;
  protectedLabel: string;
  labels: {
    title: string;
    issuer: string;
    category: string;
    year: string;
  };
};

export default function CertificatePreviewModal({
  certificate,
  onClose,
  onPrev,
  onNext,
  hasPrev = false,
  hasNext = false,
  closeLabel,
  prevLabel,
  nextLabel,
  loadingLabel,
  errorLabel,
  protectedLabel,
  labels,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [obscured, setObscured] = useState(false);

  // Navigasi keyboard (Escape, ArrowLeft, ArrowRight) & buramkan saat window kehilangan fokus
  useEffect(() => {
    if (!certificate) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft" && hasPrev) onPrev?.();
      else if (e.key === "ArrowRight" && hasNext) onNext?.();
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
  }, [certificate, onClose, onPrev, onNext, hasPrev, hasNext]);

  // Render PDF langsung ke <canvas> tanpa iframe/toolbar download
  useEffect(() => {
    const container = containerRef.current;
    if (!certificate || !container) return;

    let cancelled = false;
    container.innerHTML = "";
    let activeTask: ReturnType<typeof import("pdfjs-dist")["getDocument"]> | null = null;
    let activePdf: import("pdfjs-dist").PDFDocumentProxy | null = null;

    async function renderPdf() {
      setLoading(true);
      setError(false);
      try {
        const pdfjsLib = await import("pdfjs-dist");
        pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

        activeTask = pdfjsLib.getDocument({
          url: encodeURI(certificate!.url),
          disableAutoFetch: true,
        });
        activePdf = await activeTask.promise;
        if (cancelled) return;

        const isMobile = window.innerWidth < 768;
        const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
        const maxWidth = Math.min(isMobile ? 540 : 720, container!.clientWidth || 680);

        for (let pageNum = 1; pageNum <= activePdf.numPages; pageNum++) {
          const page = await activePdf.getPage(pageNum);
          if (cancelled) {
            page.cleanup();
            return;
          }

          const baseViewport = page.getViewport({ scale: 1 });
          const scale = (maxWidth / baseViewport.width) * dpr;
          const viewport = page.getViewport({ scale });

          const canvas = document.createElement("canvas");
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          canvas.style.width = "100%";
          canvas.style.height = "auto";
          canvas.className = "rounded-xl shadow-lg bg-white";
          canvas.oncontextmenu = (ev) => ev.preventDefault();
          canvas.ondragstart = (ev) => ev.preventDefault();

          const ctx = canvas.getContext("2d", { alpha: false });
          if (!ctx) {
            page.cleanup();
            continue;
          }

          await page.render({ canvasContext: ctx, viewport, canvas }).promise;
          page.cleanup();
          if (cancelled) return;

          container!.appendChild(canvas);
        }
      } catch {
        if (!cancelled) setError(true);
      } finally {
        try {
          await activePdf?.cleanup();
        } catch {}
        try {
          await activeTask?.destroy();
        } catch {}
        if (!cancelled) setLoading(false);
      }
    }

    renderPdf();

    return () => {
      cancelled = true;
      activeTask?.destroy().catch(() => {});
      container.querySelectorAll("canvas").forEach((c) => {
        c.width = 0;
        c.height = 0;
      });
      container.innerHTML = "";
    };
  }, [certificate]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {certificate && (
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
          <div className="relative flex w-full max-w-4xl items-center justify-center gap-3">
            {/* Tombol Panah Kiri (Sebelumnya) */}
            <button
              type="button"
              onClick={onPrev}
              disabled={!hasPrev}
              aria-label={prevLabel}
              title={prevLabel}
              className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#1b0f14]/90 text-[#f6ecef] shadow-xl transition hover:border-[#f0a0b5]/60 hover:bg-[#8c2347] disabled:pointer-events-none disabled:opacity-25 md:flex"
            >
              <ChevronLeft size={22} />
            </button>

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={certificate.title}
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25 }}
              className="relative flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#1b0f14] text-[#f6ecef] shadow-2xl"
            >
              {/* Header Modal */}
              <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-[#d9c6cc]">
                    <ShieldCheck size={13} className="text-[#f0a0b5]" />
                    {protectedLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#8c2347]/40 px-2.5 py-1 text-[11px] font-semibold text-[#f0a0b5]">
                    {certificate.category}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {/* Panah navigasi versi mobile */}
                  <button
                    type="button"
                    onClick={onPrev}
                    disabled={!hasPrev}
                    aria-label={prevLabel}
                    className="rounded-full border border-white/10 p-2 transition hover:bg-white/10 disabled:opacity-25 md:hidden"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={onNext}
                    disabled={!hasNext}
                    aria-label={nextLabel}
                    className="rounded-full border border-white/10 p-2 transition hover:bg-white/10 disabled:opacity-25 md:hidden"
                  >
                    <ChevronRight size={16} />
                  </button>

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label={closeLabel}
                    className="shrink-0 rounded-full border border-white/10 p-2 transition hover:bg-white/10"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* Area Pratinjau Canvas */}
              <div className="relative flex-1 overflow-y-auto bg-[#12090c] p-4 sm:p-5">
                {loading && (
                  <div className="flex min-h-[260px] items-center justify-center text-sm text-[#b9a3aa]">
                    {loadingLabel}
                  </div>
                )}

                {error && (
                  <div className="flex min-h-[260px] items-center justify-center text-sm text-[#f0a0b5]">
                    {errorLabel}
                  </div>
                )}

                <div
                  className={`relative mx-auto max-w-[720px] transition duration-200 ${
                    obscured ? "opacity-10 blur-xl" : "opacity-100"
                  }`}
                >
                  <div ref={containerRef} className="space-y-4" />

                  {!loading && !error && (
                    <div
                      aria-hidden
                      onContextMenu={(e) => e.preventDefault()}
                      className="pointer-events-auto absolute inset-0 z-10 overflow-hidden"
                      style={{
                        backgroundImage:
                          "repeating-linear-gradient(-30deg, transparent, transparent 140px, rgba(240,160,181,0.035) 140px, rgba(240,160,181,0.035) 142px)",
                      }}
                    />
                  )}
                </div>

                {obscured && (
                  <div className="absolute inset-0 z-20 flex items-center justify-center">
                    <span className="rounded-full border border-white/15 bg-[#1b0f14]/90 px-5 py-2 text-xs font-semibold text-[#f0a0b5]">
                      {protectedLabel}
                    </span>
                  </div>
                )}
              </div>

              {/* Keterangan Detail Sertifikat di Bawah */}
              <div className="border-t border-white/10 bg-[#170c10] px-5 py-4 sm:px-6">
                <div>
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#b9a3aa]">
                    <Award size={12} className="text-[#f0a0b5]" /> {labels.title}
                  </p>
                  <p className="mt-1 truncate text-sm font-bold text-[#f6ecef] sm:text-base" title={certificate.title}>
                    {certificate.title}
                  </p>
                </div>

                <div className="mt-3 grid gap-3 border-t border-white/10 pt-3 sm:grid-cols-3">
                  <div>
                    <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#b9a3aa]">
                      <Building2 size={12} className="text-[#f0a0b5]" /> {labels.issuer}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#f0a0b5] sm:text-sm">
                      {certificate.issuer}
                    </p>
                  </div>

                  <div>
                    <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#b9a3aa]">
                      <Tag size={12} className="text-[#f0a0b5]" /> {labels.category}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#f6ecef] sm:text-sm">
                      {certificate.category}
                    </p>
                  </div>

                  <div>
                    <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#b9a3aa]">
                      <Calendar size={12} className="text-[#f0a0b5]" /> {labels.year}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#f6ecef] sm:text-sm">
                      {certificate.year}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Tombol Panah Kanan (Selanjutnya) */}
            <button
              type="button"
              onClick={onNext}
              disabled={!hasNext}
              aria-label={nextLabel}
              title={nextLabel}
              className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#1b0f14]/90 text-[#f6ecef] shadow-xl transition hover:border-[#f0a0b5]/60 hover:bg-[#8c2347] disabled:pointer-events-none disabled:opacity-25 md:flex"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
