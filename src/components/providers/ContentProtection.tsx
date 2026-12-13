"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ShieldAlert } from "lucide-react";

type NoticeKey = "restricted" | "screenshot";

const MESSAGES: Record<NoticeKey, { id: string; en: string }> = {
  restricted: {
    id: "Situs ini dilindungi — aksi tidak diizinkan.",
    en: "This site is protected — action not permitted.",
  },
  screenshot: {
    id: "Tangkapan layar terdeteksi — konten dilindungi.",
    en: "Screenshot detected — content is protected.",
  },
};

/**
 * Mencegah klik kanan, drag gambar, print/save, PrintScreen,
 * dan shortcut Inspect Element / DevTools, disertai toast peringatan kustom.
 */
export default function ContentProtection() {
  const pathname = usePathname();
  const isCvPrintPage = pathname === "/cv";
  const [shielded, setShielded] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const shieldTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    if (isCvPrintPage) return;
    const showToast = (key: NoticeKey) => {
      const isEn = document.documentElement.lang === "en";
      setToast(isEn ? MESSAGES[key].en : MESSAGES[key].id);
      if (toastTimer.current) clearTimeout(toastTimer.current);
      toastTimer.current = setTimeout(() => setToast(null), 2400);
    };

    const triggerShield = () => {
      setShielded(true);
      showToast("screenshot");
      try {
        navigator.clipboard?.writeText?.("");
      } catch {}
      if (shieldTimer.current) clearTimeout(shieldTimer.current);
      shieldTimer.current = setTimeout(() => setShielded(false), 1600);
    };

    const onContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      showToast("restricted");
    };

    const onDragStart = (e: DragEvent) => {
      if (e.target instanceof HTMLImageElement || e.target instanceof HTMLCanvasElement) {
        e.preventDefault();
        showToast("restricted");
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const ctrlOrMeta = e.ctrlKey || e.metaKey;

      if (e.key === "PrintScreen") {
        e.preventDefault();
        triggerShield();
        return;
      }

      if (e.key === "F12") {
        e.preventDefault();
        showToast("restricted");
        return;
      }

      if (ctrlOrMeta && e.shiftKey && (key === "i" || key === "j" || key === "c")) {
        e.preventDefault();
        showToast("restricted");
        return;
      }

      if (e.metaKey && e.altKey && (key === "i" || key === "j" || key === "c")) {
        e.preventDefault();
        showToast("restricted");
        return;
      }

      if (ctrlOrMeta && key === "u") {
        e.preventDefault();
        showToast("restricted");
        return;
      }

      if ((ctrlOrMeta && e.shiftKey && key === "s") || (ctrlOrMeta && (key === "p" || key === "s"))) {
        e.preventDefault();
        showToast("restricted");
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === "PrintScreen") {
        triggerShield();
      }
    };

    // Saat overlay OS (seperti Win+Shift+S / Win+Shift+R) mengambil fokus,
    // langsung tutup konten dengan layar pelindung.
    const onBlur = () => {
      setShielded(true);
    };

    const onFocus = () => {
      if (!document.hidden) {
        setShielded(false);
      }
    };

    const onVisibilityChange = () => {
      setShielded(document.hidden);
    };

    document.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("dragstart", onDragStart);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", onBlur);
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      if (shieldTimer.current) clearTimeout(shieldTimer.current);
      if (toastTimer.current) clearTimeout(toastTimer.current);
      document.removeEventListener("contextmenu", onContextMenu);
      document.removeEventListener("dragstart", onDragStart);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [isCvPrintPage]);

  if (isCvPrintPage) return null;

  return (
    <>
      {shielded && (
        <div
          aria-hidden
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#12090c]/95 backdrop-blur-2xl"
        >
          <p className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-[#f0a0b5]">
            Protected Content
          </p>
        </div>
      )}

      {toast && (
        <div
          role="alert"
          aria-live="polite"
          className="pointer-events-none fixed bottom-6 left-1/2 z-[10000] flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center gap-3 rounded-2xl border border-[#f0a0b5]/35 bg-[#1b0f14]/95 px-4 py-3 text-xs font-medium text-[#f6ecef] shadow-[0_18px_40px_-10px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:text-sm"
        >
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-[#8c2347]/50 text-[#f0a0b5]">
            <ShieldAlert size={16} />
          </span>
          <span>{toast}</span>
        </div>
      )}
    </>
  );
}
