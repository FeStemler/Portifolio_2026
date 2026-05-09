import { useEffect, useState, useCallback } from "react";

const STORAGE_KEY = "fs_theme";
export const THEMES = ["warm", "cool", "light"];

export function useTheme() {
  const [theme, setThemeState] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (THEMES.includes(stored)) return stored;
    } catch (_) {}
    return "warm";
  });

  const setTheme = useCallback((next) => {
    if (!THEMES.includes(next)) return;
    setThemeState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (_) {}
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme === "warm" ? "" : theme;
  }, [theme]);

  return [theme, setTheme];
}
