"use client";
import { useEffect } from "react";
import Lenis from "lenis";

// Smooth (eased) wheel scrolling, same as the resume site. Native scrolling is kept for reduced motion.
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, autoRaf: true });
    return () => lenis.destroy();
  }, []);
  return null;
}
