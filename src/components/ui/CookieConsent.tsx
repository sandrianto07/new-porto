"use client";

import { useCallback, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Cookie, X } from "lucide-react";
import { useLang } from "@/components/providers/LanguageProvider";

type ConsentState = "accepted" | "essential" | null;

const STORAGE_KEY = "cookie-consent";
const listeners = new Set<() => void>();

function subscribe(onStoreChange: () => void) {
  listeners.add(onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    listeners.delete(onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function getSnapshot(): ConsentState {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    if (v === "accepted" || v === "essential") return v;
  } catch {}
  return null;
}

function getServerSnapshot(): ConsentState {
  return "accepted";
}

export default function CookieConsent() {
  const { lang } = useLang();
  const consent = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const choose = useCallback((value: "accepted" | "essential") => {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {}
    listeners.forEach((fn) => fn());
  }, []);

  const copy =
    lang === "id"
      ? {
          title: "Preferensi Cookie",
          desc: "Situs ini menggunakan cookie & penyimpanan lokal esensial untuk mengingat pilihan bahasa, aksesibilitas, dan kenyamanan kunjungan Anda.",
          essential: "Hanya Esensial",
          accept: "Terima Semua",
          close: "Tutup banner cookie",
        }
      : {
          title: "Cookie Preferences",
          desc: "This site uses essential cookies and local storage to remember your language, accessibility settings, and browsing experience.",
          essential: "Essential Only",
          accept: "Accept All",
          close: "Close cookie banner",
        };

  return (
    <AnimatePresence>
      {consent === null && (
        <motion.aside
          role="dialog"
          aria-label={copy.title}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "100%", opacity: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-50 border-t border-[#f0a0b5]/25 bg-[#1b0f14]/95 text-[#f6ecef] shadow-[0_-18px_45px_-12px_rgba(0,0,0,0.85)] backdrop-blur-xl"
        >
          <div className="container-main py-4 sm:py-5">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#8c2347]/45 text-[#f0a0b5]">
                    <Cookie size={18} />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold">{copy.title}</h3>
                    <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#b9a3aa]">
                      {copy.desc}
                    </p>
                  </div>
                </div>

                {/* Tombol X di kanan atas pada layar kecil */}
                <button
                  type="button"
                  onClick={() => choose("essential")}
                  aria-label={copy.close}
                  className="shrink-0 rounded-full border border-white/10 p-1.5 text-[#b9a3aa] transition hover:bg-white/10 hover:text-white md:hidden"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="flex shrink-0 items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => choose("essential")}
                  className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-[#d9c6cc] transition hover:bg-white/10 hover:text-white"
                >
                  {copy.essential}
                </button>
                <button
                  type="button"
                  onClick={() => choose("accepted")}
                  className="rounded-full bg-[#8c2347] px-4 py-2 text-xs font-bold text-white shadow-[0_8px_20px_-6px_rgba(140,35,71,0.8)] transition hover:bg-[#a62b57]"
                >
                  {copy.accept}
                </button>
                <button
                  type="button"
                  onClick={() => choose("essential")}
                  aria-label={copy.close}
                  className="hidden shrink-0 rounded-full border border-white/10 p-2 text-[#b9a3aa] transition hover:bg-white/10 hover:text-white md:inline-flex"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
