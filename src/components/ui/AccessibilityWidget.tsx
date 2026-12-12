"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Accessibility,
  AudioLines,
  Contrast,
  Link2,
  Music,
  RotateCcw,
  SkipBack,
  SkipForward,
  Sparkles,
  Type,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useLang } from "@/components/providers/LanguageProvider";

const TRACKS = [
  { title: "Tarot — Feast", src: "/audio/Feast - Tarot.mp3" },
  { title: "Penyangkalan — for Revenge", src: "/audio/for Revenge - Penyangkalan.mp3" },
  { title: "Sadrah — for Revenge", src: "/audio/for Revenge - Sadrah.mp3" },
  { title: "Serana — For Revenge", src: "/audio/For Revenge - Serana.mp3" },
  {
    title: "Jakarta Hari Ini — For Revenge X Stereo Wall",
    src: "/audio/For Revenge X Stereo Wall - Jakarta Hari Ini.mp3",
  },
  { title: "Cincin — Hindia", src: "/audio/Hindia - Cincin.mp3" },
  { title: "Evaluasi — Hindia", src: "/audio/Hindia - Evaluasi.mp3" },
  { title: "everything u are — Hindia", src: "/audio/Hindia - everything u are.mp3" },
  { title: "Secukupnya — Hindia", src: "/audio/Hindia - Secukupnya.mp3" },
  { title: "Membasuh — Hindia ft. Rara Sekar", src: "/audio/Hindia ft. Rara Sekar - Membasuh.mp3" },
  { title: "Tersimpan — Our Story", src: "/audio/Our Story - Tersimpan.mp3" },
  { title: "Bila Kau Tak Disampingku — Sheila On 7", src: "/audio/Sheila On 7 - Bila Kau Tak Disampingku.mp3" },
  { title: "Dan — Sheila On 7", src: "/audio/Sheila on 7 - Dan.mp3" },
  { title: "Teh Hijau — Tulus", src: "/audio/Tulus - Teh Hijau.mp3" },
  { title: "Hujan — Utopia", src: "/audio/Utopia - Hujan.mp3" },
] as const;

function pickRandomIndex(excludeIdx: number) {
  const pool = TRACKS.map((_, i) => i).filter((i) => i !== excludeIdx);
  return pool[Math.floor(Math.random() * pool.length)] ?? 0;
}

