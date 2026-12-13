"use client";

import { useEffect, useRef, useState } from "react";
import { Award } from "lucide-react";

const thumbCache = new Map<string, string>();

let pdfjsPromise: Promise<typeof import("pdfjs-dist")> | null = null;
function getPdfJs() {
  if (!pdfjsPromise) {
    pdfjsPromise = import("pdfjs-dist").then((lib) => {
      lib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
      return lib;
    });
  }
  return pdfjsPromise;
}

// Antrean render agar HP tidak memproses belasan PDF sekaligus (cegah OOM / reload)
let activeJobs = 0;
const jobQueue: Array<() => void> = [];

function getMaxConcurrent() {
  if (typeof window !== "undefined" && window.innerWidth < 768) return 1;
  return 2;
}

function enqueuePdfJob<T>(task: () => Promise<T>): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const run = () => {
      activeJobs++;
      task()
        .then(resolve, reject)
        .finally(() => {
          activeJobs--;
          const next = jobQueue.shift();
          if (next) next();
        });
    };

    if (activeJobs < getMaxConcurrent()) {
      run();
    } else {
      jobQueue.push(run);
    }
  });
}

/**
 * Merender halaman 1 PDF sertifikat ke <canvas> sebagai pratinjau kartu,
 * dengan antrean render & pembersihan memori agar ringan di ponsel.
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
      { rootMargin: "40px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [cachedSrc]);

  useEffect(() => {
    if (!visible || cachedSrc) return;
    let cancelled = false;

    enqueuePdfJob(async () => {
      if (cancelled) return;
      const existing = thumbCache.get(url);
      if (existing) {
        setCachedSrc(existing);
        setStatus("ready");
        return;
      }

      let loadingTask: ReturnType<typeof import("pdfjs-dist")["getDocument"]> | null = null;
      let pdf: import("pdfjs-dist").PDFDocumentProxy | null = null;
      let page: import("pdfjs-dist").PDFPageProxy | null = null;

      try {
        const pdfjsLib = await getPdfJs();
        if (cancelled) return;

        loadingTask = pdfjsLib.getDocument({
          url: encodeURI(url),
          disableAutoFetch: true,
          disableStream: true,
        });
        pdf = await loadingTask.promise;
        if (cancelled) return;

        page = await pdf.getPage(1);
        if (cancelled) return;

        const canvas = canvasRef.current;
        if (!canvas) return;

        const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
        const targetWidth = isMobile ? 220 : 280;
        const baseViewport = page.getViewport({ scale: 1 });
        const scale = targetWidth / baseViewport.width;
        const viewport = page.getViewport({ scale });

        canvas.width = viewport.width;
        canvas.height = viewport.height;

        const ctx = canvas.getContext("2d", { alpha: false });
        if (!ctx) return;

        await page.render({ canvasContext: ctx, viewport, canvas }).promise;
        if (cancelled) return;

        try {
          const dataUrl = canvas.toDataURL("image/jpeg", 0.72);
          thumbCache.set(url, dataUrl);
          setCachedSrc(dataUrl);
          // Bebaskan buffer bitmap canvas setelah menjadi JPEG ringkas
          canvas.width = 0;
          canvas.height = 0;
        } catch {}

        setStatus("ready");
      } catch {
        if (!cancelled) setStatus("error");
      } finally {
        try {
          page?.cleanup();
        } catch {}
        try {
          await pdf?.cleanup();
        } catch {}
        try {
          await loadingTask?.destroy();
        } catch {}
      }
    });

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
