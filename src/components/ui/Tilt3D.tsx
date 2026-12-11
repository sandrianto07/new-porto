"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

type TiltProps = {
  children: ReactNode;
  /** class untuk kartu yang miring (background, border, radius, padding) */
  className?: string;
  /** class untuk pembungkus perspective (misal "h-full") */
  wrapperClassName?: string;
  /** sudut miring maksimum (derajat) */
  max?: number;
  scale?: number;
  glare?: boolean;
};

/**
 * Kartu 3D yang menghadap ke arah kursor.
 * Anak elemen bisa diberi kedalaman dengan <Depth z={40}> sehingga
 * terlihat berlapis (parallax nyata) saat kartu miring.
 */
export default function Tilt3D({
  children,
  className = "",
  wrapperClassName = "",
  max = 5,
  scale = 1.01,
  glare = true,
}: TiltProps) {
  const reduce = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const tiltMax = Math.min(max * 0.4, 6);
  const hoverScale = Math.min(scale, 1.012);

  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const active = useMotionValue(0);

  const sx = useSpring(x, { stiffness: 170, damping: 18, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 170, damping: 18, mass: 0.5 });
  const sa = useSpring(active, { stiffness: 200, damping: 24 });

  const rotateY = useTransform(sx, [0, 1], [-tiltMax, tiltMax]);
  const rotateX = useTransform(sy, [0, 1], [tiltMax, -tiltMax]);
  const s = useTransform(sa, [0, 1], [1, hoverScale]);

  const gx = useTransform(sx, (v) => `${v * 100}%`);
  const gy = useTransform(sy, (v) => `${v * 100}%`);
  const glareBg = useMotionTemplate`radial-gradient(360px circle at ${gx} ${gy}, rgba(255,255,255,0.07), transparent 60%)`;

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType === "touch" || !wrapRef.current) return;
    // ukur dari pembungkus (tidak ikut berputar) agar tidak jitter
    const r = wrapRef.current.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width);
    y.set((e.clientY - r.top) / r.height);
    active.set(1);
  }

  function onLeave() {
    x.set(0.5);
    y.set(0.5);
    active.set(0);
  }

  return (
    <div
      ref={wrapRef}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={wrapperClassName}
      style={{ perspective: 1100 }}
    >
      <motion.div
        style={{ rotateX, rotateY, scale: s, transformStyle: "preserve-3d" }}
        className={`relative will-change-transform ${className}`}
      >
        {children}
        {glare && !reduce && (
          <motion.div
            aria-hidden
            style={{ background: glareBg, opacity: sa, z: 2 }}
            className="pointer-events-none absolute inset-0 rounded-[inherit]"
          />
        )}
      </motion.div>
    </div>
  );
}

/** Dorong elemen keluar dari kartu pada sumbu Z (px). */
export function Depth({
  z = 24,
  className = "",
  children,
}: {
  z?: number;
  className?: string;
  children: ReactNode;
}) {
  const depthZ = Math.round(z * 0.35);
  return (
    <div
      className={className}
      style={{ transform: `translateZ(${depthZ}px)`, transformStyle: "preserve-3d" }}
    >
      {children}
    </div>
  );
}