function formatTime(sec: number) {
  if (!Number.isFinite(sec) || sec <= 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

type FontScale = "normal" | "large" | "xlarge";

const FONT_PX: Record<FontScale, string> = {
  normal: "16px",
  large: "18px",
  xlarge: "20px",
};

export default function AccessibilityWidget() {
  const { lang } = useLang();
  const [open, setOpen] = useState(false);

  // Audio state
  const audioRef = useRef<HTMLAudioElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const volumeRef = useRef(0.4);
  const [trackIndex, setTrackIndex] = useState(0);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const audioEnabledRef = useRef(true);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.4);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Accessibility state
  const [fontScale, setFontScale] = useState<FontScale>("normal");
  const [highContrast, setHighContrast] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [highlightLinks, setHighlightLinks] = useState(false);
  const [voiceHelp, setVoiceHelp] = useState(false);

  // Sinkronkan kelas & ukuran font ke <html>
  useEffect(() => {
    const root = document.documentElement;
    root.style.fontSize = FONT_PX[fontScale];
    root.classList.toggle("a11y-high-contrast", highContrast);
    root.classList.toggle("a11y-reduce-motion", reduceMotion);
    root.classList.toggle("a11y-highlight-links", highlightLinks);
  }, [fontScale, highContrast, reduceMotion, highlightLinks]);

  const applyVolume = (vol: number) => {
    volumeRef.current = vol;
    const audio = audioRef.current;
    const gain = gainNodeRef.current;
    const ctx = audioCtxRef.current;
    if (audio) {
      audio.muted = vol <= 0;
      audio.volume = gain ? 1 : vol;
    }
    if (gain && ctx) {
      gain.gain.setTargetAtTime(vol, ctx.currentTime, 0.015);
    }
  };

  const ensureAudioGraph = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audioCtxRef.current) {
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const source = ctx.createMediaElementSource(audio);
        const gain = ctx.createGain();
        gain.gain.value = volumeRef.current;
        source.connect(gain);
        gain.connect(ctx.destination);
        audio.volume = 1;
        audio.muted = volumeRef.current <= 0;
        audioCtxRef.current = ctx;
        gainNodeRef.current = gain;
      } catch {
        // Fallback ke HTMLAudioElement.volume jika Web Audio tidak tersedia
      }
    }
    if (audioCtxRef.current?.state === "suspended") {
      audioCtxRef.current.resume().catch(() => {});
    }
  };

  // Sinkronkan volume audio
  useEffect(() => {
    applyVolume(volume);
  }, [volume]);

  // Pilih lagu awal yang berbeda dari reload sebelumnya & putar saat interaksi pertama
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    let lastIdx = -1;
    try {
      const saved = Number(localStorage.getItem("last-track-idx"));
      if (Number.isInteger(saved) && saved >= 0 && saved < TRACKS.length) {
        lastIdx = saved;
      }
    } catch {}

    const randomIdx = pickRandomIndex(lastIdx);

    try {
      localStorage.setItem("last-track-idx", String(randomIdx));
    } catch {}

    audio.preload = "auto";
    audio.src = encodeURI(TRACKS[randomIdx].src);
    audio.volume = volume;
    audio.load();

    const rafId = requestAnimationFrame(() => setTrackIndex(randomIdx));
    let unlocked = false;

    const cleanup = () => {
      document.removeEventListener("pointerdown", onFirstInteraction, true);
      document.removeEventListener("click", onFirstInteraction, true);
      document.removeEventListener("touchend", onFirstInteraction, true);
      document.removeEventListener("keydown", onFirstInteraction, true);
    };

    const tryPlay = () => {
      if (!audioEnabledRef.current || unlocked) return;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            setPlaying(true);
            unlocked = true;
            cleanup();
          })
          .catch(() => {
            setPlaying(false);
          });
      }
    };

    const onFirstInteraction = () => {
      ensureAudioGraph();
      tryPlay();
    };

    tryPlay();

    document.addEventListener("pointerdown", onFirstInteraction, { capture: true, passive: true });
    document.addEventListener("click", onFirstInteraction, { capture: true, passive: true });
    document.addEventListener("touchend", onFirstInteraction, { capture: true, passive: true });
    document.addEventListener("keydown", onFirstInteraction, { capture: true, passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      cleanup();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const playTrackAt = (nextIdx: number) => {
    setTrackIndex(nextIdx);
    setCurrentTime(0);
    setDuration(0);
    setAudioEnabled(true);
    audioEnabledRef.current = true;
    try {
      localStorage.setItem("last-track-idx", String(nextIdx));
    } catch {}

    const audio = audioRef.current;
    if (!audio) return;
    ensureAudioGraph();
    audio.preload = "auto";
    audio.src = encodeURI(TRACKS[nextIdx].src);
    applyVolume(volumeRef.current);
    audio.load();
    audio
      .play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  };

  const playRandomNext = () => {
    playTrackAt(pickRandomIndex(trackIndex));
  };

  const toggleAudio = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audioEnabled && playing) {
      audio.pause();
      setPlaying(false);
      setAudioEnabled(false);
      audioEnabledRef.current = false;
    } else {
      ensureAudioGraph();
      setAudioEnabled(true);
      audioEnabledRef.current = true;
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    }
  };

  // Bantuan suara membaca teks yang di-hover saat voiceHelp aktif
  useEffect(() => {
    if (!voiceHelp || typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }

    let timer: ReturnType<typeof setTimeout> | undefined;
    let lastText = "";

    const speakText = (raw: string) => {
      const text = raw.replace(/\s+/g, " ").trim();
      if (!text || text.length < 2 || text === lastText) return;
      lastText = text;
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = lang === "id" ? "id-ID" : "en-US";
      utter.rate = 1;
      window.speechSynthesis.speak(utter);
    };

    const getReadableText = (target: EventTarget | null): string => {
      if (!(target instanceof HTMLElement)) return "";
      const el = target.closest(
        "h1, h2, h3, h4, p, a, button, li, label, [role='button']"
      ) as HTMLElement | null;
      if (!el) return "";
      const aria = el.getAttribute("aria-label");
      const text = (el.innerText || aria || "").replace(/\s+/g, " ").trim();
      if (text.length > 400) {
        return text.slice(0, 400);
      }
      return text;
    };

    const onPointerOver = (e: PointerEvent) => {
      const text = getReadableText(e.target);
      if (!text || text === lastText) return;
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => speakText(text), 140);
    };

    const onFocusIn = (e: FocusEvent) => {
      const text = getReadableText(e.target);
      if (!text) return;
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => speakText(text), 100);
    };

    document.addEventListener("pointerover", onPointerOver, { passive: true });
    document.addEventListener("focusin", onFocusIn, { passive: true });

    return () => {
      if (timer) clearTimeout(timer);
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [voiceHelp, lang]);

  const toggleVoiceHelp = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    setVoiceHelp((prev) => {
      const next = !prev;
      if (next) {
        const intro =
          lang === "id"
            ? "Bantuan suara aktif. Arahkan kursor ke teks untuk mendengarkannya."
            : "Voice assistant enabled. Hover over any text to hear it.";
        const utter = new SpeechSynthesisUtterance(intro);
        utter.lang = lang === "id" ? "id-ID" : "en-US";
        window.speechSynthesis.speak(utter);
      }
      return next;
    });
  };

  const resetAll = () => {
    setFontScale("normal");
    setHighContrast(false);
    setReduceMotion(false);
    setHighlightLinks(false);
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setVoiceHelp(false);
  };

  const labels =
    lang === "id"
      ? {
          title: "Aksesibilitas & Audio",
          openBtn: "Buka pengaturan aksesibilitas & audio",
          closeBtn: "Tutup panel aksesibilitas",
          music: "Musik Latar",
          on: "Aktif",
          off: "Mati",
          prevTrack: "Acak lagu sebelumnya",
          nextTrack: "Acak lagu berikutnya",
          selectTrack: "Pilih lagu",
          seek: "Durasi lagu",
          volume: "Volume",
          font: "Ukuran Font",
          normal: "Normal",
          large: "Besar",
          xlarge: "Ekstra",
          contrast: "Kontras Tinggi",
          voice: "Bantuan Suara",
          voiceHint: "Bacakan ringkasan",
          motion: "Kurangi Gerakan",
          links: "Sorot Tautan",
          reset: "Reset Aksesibilitas",
        }
      : {
          title: "Accessibility & Audio",
          openBtn: "Open accessibility & audio settings",
          closeBtn: "Close accessibility panel",
          music: "Background Music",
          on: "On",
          off: "Off",
          prevTrack: "Shuffle previous",
          nextTrack: "Shuffle next",
          selectTrack: "Select track",
          seek: "Track progress",
          volume: "Volume",
          font: "Font Size",
          normal: "Normal",
          large: "Large",
          xlarge: "Extra",
          contrast: "High Contrast",
          voice: "Voice Assistant",
          voiceHint: "Read page summary",
          motion: "Reduce Motion",
          links: "Highlight Links",
          reset: "Reset Accessibility",
        };

  return (
    <>
      <audio
        ref={audioRef}
        preload="auto"
        onTimeUpdate={() => setCurrentTime(audioRef.current?.currentTime || 0)}
        onLoadedMetadata={() => setDuration(audioRef.current?.duration || 0)}
        onDurationChange={() => setDuration(audioRef.current?.duration || 0)}
        onEnded={playRandomNext}
      />

      <div className="fixed bottom-6 left-5 z-40 sm:bottom-8 sm:left-8">
        <AnimatePresence>
          {open && (
            <motion.div
              role="dialog"
              aria-label={labels.title}
              initial={{ opacity: 0, y: 14, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="mb-3 w-[min(320px,calc(100vw-2.5rem))] rounded-3xl border border-[#f0a0b5]/25 bg-[#1b0f14]/95 p-4 text-[#f6ecef] shadow-[0_24px_50px_-12px_rgba(0,0,0,0.85)] backdrop-blur-xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <Accessibility size={16} className="text-[#f0a0b5]" />
                  <h3 className="text-sm font-bold">{labels.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={labels.closeBtn}
                  className="rounded-full border border-white/10 p-1.5 text-[#b9a3aa] transition hover:bg-white/10 hover:text-white"
                >
                  <X size={14} />
                </button>
              </div>

              <div className="mt-3.5 space-y-3.5 text-xs">
                {/* Kontrol Musik & Volume */}
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 font-semibold text-[#f6ecef]">
                      {playing ? (
                        <Volume2 size={15} className="text-[#f0a0b5]" />
                      ) : (
                        <VolumeX size={15} className="text-[#b9a3aa]" />
                      )}
                      {labels.music}
                    </span>
                    <button
                      type="button"
                      onClick={toggleAudio}
                      className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                        playing
                          ? "bg-[#8c2347] text-white"
                          : "border border-white/15 bg-white/5 text-[#b9a3aa]"
                      }`}
                    >
                      {playing ? labels.on : labels.off}
                    </button>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/25 px-2.5 py-1.5">
                    <div className="flex min-w-0 flex-1 items-center gap-1.5">
                      <Music size={12} className="shrink-0 text-[#f0a0b5]" />
                      <select
                        value={trackIndex}
                        onChange={(e) => playTrackAt(Number(e.target.value))}
                        aria-label={labels.selectTrack}
                        className="w-full min-w-0 cursor-pointer truncate bg-transparent text-[11px] font-medium text-[#f6ecef] outline-none"
                      >
                        {TRACKS.map((track, idx) => (
                          <option
                            key={track.src}
                            value={idx}
                            className="bg-[#1b0f14] text-[#f6ecef]"
                          >
                            {track.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={playRandomNext}
                        aria-label={labels.prevTrack}
                        title={labels.prevTrack}
                        className="rounded-lg p-1 text-[#b9a3aa] transition hover:bg-white/10 hover:text-white"
                      >
                        <SkipBack size={13} />
                      </button>
                      <button
                        type="button"
                        onClick={playRandomNext}
                        aria-label={labels.nextTrack}
                        title={labels.nextTrack}
                        className="rounded-lg p-1 text-[#b9a3aa] transition hover:bg-white/10 hover:text-white"
                      >
                        <SkipForward size={13} />
                      </button>
                    </div>
                  </div>

                  {/* Bar durasi lagu */}
                  <div className="mt-2.5">
                    <input
                      type="range"
                      min={0}
                      max={duration || 100}
                      step={0.5}
                      value={duration ? Math.min(currentTime, duration) : 0}
                      disabled={!duration}
                      onChange={(e) => {
                        const next = Number(e.target.value);
                        setCurrentTime(next);
                        if (audioRef.current) audioRef.current.currentTime = next;
                      }}
                      aria-label={labels.seek}
                      className="h-1.5 w-full cursor-pointer accent-[#f0a0b5] disabled:cursor-default disabled:opacity-50"
                    />
                    <div className="mt-1 flex justify-between font-mono text-[10px] text-[#b9a3aa]">
                      <span>{formatTime(currentTime)}</span>
                      <span>{formatTime(duration)}</span>
                    </div>
                  </div>

                  <div className="mt-2 flex items-center gap-2.5">
                    <span className="text-[11px] text-[#b9a3aa]">{labels.volume}</span>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={Math.round(volume * 100)}
                      onChange={(e) => {
                        ensureAudioGraph();
                        const next = Number(e.target.value) / 100;
                        setVolume(next);
                        applyVolume(next);
                      }}
                      aria-label={labels.volume}
                      className="h-5 flex-1 cursor-pointer touch-none accent-[#f0a0b5]"
                    />
                    <span className="w-8 text-right font-mono text-[11px] text-[#f0a0b5]">
                      {Math.round(volume * 100)}%
                    </span>
                  </div>
                </div>

                {/* Ukuran Font */}
                <div>
                  <p className="mb-1.5 flex items-center gap-1.5 font-semibold text-[#d9c6cc]">
                    <Type size={14} className="text-[#f0a0b5]" /> {labels.font}
                  </p>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        ["normal", labels.normal],
                        ["large", labels.large],
                        ["xlarge", labels.xlarge],
                      ] as const
                    ).map(([key, text]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setFontScale(key)}
                        className={`rounded-xl border py-1.5 font-semibold transition ${
                          fontScale === key
                            ? "border-[#f0a0b5]/60 bg-[#8c2347]/60 text-white"
                            : "border-white/10 bg-white/5 text-[#b9a3aa] hover:text-white"
                        }`}
                      >
                        {text}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Toggle Fitur Aksesibilitas */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setHighContrast((v) => !v)}
                    aria-pressed={highContrast}
                    className={`flex items-center gap-2 rounded-xl border p-2.5 text-left font-medium transition ${
                      highContrast
                        ? "border-[#f0a0b5]/60 bg-[#8c2347]/55 text-white"
                        : "border-white/10 bg-white/5 text-[#d9c6cc] hover:border-white/20"
                    }`}
                  >
                    <Contrast size={14} className="shrink-0 text-[#f0a0b5]" />
                    <span className="leading-tight">{labels.contrast}</span>
                  </button>

                  <button
                    type="button"
                    onClick={toggleVoiceHelp}
                    aria-pressed={voiceHelp}
                    className={`flex items-center gap-2 rounded-xl border p-2.5 text-left font-medium transition ${
                      voiceHelp
                        ? "border-[#f0a0b5]/60 bg-[#8c2347]/55 text-white"
                        : "border-white/10 bg-white/5 text-[#d9c6cc] hover:border-white/20"
                    }`}
                  >
                    <AudioLines size={14} className="shrink-0 text-[#f0a0b5]" />
                    <span className="leading-tight">{labels.voice}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setReduceMotion((v) => !v)}
                    aria-pressed={reduceMotion}
                    className={`flex items-center gap-2 rounded-xl border p-2.5 text-left font-medium transition ${
                      reduceMotion
                        ? "border-[#f0a0b5]/60 bg-[#8c2347]/55 text-white"
                        : "border-white/10 bg-white/5 text-[#d9c6cc] hover:border-white/20"
                    }`}
                  >
                    <Sparkles size={14} className="shrink-0 text-[#f0a0b5]" />
                    <span className="leading-tight">{labels.motion}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setHighlightLinks((v) => !v)}
                    aria-pressed={highlightLinks}
                    className={`flex items-center gap-2 rounded-xl border p-2.5 text-left font-medium transition ${
                      highlightLinks
                        ? "border-[#f0a0b5]/60 bg-[#8c2347]/55 text-white"
                        : "border-white/10 bg-white/5 text-[#d9c6cc] hover:border-white/20"
                    }`}
                  >
                    <Link2 size={14} className="shrink-0 text-[#f0a0b5]" />
                    <span className="leading-tight">{labels.links}</span>
                  </button>
                </div>

                {/* Reset */}
                <button
                  type="button"
                  onClick={resetAll}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 py-2 font-semibold text-[#b9a3aa] transition hover:bg-white/10 hover:text-white"
                >
                  <RotateCcw size={13} /> {labels.reset}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tombol Mengambang Kiri Bawah */}
        <div className="relative inline-flex items-center justify-center">
          {!open && (
            <span
              aria-hidden
              className="pointer-events-none absolute -inset-1 animate-ping rounded-full border border-[#f0a0b5]/35 [animation-duration:3s]"
            />
          )}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={labels.openBtn}
            aria-expanded={open}
            title={labels.title}
            className="relative grid h-11 w-11 place-items-center rounded-full border border-[#f0a0b5]/35 bg-[#1b0f14]/90 text-[#f0a0b5] shadow-[0_10px_24px_-8px_rgba(140,35,71,0.55)] backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-[#f0a0b5] hover:bg-[#8c2347] hover:text-white"
          >
            <Accessibility size={19} />
            {playing && (
              <span
                aria-hidden
                className="absolute -right-0.5 -top-0.5 flex h-3 w-3"
              >
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#f0a0b5] opacity-75" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-[#f0a0b5]" />
              </span>
            )}
          </button>
        </div>
      </div>
    </>
  );
}
