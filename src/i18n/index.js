import { en } from "./en.js";
import { pt } from "./pt.js";

export const dictionaries = { en, pt };

/**
 * Resolve initial language from localStorage → navigator → fallback.
 */
export function detectInitialLang() {
  try {
    const stored = localStorage.getItem("fs_lang");
    if (stored === "en" || stored === "pt") return stored;
  } catch (_) {}
  const nav = (typeof navigator !== "undefined" && navigator.language) || "en";
  return nav.toLowerCase().startsWith("pt") ? "pt" : "en";
}
