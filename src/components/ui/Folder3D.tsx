"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Folder } from "lucide-react";
import CertificateThumb from "@/components/certificates/CertificateThumb";

export type FolderPaper = {
  id: string | number;
  title: string;
  subtitle?: string;
  image?: string;
  pdfUrl?: string;
};

type Props = {
  title: string;
  description: string;
  badge: string;
  back: string;
  front: string;
  papers: FolderPaper[];
  selected: boolean;
  onToggle: () => void;
  ariaLabel: string;
  hint: string;
  controls: string;
};

/**
 * Folder 3D lurus & ringkas.
 * Hover = sampul terbuka sedikit & isi pratinjau menyebar kiri-tengah-kanan.
 * Klik = terbuka penuh / tutup.
 */
export default function Folder3D({
  title,
  description,
  badge,
  back,
  front,
  papers,
  selected,
  onToggle,
  ariaLabel,
  hint,
  controls,
}: Props) {
  const reduce = useReducedMotion();
  const [hover, setHover] = useState(false);

  const peek = hover && !selected;
  const list = papers.slice(0, 3);
  const n = list.length;
  const mid = (n - 1) / 2;
  const transition = reduce
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 140, damping: 17 };

  return (
    <div className="mx-auto w-full max-w-[275px]">
      <div
        role="button"
        tabIndex={0}
        aria-expanded={selected}
        aria-controls={controls}
        aria-label={ariaLabel}
        onClick={onToggle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onToggle();
          }
        }}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
        onPointerLeave={() => setHover(false)}
        className="cursor-pointer rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-[#f0a0b5]"
      >
        <div className="h-[256px]" style={{ perspective: 1000 }}>
          {/* pose lurus (tidak miring) */}
          <div className="relative h-full" style={{ transformStyle: "preserve-3d" }}>
            <div
              aria-hidden
              className="absolute inset-x-5 bottom-0 h-6 rounded-[50%] bg-black/65 blur-lg"
              style={{ transform: "translateZ(-16px)" }}
            />

            {/* punggung + tab kiri menyatu rapi */}
            <div
              className="absolute inset-x-0 bottom-3 h-[182px] rounded-2xl rounded-tl-none border border-white/10"
              style={{ background: back }}
            >
              <div
                className="absolute -top-[18px] -left-px h-[19px] w-[40%] rounded-t-xl border-x border-t border-white/10"
                style={{ background: back }}
              />
            </div>

            {/* kertas pratinjau kipas kiri-tengah-kanan */}
            {list.map((p, i) => {
              const offset = i - mid;
              const arch = Math.max(0, mid - Math.abs(offset));
              const y = selected ? -(54 + arch * 10) : peek ? -(42 + arch * 9) : 0;
              const x = selected ? offset * 20 : peek ? offset * 17 : 0;
              const rotateZ = selected ? offset * 5.5 : peek ? offset * 4.5 : 0;

              return (
                <motion.div
                  key={p.id}
                  aria-hidden
                  animate={{ x, y, rotateZ }}
                  transition={transition}
                  style={{ z: 6 + i * 5, transformOrigin: "50% 90%" }}
                  className="absolute inset-x-6 bottom-[24px] h-[142px] overflow-hidden rounded-xl border border-black/15 bg-[#f6ecef] p-1.5 text-[#2a0d16] shadow-lg"
                >
                  {p.image ? (
                    <div className="relative h-[96px] w-full overflow-hidden rounded-lg bg-[#12090c]">
                      <Image
                        src={p.image}
                        alt={p.title}
                        fill
                        sizes="220px"
                        className="select-none object-cover object-top"
                        draggable={false}
                      />
                    </div>
                  ) : p.pdfUrl && (hover || selected) ? (
                    <div className="overflow-hidden rounded-lg">
                      <CertificateThumb url={p.pdfUrl} title={p.title} variant="paper" />
                    </div>
                  ) : p.pdfUrl ? (
                    <div className="flex h-[96px] flex-col justify-between rounded-lg border border-black/10 bg-white/80 p-2">
                      <span className="h-1.5 w-10 rounded bg-[#8c2347]/40" />
                      <div className="space-y-1.5">
                        <div className="h-1.5 w-4/5 rounded bg-[#2a0d16]/15" />
                        <div className="h-1.5 w-3/5 rounded bg-[#2a0d16]/15" />
                      </div>
                    </div>
                  ) : (
                    <div className="mt-2 space-y-1.5 px-1.5">
                      <div className="h-1.5 w-3/4 rounded bg-[#2a0d16]/15" />
                      <div className="h-1.5 w-1/2 rounded bg-[#2a0d16]/15" />
                    </div>
                  )}

                  <div className="mt-1.5 px-1">
                    <p className="truncate text-[10px] font-bold leading-tight">{p.title}</p>
                    {p.subtitle && (
                      <p className="truncate text-[9px] text-[#6b4a55]">{p.subtitle}</p>
                    )}
                  </div>
                </motion.div>
              );
            })}

            {/* sampul depan, berengsel di bawah */}
            <motion.div
              animate={{ rotateX: selected ? -24 : hover ? -14 : 0 }}
              transition={transition}
              className={`absolute inset-x-0 bottom-3 flex h-[156px] flex-col justify-between rounded-2xl p-4 text-white ${
                selected ? "ring-2 ring-[#f0a0b5]/70" : ""
              }`}
              style={{
                z: 36,
                transformOrigin: "50% 100%",
                transformStyle: "preserve-3d",
                background: `linear-gradient(165deg, ${front}, ${back})`,
                boxShadow: "inset 0 1px 0 rgba(255,255,255,.28), 0 -8px 24px rgba(0,0,0,.28)",
              }}
            >
              <div>
                <div aria-hidden className="mx-auto mb-2.5 h-1 w-9 rounded-full bg-white/25" />
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-black/25 px-2.5 py-0.5 text-[11px] font-semibold">
                    {badge}
                  </span>
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-white/15">
                    <Folder size={14} />
                  </span>
                </div>
              </div>

              <div>
                <h3 className="line-clamp-1 text-base font-bold leading-snug">{title}</h3>
                <p className="mt-0.5 line-clamp-2 text-[11px] leading-4 text-white/75">
                  {description}
                </p>
                <p className="mt-2 text-[11px] font-semibold text-white/90">{hint} →</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
