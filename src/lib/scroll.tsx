"use client";

import Lenis from "lenis";
import { useEffect, type ReactNode } from "react";
import { prefersReducedMotion } from "./hooks";

let lenis: Lenis | null = null;

/** Smooth-scroll to a section id ("top" for the very top), an element or a pixel offset. */
export function scrollToTarget(target: string | HTMLElement | number, offset = 0) {
  let el: HTMLElement | null = null;
  let y: number | null = null;
  if (typeof target === "number") y = target;
  else if (typeof target === "string") {
    if (target === "top") y = 0;
    else el = document.getElementById(target.replace(/^#/, ""));
  } else el = target;
  if (y === null && !el) return;

  if (lenis) {
    if (el) lenis.scrollTo(el, { offset, duration: 1.3, easing: (t) => 1 - Math.pow(1 - t, 4) });
    else lenis.scrollTo(y as number, { duration: 1.3, easing: (t) => 1 - Math.pow(1 - t, 4) });
    return;
  }
  const top = el ? el.getBoundingClientRect().top + window.scrollY + offset : (y as number);
  window.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

/** Freeze / release page scroll (used by the mobile menu). */
export function lockScroll(lock: boolean) {
  const root = document.documentElement;
  if (lock) {
    lenis?.stop();
    root.style.overflow = "hidden";
  } else {
    lenis?.start();
    root.style.overflow = "";
  }
}

/** Mounts Lenis (skipped entirely when the visitor prefers reduced motion). */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const instance = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis = instance;
    let raf = 0;
    const loop = (t: number) => {
      instance.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      instance.destroy();
      lenis = null;
    };
  }, []);
  return <>{children}</>;
}
