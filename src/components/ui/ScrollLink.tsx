"use client";

import Link from "next/link";
import type { ReactNode } from "react";

/** Gulir halus ke section tanpa menambah #id di URL. */
export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

export default function ScrollLink({
  id,
  className,
  children,
  onClick,
}: {
  id: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <Link
      href={id === "home" ? "/" : `/#${id}`}
      onClick={(e) => {
        if (document.getElementById(id)) {
          e.preventDefault();
          scrollToSection(id);
        }
        onClick?.();
      }}
      className={className}
    >
      {children}
    </Link>
  );
}
