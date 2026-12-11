"use client";

import { useEffect, useState } from "react";

/**
 * Mencegah klik kanan, drag gambar, print/save, PrintScreen,
 * dan shortcut Inspect Element / DevTools.
 */
export default function ContentProtection() {
  const [shielded, setShielded] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;

    const triggerShield = () => {
      setShielded(true);
      try {
        navigator.clipboard?.writeText?.("");
      } catch {}
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => setShielded(false), 1600);
    };

    const onContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    const onDragStart = (e: DragEvent) => {
      if (e.target instanceof HTMLImageElement || e.target instanceof HTMLCanvasElement) {
        e.preventDefault();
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

      // F12
      if (e.key === "F12") {
        e.preventDefault();
        return;
      }

      // Ctrl+Shift+I / J / C / S  or Cmd+Option+I / J / C
      if (ctrlOrMeta && e.shiftKey && (key === "i" || key === "j" || key === "c" || key === "s")) {
        e.preventDefault();
        return;
      }
      if (e.metaKey && e.altKey && (key === "i" || key === "j" || key === "c")) {
        e.preventDefault();
        return;
      }

      // Ctrl+U / P / S
      if (ctrlOrMeta && (key === "u" || key === "p" || key === "s")) {
        e.preventDefault();
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === "PrintScreen") {
        triggerShield();
      }
    };

    document.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("dragstart", onDragStart);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("keyup", onKeyUp);

    return () => {
      if (timer) clearTimeout(timer);
      document.removeEventListener("contextmenu", onContextMenu);
      document.removeEventListener("dragstart", onDragStart);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("keyup", onKeyUp);
    };
  }, []);

  if (!shielded) return null;

  return (
    <div
      aria-hidden
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#12090c]/95 backdrop-blur-2xl"
    >
      <p className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-[#f0a0b5]">
        Protected Content
      </p>
    </div>
  );
}
