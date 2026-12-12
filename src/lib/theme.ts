"use client";
// Light / dark theme, same as Backfolio. The choice is saved in localStorage ("numerate-theme");
// with no saved choice it follows the device setting.
import { useSyncExternalStore } from "react";
import { THEME_KEY, THEME_COLORS } from "./theme-script";

export type Theme = "light" | "dark";

const current = (): Theme => (document.documentElement.classList.contains("dark") ? "dark" : "light");

function subscribe(cb: () => void) {
  const obs = new MutationObserver(cb);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => obs.disconnect();
}

/** "light" | "dark", re-renders when the theme changes. */
export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, current, () => "light");
}

/** Colour of the browser / installed-app status bar for this theme. */
export function syncThemeMeta(t: Theme) {
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => { m.content = THEME_COLORS[t]; });
}

export function setTheme(t: Theme) {
  document.documentElement.classList.toggle("dark", t === "dark");
  localStorage.setItem(THEME_KEY, t);
  syncThemeMeta(t);
}
