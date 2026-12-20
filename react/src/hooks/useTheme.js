import { useLayoutEffect, useRef } from "react";

const storageKey = "manny-theme";

export function useTheme() {
  const timeout = useRef(null);
  useLayoutEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved === "light" || saved === "dark")
        document.documentElement.dataset.theme = saved;
    } catch {
      /* Site also works when local storage is blocked. */
    }
    return () => clearTimeout(timeout.current);
  }, []);

  function toggleTheme() {
    const root = document.documentElement;
    const dark =
      root.dataset.theme === "dark" ||
      (!root.dataset.theme &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.add("theme-changing");
      clearTimeout(timeout.current);
      timeout.current = setTimeout(
        () => root.classList.remove("theme-changing"),
        300,
      );
    }
    root.dataset.theme = dark ? "light" : "dark";
    try {
      localStorage.setItem(storageKey, root.dataset.theme);
    } catch {
      /* Optional persistence. */
    }
  }

  return toggleTheme;
}
