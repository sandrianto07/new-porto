"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { GripHorizontal } from "lucide-react";

type Props = {
  photoSrc: string;
  photoAlt: string;
  name: string;
  role: string;
  location: string;
  dragHint: string;
};

/**
 * ID Card 3D dengan tali lanyard V-neck bermotif dinamis (ikut meregang saat ditarik),
 * fisika bandul natural saat dilepaskan, serta efek hover 3D tilt & kilau seperti Tilt3D.
 */
export default function LanyardIdCard({
  photoSrc,
  photoAlt,
  name,
  role,
  location,
  dragHint,
}: Props) {
  const reduce = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const [photoOk, setPhotoOk] = useState(true);
  const [dragging, setDragging] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Posisi langsung (x, y) untuk tali & pengait agar 0ms tertinggal
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Pegas bandul yang lebih organik untuk kemiringan 3D saat ditarik
  const sx = useSpring(x, { stiffness: 180, damping: 14, mass: 0.85 });
  const sy = useSpring(y, { stiffness: 180, damping: 14, mass: 0.85 });

  // Efek hover 3D tilt & glare mengikuti kursor (seperti Tilt3D pada card lain)
  const hx = useMotionValue(0.5);
  const hy = useMotionValue(0.5);
  const hActive = useMotionValue(0);
  const shx = useSpring(hx, { stiffness: 450, damping: 32, mass: 0.2 });
  const shy = useSpring(hy, { stiffness: 450, damping: 32, mass: 0.2 });
  const sha = useSpring(hActive, { stiffness: 420, damping: 28, mass: 0.2 });

  const hoverRotateY = useTransform(shx, [0, 1], [-6, 6]);
  const hoverRotateX = useTransform(shy, [0, 1], [6, -6]);
  const hoverScale = useTransform(sha, [0, 1], [1, 1.012]);

  const dragRotateZ = useTransform(sx, [-160, 160], [18, -18]);
  const dragRotateY = useTransform(sx, [-160, 160], [-24, 24]);
  const dragRotateX = useTransform(sy, [-120, 160], [16, -18]);

  const totalRotateX = useTransform(
    [dragRotateX, hoverRotateX],
    ([dx, hxVal]: number[]) => dx + hxVal
  );
  const totalRotateY = useTransform(
    [dragRotateY, hoverRotateY],
    ([dy, hyVal]: number[]) => dy + hyVal
  );

  // Kilau holografik dinamis mengikuti kursor (hover) & posisi tarik
  const glareX = useTransform([shx, sx], ([hxVal, dx]: number[]) =>
    Math.min(95, Math.max(5, hxVal * 100 + dx * 0.2))
  );
  const glareY = useTransform([shy, sy], ([hyVal, dy]: number[]) =>
    Math.min(95, Math.max(5, hyVal * 100 + dy * 0.2))
  );
  const glareOpacity = useTransform(sha, [0, 1], [0.25, 1]);
  const holoSheen = useMotionTemplate`radial-gradient(280px circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.12), rgba(240,160,181,0.1) 35%, transparent 65%)`;

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduce || dragging || e.pointerType === "touch" || !cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    hx.set((e.clientX - r.left) / r.width);
    hy.set((e.clientY - r.top) / r.height);
    hActive.set(1);
  }

  function onPointerLeave() {
    hx.set(0.5);
    hy.set(0.5);
    hActive.set(0);
  }

  // Tali kiri & kanan memakai x/y langsung agar 100% menempel di pengait
  const leftStrapPath = useTransform([x, y], ([dx, dy]: number[]) => {
    const endX = 180 + dx;
    const endY = Math.max(85, 292 + dy);
    const ctrlX = 112 + dx * 0.45;
    const ctrlY = endY * 0.56;
    return `M 86 -40 Q ${ctrlX - 11} ${ctrlY} ${endX - 10} ${endY} L ${endX + 9} ${endY} Q ${ctrlX + 8} ${ctrlY} 110 -40 Z`;
  });

  const rightStrapPath = useTransform([x, y], ([dx, dy]: number[]) => {
    const endX = 180 + dx;
    const endY = Math.max(85, 292 + dy);
    const ctrlX = 248 + dx * 0.45;
    const ctrlY = endY * 0.56;
    return `M 250 -40 Q ${ctrlX - 8} ${ctrlY} ${endX - 9} ${endY} L ${endX + 11} ${endY} Q ${ctrlX + 11} ${ctrlY} 274 -40 Z`;
  });

  // Garis tengah & tepi aksen untuk sablon yang ikut melengkung
  const leftCenterLine = useTransform([x, y], ([dx, dy]: number[]) => {
    const endX = 180 + dx;
    const endY = Math.max(85, 292 + dy);
    const ctrlX = 112 + dx * 0.45;
    const ctrlY = endY * 0.56;
    return `M 98 -40 Q ${ctrlX - 1} ${ctrlY} ${endX - 1} ${endY}`;
  });

  const rightCenterLine = useTransform([x, y], ([dx, dy]: number[]) => {
    const endX = 180 + dx;
    const endY = Math.max(85, 292 + dy);
    const ctrlX = 248 + dx * 0.45;
    const ctrlY = endY * 0.56;
    return `M 262 -40 Q ${ctrlX + 1} ${ctrlY} ${endX + 1} ${endY}`;
  });

  // Desain sablon ikut meregang & bergeser saat tali ditarik
  const strapTextOffset = useTransform(y, [-100, 180], ["4%", "18%"]);
  const strapLetterSpacing = useTransform(y, [-100, 180], [1.6, 3.6]);

  // Gesper pengatur di pita kiri ikut bergerak proporsional
  const buckleX = useTransform(x, (dx) => 126 + dx * 0.34);
  const buckleY = useTransform(y, (dy) => 128 + dy * 0.38);

  return (
    <div className="relative mx-auto flex w-full max-w-[360px] flex-col items-center select-none">
      {/* Tali Lanyard Kain V-Neck Bermotif — khusus desktop (md+) */}
      <svg
        aria-hidden
        viewBox="0 0 360 320"
        className="pointer-events-none relative z-10 hidden overflow-visible md:block md:-mt-[245px] md:h-[320px] md:w-[360px]"
      >
        <defs>
          <linearGradient id="lanyardLeft" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4c1022" />
            <stop offset="50%" stopColor="#9e2a52" />
            <stop offset="100%" stopColor="#6a1730" />
          </linearGradient>
          <linearGradient id="lanyardRight" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3d0c1b" />
            <stop offset="50%" stopColor="#8c2347" />
            <stop offset="100%" stopColor="#581327" />
          </linearGradient>
          <pattern
            id="lanyardWeave"
            width="6"
            height="6"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <line x1="0" y1="0" x2="0" y2="6" stroke="rgba(255,255,255,0.09)" strokeWidth="2" />
            <line x1="3" y1="0" x2="3" y2="6" stroke="rgba(0,0,0,0.2)" strokeWidth="1.5" />
          </pattern>
          <motion.path id="lanyardLeftTrack" d={leftCenterLine} />
          <motion.path id="lanyardRightTrack" d={rightCenterLine} />
        </defs>

        {/* Pita belakang (kanan) */}
        <motion.path d={rightStrapPath} fill="url(#lanyardRight)" />
        <motion.path d={rightStrapPath} fill="url(#lanyardWeave)" />
        <motion.path
          d={rightStrapPath}
          fill="none"
          stroke="rgba(240,160,181,0.45)"
          strokeWidth="1"
        />
        <motion.path
          d={rightCenterLine}
          fill="none"
          stroke="rgba(240,160,181,0.22)"
          strokeWidth="1.2"
          strokeDasharray="3 5"
        />
        <motion.text
          fill="rgba(246,236,239,0.78)"
          fontSize="8.2"
          fontWeight="800"
          dominantBaseline="central"
          style={{ letterSpacing: strapLetterSpacing }}
        >
          <motion.textPath href="#lanyardRightTrack" startOffset={strapTextOffset}>
            ✦ SANDRONNN ◈ VIBE CODER ◈ CREATOR ✦
          </motion.textPath>
        </motion.text>

        {/* Pita depan (kiri) */}
        <motion.path d={leftStrapPath} fill="url(#lanyardLeft)" />
        <motion.path d={leftStrapPath} fill="url(#lanyardWeave)" />
        <motion.path
          d={leftStrapPath}
          fill="none"
          stroke="rgba(240,160,181,0.55)"
          strokeWidth="1.15"
        />
        <motion.path
          d={leftCenterLine}
          fill="none"
          stroke="rgba(240,160,181,0.24)"
          strokeWidth="1.2"
          strokeDasharray="3 5"
        />
        <motion.text
          fill="rgba(246,236,239,0.9)"
          fontSize="8.2"
          fontWeight="800"
          dominantBaseline="central"
          style={{ letterSpacing: strapLetterSpacing }}
        >
          <motion.textPath href="#lanyardLeftTrack" startOffset={strapTextOffset}>
            ✦ SANDRONNN. ◈ 2026 PASS ◈ VIBE CODER ✦
          </motion.textPath>
        </motion.text>

        {/* Gesper pengatur pada pita kiri yang ikut bergeser saat ditarik */}
        <motion.g style={{ x: buckleX, y: buckleY }}>
          <rect
            x="-12"
            y="-5"
            width="24"
            height="10"
            rx="3"
            fill="#1b0f14"
            stroke="rgba(240,160,181,0.55)"
            strokeWidth="1.2"
          />
          <line x1="-6" y1="0" x2="6" y2="0" stroke="rgba(240,160,181,0.4)" strokeWidth="1" />
        </motion.g>
      </svg>

      {/* Pengait logam sinkron (khusus desktop) + Kartu ID 3D */}
      <div className="relative z-20 md:-mt-8" style={{ perspective: 1100 }}>
        <motion.div
          aria-hidden
          style={{ x, y }}
          className="pointer-events-none relative z-30 mx-auto hidden w-fit flex-col items-center md:flex"
        >
          <div className="h-3.5 w-8 rounded-sm border border-white/30 bg-gradient-to-r from-[#5c4c52] via-[#efe3e7] to-[#5c4c52] shadow-md" />
          <div className="-mt-0.5 h-3 w-4 rounded-b-full border-2 border-[#d4c2c8] bg-transparent shadow-sm" />
          <div className="-mt-1 h-4 w-2 rounded-full border border-white/35 bg-gradient-to-r from-[#6d5b62] via-[#f6ecef] to-[#6d5b62] shadow" />
        </motion.div>

        <motion.div
          ref={cardRef}
          drag={!reduce && !isMobile}
          dragConstraints={{ top: 0, bottom: 0, left: 0, right: 0 }}
          dragElastic={0.55}
          dragTransition={{ bounceStiffness: 210, bounceDamping: 11 }}
          onDragStart={() => {
            setDragging(true);
            hActive.set(0);
          }}
          onDragEnd={() => setDragging(false)}
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
          style={{
            x: isMobile ? 0 : x,
            y: isMobile ? 0 : y,
            scale: reduce ? 1 : hoverScale,
            rotateX: reduce ? 0 : totalRotateX,
            rotateY: reduce ? 0 : totalRotateY,
            rotateZ: reduce || isMobile ? 0 : dragRotateZ,
            transformStyle: "preserve-3d",
            transformOrigin: "50% 0%",
          }}
          className={`relative w-[264px] rounded-[1.75rem] border border-[#f0a0b5]/45 bg-gradient-to-br from-[#2d121d] via-[#1b0c12] to-[#11070a] p-3.5 shadow-[0_35px_75px_-20px_rgba(140,35,71,0.75),inset_0_1px_0_rgba(255,255,255,0.28)] overflow-hidden sm:w-[280px] md:-mt-2 md:touch-none ${
            isMobile ? "" : dragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          {/* Kilau holografik dinamis (hover + tarik) */}
          {!reduce && (
            <motion.div
              aria-hidden
              style={{ background: holoSheen, opacity: glareOpacity }}
              className="pointer-events-none absolute inset-0 z-20 rounded-[inherit]"
            />
          )}

          {/* Lubang gantungan ID Card (khusus desktop) */}
          <div
            aria-hidden
            className="mx-auto mb-3 hidden h-2.5 w-12 rounded-full border border-white/20 bg-[#12090c] shadow-inner md:block"
          />

          {/* Header ID Card */}
          <div className="mb-3 flex items-center justify-between px-1">
            <span className="text-xs font-black tracking-tight text-[#f6ecef]">
              Sandronnn<span className="text-[#f0a0b5]">.</span>
            </span>
            <span className="rounded-full border border-[#f0a0b5]/30 bg-[#8c2347]/45 px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-[#f0a0b5]">
              CREATOR ID
            </span>
          </div>

          {/* Foto Portrait */}
          <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#2a0d16]">
            {photoOk ? (
              <Image
                src={photoSrc}
                alt={photoAlt}
                fill
                priority
                sizes="(min-width: 640px) 260px, 240px"
                draggable={false}
                className="pointer-events-none origin-center -translate-y-8 scale-[1.28] select-none object-cover object-top"
                onError={() => setPhotoOk(false)}
              />
            ) : (
              <div className="grid h-full place-items-center px-4 text-center">
                <span className="text-3xl font-black tracking-tight text-white/90">
                  Sandronnn
                </span>
              </div>
            )}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#170c10] to-transparent"
            />
          </div>

          {/* Identitas Pemegang ID Card */}
          <div className="mt-3.5 px-1">
            <h3 className="truncate text-sm font-extrabold tracking-tight text-[#f6ecef] sm:text-base">
              {name}
            </h3>
            <div className="mt-1 flex items-center justify-between gap-2">
              <span className="rounded-md bg-[#8c2347]/55 px-2 py-0.5 text-[11px] font-bold text-[#f0a0b5]">
                {role}
              </span>
              <span className="truncate text-[10px] font-medium text-[#b9a3aa]">
                {location}
              </span>
            </div>
          </div>

          {/* Footer ID Card (strip kode + ikon pegangan) */}
          <div className="mt-3.5 flex items-center justify-between border-t border-white/10 px-1 pt-2.5 text-[#8f7a82]">
            <div aria-hidden className="flex items-center gap-0.5">
              {[3, 1, 2, 1, 3, 2, 1, 2, 1, 3, 1, 2].map((w, idx) => (
                <span
                  key={idx}
                  className="h-3 rounded-[1px] bg-[#f0a0b5]/35"
                  style={{ width: w * 1.5 }}
                />
              ))}
            </div>
            <span className="hidden items-center gap-1 text-[10px] font-medium text-[#b9a3aa] md:inline-flex">
              <GripHorizontal size={12} className="text-[#f0a0b5]" />
              {dragHint}
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
