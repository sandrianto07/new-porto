"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

function useIsMobile() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return mobile;
}

type ScrollLayerProps = {
  children: ReactNode;
  className?: string;
  /**
   * Pergeseran vertikal (px) sepanjang scroll.
   * Positif = terasa tertinggal (lag), negatif = bergerak lebih cepat.
   */
  speed?: number;
  /** Sudut miring 3D sumbu X (derajat) saat masuk/keluar viewport. */
  tilt?: number;
  /** Sudut miring 3D sumbu Y (derajat) saat masuk viewport. */
  tiltY?: number;
  /** Efek skala 3D (mendekat saat di tengah viewport). */
  pop?: boolean;
};

/**
 * Lapisan paralaks 3D berbasis scroll dengan pitch, yaw, dan depth scale.
 * Otomatis ringan di perangkat mobile agar scroll tetap 60fps.
 */
export function ScrollLayer({
  children,
  className = "",
  speed = 24,
  tilt = 5,
  tiltY = 0,
  pop = true,
}: ScrollLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const mobile = useIsMobile();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 22,
    mass: 0.3,
  });

  const y = useTransform(smooth, [0, 0.5, 1], [-speed, 0, speed]);
  const rotateX = useTransform(smooth, [0, 0.35, 0.65, 1], [tilt, 0, 0, -tilt * 0.7]);
  const rotateY = useTransform(smooth, [0, 0.38, 0.7, 1], [tiltY, 0, 0, -tiltY * 0.6]);
  const scale = useTransform(
    smooth,
    [0, 0.32, 0.68, 1],
    pop ? [0.95, 1, 1, 0.97] : [1, 1, 1, 1]
  );

  if (reduce || mobile) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className} style={{ perspective: 1100 }}>
      <motion.div
        style={{ y, rotateX, rotateY, scale, transformStyle: "preserve-3d" }}
        className="h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Efek mendarat 3D saat elemen mendekati bagian bawah viewport (cocok untuk Footer).
 */
export function ScrollLand3D({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const mobile = useIsMobile();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.35,
  });

  const y = useTransform(smooth, [0, 1], [48, 0]);
  const rotateX = useTransform(smooth, [0, 1], [12, 0]);
  const scale = useTransform(smooth, [0, 1], [0.96, 1]);
  const opacity = useTransform(smooth, [0, 0.3, 1], [0.3, 0.85, 1]);

  if (reduce || mobile) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className} style={{ perspective: 1100 }}>
      <motion.div
        style={{
          y,
          rotateX,
          scale,
          opacity,
          transformOrigin: "50% 100%",
          transformStyle: "preserve-3d",
        }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
