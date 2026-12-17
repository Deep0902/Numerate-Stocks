"use client";
import { useEffect } from "react";
import { setTheme, syncThemeMeta, useTheme, type Theme } from "@/lib/theme";

// Circular reveal of the new theme, growing out of the toggle button (View Transitions API).
function switchTheme(next: Theme, e: React.MouseEvent<HTMLButtonElement>) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduce) return setTheme(next);
  const r = e.currentTarget.getBoundingClientRect();
  const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  const radius = Math.hypot(Math.max(cx, innerWidth - cx), Math.max(cy, innerHeight - cy));
  const root = document.documentElement;
  root.style.setProperty("--theme-cx", `${cx}px`);
  root.style.setProperty("--theme-cy", `${cy}px`);
  root.style.setProperty("--theme-r", `${radius}px`);
  root.dataset.themeAnim = "1";
  document.startViewTransition(() => setTheme(next)).finished.finally(() => delete root.dataset.themeAnim);
}

export default function ThemeToggle() {
  const theme = useTheme();
  const next = theme === "dark" ? "light" : "dark";
  useEffect(() => syncThemeMeta(theme), [theme]); // status bar colour matches the theme
  return (
    <button type="button" onClick={(e) => switchTheme(next, e)} aria-label={`Switch to ${next} mode`} title={`Switch to ${next} mode`}
      className="flex h-8 w-8 items-center justify-center rounded-md border border-gray-300 text-base hover:bg-gray-100">
      <span aria-hidden>{theme === "dark" ? "☀️" : "🌙"}</span>
    </button>
  );
}
