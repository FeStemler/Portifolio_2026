import { useEffect, useState, useCallback } from "react";
import { detectInitialLang } from "../i18n/index.js";

const STORAGE_KEY = "fs_lang";

export function useLang() {
  const [lang, setLangState] = useState(() => detectInitialLang());

  const setLang = useCallback((next) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (_) {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  }, [lang]);

  return [lang, setLang];
}
