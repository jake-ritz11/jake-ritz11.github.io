"use client";

import { flushSync } from "react-dom";
import { useEffect, useState } from "react";

export type Theme = "system" | "light" | "dark";

/** Applies a change in one cross-fade where the browser can, and never with reduced motion. */
function transition(change: () => void): void {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (document.startViewTransition && !reduce) document.startViewTransition(() => flushSync(change));
  else change();
}

function save(key: string, value: string | null): void {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    // Storage can be blocked; the choice still holds for this visit.
  }
}

/** The theme and contrast settings, kept on <html> where the token stylesheet reads them. */
export function useAppearance() {
  const [theme, setThemeState] = useState<Theme>("system");
  const [contrast, setContrastState] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const t = root.getAttribute("data-theme");
    if (t === "light" || t === "dark") setThemeState(t);
    setContrastState(root.getAttribute("data-contrast") === "more");
  }, []);

  const setTheme = (value: Theme) =>
    transition(() => {
      setThemeState(value);
      const root = document.documentElement;
      if (value === "system") root.removeAttribute("data-theme");
      else root.setAttribute("data-theme", value);
      save("theme", value === "system" ? null : value);
    });

  const setContrast = (more: boolean) =>
    transition(() => {
      setContrastState(more);
      const root = document.documentElement;
      if (more) root.setAttribute("data-contrast", "more");
      else root.removeAttribute("data-contrast");
      save("contrast", more ? "more" : null);
    });

  return { theme, setTheme, contrast, setContrast };
}
