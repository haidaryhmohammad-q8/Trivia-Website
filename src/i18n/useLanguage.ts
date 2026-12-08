"use client";

import { useCallback, useEffect, useState } from "react";
import type { Lang } from "@/data/questions";
import { DIR } from "./strings";

const STORAGE_KEY = "trivia-lang";

function readStored(): Lang {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    if (v === "en" || v === "ar") return v;
  } catch {
    // Storage can be blocked (private mode); fall back to the browser language.
  }
  return navigator.language?.toLowerCase().startsWith("ar") ? "ar" : "en";
}

/**
 * The player's language, remembered in localStorage.
 * Only call from a component that renders on the client (see GameLoader).
 */
export function useLanguage() {
  const [lang, setLangState] = useState<Lang>(readStored);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = DIR[lang];
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore: the choice still applies for this visit.
    }
  }, []);

  return [lang, setLang] as const;
}
