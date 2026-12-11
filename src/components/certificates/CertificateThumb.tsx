"use client";

import { useEffect, useRef, useState } from "react";
import { Award } from "lucide-react";

const thumbCache = new Map<string, string>();

/**
 * Merender halaman 1 PDF sertifikat ke <canvas> sebagai pratinjau kartu,
 * dengan cache memori agar tampil instan saat dibuka/hover ulang.
 */
export default function CertificateThumb({
  url,
  title,
  variant = "dark",
}: {
  url: string;
  title: string;
  variant?: "dark" | "paper";
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [visible, setVisible] = useState(false);
  const [cachedSrc, setCachedSrc] = useState<string | null>(() => thumbCache.get(url) ?? null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(() =>
    thumbCache.has(url) ? "ready" : "loading"
  );

  useEffect(() => {
    if (cachedSrc) return;
    const el = wrapRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "120px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [cachedSrc]);

  useEffect(() => {
    if (!visible || cachedSrc) return;
    let cancelled = false;

    async function renderFirstPage() {
      try {
        const pdfjsLib = await import("pdfjs-dist");
        pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

        const pdf = await pdfjsLib.getDocument({ url: encodeURI(url) }).promise;
        if (cancelled) return;

        const page = await pdf.getPage(1);
        if (cancelled) return;

        const canvas = canvasRef.current;
        if (!canvas) return;

        const targetWidth = 300;
        const baseViewport = page.getViewport({ scale: 1 });
        const scale = targetWidth / baseViewport.width;
        const viewport = page.getViewport({ scale });

        canvas.width = viewport.width;
        canvas.height = viewport.height;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        await page.render({ canvasContext: ctx, viewport, canvas }).promise;
        if (cancelled) return;

        try {
          const dataUrl = canvas.toDataURL("image/jpeg", 0.82);
          thumbCache.set(url, dataUrl);
          setCachedSrc(dataUrl);
        } catch {}

        setStatus("ready");
      } catch {
        if (!cancelled) setStatus("error");
      }
    }

    renderFirstPage();
    return () => {
      cancelled = true;
    };
  }, [visible, url, cachedSrc]);

  const isPaper = variant === "paper";

  return (
    <div
      ref={wrapRef}
      onContextMenu={(e) => e.preventDefault()}
      className={`relative aspect-[16/10] w-full overflow-hidden rounded-xl select-none ${
        isPaper
          ? "border border-black/10 bg-[#faf4f6]"
          : "border border-white/10 bg-[#12090c]"
      }`}
    >
      {cachedSrc ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={cachedSrc}
          alt={title}
          draggable={false}
          className="h-full w-full object-cover object-top"
        />
      ) : (
        <canvas
          ref={canvasRef}
          aria-label={title}
          className={`h-full w-full object-cover object-top transition-opacity duration-150 ${
            status === "ready" ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {status === "loading" && !cachedSrc && (
        <div
          className={`absolute inset-0 flex items-center justify-center ${
            isPaper ? "bg-[#faf4f6] text-[#8c2347]/40" : "bg-[#1b0f14]/80"
          }`}
        >
          {isPaper ? (
            <Award size={22} />
          ) : (
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-[#f0a0b5]/30 border-t-[#f0a0b5]" />
          )}
        </div>
      )}

      {status === "error" && (
        <div
          className={`absolute inset-0 flex items-center justify-center ${
            isPaper ? "bg-[#faf4f6] text-[#8c2347]/60" : "bg-[#1b0f14] text-[#f0a0b5]/60"
          }`}
        >
          <Award size={isPaper ? 22 : 32} />
        </div>
      )}

      {/* Lapisan pelindung di atas thumbnail */}
      <div aria-hidden className="absolute inset-0 z-10" />
    </div>
  );
}
