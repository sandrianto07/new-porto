"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

type Shape = {
  kind: "cube" | "ring" | "slab";
  left: string;
  top: string;
  size: number;
  z: number;
  travel: number; // total gerak vertikal (px) sepanjang scroll
  spin: number; // total putaran (derajat) sepanjang scroll & loop
  rx: number;
  ry: number;
  float: number;
};

const SHAPES: Shape[] = [
  { kind: "cube", left: "7%", top: "16%", size: 90, z: -200, travel: -420, spin: 300, rx: 20, ry: 30, float: 7 },
  { kind: "ring", left: "80%", top: "20%", size: 230, z: -350, travel: 700, spin: 200, rx: 60, ry: 0, float: 9 },
  { kind: "cube", left: "82%", top: "62%", size: 130, z: -120, travel: -800, spin: 420, rx: 35, ry: 15, float: 8 },
  { kind: "slab", left: "12%", top: "66%", size: 180, z: -260, travel: 560, spin: 160, rx: 65, ry: 20, float: 10 },
  { kind: "ring", left: "44%", top: "78%", size: 300, z: -520, travel: -640, spin: 240, rx: 70, ry: 10, float: 12 },
  { kind: "cube", left: "50%", top: "10%", size: 56, z: 80, travel: -900, spin: 520, rx: 10, ry: 40, float: 6 },
];

const CUBE_FACES = [
  "rotateY(0deg)",
  "rotateY(90deg)",
  "rotateY(180deg)",
  "rotateY(270deg)",
  "rotateX(90deg)",
  "rotateX(-90deg)",
];

function ShapeItem({
  s,
  index,
  p,
  loop,
  still,
}: {
  s: Shape;
  index: number;
  p: MotionValue<number>;
  loop: MotionValue<number>;
  still: boolean;
}) {
  const phase = index * 1.15;
  const x = useTransform(loop, (loopVal) =>
    still ? 0 : Math.sin(loopVal * 1.4 + phase) * 38
  );
  const y = useTransform(
    [p, loop],
    ([scrollVal, loopVal]: number[]) =>
      -s.travel / 2 +
      scrollVal * s.travel +
      (still ? 0 : Math.cos(loopVal * 1.1 + phase) * 32)
  );
  const rotateX = useTransform(
    [p, loop],
    ([scrollVal, loopVal]: number[]) => s.rx + scrollVal * s.spin + loopVal * (s.spin * 0.45)
  );
  const rotateY = useTransform(
    [p, loop],
    ([scrollVal, loopVal]: number[]) => s.ry - scrollVal * s.spin * 1.2 - loopVal * (s.spin * 0.55)
  );

  return (
    <motion.div
      className={`absolute ${index >= 3 ? "hidden md:block" : ""}`}
      style={{
        left: s.left,
        top: s.top,
        width: s.size,
        height: s.size,
        x,
        y,
        z: s.z,
        transformStyle: "preserve-3d",
      }}
    >
      <motion.div
        className="relative h-full w-full"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        <motion.div
          className="absolute inset-0"
          style={{ transformStyle: "preserve-3d" }}
          animate={still ? undefined : { y: [0, -18, 0] }}
          transition={{ duration: s.float, repeat: Infinity, ease: "easeInOut" }}
        >
          {s.kind === "cube" &&
            CUBE_FACES.map((f) => (
              <div
                key={f}
                className="absolute inset-0 border border-[#f0a0b5]/25 bg-[#8c2347]/[0.06]"
                style={{ transform: `${f} translateZ(${s.size / 2}px)` }}
              />
            ))}
          {s.kind === "ring" &&
            [0, 60, 120].map((deg) => (
              <div
                key={deg}
                className="absolute inset-0 rounded-full border border-[#f0a0b5]/20"
                style={{ transform: `rotateY(${deg}deg)` }}
              />
            ))}
          {s.kind === "slab" && (
            <div
              className="absolute inset-0 rounded-3xl border border-white/10"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(240,160,181,.25) 1px, transparent 1px)",
                backgroundSize: "16px 16px",
              }}
            />
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

const ORBS = [
  { left: "-12%", top: "4%", size: 720, color: "rgba(140,35,71,.32)", travel: -520 },
  { left: "66%", top: "38%", size: 640, color: "rgba(102,74,128,.24)", travel: -720 },
  { left: "14%", top: "82%", size: 660, color: "rgba(184,96,47,.15)", travel: -320 },
];

function Orb({ o, p, still }: { o: (typeof ORBS)[number]; p: MotionValue<number>; still: boolean }) {
  const y = useTransform(p, [0, 1], [-o.travel / 2, o.travel / 2]);
  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        left: o.left,
        top: o.top,
        width: o.size,
        height: o.size,
        y,
        background: `radial-gradient(circle, ${o.color}, transparent 65%)`,
      }}
      animate={still ? undefined : { x: [0, 60, 0] }}
      transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

/**
 * Latar tetap (fixed): orb, grid titik, dan bentuk 3D yang selalu berputar looping
 * serta dipercepat saat kursor digerakkan.
 */
export default function SceneBackground() {
  const reduce = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const still = Boolean(reduce);
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 60, damping: 20, mass: 0.5 });
  const zero = useMotionValue(0.5);
  const p = still || isMobile ? zero : smooth;

  const loop = useMotionValue(0);
  const boostRef = useRef(0);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (still || isMobile) return;
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const prev = lastPosRef.current;
      lastPosRef.current = { x: e.clientX, y: e.clientY };
      if (!prev) return;
      const dist = Math.hypot(e.clientX - prev.x, e.clientY - prev.y);
      boostRef.current = Math.min(0.22, boostRef.current + dist * 0.0018);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [still, isMobile]);

  useAnimationFrame((_time, delta) => {
    if (still) return;
    const dt = Math.min(delta, 50) / 1000;
    const baseSpeed = isMobile ? 0.025 : 0.035;
    loop.set(loop.get() + dt * (baseSpeed + boostRef.current));
    boostRef.current *= Math.pow(0.92, delta / 16);
  });

  const dotX = useTransform(loop, (loopVal) =>
    still || isMobile ? "0px" : `${(loopVal * 42) % 34}px`
  );
  const dotY = useTransform(
    [p, loop],
    ([scrollVal, loopVal]: number[]) =>
      still || isMobile ? "0px" : `${-scrollVal * 700 - ((loopVal * 28) % 34)}px`
  );

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {ORBS.map((o, i) => (
        <Orb key={i} o={o} p={p} still={still} />
      ))}

      <motion.div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: "radial-gradient(rgba(240,160,181,.2) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
          backgroundPositionX: dotX,
          backgroundPositionY: dotY,
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
        }}
      />

      <div className="absolute inset-0" style={{ perspective: 1200 }}>
        <div className="absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
          {SHAPES.map((s, i) => (
            <ShapeItem key={i} s={s} index={i} p={p} loop={loop} still={still} />
          ))}
        </div>
      </div>
    </div>
  );
}
